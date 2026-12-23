import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Download,
  GraduationCap,
  Layers3,
  RotateCcw,
  Search,
  Users,
  XCircle,
  type LucideIcon,
} from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import {
  academicSemesters,
  getAcademicYearOptions,
  type AcademicYearOption,
} from '../../../data/academicCalendar'
import type { ClassRecord } from '../../../data/classesData'
import type { StudentRecord } from '../../../data/studentsData'
import { teachersData, type TeacherRecord } from '../../../data/teachersData'
import StudentDetailsModal from '../Students/StudentDetailsModal'
import TeacherDetailsModal from '../Teachers/TeacherDetailsModal'

const yearOptions: AcademicYearOption[] = [
  { value: 'all-years', label: 'All Academic Years', semesters: academicSemesters },
  ...getAcademicYearOptions(),
]

const groupByStream: Record<string, string> = {
  'computer-science': 'Science',
  business: 'Business',
  engineering: 'Engineering',
}

const departmentByStream: Record<string, string> = {
  'computer-science': 'Computer Science',
  business: 'Business & Commerce',
  engineering: 'Engineering',
}

const subjectCodes: Record<string, string> = {
  'Data Structures': 'CS-202',
  'Operating Systems': 'CS-204',
  DBMS: 'CS-206',
  Algorithms: 'CS-208',
  'Financial Accounting': 'BA-105',
  'Business Strategy': 'BA-201',
  'Marketing Management': 'BA-206',
  'Organizational Behaviour': 'BA-208',
  'Engineering Mechanics': 'EN-101',
  Thermodynamics: 'EN-203',
  'Applied Mathematics': 'MA-210',
  'Materials Science': 'EN-205',
  Mathematics: 'MA-101',
  Physics: 'PH-102',
  Chemistry: 'CH-103',
  English: 'EN-104',
  'Computer Science': 'CS-105',
  Biology: 'BI-106',
  History: 'HI-107',
  Literature: 'LI-108',
  Economics: 'EC-109',
}

type PerformanceFilters = {
  group: string
  department: string
  classId: string
  semester: string
  studentId: string
}

type SubjectMark = {
  subject: string
  code: string
  mark: number
}

type StudentResult = {
  student: StudentRecord
  classRecord: ClassRecord | undefined
  group: string
  department: string
  subjects: SubjectMark[]
  average: number
  grade: string
  passed: boolean
}

type FilterSelectProps = {
  icon: LucideIcon
  label: string
  value: string
  options: Array<{ value: string; label: string }>
  onChange: (value: string) => void
}

function FilterSelect({ icon: Icon, label, value, options, onChange }: FilterSelectProps) {
  return (
    <label className="grid min-w-0 gap-1.5 text-[11px] font-semibold text-slate-600">
      {label}
      <span className="relative flex h-10 items-center">
        <Icon size={15} className="pointer-events-none absolute left-3 text-slate-400" />
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-full w-full appearance-none rounded-lg border border-slate-200 bg-white pl-9 pr-8 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <ChevronRight size={14} className="pointer-events-none absolute right-3 rotate-90 text-slate-400" />
      </span>
    </label>
  )
}

function getGroup(student: StudentRecord) {
  return groupByStream[student.streamId ?? ''] ?? 'General'
}

function getDepartment(student: StudentRecord) {
  return departmentByStream[student.streamId ?? ''] ?? 'General'
}

function getBaseMark(student: StudentRecord) {
  const resultPercentage = student.previousResult.match(/(\d+(?:\.\d+)?)%/)
  return resultPercentage ? Number(resultPercentage[1]) : 75
}

function getSubjectCode(subject: string, index: number) {
  if (subjectCodes[subject]) return subjectCodes[subject]
  const initials = subject.split(/\s+/).map((part) => part.charAt(0)).join('').toUpperCase()
  return `${initials || 'SUB'}-${String(100 + index)}`
}

function getSubjectMark(student: StudentRecord, year: string, semester: string, index: number) {
  const yearAdjustment = year === '2024-2025' ? -5 : 0
  const semesterAdjustment = semester === 'Spring Semester' ? 1 : semester === 'Summer Semester' ? -2 : 0
  const subjectAdjustment = (index % 3 - 1) * 3
  return Math.max(0, Math.min(100, Math.round(getBaseMark(student) + yearAdjustment + semesterAdjustment + subjectAdjustment)))
}

