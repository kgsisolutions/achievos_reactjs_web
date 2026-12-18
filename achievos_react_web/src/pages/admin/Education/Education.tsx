import {
  BookMarked,
  BookOpen,
  CalendarDays,
  GitBranch,
  GraduationCap,
  Layers,
  ListTree,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const educationModules: Array<{
  title: string
  description: string
  count: string
  path: string
  icon: LucideIcon
  tone: string
  progress: number
}> = [
  { title: 'Academic Years', description: 'Manage academic calendars and semesters.', count: '8 academic years', path: '/admin/education/academic-years', icon: CalendarDays, tone: 'blue', progress: 82 },
  { title: 'Classes', description: 'Organize class groups and assigned teachers.', count: '48 classes', path: '/admin/education/classes', icon: Users, tone: 'orange', progress: 68 },
  { title: 'Degrees', description: 'Create and maintain degree programs.', count: '24 programs', path: '/admin/education/degrees', icon: GraduationCap, tone: 'coral', progress: 76 },
  { title: 'Education Types', description: 'Group programs by qualification type.', count: '6 types', path: '/admin/education/education-types', icon: Layers, tone: 'cyan', progress: 88 },
  { title: 'Streams', description: 'Organize programs into academic streams.', count: '18 streams', path: '/admin/education/streams', icon: GitBranch, tone: 'emerald', progress: 72 },
  { title: 'Subjects', description: 'Manage subjects taught across programs.', count: '86 subjects', path: '/admin/education/subjects', icon: BookOpen, tone: 'purple', progress: 91 },
  { title: 'Topics', description: 'Structure lessons and learning resources.', count: '642 topics', path: '/admin/education/topics', icon: BookMarked, tone: 'indigo', progress: 84 },
]

const toneClasses: Record<string, { icon: string; track: string; bar: string }> = {
  blue: { icon: 'bg-blue-50 text-blue-700 border-blue-100', track: 'bg-blue-100', bar: 'bg-blue-600' },
  orange: { icon: 'bg-orange-50 text-orange-700 border-orange-100', track: 'bg-orange-100', bar: 'bg-orange-500' },
  coral: { icon: 'bg-rose-50 text-rose-700 border-rose-100', track: 'bg-rose-100', bar: 'bg-rose-500' },
  cyan: { icon: 'bg-cyan-50 text-cyan-700 border-cyan-100', track: 'bg-cyan-100', bar: 'bg-cyan-600' },
  emerald: { icon: 'bg-emerald-50 text-emerald-700 border-emerald-100', track: 'bg-emerald-100', bar: 'bg-emerald-600' },
  purple: { icon: 'bg-violet-50 text-violet-700 border-violet-100', track: 'bg-violet-100', bar: 'bg-violet-600' },
  indigo: { icon: 'bg-indigo-50 text-indigo-700 border-indigo-100', track: 'bg-indigo-100', bar: 'bg-indigo-600' },
}

export default function Education() {
  const navigate = useNavigate()

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400"><span>Admin Portal</span><span>/</span><span>Education</span></div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Education Overview</h2>
        <p className="mt-1.5 text-sm text-slate-500">Manage academic structure and learning content from one place.</p>
      </div>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {educationModules.map((module) => {
          const Icon = module.icon
          return (
            <button
              key={module.path}
              type="button"
              onClick={() => navigate(module.path)}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              <span className={`mb-5 grid h-12 w-12 place-items-center rounded-xl border ${toneClasses[module.tone].icon}`}><Icon size={22} /></span>
              <span className="flex items-center justify-between gap-3">
                <span className="text-base font-bold text-slate-800 group-hover:text-blue-700">{module.title}</span>
                <ListTree size={16} className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
              </span>
              <span className="mt-2 block min-h-10 text-sm leading-5 text-slate-500">{module.description}</span>
              <span className="mt-4 inline-flex rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-500">{module.count}</span>
              <span className="mt-4 flex items-center justify-between text-[10px] font-semibold text-slate-500"><span>Setup progress</span><span>{module.progress}%</span></span>
              <span className={`mt-2 block h-1.5 overflow-hidden rounded-full ${toneClasses[module.tone].track}`}><span className={`block h-full rounded-full ${toneClasses[module.tone].bar}`} style={{ width: `${module.progress}%` }} /></span>
            </button>
          )
        })}
      </section>
    </div>
  )
}
