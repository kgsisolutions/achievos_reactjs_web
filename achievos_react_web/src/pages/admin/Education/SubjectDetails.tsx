import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, BookOpen, CalendarDays, ChevronRight, GraduationCap, Users } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import { useDegreeData } from '../../../app/providers/DegreeDataContext'
import { useSubjectData } from '../../../app/providers/SubjectDataContext'
import { useTopicData } from '../../../app/providers/TopicDataContext'
import type { ClassRecord } from '../../../data/classesData'
import { teachersData, type TeacherRecord } from '../../../data/teachersData'
import TeacherDetailsModal from '../Teachers/TeacherDetailsModal'

function isSubjectName(value: string, subjectName: string) {
  return value.trim().toLowerCase() === subjectName.trim().toLowerCase()
}

function subjectTeacher(classRecord: ClassRecord, subjectName: string) {
  const teacherEntry = Object.entries(classRecord.subjectTeachers ?? {})
    .find(([name]) => isSubjectName(name, subjectName))
  const assignedName = teacherEntry?.[1]
  return teachersData.find((teacher) => teacher.name === assignedName)
    ?? teachersData.find((teacher) => teacher.subjects.some((name) => isSubjectName(name, subjectName)))
}

export default function SubjectDetails() {
  const { subjectId } = useParams<{ subjectId: string }>()
  const navigate = useNavigate()
  const { subjects } = useSubjectData()
  const { topics } = useTopicData()
  const { classes } = useAdminAcademicData()
  const { degrees } = useDegreeData()
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null)
  const subject = subjects.find((record) => record.id === subjectId)
  const subjectTopics = subject ? topics.filter((topic) => topic.subjectId === subject.id) : []
  const linkedClassIds = useMemo(() => new Set(
    degrees
      .filter((degree) => degree.subjects.some((degreeSubject) => isSubjectName(degreeSubject.name, subject?.name ?? '')))
      .flatMap((degree) => degree.classIds),
  ), [degrees, subject?.name])
  const relatedClasses = useMemo(
    () => subject
      ? classes.filter((classRecord) => (
        linkedClassIds.has(classRecord.id)
        || classRecord.subjects.some((name) => isSubjectName(name, subject.name))
      ))
      : [],
    [classes, linkedClassIds, subject],
  )
  const assignedTeachers = useMemo(() => {
    const records = relatedClasses
      .map((classRecord) => subjectTeacher(classRecord, subject?.name ?? ''))
      .filter((teacher): teacher is TeacherRecord => teacher !== undefined)
    teachersData.forEach((teacher) => {
      if (teacher.subjects.some((name) => isSubjectName(name, subject?.name ?? ''))) records.push(teacher)
    })
    return [...new Map(records.map((teacher) => [teacher.employeeId, teacher])).values()]
  }, [relatedClasses, subject?.name])

  useEffect(() => {
    if (!selectedTeacher) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedTeacher(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedTeacher])

  if (!subject) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <button type="button" onClick={() => navigate('/admin/education/subjects')} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Subjects
        </button>
        <h2 className="text-xl font-bold text-slate-900">Subject not found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested subject is unavailable. Return to Subjects to select another record.</p>
      </section>
    )
  }

  const results = relatedClasses
    .map((classRecord) => ({
      classRecord,
      result: classRecord.subjectResults?.find((item) => isSubjectName(item.subject, subject.name)),
      teacher: subjectTeacher(classRecord, subject.name),
    }))
  const publishedResults = results
    .map(({ result }) => result?.percentage)
    .filter((value): value is number => value !== undefined)
  const averageResult = publishedResults.length
    ? `${(publishedResults.reduce((total, value) => total + value, 0) / publishedResults.length).toFixed(1)}%`
    : 'Not published'

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <button type="button" onClick={() => navigate('/admin/education/subjects')} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Subjects
        </button>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
            <span>Education</span><ChevronRight size={13} />
            <button type="button" onClick={() => navigate('/admin/education/subjects')} className="transition hover:text-blue-600">Subjects</button>
            <ChevronRight size={13} /><span>{subject.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{subject.name}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${subject.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
              {subject.status}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">{subject.code} · {subject.stream}</p>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Credits', value: subject.credits, icon: GraduationCap },
          { label: 'Semester', value: subject.semester, icon: CalendarDays },
          { label: 'Topics', value: subjectTopics.length, icon: BookOpen },
          { label: 'Assigned Classes', value: relatedClasses.length, icon: Users },
        ].map(({ label, value, icon: Icon }) => (
          <article key={label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <span className="block h-1 bg-blue-600" />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-800">{value}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-600"><Icon size={17} /></span>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Curriculum</h3>
              <p className="mt-1 text-xs text-slate-400">Stream and syllabus information</p>
            </div>
            <Link to={`/admin/education/topics?subject=${encodeURIComponent(subject.id)}`} className="text-xs font-semibold text-blue-700 hover:underline">Open Topics</Link>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">
            {subject.curriculum || 'Curriculum details have not been added yet.'}
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Stream</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{subject.stream || 'Not assigned'}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Semester</dt><dd className="mt-1 text-xs font-semibold text-slate-700">Semester {subject.semester}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Internal Marks</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{subject.internalMarks}</dd></div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">External Marks</dt><dd className="mt-1 text-xs font-semibold text-slate-700">{subject.externalMarks}</dd></div>
          </dl>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Topics</h3>
              <p className="mt-1 text-xs text-slate-400">{subjectTopics.length} topics linked</p>
            </div>
            <Link to={`/admin/education/topics?subject=${encodeURIComponent(subject.id)}`} className="text-xs font-semibold text-blue-700 hover:underline">Manage Topics</Link>
          </div>
          {subjectTopics.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {subjectTopics.map((topic, index) => (
                <Link key={topic.id} to={`/admin/education/topics/${topic.id}`} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${['bg-blue-50 text-blue-700', 'bg-emerald-50 text-emerald-700', 'bg-violet-50 text-violet-700', 'bg-amber-50 text-amber-700'][index % 4]}`}>
                  {topic.name}
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-xs text-slate-400">No topics are linked to this subject yet.</p>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Assigned Teachers</h3>
            <p className="mt-1 text-xs text-slate-400">Teachers assigned through class records</p>
          </div>
          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-700">{assignedTeachers.length} teachers</span>
        </div>
        {assignedTeachers.length ? (
          <div className="flex flex-wrap gap-2">
            {assignedTeachers.map((teacher) => (
              <button key={teacher.employeeId} type="button" onClick={() => setSelectedTeacher(teacher)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700">
                {teacher.name}<span className="ml-2 text-[10px] font-medium text-slate-400">{teacher.employeeId}</span>
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400">No teacher assignment is recorded for this subject.</p>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="text-sm font-bold text-slate-800">Classes & Academic Performance</h3>
          <p className="mt-1 text-xs text-slate-400">Average published result: {averageResult}</p>
        </div>
        {results.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {['Class', 'Semester', 'Assigned Teacher', 'Internal Marks', 'External Marks', 'Academic Result'].map((column) => (
                    <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {results.map(({ classRecord, result, teacher }) => (
                  <tr key={classRecord.id} className="transition hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-4">
                      <Link to={`/admin/education/classes/${classRecord.id}`} className="text-xs font-semibold text-blue-700 hover:underline">{classRecord.name}</Link>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">Semester {subject.semester}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs">
                      {teacher
                        ? <button type="button" onClick={() => setSelectedTeacher(teacher)} className="font-semibold text-slate-700 hover:text-blue-600 hover:underline">{teacher.name}</button>
                        : <span className="text-slate-400">Not assigned</span>}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{subject.internalMarks}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{subject.externalMarks}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold text-slate-700">{result ? `${result.percentage}%` : 'Not published'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-xs text-slate-400">No class records are linked to this subject yet.</p>
        )}
      </section>

      {selectedTeacher && <TeacherDetailsModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />}
    </div>
  )
}
