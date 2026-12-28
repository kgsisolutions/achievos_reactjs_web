import { useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { referenceCourses, referenceStudents, referenceSummary, TeacherMetricGrid } from '../reports/Reports'

export default function StudentPerformance({ night = false }: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
<<<<<<< HEAD
  const students = [...referenceStudents].sort((left, right) => Number.parseInt(right.average, 10) - Number.parseInt(left.average, 10))
  const flaggedCount = referenceStudents.filter((student) => student.status === 'Needs attention').length
  const highestAverage = Math.max(...referenceStudents.map((student) => Number.parseInt(student.average, 10)))
  const coursePerformance = referenceCourses.map((course) => ({ code: course.code, average: course.average, attendance: course.attendance }))
=======
  const [hovered, setHovered] = useState<number | null>(null)
  const students = [
    ['Aarav Sharma', '10-A', '92%', '+5%', 'On track'],
    ['Diya Patel', '10-A', '88%', '+3%', 'On track'],
    ['Rohan Mehta', '10-B', '76%', '-2%', 'Needs attention'],
  ]
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button type="button" onClick={() => alert('Performance report export started')} style={{ height: 38, border: '1px solid var(--teacher-primary)', borderRadius: 7, background: 'var(--teacher-surface)', color: 'var(--teacher-primary)', padding: '0 14px', fontWeight: 700, cursor: 'pointer' }}>Export report</button>
      </div>
<<<<<<< HEAD
      <TeacherMetricGrid metrics={[
        { value: `${referenceSummary.average}%`, label: 'Weighted class average', icon: 'progress' },
        { value: String(referenceStudents.length), label: 'Student profiles in sample', icon: 'people' },
        { value: `${highestAverage}%`, label: 'Highest sample average', icon: 'recognition' },
        { value: String(flaggedCount), label: 'Sample learners flagged', icon: 'support' },
      ]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 14, marginBottom: 16 }}>
        <section style={{ display: 'grid', placeItems: 'center', alignContent: 'center', minHeight: 280, background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, padding: 20, color: 'var(--teacher-ink)' }}>
          <h2 style={{ margin: '0 0 18px', fontSize: 16 }}>Academic performance</h2>
          <div role="img" aria-label={`Class average ${referenceSummary.average} percent`} style={{ width: 132, height: 132, display: 'grid', placeItems: 'center', borderRadius: '50%', background: `conic-gradient(var(--teacher-primary) ${referenceSummary.average}%, var(--teacher-primary-soft) 0)` }}>
            <div style={{ width: 104, height: 104, display: 'grid', placeItems: 'center', alignContent: 'center', borderRadius: '50%', background: 'var(--teacher-surface)' }}>
              <strong style={{ fontSize: 28 }}>{referenceSummary.average}%</strong><span style={{ color: 'var(--teacher-muted)', fontSize: 11 }}>Class average</span>
            </div>
          </div>
          <p style={{ maxWidth: 210, margin: '16px 0 0', color: 'var(--teacher-muted)', fontSize: 12, lineHeight: 1.5, textAlign: 'center' }}>A combined view of course outcomes for the current academic term.</p>
        </section>
        <section style={{ minWidth: 0, background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, padding: 18 }}>
          <h2 style={{ margin: 0, color: 'var(--teacher-ink)', fontSize: 16 }}>Course performance profile</h2>
          <p style={{ margin: '5px 0 10px', color: 'var(--teacher-muted)', fontSize: 12 }}>Achievement and attendance compared across courses.</p>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={coursePerformance} margin={{ top: 8, right: 12, left: -18, bottom: 4 }}>
                <CartesianGrid stroke="var(--teacher-border)" vertical={false} />
                <XAxis dataKey="code" axisLine={false} tickLine={false} tick={{ fill: 'var(--teacher-muted)', fontSize: 10 }} interval="preserveStartEnd" />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: 'var(--teacher-muted)', fontSize: 10 }} tickFormatter={(value: number) => `${value}%`} />
                <Tooltip contentStyle={{ background: 'var(--teacher-surface)', borderColor: 'var(--teacher-border)', borderRadius: 8, color: 'var(--teacher-ink)' }} />
                <Legend wrapperStyle={{ color: 'var(--teacher-muted)', fontSize: 11 }} />
                <Line type="monotone" dataKey="average" name="Average" stroke="var(--teacher-primary)" strokeWidth={3} dot={{ r: 3, fill: 'var(--teacher-primary)' }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="attendance" name="Attendance" stroke="var(--teacher-primary-hover)" strokeWidth={2} strokeDasharray="5 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <div style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ padding: '15px 18px', borderBottom: '1px solid var(--teacher-border)' }}>
          <h2 style={{ margin: 0, color: 'var(--teacher-ink)', fontSize: 18 }}>Student outcomes</h2>
          <p style={{ margin: '4px 0 0', color: 'var(--teacher-muted)', fontSize: 12 }}>Review progress and prioritize targeted academic support.</p>
        </div>
        <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', color: 'var(--teacher-ink)' }}>
          <thead><tr>{['Student', 'Course', 'Average', 'Change', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: '1px solid var(--teacher-border)', color: 'var(--teacher-muted)', fontSize: 11, letterSpacing: '.04em', textTransform: 'uppercase' }}>{head}</th>)}</tr></thead>
          <tbody>{students.map((student, rowIndex) => <tr key={student.name} onMouseEnter={() => setSelected(rowIndex)} onMouseLeave={() => setSelected(null)} style={{ background: selected === rowIndex ? 'var(--teacher-surface-2)' : 'transparent', cursor: 'pointer' }}>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--teacher-border)', fontWeight: 700 }}>{student.name}</td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--teacher-border)' }}>{student.course}</td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--teacher-border)', fontWeight: 700 }}>{student.average}</td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--teacher-border)', color: student.change.startsWith('+') ? '#16856b' : 'var(--teacher-ink)', fontWeight: 700 }}>{student.change}</td>
            <td style={{ padding: '12px 16px', borderBottom: '1px solid var(--teacher-border)' }}><span style={{ color: student.status === 'On track' ? '#16856b' : '#d55a63', fontWeight: 700, fontSize: 12 }}>{student.status}</span></td>
          </tr>)}</tbody>
