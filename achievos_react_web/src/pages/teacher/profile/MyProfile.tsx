import { useState } from 'react'
import { referenceSummary } from '../reports/Reports'

export default function MyProfile({}: { night?: boolean }) {
  const [selected, setSelected] = useState<'profile' | 'responsibilities' | null>(null)
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const text = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) minmax(220px, 1fr)', gap: 16 }}>
        <section onMouseEnter={() => setSelected('profile')} onMouseLeave={() => setSelected(null)} style={{ background: surface, border: `2px solid ${selected === 'profile' ? 'var(--teacher-primary)' : border}`, borderRadius: 8, padding: 24, color: text, boxShadow: selected === 'profile' ? '0 0 0 3px var(--teacher-primary-soft)' : 'none', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: `1px solid ${border}`, paddingBottom: 18 }}>
          <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--teacher-primary)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, fontWeight: 800 }}>DT</span>
          <div style={{ flex: 1 }}><h2 style={{ margin: '0 0 5px' }}>Dr. Teacher</h2><span style={{ color: muted, fontSize: 13 }}>Faculty account · Science & Mathematics</span></div>
          <button type="button" onClick={() => alert('Profile editor opened')} style={{ height: 36, border: '1px solid var(--teacher-primary)', borderRadius: 7, background: surface, color: 'var(--teacher-primary)', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Edit profile</button>
        </div>
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, margin: '20px 0 0' }}>
          {[
            ['Employee ID', 'TCH-1048'],
            ['Department', 'Science & Mathematics'],
            ['Email', 'teacher@achievos.com'],
            ['Phone', '+91 98765 43210'],
          ].map(([label, value]) => <div key={label}><dt style={{ color: '#697386', fontSize: 12 }}>{label}</dt><dd style={{ margin: '5px 0 0', fontWeight: 700 }}>{value}</dd></div>)}
        </dl>
        </section>
        <aside onMouseEnter={() => setSelected('responsibilities')} onMouseLeave={() => setSelected(null)} style={{ background: surface, border: `2px solid ${selected === 'responsibilities' ? 'var(--teacher-primary)' : border}`, borderRadius: 8, padding: 20, color: text, boxShadow: selected === 'responsibilities' ? '0 0 0 3px var(--teacher-primary-soft)' : 'none', cursor: 'pointer' }}>
        <h2 style={{ marginTop: 0, fontSize: 17 }}>Responsibilities</h2>
        {[[String(referenceSummary.classes), 'Active classes'], [String(referenceSummary.students), 'Students'], [String(referenceSummary.subjects), 'Subjects']].map(([value, label]) => <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: `1px solid ${border}`, padding: '12px 0' }}><strong style={{ color: 'var(--teacher-primary)', fontSize: 22, minWidth: 45 }}>{value}</strong><span style={{ color: muted, fontSize: 13 }}>{label}</span></div>)}
        </aside>
      </div>
    </div>
  )
}
