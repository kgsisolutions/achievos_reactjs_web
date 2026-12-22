import { type ReactNode } from 'react'
import { Award, BookOpen, GraduationCap, Mail, Phone, UserRound, X } from 'lucide-react'
import type { ClassRecord } from '../../../data/classesData'
import type { StudentRecord } from '../../../data/studentsData'
import { teachersData, type TeacherRecord } from '../../../data/teachersData'

const subjectTones = [
  'bg-blue-50 text-blue-700',
  'bg-emerald-50 text-emerald-700',
  'bg-violet-50 text-violet-700',
  'bg-amber-50 text-amber-700',
  'bg-cyan-50 text-cyan-700',
]

const streamNames: Record<string, string> = {
  'computer-science': 'Computer Science',
  business: 'Business & Commerce',
  engineering: 'Engineering',
}

function InfoItem({ icon: Icon, label, children }: {
  icon: typeof GraduationCap
  label: string
  children: ReactNode
}) {
  return (
    <div className="admin-profile-modal__item flex min-w-0 items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-blue-600 shadow-sm"><Icon size={16} /></span>
      <div className="min-w-0">
        <p className="admin-profile-modal__label text-[10px] font-semibold uppercase tracking-wide text-slate-400">{label}</p>
        <div className="admin-profile-modal__value mt-1 break-words text-xs font-semibold text-slate-700">{children}</div>
      </div>
    </div>
  )
}

export default function StudentDetailsModal({ student, classRecord, onClose, onTeacherClick }: {
  student: StudentRecord
  classRecord: ClassRecord | null
  onClose: () => void
  onTeacherClick?: (teacher: TeacherRecord) => void
}) {
  const initials = student.name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
  const classTeacher = classRecord
    ? teachersData.find((teacher) => teacher.employeeId === classRecord.teacherId)
      ?? teachersData.find((teacher) => teacher.name === classRecord.classTeacher)
    : undefined
  const statusTone = student.status === 'Active'
    ? 'bg-emerald-100 text-emerald-800'
    : 'bg-amber-100 text-amber-800'
  const subjects = classRecord?.subjects ?? student.subjects

  return (
    <div
      className="admin-profile-modal fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/45 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="student-details-title"
        className="admin-profile-modal__panel my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl"
      >
        <header className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 px-5 pb-5 pt-4 text-white sm:px-7 sm:pb-6 sm:pt-5">
          <div className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full border-[24px] border-white/10" />
          <button type="button" aria-label="Close student details" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white">
            <X size={18} />
          </button>
          <div className="relative flex flex-col gap-4 pr-8 sm:flex-row sm:items-center">
            <span className="grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden rounded-2xl border-4 border-white/25 bg-white/15 text-2xl font-bold shadow-lg">
              {student.profilePic
                ? <img src={student.profilePic} alt={`${student.name} profile`} className="h-full w-full object-cover" />
                : initials}
            </span>
            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-blue-100">Student Profile</p>
              <h2 id="student-details-title" className="text-xl font-bold tracking-tight sm:text-2xl">{student.name}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white">{student.studentId}</span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white">Roll No. {student.rollNumber ?? '—'}</span>
                <span className={`rounded-full px-3 py-1 text-[10px] font-semibold ${statusTone}`}>{student.status}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="admin-profile-modal__body max-h-[65vh] space-y-5 overflow-y-auto p-5 sm:p-7">
          <section aria-label="Student information" className="grid gap-3 sm:grid-cols-2">
            <InfoItem icon={GraduationCap} label="Class / Year">{classRecord?.name ?? 'Not recorded'}</InfoItem>
            <InfoItem icon={BookOpen} label="Stream">
              {student.streamId ? streamNames[student.streamId] ?? student.streamId : 'Not recorded'}
            </InfoItem>
            <InfoItem icon={UserRound} label="Class In-Charge">
              {classTeacher && onTeacherClick
                ? <button type="button" onClick={(event) => { event.stopPropagation(); onTeacherClick(classTeacher) }} className="cursor-pointer text-left hover:text-blue-400 hover:underline">{classTeacher.name}</button>
                : classTeacher?.name ?? classRecord?.classTeacher ?? 'Not assigned'}
            </InfoItem>
            {student.email && <InfoItem icon={Mail} label="Email"><a href={`mailto:${student.email}`}>{student.email}</a></InfoItem>}
            {student.phone && <InfoItem icon={Phone} label="Phone"><a href={`tel:${student.phone.replace(/\s+/g, '')}`}>{student.phone}</a></InfoItem>}
            {student.previousResult && (
              <InfoItem icon={Award} label="Previous Result">{student.previousResult}</InfoItem>
            )}
            {student.attendance && (
              <InfoItem icon={UserRound} label="Attendance">{student.attendance}</InfoItem>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center gap-2">
              <BookOpen size={16} className="text-blue-600" />
              <h3 className="admin-profile-modal__heading text-sm font-bold text-slate-800">Subjects</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {subjects.map((subject, index) => (
                <span key={subject} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${subjectTones[index % subjectTones.length]}`}>{subject}</span>
              ))}
              {subjects.length === 0 && <span className="admin-profile-modal__muted text-xs text-slate-400">No subjects assigned.</span>}
            </div>
          </section>
        </div>

        <footer className="admin-profile-modal__footer flex justify-end border-t border-slate-100 bg-white px-5 py-4 sm:px-7">
          <button type="button" onClick={onClose} className="admin-profile-modal__close h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">Close</button>
        </footer>
      </section>
    </div>
  )
}
