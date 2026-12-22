import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { classesData, type ClassRecord, type ClassStudent } from '../../data/classesData'
import { studentsData, type StudentRecord } from '../../data/studentsData'
import { AdminAcademicDataContext } from './AdminAcademicDataContext'

type AdminAcademicData = {
  classes: ClassRecord[]
  students: StudentRecord[]
}

const STORAGE_KEY = 'sim-erp-admin-academic-data'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isClassStudent(value: unknown): value is ClassStudent {
  return isRecord(value)
    && typeof value.rollNumber === 'string'
    && typeof value.name === 'string'
    && (value.status === 'Active' || value.status === 'Pending')
    && (value.studentId === undefined || typeof value.studentId === 'string')
}

function isSubjectResult(value: unknown): boolean {
  return isRecord(value)
    && typeof value.subject === 'string'
    && typeof value.percentage === 'number'
}

function isClassRecord(value: unknown): value is ClassRecord {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.level === 'string'
    && (value.teacherId === undefined || typeof value.teacherId === 'string')
    && typeof value.classTeacher === 'string'
    && typeof value.classLeader === 'string'
    && Array.isArray(value.subjects)
    && value.subjects.every((subject) => typeof subject === 'string')
    && (value.subjectTeachers === undefined || (
      isRecord(value.subjectTeachers)
      && Object.values(value.subjectTeachers).every((teacher) => typeof teacher === 'string')
    ))
    && (value.subjectResults === undefined || (
      Array.isArray(value.subjectResults)
      && value.subjectResults.every(isSubjectResult)
    ))
    && (value.status === 'Active' || value.status === 'Pending')
    && Array.isArray(value.students)
    && value.students.every(isClassStudent)
}

function isStudentRecord(value: unknown): value is StudentRecord {
  return isRecord(value)
    && typeof value.name === 'string'
    && typeof value.studentId === 'string'
    && (value.rollNumber === undefined || typeof value.rollNumber === 'string')
    && typeof value.program === 'string'
    && typeof value.classId === 'string'
    && (value.streamId === undefined || typeof value.streamId === 'string')
    && typeof value.joinedDate === 'string'
    && (value.status === 'Active' || value.status === 'Pending')
    && typeof value.profilePic === 'string'
    && (value.email === undefined || typeof value.email === 'string')
    && (value.phone === undefined || typeof value.phone === 'string')
    && typeof value.previousResult === 'string'
    && (value.attendance === undefined || typeof value.attendance === 'string')
    && typeof value.remarks === 'string'
    && Array.isArray(value.subjects)
    && value.subjects.every((subject) => typeof subject === 'string')
}

function restoreClassDefaults(classes: ClassRecord[]): ClassRecord[] {
  return classes.map((classRecord) => {
    const defaults = classesData.find((record) => record.id === classRecord.id)
    return {
      ...defaults,
      ...classRecord,
      subjectTeachers: classRecord.subjectTeachers ?? defaults?.subjectTeachers ?? {},
      subjectResults: classRecord.subjectResults ?? defaults?.subjectResults ?? [],
    }
  })
}

function restoreStudentDefaults(students: StudentRecord[]): StudentRecord[] {
  return students.map((student) => {
    const defaults = studentsData.find((record) => record.studentId === student.studentId)
    return {
      ...defaults,
      ...student,
      rollNumber: student.rollNumber ?? defaults?.rollNumber ?? student.studentId,
      streamId: student.streamId ?? defaults?.streamId,
      email: student.email ?? defaults?.email,
      phone: student.phone ?? defaults?.phone,
      attendance: student.attendance ?? defaults?.attendance,
      subjects: [...student.subjects],
    }
  })
}

function syncClassRosters(classes: ClassRecord[], students: StudentRecord[]): ClassRecord[] {
  return classes.map((classRecord) => ({
    ...classRecord,
    students: [
      ...classRecord.students.filter((student) => !student.studentId),
      ...students
        .filter((student) => student.classId === classRecord.id)
        .map((student) => ({
          rollNumber: student.rollNumber ?? student.studentId,
          studentId: student.studentId,
          name: student.name,
          status: student.status,
        })),
    ],
  }))
}

function createInitialData(): AdminAcademicData {
  const students = studentsData.map((student) => ({ ...student, subjects: [...student.subjects] }))
  const classes = classesData.map((classRecord) => ({
    ...classRecord,
    subjects: [...classRecord.subjects],
    subjectTeachers: { ...classRecord.subjectTeachers },
    subjectResults: [...(classRecord.subjectResults ?? [])],
    students: classRecord.students.map((student) => ({ ...student })),
  }))
  return { classes: syncClassRosters(classes, students), students }
}

function readInitialData(): AdminAcademicData {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return createInitialData()

    const parsed: unknown = JSON.parse(stored)
    if (
      isRecord(parsed)
      && Array.isArray(parsed.classes)
      && parsed.classes.every(isClassRecord)
      && Array.isArray(parsed.students)
      && parsed.students.every(isStudentRecord)
    ) {
      return {
        classes: syncClassRosters(restoreClassDefaults(parsed.classes), restoreStudentDefaults(parsed.students)),
        students: restoreStudentDefaults(parsed.students),
      }
    }

    console.error('Saved Admin academic data is invalid; using the default records.')
  } catch (error) {
    console.error('Unable to load saved Admin academic data.', error)
  }
  return createInitialData()
}

export function AdminAcademicDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(readInitialData)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (error) {
      console.error('Unable to save Admin academic data.', error)
    }
  }, [data])

  const saveClass = useCallback((classRecord: ClassRecord) => {
    setData((current) => {
      const exists = current.classes.some((record) => record.id === classRecord.id)
      const classes = exists
        ? current.classes.map((record) => record.id === classRecord.id ? classRecord : record)
        : [...current.classes, classRecord]
      return { ...current, classes }
    })
  }, [])

  const deleteClass = useCallback((classId: string) => {
    setData((current) => {
      const classes = current.classes.filter((classRecord) => classRecord.id !== classId)
      const fallbackClassId = classes[0]?.id ?? ''
      const students = current.students.map((student) => (
        student.classId === classId ? { ...student, classId: fallbackClassId } : student
      ))
      return { classes: syncClassRosters(classes, students), students }
    })
  }, [])

  const saveStudent = useCallback((student: StudentRecord) => {
    setData((current) => {
      const exists = current.students.some((record) => record.studentId === student.studentId)
      const students = exists
        ? current.students.map((record) => record.studentId === student.studentId ? student : record)
        : [...current.students, student]
      return { classes: syncClassRosters(current.classes, students), students }
    })
  }, [])

  const deleteStudent = useCallback((studentId: string) => {
    setData((current) => {
      const students = current.students.filter((student) => student.studentId !== studentId)
      return { classes: syncClassRosters(current.classes, students), students }
    })
  }, [])

  const value = useMemo(() => ({
    ...data,
    saveClass,
    deleteClass,
    saveStudent,
    deleteStudent,
  }), [data, saveClass, deleteClass, saveStudent, deleteStudent])

  return <AdminAcademicDataContext.Provider value={value}>{children}</AdminAcademicDataContext.Provider>
}
