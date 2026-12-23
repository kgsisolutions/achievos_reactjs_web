import { useMemo } from 'react'
import { ArrowLeft, BookOpen, CalendarDays, ChevronRight, GraduationCap, Users } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import { useDegreeData } from '../../../app/providers/DegreeDataContext'

export default function EducationTypeDetails() {
  const { educationTypeId } = useParams<{ educationTypeId: string }>()
  const navigate = useNavigate()
  const { educationTypes, degrees } = useDegreeData()
  const { students } = useAdminAcademicData()
  const educationType = educationTypes.find((record) => record.id === educationTypeId)
  const programs = useMemo(
    () => educationType
      ? degrees.filter((degree) => degree.educationType === educationType.name)
      : [],
    [degrees, educationType],
  )
  const enrolledCount = (degreeName: string) => students.filter(
    (student) => student.program === degreeName && student.status === 'Active',
  ).length
  const totalStudents = programs.reduce((total, degree) => total + enrolledCount(degree.name), 0)
  const totalSemesters = programs.reduce((total, degree) => total + degree.semesters, 0)

  if (!educationType) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <button type="button" onClick={() => navigate('/admin/education/education-types')} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Education Types
        </button>
        <h2 className="text-xl font-bold text-slate-900">Education type not found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested category is unavailable. Return to Education Types to choose another category.</p>
      </section>
    )
  }

  const summaryCards = [
    { label: 'Associated Degrees', value: programs.length, icon: BookOpen },
    { label: 'Total Semesters', value: totalSemesters, icon: CalendarDays },
    { label: 'Enrolled Students', value: totalStudents, icon: Users },
  ]

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <button type="button" onClick={() => navigate('/admin/education/education-types')} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Education Types
        </button>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
            <span>Education</span><ChevronRight size={13} />
            <button type="button" onClick={() => navigate('/admin/education/education-types')} className="transition hover:text-blue-600">Education Types</button>
            <ChevronRight size={13} /><span>{educationType.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{educationType.name}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${educationType.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
              {educationType.status}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">{educationType.description || 'Education category details and associated programs.'}</p>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {summaryCards.map(({ label, value, icon: Icon }) => (
          <article key={label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <span className="block h-1 bg-blue-600" />
            <div className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-slate-800">{value}</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-600"><Icon size={17} /></span>
            </div>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4">
          <h3 className="text-sm font-bold text-slate-800">Associated Degree Programs</h3>
          <p className="mt-1 text-xs text-slate-400">{programs.length} programs in this education category</p>
        </div>
        {programs.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {['Degree', 'Department', 'Duration', 'Semesters', 'Enrolled Students', 'Status'].map((column) => (
                    <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {programs.map((degree) => (
                  <tr key={degree.id} className="transition hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-4">
                      <Link to={`/admin/education/degrees/${degree.id}`} className="font-semibold text-blue-700 hover:text-blue-800 hover:underline">{degree.name}</Link>
                      <p className="mt-1 text-[11px] text-slate-400">{degree.code}</p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{degree.department}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{degree.durationYears} years</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{degree.semesters}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">{enrolledCount(degree.name)}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${degree.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : degree.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}>
                        {degree.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <GraduationCap className="mx-auto text-slate-300" size={28} />
            <p className="mt-3 text-sm font-semibold text-slate-600">No degree programs yet</p>
            <p className="mt-1 text-xs text-slate-400">Programs assigned to this education type will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
