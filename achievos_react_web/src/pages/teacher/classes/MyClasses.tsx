export default function MyClasses() {
  const classes = [
    ['Mathematics', 'MATH 101', 'Class 10-A', '32 students', '#86a8d8'],
    ['Physics', 'PHY 102', 'Class 10-B', '30 students', '#ad7aa9'],
    ['Mathematics', 'MATH 101', 'Class 9-A', '28 students', '#69aeb7'],
    ['Science', 'SCI 103', 'Class 9-B', '31 students', '#91a85b'],
  ]

  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
      {classes.map(([title, code, className, students, color]) => (
        <article key={`${title}-${className}`} style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, overflow: 'hidden', boxShadow: '0 2px 8px rgba(27,39,75,0.08)' }}>
          <div style={{ height: 80, background: color, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 32, fontWeight: 800 }}>{title[0]}</div>
          <div style={{ padding: 16 }}>
            <strong style={{ color: '#20283a' }}>{title}</strong>
            <div style={{ color: '#697386', fontSize: 13, marginTop: 4 }}>{code} · {className}</div>
            <div style={{ borderTop: '1px solid #e1e5ec', marginTop: 14, paddingTop: 12, color: '#697386', fontSize: 12 }}>{students} · View roster</div>
          </div>
        </article>
      ))}
    </section>
  )
}
