/* eslint-disable react-refresh/only-export-components */
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { IconAlert, IconAward, IconCalendar, IconChart, IconCheck, IconClipboard, IconClock, IconGraduation, IconUsers } from '../../../components/common/Icons'

export interface ReferenceCourse {
  institution: string
  title: string
  code: string
  className: string
  students: number
  progress: number
  average: number
  attendance: number
  color: string
}

export interface ReferenceStudent {
  institution: string
  name: string
  initials: string
  className: string
  course: string
  average: string
  change: string
  attendance: string
  status: string
}

export interface ReferenceAssignment {
  institution: string
  courseCode: string
  name: string
  due: string
  submissions: string
  status: string
}

export const referenceCourses: ReferenceCourse[] = [
  { institution: 'group-a', title: 'Computer Science', code: 'CS 101', className: '10-A', students: 32, progress: 88, average: 96, attendance: 92, color: '#861326' },
  { institution: 'group-a', title: 'Mathematics', code: 'MATH 101', className: '10-B', students: 30, progress: 82, average: 94, attendance: 94, color: '#315b93' },
  { institution: 'group-a', title: 'Physics', code: 'PHY 101', className: '11-A', students: 28, progress: 78, average: 91, attendance: 91, color: '#765c88' },
  { institution: 'group-a', title: 'Chemistry', code: 'CHEM 101', className: '12-A', students: 30, progress: 86, average: 86, attendance: 95, color: '#4d668e' },
  { institution: 'group-b', title: 'Introduction to Computer Science', code: 'CS50', className: 'CS50', students: 32, progress: 88, average: 89, attendance: 90, color: '#8c1233' },
  { institution: 'group-b', title: 'World History', code: 'HIST 101', className: 'HIST 101', students: 30, progress: 82, average: 86, attendance: 92, color: '#7f1d3b' },
  { institution: 'group-b', title: 'Economics', code: 'ECON 10', className: 'ECON 10', students: 28, progress: 84, average: 84, attendance: 89, color: '#586e8d' },
  { institution: 'group-b', title: 'Philosophy', code: 'PHIL 12', className: 'PHIL 12', students: 30, progress: 86, average: 88, attendance: 94, color: '#6f5677' },
  { institution: 'group-c', title: 'Mathematics I', code: 'MATH 1001', className: 'MATH 1001', students: 32, progress: 87, average: 87, attendance: 92, color: '#102d55' },
  { institution: 'group-c', title: 'Philosophy of Mind', code: 'PHIL 2040', className: 'PHIL 2040', students: 28, progress: 84, average: 84, attendance: 93, color: '#173f72' },
  { institution: 'group-c', title: 'Biochemistry', code: 'BIOC 2001', className: 'BIOC 2001', students: 30, progress: 88, average: 88, attendance: 95, color: '#315b78' },
  { institution: 'group-c', title: 'Statistics', code: 'STAT 1001', className: 'STAT 1001', students: 32, progress: 90, average: 90, attendance: 97, color: '#263d65' },
]

