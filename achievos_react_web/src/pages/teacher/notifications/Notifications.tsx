import { useEffect, useState } from 'react'
import { referenceNotifications } from '../reports/Reports'

<<<<<<< HEAD
export default function Notifications({}: { night?: boolean }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All updates')
=======
export default function Notifications({ night = false, compact = false }: { night?: boolean; compact?: boolean }) {
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6
  const [selected, setSelected] = useState<number | null>(null)
  const [customAnnouncements, setCustomAnnouncements] = useState<Array<{ name: string; details?: string; term?: string }>>([])
  const staticNotifications = referenceNotifications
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
  const getCategory = (title: string, details: string) => {
    const text = `${title} ${details}`.toLowerCase()
    if (/exam|midterm|assessment|schedule/.test(text)) return 'Assessments'
    if (/assignment|problem set|problem sheet|submission|grade/.test(text)) return 'Coursework'
    return 'Community'
  }
  const filteredNotifications = notifications.filter(([title, details]) => (
    `${title} ${details}`.toLowerCase().includes(query.trim().toLowerCase())
    && (category === 'All updates' || getCategory(title, details) === category)
  ))
  return (
<<<<<<< HEAD
    <div>
      <section style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, color: 'var(--teacher-ink)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: '14px 18px', borderBottom: '1px solid var(--teacher-border)' }}>
        <div><h2 style={{ margin: 0, fontSize: 18 }}>Recent updates</h2><p style={{ margin: '4px 0 0', color: 'var(--teacher-muted)', fontSize: 12 }}>{notifications.length} academic notifications and announcements</p></div>
        <button type="button" onClick={() => alert('All notifications marked as read')} style={{ border: 0, background: 'transparent', color: 'var(--teacher-primary)', fontWeight: 700, cursor: 'pointer' }}>Mark all read</button>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '12px 18px', borderBottom: '1px solid var(--teacher-border)' }}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search updates" placeholder="Search updates..." style={{ height: 34, minWidth: 180, flex: 1, border: '1px solid var(--teacher-border)', borderRadius: 6, background: 'var(--teacher-surface)', color: 'var(--teacher-ink)', padding: '0 10px', fontSize: 12 }} />
        <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter updates by category" style={{ height: 34, border: '1px solid var(--teacher-border)', borderRadius: 6, background: 'var(--teacher-surface)', color: 'var(--teacher-ink)', padding: '0 10px', fontSize: 12 }}>
          {['All updates', 'Assessments', 'Coursework', 'Community'].map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      {filteredNotifications.map(([title, text, time], index) => (
        <article key={`${title}-${text}-${time}`} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ display: 'grid', gridTemplateColumns: '10px 1fr auto', gap: 14, padding: '18px 20px', borderBottom: index === filteredNotifications.length - 1 ? 0 : '1px solid var(--teacher-border)', background: selected === index ? 'var(--teacher-primary-soft)' : 'transparent', boxShadow: selected === index ? 'inset 4px 0 var(--teacher-primary), inset 0 -1px 0 var(--teacher-primary)' : 'none', cursor: 'pointer', transition: 'background-color .16s ease, box-shadow .16s ease' }}>
          <span style={{ width: 8, height: 8, marginTop: 5, borderRadius: '50%', background: index === 0 ? 'var(--teacher-primary)' : 'var(--teacher-primary-soft)' }} />
          <div><div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}><strong style={{ color: 'var(--teacher-ink)' }}>{title}</strong><small style={{ border: '1px solid var(--teacher-border)', borderRadius: 999, color: 'var(--teacher-muted)', padding: '2px 7px', fontSize: 10 }}>{getCategory(title, text)}</small></div><p style={{ margin: '5px 0 0', color: 'var(--teacher-muted)', fontSize: 13 }}>{text}</p></div>
          <small style={{ color: 'var(--teacher-muted)', whiteSpace: 'nowrap' }}>{time}</small>
=======
    <section style={{ background: night ? '#172033' : '#fff', border: compact ? 0 : `1px solid ${night ? '#293650' : '#e1e5ec'}`, borderRadius: compact ? 0 : 8, color: night ? '#edf2ff' : '#20283a' }}>
      {!compact && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderBottom: `1px solid ${night ? '#293650' : '#e1e5ec'}` }}>
          <strong>Recent updates</strong>
          <button type="button" onClick={() => alert('All notifications marked as read')} style={{ border: 0, background: 'transparent', color: '#3157d5', fontWeight: 700, cursor: 'pointer' }}>Mark all read</button>
        </div>
      )}
      {notifications.map(([title, text, time], index) => (
        <article key={title} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ display: 'grid', gridTemplateColumns: '10px 1fr auto', gap: 14, padding: compact ? '13px 16px' : '18px 20px', borderBottom: index === notifications.length - 1 ? 0 : `1px solid ${night ? '#293650' : '#e1e5ec'}`, background: selected === index ? night ? '#25365d' : '#eef3ff' : 'transparent', boxShadow: selected === index ? 'inset 4px 0 #3157d5' : 'none', cursor: 'pointer' }}>
          <span style={{ width: 8, height: 8, marginTop: 5, borderRadius: '50%', background: index === 0 ? '#3157d5' : '#c8ced8' }} />
          <div><strong style={{ color: night ? '#edf2ff' : '#20283a' }}>{title}</strong><p style={{ margin: '5px 0 0', color: night ? '#9ba9c4' : '#697386', fontSize: 13 }}>{text}</p></div>
          <small style={{ color: night ? '#9ba9c4' : '#697386', whiteSpace: 'nowrap' }}>{time}</small>
>>>>>>> 3dc6fd7d65d3e529138fed7787945ff9cfc841c6
        </article>
      ))}
      {filteredNotifications.length === 0 && <div style={{ padding: 28, textAlign: 'center', color: 'var(--teacher-muted)', fontSize: 13 }}>No updates match your search and category.</div>}
      </section>
    </div>
  )
}
