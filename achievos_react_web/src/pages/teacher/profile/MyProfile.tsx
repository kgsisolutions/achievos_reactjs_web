import { useState } from 'react'

export default function MyProfile({ night = false, compact = false }: { night?: boolean; compact?: boolean }) {
  const [selected, setSelected] = useState<'profile' | 'responsibilities' | null>(null)
  const surface = night ? '#172033' : '#fff'
  const border = night ? '#293650' : '#e1e5ec'
  const text = night ? '#edf2ff' : '#20283a'
  const muted = night ? '#9ba9c4' : '#697386'
  return (
    <div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr' : 'minmax(260px, 2fr) minmax(220px, 1fr)', gap: 16 }}>
      <section onMouseEnter={() => setSelected('profile')} onMouseLeave={() => setSelected(null)} style={{ background: surface, border: `2px solid ${selected === 'profile' ? '#3157d5' : border}`, borderRadius: 8, padding: compact ? 16 : 24, color: text, boxShadow: selected === 'profile' ? '0 0 0 3px rgba(49,87,213,.22)' : 'none', cursor: 'pointer' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: `1px solid ${border}`, paddingBottom: 18 }}>
          <span style={{ width: compact ? 56 : 72, height: compact ? 56 : 72, borderRadius: '50%', background: '#3157d5', color: '#fff', display: 'grid', placeItems: 'center', fontSize: compact ? 22 : 28, fontWeight: 800 }}>T</span>
          <div style={{ flex: 1 }}><h2 style={{ margin: '0 0 5px' }}>Teacher</h2><span style={{ color: muted, fontSize: 13 }}>Senior Mathematics & Science Teacher</span></div>
          {!compact && <button type="button" onClick={() => alert('Profile editor opened')} style={{ height: 36, border: '1px solid #3157d5', borderRadius: 7, background: '#fff', color: '#3157d5', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>Edit profile</button>}
        </div>
        <dl style={{ display: 'grid', gridTemplateColumns: compact ? 'repeat(2, minmax(0, 1fr))' : 'repeat(auto-fit, minmax(220px, 1fr))', gap: compact ? 14 : 18, margin: '20px 0 0' }}>
          {[
            ['Employee ID', 'TCH-1048'],
            ['Department', 'Science & Mathematics'],
            ['Email', 'teacher@achievos.com'],
            ['Phone', '+91 98765 43210'],
          ].map(([label, value]) => <div key={label}><dt style={{ color: '#697386', fontSize: 12 }}>{label}</dt><dd style={{ margin: '5px 0 0', fontWeight: 700 }}>{value}</dd></div>)}
        </dl>
      </section>
      <aside onMouseEnter={() => setSelected('responsibilities')} onMouseLeave={() => setSelected(null)} style={{ background: surface, border: `2px solid ${selected === 'responsibilities' ? '#3157d5' : border}`, borderRadius: 8, padding: compact ? 16 : 20, color: text, boxShadow: selected === 'responsibilities' ? '0 0 0 3px rgba(49,87,213,.22)' : 'none', cursor: 'pointer' }}>
        <h2 style={{ marginTop: 0, fontSize: 17 }}>Responsibilities</h2>
        {[['6', 'Active classes'], ['184', 'Students'], ['3', 'Subjects']].map(([value, label]) => <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid #e1e5ec', padding: '12px 0' }}><strong style={{ color: '#3157d5', fontSize: 22, minWidth: 45 }}>{value}</strong><span style={{ color: '#697386', fontSize: 13 }}>{label}</span></div>)}
      </aside>
    </div>
  )
}
