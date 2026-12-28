import { useEffect, useState } from 'react'
import { referenceExaminations, TeacherMetricGrid } from '../reports/Reports'

export default function ExamSchedule({}: { night?: boolean }) {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [selected, setSelected] = useState<number | null>(null)
  const [customExaminations, setCustomExaminations] = useState<Array<{ name: string; details?: string; date?: string; term?: string }>>([])
  const staticExams = referenceExaminations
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
  const scheduledCount = exams.filter((exam) => exam[4] === 'Scheduled').length
  const filteredExams = exams.filter((exam) => (
    `${exam[0]} ${exam[1]} ${exam[2]}`.toLowerCase().includes(query.trim().toLowerCase())
    && (statusFilter === 'All statuses' || exam[4] === statusFilter)
  ))
  return (
    <div>
      <TeacherMetricGrid metrics={[
        { value: String(exams.length), label: 'Assessments', icon: 'assessment' },
        { value: String(scheduledCount), label: 'Scheduled', icon: 'calendar' },
        { value: String(exams.length - scheduledCount), label: 'In preparation', icon: 'time' },
        { value: String(new Set(exams.map((exam) => exam[1])).size), label: 'Class sections', icon: 'academic' },
      ]} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div><h2 style={{ margin: 0, color: 'var(--teacher-ink)', fontSize: 18 }}>Assessment schedule</h2><p style={{ margin: '4px 0 0', color: 'var(--teacher-muted)', fontSize: 12 }}>Upcoming examinations and class assessment windows.</p></div>
        <button type="button" onClick={() => alert('Create examination form')} style={{ height: 38, border: 0, borderRadius: 7, background: 'var(--teacher-primary)', color: '#fff', padding: '0 15px', fontWeight: 700, cursor: 'pointer' }}>+ Create examination</button>
      </div>
      <div style={{ background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, overflowX: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: 14, borderBottom: '1px solid var(--teacher-border)' }}>
        <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search examinations" placeholder="Search assessments..." style={{ height: 36, flex: 1, maxWidth: 320, border: '1px solid var(--teacher-border)', borderRadius: 6, background: 'var(--teacher-surface)', color: 'var(--teacher-ink)', padding: '0 10px', fontSize: 12 }} />
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter examinations by status" style={{ height: 36, border: '1px solid var(--teacher-border)', borderRadius: 6, background: 'var(--teacher-surface)', color: 'var(--teacher-ink)', padding: '0 10px', fontSize: 12 }}>
          {['All statuses', 'Scheduled', 'Draft'].map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      <table style={{ width: '100%', minWidth: 650, borderCollapse: 'collapse', color: 'var(--teacher-ink)' }}>
        <thead>
          <tr>{['Examination', 'Class', 'Date', 'Time', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: 'var(--teacher-table-head)', borderBottom: '1px solid var(--teacher-border)', fontSize: 12, color: 'var(--teacher-muted)' }}>{head}</th>)}</tr>
        </thead>
        <tbody>
          {filteredExams.map((exam, index) => (
            <tr key={`${exam[0]}-${exam[1]}-${exam[2]}`} onMouseEnter={() => setSelected(index)} onMouseLeave={() => setSelected(null)} style={{ background: selected === index ? 'var(--teacher-surface-2)' : 'transparent', cursor: 'pointer', boxShadow: selected === index ? 'inset 4px 0 var(--teacher-primary)' : 'none' }}>
              {exam.map((value, index) => (
                <td key={value} style={{ padding: '15px 16px', borderBottom: '1px solid var(--teacher-border)', fontSize: index === 0 ? 14 : 13 }}>
                  {index === 4 ? <span style={{ background: value === 'Draft' ? '#fff3cd' : 'var(--teacher-primary-soft)', color: value === 'Draft' ? '#8a6508' : 'var(--teacher-primary)', borderRadius: 999, padding: '5px 9px', fontSize: 12, fontWeight: 700 }}>{value}</span> : value}
                </td>
              ))}
            </tr>
          ))}
          {filteredExams.length === 0 && <tr><td colSpan={5} style={{ padding: 24, textAlign: 'center', color: 'var(--teacher-muted)' }}>No assessments match your search and status.</td></tr>}
        </tbody>
      </table>
      </div>
    </div>
  )
}
