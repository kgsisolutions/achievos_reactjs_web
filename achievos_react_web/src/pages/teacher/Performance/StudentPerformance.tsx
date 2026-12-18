export default function StudentPerformance() {
  const students = [
    ['Aarav Sharma', '10-A', '92%', '+5%', 'On track'],
    ['Diya Patel', '10-A', '88%', '+3%', 'On track'],
    ['Rohan Mehta', '10-B', '76%', '-2%', 'Needs attention'],
  ]
  return (
    <div>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 16 }}>
        {[['82%', 'Class average'], ['184', 'Students tracked'], ['89%', 'Top class']].map(([value, label]) => (
          <article key={label} style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, padding: 18 }}><strong style={{ display: 'block', fontSize: 26 }}>{value}</strong><span style={{ color: '#697386', fontSize: 13 }}>{label}</span></article>
        ))}
      </section>
      <div style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, overflowX: 'auto' }}>
        <table style={{ width: '100%', minWidth: 620, borderCollapse: 'collapse' }}>
          <thead><tr>{['Student', 'Class', 'Average', 'Change', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: '#f7f8fb', borderBottom: '1px solid #e1e5ec', color: '#697386', fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{students.map((student) => <tr key={student[0]}>{student.map((value, index) => <td key={value} style={{ padding: '15px 16px', borderBottom: '1px solid #edf0f4', color: index === 4 && value === 'Needs attention' ? '#a82a3a' : '#20283a', fontSize: 13 }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
