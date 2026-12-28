import { useState } from 'react'

type SubjectTab = 'Overview' | 'Students' | 'Assignments' | 'Materials'

export default function MySubjects({ night = false }: { night?: boolean }) {
  const [activeSubject, setActiveSubject] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<SubjectTab>('Overview')
  const [highlightedSubject, setHighlightedSubject] = useState<number | null>(null)
  const ink = night ? '#edf2ff' : '#20283a'
  const muted = night ? '#9ba9c4' : '#697386'
  const surface = night ? '#172033' : '#fff'
  const border = night ? '#293650' : '#e1e5ec'
  const subjects = [
    ['Advanced Mathematics', 'MATH 401', '32', '72%', '#315b93'],
    ['Applied Physics', 'PHY 302', '30', '64%', '#765c88'],
    ['Environmental Science', 'ENV 210', '28', '58%', '#587c72'],
    ['Computer Science', 'CS 250', '34', '69%', '#4d668e'],
  ]

  if (activeSubject !== null) {
    const [title, code, students, progress] = subjects[activeSubject]
    const tabContent = {
      Overview: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
          {[['32', 'Students'], [progress, 'Progress'], ['4', 'Assignments'], ['92%', 'Average attendance']].map(([value, label]) => (
            <button type="button" key={label} onClick={() => setActiveTab(label === 'Students' ? 'Students' : label === 'Assignments' ? 'Assignments' : 'Overview')} style={{ textAlign: 'left', background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16, color: ink, cursor: 'pointer' }}>
              <strong style={{ display: 'block', fontSize: 24 }}>{value}</strong><span style={{ color: muted, fontSize: 12 }}>{label}</span>
            </button>
          ))}
        </div>
      ),
      Students: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: ink }}>
            <thead><tr>{['Student', 'Class', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
            <tbody>{[['Aarav Thompson', '10-A', 'On track'], ['Benjamin Lee', '10-A', 'On track'], ['Chloe Patel', '10-B', 'Needs attention']].map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={value} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
          </table>
        </section>
      ),
      Assignments: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
          {['Calculus assessment', 'Problem Set 2', 'Revision worksheet'].map((assignment) => (
            <button type="button" key={assignment} onClick={() => alert(`Opening ${assignment}`)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '14px 4px', cursor: 'pointer' }}><strong>{assignment}</strong><span style={{ color: muted }}>Open</span></button>
          ))}
        </section>
      ),
      Materials: (
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 16 }}>
          {['Course syllabus.pdf', 'Lecture slides.pptx', 'Practice workbook.pdf'].map((file) => (
            <button type="button" key={file} onClick={() => alert(`Opening ${file}`)} style={{ width: '100%', textAlign: 'left', border: 0, borderTop: `1px solid ${border}`, background: 'transparent', color: ink, padding: '14px 4px', cursor: 'pointer' }}>{file}</button>
          ))}
        </section>
      ),
    }

    return (
      <div>
        <button type="button" onClick={() => setActiveSubject(null)} style={{ border: 0, background: 'transparent', color: 'var(--teacher-primary)', padding: '0 0 14px', cursor: 'pointer', fontWeight: 700 }}>← Back to subjects</button>
        <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: 18, marginBottom: 16 }}>
          <strong style={{ display: 'block', color: ink, fontSize: 22 }}>{title}</strong>
          <span style={{ color: muted, fontSize: 13 }}>{code} · {students} students</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
            {(['Overview', 'Students', 'Assignments', 'Materials'] as SubjectTab[]).map((tab) => (
              <button type="button" key={tab} onClick={() => setActiveTab(tab)} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 6, background: activeTab === tab ? 'var(--teacher-primary)' : surface, color: activeTab === tab ? '#fff' : ink, padding: '0 12px', cursor: 'pointer' }}>{tab}</button>
            ))}
          </div>
        </section>
        {tabContent[activeTab]}
      </div>
    )
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
      {subjects.map(([title, code, students, progress, color], index) => (
        <button
          type="button"
          key={code}
          onClick={() => { setActiveTab('Overview'); setActiveSubject(index) }}
          onMouseEnter={() => setHighlightedSubject(index)}
          onMouseLeave={() => setHighlightedSubject(null)}
          onFocus={() => setHighlightedSubject(index)}
          onBlur={() => setHighlightedSubject(null)}
          style={{ textAlign: 'left', background: surface, border: `2px solid ${highlightedSubject === index ? '#3157d5' : border}`, borderRadius: 8, overflow: 'hidden', padding: 0, cursor: 'pointer', color: ink, boxShadow: highlightedSubject === index ? '0 0 0 3px rgba(49,87,213,.16)' : 'none' }}
        >
          <div style={{ height: 76, background: `linear-gradient(135deg, ${color}, #263856)`, color: '#fff', padding: 14, fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700 }}>{String(code).split(' ')[0]}</div>
          <div style={{ padding: 16 }}>
            <strong style={{ display: 'block', fontSize: 15 }}>{title}</strong>
            <span style={{ display: 'block', color: muted, fontSize: 12, marginTop: 4 }}>{code} · {students} students</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: muted, fontSize: 11, marginTop: 14 }}><span>Progress</span><strong style={{ color: ink }}>{progress}</strong></div>
            <div style={{ height: 5, background: night ? 'var(--teacher-border)' : '#edf0f4', borderRadius: 99, marginTop: 6 }}><div style={{ width: progress, height: '100%', background: String(color), borderRadius: 99 }} /></div>
          </div>
        </button>
      ))}
    </div>
  )
}
