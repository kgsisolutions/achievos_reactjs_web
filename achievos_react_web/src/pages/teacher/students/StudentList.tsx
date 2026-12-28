import { useState } from 'react'
import { referenceCourses, referenceStudents, referenceSummary } from '../reports/Reports'

export default function StudentList({ night = false }: { night?: boolean }) {
  const [query, setQuery] = useState('')
  const [classFilter, setClassFilter] = useState('All Classes')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)
  const [activeSummary, setActiveSummary] = useState<'students' | 'classes' | 'attendance'>('students')
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const students = referenceStudents.map((student) => [
    student.name,
    student.initials,
    student.className,
    student.course,
    student.average,
    student.status,
  ])
  const classNames = [...new Set(referenceStudents.map((student) => student.className))]

  const filteredStudents = students.filter((student) => {
    const matchesQuery = `${student[0]} ${student[2]} ${student[3]}`.toLowerCase().includes(query.trim().toLowerCase())
    const matchesClass = classFilter === 'All Classes' || student[2] === classFilter
    const matchesStatus = statusFilter === 'All statuses' || student[5] === statusFilter
    return matchesQuery && matchesClass && matchesStatus
  })

  const selected = students.find((student) => student[0] === selectedStudent)

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[
          [String(referenceStudents.length), 'Sample profiles', 'students'],
          [String(referenceCourses.length), 'Class sections', 'classes'],
          [`${referenceSummary.attendance}%`, 'Average attendance', 'attendance'],
        ].map(([value, label, key]) => (
          <button
            type="button"
            key={label}
            onClick={() => {
              setActiveSummary(key as 'students' | 'classes' | 'attendance')
              if (key === 'classes') setClassFilter('All Classes')
            }}
            style={{ textAlign: 'left', background: activeSummary === key ? (night ? 'var(--teacher-surface-2)' : 'var(--teacher-primary-soft)') : surface, border: `2px solid ${activeSummary === key ? 'var(--teacher-primary)' : border}`, borderRadius: 8, padding: 16, cursor: 'pointer', color: ink }}
          >
            <strong style={{ display: 'block', fontSize: 26 }}>{value}</strong>
            <span style={{ color: muted, fontSize: 12 }}>{label}</span>
          </button>
        ))}
      </div>

      {activeSummary === 'students' && (
        <>
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflow: 'hidden' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: 14, borderBottom: `1px solid ${border}` }}>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search students..."
                aria-label="Search students"
                style={{ height: 36, flex: 1, maxWidth: 320, border: `1px solid ${border}`, borderRadius: 7, background: night ? '#0d1530' : '#fff', color: ink, padding: '0 12px' }}
              />
              <select value={classFilter} onChange={(event) => setClassFilter(event.target.value)} aria-label="Class" style={{ height: 36, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px' }}>
                <option>All Classes</option>
                {classNames.map((className) => <option key={className}>{className}</option>)}
              </select>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Student status" style={{ height: 36, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px' }}>
                {['All statuses', 'On track', 'Needs attention'].map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse', color: ink }}>
                <thead><tr>{['Student', 'Class', 'Course', 'Average', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
                <tbody>{filteredStudents.map((student) => (
                  <tr key={student[0]} onClick={() => setSelectedStudent(student[0])} style={{ cursor: 'pointer' }}>
                    <td style={{ padding: '12px 16px', borderBottom: `1px solid ${border}` }}><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><span style={{ width: 30, height: 30, display: 'grid', placeItems: 'center', borderRadius: '50%', background: 'var(--teacher-primary-soft)', color: 'var(--teacher-primary)', fontSize: 10, fontWeight: 800 }}>{student[1]}</span><strong>{student[0]}</strong></div></td>
                    <td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{student[2]}</td>
                    <td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{student[3]}</td>
                    <td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: 700 }}>{student[4]}</td>
                    <td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}><span style={{ color: student[5] === 'On track' ? '#16856b' : '#d55a63', fontWeight: 700, fontSize: 12 }}>{student[5]}</span></td>
                  </tr>
                ))}</tbody>
              </table>
              {filteredStudents.length === 0 && <div style={{ padding: 24, textAlign: 'center', color: muted }}>No students match the current search and class filter.</div>}
            </div>
          </section>
        </>
      )}

      {activeSummary === 'classes' && (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {referenceCourses.map((course) => {
            const name = course.className
            return (
            <button type="button" key={name} onClick={() => { setActiveSummary('students'); setClassFilter(name) }} style={{ textAlign: 'left', background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16, color: ink, cursor: 'pointer' }}>
              <strong style={{ display: 'block', fontSize: 20 }}>{name}</strong>
              <span style={{ color: muted, fontSize: 12 }}>{course.students} students</span>
              <div style={{ color: muted, marginTop: 10 }}>{course.title}</div>
            </button>
            )
          })}
        </section>
      )}

      {activeSummary === 'attendance' && (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
          <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Average attendance overview</strong></div>
          <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: ink }}>
            <thead><tr>{['Class', 'Students', 'Attendance'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
            <tbody>{referenceCourses.map((course) => [course.className, String(course.students), `${course.attendance}%`]).map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={value} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
          </table>
        </section>
      )}

      {selected && activeSummary === 'students' && (
        <section style={{ marginTop: 14, background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
            <div><strong style={{ color: ink, fontSize: 18 }}>{selected[0]}</strong><div style={{ color: muted, marginTop: 4 }}>{selected[2]} · {selected[3]}</div></div>
            <button type="button" onClick={() => setSelectedStudent(null)} style={{ alignSelf: 'start', border: `1px solid ${border}`, borderRadius: 6, background: surface, color: ink, padding: '5px 8px', cursor: 'pointer' }}>Close</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 14 }}>
            <div style={{ border: `1px solid ${border}`, borderRadius: 7, padding: 12 }}><strong style={{ color: ink }}>{selected[4]}</strong><div style={{ color: muted, fontSize: 12 }}>Average</div></div>
            <div style={{ border: `1px solid ${border}`, borderRadius: 7, padding: 12 }}><strong style={{ color: ink }}>{referenceStudents.find((student) => student.name === selected[0])?.attendance ?? '—'}</strong><div style={{ color: muted, fontSize: 12 }}>Attendance</div></div>
            <div style={{ border: `1px solid ${border}`, borderRadius: 7, padding: 12 }}><strong style={{ color: selected[5] === 'On track' ? '#16856b' : '#d55a63' }}>{selected[5]}</strong><div style={{ color: muted, fontSize: 12 }}>Status</div></div>
          </div>
        </section>
      )}
    </div>
  )
}
