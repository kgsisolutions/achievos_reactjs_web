import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, CalendarDays, ChevronRight, GraduationCap, Users } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import { useDegreeData } from '../../../app/providers/DegreeDataContext'
import type { ClassRecord } from '../../../data/classesData'
import type { DegreeSubject } from '../../../data/degreesData'
import type { StudentRecord } from '../../../data/studentsData'
import { teachersData, type TeacherRecord } from '../../../data/teachersData'
import StudentDetailsModal from '../Students/StudentDetailsModal'
import TeacherDetailsModal from '../Teachers/TeacherDetailsModal'

function percentageFromResult(result: string) {
  const percentage = result.match(/(\d+(?:\.\d+)?)%/)
  return percentage ? Number(percentage[1]) : null
}

function average(values: number[]) {
  return values.length ? values.reduce((total, value) => total + value, 0) / values.length : null
}

function assignedTeacher(subject: DegreeSubject, relatedClasses: ClassRecord[]) {
  const classTeacher = relatedClasses
    .filter((record) => record.subjects.includes(subject.name))
    .map((record) => record.subjectTeachers?.[subject.name])
    .find((name) => Boolean(name))
  return classTeacher
    ?? teachersData.find((teacher) => teacher.subjects.some((name) => name.toLowerCase() === subject.name.toLowerCase()))?.name
}

function subjectResult(subject: DegreeSubject, relatedClasses: ClassRecord[]) {
  const values = relatedClasses.flatMap((record) => (
    record.subjectResults
      ?.filter((result) => result.subject === subject.name)
      .map((result) => result.percentage) ?? []
  ))
  return average(values)
}

function teacherWithClass(teacher: TeacherRecord, classes: ClassRecord[]) {
  const assignedClass = classes.find((record) => record.teacherId === teacher.employeeId)
    ?? classes.find((record) => record.classTeacher === teacher.name)
  return { ...teacher, classInCharge: assignedClass?.name ?? teacher.classInCharge }
}