function getGrade(average: number) {
  if (average >= 90) return 'A+'
  if (average >= 85) return 'A'
  if (average >= 80) return 'B+'
  if (average >= 70) return 'B'
  if (average >= 60) return 'C'
  if (average >= 50) return 'D'
  return 'F'
}

function initials(name: string) {
  return name.split(/\s+/).map((part) => part.charAt(0)).slice(0, 2).join('').toUpperCase()
}

function average(values: number[]) {
  return values.length ? values.reduce((total, value) => total + value, 0) / values.length : 0
}

function createStudentResult(
  student: StudentRecord,
  classRecord: ClassRecord | undefined,
  year: string,
  semesters: readonly string[],
): StudentResult {
  const subjects = (student.subjects.length ? student.subjects : classRecord?.subjects ?? []).slice(0, 3)
  const marks = subjects.map((subject, index) => ({
    subject,
    code: getSubjectCode(subject, index),
    mark: Math.round(average(semesters.map((semester) => getSubjectMark(student, year, semester, index)))),
  }))
  const studentAverage = Math.round(average(marks.map((subject) => subject.mark)))

  return {
    student,
    classRecord,
    group: getGroup(student),
    department: getDepartment(student),
    subjects: marks,
    average: studentAverage,
    grade: getGrade(studentAverage),
    passed: studentAverage >= 40,
  }
}

function getInitialFilters(year: AcademicYearOption, requestedSemester?: string | null): PerformanceFilters {
  return {
    group: 'all',
    department: 'all',
    classId: 'all',
    semester: requestedSemester && year.semesters.includes(requestedSemester)
      ? requestedSemester
      : year.semesters[0],
    studentId: 'all',
  }
}

function SelectableMetric({ icon: Icon, label, value, tone }: {
  icon: LucideIcon
  label: string
  value: string
  tone: 'blue' | 'green' | 'rose' | 'violet' | 'amber'
}) {
  const tones = {
    blue: 'border-blue-100 bg-blue-50 text-blue-700',
    green: 'border-emerald-100 bg-emerald-50 text-emerald-700',
    rose: 'border-rose-100 bg-rose-50 text-rose-700',
    violet: 'border-violet-100 bg-violet-50 text-violet-700',
    amber: 'border-amber-100 bg-amber-50 text-amber-700',
  }

  return (
    <article className={`flex min-w-0 items-center gap-3 rounded-xl border p-3 shadow-sm sm:p-4 ${tones[tone]}`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/70">
        <Icon size={20} />
      </span>
      <div className="min-w-0">
        <p className="truncate text-lg font-bold leading-tight text-slate-900 sm:text-xl">{value}</p>
        <p className="mt-1 truncate text-[10px] font-semibold sm:text-[11px]">{label}</p>
      </div>
    </article>
  )
}

function PerformanceBar({ value }: { value: number }) {
  return (
    <div className="flex min-w-[92px] items-center gap-2">
      <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">
        <span className="block h-full rounded-full bg-blue-600" style={{ width: `${value}%` }} />
      </span>
      <span className="w-8 text-right text-[10px] font-semibold text-slate-600">{value}%</span>
    </div>
  )
}

function ProfileName({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(event) => { event.stopPropagation(); onClick() }}
      className="cursor-pointer text-left font-semibold text-slate-800 transition hover:text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-blue-500"
    >
      {children}
    </button>
  )
}

