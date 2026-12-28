import { useState } from 'react'
import { referenceQuestions, TeacherMetricGrid } from '../reports/Reports'

export default function QuestionList({ night = false }: { night?: boolean }) {
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const questions = referenceQuestions
  const [query, setQuery] = useState('')
  const [subject, setSubject] = useState('All Subjects')
  const filteredQuestions = questions.filter((question) => (
    question[0].toLowerCase().includes(query.trim().toLowerCase())
    && (subject === 'All Subjects' || question[1] === subject)
  ))
  const publishedCount = questions.filter((question) => question[4] === 'Published').length
  return (
    <div>
      <TeacherMetricGrid metrics={[
        { value: String(questions.length), label: 'Question items', icon: 'assessment' },
        { value: String(publishedCount), label: 'Published', icon: 'recognition' },
        { value: String(questions.length - publishedCount), label: 'Drafts', icon: 'time' },
        { value: String(new Set(questions.map((question) => question[1])).size), label: 'Course collections', icon: 'academic' },
      ]} />
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '15px 18px', borderBottom: `1px solid ${border}` }}>
          <div><h2 style={{ margin: 0, color: ink, fontSize: 18 }}>Assessment library</h2><p style={{ margin: '4px 0 0', color: muted, fontSize: 12 }}>Curated questions organized by course and difficulty.</p></div>
          <button type="button" onClick={() => alert('Add Question form opened')} style={{ height: 36, border: 0, borderRadius: 6, background: 'var(--teacher-primary)', color: '#fff', padding: '0 12px', fontWeight: 700, cursor: 'pointer' }}>+ Add question</button>
        </div>
        <div style={{ display: 'flex', gap: 10, padding: 14, borderBottom: `1px solid ${border}` }}>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions..." aria-label="Search questions" style={{ height: 36, flex: 1, maxWidth: 320, border: `1px solid ${border}`, borderRadius: 7, background: night ? '#0d1530' : '#fff', color: ink, padding: '0 12px' }} />
          <select value={subject} onChange={(event) => setSubject(event.target.value)} aria-label="Subject" style={{ height: 36, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px' }}><option>All Subjects</option>{[...new Set(questions.map((question) => question[1]))].map((option) => <option key={option}>{option}</option>)}</select>
        </div>
        <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Question', 'Subject', 'Type', 'Difficulty', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{filteredQuestions.map((question) => <tr key={question[0]}>{question.map((value, index) => <td key={`${question[0]}-${index}`} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontSize: 13, fontWeight: index === 0 ? 700 : 400, color: index === 4 ? value === 'Published' ? '#16856b' : '#d39a27' : ink }}>{value}</td>)}</tr>)}</tbody>
        </table>
        {filteredQuestions.length === 0 && <div style={{ padding: 24, textAlign: 'center', color: muted, fontSize: 13 }}>No questions match the selected course and search.</div>}
      </section>
    </div>
  )
}
