import { createContext, useContext } from 'react'
import type { DegreeRecord } from '../../data/degreesData'
import type { EducationTypeRecord } from '../../data/educationTypesData'

export type DegreeDataContextValue = {
  degrees: DegreeRecord[]
  educationTypes: EducationTypeRecord[]
  saveDegree: (degree: DegreeRecord) => void
  deleteDegree: (degreeId: string) => void
  saveEducationType: (educationType: EducationTypeRecord) => void
  deleteEducationType: (educationTypeId: string) => void
}

export const DegreeDataContext = createContext<DegreeDataContextValue | null>(null)

export function useDegreeData() {
  const context = useContext(DegreeDataContext)
  if (!context) throw new Error('useDegreeData must be used within DegreeDataProvider.')
  return context
}
