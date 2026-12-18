export default function Notifications() {
  const notifications = [
    ['Exam draft submitted', 'Physics Mid Term draft is ready for review.', '10 minutes ago'],
    ['New student submission', '18 students submitted the Mathematics assignment.', '1 hour ago'],
    ['Timetable updated', 'Class 9-A Mathematics period moved to 14:00.', 'Yesterday'],
  ]
  return (
    <section style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8 }}>
      {notifications.map(([title, text, time], index) => (
        <article key={title} style={{ display: 'grid', gridTemplateColumns: '10px 1fr auto', gap: 14, padding: '18px 20px', borderBottom: index === notifications.length - 1 ? 0 : '1px solid #e1e5ec' }}>
          <span style={{ width: 8, height: 8, marginTop: 5, borderRadius: '50%', background: index === 0 ? '#3157d5' : '#c8ced8' }} />
          <div><strong style={{ color: '#20283a' }}>{title}</strong><p style={{ margin: '5px 0 0', color: '#697386', fontSize: 13 }}>{text}</p></div>
          <small style={{ color: '#697386', whiteSpace: 'nowrap' }}>{time}</small>
        </article>
      ))}
    </section>
  )
}
