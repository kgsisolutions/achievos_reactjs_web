import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SelectInput } from '../../../components/common/Input'
import { IconAlert, IconAward, IconCalendar, IconChart, IconClipboard, IconClock, IconUsers } from '../../../components/common/Icons'
import { Avatar, Badge, Card, ChipGroup, PageHeader, Progress, StatCard, type Tone } from '../../../components/common/UI'
import {
  EXAM_LEVEL_LABELS,
  EXAM_PROGRAMS,
  LEVEL_SUBJECTS,
  QUESTION_BANK,
  examLevelFor,
  examSessions,
  isoDaysAgo,
  pgCourseFor,
  studentAttempts,
  topicsOf,
  useSuperAdminData,
  type ExamAttempt,
  type ExamLevel,
  type ExamProgram,
  type ExamProgramCode,
  type ExamSessionStatus,
  type Student,
} from '../../../services/studentService'

type LevelFilter = 'ALL' | ExamLevel

const PROGRAM_TONES: Record<ExamProgramCode, Tone> = {
  DAILY_LIVE: 'blue',
  WEEKLY_GRAND: 'violet',
  FINAL_SCHOLARSHIP: 'amber',
}

const STATUS_TONES: Record<ExamSessionStatus, Tone> = {
  LIVE: 'green',
  SCHEDULED: 'blue',
  DRAFT: 'amber',
  CLOSED: 'gray',
  CANCELLED: 'red',
}

const STATUS_LABELS: Record<ExamSessionStatus, string> = {
  LIVE: 'Live',
  SCHEDULED: 'Scheduled',
  DRAFT: 'Draft',
  CLOSED: 'Closed',
  CANCELLED: 'Cancelled',
}

const BANDS = [
  { label: 'Below 40', min: 0, max: 39 },
  { label: '40–54', min: 40, max: 54 },
  { label: '55–69', min: 55, max: 69 },
  { label: '70–84', min: 70, max: 84 },
  { label: '85+', min: 85, max: 100 },
]

/** Subjects and topics averaging below this are flagged as weak. */
const WEAK_SCORE = 50
/** A topic needs this many attempts before it can be called weak. */
const MIN_TOPIC_ATTEMPTS = 20
/** Learners need this many attempts in the last 28 days to be ranked. */
const MIN_RANKED_ATTEMPTS = 5

const YEARS = ['1st Year', '2nd Year', '3rd Year']
const COURSE_ROWS: { label: string; level: ExamLevel; match: (s: Student) => boolean; years: string[] }[] = [
  { label: 'Inter MPC', level: 'INTERMEDIATE', match: (s) => s.standard === 'Intermediate' && s.course === 'MPC', years: YEARS.slice(0, 2) },
  { label: 'Inter BiPC', level: 'INTERMEDIATE', match: (s) => s.standard === 'Intermediate' && s.course === 'BiPC', years: YEARS.slice(0, 2) },
  ...['B.Sc', 'B.Com', 'BBA', 'BCA', 'BA', 'BBM'].map((course) => ({
    label: course,
    level: 'DEGREE' as ExamLevel,
    match: (s: Student) => (s.standard === 'PGMTK' || s.standard === 'NSDC Degree') && s.course === course,
    years: YEARS,
  })),
]

type Row = { student: Student; level: ExamLevel; enrolled: boolean; attempts: ExamAttempt[] }

const average = (values: number[]) => (values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : null)
const percent = (value: number | null) => (value === null ? '—' : `${value}%`)
const share = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)
const program = (code: ExamProgramCode) => EXAM_PROGRAMS.find((p) => p.code === code) as ExamProgram

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

