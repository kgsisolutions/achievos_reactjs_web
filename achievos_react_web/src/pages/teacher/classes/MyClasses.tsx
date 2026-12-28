import { useEffect, useState } from 'react'
import { referenceAssignments, referenceCourses, referenceStudents, referenceSummary, TeacherMetricGrid } from '../reports/Reports'

type ClassTab = 'Overview' | 'Assignments' | 'Attendance' | 'Materials' | 'Average'

export default function MyClasses({ night = false }: { night?: boolean }) {
  const [query, setQuery] = useState('')
  const [hovered, setHovered] = useState<number | null>(null)
  const [activeView, setActiveView] = useState<{ index: number; mode: 'class' | 'roster' } | null>(null)
  const [activeTab, setActiveTab] = useState<ClassTab>('Overview')
  const [customClasses, setCustomClasses] = useState<Array<{ name: string; details?: string; term?: string }>>([])
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const classes = referenceCourses.map((course) => [
    course.title,
    course.code,
    `Class ${course.className}`,
    `${course.students} students`,
  ])
  const selectedTerm = (() => {
    try { return localStorage.getItem('sim-erp-teacher-term') || '2026–27' } catch { return '2026–27' }
  })()
  const visibleCustomClasses = customClasses.filter((item) => !item.term || item.term === selectedTerm)
  const allClasses = [
    ...classes,
    ...visibleCustomClasses.map((item) => [item.name, 'CUSTOM', item.details || 'New class', '0 students']),
  ]
  const filteredClasses = allClasses
    .map((classData, index) => ({ classData, index }))
    .filter(({ classData: [title, code, className] }) => `${title} ${code} ${className}`.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    const loadClasses = () => {
      try {
        setCustomClasses(JSON.parse(localStorage.getItem('sim-erp-teacher-class') || '[]') as Array<{ name: string; details?: string; term?: string }>)
      } catch {
        setCustomClasses([])
      }
    }
    loadClasses()
    window.addEventListener('sim-erp-data-updated', loadClasses)
    window.addEventListener('storage', loadClasses)
    return () => {
      window.removeEventListener('sim-erp-data-updated', loadClasses)
      window.removeEventListener('storage', loadClasses)
    }
  }, [])

  if (activeView) {
    const [title, code, className, students,] = allClasses[activeView.index]
    const course = referenceCourses[activeView.index]
    const courseAssignments = course ? referenceAssignments.filter((assignment) => assignment.institution === course.institution && assignment.courseCode === course.code) : []
    const courseRoster = course ? referenceStudents.filter((student) => student.institution === course.institution && student.className === course.className) : []
    return (
      <div data-night={night ? 'true' : 'false'}>
        <button type="button" onClick={() => setActiveView(null)} style={{ border: 0, background: 'transparent', color: '#79a7ff', padding: '0 0 14px', cursor: 'pointer', fontWeight: 700 }}>← Back to classes</button>
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, marginBottom: 16, padding: 18 }}>
          <strong style={{ display: 'block', color: ink, fontSize: 22 }}>{title}</strong>
          <span style={{ color: muted, fontSize: 13 }}>{code} · {className} · {students}</span>
          {activeView.mode === 'class' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              {(['Overview', 'Assignments', 'Attendance', 'Materials'] as ClassTab[]).map((tab) => <button key={tab} type="button" onClick={() => setActiveTab(tab)} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 6, background: activeTab === tab ? 'var(--teacher-primary)' : surface, color: activeTab === tab ? '#fff' : ink, padding: '0 12px', cursor: 'pointer' }}>{tab}</button>)}
            </div>
          )}
        </section>

        {activeView.mode === 'roster' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Class Roster</strong></div>
            <table style={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Student', 'Student ID', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{courseRoster.map((student, index) => <tr key={student.name}><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: 700 }}>{student.name}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>ST-{1001 + index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, color: '#16856b', fontWeight: 700 }}>Active</td></tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Assignments' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Assignments</strong><button type="button" onClick={() => alert(`Create assignment for ${code}`)} style={{ height: 34, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', cursor: 'pointer' }}>+ Assignment</button></div>
            <table style={{ width: '100%', minWidth: 600, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Assignment', 'Due', 'Submissions', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{courseAssignments.map((assignment) => [assignment.name, assignment.due, assignment.submissions, assignment.status]).map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={value} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Attendance' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Attendance Summary</strong></div>
            <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Student', 'Present', 'Absent', 'Attendance'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{courseRoster.map((student, index) => <tr key={student.name}><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: 700 }}>{student.name}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{18 - index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, color: '#16856b', fontWeight: 700 }}>{student.attendance}</td></tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Materials' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}><strong style={{ color: ink }}>Class Materials</strong><button type="button" onClick={() => alert(`Upload material to ${code}`)} style={{ height: 34, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', cursor: 'pointer' }}>Upload</button></div>
            {[`${title} syllabus.pdf`, `${title} lecture notes.pdf`, `${title} revision worksheet.pdf`].map((file) => <button type="button" key={file} onClick={() => alert(`Opening ${file}`)} style={{ width: '100%', display: 'block', textAlign: 'left', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '12px 4px', cursor: 'pointer' }}>{file}</button>)}
          </section>
        ) : activeTab === 'Average' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 18 }}>
            <strong style={{ color: ink, fontSize: 18 }}>Class Average: {course?.average ?? 85}%</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
              {[[`${Math.min((course?.average ?? 85) + 8, 100)}%`, 'Highest'], [`${course?.average ?? 85}%`, 'Class average'], [`${Math.max((course?.average ?? 85) - 14, 0)}%`, 'Lowest']].map(([value, label]) => <div key={label} style={{ border: `1px solid ${border}`, borderRadius: 7, padding: 14 }}><strong style={{ display: 'block', color: ink, fontSize: 22 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span></div>)}
            </div>
          </section>
        ) : (
          <>
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
              {[
                [students, 'Students', 'roster'],
                [`${course?.average ?? 85}%`, 'Average', 'Average'],
                [String(courseAssignments.length), 'Assignments', 'Assignments'],
                [`${course?.attendance ?? 92}%`, 'Attendance', 'Attendance'],
              ].map(([value, label, target]) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => target === 'roster' ? setActiveView({ index: activeView.index, mode: 'roster' }) : setActiveTab(target as ClassTab)}
                  style={{ textAlign: 'left', background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16, cursor: 'pointer', color: ink }}
                >
                  <strong style={{ display: 'block', fontSize: 24 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span>
                </button>
              ))}
            </section>
          </>
        )}
      </div>
    )
  }

  return (
    <div data-night={night ? 'true' : 'false'}>
      <TeacherMetricGrid metrics={[
        { value: String(referenceSummary.classes), label: 'Active class sections', icon: 'academic' },
        { value: String(referenceSummary.students), label: 'Course enrollments', icon: 'people' },
        { value: `${referenceSummary.average}%`, label: 'Weighted class average', icon: 'progress' },
        { value: `${referenceSummary.attendance}%`, label: 'Weighted attendance', icon: 'attendance' },
      ]} />
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '15px 18px', borderBottom: `1px solid ${border}` }}>
          <div>
            <h2 style={{ margin: 0, color: ink, fontSize: 18 }}>Class overview</h2>
            <p style={{ margin: '4px 0 0', color: muted, fontSize: 12 }}>Review enrollment, progress, and academic outcomes by section.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search classes" placeholder="Search classes..." style={{ height: 36, width: 170, border: `1px solid ${border}`, borderRadius: 6, background: surface, color: ink, padding: '0 10px', fontSize: 12 }} />
            <button type="button" onClick={() => alert('Create class form opened')} style={{ height: 36, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>+ Create class</button>
          </div>
        </div>
        <table style={{ width: '100%', minWidth: 820, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Class', 'Course', 'Learners', 'Average', 'Attendance', 'Term progress', ''].map((head) => <th key={head || 'action'} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 11, letterSpacing: '.04em', textTransform: 'uppercase' }}>{head}</th>)}</tr></thead>
          <tbody>{filteredClasses.map(({ classData: [title, code, className], index }) => {
            const course = referenceCourses[index]
            return (
              <tr key={`${title}-${className}`} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onClick={() => { setActiveTab('Overview'); setActiveView({ index, mode: 'class' }) }} style={{ background: hovered === index ? 'var(--teacher-surface-2)' : 'transparent', borderBottom: `1px solid ${border}`, cursor: 'pointer' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>{className}</td>
                <td style={{ padding: '14px 16px' }}><strong style={{ display: 'block', fontSize: 13 }}>{title}</strong><span style={{ color: muted, fontSize: 11 }}>{code}</span></td>
                <td style={{ padding: '14px 16px' }}>{course?.students ?? 0}</td>
                <td style={{ padding: '14px 16px', fontWeight: 700 }}>{course ? `${course.average}%` : '—'}</td>
                <td style={{ padding: '14px 16px' }}>{course ? `${course.attendance}%` : '—'}</td>
                <td style={{ minWidth: 130, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, color: muted, fontSize: 11 }}><span>Progress</span><strong style={{ color: ink }}>{course ? `${course.progress}%` : '—'}</strong></div>
                  <div style={{ height: 5, borderRadius: 99, background: 'var(--teacher-primary-soft)' }}><div style={{ width: `${course?.progress ?? 0}%`, height: '100%', borderRadius: 99, background: 'var(--teacher-primary)' }} /></div>
                </td>
                <td style={{ padding: '14px 16px' }}><button type="button" onClick={(event) => { event.stopPropagation(); setActiveTab('Overview'); setActiveView({ index, mode: 'class' }) }} style={{ border: `1px solid ${border}`, borderRadius: 6, background: surface, color: 'var(--teacher-primary)', padding: '6px 9px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>Open</button></td>
              </tr>
            )
          })}
            {filteredClasses.length === 0 && <tr><td colSpan={7} style={{ padding: 24, textAlign: 'center', color: muted }}>No classes match your search.</td></tr>}
          </tbody>
        </table>
      </section>
    </div>
  )
}
