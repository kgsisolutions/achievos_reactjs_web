import { useState } from 'react'

export default function MyClasses({ night = false }: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const classes = [
    ['Mathematics', 'MATH 101', 'Class 10-A', '32 students', '#86a8d8'],
    ['Physics', 'PHY 102', 'Class 10-B', '30 students', '#ad7aa9'],
    ['Mathematics', 'MATH 101', 'Class 9-A', '28 students', '#69aeb7'],
    ['Science', 'SCI 103', 'Class 9-B', '31 students', '#91a85b'],
  ]

  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
      {classes.map(([title, code, className, students, color], index) => (
        <article
          key={`${title}-${className}`}
          onMouseEnter={() => setSelected(index)}
          onMouseLeave={() => setSelected(null)}
          style={{
            background: night ? '#172033' : '#fff',
            border: `2px solid ${selected === index ? '#3157d5' : night ? '#293650' : '#e1e5ec'}`,
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: selected === index ? '0 0 0 3px rgba(49,87,213,.22), 0 8px 24px rgba(49,87,213,.18)' : night ? '0 8px 24px rgba(0,0,0,.22)' : '0 2px 8px rgba(27,39,75,0.08)',
            cursor: 'pointer',
          }}
        >
          <div style={{ height: 80, background: color, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 32, fontWeight: 800 }}>{title[0]}</div>
          <div style={{ padding: 16 }}>
            <strong style={{ color: night ? '#edf2ff' : '#20283a', fontSize: 16 }}>{title}</strong>
            <div style={{ color: night ? '#9ba9c4' : '#697386', fontSize: 13, marginTop: 4 }}>{code} · {className}</div>
            <div style={{ color: night ? '#9ba9c4' : '#697386', fontSize: 12, marginTop: 8 }}>{students}</div>
            <div style={{ display: 'flex', gap: 8, borderTop: `1px solid ${night ? '#293650' : '#e1e5ec'}`, marginTop: 14, paddingTop: 12 }}>
              <button type="button" onClick={() => alert(`Opening ${title} — ${className}`)} style={{ flex: 1, height: 34, border: 0, borderRadius: 6, background: '#3157d5', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Open class</button>
              <button type="button" onClick={() => alert(`Opening roster for ${className}`)} style={{ height: 34, border: `1px solid ${night ? '#405070' : '#d7dce5'}`, borderRadius: 6, background: night ? '#202a40' : '#fff', color: night ? '#dbe4f7' : '#697386', padding: '0 10px', cursor: 'pointer' }}>Roster</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