=======
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[['82%', 'Class average'], ['184', 'Students tracked'], ['89%', 'Top class']].map(([value, label]) => (
          <article key={label} style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, padding: 18, color: 'var(--teacher-ink)' }}><strong style={{ display: 'block', fontSize: 26 }}>{value}</strong><span style={{ color: 'var(--teacher-muted)', fontSize: 13 }}>{label}</span></article>
        ))}
      </section>
      <div style={{ background: night ? '#172033' : '#fff', border: `1px solid ${night ? '#293650' : '#e1e5ec'}`, borderRadius: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', color: night ? '#edf2ff' : '#20283a' }}>
          <thead><tr>{['Student', 'Class', 'Average', 'Change', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: night ? '#202a40' : '#f7f8fb', borderBottom: `1px solid ${night ? '#293650' : '#e1e5ec'}`, color: night ? '#b8c4db' : '#697386', fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{students.map((student, rowIndex) => {
            const highlighted = selected === rowIndex || hovered === rowIndex
            return (
              <tr
                key={student[0]}
                tabIndex={0}
                onClick={() => setSelected(rowIndex)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelected(rowIndex)
                  }
                }}
                onFocus={() => setHovered(rowIndex)}
                onBlur={() => setHovered(null)}
                onMouseEnter={() => setHovered(rowIndex)}
                onMouseLeave={() => setHovered(null)}
                style={{ background: highlighted ? night ? '#25365d' : '#eef3ff' : 'transparent', cursor: 'pointer', boxShadow: highlighted ? 'inset 4px 0 #3157d5' : 'none', outline: 'none' }}
              >
                {student.map((value, index) => <td key={value} style={{ padding: '15px 16px', borderBottom: `1px solid ${night ? '#293650' : '#edf0f4'}`, color: index === 4 && value === 'Needs attention' ? '#ff7b86' : night ? '#edf2ff' : '#20283a', fontSize: 13, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}
              </tr>
            )
          })}</tbody>
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6
        </table>
      </div>
    </div>
  )
}
