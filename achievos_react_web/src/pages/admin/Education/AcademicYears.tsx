import { Navigate, useParams } from 'react-router-dom'
import AdminResourcePage from '../AdminResourcePage'
import AcademicPerformance from './AcademicPerformance'

export default function AcademicYears() {
  const { academicYear } = useParams<{ academicYear: string }>()

  if (!academicYear) return <AdminResourcePage resourceKey="academicYears" />
  if (academicYear !== 'all-years' && !/^\d{4}-\d{4}$/.test(academicYear)) {
    return <Navigate to="/admin/education/academic-years" replace />
  }

  return <AcademicPerformance key={academicYear} academicYear={academicYear} />
}