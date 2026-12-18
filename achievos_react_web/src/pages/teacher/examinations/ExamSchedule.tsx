export default function ExamSchedule() {
  const exams = [
    ['Mathematics Unit Test', 'Class 10-A', '20 Dec 2026', '09:00', 'Scheduled'],
    ['Physics Mid Term', 'Class 10-B', '21 Dec 2026', '11:00', 'Draft'],
    ['Science Assessment', 'Class 9-B', '22 Dec 2026', '10:00', 'Scheduled'],
  ]
  return (
    <div style={{ background: '#fff', border: '1px solid #e1e5ec', borderRadius: 8, overflowX: 'auto' }}>
      <table style={{ width: '100%', minWidth: 650, borderCollapse: 'collapse', color: '#20283a' }}>
        <thead>
          <tr>{['Examination', 'Class', 'Date', 'Time', 'Status'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '13px 16px', background: '#f7f8fb', borderBottom: '1px solid #e1e5ec', fontSize: 12, color: '#697386' }}>{head}</th>)}</tr>
        </thead>
        <tbody>
          {exams.map((exam) => (
            <tr key={exam[0]}>
              {exam.map((value, index) => (
                <td key={value} style={{ padding: '15px 16px', borderBottom: '1px solid #edf0f4', fontSize: index === 0 ? 14 : 13 }}>
                  {index === 4 ? <span style={{ background: value === 'Draft' ? '#fff3cd' : '#e8f1ff', color: value === 'Draft' ? '#8a6508' : '#3157d5', borderRadius: 999, padding: '5px 9px', fontSize: 12, fontWeight: 700 }}>{value}</span> : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
