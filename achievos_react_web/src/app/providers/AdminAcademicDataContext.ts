import { createContext, useContext } from 'react'
import type { ClassRecord } from '../../data/classesData'
import type { StudentRecord } from '../../data/studentsData'

export type AdminAcademicDataContextValue = {
  classes: ClassRecord[]
  students: StudentRecord[]
  saveClass: (classRecord: ClassRecord) => void
  deleteClass: (classId: string) => void
  saveStudent: (student: StudentRecord) => void
  deleteStudent: (studentId: string) => void
}

export const AdminAcademicDataContext = createContext<AdminAcademicDataContextValue | null>(null)

export function useAdminAcademicData() {
  const context = useContext(AdminAcademicDataContext)
  if (!context) throw new Error('useAdminAcademicData must be used within AdminAcademicDataProvider.')
  return context
}
