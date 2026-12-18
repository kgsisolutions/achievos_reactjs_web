import { useEffect, type ReactNode } from 'react'
import { ArrowUpRight, BookOpen, Briefcase, CalendarDays, GraduationCap, Mail, MapPin, Phone, UserRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { classesData } from '../../../data/classesData'
import type { TeacherRecord } from '../../../data/teachersData'

const subjectTones = [
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-violet-50 text-violet-700',
  'bg-amber-50 text-amber-700',
  'bg-cyan-50 text-cyan-700',
]

function InfoItem({ icon: Icon, label, children, className = '' }: {
  icon: typeof Mail
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 ${className}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-blue-600 shadow-sm"><Icon size={16} /></span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
        <div className="mt-1 break-words text-xs font-semibold text-slate-700">{children}</div>
      </div>
    </div>
  )
}

export default function TeacherDetailsModal({ teacher, onClose, onEdit }: {
  teacher: TeacherRecord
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

  const initials = teacher.name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
  const assignedClass = classesData.find((classRecord) => classRecord.name === teacher.classInCharge)
  const statusTone = teacher.status === 'Active'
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
        aria-labelledby="teacher-details-title"
        className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
      >
        <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-5 pb-5 pt-4 text-white sm:px-7 sm:pb-6 sm:pt-5">
          <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border-[24px] border-white/10" />
          <button type="button" aria-label="Close teacher details" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white">
            <X size={18} />
          </button>
          <div className="relative flex flex-col gap-4 pr-8 sm:flex-row sm:items-center">
            <span className="grid h-[76px] w-[76px] shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-white/25 bg-white/15 text-2xl font-bold shadow-lg">
              {teacher.profilePic
                ? <img src={teacher.profilePic} alt={`${teacher.name} profile`} className="h-full w-full object-cover" />
                : initials}
            </span>
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-blue-100">Teacher Profile</p>
              <h2 id="teacher-details-title" className="text-xl font-bold tracking-tight sm:text-2xl">{teacher.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white">{teacher.department}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${statusTone}`}>{teacher.status}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-h-[calc(100vh-250px)] space-y-5 overflow-y-auto p-5 sm:p-7">
          <section aria-label="Teacher contact and employment information" className="grid gap-3 sm:grid-cols-2">
            <InfoItem icon={Mail} label="Email ID">
              <a href={`mailto:${teacher.email}`} className="hover:text-blue-700">{teacher.email}</a>
            </InfoItem>
            <InfoItem icon={Phone} label="Phone Number">
              <a href={`tel:${teacher.phone.replace(/\s+/g, '')}`} className="hover:text-blue-700">{teacher.phone}</a>
            </InfoItem>
            <InfoItem icon={GraduationCap} label="Qualification">{teacher.qualification}</InfoItem>
            <InfoItem icon={Briefcase} label="Experience">{teacher.experience}</InfoItem>
            <InfoItem icon={CalendarDays} label="Joining Date">{teacher.joiningDate}</InfoItem>
            <InfoItem icon={UserRound} label="Class In-Charge">
              {assignedClass
                ? <Link to={`/admin/education/classes/${assignedClass.id}`} onClick={onClose} className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 transition hover:bg-blue-100">{teacher.classInCharge}<ArrowUpRight size={13} /></Link>
                : teacher.classInCharge}
            </InfoItem>
            <InfoItem icon={MapPin} label="Address" className="sm:col-span-2">{teacher.address}</InfoItem>
          </section>

          <section>
            <div className="mb-3 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Subjects Taught</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {teacher.subjects.map((subject, index) => (
                <span key={subject} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${subjectTones[index % subjectTones.length]}`}>{subject}</span>
              ))}
            </div>
          </section>
        </div>

        <footer className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" onClick={onClose} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Close</button>
          <button type="button" onClick={onEdit} className="h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105">Edit Teacher</button>
        </footer>
      </section>
    </div>
  )
}
