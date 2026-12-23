import { createContext, useContext } from 'react'
import type { SubjectRecord } from '../../data/subjectsData'

export type SubjectDataContextValue = {
  subjects: SubjectRecord[]
  saveSubject: (subject: SubjectRecord) => void
  deleteSubject: (subjectId: string) => void
}

export const SubjectDataContext = createContext<SubjectDataContextValue | null>(null)

export function useSubjectData() {
  const context = useContext(SubjectDataContext)
  if (!context) throw new Error('useSubjectData must be used within SubjectDataProvider.')
  return context
}
