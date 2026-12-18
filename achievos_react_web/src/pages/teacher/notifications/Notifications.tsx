import { useState } from 'react'

export default function Notifications({ night = false }: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const notifications = [
    ['Exam draft submitted', 'Physics Mid Term draft is ready for review.', '10 minutes ago'],
    ['New student submission', '18 students submitted the Mathematics assignment.', '1 hour ago'],
    ['Timetable updated', 'Class 9-A Mathematics period moved to 14:00.', 'Yesterday'],
  ]
  return (
    <section style={{ background: night ? '#172033' : '#fff', border: `1px solid ${night ? '#293650' : '#e1e5ec'}`, borderRadius: 8, color: night ? '#edf2ff' : '#20283a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: `1px solid ${night ? '#293650' : '#e1e5ec'}` }}>
        <strong>Recent updates</strong>
        <button type="button" onClick={() => alert('All notifications marked as read')} style={{ border: 0, background: 'transparent', color: '#3157d5', fontWeight: 700, cursor: 'pointer' }}>Mark all read</button>
      </div>
      {notifications.map(([title, text, time], index) => (
        <article key={title} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ display: 'grid', gridTemplateColumns: '10px 1fr auto', gap: 14, padding: '18px 20px', borderBottom: index === notifications.length - 1 ? 0 : `1px solid ${night ? '#293650' : '#e1e5ec'}`, background: selected === index ? night ? '#25365d' : '#eef3ff' : 'transparent', boxShadow: selected === index ? 'inset 4px 0 #3157d5' : 'none', cursor: 'pointer' }}>
          <span style={{ width: 8, height: 8, marginTop: 5, borderRadius: '50%', background: index === 0 ? '#3157d5' : '#c8ced8' }} />
          <div><strong style={{ color: night ? '#edf2ff' : '#20283a' }}>{title}</strong><p style={{ margin: '5px 0 0', color: night ? '#9ba9c4' : '#697386', fontSize: 13 }}>{text}</p></div>
          <small style={{ color: night ? '#9ba9c4' : '#697386', whiteSpace: 'nowrap' }}>{time}</small>
        </article>
      ))}
    </section>
  )
}
