import { useEffect, type ReactNode } from 'react'
import { ArrowUpRight, Award, BookOpen, CalendarDays, GraduationCap, UserRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { StudentRecord } from '../../../data/studentsData'

const subjectTones = [
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-violet-50 text-violet-700',
  'bg-amber-50 text-amber-700',
  'bg-cyan-50 text-cyan-700',
]

function InfoItem({ icon: Icon, label, children }: {
  icon: typeof GraduationCap
  label: string
  children: ReactNode
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-blue-600 shadow-sm"><Icon size={16} /></span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
        <div className="mt-1 break-words text-xs font-semibold text-slate-700">{children}</div>
      </div>
    </div>
  )
}

export default function StudentDetailsModal({ student, onClose, onEdit }: {
  student: StudentRecord
  onClose: () => void
  onEdit: () => void
}) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const initials = student.name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
  const statusTone = student.status === 'Active'
    ? 'bg-emerald-100 text-emerald-800'
    : 'bg-amber-100 text-amber-800'

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-details-title"
        className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
      >
        <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-5 pb-5 pt-4 text-white sm:px-7 sm:pb-6 sm:pt-5">
          <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border-[24px] border-white/10" />
          <button type="button" aria-label="Close student details" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white">
            <X size={18} />
          </button>
          <div className="relative flex flex-col gap-4 pr-8 sm:flex-row sm:items-center">
            <span className="grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-white/25 bg-white/15 text-2xl font-bold shadow-lg">
              {student.profilePic
                ? <img src={student.profilePic} alt={`${student.name} profile`} className="h-full w-full object-cover" />
                : initials}
            </span>
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-blue-100">Student Profile</p>
              <h2 id="student-details-title" className="text-xl font-bold tracking-tight sm:text-2xl">{student.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white">{student.studentId}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${statusTone}`}>{student.status}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-h-[calc(100vh-250px)] space-y-5 overflow-y-auto p-5 sm:p-7">
          <section aria-label="Student academic information" className="grid gap-3 sm:grid-cols-2">
            <InfoItem icon={GraduationCap} label="Program">{student.program}</InfoItem>
            <InfoItem icon={CalendarDays} label="Joined Date">{student.joinedDate}</InfoItem>
            <div className="flex min-w-0 items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-3.5 sm:col-span-2">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-amber-600 shadow-sm"><Award size={16} /></span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-700/70">Previous Result</p>
                <p className="mt-1 text-xs font-bold text-amber-900">{student.previousResult}</p>
              </div>
            </div>
            <InfoItem icon={UserRound} label="Assigned Teacher">
              <Link to="/admin/teachers" onClick={onClose} className="inline-flex items-center gap-1 text-blue-700 transition hover:text-blue-800 hover:underline">{student.assignedTeacher}<ArrowUpRight size={13} /></Link>
            </InfoItem>
            <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-3.5 sm:col-span-2">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-blue-600 shadow-sm"><BookOpen size={16} /></span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-700/70">Remarks</p>
                  <p className="mt-1 text-xs leading-5 text-slate-700">{student.remarks}</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Subjects Enrolled</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {student.subjects.map((subject, index) => (
                <span key={subject} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${subjectTones[index % subjectTones.length]}`}>{subject}</span>
              ))}
            </div>
          </section>
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" onClick={onClose} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Close</button>
          <button type="button" onClick={onEdit} className="h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105">Edit Student</button>
        </footer>
      </section>
    </div>
  )
}