export default function AcademicPerformance({ academicYear }: { academicYear: string }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { classes, students } = useAdminAcademicData()
  const year = yearOptions.find((option) => option.value === academicYear) ?? {
    value: academicYear,
    label: academicYear.replace('-', ' – '),
    semesters: ['Fall Semester', 'Spring Semester'],
  }
  const requestedSemester = searchParams.get('semester')
  const [draftFilters, setDraftFilters] = useState<PerformanceFilters>(() => getInitialFilters(year, requestedSemester))
  const [filters, setFilters] = useState<PerformanceFilters>(() => getInitialFilters(year, requestedSemester))
  const [resultMode, setResultMode] = useState<'semester' | 'year'>('semester')
  const [studentSearch, setStudentSearch] = useState('')
  const [teacherSearch, setTeacherSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherRecord | null>(null)
  const pageSize = 5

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

  const groupOptions = useMemo(
    () => [...new Set(students.map(getGroup))].sort(),
    [students],
  )
  const departmentOptions = useMemo(
    () => [...new Set(students.map(getDepartment))].sort(),
    [students],
  )
  const semesterList: readonly string[] = year.semesters
  const reportSemesters = useMemo<readonly string[]>(
    () => resultMode === 'year' ? semesterList : [filters.semester],
    [filters.semester, resultMode, semesterList],
  )

  const filteredStudents = useMemo(() => students.filter((student) => {
    if (filters.studentId !== 'all' && student.studentId !== filters.studentId) return false
    if (filters.group !== 'all' && getGroup(student) !== filters.group) return false
    if (filters.department !== 'all' && getDepartment(student) !== filters.department) return false
    if (filters.classId !== 'all' && student.classId !== filters.classId) return false
    return true
  }), [filters, students])

  const studentResults = useMemo(() => filteredStudents.map((student) => {
    const classRecord = classes.find((record) => record.id === student.classId)
    return createStudentResult(student, classRecord, academicYear, reportSemesters)
  }), [academicYear, classes, filteredStudents, reportSemesters])

  const visibleStudentResults = useMemo(() => {
    const query = studentSearch.trim().toLowerCase()
    if (!query) return studentResults
    return studentResults.filter(({ student }) => (
      `${student.name} ${student.studentId} ${student.rollNumber ?? ''}`.toLowerCase().includes(query)
    ))
  }, [studentResults, studentSearch])

  const pageCount = Math.max(1, Math.ceil(visibleStudentResults.length / pageSize))
  const pageRows = visibleStudentResults.slice((page - 1) * pageSize, page * pageSize)
  const passedCount = visibleStudentResults.filter((record) => record.passed).length
  const failedCount = visibleStudentResults.length - passedCount
  const passPercent = visibleStudentResults.length
    ? Math.round((passedCount / visibleStudentResults.length) * 1000) / 10
    : 0
  const averageMarks = Math.round(average(visibleStudentResults.map((record) => record.average)) * 10) / 10
  const donutStyle = visibleStudentResults.length
    ? { background: `conic-gradient(#22c55e 0 ${passPercent}%, #f43f5e ${passPercent}% 100%)` }
    : { background: 'conic-gradient(#cbd5e1 0 100%)' }

  const teacherResults = useMemo(() => {
    const assignments = classes.flatMap((classRecord) => {
      const bySubject = classRecord.subjectTeachers
        ? Object.entries(classRecord.subjectTeachers)
        : classRecord.subjects.map((subject) => [subject, classRecord.classTeacher] as [string, string])

      return bySubject.flatMap(([subject, teacherName]) => {
        const teacher = teachersData.find((record) => record.name === teacherName)
        return teacher ? [{ classRecord, subject, teacher }] : []
      })
    })

    return assignments.flatMap(({ classRecord, subject, teacher }) => {
      const classStudents = filteredStudents.filter((student) => student.classId === classRecord.id)
      const relevantStudents = classStudents.filter((student) => (
        filters.studentId === 'all' || student.studentId === filters.studentId
      ))
      const hasStudentFilter = filters.studentId !== 'all'
      if (filters.classId !== 'all' && classRecord.id !== filters.classId) return []
      if (filters.group !== 'all' && !relevantStudents.some((student) => getGroup(student) === filters.group)) return []
      if (filters.department !== 'all' && teacher.department !== filters.department) return []
      if (hasStudentFilter && !relevantStudents.length) return []

      const subjectScores = relevantStudents.flatMap((student) => {
        const result = createStudentResult(student, classRecord, academicYear, reportSemesters)
        return result.subjects.filter((entry) => entry.subject === subject).map((entry) => entry.mark)
      })
      const publishedScore = classRecord.subjectResults?.find((result) => result.subject === subject)?.percentage ?? 80
      const yearAdjustment = academicYear === '2024-2025' ? -3 : 0
      const semesterAdjustment = filters.semester === 'Spring Semester' ? 1 : 0
      const score = Math.round(average(subjectScores.length ? subjectScores : [publishedScore + yearAdjustment + semesterAdjustment]))

      return [{
        teacher,
        subject,
        classRecord,
        students: hasStudentFilter ? relevantStudents.length : classRecord.students.length,
        average: score,
        passPercent: Math.min(100, Math.max(0, score + (score >= 40 ? 5 : 0))),
        performance: Math.min(100, score + 2),
      }]
    })
  }, [academicYear, classes, filteredStudents, filters, reportSemesters])

  const visibleTeacherResults = useMemo(() => {
    const query = teacherSearch.trim().toLowerCase()
    if (!query) return teacherResults
    return teacherResults.filter(({ teacher, subject }) => (
      `${teacher.name} ${teacher.department} ${subject} ${getSubjectCode(subject, 0)}`.toLowerCase().includes(query)
    ))
  }, [teacherResults, teacherSearch])

  const selectedClass = selectedStudent
    ? classes.find((classRecord) => classRecord.id === selectedStudent.classId) ?? null
    : null

  const updateDraft = (key: keyof PerformanceFilters, value: string) => {
    setDraftFilters((current) => ({ ...current, [key]: value }))
  }

  const applyFilters = () => {
    setFilters(draftFilters)
    setPage(1)
  }

  const resetFilters = () => {
    const defaults = getInitialFilters(year, requestedSemester)
    setDraftFilters(defaults)
    setFilters(defaults)
    setStudentSearch('')
    setTeacherSearch('')
    setPage(1)
  }

  const openTeacherProfile = (teacher: TeacherRecord) => {
    const assignedClass = classes.find((record) => record.teacherId === teacher.employeeId)
      ?? classes.find((record) => record.classTeacher === teacher.name)
    setSelectedTeacher({ ...teacher, classInCharge: assignedClass?.name ?? teacher.classInCharge })
  }

  const exportResults = () => {
    const headers = ['Student ID', 'Roll Number', 'Student Name', 'Class', 'Subjects and Marks', 'Average', 'Grade', 'Result']
    const rows = visibleStudentResults.map((result) => [
      result.student.studentId,
      result.student.rollNumber ?? '',
      result.student.name,
      result.classRecord?.name ?? '',
      result.subjects.map((subject) => `${subject.code}: ${subject.mark}`).join('; '),
      `${result.average}%`,
      result.grade,
      result.passed ? 'Pass' : 'Fail',
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map((field) => `"${field.replace(/"/g, '""')}"`).join(','))
      .join('\r\n')
    const file = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = `academic-performance-${academicYear}-${resultMode}.csv`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 0)
  }

  const changeAcademicYear = (value: string) => {
    navigate(`/admin/education/academic-years/${value}`)
  }

  const metricItems = [
    { label: 'Total Students', value: String(visibleStudentResults.length), icon: Users, tone: 'blue' as const },
    { label: 'Students Passed', value: String(passedCount), icon: CheckCircle2, tone: 'green' as const },
    { label: 'Students Failed', value: String(failedCount), icon: XCircle, tone: 'rose' as const },
    { label: 'Pass Percentage', value: `${passPercent}%`, icon: GraduationCap, tone: 'violet' as const },
    { label: 'Average Marks', value: `${averageMarks}%`, icon: BarChart3, tone: 'amber' as const },
  ]

  return (
    <div className="space-y-5">
      <header>
        <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
          <span>Education</span><ChevronRight size={13} />
          <button type="button" onClick={() => navigate('/admin/education/academic-years')} className="transition hover:text-blue-600">Academic Years</button>
          <ChevronRight size={13} /><span className="text-blue-700">Academic Performance</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Academic Performance</h2>
        <p className="mt-1 text-xs text-slate-500">View student results and teacher performance by academic year, class, and semester.</p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            icon={CalendarDays}
            label="Academic Year"
            value={academicYear}
            options={yearOptions.map(({ value, label }) => ({ value, label }))}
            onChange={changeAcademicYear}
          />
          <FilterSelect
            icon={Layers3}
            label="Group"
            value={draftFilters.group}
            options={[{ value: 'all', label: 'All Groups' }, ...groupOptions.map((value) => ({ value, label: value }))]}
            onChange={(value) => updateDraft('group', value)}
          />
          <FilterSelect
            icon={Building2}
            label="Department"
            value={draftFilters.department}
            options={[{ value: 'all', label: 'All Departments' }, ...departmentOptions.map((value) => ({ value, label: value }))]}
            onChange={(value) => updateDraft('department', value)}
          />
          <FilterSelect
            icon={Users}
            label="Class / Section"
            value={draftFilters.classId}
            options={[{ value: 'all', label: 'All Classes' }, ...classes.map((record) => ({ value: record.id, label: record.name }))]}
            onChange={(value) => updateDraft('classId', value)}
          />
          <FilterSelect
            icon={CalendarDays}
            label="Semester"
            value={draftFilters.semester}
            options={semesterList.map((value) => ({ value, label: value }))}
            onChange={(value) => updateDraft('semester', value)}
          />
          <FilterSelect
            icon={GraduationCap}
            label="Student"
            value={draftFilters.studentId}
            options={[{ value: 'all', label: 'All Students' }, ...students.map((student) => ({ value: student.studentId, label: student.name }))]}
            onChange={(value) => updateDraft('studentId', value)}
          />
          <div className="flex items-end justify-end gap-2 sm:col-span-2 lg:col-span-2">
            <button type="button" onClick={applyFilters} className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">
              <Search size={14} /> Apply
            </button>
            <button type="button" onClick={resetFilters} className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
              <RotateCcw size={14} /> Reset
            </button>
            <button type="button" onClick={exportResults} className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50">
              <Download size={14} /> Export
            </button>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Result view">
        <button
          type="button"
          role="tab"
          aria-selected={resultMode === 'semester'}
          onClick={() => { setResultMode('semester'); setPage(1) }}
          className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition ${resultMode === 'semester' ? 'bg-blue-600 text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
        >
          <CalendarDays size={14} /> Semester-wise Result
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={resultMode === 'year'}
          onClick={() => { setResultMode('year'); setPage(1) }}
          className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition ${resultMode === 'year' ? 'bg-blue-600 text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}
        >
          <CalendarDays size={14} /> Year-wise Result
        </button>
      </div>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {metricItems.map((item) => <SelectableMetric key={item.label} {...item} />)}
      </section>

      <section className="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(250px,1fr)]">
        <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900">
                Student Results – {filters.classId === 'all' ? 'All Classes' : classes.find((record) => record.id === filters.classId)?.name}
                {' '}({resultMode === 'year' ? year.label : filters.semester})
              </h3>
              <p className="mt-0.5 text-[10px] text-slate-500">{year.label} · {visibleStudentResults.length} students</p>
            </div>
            <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[230px]">
              <Search size={14} />
              <input
                value={studentSearch}
                onChange={(event) => { setStudentSearch(event.target.value); setPage(1) }}
                placeholder="Search name, roll no. or ID..."
                aria-label="Search student results"
                className="w-full border-0 bg-transparent text-[11px] text-slate-700 outline-none placeholder:text-slate-400"
              />
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {['#', 'Student ID / Roll No.', 'Student Name', 'Subjects & Marks', 'Average', 'Grade', 'Result', 'Performance'].map((heading) => (
                    <th key={heading} className="px-3 py-2.5 text-[9px] font-bold uppercase tracking-wide text-slate-500">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pageRows.map((result, index) => (
                  <tr key={result.student.studentId} className="transition hover:bg-slate-50/70">
                    <td className="px-3 py-2.5 text-[10px] font-semibold text-slate-500">{(page - 1) * pageSize + index + 1}</td>
                    <td className="whitespace-nowrap px-3 py-2.5">
                      <ProfileName onClick={() => setSelectedStudent(result.student)}>{result.student.studentId}</ProfileName>
                      <div>
                        <ProfileName onClick={() => setSelectedStudent(result.student)}>
                          <span className="text-[9px] text-slate-500">Roll {result.student.rollNumber ?? '—'}</span>
                        </ProfileName>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-100 text-[9px] font-bold text-blue-700">{initials(result.student.name)}</span>
                        <ProfileName onClick={() => setSelectedStudent(result.student)}>
                          <span className="text-[10px]">{result.student.name}</span>
                        </ProfileName>
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex max-w-[250px] flex-wrap gap-1">
                        {result.subjects.map((subject) => (
                          <span key={subject.subject} className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-1.5 py-1 text-[9px] font-semibold text-blue-700">
                            {subject.code}<span className="text-slate-700">{subject.mark}</span>
                          </span>
                        ))}
                        {result.subjects.length === 0 && <span className="text-[10px] text-slate-400">No subject marks</span>}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-[10px] font-semibold text-slate-700">{result.average.toFixed(1)}%</td>
                    <td className="px-3 py-2.5 text-[10px] font-semibold text-slate-700">{result.grade}</td>
                    <td className="px-3 py-2.5">
                      <span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${result.passed ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {result.passed ? 'Pass' : 'Fail'}
                      </span>
                    </td>
                    <td className="px-3 py-2.5"><PerformanceBar value={result.average} /></td>
                  </tr>
                ))}
                {pageRows.length === 0 && (
                  <tr><td colSpan={8} className="px-4 py-10 text-center text-xs text-slate-400">No student results match these filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-4 py-2.5 sm:flex-row sm:items-center">
            <p className="text-[10px] text-slate-500">
              Showing {visibleStudentResults.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, visibleStudentResults.length)} of {visibleStudentResults.length} students
            </p>
            {pageCount > 1 && (
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous results page" className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-xs text-slate-600 disabled:opacity-40">‹</button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                  <button key={pageNumber} type="button" onClick={() => setPage(pageNumber)} aria-current={page === pageNumber ? 'page' : undefined} className={`grid h-7 min-w-7 place-items-center rounded-md px-2 text-[10px] font-semibold ${page === pageNumber ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                    {pageNumber}
                  </button>
                ))}
                <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next results page" className="grid h-7 w-7 place-items-center rounded-md border border-slate-200 text-xs text-slate-600 disabled:opacity-40">›</button>
              </div>
            )}
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900">Result Distribution</h3>
          <p className="mt-0.5 text-[10px] text-slate-500">Pass and fail summary</p>
          <div className="flex flex-col items-center py-4">
            <div className="relative grid h-40 w-40 place-items-center rounded-full" style={donutStyle} role="img" aria-label={`${passedCount} passed and ${failedCount} failed students`}>
              <div className="grid h-[112px] w-[112px] place-items-center rounded-full bg-white text-center">
                <div>
                  <p className="text-xl font-bold text-slate-900">{visibleStudentResults.length}</p>
                  <p className="text-[10px] font-semibold text-slate-500">Students</p>
                </div>
              </div>
            </div>
            <div className="mt-4 grid w-full gap-2 text-[10px]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-semibold text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />Passed</span>
                <strong className="text-slate-800">{passedCount} ({passPercent}%)</strong>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-semibold text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" />Failed</span>
                <strong className="text-slate-800">{failedCount} ({Math.round((100 - passPercent) * 10) / 10}%)</strong>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Teacher Performance Overview</h3>
            <p className="mt-0.5 text-[10px] text-slate-500">Performance of teachers based on selected filters.</p>
          </div>
          <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[270px]">
            <Search size={14} />
            <input
              value={teacherSearch}
              onChange={(event) => setTeacherSearch(event.target.value)}
              placeholder="Search teacher or subject..."
              aria-label="Search teacher performance"
              className="w-full border-0 bg-transparent text-[11px] text-slate-700 outline-none placeholder:text-slate-400"
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50/80">
              <tr>
                {['#', 'Teacher Name', 'Department', 'Subject', 'Subject Code', 'Class', 'Students', 'Average Marks', 'Pass %', 'Performance'].map((heading) => (
                  <th key={heading} className="px-3 py-2.5 text-[9px] font-bold uppercase tracking-wide text-slate-500">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleTeacherResults.map((result, index) => (
                <tr key={`${result.teacher.employeeId}-${result.classRecord.id}-${result.subject}`} className="transition hover:bg-slate-50/70">
                  <td className="px-3 py-2.5 text-[10px] font-semibold text-slate-500">{index + 1}</td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700">{initials(result.teacher.name)}</span>
                      <ProfileName onClick={() => openTeacherProfile(result.teacher)}>
                        <span className="text-[10px]">{result.teacher.name}</span>
                      </ProfileName>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[10px] text-slate-600">{result.teacher.department}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[10px] font-medium text-slate-700">{result.subject}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[10px] font-semibold text-blue-700">{getSubjectCode(result.subject, index)}</td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[10px] text-slate-600">{result.classRecord.name}</td>
                  <td className="px-3 py-2.5 text-[10px] text-slate-600">{result.students}</td>
                  <td className="px-3 py-2.5 text-[10px] font-semibold text-slate-700">{result.average.toFixed(1)}%</td>
                  <td className="px-3 py-2.5 text-[10px] font-semibold text-slate-700">{result.passPercent.toFixed(1)}%</td>
                  <td className="px-3 py-2.5"><PerformanceBar value={result.performance} /></td>
                </tr>
              ))}
              {visibleTeacherResults.length === 0 && (
                <tr><td colSpan={10} className="px-4 py-10 text-center text-xs text-slate-400">No teacher results match these filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedStudent && (
        <StudentDetailsModal
          student={selectedStudent}
          classRecord={selectedClass}
          onClose={() => setSelectedStudent(null)}
          onTeacherClick={openTeacherProfile}
        />
      )}
      {selectedTeacher && (
        <TeacherDetailsModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />
      )}
    </div>
  )
}