export const referenceStudents: ReferenceStudent[] = [
  { institution: 'group-a', name: 'Alice Brown', initials: 'AB', className: '10-A', course: 'Computer Science', average: '96%', change: '+4%', attendance: '92%', status: 'On track' },
  { institution: 'group-a', name: 'Aaron Bell', initials: 'AB', className: '10-A', course: 'Computer Science', average: '88%', change: '+2%', attendance: '95%', status: 'On track' },
  { institution: 'group-a', name: 'John Carter', initials: 'JC', className: '10-B', course: 'Mathematics', average: '94%', change: '+3%', attendance: '94%', status: 'On track' },
  { institution: 'group-a', name: 'Zoe Reed', initials: 'ZR', className: '10-B', course: 'Mathematics', average: '89%', change: '+4%', attendance: '90%', status: 'On track' },
  { institution: 'group-a', name: 'Maya Chen', initials: 'MC', className: '11-A', course: 'Physics', average: '91%', change: '+2%', attendance: '91%', status: 'On track' },
  { institution: 'group-a', name: 'Ethan Park', initials: 'EP', className: '11-A', course: 'Physics', average: '82%', change: '-1%', attendance: '88%', status: 'On track' },
  { institution: 'group-a', name: 'Sarah Adams', initials: 'SA', className: '12-A', course: 'Chemistry', average: '88%', change: '+4%', attendance: '93%', status: 'On track' },
  { institution: 'group-a', name: 'David Turner', initials: 'DT', className: '12-A', course: 'Chemistry', average: '76%', change: '-2%', attendance: '86%', status: 'Needs attention' },
  { institution: 'group-b', name: 'Emma Davis', initials: 'ED', className: 'CS50', course: 'Introduction to Computer Science', average: '89%', change: '+4%', attendance: '90%', status: 'On track' },
  { institution: 'group-b', name: 'Xavier Lopez', initials: 'XL', className: 'CS50', course: 'Introduction to Computer Science', average: '85%', change: '+2%', attendance: '91%', status: 'On track' },
  { institution: 'group-b', name: 'Liam Chen', initials: 'LC', className: 'HIST 101', course: 'World History', average: '86%', change: '+2%', attendance: '92%', status: 'On track' },
  { institution: 'group-b', name: 'Nora King', initials: 'NK', className: 'HIST 101', course: 'World History', average: '82%', change: '+1%', attendance: '89%', status: 'On track' },
  { institution: 'group-b', name: 'Noah Patel', initials: 'NP', className: 'ECON 10', course: 'Economics', average: '74%', change: '-2%', attendance: '82%', status: 'Needs attention' },
  { institution: 'group-b', name: 'Theo Brooks', initials: 'TB', className: 'ECON 10', course: 'Economics', average: '89%', change: '+3%', attendance: '90%', status: 'On track' },
  { institution: 'group-b', name: 'Priya Shah', initials: 'PS', className: 'PHIL 12', course: 'Philosophy', average: '91%', change: '+5%', attendance: '96%', status: 'On track' },
  { institution: 'group-b', name: 'Benjamin Young', initials: 'BY', className: 'PHIL 12', course: 'Philosophy', average: '83%', change: '+1%', attendance: '89%', status: 'On track' },
  { institution: 'group-c', name: 'Oliver Smith', initials: 'OS', className: 'MATH 1001', course: 'Mathematics I', average: '87%', change: '+3%', attendance: '92%', status: 'On track' },
  { institution: 'group-c', name: 'Henry Carter', initials: 'HC', className: 'MATH 1001', course: 'Mathematics I', average: '80%', change: '+1%', attendance: '90%', status: 'On track' },
  { institution: 'group-c', name: 'Emily Jones', initials: 'EJ', className: 'PHIL 2040', course: 'Philosophy of Mind', average: '84%', change: '+2%', attendance: '93%', status: 'On track' },
  { institution: 'group-c', name: 'Anna Rose', initials: 'AR', className: 'PHIL 2040', course: 'Philosophy of Mind', average: '88%', change: '+4%', attendance: '94%', status: 'On track' },
  { institution: 'group-c', name: 'Grace Williams', initials: 'GW', className: 'BIOC 2001', course: 'Biochemistry', average: '79%', change: '-1%', attendance: '87%', status: 'Needs attention' },
  { institution: 'group-c', name: 'Lucas Gray', initials: 'LG', className: 'BIOC 2001', course: 'Biochemistry', average: '83%', change: '+2%', attendance: '89%', status: 'On track' },
  { institution: 'group-c', name: 'Mila Cooper', initials: 'MC', className: 'STAT 1001', course: 'Statistics', average: '92%', change: '+6%', attendance: '96%', status: 'On track' },
  { institution: 'group-c', name: 'Raj Shah', initials: 'RS', className: 'STAT 1001', course: 'Statistics', average: '79%', change: '-1%', attendance: '85%', status: 'Needs attention' },
]

