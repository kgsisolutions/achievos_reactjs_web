import { useEffect, useState } from 'react'

const rosterNames = ['Aarav Thompson', 'Benjamin Lee', 'Chloe Patel', 'Daniel Kim', 'Emma Rodriguez']
type ClassTab = 'Overview' | 'Assignments' | 'Attendance' | 'Materials' | 'Average'

export default function MyClasses({ night = false }: { night?: boolean }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const [activeView, setActiveView] = useState<{ index: number; mode: 'class' | 'roster' } | null>(null)
  const [activeTab, setActiveTab] = useState<ClassTab>('Overview')
  const [customClasses, setCustomClasses] = useState<Array<{ name: string; details?: string; term?: string }>>([])
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const classes = [
    ['Mathematics', 'MATH 101', 'Class 10-A', '32 students', '#86a8d8'],
    ['Physics', 'PHY 102', 'Class 10-B', '30 students', '#ad7aa9'],
    ['Mathematics', 'MATH 101', 'Class 9-A', '28 students', '#69aeb7'],
    ['Science', 'SCI 103', 'Class 9-B', '31 students', '#91a85b'],
  ]
  const selectedTerm = (() => {
    try { return localStorage.getItem('sim-erp-teacher-term') || '2026–27' } catch { return '2026–27' }
  })()
  const visibleCustomClasses = customClasses.filter((item) => !item.term || item.term === selectedTerm)
  const allClasses = [
    ...classes,
    ...visibleCustomClasses.map((item) => [item.name, 'CUSTOM', item.details || 'New class', '0 students', 'var(--teacher-primary)']),
  ]

  useEffect(() => {
    const loadClasses = () => {
      try {
        setCustomClasses(JSON.parse(localStorage.getItem('sim-erp-teacher-class') || '[]') as Array<{ name: string; details?: string; term?: string }>)
      } catch {
        setCustomClasses([])
      }
    }
    loadClasses()
    window.addEventListener('sim-erp-data-updated', loadClasses)
    window.addEventListener('storage', loadClasses)
    return () => {
      window.removeEventListener('sim-erp-data-updated', loadClasses)
      window.removeEventListener('storage', loadClasses)
    }
  }, [])

  if (activeView) {
    const [title, code, className, students,] = allClasses[activeView.index]
    return (
      <div>
        <button type="button" onClick={() => setActiveView(null)} style={{ border: 0, background: 'transparent', color: '#79a7ff', padding: '0 0 14px', cursor: 'pointer', fontWeight: 700 }}>← Back to classes</button>
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, marginBottom: 16, padding: 18 }}>
          <strong style={{ display: 'block', color: ink, fontSize: 22 }}>{title}</strong>
          <span style={{ color: muted, fontSize: 13 }}>{code} · {className} · {students}</span>
          {activeView.mode === 'class' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
              {(['Overview', 'Assignments', 'Attendance', 'Materials'] as ClassTab[]).map((tab) => <button key={tab} type="button" onClick={() => setActiveTab(tab)} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 6, background: activeTab === tab ? 'var(--teacher-primary)' : surface, color: activeTab === tab ? '#fff' : ink, padding: '0 12px', cursor: 'pointer' }}>{tab}</button>)}
            </div>
          )}
        </section>

        {activeView.mode === 'roster' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Class Roster</strong></div>
            <table style={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Student', 'Student ID', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{rosterNames.map((name, index) => <tr key={name}><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: 700 }}>{name}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>ST-{1001 + index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, color: '#16856b', fontWeight: 700 }}>Active</td></tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Assignments' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Assignments</strong><button type="button" onClick={() => alert(`Create assignment for ${code}`)} style={{ height: 34, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', cursor: 'pointer' }}>+ Assignment</button></div>
            <table style={{ width: '100%', minWidth: 600, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Assignment', 'Due', 'Submissions', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{[['Calculus assessment', 'Today', '32 / 32', 'Published'], ['Problem Set 2', 'Dec 24', '28 / 32', 'Open']].map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={value} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Attendance' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
            <div style={{ padding: '14px 16px', borderBottom: `1px solid ${border}` }}><strong style={{ color: ink }}>Attendance Summary</strong></div>
            <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: ink }}>
              <thead><tr>{['Student', 'Present', 'Absent', 'Attendance'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
              <tbody>{rosterNames.slice(0, 4).map((name, index) => <tr key={name}><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: 700 }}>{name}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{18 - index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}` }}>{index}</td><td style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, color: '#16856b', fontWeight: 700 }}>{98 - index * 3}%</td></tr>)}</tbody>
            </table>
          </section>
        ) : activeTab === 'Materials' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}><strong style={{ color: ink }}>Class Materials</strong><button type="button" onClick={() => alert(`Upload material to ${code}`)} style={{ height: 34, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', cursor: 'pointer' }}>Upload</button></div>
            {['Chapter 5 - Practice Notes.pdf', 'Lecture Slides - Week 12.pptx', 'Revision Worksheet.docx'].map((file) => <button type="button" key={file} onClick={() => alert(`Opening ${file}`)} style={{ width: '100%', display: 'block', textAlign: 'left', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '12px 4px', cursor: 'pointer' }}>{file}</button>)}
          </section>
        ) : activeTab === 'Average' ? (
          <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 18 }}>
            <strong style={{ color: ink, fontSize: 18 }}>Class Average: 85%</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
              {[['92%', 'Highest'], ['85%', 'Class average'], ['71%', 'Lowest']].map(([value, label]) => <div key={label} style={{ border: `1px solid ${border}`, borderRadius: 7, padding: 14 }}><strong style={{ display: 'block', color: ink, fontSize: 22 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span></div>)}
            </div>
          </section>
        ) : (
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            {[
              ['32', 'Students', 'roster'],
              ['85%', 'Average', 'Average'],
              ['4', 'Assignments', 'Assignments'],
              ['92%', 'Attendance', 'Attendance'],
            ].map(([value, label, target]) => (
              <button
                type="button"
                key={label}
                onClick={() => target === 'roster' ? setActiveView({ index: activeView.index, mode: 'roster' }) : setActiveTab(target as ClassTab)}
                style={{ textAlign: 'left', background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16, cursor: 'pointer', color: ink }}
              >
                <strong style={{ display: 'block', fontSize: 24 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span>
              </button>
            ))}
          </section>
        )}
      </div>
    )
  }

  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
      {allClasses.map(([title, code, className, students, color], index) => (
        <article
          key={`${title}-${className}`}
          onMouseEnter={() => setHovered(index)}
          onMouseLeave={() => setHovered(null)}
          style={{
            background: surface,
            border: `2px solid ${hovered === index ? 'var(--teacher-primary)' : border}`,
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: hovered === index ? '0 0 0 3px rgba(49,87,213,.22), 0 8px 24px rgba(49,87,213,.18)' : night ? '0 8px 24px rgba(0,0,0,.22)' : '0 2px 8px rgba(27,39,75,0.08)',
          }}
        >
          <div style={{ height: 80, background: color, display: 'grid', placeItems: 'center', color: '#fff', fontSize: 32, fontWeight: 800 }}>{title[0]}</div>
          <div style={{ padding: 16 }}>
            <strong style={{ color: ink, fontSize: 16 }}>{title}</strong>
            <div style={{ color: muted, fontSize: 13, marginTop: 4 }}>{code} · {className}</div>
            <div style={{ color: muted, fontSize: 12, marginTop: 8 }}>{students}</div>
            <div style={{ display: 'flex', gap: 8, borderTop: `1px solid ${border}`, marginTop: 14, paddingTop: 12 }}>
              <button type="button" onClick={() => { setActiveTab('Overview'); setActiveView({ index, mode: 'class' }) }} style={{ flex: 1, height: 34, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Open class</button>
              <button type="button" onClick={() => setActiveView({ index, mode: 'roster' })} style={{ height: 34, border: `1px solid ${night ? '#405070' : '#d7dce5'}`, borderRadius: 6, background: surface, color: muted, padding: '0 10px', cursor: 'pointer' }}>Roster</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
