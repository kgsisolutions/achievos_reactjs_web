import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { degreesData, type DegreeRecord } from '../../data/degreesData'
import { educationTypesData, type EducationTypeRecord } from '../../data/educationTypesData'
import { DegreeDataContext } from './DegreeDataContext'

const STORAGE_KEY = 'sim-erp-admin-degrees'
const EDUCATION_TYPES_STORAGE_KEY = 'sim-erp-admin-education-types'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isDegreeSubject(value: unknown) {
  return isRecord(value)
    && typeof value.name === 'string'
    && typeof value.code === 'string'
    && typeof value.semester === 'number'
    && typeof value.credits === 'number'
}

function isDegreeRecord(value: unknown): value is DegreeRecord {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.code === 'string'
    && typeof value.department === 'string'
    && typeof value.educationType === 'string'
    && typeof value.durationYears === 'number'
    && typeof value.semesters === 'number'
    && typeof value.intake === 'number'
    && typeof value.totalCredits === 'number'
    && typeof value.eligibility === 'string'
    && typeof value.coordinatorId === 'string'
    && typeof value.coordinatorName === 'string'
    && Array.isArray(value.classIds)
    && value.classIds.every((classId) => typeof classId === 'string')
    && Array.isArray(value.subjects)
    && value.subjects.every(isDegreeSubject)
    && (value.status === 'Active' || value.status === 'Pending' || value.status === 'Rejected')
}

function readDegrees() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return degreesData
    const parsed: unknown = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.every(isDegreeRecord)) return parsed
    console.error('Saved degree data is invalid; loading the default degree records.')
  } catch (error) {
    console.error('Unable to load saved degree data.', error)
  }
  return degreesData
}

function isEducationTypeRecord(value: unknown): value is EducationTypeRecord {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.description === 'string'
    && (value.status === 'Active' || value.status === 'Inactive')
}

function readEducationTypes() {
  try {
    const stored = window.localStorage.getItem(EDUCATION_TYPES_STORAGE_KEY)
    if (!stored) return educationTypesData
    const parsed: unknown = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.every(isEducationTypeRecord)) return parsed
    console.error('Saved education type data is invalid; loading the default categories.')
  } catch (error) {
    console.error('Unable to load saved education type data.', error)
  }
  return educationTypesData
}

export function DegreeDataProvider({ children }: { children: ReactNode }) {
  const [degrees, setDegrees] = useState<DegreeRecord[]>(readDegrees)
  const [educationTypes, setEducationTypes] = useState<EducationTypeRecord[]>(readEducationTypes)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(degrees))
    } catch (error) {
      console.error('Unable to save degree data.', error)
    }
  }, [degrees])

  useEffect(() => {
    try {
      window.localStorage.setItem(EDUCATION_TYPES_STORAGE_KEY, JSON.stringify(educationTypes))
    } catch (error) {
      console.error('Unable to save education type data.', error)
    }
  }, [educationTypes])

  const saveDegree = useCallback((degree: DegreeRecord) => {
    setDegrees((current) => {
      const exists = current.some((record) => record.id === degree.id)
      return exists
        ? current.map((record) => record.id === degree.id ? degree : record)
        : [...current, degree]
    })
  }, [])

  const deleteDegree = useCallback((degreeId: string) => {
    setDegrees((current) => current.filter((degree) => degree.id !== degreeId))
  }, [])

  const saveEducationType = useCallback((educationType: EducationTypeRecord) => {
    setEducationTypes((current) => {
      const exists = current.some((record) => record.id === educationType.id)
      return exists
        ? current.map((record) => record.id === educationType.id ? educationType : record)
        : [...current, educationType]
    })
  }, [])

  const deleteEducationType = useCallback((educationTypeId: string) => {
    setEducationTypes((current) => current.filter((educationType) => educationType.id !== educationTypeId))
  }, [])

  const value = useMemo(() => ({
    degrees,
    educationTypes,
    saveDegree,
    deleteDegree,
    saveEducationType,
    deleteEducationType,
  }), [degrees, educationTypes, saveDegree, deleteDegree, saveEducationType, deleteEducationType])
  return <DegreeDataContext.Provider value={value}>{children}</DegreeDataContext.Provider>
}
