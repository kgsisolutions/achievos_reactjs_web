export default function Reports({ night = false }: { night?: boolean }) {
  const ink = night ? '#edf2ff' : '#20283a'
  const muted = night ? '#9ba9c4' : '#697386'
  const surface = night ? '#172033' : '#fff'
  const border = night ? '#293650' : '#e1e5ec'
  const rows = [
    ['Advanced Mathematics', '32', '85%', '92%', '6'],
    ['Applied Physics', '30', '78%', '88%', '4'],
    ['Environmental Science', '28', '82%', '90%', '3'],
    ['Computer Science', '34', '88%', '94%', '2'],
  ]
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(150px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[['82%', 'Class average'], ['184', 'Students tracked'], ['89%', 'Highest course average']].map(([value, label]) => (
          <section key={label} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}><strong style={{ display: 'block', color: ink, fontSize: 26 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span></section>
        ))}
      </div>
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderBottom: `1px solid ${border}` }}>
          <strong style={{ color: ink }}>Course Performance</strong>
          <button type="button" onClick={() => alert('Grade report export started')} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px', cursor: 'pointer' }}>Export Grades</button>
        </div>
        <table style={{ width: '100%', minWidth: 700, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Course', 'Students', 'Average', 'Attendance', 'At risk'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: night ? '#202a40' : '#f7f8fb', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={`${row[0]}-${index}`} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </section>
    </div>
  )
}
