import AdminResourcePage from '../AdminResourcePage'
import { classesData } from '../../../data/classesData'

export default function Classes() {
  const rows = classesData.map((classRecord) => ({
    Class: classRecord.name,
    Level: classRecord.level,
    Students: String(classRecord.students.length),
    'Class Teacher': classRecord.classTeacher,
    Status: classRecord.status,
  }))

  return <AdminResourcePage resourceKey="classes" initialRows={rows} />
}