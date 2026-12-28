import { useEffect, useState } from 'react'

export default function ExamSchedule({}: { night?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null)
  const [customExaminations, setCustomExaminations] = useState<Array<{ name: string; details?: string; date?: string; term?: string }>>([])
  const staticExams = [
    ['Mathematics Unit Test', 'Class 10-A', '20 Dec 2026', '09:00', 'Scheduled'],
    ['Physics Mid Term', 'Class 10-B', '21 Dec 2026', '11:00', 'Draft'],
    ['Science Assessment', 'Class 9-B', '22 Dec 2026', '10:00', 'Scheduled'],
  ]
  const selectedTerm = (() => {
    try { return localStorage.getItem('sim-erp-teacher-term') || '2026–27' } catch { return '2026–27' }
  })()

  useEffect(() => {
    const loadExaminations = () => {
      try {
        setCustomExaminations(JSON.parse(localStorage.getItem('sim-erp-teacher-examination') || '[]') as Array<{ name: string; details?: string; date?: string; term?: string }>)
      } catch {
        setCustomExaminations([])
      }
    }
    loadExaminations()
    window.addEventListener('sim-erp-data-updated', loadExaminations)
    window.addEventListener('storage', loadExaminations)
    return () => {
      window.removeEventListener('sim-erp-data-updated', loadExaminations)
      window.removeEventListener('storage', loadExaminations)
    }
  }, [])

  const exams = [
    ...staticExams,
    ...customExaminations
      .filter((item) => !item.term || item.term === selectedTerm)
      .map((item) => [item.name, item.details || 'Teacher portal', item.date || 'Not set', 'TBD', 'Scheduled']),
  ]
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button type="button" onClick={() => alert('Create examination form')} style={{ height: 38, border: 0, borderRadius: 7, background: 'var(--teacher-primary)', color: '#fff', padding: '0 15px', fontWeight: 700, cursor: 'pointer' }}>+ Create examination</button>
      </div>
      <div style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, overflowX: 'auto' }}>
      <table style={{ width: '100%', minWidth: 650, borderCollapse: 'collapse', color: 'var(--teacher-ink)' }}>
        <thead>
          <tr>{['Examination', 'Class', 'Date', 'Time', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: 'var(--teacher-table-head)', borderBottom: '1px solid var(--teacher-border)', fontSize: 12, color: 'var(--teacher-muted)' }}>{head}</th>)}</tr>
        </thead>
        <tbody>
          {exams.map((exam, index) => (
            <tr key={exam[0]} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ background: selected === index ? 'var(--teacher-surface-2)' : 'transparent', cursor: 'pointer', boxShadow: selected === index ? 'inset 4px 0 var(--teacher-primary)' : 'none' }}>
              {exam.map((value, index) => (
                <td key={value} style={{ padding: '15px 16px', borderBottom: '1px solid var(--teacher-border)', fontSize: index === 0 ? 14 : 13 }}>
                  {index === 4 ? <span style={{ background: value === 'Draft' ? '#fff3cd' : 'var(--teacher-primary-soft)', color: value === 'Draft' ? '#8a6508' : 'var(--teacher-primary)', borderRadius: 999, padding: '5px 9px', fontSize: 12, fontWeight: 700 }}>{value}</span> : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  )
}
