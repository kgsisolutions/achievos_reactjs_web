import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { SelectInput } from '../../../components/common/Input'
import { IconAlert, IconAward, IconCalendar, IconChart, IconClipboard, IconGraduation, IconUsers } from '../../../components/common/Icons'
import { Avatar, Badge, Card, ChipGroup, PageHeader, Progress, StatCard, type Tone } from '../../../components/common/UI'
import {
  KIT_TESTS,
  SCHOLARSHIP_CUTOFF,
  STANDARD_LABELS,
  UPCOMING_EXAMS,
  learnerProgress,
  subjectsFor,
  useSuperAdminData,
  type LearnerProgress,
  type Standard,
  type Student,
} from '../../../services/studentService'

const STANDARDS: Standard[] = ['10th', 'Intermediate', 'PGMTK', 'NSDC Degree']

const PROGRAMMES: Record<Standard, { title: string; tone: Tone }> = {
  '10th': { title: '10th Scholarship Test', tone: 'amber' },
  Intermediate: { title: 'EAMCET Mock Test Kit', tone: 'blue' },
  PGMTK: { title: 'Postgraduation Mock Test Kit', tone: 'teal' },
  'NSDC Degree': { title: 'NSDC Degree Mock Test Kit', tone: 'violet' },
}

const BANDS = [
  { label: 'Below 40', min: 0, max: 39 },
  { label: '40–54', min: 40, max: 54 },
  { label: '55–69', min: 55, max: 69 },
  { label: '70–84', min: 70, max: 84 },
  { label: '85+', min: 85, max: 100 },
]

/** Learners need this share of their kit done before they are ranked. */
const RANKING_MIN_SHARE = 0.2

/** Subjects averaging below this are flagged as weak. */
const WEAK_SCORE = 50

const YEARS = ['1st Year', '2nd Year', '3rd Year']
const COURSE_ROWS: { label: string; match: (s: Student) => boolean; years: string[] }[] = [
  { label: 'Inter MPC', match: (s) => s.standard === 'Intermediate' && s.course === 'MPC', years: YEARS.slice(0, 2) },
  { label: 'Inter BiPC', match: (s) => s.standard === 'Intermediate' && s.course === 'BiPC', years: YEARS.slice(0, 2) },
  ...['B.Sc', 'B.Com', 'BBA', 'BCA', 'BA', 'BBM'].map((course) => ({
    label: course,
    match: (s: Student) => (s.standard === 'PGMTK' || s.standard === 'NSDC Degree') && s.course === course,
    years: YEARS,
  })),
]

type Row = { student: Student; progress: LearnerProgress }

const average = (values: number[]) => (values.length ? Math.round(values.reduce((a, b) => a + b, 0) / values.length) : null)
const percent = (value: number | null) => (value === null ? '—' : `${value}%`)

function daysUntil(isoDate: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((new Date(`${isoDate}T00:00:00`).getTime() - today.getTime()) / 86400000)
  if (diff <= 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  return `In ${diff} days`
}

function formatDuration(mins: number) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m ? `${h} h ${m} min` : `${h} h`
}

