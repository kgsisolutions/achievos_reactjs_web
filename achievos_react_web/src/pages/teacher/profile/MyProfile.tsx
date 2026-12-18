export default function MyProfile() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) minmax(220px, 1fr)', gap: 16 }}>
      <section style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid #e1e5ec', paddingBottom: 18 }}>
          <span style={{ width: 72, height: 72, borderRadius: '50%', background: '#3157d5', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 28, fontWeight: 800 }}>T</span>
          <div><h2 style={{ margin: '0 0 5px' }}>Teacher</h2><span style={{ color: '#697386', fontSize: 13 }}>Senior Mathematics & Science Teacher</span></div>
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
      <aside style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, padding: 20 }}>
        <h2 style={{ marginTop: 0, fontSize: 17 }}>Responsibilities</h2>
        {[['6', 'Active classes'], ['184', 'Students'], ['3', 'Subjects']].map(([value, label]) => <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid #e1e5ec', padding: '12px 0' }}><strong style={{ color: '#3157d5', fontSize: 22, minWidth: 45 }}>{value}</strong><span style={{ color: '#697386', fontSize: 13 }}>{label}</span></div>)}
      </aside>
    </div>
  )
}
