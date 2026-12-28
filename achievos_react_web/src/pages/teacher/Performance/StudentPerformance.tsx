import { useState } from 'react'

export default function StudentPerformance({ night = false }: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const students = [
    ['Aarav Sharma', '10-A', '92%', '+5%', 'On track'],
    ['Diya Patel', '10-A', '88%', '+3%', 'On track'],
    ['Rohan Mehta', '10-B', '76%', '-2%', 'Needs attention'],
  ]
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button type="button" onClick={() => alert('Performance report export started')} style={{ height: 38, border: '1px solid #3157d5', borderRadius: 7, background: night ? '#172033' : '#fff', color: '#79a7ff', padding: '0 14px', fontWeight: 700, cursor: 'pointer' }}>Export report</button>
      </div>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[['82%', 'Class average'], ['184', 'Students tracked'], ['89%', 'Top class']].map(([value, label]) => (
          <article key={label} style={{ background: night ? '#172033' : '#fff', border: `1px solid ${night ? '#293650' : '#e1e5ec'}`, borderRadius: 8, padding: 18, color: night ? '#edf2ff' : '#20283a' }}><strong style={{ display: 'block', fontSize: 26 }}>{value}</strong><span style={{ color: night ? '#9ba9c4' : '#697386', fontSize: 13 }}>{label}</span></article>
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
        </table>
      </div>
    </div>
  )
}