export const referenceQuestions: [string, string, string, string, string][] = [
  ['Data Structures: trace a binary search tree', 'Computer Science · CS 101', 'Short answer', 'Medium', 'Published'],
  ['Algorithms: analyze merge sort complexity', 'Computer Science · CS 101', 'Multiple choice', 'Hard', 'Published'],
  ['Database design: normalize a course registration schema', 'Computer Science · CS 101', 'Long answer', 'Hard', 'Published'],
  ['Vectors and matrices: determine the transformation', 'Mathematics · MATH 101', 'Problem solving', 'Medium', 'Published'],
  ['Limits: evaluate a piecewise function', 'Mathematics · MATH 101', 'Multiple choice', 'Easy', 'Draft'],
  ['Mechanics: resolve forces on an inclined plane', 'Physics · PHY 101', 'Problem solving', 'Medium', 'Published'],
  ['Waves: compare frequency and wavelength', 'Physics · PHY 101', 'Short answer', 'Easy', 'Published'],
  ['Chemical equilibrium: predict the direction of change', 'Chemistry · CHEM 101', 'Long answer', 'Hard', 'Published'],
  ['Explain recursive search', 'Introduction to Computer Science · CS50', 'Short answer', 'Medium', 'Published'],
  ['Debug a function that processes a list', 'Introduction to Computer Science · CS50', 'Code review', 'Medium', 'Published'],
  ['Compare primary sources', 'World History · HIST 101', 'Essay', 'Hard', 'Draft'],
  ['Evaluate evidence in a historical argument', 'World History · HIST 101', 'Essay', 'Medium', 'Published'],
  ['Supply and demand: interpret a market shift', 'Economics · ECON 10', 'Multiple choice', 'Easy', 'Published'],
  ['Ethics: assess a case using two frameworks', 'Philosophy · PHIL 12', 'Essay', 'Hard', 'Published'],
  ['Solve a differential equation', 'Mathematics I · MATH 1001', 'Problem solving', 'Hard', 'Published'],
  ['Geometry: prove a result using induction', 'Mathematics I · MATH 1001', 'Problem solving', 'Medium', 'Published'],
  ['Mind and cognition: evaluate a thought experiment', 'Philosophy of Mind · PHIL 2040', 'Essay', 'Medium', 'Draft'],
  ['Biochemistry: identify a reaction pathway', 'Biochemistry · BIOC 2001', 'Short answer', 'Medium', 'Published'],
  ['Interpret a confidence interval', 'Statistics · STAT 1001', 'Multiple choice', 'Medium', 'Published'],
  ['Sampling: identify a source of bias', 'Statistics · STAT 1001', 'Short answer', 'Easy', 'Published'],
]

export const referenceExaminations: [string, string, string, string, string][] = [
  ['Computer Science Midterm', 'CS 101 · 10-A', 'Oct 28', '09:00', 'Scheduled'],
  ['Mathematics Final', 'MATH 101 · 10-B', 'Dec 16', '13:00', 'Scheduled'],
  ['Physics Unit Assessment', 'PHY 101 · 11-A', 'Nov 06', '10:00', 'Scheduled'],
  ['Chemistry Lab Assessment', 'CHEM 101 · 12-A', 'Nov 12', '11:30', 'Scheduled'],
  ['Computer Science Midterm', 'CS50', 'Oct 14', '09:00', 'Scheduled'],
  ['World History Final', 'HIST 101', 'Dec 17', '13:00', 'Scheduled'],
  ['Economics Term Assessment', 'ECON 10', 'Nov 20', '09:30', 'Scheduled'],
  ['Philosophy Seminar Review', 'PHIL 12', 'Dec 04', '14:00', 'Scheduled'],
  ['Mathematics Prelims', 'MATH 1001', 'Feb 10', '09:30', 'Scheduled'],
  ['Philosophy Finals', 'PHIL 2040', 'Mar 14', '14:00', 'Scheduled'],
  ['Biochemistry Practical', 'BIOC 2001', 'Mar 04', '10:00', 'Scheduled'],
  ['Statistics Problem Paper', 'STAT 1001', 'Mar 21', '13:30', 'Scheduled'],
]

export const referenceAssignments: ReferenceAssignment[] = [
  { institution: 'group-a', courseCode: 'CS 101', name: 'Data Structures Problem Set', due: 'Oct 18', submissions: '29 / 32', status: 'Published' },
  { institution: 'group-a', courseCode: 'MATH 101', name: 'Calculus Review', due: 'Oct 22', submissions: '24 / 30', status: 'Open' },
  { institution: 'group-a', courseCode: 'PHY 101', name: 'Motion and Forces Lab', due: 'Nov 02', submissions: '21 / 28', status: 'Open' },
  { institution: 'group-a', courseCode: 'CHEM 101', name: 'Chemical Equilibrium Worksheet', due: 'Nov 08', submissions: '26 / 30', status: 'Published' },
  { institution: 'group-b', courseCode: 'CS50', name: 'Problem Set 3', due: 'Oct 21', submissions: '30 / 32', status: 'Published' },
  { institution: 'group-b', courseCode: 'HIST 101', name: 'Primary Sources Essay', due: 'Oct 24', submissions: '22 / 30', status: 'Open' },
  { institution: 'group-b', courseCode: 'ECON 10', name: 'Market Analysis Brief', due: 'Nov 15', submissions: '19 / 28', status: 'Open' },
  { institution: 'group-b', courseCode: 'PHIL 12', name: 'Ethics Seminar Reflection', due: 'Nov 18', submissions: '24 / 30', status: 'Published' },
  { institution: 'group-c', courseCode: 'MATH 1001', name: 'Problem Sheet 2', due: 'Feb 14', submissions: '27 / 32', status: 'Published' },
  { institution: 'group-c', courseCode: 'BIOC 2001', name: 'Laboratory Report', due: 'Feb 18', submissions: '25 / 30', status: 'Open' },
  { institution: 'group-c', courseCode: 'PHIL 2040', name: 'Mind and Cognition Essay', due: 'Mar 02', submissions: '20 / 28', status: 'Open' },
  { institution: 'group-c', courseCode: 'STAT 1001', name: 'Statistical Inference Exercise', due: 'Mar 10', submissions: '28 / 32', status: 'Published' },
]

