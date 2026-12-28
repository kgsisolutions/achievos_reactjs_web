import { useState } from 'react'
import { referenceAssignments, referenceCourses, referenceStudents, referenceSummary, TeacherMetricGrid } from '../reports/Reports'

type SubjectTab = 'Overview' | 'Students' | 'Assignments' | 'Materials'

export default function MySubjects({ night = false }: { night?: boolean }) {
  const [query, setQuery] = useState('')
  const [activeSubject, setActiveSubject] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<SubjectTab>('Overview')
<<<<<<< HEAD
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const subjects = referenceCourses.map((course) => [
    course.title,
    course.code,
    String(course.students),
    `${course.progress}%`,
  ])
  const selectedCourse = activeSubject === null ? null : referenceCourses[activeSubject]
  const filteredCourses = referenceCourses
    .map((course, index) => ({ course, index }))
    .filter(({ course }) => `${course.title} ${course.code}`.toLowerCase().includes(query.trim().toLowerCase()))
=======
  const [highlightedSubject, setHighlightedSubject] = useState<number | null>(null)
  const ink = night ? '#edf2ff' : '#20283a'
  const muted = night ? '#9ba9c4' : '#697386'
  const surface = night ? '#172033' : '#fff'
  const border = night ? '#293650' : '#e1e5ec'
  const subjects = [
    ['Advanced Mathematics', 'MATH 401', '32', '72%', '#315b93'],
    ['Applied Physics', 'PHY 302', '30', '64%', '#765c88'],
    ['Environmental Science', 'ENV 210', '28', '58%', '#587c72'],
    ['Computer Science', 'CS 250', '34', '69%', '#4d668e'],
  ]
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6

  if (activeSubject !== null) {
    const [title, code, students, progress] = subjects[activeSubject]
    const tabContent = {
      Overview: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          {[[students, 'Students'], [progress, 'Progress'], [String(referenceAssignments.filter((assignment) => assignment.institution === selectedCourse?.institution && assignment.courseCode === selectedCourse?.code).length), 'Assignments'], [`${selectedCourse?.attendance ?? referenceSummary.attendance}%`, 'Average attendance']].map(([value, label]) => (
            <button type="button" key={label} onClick={() => setActiveTab(label === 'Students' ? 'Students' : label === 'Assignments' ? 'Assignments' : 'Overview')} style={{ textAlign: 'left', background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16, color: ink, cursor: 'pointer' }}>
              <strong style={{ display: 'block', fontSize: 24 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span>
            </button>
          ))}
        </div>
      ),
      Students: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: ink }}>
            <thead><tr>{['Student', 'Class', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
            <tbody>{referenceStudents.filter((student) => student.institution === selectedCourse?.institution && student.course === selectedCourse?.title).map((student) => [student.name, student.className, student.status]).map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={value} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
          </table>
        </section>
      ),
      Assignments: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
          {referenceAssignments.filter((assignment) => assignment.institution === selectedCourse?.institution && assignment.courseCode === selectedCourse?.code).map((item) => item.name).map((assignment) => (
            <button type="button" key={assignment} onClick={() => alert(`Opening ${assignment}`)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '14px 4px', cursor: 'pointer' }}><strong>{assignment}</strong><span style={{ color: muted }}>Open</span></button>
          ))}
        </section>
      ),
      Materials: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
          {[`${title} syllabus.pdf`, `${title} lecture notes.pdf`, `${title} practice workbook.pdf`].map((file) => (
            <button type="button" key={file} onClick={() => alert(`Opening ${file}`)} style={{ width: '100%', textAlign: 'left', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '14px 4px', cursor: 'pointer' }}>{file}</button>
          ))}
        </section>
      ),
    }

    return (
      <div>
        <button type="button" onClick={() => setActiveSubject(null)} style={{ border: 0, background: 'transparent', color: 'var(--teacher-primary)', padding: '0 0 14px', cursor: 'pointer', fontWeight: 700 }}>← Back to subjects</button>
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 18, marginBottom: 16 }}>
          <strong style={{ display: 'block', color: ink, fontSize: 22 }}>{title}</strong>
          <span style={{ color: muted, fontSize: 13 }}>{code} · {students} students</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
            {(['Overview', 'Students', 'Assignments', 'Materials'] as SubjectTab[]).map((tab) => (
              <button type="button" key={tab} onClick={() => setActiveTab(tab)} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 6, background: activeTab === tab ? 'var(--teacher-primary)' : surface, color: activeTab === tab ? '#fff' : ink, padding: '0 12px', cursor: 'pointer' }}>{tab}</button>
            ))}
          </div>
        </section>
        {tabContent[activeTab]}
      </div>
    )
  }

  return (
<<<<<<< HEAD
    <div data-night={night ? 'true' : 'false'}>
      <TeacherMetricGrid metrics={[
        { value: String(referenceCourses.length), label: 'Active courses', icon: 'academic' },
        { value: String(referenceSummary.students), label: 'Course enrollments', icon: 'people' },
        { value: `${Math.round(referenceCourses.reduce((total, course) => total + course.progress, 0) / referenceCourses.length)}%`, label: 'Average term progress', icon: 'progress' },
        { value: `${referenceSummary.attendance}%`, label: 'Weighted attendance', icon: 'attendance' },
      ]} />
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '15px 18px', borderBottom: `1px solid ${border}` }}>
          <div><h2 style={{ margin: 0, color: ink, fontSize: 18 }}>Course catalogue</h2><p style={{ margin: '4px 0 0', color: muted, fontSize: 12 }}>Explore course outcomes, enrollment, and learning resources.</p></div>
          <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search courses" placeholder="Search courses..." style={{ height: 36, width: 190, border: `1px solid ${border}`, borderRadius: 6, background: surface, color: ink, padding: '0 10px', fontSize: 12 }} />
        </div>
        <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Course', 'Code', 'Learners', 'Average', 'Progress', 'Attendance', ''].map((head) => <th key={head || 'open'} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 11, letterSpacing: '.04em', textTransform: 'uppercase' }}>{head}</th>)}</tr></thead>
          <tbody>{filteredCourses.map(({ course, index }) => (
            <tr key={course.code} style={{ borderBottom: `1px solid ${border}` }}>
              <td style={{ padding: '13px 16px', fontWeight: 700 }}>{course.title}</td>
              <td style={{ padding: '13px 16px', color: muted }}>{course.code}</td>
              <td style={{ padding: '13px 16px' }}>{course.students}</td>
              <td style={{ padding: '13px 16px', fontWeight: 700 }}>{course.average}%</td>
              <td style={{ padding: '13px 16px', minWidth: 120 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 11, marginBottom: 5 }}><span>Term progress</span><strong style={{ color: ink }}>{course.progress}%</strong></div>
                <div style={{ height: 5, borderRadius: 99, background: 'var(--teacher-primary-soft)' }}><div style={{ width: `${course.progress}%`, height: '100%', borderRadius: 99, background: 'var(--teacher-primary)' }} /></div>
              </td>
              <td style={{ padding: '13px 16px' }}>{course.attendance}%</td>
              <td style={{ padding: '13px 16px' }}><button type="button" onClick={() => { setActiveTab('Overview'); setActiveSubject(index) }} style={{ border: `1px solid ${border}`, borderRadius: 6, background: surface, color: 'var(--teacher-primary)', padding: '6px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Open</button></td>
            </tr>
          ))}
            {filteredCourses.length === 0 && <tr><td colSpan={7} style={{ padding: 24, textAlign: 'center', color: muted }}>No courses match your search.</td></tr>}
          </tbody>
        </table>
      </section>
      </div>
=======
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      {subjects.map(([title, code, students, progress, color], index) => (
        <button
          type="button"
          key={code}
          onClick={() => { setActiveTab('Overview'); setActiveSubject(index) }}
          onMouseEnter={() => setHighlightedSubject(index)}
          onMouseLeave={() => setHighlightedSubject(null)}
          onFocus={() => setHighlightedSubject(index)}
          onBlur={() => setHighlightedSubject(null)}
          style={{ textAlign: 'left', background: surface, border: `2px solid ${highlightedSubject === index ? '#3157d5' : border}`, borderRadius: 8, overflow: 'hidden', padding: 0, cursor: 'pointer', color: ink, boxShadow: highlightedSubject === index ? '0 0 0 3px rgba(49,87,213,.16)' : 'none' }}
        >
          <div style={{ height: 76, background: `linear-gradient(135deg, ${color}, #263856)`, color: '#fff', padding: 14, fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700 }}>{String(code).split(' ')[0]}</div>
          <div style={{ padding: 16 }}>
            <strong style={{ display: 'block', fontSize: 15 }}>{title}</strong>
            <span style={{ display: 'block', color: muted, fontSize: 12, marginTop: 4 }}>{code} · {students} students</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 11, marginTop: 14 }}><span>Progress</span><strong style={{ color: ink }}>{progress}</strong></div>
            <div style={{ height: 5, background: night ? 'var(--teacher-border)' : '#edf0f4', borderRadius: 99, marginTop: 6 }}><div style={{ width: progress, height: '100%', background: String(color), borderRadius: 99 }} /></div>
          </div>
        </button>
      ))}
    </div>
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6
  )
}
