import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowDownToLine, ChevronRight, Edit2, Plus, Search, Trash2, X } from 'lucide-react'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'

type ResourceConfig = {
  title: string
  description: string
  addLabel: string
  columns: string[]
  stats: Array<{ label: string; value: string; change: string; tone: string }>
  rows: Array<Record<string, string>>
}

const resourceConfigs = {
  academicYears: {
    title: 'Academic Years',
    description: 'Organize semesters and academic calendars for your institution.',
    addLabel: 'Add Academic Year',
    columns: ['Academic Year', 'Term', 'Students', 'Start Date', 'Status'],
    stats: [{ label: 'Academic Years', value: '8', change: '+1 this year', tone: 'blue' }, { label: 'Active Terms', value: '3', change: 'Across 2 years', tone: 'green' }, { label: 'Enrolled Students', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Upcoming Starts', value: '2', change: 'Next 60 days', tone: 'amber' }],
    rows: [
      { 'Academic Year': '2025 – 2026', Term: 'Fall Semester', Students: '1,248', 'Start Date': 'Aug 18, 2025', Status: 'Active' },
      { 'Academic Year': '2025 – 2026', Term: 'Spring Semester', Students: '1,232', 'Start Date': 'Jan 12, 2026', Status: 'Upcoming' },
      { 'Academic Year': '2024 – 2025', Term: 'Summer Semester', Students: '842', 'Start Date': 'May 20, 2025', Status: 'Completed' },
    ],
  },
  classes: {
    title: 'Classes',
    description: 'Manage class groups, levels, and assigned instructors.',
    addLabel: 'Add Class',
    columns: ['Class', 'Level', 'Students', 'Class Teacher', 'Status'],
    stats: [{ label: 'Total Classes', value: '48', change: '+4 this term', tone: 'blue' }, { label: 'Active Classes', value: '42', change: 'Across 6 levels', tone: 'green' }, { label: 'Average Size', value: '26', change: 'Students per class', tone: 'purple' }, { label: 'Unassigned', value: '3', change: 'Needs a teacher', tone: 'amber' }],
    rows: [
      { Class: 'Class 10 - A', Level: 'Senior', Students: '28', 'Class Teacher': 'Olivia Brown', Status: 'Active' },
      { Class: 'Class 9 - B', Level: 'Junior', Students: '25', 'Class Teacher': 'Noah Wilson', Status: 'Active' },
      { Class: 'Class 11 - C', Level: 'Senior', Students: '24', 'Class Teacher': 'Emma Davis', Status: 'Pending' },
    ],
  },
  degrees: {
    title: 'Degrees',
    description: 'Create and maintain degree programs offered by your institution.',
    addLabel: 'Add Degree',
    columns: ['Degree', 'Code', 'Department', 'Students', 'Status'],
    stats: [{ label: 'Total Programs', value: '24', change: '+3 this year', tone: 'blue' }, { label: 'Active Programs', value: '19', change: 'Currently enrolling', tone: 'green' }, { label: 'Students Enrolled', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Pending Review', value: '2', change: 'Review required', tone: 'amber' }],
    rows: [
      { Degree: 'BSc Computer Science', Code: 'BCS-101', Department: 'Computer Science', Students: '482', Status: 'Active' },
      { Degree: 'MBA Business Administration', Code: 'MBA-201', Department: 'Business & Commerce', Students: '316', Status: 'Active' },
      { Degree: 'BEng Mechanical Engineering', Code: 'BME-110', Department: 'Engineering', Students: '274', Status: 'Active' },
    ],
  },
  educationTypes: {
    title: 'Education Types',
    description: 'Set up the education categories used to organize programs.',
    addLabel: 'Add Education Type',
    columns: ['Education Type', 'Description', 'Programs', 'Status'],
    stats: [{ label: 'Education Types', value: '6', change: 'Across all programs', tone: 'blue' }, { label: 'Undergraduate', value: '12', change: 'Active programs', tone: 'green' }, { label: 'Postgraduate', value: '8', change: 'Active programs', tone: 'purple' }, { label: 'Other Types', value: '4', change: 'Diploma & certificate', tone: 'amber' }],
    rows: [
      { 'Education Type': 'Undergraduate', Description: 'Bachelor degree programs', Programs: '12', Status: 'Active' },
      { 'Education Type': 'Postgraduate', Description: 'Masters and doctoral programs', Programs: '8', Status: 'Active' },
      { 'Education Type': 'Professional', Description: 'Career-focused qualifications', Programs: '4', Status: 'Active' },
    ],
  },
  streams: {
    title: 'Streams',
    description: 'Organize degree programs into academic streams and departments.',
    addLabel: 'Add Stream',
    columns: ['Stream', 'Degree', 'Students', 'Head of Department', 'Status'],
    stats: [{ label: 'Total Streams', value: '18', change: '+2 this year', tone: 'blue' }, { label: 'Active Streams', value: '16', change: 'Across 5 departments', tone: 'green' }, { label: 'Students', value: '2,480', change: 'In active streams', tone: 'purple' }, { label: 'Needs Review', value: '2', change: 'Update details', tone: 'amber' }],
    rows: [
      { Stream: 'Artificial Intelligence', Degree: 'BSc Computer Science', Students: '184', 'Head of Department': 'Dr. Sarah Chen', Status: 'Active' },
      { Stream: 'Data Science', Degree: 'BSc Computer Science', Students: '162', 'Head of Department': 'Dr. Liam Patel', Status: 'Active' },
      { Stream: 'Finance', Degree: 'MBA Business Administration', Students: '128', 'Head of Department': 'Dr. Ava Roberts', Status: 'Active' },
    ],
  },
  subjects: {
    title: 'Subjects',
    description: 'Manage the subjects taught across classes, streams, and programs.',
    addLabel: 'Add Subject',
    columns: ['Subject', 'Code', 'Stream', 'Topics', 'Status'],
    stats: [{ label: 'Total Subjects', value: '86', change: '+8 this year', tone: 'blue' }, { label: 'Active Subjects', value: '74', change: 'Currently taught', tone: 'green' }, { label: 'Topics', value: '642', change: 'Across all subjects', tone: 'purple' }, { label: 'Draft Subjects', value: '4', change: 'Ready to publish', tone: 'amber' }],
    rows: [
      { Subject: 'Data Structures & Algorithms', Code: 'CS-202', Stream: 'Computer Science', Topics: '12', Status: 'Active' },
      { Subject: 'Applied Mathematics', Code: 'MA-110', Stream: 'Engineering', Topics: '9', Status: 'Active' },
      { Subject: 'Principles of Accounting', Code: 'BA-105', Stream: 'Business & Commerce', Topics: '8', Status: 'Draft' },
    ],
  },
  topics: {
    title: 'Topics',
    description: 'Build a clear learning structure with subject topics and resources.',
    addLabel: 'Add Topic',
    columns: ['Topic', 'Subject', 'Class', 'Resources', 'Status'],
    stats: [{ label: 'Total Topics', value: '642', change: '+36 this month', tone: 'blue' }, { label: 'Published', value: '584', change: 'Available to students', tone: 'green' }, { label: 'Learning Resources', value: '1,280', change: 'Attached to topics', tone: 'purple' }, { label: 'Draft Topics', value: '58', change: 'Ready for review', tone: 'amber' }],
    rows: [
      { Topic: 'Introduction to Algorithms', Subject: 'Data Structures & Algorithms', Class: 'Year 2', Resources: '8', Status: 'Published' },
      { Topic: 'Linear Equations', Subject: 'Applied Mathematics', Class: 'Year 1', Resources: '5', Status: 'Published' },
      { Topic: 'Database Normalization', Subject: 'Database Systems', Class: 'Year 3', Resources: '4', Status: 'Draft' },
    ],
  },
  enrollments: {
    title: 'Enrollments',
    description: 'Review student applications and track enrollment status.',
    addLabel: 'New Enrollment',
    columns: ['Student', 'Program', 'Applied', 'Payment', 'Status'],
    stats: [{ label: 'Total Students', value: '2,480', change: '+12.8% this term', tone: 'blue' }, { label: 'New Applications', value: '128', change: 'Needs review', tone: 'amber' }, { label: 'Enrolled', value: '2,216', change: '89.4% completion', tone: 'green' }, { label: 'Pending Payment', value: '46', change: 'Follow-up needed', tone: 'purple' }],
    rows: [
      { Student: 'Amelia Johnson', Program: 'BSc Computer Science', Applied: 'Dec 12, 2025', Payment: 'Paid', Status: 'Approved' },
      { Student: 'Ethan Williams', Program: 'MBA Business Administration', Applied: 'Dec 11, 2025', Payment: 'Pending', Status: 'Pending' },
      { Student: 'Sophia Martinez', Program: 'BEng Mechanical Engineering', Applied: 'Dec 10, 2025', Payment: 'Paid', Status: 'Approved' },
    ],
  },
  examinations: {
    title: 'Examinations',
    description: 'Schedule assessments and coordinate examination sessions.',
    addLabel: 'Schedule Exam',
    columns: ['Examination', 'Program', 'Date', 'Candidates', 'Status'],
    stats: [{ label: 'Scheduled Exams', value: '18', change: 'This semester', tone: 'blue' }, { label: 'Upcoming', value: '6', change: 'Next 30 days', tone: 'amber' }, { label: 'Completed', value: '42', change: 'This academic year', tone: 'green' }, { label: 'Candidates', value: '1,864', change: 'Across all exams', tone: 'purple' }],
    rows: [
      { Examination: 'Applied Mathematics', Program: 'BSc Computer Science', Date: 'Dec 20, 2025', Candidates: '124', Status: 'Scheduled' },
      { Examination: 'Database Systems', Program: 'BSc Computer Science', Date: 'Dec 21, 2025', Candidates: '86', Status: 'Scheduled' },
      { Examination: 'Business Strategy', Program: 'MBA Business Administration', Date: 'Dec 14, 2025', Candidates: '98', Status: 'Completed' },
    ],
  },
  notifications: {
    title: 'Notifications',
    description: 'Send timely updates and keep your campus community informed.',
    addLabel: 'Create Notification',
    columns: ['Notification', 'Audience', 'Sent', 'Date', 'Status'],
    stats: [{ label: 'Total Sent', value: '1,284', change: 'This month', tone: 'blue' }, { label: 'Delivered', value: '98.6%', change: '+1.2% this month', tone: 'green' }, { label: 'Scheduled', value: '4', change: 'Coming up', tone: 'purple' }, { label: 'Unread', value: '186', change: 'Across all groups', tone: 'amber' }],
    rows: [
      { Notification: 'Spring enrollment is now open', Audience: 'All Students', Sent: '2,184', Date: 'Dec 12, 2025', Status: 'Sent' },
      { Notification: 'Exam schedule published', Audience: 'Year 2 Students', Sent: '642', Date: 'Dec 10, 2025', Status: 'Sent' },
      { Notification: 'Campus maintenance notice', Audience: 'Staff & Faculty', Sent: '218', Date: 'Dec 22, 2025', Status: 'Scheduled' },
    ],
  },
  payments: {
    title: 'Payments',
    description: 'Monitor tuition payments, transactions, and outstanding balances.',
    addLabel: 'Record Payment',
    columns: ['Transaction', 'Student', 'Amount', 'Date', 'Status'],
    stats: [{ label: 'Total Revenue', value: '$284,650', change: '+8.4% this month', tone: 'green' }, { label: 'Transactions', value: '1,284', change: 'This month', tone: 'blue' }, { label: 'Outstanding', value: '$38,420', change: 'Across 164 accounts', tone: 'amber' }, { label: 'Refunds', value: '$2,180', change: '12 processed', tone: 'purple' }],
    rows: [
      { Transaction: 'TXN-20481', Student: 'Amelia Johnson', Amount: '$1,250.00', Date: 'Dec 12, 2025', Status: 'Paid' },
      { Transaction: 'TXN-20480', Student: 'Ethan Williams', Amount: '$840.00', Date: 'Dec 11, 2025', Status: 'Pending' },
      { Transaction: 'TXN-20479', Student: 'Sophia Martinez', Amount: '$1,250.00', Date: 'Dec 10, 2025', Status: 'Paid' },
    ],
  },
} satisfies Record<string, ResourceConfig>

export type AdminResourceKey = keyof typeof resourceConfigs

const singularResourceNames: Record<AdminResourceKey, string> = {
  academicYears: 'Academic Year',
  classes: 'Class',
  degrees: 'Degree',
  educationTypes: 'Education Type',
  streams: 'Stream',
  subjects: 'Subject',
  topics: 'Topic',
  enrollments: 'Enrollment',
  examinations: 'Examination',
  notifications: 'Notification',
  payments: 'Payment',
}

const statToneClasses: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  purple: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-600',
}

function statusClass(status: string) {
  const normalized = status.toLowerCase()
  if (['active', 'approved', 'paid', 'completed', 'published', 'sent'].includes(normalized)) return 'bg-emerald-50 text-emerald-700'
  if (['pending', 'upcoming', 'scheduled', 'draft'].includes(normalized)) return 'bg-amber-50 text-amber-700'
  if (['cancelled', 'failed', 'rejected'].includes(normalized)) return 'bg-rose-50 text-rose-700'
  return 'bg-slate-100 text-slate-600'
}

export default function AdminResourcePage({ resourceKey }: { resourceKey: AdminResourceKey }) {
  const config: ResourceConfig = resourceConfigs[resourceKey]
  const [rows, setRows] = useState<Array<Record<string, string>>>(config.rows)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [deleteTarget, setDeleteTarget] = useState<{ index: number; name: string } | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)

  const filteredRows = useMemo(
    () => rows.filter((row) => Object.values(row).some((value) => value.toLowerCase().includes(search.trim().toLowerCase()))),
    [rows, search],
  )
  const editableColumns = config.columns.filter((column) => column.toLowerCase() !== 'id')

  const openAddModal = () => {
    setEditingIndex(null)
    setFormValues(Object.fromEntries(editableColumns.map((column, index) => [column, index === editableColumns.length - 1 && column.toLowerCase() === 'status' ? 'Active' : ''])))
    setModalOpen(true)
  }

  const openEditModal = (index: number) => {
    setEditingIndex(index)
    setFormValues({ ...rows[index] })
    setModalOpen(true)
  }

  const saveRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (editingIndex === null) {
      setRows((current) => [{ ...formValues }, ...current])
    } else {
      setRows((current) => current.map((row, index) => index === editingIndex ? { ...row, ...formValues } : row))
    }
    setModalOpen(false)
  }

  const deleteRecord = (index: number) => {
    const recordName = rows[index][editableColumns[0]] || 'this record'
    setDeleteTarget({ index, name: recordName })
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setRows((current) => current.filter((_, rowIndex) => rowIndex !== deleteTarget.index))
    setToast(`${singularResourceNames[resourceKey]} deleted`)
    setDeleteTarget(null)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400"><span>Admin Portal</span><ChevronRight size={13} /><span>{config.title}</span></div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{config.title}</h2>
          <p className="mt-1.5 text-sm text-slate-500">{config.description}</p>
        </div>
        <button type="button" onClick={openAddModal} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105">
          <Plus size={17} /> {config.addLabel}
        </button>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {config.stats.map((stat) => (
          <article key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between"><p className="text-xs font-medium text-slate-500">{stat.label}</p><span className={`grid h-8 w-8 place-items-center rounded-lg ${statToneClasses[stat.tone]}`}><ArrowDownToLine size={15} /></span></div>
            <p className="text-2xl font-bold tracking-tight text-slate-800">{stat.value}</p>
            <p className="mt-1.5 text-[10px] text-slate-400">{stat.change}</p>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div><h3 className="text-sm font-bold text-slate-800">All {config.title}</h3><p className="mt-1 text-xs text-slate-400">{filteredRows.length} records found</p></div>
          <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[260px]">
            <Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} className="w-full border-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50/80">
              <tr>{config.columns.map((column) => <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>)}<th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => {
                const index = rows.indexOf(row)
                return (
                  <tr key={`${row[editableColumns[0]]}-${index}`} className="transition hover:bg-slate-50/70">
                    {config.columns.map((column) => <td key={column} className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{column.toLowerCase() === 'status' ? <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusClass(row[column] ?? '')}`}>{row[column]}</span> : <span className={column === editableColumns[0] ? 'font-semibold text-slate-800' : ''}>{row[column] || '—'}</span>}</td>)}
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => openEditModal(index)} aria-label={`Edit ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"><Edit2 size={15} /></button>
                        <button type="button" onClick={() => deleteRecord(index)} aria-label={`Delete ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filteredRows.length === 0 && <tr><td colSpan={config.columns.length + 1} className="px-5 py-12 text-center text-sm text-slate-400">No matching records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}>
          <form onSubmit={saveRecord} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between"><div><h3 className="text-lg font-bold text-slate-900">{editingIndex === null ? config.addLabel : `Edit ${config.title}`}</h3><p className="mt-1 text-xs text-slate-500">Enter the details below to save this record.</p></div><button type="button" aria-label="Close dialog" onClick={() => setModalOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={17} /></button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {editableColumns.map((column) => (
                <label key={column} className="grid gap-1.5 text-xs font-semibold text-slate-600">
                  {column}
                  {column.toLowerCase() === 'status'
                    ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select status</option>{['Active', 'Pending', 'Completed', 'Scheduled', 'Published', 'Paid', 'Draft'].map((status) => <option key={status}>{status}</option>)}</select>
                    : <input required={column === editableColumns[0]} value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />}
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setModalOpen(false)} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white">{editingIndex === null ? 'Create record' : 'Save changes'}</button></div>
          </form>
        </div>
      )}
      <ConfirmDeleteModal
        open={deleteTarget !== null}
        title={`Delete ${singularResourceNames[resourceKey]}?`}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-[80] rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
