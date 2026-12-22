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

const toneClasses: Record<string, { track: string; bar: string; header: string }> = {
  blue: { track: 'bg-blue-100', bar: 'bg-blue-600', header: 'from-blue-600 via-blue-600 to-indigo-500' },
  orange: { track: 'bg-orange-100', bar: 'bg-orange-500', header: 'from-amber-500 via-orange-500 to-orange-600' },
  coral: { track: 'bg-rose-100', bar: 'bg-rose-500', header: 'from-rose-500 via-rose-500 to-pink-600' },
  cyan: { track: 'bg-cyan-100', bar: 'bg-cyan-600', header: 'from-cyan-500 via-sky-500 to-blue-600' },
  emerald: { track: 'bg-emerald-100', bar: 'bg-emerald-600', header: 'from-emerald-500 via-teal-500 to-teal-700' },
  purple: { track: 'bg-violet-100', bar: 'bg-violet-600', header: 'from-violet-500 via-purple-500 to-indigo-600' },
  indigo: { track: 'bg-indigo-100', bar: 'bg-indigo-600', header: 'from-indigo-500 via-indigo-600 to-blue-700' },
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
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {educationModules.map((module) => {
          const Icon = module.icon
          return (
            <button
              key={module.path}
              type="button"
              onClick={() => navigate(module.path)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-blue-500"
            >
              <span className={`relative flex h-20 items-center justify-between overflow-hidden bg-gradient-to-br px-3 text-white sm:px-4 ${toneClasses[module.tone].header}`}>
                <span className="pointer-events-none absolute -right-4 -top-8 h-24 w-24 rounded-full border-[14px] border-white/10 transition-transform group-hover:scale-110" />
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/15 shadow-sm backdrop-blur"><Icon size={21} /></span>
                <span className="relative max-w-[68%] truncate rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[10px] font-bold text-white">{module.count}</span>
              </span>
              <span className="block p-3 sm:p-4">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-800 transition-colors group-hover:text-blue-700">{module.title}</span>
                  <ListTree size={15} className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
                </span>
                <span className="mt-1.5 block min-h-10 text-xs leading-5 text-slate-500">{module.description}</span>
                <span className="mt-3 flex items-center justify-between text-[10px] font-semibold text-slate-500"><span>Setup progress</span><span>{module.progress}%</span></span>
                <span className={`mt-1.5 block h-1.5 overflow-hidden rounded-full ${toneClasses[module.tone].track}`}><span className={`block h-full rounded-full ${toneClasses[module.tone].bar}`} style={{ width: `${module.progress}%` }} /></span>
              </span>
            </button>
          )
        })}
      </section>
    </div>
  )
}
