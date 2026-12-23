import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { subjectsData, type SubjectRecord } from '../../data/subjectsData'
import { SubjectDataContext } from './SubjectDataContext'

const STORAGE_KEY = 'sim-erp-admin-subjects'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isSubjectRecord(value: unknown): value is SubjectRecord {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.code === 'string'
    && typeof value.stream === 'string'
    && Array.isArray(value.topics)
    && value.topics.every((topic) => typeof topic === 'string')
    && typeof value.credits === 'number'
    && typeof value.semester === 'number'
    && typeof value.internalMarks === 'number'
    && typeof value.externalMarks === 'number'
    && typeof value.curriculum === 'string'
    && (value.status === 'Active' || value.status === 'Draft')
}

function readSubjects() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return subjectsData
    const parsed: unknown = JSON.parse(stored)
    if (Array.isArray(parsed) && parsed.every(isSubjectRecord)) return parsed
    console.error('Saved subject data is invalid; loading the default subject records.')
  } catch (error) {
    console.error('Unable to load saved subject data.', error)
  }
  return subjectsData
}

export function SubjectDataProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<SubjectRecord[]>(readSubjects)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(subjects))
    } catch (error) {
      console.error('Unable to save subject data.', error)
    }
  }, [subjects])

  const saveSubject = useCallback((subject: SubjectRecord) => {
    setSubjects((current) => {
      const exists = current.some((record) => record.id === subject.id)
      return exists
        ? current.map((record) => record.id === subject.id ? subject : record)
        : [...current, subject]
    })
  }, [])

  const deleteSubject = useCallback((subjectId: string) => {
    setSubjects((current) => current.filter((subject) => subject.id !== subjectId))
  }, [])

  const value = useMemo(() => ({ subjects, saveSubject, deleteSubject }), [subjects, saveSubject, deleteSubject])
  return <SubjectDataContext.Provider value={value}>{children}</SubjectDataContext.Provider>
}
