export type AcademicYearOption = {
  value: string
  label: string
  semesters: readonly string[]
}

export type AcademicTerm = {
  academicYear: string
  academicYearStart: number
  value: string
  label: string
  startDate: Date
  endDate: Date
  status: 'Active' | 'Preparing' | 'Completed'
}

export const establishmentAcademicYear = 2021
export const academicSemesters = ['Fall Semester', 'Spring Semester', 'Summer Semester'] as const

export function getCurrentAcademicYearStart(today = new Date()) {
  return today.getFullYear() - (today.getMonth() < 7 ? 1 : 0)
}

export function getAcademicYearOptions(today = new Date()): AcademicYearOption[] {
  const currentYearStart = getCurrentAcademicYearStart(today)
  return Array.from(
    { length: Math.max(0, currentYearStart - establishmentAcademicYear + 1) },
    (_, index) => currentYearStart - index,
  ).map((yearStart) => ({
    value: `${yearStart}-${yearStart + 1}`,
    label: `${yearStart} – ${yearStart + 1}`,
    semesters: academicSemesters,
  }))
}

export function getAcademicTerms(today = new Date()): AcademicTerm[] {
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const currentYearStart = getCurrentAcademicYearStart(today)
  const yearStarts = Array.from(
    { length: Math.max(0, currentYearStart - establishmentAcademicYear + 2) },
    (_, index) => establishmentAcademicYear + index,
  )

  return yearStarts.flatMap((yearStart) => {
    const academicYear = `${yearStart} – ${yearStart + 1}`
    const terms = [
      { label: 'Fall Semester', startDate: new Date(yearStart, 7, 18), endDate: new Date(yearStart, 11, 31) },
      { label: 'Spring Semester', startDate: new Date(yearStart + 1, 0, 12), endDate: new Date(yearStart + 1, 4, 15) },
      { label: 'Summer Semester', startDate: new Date(yearStart + 1, 4, 20), endDate: new Date(yearStart + 1, 7, 10) },
    ]

    return terms.map((term) => ({
      academicYear,
      academicYearStart: yearStart,
      value: `${yearStart}-${yearStart + 1}`,
      ...term,
      status: todayStart < term.startDate
        ? 'Preparing' as const
        : todayStart <= term.endDate
          ? 'Active' as const
          : 'Completed' as const,
    }))
  })
}

export function formatAcademicDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