export default function DegreeDetails() {
  const { degreeId } = useParams<{ degreeId: string }>()
  const navigate = useNavigate()
  const { degrees } = useDegreeData()
  const { classes, students } = useAdminAcademicData()
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null)
  const degree = degrees.find((record) => record.id === degreeId)
  const relatedClasses = useMemo(
    () => degree ? classes.filter((record) => degree.classIds.includes(record.id)) : [],
    [classes, degree],
  )
  const degreeStudents = degree ? students.filter((student) => student.program === degree.name) : []
  const averageResult = average(degreeStudents
    .map((student) => percentageFromResult(student.previousResult))
    .filter((value): value is number => value !== null))
  const averageAttendance = average(degreeStudents
    .map((student) => student.attendance ? Number.parseFloat(student.attendance) : null)
    .filter((value): value is number => value !== null && Number.isFinite(value)))

  const degreeTeachers = useMemo(() => {
    if (!degree) return []
    const assignedNames = new Set([
      degree.coordinatorName,
      ...relatedClasses.map((record) => record.classTeacher),
      ...degree.subjects.map((subject) => assignedTeacher(subject, relatedClasses) ?? ''),
    ].filter(Boolean))
    return teachersData.filter((teacher) => assignedNames.has(teacher.name))
  }, [degree, relatedClasses])

  useEffect(() => {
    if (!selectedStudent && !selectedTeacher) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (selectedTeacher) setSelectedTeacher(null)
      else setSelectedStudent(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedStudent, selectedTeacher])

  if (!degree) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <button type="button" onClick={() => navigate('/admin/education/degrees')} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Degrees
        </button>
        <h2 className="text-xl font-bold text-slate-900">Degree not found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested degree is not available. Return to the Degrees list to choose another program.</p>
      </section>
    )
  }

  const coordinator = teachersData.find((teacher) => teacher.employeeId === degree.coordinatorId || teacher.name === degree.coordinatorName)
  const openStudentProfile = (student: StudentRecord) => setSelectedStudent(student)
  const openTeacherProfile = (teacher: TeacherRecord) => setSelectedTeacher(teacherWithClass(teacher, classes))
  const years = Array.from({ length: degree.durationYears }, (_, index) => index + 1)

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <button type="button" onClick={() => navigate('/admin/education/degrees')} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Degrees
        </button>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
            <span>Education</span><ChevronRight size={13} />
            <button type="button" onClick={() => navigate('/admin/education/degrees')} className="transition hover:text-blue-600">Degrees</button>
            <ChevronRight size={13} /><span>{degree.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{degree.name}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${degree.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : degree.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>{degree.status}</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">{degree.code} · {degree.department} · {degree.educationType}</p>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Duration', value: `${degree.durationYears} years`, icon: CalendarDays },
          { label: 'Semesters', value: String(degree.semesters), icon: BookOpen },
          { label: 'Total Credits', value: String(degree.totalCredits), icon: GraduationCap },
          { label: 'Enrolled Students', value: String(degreeStudents.length), icon: Users },
        ].map((item) => {
          const Icon = item.icon
          return (
            <article key={item.label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <span className="block h-1 bg-blue-600" />
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-800">{item.value}</p>
                </div>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon size={18} /></span>
              </div>
            </article>
          )
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <h3 className="text-sm font-bold text-slate-800">Program Information</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Department</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{degree.department}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Education Type</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{degree.educationType}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Intake</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{degree.intake} students</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Eligibility</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{degree.eligibility}</dd></div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Coordinator</dt>
              <dd className="mt-1">
                {coordinator
                  ? <button type="button" onClick={() => openTeacherProfile(coordinator)} className="cursor-pointer text-xs font-semibold text-slate-700 transition hover:text-blue-600 hover:underline">{degree.coordinatorName}</button>
                  : <span className="text-xs font-semibold text-slate-500">{degree.coordinatorName || 'Not assigned'}</span>}
              </dd>
            </div>
          </dl>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800">Academic Performance</h3>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Average previous result</p>
          <p className="mt-1 text-2xl font-bold text-slate-800">{averageResult === null ? '—' : `${averageResult.toFixed(1)}%`}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" style={{ width: `${Math.min(100, averageResult ?? 0)}%` }} />
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Average attendance</p>
          <p className="mt-1 text-lg font-bold text-slate-800">{averageAttendance === null ? '—' : `${averageAttendance.toFixed(1)}%`}</p>
          <p className="mt-2 text-[10px] text-slate-400">Based on available student records.</p>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800">Years & Semesters</h3>
          <p className="mt-1 text-xs text-slate-400">Program duration and semester structure</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {years.map((year) => (
            <article key={year} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <p className="text-xs font-semibold text-slate-800">Year {year}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[year * 2 - 1, year * 2].filter((semester) => semester <= degree.semesters).map((semester) => (
                  <span key={semester} className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">Semester {semester}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="text-sm font-bold text-slate-800">Subjects & Credits</h3>
          <p className="mt-1 text-xs text-slate-400">{degree.subjects.length} listed subjects across {degree.semesters} semesters</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50/80">
              <tr>
                {['Subject', 'Code', 'Semester', 'Credits', 'Teacher', 'Academic Result'].map((column) => <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {degree.subjects.map((subject) => {
                const teacherName = assignedTeacher(subject, relatedClasses)
                const teacher = teachersData.find((record) => record.name === teacherName)
                const result = subjectResult(subject, relatedClasses)
                return (
                  <tr key={subject.code}>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-800">{subject.name}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{subject.code}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">Semester {subject.semester}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{subject.credits}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                      {teacher ? <button type="button" onClick={() => openTeacherProfile(teacher)} className="cursor-pointer font-semibold text-slate-700 transition hover:text-blue-600 hover:underline">{teacher.name}</button> : '—'}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-600">{result === null ? 'Not published' : `${result}%`}</td>
                  </tr>
                )
              })}
              {degree.subjects.length === 0 && <tr><td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-400">No subjects have been added to this degree yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h3 className="text-sm font-bold text-slate-800">Enrolled Students</h3>
            <p className="mt-1 text-xs text-slate-400">{degreeStudents.length} student records linked to this degree</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-left">
              <thead className="bg-slate-50/80"><tr>{['Student', 'Student ID', 'Class', 'Previous Result'].map((column) => <th key={column} className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {degreeStudents.map((student) => {
                  const classRecord = classes.find((record) => record.id === student.classId)
                  return (
                    <tr key={student.studentId}>
                      <td className="whitespace-nowrap px-4 py-3 text-xs"><button type="button" onClick={() => openStudentProfile(student)} className="cursor-pointer font-semibold text-slate-800 transition hover:text-blue-600 hover:underline">{student.name}</button></td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs"><button type="button" onClick={() => openStudentProfile(student)} className="cursor-pointer text-blue-700 hover:underline">{student.studentId}</button></td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">{classRecord?.name ?? '—'}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">{student.previousResult || '—'}</td>
                    </tr>
                  )
                })}
                {degreeStudents.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-sm text-slate-400">No student records are linked to this degree yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800">Teachers & Coordinators</h3>
          <p className="mt-1 text-xs text-slate-400">{degreeTeachers.length} faculty records linked to this degree</p>
          <div className="mt-4 space-y-2">
            {degreeTeachers.map((teacher) => (
              <button key={teacher.employeeId} type="button" onClick={() => openTeacherProfile(teacher)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/50">
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-slate-800">{teacher.name}</span>
                  <span className="mt-1 block truncate text-[10px] text-slate-500">{teacher.department} · {teacher.employeeId}</span>
                </span>
                <span className="shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">{teacher.name === degree.coordinatorName ? 'Coordinator' : 'Faculty'}</span>
              </button>
            ))}
            {degreeTeachers.length === 0 && <p className="rounded-xl bg-slate-50 px-3 py-8 text-center text-xs text-slate-500">No teachers are linked to this degree yet.</p>}
          </div>
        </article>
      </section>

      {selectedStudent && (
        <StudentDetailsModal
          student={selectedStudent}
          classRecord={classes.find((record) => record.id === selectedStudent.classId) ?? null}
          onClose={() => setSelectedStudent(null)}
          onTeacherClick={(teacher) => {
            const profile = teachersData.find((record) => record.name === teacher.name)
            if (profile) openTeacherProfile(profile)
          }}
        />
      )}
      {selectedTeacher && <TeacherDetailsModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />}
    </div>
  )
}
