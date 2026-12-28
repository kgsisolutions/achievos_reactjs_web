import { useState } from 'react'
import { referenceCourses, referenceStudents, TeacherMetricGrid } from '../reports/Reports'

type AttendanceStatus = 'Present' | 'Absent' | 'Late'

const initialStudents: { name: string; initials: string; status: AttendanceStatus; institution: string; course: string }[] = referenceStudents.map((student) => ({
  name: student.name,
  initials: student.initials,
  status: Number.parseInt(student.attendance, 10) < 88 ? 'Absent' : Number.parseInt(student.attendance, 10) < 92 ? 'Late' : 'Present',
  institution: student.institution,
  course: student.course,
}))

export default function Attendance({ night = false }: { night?: boolean }) {
  const [students, setStudents] = useState(initialStudents)
  const [dayOffset, setDayOffset] = useState(0)
  const [selectedCourseCode, setSelectedCourseCode] = useState(referenceCourses[0].code)
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'

  const selectedCourse = referenceCourses.find((course) => course.code === selectedCourseCode) ?? referenceCourses[0]
  const visibleStudents = students.filter((student) => student.institution === selectedCourse.institution && student.course === selectedCourse.title)
  const presentCount = visibleStudents.filter((student) => student.status === 'Present').length
  const lateCount = visibleStudents.filter((student) => student.status === 'Late').length
  const absentCount = visibleStudents.filter((student) => student.status === 'Absent').length
  const attendanceRate = visibleStudents.length ? Math.round(((presentCount + lateCount) / visibleStudents.length) * 100) : 0

  const setStatus = (name: string, status: AttendanceStatus) => {
    setStudents((current) => current.map((student) => (
      student.name === name ? { ...student, status } : student
    )))
  }

  const selectedDate = new Date()
  selectedDate.setDate(selectedDate.getDate() + dayOffset)
  const dateLabel = selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 18 }}>
        <select value={selectedCourseCode} onChange={(event) => setSelectedCourseCode(event.target.value)} aria-label="Course" style={{ height: 38, minWidth: 290, borderRadius: 7, border: `1px solid ${border}`, background: surface, color: ink, padding: '0 12px' }}>
          {referenceCourses.map((course) => <option key={`${course.institution}-${course.code}`} value={course.code}>{course.code}: {course.title}</option>)}
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={() => setStudents((current) => current.map((student) => student.institution === selectedCourse.institution && student.course === selectedCourse.title ? { ...student, status: 'Present' } : student))} style={{ height: 38, border: '1px solid var(--teacher-primary)', borderRadius: 7, background: surface, color: 'var(--teacher-primary)', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Mark All Present</button>
          <button type="button" onClick={() => alert('Attendance export started')} style={{ height: 38, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Export</button>
        </div>
      </div>

      <TeacherMetricGrid metrics={[
        { value: String(visibleStudents.length), label: 'Learners in sample roster', icon: 'people' },
        { value: `${attendanceRate}%`, label: 'Present or late today', icon: 'attendance' },
        { value: String(lateCount), label: 'Arriving late', icon: 'time' },
        { value: String(absentCount), label: 'Absent today', icon: 'support' },
      ]} />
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
              {visibleStudents.map((student) => (
                <tr key={student.name}>
                  <td style={{ width: 52, padding: '12px 18px', borderBottom: `1px solid ${border}` }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: night ? 'var(--teacher-primary)' : 'var(--teacher-primary-soft)', color: night ? '#fff' : 'var(--teacher-primary)', display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800 }}>{student.initials}</span>
                  </td>
                  <td style={{ padding: '12px 18px', borderBottom: `1px solid ${border}`, fontSize: 13, fontWeight: 700 }}>{student.name}</td>
                  <td style={{ padding: '12px 18px', borderBottom: `1px solid ${border}` }}>
                    <select
                      aria-label={`${student.name} attendance status`}
                      value={student.status}
                      onChange={(event) => setStatus(student.name, event.target.value as AttendanceStatus)}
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
