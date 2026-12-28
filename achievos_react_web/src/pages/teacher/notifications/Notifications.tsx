import { useEffect, useState } from 'react'

export default function Notifications({}: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [customAnnouncements, setCustomAnnouncements] = useState<Array<{ name: string; details?: string; term?: string }>>([])
  const staticNotifications = [
    ['Exam draft submitted', 'Physics Mid Term draft is ready for review.', '10 minutes ago'],
    ['New student submission', '18 students submitted the Mathematics assignment.', '1 hour ago'],
    ['Timetable updated', 'Class 9-A Mathematics period moved to 14:00.', 'Yesterday'],
  ]
  const selectedTerm = (() => {
    try { return localStorage.getItem('sim-erp-teacher-term') || '2026–27' } catch { return '2026–27' }
  })()

  useEffect(() => {
    const loadAnnouncements = () => {
      try {
        setCustomAnnouncements(JSON.parse(localStorage.getItem('sim-erp-teacher-announcement') || '[]') as Array<{ name: string; details?: string; term?: string }>)
      } catch {
        setCustomAnnouncements([])
      }
    }
    loadAnnouncements()
    window.addEventListener('sim-erp-data-updated', loadAnnouncements)
    window.addEventListener('storage', loadAnnouncements)
    return () => {
      window.removeEventListener('sim-erp-data-updated', loadAnnouncements)
      window.removeEventListener('storage', loadAnnouncements)
    }
  }, [])

  const notifications = [
    ...staticNotifications,
    ...customAnnouncements
      .filter((item) => !item.term || item.term === selectedTerm)
      .map((item) => [item.name, item.details || 'Announcement', 'Just now']),
  ]
  return (
    <section style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, color: 'var(--teacher-ink)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: '1px solid var(--teacher-border)' }}>
        <strong>Recent updates</strong>
        <button type="button" onClick={() => alert('All notifications marked as read')} style={{ border: 0, background: 'transparent', color: 'var(--teacher-primary)', fontWeight: 700, cursor: 'pointer' }}>Mark all read</button>
      </div>
      {notifications.map(([title, text, time], index) => (
        <article key={title} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ display: 'grid', gridTemplateColumns: '10px 1fr auto', gap: 14, padding: '18px 20px', borderBottom: index === notifications.length - 1 ? 0 : '1px solid var(--teacher-border)', background: selected === index ? 'var(--teacher-surface-2)' : 'transparent', boxShadow: selected === index ? 'inset 4px 0 var(--teacher-primary)' : 'none', cursor: 'pointer' }}>
          <span style={{ width: 8, height: 8, marginTop: 5, borderRadius: '50%', background: index === 0 ? 'var(--teacher-primary)' : '#c8ced8' }} />
          <div><strong style={{ color: 'var(--teacher-ink)' }}>{title}</strong><p style={{ margin: '5px 0 0', color: 'var(--teacher-muted)', fontSize: 13 }}>{text}</p></div>
          <small style={{ color: 'var(--teacher-muted)', whiteSpace: 'nowrap' }}>{time}</small>
        </article>
      ))}
    </section>
  )
}
