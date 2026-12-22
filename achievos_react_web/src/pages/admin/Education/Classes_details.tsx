import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BarChart3, BookOpen, ChevronRight, GraduationCap, Search, UserRound, Users, X } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import StudentDetailsModal from '../Students/StudentDetailsModal'
import TeacherDetailsModal from '../Teachers/TeacherDetailsModal'
import type { ClassRecord, ClassStudent } from '../../../data/classesData'
import type { StudentRecord } from '../../../data/studentsData'
import { teachersData, type TeacherRecord } from '../../../data/teachersData'

const subjectTones = [
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-violet-50 text-violet-700',
  'bg-amber-50 text-amber-700',
  'bg-cyan-50 text-cyan-700',
]

type ClassInsight = 'subjects' | 'results'

function studentStatusClass(status: string) {
  return status === 'Active'
    ? 'bg-emerald-50 text-emerald-700'
    : 'bg-amber-50 text-amber-700'
}

function ClassInsightModal({ classRecord, insight, onClose, onTeacherClick }: {
  classRecord: ClassRecord
  insight: ClassInsight
  onClose: () => void
  onTeacherClick: (teacherName: string) => void
}) {
  const results = classRecord.subjects.map((subject) => ({
    subject,
    percentage: classRecord.subjectResults?.find((result) => result.subject === subject)?.percentage,
  }))
  const availableResults = results.filter((result) => result.percentage !== undefined)
  const classAverage = availableResults.length
    ? Math.round(availableResults.reduce((total, result) => total + (result.percentage ?? 0), 0) / availableResults.length)
    : null
  const title = insight === 'subjects' ? 'Subjects & Assigned Teachers' : 'Class Results by Subject'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="class-insight-title" className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <header className="flex items-start justify-between gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-5 text-white sm:px-7">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-blue-100">{classRecord.name}</p>
            <h2 id="class-insight-title" className="text-lg font-bold tracking-tight sm:text-xl">{title}</h2>
          </div>
          <button type="button" aria-label="Close class details" onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white">
            <X size={18} />
          </button>
        </header>

        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5 sm:p-7">
          {insight === 'subjects' ? (
            <div className="space-y-2">
              {classRecord.subjects.map((subject, index) => (
                <article key={subject} className="flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 sm:flex-row sm:items-center">
                  <span className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${subjectTones[index % subjectTones.length]}`}>{subject}</span>
                  <span className="text-xs font-semibold text-slate-700">
                    Assigned Teacher:{' '}
                    <button type="button" onClick={() => onTeacherClick(classRecord.subjectTeachers?.[subject] ?? classRecord.classTeacher)} className="cursor-pointer hover:text-blue-400 hover:underline">
                      {classRecord.subjectTeachers?.[subject] ?? classRecord.classTeacher}
                    </button>
                  </span>
                </article>
              ))}
              {classRecord.subjects.length === 0 && <p className="py-8 text-center text-sm text-slate-400">No subjects are assigned to this class yet.</p>}
            </div>
          ) : (
            <>
              {classAverage !== null && (
                <div className="flex items-center justify-between gap-4 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-700/70">Class Average</p>
                    <p className="mt-1 text-xs text-slate-500">Average across recorded subject results</p>
                  </div>
                  <strong className="text-2xl font-bold text-blue-700">{classAverage}%</strong>
                </div>
              )}
              <div className="space-y-2">
                {results.map((result, index) => (
                  <article key={result.subject} className="rounded-xl border border-slate-100 bg-white p-3.5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${subjectTones[index % subjectTones.length]}`}>{result.subject}</span>
                      <strong className="text-sm font-bold text-slate-800">{result.percentage === undefined ? 'Not published' : `${result.percentage}%`}</strong>
                    </div>
                    {result.percentage !== undefined && (
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${result.percentage}%` }} />
                      </div>
                    )}
                  </article>
                ))}
                {results.length === 0 && <p className="py-8 text-center text-sm text-slate-400">No subject results are available for this class.</p>}
              </div>
            </>
          )}
        </div>

        <footer className="flex justify-end border-t border-slate-100 bg-white px-5 py-4 sm:px-7">
          <button type="button" onClick={onClose} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Close</button>
        </footer>
      </section>
    </div>
  )
}

export default function ClassDetails() {
  const { classId } = useParams<{ classId: string }>()
  const navigate = useNavigate()
  const { classes, students } = useAdminAcademicData()
  const [search, setSearch] = useState('')
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null)
  const [selectedInsight, setSelectedInsight] = useState<ClassInsight | null>(null)
  const classRecord = classes.find((record) => record.id === classId)

  useEffect(() => {
    if (!selectedStudent && !selectedTeacher && !selectedInsight) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (selectedTeacher) setSelectedTeacher(null)
      else if (selectedInsight) setSelectedInsight(null)
      else setSelectedStudent(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedInsight, selectedStudent, selectedTeacher])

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

  const teacherRecord = teachersData.find((teacher) => teacher.employeeId === classRecord.teacherId)
    ?? teachersData.find((teacher) => teacher.name === classRecord.classTeacher)
  const classTeacher = teacherRecord
    ? { ...teacherRecord, classInCharge: classRecord.name }
    : null
  const openTeacherProfile = (teacherName: string) => {
    const teacher = teachersData.find((record) => record.name === teacherName)
    if (!teacher) return
    const assignedClass = classes.find((record) => record.teacherId === teacher.employeeId)
      ?? classes.find((record) => record.classTeacher === teacher.name)
    setSelectedTeacher({ ...teacher, classInCharge: assignedClass?.name ?? teacher.classInCharge })
  }
  const results = classRecord.subjectResults ?? []
  const average = results.length
    ? Math.round(results.reduce((total, result) => total + result.percentage, 0) / results.length)
    : null
  const summaryCards: Array<{
    label: string
    value: string
    icon: typeof UserRound
    tone: string
    accent: string
    onClick?: () => void
  }> = [
    { label: 'Class Teacher', value: classRecord.classTeacher, icon: UserRound, tone: 'bg-blue-50 text-blue-600', accent: 'bg-blue-600', onClick: classTeacher ? () => setSelectedTeacher(classTeacher) : undefined },
    { label: 'Class Leader / In-charge', value: classRecord.classLeader, icon: GraduationCap, tone: 'bg-violet-50 text-violet-600', accent: 'bg-violet-600' },
    { label: 'Total Students', value: String(classRecord.students.length), icon: Users, tone: 'bg-emerald-50 text-emerald-600', accent: 'bg-emerald-600' },
    { label: 'Total Subjects', value: String(classRecord.subjects.length), icon: BookOpen, tone: 'bg-amber-50 text-amber-600', accent: 'bg-amber-500', onClick: () => setSelectedInsight('subjects') },
    { label: 'Results', value: average === null ? '—' : `${average}%`, icon: BarChart3, tone: 'bg-cyan-50 text-cyan-600', accent: 'bg-cyan-500', onClick: () => setSelectedInsight('results') },
  ]

  const openStudentProfile = (rosterStudent: ClassStudent) => {
    const existingProfile = rosterStudent.studentId
      ? students.find((student) => student.studentId === rosterStudent.studentId)
      : undefined
    setSelectedStudent(existingProfile ?? {
      name: rosterStudent.name,
      studentId: rosterStudent.studentId ?? `STU-${rosterStudent.rollNumber.replace(/[^a-zA-Z0-9]/g, '')}`,
      rollNumber: rosterStudent.rollNumber,
      program: 'Not recorded',
      classId: classRecord.id,
      joinedDate: 'Not recorded',
      status: rosterStudent.status,
      profilePic: '',
      previousResult: 'No individual results have been recorded yet.',
      remarks: 'Additional student profile details are not available for this roster entry.',
      subjects: classRecord.subjects,
    })
  }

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
            <p className="mt-1.5 text-sm text-slate-500">Class overview, results, and student roster.</p>
          </div>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {summaryCards.map((card) => {
          const Icon = card.icon
          const content = (
            <>
              <span className={`block h-1 ${card.accent}`} />
              <div className="p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-slate-500">{card.label}</p>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${card.tone}`}><Icon size={17} /></span>
                </div>
                <p className="truncate text-base font-bold tracking-tight text-slate-800">{card.value}</p>
                {card.onClick && <p className="mt-1 text-[10px] font-semibold text-blue-600">Click to view details</p>}
              </div>
            </>
          )
          return card.onClick ? (
            <button key={card.label} type="button" onClick={card.onClick} className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
              {content}
            </button>
          ) : (
            <article key={card.label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              {content}
            </article>
          )
        })}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Students List</h3>
            <p className="mt-1 text-xs text-slate-400">{filteredStudents.length} of {classRecord.students.length} students · Click any row to view the profile</p>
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
                <tr
                  key={student.studentId ?? student.rollNumber}
                  tabIndex={0}
                  aria-label={`View profile for ${student.name}`}
                  onClick={() => openStudentProfile(student)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openStudentProfile(student)
                    }
                  }}
                  className="cursor-pointer transition hover:bg-blue-50/70 focus-visible:bg-blue-50/70 focus-visible:outline-none"
                >
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-slate-700">
                    <button type="button" onClick={(event) => { event.stopPropagation(); openStudentProfile(student) }} className="cursor-pointer hover:text-blue-400 hover:underline">{student.rollNumber}</button>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-slate-700">
                    <button type="button" onClick={(event) => { event.stopPropagation(); openStudentProfile(student) }} className="cursor-pointer hover:text-blue-400 hover:underline">{student.name}</button>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${studentStatusClass(student.status)}`}>{student.status}</span></td>
                </tr>
              ))}
              {filteredStudents.length === 0 && <tr><td colSpan={3} className="px-5 py-12 text-center text-sm text-slate-400">No students match your search.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {selectedStudent && (
        <StudentDetailsModal
          student={selectedStudent}
          classRecord={classRecord}
          onClose={() => setSelectedStudent(null)}
          onTeacherClick={(teacher) => setSelectedTeacher({ ...teacher, classInCharge: classRecord.name })}
        />
      )}
      {selectedInsight && (
        <ClassInsightModal
          classRecord={classRecord}
          insight={selectedInsight}
          onClose={() => setSelectedInsight(null)}
          onTeacherClick={openTeacherProfile}
        />
      )}
      {selectedTeacher && (
        <TeacherDetailsModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />
      )}
    </div>
  )
}