export default function EducationOverview() {
  const { students, organisations } = useSuperAdminData()
  const [orgId, setOrgId] = useState('')
  const [chosenProgramme, setProgramme] = useState<Standard>('Intermediate')

  const orgName = useMemo(() => new Map(organisations.map((o) => [o.id, o.name])), [organisations])

  const rows: Row[] = useMemo(
    () => students.filter((s) => !orgId || s.orgId === orgId).map((student) => ({ student, progress: learnerProgress(student) })),
    [students, orgId],
  )

  const summary = useMemo(() => {
    const active = rows.filter((r) => r.progress.testsTaken > 0)
    const enrolled = rows.filter((r) => r.student.paymentStatus === 'Paid' || r.student.paymentStatus === 'Pay at college')
    const tests = active.reduce((sum, r) => sum + r.progress.testsTaken, 0)
    return {
      learners: rows.length,
      active: active.length,
      tests,
      testsPerLearner: active.length ? (tests / active.length).toFixed(1) : '0',
      averageScore: average(active.map((r) => r.progress.averageScore ?? 0)),
      kitCompletion: average(enrolled.map((r) => r.progress.kitProgress)),
      notStarted: enrolled.length - active.length,
    }
  }, [rows])

  const programmes = useMemo(
    () =>
      STANDARDS.map((standard) => {
        const list = rows.filter((r) => r.student.standard === standard)
        const active = list.filter((r) => r.progress.testsTaken > 0)
        let detail: string
        if (standard === '10th') {
          const qualified = active.filter((r) => (r.progress.latestScore ?? 0) >= SCHOLARSHIP_CUTOFF).length
          detail = `${qualified} qualified for the scholarship (${SCHOLARSHIP_CUTOFF}%+)`
        } else if (standard === 'Intermediate') {
          const mpc = list.filter((r) => r.student.course === 'MPC').length
          detail = `MPC ${mpc} · BiPC ${list.length - mpc}`
        } else if (standard === 'PGMTK') {
          const counts = new Map<string, number>()
          list.forEach((r) => r.progress.pgCourse && counts.set(r.progress.pgCourse, (counts.get(r.progress.pgCourse) ?? 0) + 1))
          const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]
          detail = top ? `Most chosen PG course: ${top[0]}` : 'No PG course chosen yet'
        } else {
          const finished = list.filter((r) => r.progress.kitProgress === 100).length
          detail = `${finished} finished the full kit`
        }
        return {
          standard,
          learners: list.length,
          active: active.length,
          averageScore: average(active.map((r) => r.progress.averageScore ?? 0)),
          kitProgress: average(list.map((r) => r.progress.kitProgress)) ?? 0,
          detail,
        }
      }),
    [rows],
  )

  // With one college selected, only offer the programmes it has learners in.
  const available = useMemo(() => STANDARDS.filter((s) => !orgId || rows.some((r) => r.student.standard === s)), [rows, orgId])
  const programme = useMemo(
    () => (available.includes(chosenProgramme) ? chosenProgramme : (available[0] ?? chosenProgramme)),
    [available, chosenProgramme],
  )

  const performance = useMemo(() => {
    const active = rows.filter((r) => r.student.standard === programme && r.progress.testsTaken > 0)
    const subjects = [...new Set(subjectsFor(programme, 'MPC').concat(subjectsFor(programme, 'BiPC')))]
    const subjectAverages = subjects
      .map((subject) => ({
        subject,
        score: average(active.filter((r) => subject in r.progress.subjectScores).map((r) => r.progress.subjectScores[subject])),
      }))
      .filter((s): s is { subject: string; score: number } => s.score !== null)
      .sort((a, b) => a.score - b.score)
    const bands = BANDS.map((b) => ({
      ...b,
      count: active.filter((r) => (r.progress.latestScore ?? 0) >= b.min && (r.progress.latestScore ?? 0) <= b.max).length,
    }))
    const minTests = Math.max(1, Math.ceil(KIT_TESTS[programme] * RANKING_MIN_SHARE))
    const top = active
      .filter((r) => r.progress.testsTaken >= minTests)
      .sort((a, b) => (b.progress.averageScore ?? 0) - (a.progress.averageScore ?? 0) || b.progress.testsTaken - a.progress.testsTaken)
      .slice(0, 5)
    return { active: active.length, subjectAverages, bands, top, minTests }
  }, [rows, programme])

  const courseMatrix = useMemo(() => {
    const table = COURSE_ROWS.map((row) => {
      const list = rows.filter((r) => row.match(r.student))
      const cells = YEARS.map((year) => (row.years.includes(year) ? list.filter((r) => r.student.year === year).length : null))
      return { label: row.label, cells, total: list.length }
    }).filter((row) => row.total > 0)
    let biggest = { label: '', year: '', count: 0 }
    table.forEach((row) =>
      row.cells.forEach((count, i) => {
        if (count !== null && count > biggest.count) biggest = { label: row.label, year: YEARS[i], count }
      }),
    )
    return { table, biggest }
  }, [rows])

  const pgInterest = useMemo(() => {
    const counts = new Map<string, number>()
    rows.forEach((r) => r.progress.pgCourse && counts.set(r.progress.pgCourse, (counts.get(r.progress.pgCourse) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6)
  }, [rows])

  const learnersFor = (standard: Standard) => rows.filter((r) => r.student.standard === standard).length
  const maxBand = Math.max(1, ...performance.bands.map((b) => b.count))
  const maxInterest = Math.max(1, ...pgInterest.map(([, n]) => n))
  const weakSubjects = performance.subjectAverages.filter((s) => s.score < WEAK_SCORE)

  return (
    <div className="ui-stack">
      <PageHeader
        eyebrow="Academics"
        title="Education overview"
        description="How learners are doing across programmes, subjects, courses and upcoming exams."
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

      <div className="ui-stats">
        <StatCard
          label="Active learners"
          value={summary.active}
          icon={<IconUsers />}
          tone="blue"
          hint={`of ${summary.learners} registered`}
        />
        <StatCard label="Mock tests taken" value={summary.tests.toLocaleString('en-IN')} icon={<IconClipboard />} tone="violet" hint={`${summary.testsPerLearner} per active learner`} />
        <StatCard label="Average score" value={percent(summary.averageScore)} icon={<IconChart />} tone="green" hint="Across all tests taken" />
        <StatCard label="Kit completion" value={percent(summary.kitCompletion)} icon={<IconGraduation />} tone="amber" hint={`${summary.notStarted} paid ${summary.notStarted === 1 ? 'learner has' : 'learners have'} not started`} />
      </div>

      <div className="ui-edu-programmes">
        {programmes.filter((p) => !orgId || p.learners > 0).map((p) => (
          <Card
            key={p.standard}
            title={PROGRAMMES[p.standard].title}
            subtitle={STANDARD_LABELS[p.standard]}
            actions={<Badge tone={PROGRAMMES[p.standard].tone}>{p.learners} learners</Badge>}
          >
            <div className="ui-edu-programme">
              <div>
                <span className="ui-edu-programme__value ui-num">{percent(p.averageScore)}</span>
                <span className="ui-muted">average score</span>
              </div>
              <div>
                <span className="ui-edu-programme__value ui-num">{p.active}</span>
                <span className="ui-muted">active learners</span>
              </div>
            </div>
            <div className="ui-edu-meter">
              <span className="ui-muted">Kit completion</span>
              <b className="ui-num">{p.kitProgress}%</b>
            </div>
            <Progress value={p.kitProgress} tone={PROGRAMMES[p.standard].tone} label={`${PROGRAMMES[p.standard].title} kit completion`} />
            <p className="ui-edu-note">{p.detail}</p>
          </Card>
        ))}
      </div>

      <div className="ui-edu-toolbar">
        <div>
          <h2>Exam performance</h2>
          <p className="ui-muted">{performance.active} learners have taken {PROGRAMMES[programme].title} tests</p>
        </div>
        <ChipGroup
          label="Programme"
          value={programme}
          onChange={(id) => setProgramme(id as Standard)}
          items={available.map((s) => ({ id: s, label: STANDARD_LABELS[s] }))}
        />
      </div>

      <div className="ui-row ui-row--1-1">
        <Card title="Subject strength" subtitle="Average score per subject, weakest first">
          {performance.subjectAverages.length === 0 ? (
            <p className="ui-muted">No tests taken yet.</p>
          ) : (
            <div className="ui-edu-subjects">
              {performance.subjectAverages.map((s) => (
                <div key={s.subject}>
                  <div className="ui-edu-meter">
                    <span>{s.subject}</span>
                    <b className="ui-num">{s.score}%</b>
                  </div>
                  <Progress value={s.score} tone={s.score < WEAK_SCORE ? 'red' : 'blue'} label={`${s.subject} average score`} />
                </div>
              ))}
            </div>
          )}
          {weakSubjects.length > 0 && (
            <p className="ui-edu-warning">
              <IconAlert size={16} />
              {weakSubjects.map((s) => s.subject).join(', ')} {weakSubjects.length === 1 ? 'is' : 'are'} below the {WEAK_SCORE}% target
            </p>
          )}
        </Card>

        <Card title="Score bands" subtitle="Learners by their latest test score">
          <div className="ui-edu-bands" role="img" aria-label={performance.bands.map((b) => `${b.label}: ${b.count}`).join(', ')}>
            {performance.bands.map((b) => (
              <div key={b.label} className="ui-edu-bands__col">
                <span className="ui-num">{b.count}</span>
                <i style={{ height: `${Math.max(3, (b.count / maxBand) * 100)}%` }} />
                <small>{b.label}</small>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="ui-row ui-row--3-2">
        <Card title="Top performers" subtitle={`${STANDARD_LABELS[programme]} · by average score, at least ${performance.minTests} tests taken`} flush>
          {performance.top.length === 0 ? (
            <p className="ui-muted" style={{ padding: '0 20px 20px' }}>No learner has taken {performance.minTests} tests yet.</p>
          ) : (
            <div className="ui-table-scroll">
              <table className="ui-table">
                <thead>
                  <tr>
                    <th style={{ width: 44 }}>#</th>
                    <th>Student</th>
                    <th style={{ textAlign: 'right' }} className="is-secondary">Tests</th>
                    <th style={{ textAlign: 'right' }}>Average</th>
                  </tr>
                </thead>
                <tbody>
                  {performance.top.map((r, i) => (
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
                              {orgName.get(r.student.orgId) ?? 'Unknown college'}
                              {r.student.course ? ` · ${r.student.course}` : ''}
                            </span>
                          </span>
                        </Link>
                      </td>
                      <td style={{ textAlign: 'right' }} className="ui-num is-secondary">
                        {r.progress.testsTaken}/{r.progress.kitTests}
                      </td>
                      <td style={{ textAlign: 'right' }} className="ui-strong ui-num">
                        {percent(r.progress.averageScore)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card title="Upcoming exams" subtitle="Next mock tests and assessments">
          <ul className="ui-edu-exams">
            {UPCOMING_EXAMS.map((exam) => {
              const date = new Date(`${exam.date}T00:00:00`)
              return (
                <li key={exam.id}>
                  <span className={`ui-edu-date tone-${PROGRAMMES[exam.standard].tone}`}>
                    <small>{date.toLocaleDateString('en-IN', { month: 'short' })}</small>
                    <b>{date.getDate()}</b>
                  </span>
                  <span className="ui-edu-exams__text">
                    <strong>{exam.name}</strong>
                    <span>
                      {learnersFor(exam.standard)} learners · {exam.mode} · {formatDuration(exam.durationMins)}
                    </span>
                  </span>
                  <Badge tone="gray">{daysUntil(exam.date)}</Badge>
                </li>
              )
            })}
          </ul>
          <p className="ui-edu-note">
            <IconCalendar size={14} /> Dates are sample data until exam scheduling is connected.
          </p>
        </Card>
      </div>

      <div className="ui-row ui-row--3-2">
        <Card title="Learners by course and year" subtitle="Degree and Intermediate learners" flush>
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
            <IconAward size={14} /> Use this to plan PG entrance mock tests.
          </p>
        </Card>
      </div>
    </div>
  )
}
