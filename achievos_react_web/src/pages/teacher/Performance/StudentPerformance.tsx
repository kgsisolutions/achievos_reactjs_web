import { useState } from 'react'

export default function StudentPerformance({}: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const students = [
    ['Aarav Sharma', '10-A', '92%', '+5%', 'On track'],
    ['Diya Patel', '10-A', '88%', '+3%', 'On track'],
    ['Rohan Mehta', '10-B', '76%', '-2%', 'Needs attention'],
  ]
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button type="button" onClick={() => alert('Performance report export started')} style={{ height: 38, border: '1px solid var(--teacher-primary)', borderRadius: 7, background: 'var(--teacher-surface)', color: 'var(--teacher-primary)', padding: '0 14px', fontWeight: 700, cursor: 'pointer' }}>Export report</button>
      </div>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[['82%', 'Class average'], ['184', 'Students tracked'], ['89%', 'Top class']].map(([value, label]) => (
          <article key={label} style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, padding: 18, color: 'var(--teacher-ink)' }}><strong style={{ display: 'block', fontSize: 26 }}>{value}</strong><span style={{ color: 'var(--teacher-muted)', fontSize: 13 }}>{label}</span></article>
        ))}
      </section>
      <div style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse', color: 'var(--teacher-ink)' }}>
          <thead><tr>{['Student', 'Class', 'Average', 'Change', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: 'var(--teacher-table-head)', borderBottom: '1px solid var(--teacher-border)', color: 'var(--teacher-muted)', fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{students.map((student, rowIndex) => <tr key={student[0]} onMouseEnter={() => setSelected(rowIndex)} onMouseLeave={() => setSelected(null)} style={{ background: selected === rowIndex ? 'var(--teacher-surface-2)' : 'transparent', cursor: 'pointer', boxShadow: selected === rowIndex ? 'inset 4px 0 var(--teacher-primary)' : 'none' }}>{student.map((value, index) => <td key={value} style={{ padding: '15px 16px', borderBottom: '1px solid var(--teacher-border)', color: index === 4 && value === 'Needs attention' ? '#ff7b86' : 'var(--teacher-ink)', fontSize: 13, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
