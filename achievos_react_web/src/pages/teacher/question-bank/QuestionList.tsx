export default function QuestionList({ night = false }: { night?: boolean }) {
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const questions = [
    ['Differentiation of polynomial functions', 'MATH 401', 'Multiple choice', 'Medium', 'Published'],
    ['Newton’s laws of motion', 'PHY 302', 'Short answer', 'Hard', 'Draft'],
    ['Photosynthesis and energy transfer', 'ENV 210', 'Multiple choice', 'Easy', 'Published'],
    ['Time complexity of binary search', 'CS 250', 'Long answer', 'Hard', 'Published'],
  ]
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
        <button type="button" onClick={() => alert('Add Question form opened')} style={{ height: 38, border: 0, borderRadius: 7, background: 'var(--teacher-primary)', color: '#fff', padding: '0 14px', fontWeight: 700, cursor: 'pointer' }}>+ Add Question</button>
      </div>
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: 10, padding: 14, borderBottom: `1px solid ${border}` }}>
          <input placeholder="Search questions..." aria-label="Search questions" style={{ height: 36, flex: 1, maxWidth: 320, border: `1px solid ${border}`, borderRadius: 7, background: night ? '#0d1530' : '#fff', color: ink, padding: '0 12px' }} />
          <select aria-label="Subject" style={{ height: 36, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px' }}><option>All Subjects</option></select>
        </div>
        <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Question', 'Subject', 'Type', 'Difficulty', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{questions.map((question) => <tr key={question[0]}>{question.map((value, index) => <td key={`${question[0]}-${index}`} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontSize: 13, fontWeight: index === 0 ? 700 : 400, color: index === 4 ? value === 'Published' ? '#16856b' : '#d39a27' : ink }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </section>
    </div>
  )
}
