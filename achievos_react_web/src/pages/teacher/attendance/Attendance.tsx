import { useState } from 'react'

type AttendanceStatus = 'Present' | 'Absent' | 'Late'

const initialStudents: { name: string; initials: string; status: AttendanceStatus }[] = [
  { name: 'Aarav Thompson', initials: 'AT', status: 'Present' },
  { name: 'Benjamin Lee', initials: 'BL', status: 'Present' },
  { name: 'Chloe Patel', initials: 'CP', status: 'Absent' },
  { name: 'Daniel Kim', initials: 'DK', status: 'Present' },
  { name: 'Emma Rodriguez', initials: 'ER', status: 'Present' },
]

export default function Attendance({ night = false }: { night?: boolean }) {
  const [students, setStudents] = useState(initialStudents)
  const [dayOffset, setDayOffset] = useState(0)
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'

  const setStatus = (index: number, status: AttendanceStatus) => {
    setStudents((current) => current.map((student, studentIndex) => (
      studentIndex === index ? { ...student, status } : student
    )))
  }

  const selectedDate = new Date(2025, 9, 6 + dayOffset)
  const dateLabel = selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 18 }}>
        <select aria-label="Course" style={{ height: 38, minWidth: 290, borderRadius: 7, border: `1px solid ${border}`, background: surface, color: ink, padding: '0 12px' }}>
          <option>CS50: Introduction to Computer Science</option>
          <option>MATH 401: Advanced Mathematics</option>
          <option>PHY 302: Applied Physics</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => setStudents((current) => current.map((student) => ({ ...student, status: 'Present' })))} style={{ height: 38, border: '1px solid var(--teacher-primary)', borderRadius: 7, background: surface, color: 'var(--teacher-primary)', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Mark All Present</button>
          <button type="button" onClick={() => alert('Attendance export started')} style={{ height: 38, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Export</button>
        </div>
      </div>

      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '16px 18px', borderBottom: `1px solid ${border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button type="button" aria-label="Previous day" onClick={() => setDayOffset((offset) => offset - 1)} style={{ width: 30, height: 30, border: `1px solid ${border}`, borderRadius: 6, background: surface, color: ink, cursor: 'pointer' }}>‹</button>
            <strong style={{ color: ink, fontSize: 14 }}>{dateLabel}</strong>
            <button type="button" aria-label="Next day" onClick={() => setDayOffset((offset) => offset + 1)} style={{ width: 30, height: 30, border: `1px solid ${border}`, borderRadius: 6, background: surface, color: ink, cursor: 'pointer' }}>›</button>
          </div>
          <strong style={{ color: ink, fontSize: 18 }}>Attendance</strong>
          <span style={{ color: muted, fontSize: 12 }}>Status</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', color: ink }}>
            <thead>
              <tr>
                {['', 'Student', 'Status'].map((head) => (
                    <th key={head} style={{ textAlign: 'left', padding: '12px 18px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <tr key={student.name}>
                  <td style={{ width: 52, padding: '12px 18px', borderBottom: `1px solid ${border}` }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: night ? 'var(--teacher-primary)' : 'var(--teacher-primary-soft)', color: night ? '#fff' : 'var(--teacher-primary)', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800 }}>{student.initials}</span>
                  </td>
                  <td style={{ padding: '12px 18px', borderBottom: `1px solid ${border}`, fontSize: 13, fontWeight: 700 }}>{student.name}</td>
                  <td style={{ padding: '12px 18px', borderBottom: `1px solid ${border}` }}>
                    <select
                      aria-label={`${student.name} attendance status`}
                      value={student.status}
                      onChange={(event) => setStatus(index, event.target.value as AttendanceStatus)}
                      style={{ height: 34, minWidth: 150, border: `1px solid ${border}`, borderRadius: 6, background: surface, color: student.status === 'Absent' ? '#d55a63' : student.status === 'Late' ? '#d39a27' : '#16856b', padding: '0 9px', fontSize: 12, fontWeight: 700 }}
                    >
                      <option value="Present">● Present</option>
                      <option value="Absent">● Absent</option>
                      <option value="Late">● Late</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