export const referenceNotifications: [string, string, string][] = [
  ['Problem Set 3 released', 'Data Structures problem set is ready for students.', '10 minutes ago'],
  ['Midterm schedule updated', 'The CS 101 midterm room has been confirmed.', '1 hour ago'],
  ['Assignment deadline reminder', 'CS50 Problem Set 3 is due Friday at 5:00 PM.', '2 hours ago'],
  ['New discussion reply', 'A student replied to the World History seminar thread.', '5 hours ago'],
  ['Problem Sheet 2 released', 'Mathematics I problem sheet is ready for collection.', 'Today'],
  ['Seminar reminder', 'Philosophy of Mind tutorial begins tomorrow at 10:00 AM.', 'Yesterday'],
  ['Lab report feedback available', 'Feedback for the latest laboratory submissions is ready.', 'Yesterday'],
  ['Grade review requested', 'A student requested a review of a recent assessment.', '2 days ago'],
  ['Course materials updated', 'New lecture notes are available in the course materials area.', '2 days ago'],
  ['Attendance summary ready', 'The weekly attendance overview is available to review.', '3 days ago'],
  ['Assessment window approaching', 'The next assessment window opens later this week.', '3 days ago'],
  ['New class discussion', 'A new discussion thread is waiting for your response.', '4 days ago'],
]

export const referenceFaculty = [
  { institution: 'group-a', name: 'John Doe', title: 'Associate Professor', department: 'Computer Science', id: 'FAC-1048' },
  { institution: 'group-b', name: 'Alice Lee', title: 'Faculty, Computer Science', department: 'Arts & Sciences', id: 'FAC-2081' },
  { institution: 'group-c', name: 'Helen Ward', title: 'Professor of Mathematics', department: 'Mathematical Institute', id: 'FAC-3072' },
]

const totalCourseEnrollments = referenceCourses.reduce((total, course) => total + course.students, 0)

export const referenceSummary = {
  campuses: new Set(referenceCourses.map((course) => course.institution)).size,
  classes: referenceCourses.length,
  students: totalCourseEnrollments,
  subjects: referenceCourses.length,
  average: Math.round(referenceCourses.reduce((total, course) => total + course.average * course.students, 0) / totalCourseEnrollments),
  attendance: Math.round(referenceCourses.reduce((total, course) => total + course.attendance * course.students, 0) / totalCourseEnrollments),
}

const metricIcons = {
  academic: <IconGraduation size={18} />,
  assessment: <IconClipboard size={18} />,
  attendance: <IconCheck size={18} />,
  calendar: <IconCalendar size={18} />,
  progress: <IconChart size={18} />,
  support: <IconAlert size={18} />,
  recognition: <IconAward size={18} />,
  time: <IconClock size={18} />,
  people: <IconUsers size={18} />,
}

interface TeacherMetric {
  label: string
  value: string
  icon?: keyof typeof metricIcons
}

export function TeacherMetricGrid({ metrics }: { metrics: TeacherMetric[] }) {
  return (
    <section aria-label="Academic summary" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 20 }}>
      {metrics.map(({ label, value, icon }) => (
        <article key={label} style={{ minWidth: 0, minHeight: 110, padding: '18px 20px', border: '1px solid var(--teacher-border)', borderTop: '3px solid var(--teacher-primary)', borderRadius: 12, background: 'var(--teacher-surface)', color: 'var(--teacher-ink)', boxShadow: '0 1px 2px rgba(16,24,40,.03), 0 8px 24px rgba(16,24,40,.025)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, color: 'var(--teacher-muted)', fontSize: 12, fontWeight: 700, lineHeight: 1.35 }}>
            <span>{label}</span>
            {icon && <span aria-hidden="true" style={{ display: 'grid', flex: '0 0 34px', width: 34, height: 34, placeItems: 'center', borderRadius: 9, background: 'var(--teacher-primary-soft)', color: 'var(--teacher-primary)' }}>{metricIcons[icon]}</span>}
          </div>
          <strong style={{ display: 'block', marginTop: 12, fontSize: 25, fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1.1 }}>{value}</strong>
        </article>
      ))}
    </section>
  )
}

