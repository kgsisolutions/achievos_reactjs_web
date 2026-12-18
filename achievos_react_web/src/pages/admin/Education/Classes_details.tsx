import { useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronRight, GraduationCap, Search, UserRound, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { classesData } from '../../../data/classesData'

const subjectTones = [
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-violet-50 text-violet-700',
  'bg-amber-50 text-amber-700',
  'bg-cyan-50 text-cyan-700',
]

function studentStatusClass(status: string) {
  return status === 'Active'
    ? 'bg-emerald-50 text-emerald-700'
    : 'bg-amber-50 text-amber-700'
}

export default function ClassDetails() {
  const { classId } = useParams<{ classId: string }>()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const classRecord = classesData.find((record) => record.id === classId)
  const filteredStudents = useMemo(
    () => classRecord?.students.filter((student) => (
      `${student.rollNumber} ${student.name} ${student.status}`.toLowerCase().includes(search.trim().toLowerCase())
    )) ?? [],
    [classRecord, search],
  )

  if (!classRecord) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <button type="button" onClick={() => navigate('/admin/education/classes')} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Classes
        </button>
        <h2 className="text-xl font-bold text-slate-900">Class not found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested class is not available. Return to the classes list to choose another class.</p>
      </section>
    )
  }

  const summaryCards = [
    { label: 'Class Teacher', value: classRecord.classTeacher, icon: UserRound, tone: 'bg-blue-50 text-blue-600' },
    { label: 'Class Leader / In-charge', value: classRecord.classLeader, icon: GraduationCap, tone: 'bg-violet-50 text-violet-600' },
    { label: 'Total Students', value: String(classRecord.students.length), icon: Users, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Total Subjects', value: String(classRecord.subjects.length), icon: BookOpen, tone: 'bg-amber-50 text-amber-600' },
  ]

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <button type="button" onClick={() => navigate('/admin/education/classes')} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Classes
        </button>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
              <span>Admin Portal</span><ChevronRight size={13} /><button type="button" onClick={() => navigate('/admin/education/classes')} className="hover:text-blue-600">Classes</button><ChevronRight size={13} /><span>{classRecord.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{classRecord.name}</h2>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{classRecord.level}</span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${studentStatusClass(classRecord.status)}`}>{classRecord.status}</span>
            </div>
            <p className="mt-1.5 text-sm text-slate-500">Class overview, assigned subjects, and student roster.</p>
          </div>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon
          return (
            <article key={card.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-500">{card.label}</p>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${card.tone}`}><Icon size={17} /></span>
              </div>
              <p className="truncate text-base font-bold tracking-tight text-slate-800">{card.value}</p>
            </article>
          )
        })}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <BookOpen size={17} className="text-blue-600" />
          <h3 className="text-sm font-bold text-slate-800">Assigned Subjects</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {classRecord.subjects.map((subject, index) => (
            <span key={subject} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${subjectTones[index % subjectTones.length]}`}>{subject}</span>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Students List</h3>
            <p className="mt-1 text-xs text-slate-400">{filteredStudents.length} of {classRecord.students.length} students</p>
          </div>
          <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[280px]">
            <Search size={15} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." aria-label="Search students" className="w-full border-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Roll Number</th>
                <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Student Name</th>
                <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.rollNumber} className="transition hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-slate-700">{student.rollNumber}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs text-slate-600">{student.name}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${studentStatusClass(student.status)}`}>{student.status}</span></td>
                </tr>
              ))}
              {filteredStudents.length === 0 && <tr><td colSpan={3} className="px-5 py-12 text-center text-sm text-slate-400">No students match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