function relativeDate(isoDate: string, today: string) {
  const diff = Math.round((new Date(`${isoDate}T00:00:00`).getTime() - new Date(`${today}T00:00:00`).getTime()) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  return diff > 0 ? `In ${diff} days` : `${-diff} days ago`
}

function DateChip({ date, tone }: { date: string; tone: Tone }) {
  const d = new Date(`${date}T00:00:00`)
  return (
    <span className={`ui-edu-date tone-${tone}`}>
      <small>{d.toLocaleDateString('en-IN', { month: 'short' })}</small>
      <b>{d.getDate()}</b>
    </span>
  )
}

export default function EducationOverview() {
  const { students, organisations } = useSuperAdminData()
  const [orgId, setOrgId] = useState('')
  const [level, setLevel] = useState<LevelFilter>('ALL')
  const programsRef = useRef<HTMLDivElement>(null)
  const analyticsRef = useRef<HTMLDivElement>(null)
  const sessionsRef = useRef<HTMLDivElement>(null)

  const scrollTo = (target: 'programs' | 'analytics' | 'sessions') => {
    const refs = { programs: programsRef, analytics: analyticsRef, sessions: sessionsRef }
    window.requestAnimationFrame(() => refs[target].current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const today = isoDaysAgo(0)
  const weekStart = isoDaysAgo(6)
  const lastWeekStart = isoDaysAgo(13)
  const orgName = useMemo(() => new Map(organisations.map((o) => [o.id, o.name])), [organisations])

  // student_academic_details + exam_attempts for the students in the selected college.
  const collegeStudents = useMemo(() => students.filter((s) => !orgId || s.orgId === orgId), [students, orgId])
  const allRows: Row[] = useMemo(
    () =>
      collegeStudents.flatMap((student) => {
        const lvl = examLevelFor(student.standard)
        if (!lvl) return []
        const enrolled = student.paymentStatus === 'Paid' || student.paymentStatus === 'Pay at college'
        return [{ student, level: lvl, enrolled, attempts: studentAttempts(student) }]
      }),
    [collegeStudents],
  )
  const rows = useMemo(() => allRows.filter((r) => level === 'ALL' || r.level === level), [allRows, level])
  const tenthCount = collegeStudents.filter((s) => s.standard === '10th').length
  const sessions = useMemo(() => examSessions().filter((s) => level === 'ALL' || s.level === null || s.level === level), [level])

  const summary = useMemo(() => {
    const enrolled = rows.filter((r) => r.enrolled)
    const thisWeek = rows.flatMap((r) => r.attempts.filter((a) => a.date >= weekStart))
    const lastWeek = rows.flatMap((r) => r.attempts.filter((a) => a.date >= lastWeekStart && a.date < weekStart))
    const active = enrolled.filter((r) => r.attempts.some((a) => a.date >= weekStart)).length
    const change = lastWeek.length ? Math.round(((thisWeek.length - lastWeek.length) / lastWeek.length) * 100) : null
    return {
      enrolled: enrolled.length,
      active,
      attempts: thisWeek.length,
      change,
      averageScore: average(thisWeek.map((a) => a.percentage)),
      autoSubmitted: share(thisWeek.filter((a) => a.status === 'AUTO_SUBMITTED').length, thisWeek.length),
    }
  }, [rows, weekStart, lastWeekStart])

  // One card per exam_programs row.
  const programCards = useMemo(() => {
    const lastWeekly = sessions.find((s) => s.code === 'WEEKLY_GRAND' && s.status === 'CLOSED')
    const nextWeekly = sessions.find((s) => s.code === 'WEEKLY_GRAND' && s.status !== 'CLOSED')
    const lastFinal = sessions.find((s) => s.code === 'FINAL_SCHOLARSHIP' && s.status === 'CLOSED')
    const nextFinal = sessions.find((s) => s.code === 'FINAL_SCHOLARSHIP' && s.status !== 'CLOSED')
    const enrolled = rows.filter((r) => r.enrolled).length
    const takenOn = (code: ExamProgramCode, date?: string) => rows.flatMap((r) => r.attempts.filter((a) => a.code === code && a.date === date))

    const dailyToday = takenOn('DAILY_LIVE', today)
    const dailyWeek = rows.flatMap((r) => r.attempts.filter((a) => a.code === 'DAILY_LIVE' && a.date >= weekStart))
    const subjectCounts = new Map<string, number>()
    dailyWeek.forEach((a) => {
      const subject = Object.values(a.topics)[0]?.subject
      if (subject) subjectCounts.set(subject, (subjectCounts.get(subject) ?? 0) + 1)
    })
    const topSubject = [...subjectCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
    const weekly = takenOn('WEEKLY_GRAND', lastWeekly?.date)
    const final = takenOn('FINAL_SCHOLARSHIP', lastFinal?.date)
    const isSunday = new Date(`${today}T00:00:00`).getDay() === 0

    return [
      {
        program: program('DAILY_LIVE'),
        label: 'Took it today',
        taken: dailyToday.length,
        enrolled,
        notes: isSunday
          ? ['No Daily Live on Sundays']
          : [`Average this week ${percent(average(dailyWeek.map((a) => a.percentage)))}`, topSubject ? `Most picked subject: ${topSubject}` : 'No attempts this week'],
      },
      {
        program: program('WEEKLY_GRAND'),
        label: 'Took it last Sunday',
        taken: weekly.length,
        enrolled,
        notes: [`Average score ${percent(average(weekly.map((a) => a.percentage)))}`, nextWeekly ? `Next: ${relativeDate(nextWeekly.date, today).toLowerCase()}` : 'Next not scheduled'],
      },
      {
        program: program('FINAL_SCHOLARSHIP'),
        label: 'Took the last one',
        taken: final.length,
        enrolled,
        notes: [
          `Average score ${percent(average(final.map((a) => a.percentage)))}`,
          nextFinal ? `Next opens ${relativeDate(nextFinal.date, today).toLowerCase()} · cutoff not set yet` : 'Next not scheduled',
        ],
      },
    ]
  }, [rows, sessions, today, weekStart])

  // exam_result_subjects / exam_result_topics, rolled up over the last 28 days.
  const performance = useMemo(() => {
    const subjects = new Map<string, { correct: number; total: number }>()
    const topics = new Map<string, { subject: string; correct: number; total: number; attempts: number }>()
    let correct = 0
    let wrong = 0
    let unanswered = 0
    rows.forEach((r) =>
      r.attempts.forEach((a) => {
        correct += a.correct
        wrong += a.wrong
        unanswered += a.unanswered
        Object.entries(a.topics).forEach(([topic, t]) => {
          const sub = subjects.get(t.subject) ?? { correct: 0, total: 0 }
          sub.correct += t.correct
          sub.total += t.total
          subjects.set(t.subject, sub)
          const top = topics.get(topic) ?? { subject: t.subject, correct: 0, total: 0, attempts: 0 }
          top.correct += t.correct
          top.total += t.total
          top.attempts += 1
          topics.set(topic, top)
        })
      }),
    )
    const total = correct + wrong + unanswered
    return {
      subjects: [...subjects.entries()].map(([subject, v]) => ({ subject, score: share(v.correct, v.total) })).sort((a, b) => a.score - b.score),
      weakTopics: [...topics.entries()]
        .filter(([, v]) => v.attempts >= MIN_TOPIC_ATTEMPTS)
        .map(([topic, v]) => ({ topic, subject: v.subject, attempts: v.attempts, score: share(v.correct, v.total) }))
        .sort((a, b) => a.score - b.score)
        .slice(0, 5),
      split: { correct: share(correct, total), wrong: share(wrong, total), unanswered: share(unanswered, total) },
    }
  }, [rows])

  const sessionRows = useMemo(() => {
    const upcoming = sessions.filter((s) => s.status !== 'CLOSED').sort((a, b) => (a.status === 'LIVE' ? -1 : b.status === 'LIVE' ? 1 : a.date.localeCompare(b.date)))
    const closed = sessions.filter((s) => s.status === 'CLOSED').sort((a, b) => b.date.localeCompare(a.date))
    return [...upcoming, ...closed].map((session) => {
      const attempts = rows.flatMap((r) => r.attempts.filter((a) => a.code === session.code && a.date === session.date))
      return { session, attempts: attempts.length, averageScore: average(attempts.map((a) => a.percentage)) }
    })
  }, [sessions, rows])

  // Rule 4: a session can only open when the question bank covers its question count.
  const pool = useMemo(() => {
    const checks = sessions
      .filter((s) => s.status === 'SCHEDULED' || s.status === 'DRAFT')
      .map((s) => {
        const needed = program(s.code).totalQuestions
        const available = s.topics.reduce((sum, t) => sum + (QUESTION_BANK[t] ?? 0), 0)
        return { session: s, needed, available, short: Math.max(0, needed - available) }
      })
    const levels: ExamLevel[] = level === 'ALL' ? ['INTERMEDIATE', 'DEGREE'] : [level]
    const thinTopics = levels
      .flatMap((l) => LEVEL_SUBJECTS[l].flatMap(topicsOf))
      .filter((t) => (QUESTION_BANK[t] ?? 0) < program('DAILY_LIVE').totalQuestions).length
    return { checks, thinTopics }
  }, [sessions, level])

  const ranking = useMemo(() => {
    const ranked = rows
      .filter((r) => r.attempts.length >= MIN_RANKED_ATTEMPTS)
      .map((r) => ({ ...r, averageScore: average(r.attempts.map((a) => a.percentage)) ?? 0 }))
      .sort((a, b) => b.averageScore - a.averageScore || b.attempts.length - a.attempts.length)
      .slice(0, 5)
    const latest = rows.map((r) => r.attempts.filter((a) => a.date >= weekStart).at(-1)).filter((a): a is ExamAttempt => !!a)
    const bands = BANDS.map((b) => ({ ...b, count: latest.filter((a) => a.percentage >= b.min && a.percentage <= b.max).length }))
    return { ranked, bands }
  }, [rows, weekStart])

  const courseMatrix = useMemo(() => {
    const table = COURSE_ROWS.filter((row) => level === 'ALL' || row.level === level)
      .map((row) => {
        const list = rows.filter((r) => row.match(r.student))
        const cells = YEARS.map((year) => (row.years.includes(year) ? list.filter((r) => r.student.year === year).length : null))
        return { label: row.label, cells, total: list.length }
      })
      .filter((row) => row.total > 0)
    let biggest = { label: '', year: '', count: 0 }
    table.forEach((row) =>
      row.cells.forEach((count, i) => {
        if (count !== null && count > biggest.count) biggest = { label: row.label, year: YEARS[i], count }
      }),
    )
    return { table, biggest }
  }, [rows, level])

  const pgInterest = useMemo(() => {
    const counts = new Map<string, number>()
    rows.forEach((r) => {
      const course = pgCourseFor(r.student)
      if (course) counts.set(course, (counts.get(course) ?? 0) + 1)
    })
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
  }, [rows])

  const maxBand = Math.max(1, ...ranking.bands.map((b) => b.count))
  const maxInterest = Math.max(1, ...pgInterest.map(([, n]) => n))
  const levelCount = (l: ExamLevel) => allRows.filter((r) => r.level === l).length
  const weakSubjects = performance.subjects.filter((s) => s.score < WEAK_SCORE)
  const showPg = level !== 'INTERMEDIATE'

  return (
    <div className="ui-stack">
      <PageHeader
        eyebrow="Academics"
        title="Education overview"
        description="Daily Live, Weekly Grand and Final Scholarship exams for Intermediate and Degree learners."
        actions={
          <SelectInput
            aria-label="Filter by college"
            className="ui-edu-filter"
            value={orgId}
            onChange={(e) => setOrgId(e.target.value)}
            placeholder="All colleges"
            options={organisations.map((o) => ({ value: o.id, label: o.name }))}
          />
        }
      />

      <div className="ui-edu-toolbar ui-edu-toolbar--top">
        <ChipGroup
          label="Academic level"
          value={level}
          onChange={(id) => setLevel(id as LevelFilter)}
          items={[
            { id: 'ALL', label: 'All levels', count: allRows.length },
            { id: 'INTERMEDIATE', label: 'Intermediate', count: levelCount('INTERMEDIATE') },
            { id: 'DEGREE', label: 'Degree', count: levelCount('DEGREE') },
          ]}
        />
        {tenthCount > 0 && (
          <p className="ui-edu-note" style={{ margin: 0 }}>
            <IconAlert size={14} /> {tenthCount} 10th Scholarship Test {tenthCount === 1 ? 'learner is' : 'learners are'} not in the exam module yet.
          </p>
        )}
      </div>

      <div className="ui-stats">
        <StatCard label="Active learners" value={summary.active} icon={<IconUsers />} tone="blue" hint={`of ${summary.enrolled} enrolled · last 7 days`} onClick={() => scrollTo('analytics')} />
        <StatCard
          label="Attempts this week"
          value={summary.attempts.toLocaleString('en-IN')}
          icon={<IconClipboard />}
          tone="violet"
          onClick={() => scrollTo('analytics')}
          trend={summary.change === null ? undefined : { direction: summary.change >= 0 ? 'up' : 'down', text: `${Math.abs(summary.change)}% vs last week`, good: summary.change >= 0 }}
          hint={summary.change === null ? 'All exam types' : undefined}
        />
        <StatCard label="Average score" value={percent(summary.averageScore)} icon={<IconChart />} tone="green" hint="This week, all exam types" onClick={() => scrollTo('analytics')} />
        <StatCard label="Auto-submitted" value={`${summary.autoSubmitted}%`} icon={<IconClock />} tone="amber" hint="Ran out of time this week" onClick={() => scrollTo('sessions')} />
      </div>

      <div className="ui-edu-programs" ref={programsRef}>
        {programCards.map((card) => (
          <div
            key={card.program.code}
            role="button"
            tabIndex={0}
            onClick={() => scrollTo('sessions')}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                scrollTo('sessions')
              }
            }}
            className="ui-edu-program-card"
          >
          <Card
            title={card.program.name}
            subtitle={`${card.program.totalQuestions} questions · ${formatDuration(card.program.durationMinutes)} · ${card.program.syllabus}`}
            actions={<Badge tone={PROGRAM_TONES[card.program.code]}>{card.program.schedule}</Badge>}
          >
            <div className="ui-edu-meter">
              <span className="ui-muted">{card.label}</span>
              <b className="ui-num">
                {card.taken} / {card.enrolled}
              </b>
            </div>
            <Progress value={share(card.taken, card.enrolled)} tone={PROGRAM_TONES[card.program.code]} label={`${card.program.name} participation`} />
            {card.notes.map((note) => (
              <p key={note} className="ui-edu-note">
                {note}
              </p>
            ))}
          </Card>
          </div>
        ))}
      </div>

      <div className="ui-edu-toolbar" ref={analyticsRef}>
        <div>
          <h2>Subject and topic performance</h2>
          <p className="ui-muted">Every exam type, last 28 days{level === 'ALL' ? '' : ` · ${EXAM_LEVEL_LABELS[level]}`}</p>
        </div>
      </div>

      <div className="ui-row ui-row--1-1">
        <Card title="Subject strength" subtitle="Marks obtained per subject, weakest first">
          {performance.subjects.length === 0 ? (
            <p className="ui-muted">No exams taken yet.</p>
          ) : (
            <div className="ui-edu-subjects">
              {performance.subjects.map((s) => (
                <div key={s.subject}>
                  <div className="ui-edu-meter">
                    <span>{s.subject}</span>
                    <b className="ui-num">{s.score}%</b>
                  </div>
                  <Progress value={s.score} tone={s.score < WEAK_SCORE ? 'red' : 'blue'} label={`${s.subject} score`} />
                </div>
              ))}
            </div>
          )}
          <div className="ui-edu-split">
            <Badge tone="green">Correct {performance.split.correct}%</Badge>
            <Badge tone="red">Wrong {performance.split.wrong}%</Badge>
            <Badge tone="gray">Unanswered {performance.split.unanswered}%</Badge>
          </div>
          {weakSubjects.length > 0 && (
            <p className="ui-edu-warning">
              <IconAlert size={16} />
              {weakSubjects.map((s) => s.subject).join(', ')} {weakSubjects.length === 1 ? 'is' : 'are'} below the {WEAK_SCORE}% target
            </p>
          )}
        </Card>

        <Card title="Weakest topics" subtitle={`Lowest scores, topics with ${MIN_TOPIC_ATTEMPTS}+ attempts`}>
          {performance.weakTopics.length === 0 ? (
            <p className="ui-muted">Not enough attempts yet.</p>
          ) : (
            <ul className="ui-edu-list">
              {performance.weakTopics.map((t) => (
                <li key={t.topic}>
                  <span className="ui-edu-list__text">
                    <strong>{t.topic}</strong>
                    <span>
                      {t.subject} · {t.attempts} attempts
                    </span>
                  </span>
                  <b className={`ui-num ${t.score < WEAK_SCORE ? 'ui-edu-bad' : t.score < WEAK_SCORE + 5 ? 'ui-edu-warn' : ''}`}>{t.score}%</b>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="ui-row ui-row--3-2" ref={sessionsRef}>
        <Card title="Exam sessions" subtitle="Live and upcoming first, then recent">
          <ul className="ui-edu-list">
            {sessionRows.map(({ session, attempts, averageScore }) => {
              const p = program(session.code)
              const levelLabel = session.level ? EXAM_LEVEL_LABELS[session.level] : 'All levels'
              const meta =
                session.status === 'CLOSED'
                  ? `${attempts} attempts · average ${percent(averageScore)}`
                  : `${p.totalQuestions} questions · ${formatDuration(p.durationMinutes)} · ${levelLabel}`
              return (
                <li key={session.id}>
                  <DateChip date={session.date} tone={PROGRAM_TONES[session.code]} />
                  <span className="ui-edu-list__text">
                    <strong>{session.title}</strong>
                    <span>{meta}</span>
                  </span>
                  <Badge tone={STATUS_TONES[session.status]} dot>
                    {STATUS_LABELS[session.status]}
                  </Badge>
                </li>
              )
            })}
          </ul>
          <p className="ui-edu-note">
            <IconCalendar size={14} /> Sample sessions until exam scheduling is connected.
          </p>
        </Card>

        <Card title="Question pool check" subtitle="Active questions against what each session needs">
          <div className="ui-edu-subjects">
            {pool.checks.map((c) => (
              <div key={c.session.id}>
                <div className="ui-edu-meter">
                  <span>{c.session.title}</span>
                  <b className={`ui-num ${c.short ? 'ui-edu-bad' : ''}`}>
                    {c.available} / {c.needed}
                  </b>
                </div>
                <Progress value={share(c.available, c.needed)} tone={c.short ? 'red' : 'green'} label={`${c.session.title} question pool`} />
              </div>
            ))}
          </div>
          {pool.checks
            .filter((c) => c.short)
            .map((c) => (
              <p key={c.session.id} className="ui-edu-warning">
                <IconAlert size={16} />
                {c.session.title} needs {c.short} more questions before it can open
              </p>
            ))}
          {pool.thinTopics > 0 && (
            <p className="ui-edu-note">
              {pool.thinTopics} {pool.thinTopics === 1 ? 'topic has' : 'topics have'} fewer than 60 questions, so Daily Live students must pick more than one of them.
            </p>
          )}
        </Card>
      </div>

      <div className="ui-row ui-row--3-2">
        <Card title="Top performers" subtitle={`Average score, at least ${MIN_RANKED_ATTEMPTS} attempts in 28 days`} flush>
          {ranking.ranked.length === 0 ? (
            <p className="ui-muted" style={{ padding: '0 20px 20px' }}>
              No learner has {MIN_RANKED_ATTEMPTS} attempts yet.
            </p>
          ) : (
            <div className="ui-table-scroll">
              <table className="ui-table">
                <thead>
                  <tr>
                    <th style={{ width: 44 }}>#</th>
                    <th>Student</th>
                    <th style={{ textAlign: 'right' }} className="is-secondary">
                      Attempts
                    </th>
                    <th style={{ textAlign: 'right' }}>Average</th>
                  </tr>
                </thead>
                <tbody>
                  {ranking.ranked.map((r, i) => (
                    <tr key={r.student.id}>
                      <td>
                        <span className={`ui-badge ${i === 0 ? 'tone-amber' : 'tone-gray'}`}>{i + 1}</span>
                      </td>
                      <td>
                        <Link to={`/super-admin/organisations/${r.student.orgId}`} className="ui-person ui-edu-person">
                          <Avatar name={r.student.name} size={34} />
                          <span className="ui-person__text">
                            <strong>{r.student.name}</strong>
                            <span>
                              {orgName.get(r.student.orgId) ?? 'Unknown college'} · {EXAM_LEVEL_LABELS[r.level]}
                              {r.student.course ? ` ${r.student.course}` : ''}
                            </span>
                          </span>
                        </Link>
                      </td>
                      <td style={{ textAlign: 'right' }} className="ui-num is-secondary">
                        {r.attempts.length}
                      </td>
                      <td style={{ textAlign: 'right' }} className="ui-strong ui-num">
                        {r.averageScore}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card title="Score bands" subtitle="Learners by their latest score this week">
          <div className="ui-edu-bands" role="img" aria-label={ranking.bands.map((b) => `${b.label}: ${b.count}`).join(', ')}>
            {ranking.bands.map((b) => (
              <div key={b.label} className="ui-edu-bands__col">
                <span className="ui-num">{b.count}</span>
                <i style={{ height: `${Math.max(3, (b.count / maxBand) * 100)}%` }} />
                <small>{b.label}</small>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className={showPg ? 'ui-row ui-row--3-2' : 'ui-row'}>
        <Card title="Learners by course and year" subtitle="From each learner's academic details" flush>
          <div className="ui-table-scroll">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Course</th>
                  {YEARS.map((y) => (
                    <th key={y} style={{ textAlign: 'right' }}>
                      {y}
                    </th>
                  ))}
                  <th style={{ textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {courseMatrix.table.map((row) => (
                  <tr key={row.label}>
                    <td className="ui-strong">{row.label}</td>
                    {row.cells.map((count, i) => {
                      const isBiggest = row.label === courseMatrix.biggest.label && YEARS[i] === courseMatrix.biggest.year
                      return (
                        <td key={YEARS[i]} style={{ textAlign: 'right' }} className="ui-num">
                          {count === null ? <span className="ui-muted">—</span> : isBiggest ? <span className="ui-badge tone-blue">{count}</span> : count}
                        </td>
                      )
                    })}
                    <td style={{ textAlign: 'right' }} className="ui-strong ui-num">
                      {row.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {courseMatrix.biggest.count > 0 && (
            <p className="ui-edu-note" style={{ padding: '0 20px 18px' }}>
              Biggest group: {courseMatrix.biggest.year} {courseMatrix.biggest.label} with {courseMatrix.biggest.count} learners.
            </p>
          )}
        </Card>

        {showPg && (
          <Card title="PG course interest" subtitle="What PGMTK learners are preparing for">
            {pgInterest.length === 0 ? (
              <p className="ui-muted">No PGMTK learners in this selection.</p>
            ) : (
              <div className="ui-edu-subjects">
                {pgInterest.map(([course, count]) => (
                  <div key={course}>
                    <div className="ui-edu-meter">
                      <span>{course}</span>
                      <b className="ui-num">{count}</b>
                    </div>
                    <Progress value={(count / maxInterest) * 100} tone="teal" label={`${course}: ${count} learners`} />
                  </div>
                ))}
              </div>
            )}
            <p className="ui-edu-note">
              <IconAward size={14} /> Use this to plan Degree exam topics.
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