interface TeacherAnalyticsProps {
  title: string
  description: string
  data: { label: string; primary: number; secondary?: number }[]
  primaryLabel: string
  secondaryLabel?: string
  percentage?: boolean
}

function TeacherAnalytics({ title, description, data, primaryLabel, secondaryLabel, percentage = false }: TeacherAnalyticsProps) {
  return (
    <section style={{ minWidth: 0, background: 'var(--teacher-surface)', border: '1px solid var(--teacher-border)', borderRadius: 8, padding: 18 }}>
      <div style={{ marginBottom: 10 }}>
        <h2 style={{ margin: 0, color: 'var(--teacher-ink)', fontSize: 16, fontWeight: 700 }}>{title}</h2>
        <p style={{ margin: '5px 0 0', color: 'var(--teacher-muted)', fontSize: 12 }}>{description}</p>
      </div>
      <div style={{ width: '100%', height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 4 }}>
            <CartesianGrid stroke="var(--teacher-border)" vertical={false} />
            <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: 'var(--teacher-muted)', fontSize: 11 }} interval={0} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--teacher-muted)', fontSize: 11 }} domain={percentage ? [0, 100] : ['auto', 'auto']} tickFormatter={(value: number) => `${value}${percentage ? '%' : ''}`} />
            <Tooltip cursor={{ fill: 'var(--teacher-primary-soft)' }} contentStyle={{ background: 'var(--teacher-surface)', borderColor: 'var(--teacher-border)', borderRadius: 8, color: 'var(--teacher-ink)' }} labelStyle={{ color: 'var(--teacher-ink)', fontWeight: 700 }} formatter={(value, name) => [`${value}${percentage ? '%' : ''}`, name]} />
            <Legend wrapperStyle={{ color: 'var(--teacher-muted)', fontSize: 12 }} />
            <Bar dataKey="primary" name={primaryLabel} fill="var(--teacher-primary)" radius={[4, 4, 0, 0]} maxBarSize={34} />
            {secondaryLabel && <Bar dataKey="secondary" name={secondaryLabel} fill="var(--teacher-primary-hover)" radius={[4, 4, 0, 0]} maxBarSize={34} />}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default function Reports({}: { night?: boolean }) {
  const ink = 'var(--teacher-ink)'
  const muted = 'var(--teacher-muted)'
  const surface = 'var(--teacher-surface)'
  const border = 'var(--teacher-border)'
  const rows = referenceCourses.map((course) => [
    course.title,
    String(course.students),
    `${course.average}%`,
    `${course.attendance}%`,
    String(referenceStudents.filter((student) => student.institution === course.institution && student.course === course.title && student.status === 'Needs attention').length),
  ])
  return (
    <div>
      <TeacherMetricGrid metrics={[
        { value: `${referenceSummary.average}%`, label: 'Weighted class average', icon: 'progress' },
        { value: String(referenceSummary.students), label: 'Course enrollments', icon: 'people' },
        { value: `${Math.max(...referenceCourses.map((course) => course.average))}%`, label: 'Highest course average', icon: 'recognition' },
      ]} />
      <div style={{ marginBottom: 16 }}>
        <TeacherAnalytics title="Course outcomes" description="Compare achievement and attendance across leading course sections." data={[...referenceCourses].sort((left, right) => right.average - left.average).slice(0, 5).map((course) => ({ label: course.code, primary: course.average, secondary: course.attendance }))} primaryLabel="Average" secondaryLabel="Attendance" percentage />
      </div>
      <section style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderBottom: `1px solid ${border}` }}>
          <strong style={{ color: ink }}>Course Performance</strong>
          <button type="button" onClick={() => alert('Grade report export started')} style={{ height: 34, border: `1px solid ${border}`, borderRadius: 7, background: surface, color: ink, padding: '0 10px', cursor: 'pointer' }}>Export Grades</button>
        </div>
        <table style={{ width: '100%', minWidth: 700, borderCollapse: 'collapse', color: ink }}>
          <thead><tr>{['Course', 'Students', 'Average', 'Attendance', 'At risk'].map((head) => <th key={head} style={{ textAlign: 'left', padding: '12px 16px', background: 'var(--teacher-table-head)', borderBottom: `1px solid ${border}`, color: muted, fontSize: 12 }}>{head}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((value, index) => <td key={`${row[0]}-${index}`} style={{ padding: '13px 16px', borderBottom: `1px solid ${border}`, fontWeight: index === 0 ? 700 : 400 }}>{value}</td>)}</tr>)}</tbody>
        </table>
      </section>
    </div>
  )
}
