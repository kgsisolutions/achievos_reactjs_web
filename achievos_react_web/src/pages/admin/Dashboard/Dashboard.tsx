import { useState, type ReactNode } from 'react'
import {
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  GraduationCap,
  Layers3,
  ListTodo,
  Plus,
  Users,
  Wallet,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useNavigate } from 'react-router-dom'

const runningModules = [
  { title: 'Academic Years', subtitle: 'Current academic sessions', label: 'ACADEMIC CALENDAR', progress: 82, path: '/admin/education/academic-years', header: 'bg-blue-600', track: 'bg-blue-100', bar: 'bg-blue-600' },
  { title: 'Classes & Streams', subtitle: 'Classroom structure setup', label: 'CLASS STRUCTURE', progress: 68, path: '/admin/education/streams', header: 'bg-amber-500', track: 'bg-amber-100', bar: 'bg-amber-500' },
  { title: 'Degrees & Programs', subtitle: 'Programs ready for enrollment', label: 'PROGRAMS', progress: 76, path: '/admin/education/degrees', header: 'bg-rose-500', track: 'bg-rose-100', bar: 'bg-rose-500' },
  { title: 'Subjects & Topics', subtitle: 'Learning content published', label: 'LEARNING CONTENT', progress: 91, path: '/admin/education/subjects', header: 'bg-cyan-600', track: 'bg-cyan-100', bar: 'bg-cyan-600' },
]

const examCards = [
  { title: 'Mathematics II', program: 'Computer Science', time: '09:00 AM – 11:00 AM', room: 'Main Hall · Room 204', candidates: ['AJ', 'ML', 'PK', '+18'], border: 'border-t-rose-500', avatar: 'bg-rose-100 text-rose-700' },
  { title: 'Database Systems', program: 'Information Technology', time: '01:30 PM – 03:00 PM', room: 'Science Block · Lab 2', candidates: ['SW', 'ER', 'LN', '+24'], border: 'border-t-blue-500', avatar: 'bg-blue-100 text-blue-700' },
]

const managementLinks = [
  { title: 'Manage Enrollments', subtitle: 'Review student applications', icon: Users, tone: 'bg-blue-50 text-blue-600', path: '/admin/enrollments' },
  { title: 'Programs & Courses', subtitle: 'Degrees, streams and subjects', icon: GraduationCap, tone: 'bg-rose-50 text-rose-600', path: '/admin/education/degrees' },
  { title: 'Examination Schedules', subtitle: 'Plan upcoming assessments', icon: CalendarDays, tone: 'bg-amber-50 text-amber-600', path: '/admin/examinations' },
  { title: 'Payments & Fees', subtitle: 'Review transactions and balances', icon: Wallet, tone: 'bg-emerald-50 text-emerald-600', path: '/admin/payments' },
]

const recentNotifications = [
  { time: '10:10', text: 'New student enrollment was approved.', tone: 'bg-blue-600' },
  { time: '08:40', text: 'Mathematics II exam schedule was updated.', tone: 'bg-rose-500' },
  { time: '07:10', text: 'Spring semester program review completed.', tone: 'bg-emerald-500' },
  { time: '01:15', text: 'A new tuition payment was received.', tone: 'bg-amber-500' },
]

const enrollmentDistribution = [
  { name: 'Undergraduate', value: 45, color: '#2563EB' },
  { name: 'Postgraduate', value: 28, color: '#8B5CF6' },
  { name: 'Diploma', value: 17, color: '#06B6D4' },
  { name: 'Certificate', value: 10, color: '#10B981' },
]

const semesterActivity = [
  { month: 'Jan', activity: 38 },
  { month: 'Feb', activity: 52 },
  { month: 'Mar', activity: 44 },
  { month: 'Apr', activity: 68 },
  { month: 'May', activity: 57 },
  { month: 'Jun', activity: 82 },
  { month: 'Jul', activity: 71 },
  { month: 'Aug', activity: 92 },
]

const initialTasks = [
  { id: 'applications', label: 'Review new enrollment applications', done: false },
  { id: 'payments', label: 'Follow up on pending tuition payments', done: false },
  { id: 'rooms', label: 'Confirm examination room assignments', done: true },
]

type ActivityCategory = 'Exam' | 'Class/Event' | 'Meeting'
type CampusActivity = { time: string; title: string; category: ActivityCategory }
type Holiday = { date: Date; name: string; description: string; tone: 'red' | 'amber' }

const fixedHolidays = [
  { month: 0, day: 1, name: "New Year's Day", description: 'New year celebration', tone: 'amber' as const },
  { month: 0, day: 26, name: 'Republic Day', description: 'National holiday', tone: 'red' as const },
  { month: 7, day: 15, name: 'Independence Day', description: 'National holiday', tone: 'red' as const },
  { month: 11, day: 25, name: 'Christmas Day', description: 'Major holiday', tone: 'amber' as const },
]

const diwaliDates: Record<number, { month: number; day: number }> = {
  2025: { month: 9, day: 20 },
  2026: { month: 10, day: 8 },
  2027: { month: 9, day: 29 },
  2028: { month: 9, day: 17 },
  2029: { month: 10, day: 5 },
  2030: { month: 9, day: 26 },
}

const activitySchedules: CampusActivity[][] = [
  [
    { time: '09:00 AM', title: 'Mathematics II Examination', category: 'Exam' },
    { time: '11:30 AM', title: 'Classroom learning session', category: 'Class/Event' },
    { time: '02:00 PM', title: 'Faculty coordination meeting', category: 'Meeting' },
  ],
  [
    { time: '08:30 AM', title: 'Science practical session', category: 'Class/Event' },
    { time: '10:00 AM', title: 'Mid-term assessment', category: 'Exam' },
    { time: '03:00 PM', title: 'Department planning meeting', category: 'Meeting' },
  ],
  [
    { time: '09:30 AM', title: 'English literature class', category: 'Class/Event' },
    { time: '01:00 PM', title: 'Examination review session', category: 'Exam' },
  ],
  [
    { time: '10:00 AM', title: 'Campus community event', category: 'Class/Event' },
    { time: '02:30 PM', title: 'Academic committee meeting', category: 'Meeting' },
  ],
]

const activityStyles: Record<ActivityCategory, { dot: string; badge: string }> = {
  Exam: { dot: 'bg-blue-500', badge: 'bg-blue-50 text-blue-700' },
  'Class/Event': { dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700' },
  Meeting: { dot: 'bg-violet-500', badge: 'bg-violet-50 text-violet-700' },
}

function getMajorHolidays(year: number, month: number): Holiday[] {
  const holidays = fixedHolidays
    .filter((holiday) => holiday.month === month)
    .map((holiday) => ({
      date: new Date(year, holiday.month, holiday.day),
      name: holiday.name,
      description: holiday.description,
      tone: holiday.tone,
    }))
  const diwali = diwaliDates[year]
  if (diwali?.month === month) {
    holidays.push({
      date: new Date(year, diwali.month, diwali.day),
      name: 'Diwali',
      description: 'Festival of lights',
      tone: 'amber',
    })
  }
  return holidays.sort((first, second) => first.date.getTime() - second.date.getTime())
}

function findHoliday(date: Date): Holiday | undefined {
  return getMajorHolidays(date.getFullYear(), date.getMonth()).find((holiday) => holiday.date.getDate() === date.getDate())
}

function getActivities(date: Date): CampusActivity[] {
  if (date.getDay() === 0 || findHoliday(date)) return []
  return activitySchedules[(date.getDate() + date.getMonth()) % activitySchedules.length]
}

function formatLongDate(date: Date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

function CampusCalendar() {
  const today = new Date()
  const [visibleMonth, setVisibleMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()))
  const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1)
  const calendarStart = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1 - firstDay.getDay())
  const dates = Array.from({ length: 42 }, (_, index) => new Date(calendarStart.getFullYear(), calendarStart.getMonth(), calendarStart.getDate() + index))
  const selectedHoliday = findHoliday(selectedDate)
  const selectedActivities = getActivities(selectedDate)
  const followingMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1)
  const upcomingHolidays = [
    ...getMajorHolidays(visibleMonth.getFullYear(), visibleMonth.getMonth()),
    ...getMajorHolidays(followingMonth.getFullYear(), followingMonth.getMonth()),
  ]
    .filter((holiday) => holiday.date >= new Date(today.getFullYear(), today.getMonth(), today.getDate()))
    .sort((first, second) => first.date.getTime() - second.date.getTime())
    .slice(0, 5)

  const changeMonth = (amount: number) => {
    const nextMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + amount, 1)
    setVisibleMonth(nextMonth)
    setSelectedDate(nextMonth)
  }

  const goToToday = () => {
    const currentDay = new Date()
    const todayDate = new Date(currentDay.getFullYear(), currentDay.getMonth(), currentDay.getDate())
    setVisibleMonth(new Date(currentDay.getFullYear(), currentDay.getMonth(), 1))
    setSelectedDate(todayDate)
  }

  const selectDate = (date: Date) => {
    setSelectedDate(date)
    if (date.getMonth() !== visibleMonth.getMonth() || date.getFullYear() !== visibleMonth.getFullYear()) {
      setVisibleMonth(new Date(date.getFullYear(), date.getMonth(), 1))
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">Campus Calendar &amp; Major Holidays</h2>
          <p className="mt-1 text-xs text-slate-500">Plan campus activities and keep important dates in view.</p>
        </div>
        <div className="flex flex-wrap gap-3 text-[10px] font-medium text-slate-500">
          {(Object.keys(activityStyles) as ActivityCategory[]).map((category) => (
            <span key={category} className="inline-flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${activityStyles[category].dot}`} />{category}</span>
          ))}
          <span className="inline-flex items-center gap-1.5"><span className="grid h-3.5 w-3.5 place-items-center rounded bg-rose-100 text-[8px] font-bold text-rose-700">H</span>Major holiday</span>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.85fr)]">
        <div className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button type="button" aria-label="Previous month" onClick={() => changeMonth(-1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"><ChevronLeft size={17} /></button>
              <button type="button" aria-label="Next month" onClick={() => changeMonth(1)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-blue-600"><ChevronRight size={17} /></button>
              <h3 className="ml-2 text-sm font-bold text-slate-800">{visibleMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
            </div>
            <button type="button" onClick={goToToday} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700">Today</button>
          </div>
          <div className="mb-1 grid grid-cols-7">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <span key={day} className="py-1 text-center text-[10px] font-bold uppercase tracking-wide text-slate-400">{day}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {dates.map((date) => {
              const isSelected = date.toDateString() === selectedDate.toDateString()
              const isToday = date.toDateString() === today.toDateString()
              const isInMonth = date.getMonth() === visibleMonth.getMonth()
              const holiday = findHoliday(date)
              const activities = getActivities(date)
              const holidayTone = holiday?.tone === 'red'
                ? 'border-rose-100 bg-rose-50'
                : 'border-amber-100 bg-amber-50'
              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  aria-label={`${formatLongDate(date)}${holiday ? `, ${holiday.name}` : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => selectDate(date)}
                  className={`relative flex min-h-[44px] flex-col items-center justify-between rounded-lg border p-1 transition sm:min-h-[48px] ${isSelected ? 'border-blue-600 bg-blue-600 text-white shadow-sm' : holiday ? holidayTone : 'border-transparent bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-blue-50'}`}
                >
                  <span className={`text-xs font-semibold ${!isInMonth ? 'text-slate-400' : isSelected ? 'text-white' : 'text-slate-700'} ${!isSelected && isToday ? 'grid h-5 w-5 place-items-center rounded-full bg-blue-100 text-blue-700' : ''}`}>{date.getDate()}</span>
                  {holiday && <span className={`absolute right-1 top-1 grid h-3.5 w-3.5 place-items-center rounded text-[8px] font-bold ${holiday.tone === 'red' ? 'bg-rose-200 text-rose-800' : 'bg-amber-200 text-amber-800'}`}>H</span>}
                  <span className="flex h-2 items-center gap-1">
                    {activities.slice(0, 3).map((activity, index) => <span key={`${activity.category}-${index}`} title={`${activity.category}: ${activity.title}`} className={`h-1.5 w-1.5 rounded-full ${activityStyles[activity.category].dot}`} />)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <aside className="border-t border-slate-100 pt-5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Selected day</p>
            <h3 className="mt-1 text-sm font-bold text-slate-800">{formatLongDate(selectedDate)}</h3>
          </div>
          {selectedHoliday && (
            <div className={`mb-4 rounded-xl border p-3 ${selectedHoliday.tone === 'red' ? 'border-rose-200 bg-rose-50' : 'border-amber-200 bg-amber-50'}`}>
              <p className={`text-xs font-bold ${selectedHoliday.tone === 'red' ? 'text-rose-800' : 'text-amber-800'}`}>{selectedHoliday.name}</p>
              <p className={`mt-1 text-[10px] ${selectedHoliday.tone === 'red' ? 'text-rose-700' : 'text-amber-700'}`}>{selectedHoliday.description} · Campus holiday</p>
            </div>
          )}
          <div>
            <h4 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Day activities</h4>
            {selectedActivities.length ? (
              <div className="space-y-2.5">
                {selectedActivities.map((activity) => (
                  <article key={`${activity.time}-${activity.title}`} className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3">
                    <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${activityStyles[activity.category].dot}`} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-slate-500">{activity.time}</p>
                      <p className="mt-0.5 text-xs font-semibold text-slate-800">{activity.title}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold ${activityStyles[activity.category].badge}`}>{activity.category}</span>
                  </article>
                ))}
              </div>
            ) : <p className="rounded-xl bg-slate-50 px-3 py-4 text-xs text-slate-500">{selectedHoliday ? 'No campus activities are scheduled for this holiday.' : 'No activities are scheduled for this day.'}</p>}
          </div>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <h4 className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Upcoming Major Holidays</h4>
            {upcomingHolidays.length ? (
              <ul className="space-y-2">
                {upcomingHolidays.map((holiday) => (
                  <li key={`${holiday.name}-${holiday.date.toISOString()}`} className="flex items-center justify-between gap-3">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${holiday.tone === 'red' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                    <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-700">{holiday.name}</span>
                    <time className="shrink-0 text-[10px] text-slate-400">{holiday.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
                  </li>
                ))}
              </ul>
            ) : <p className="text-xs text-slate-400">No major holidays in these months.</p>}
          </div>
        </aside>
      </div>
    </section>
  )
}

function ClickableCard({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode
  className?: string
  onClick: () => void
}) {
  return (
    <article
      role="link"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick()
        }
      }}
      className={`cursor-pointer rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-500 ${className}`}
    >
      {children}
    </article>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState(initialTasks)
  const hour = new Date().getHours()
  const greeting = hour >= 5 && hour < 12 ? 'Good Morning' : hour < 17 && hour >= 12 ? 'Good Afternoon' : 'Good Evening'

  return (
    <div className="space-y-5">
      <div className="mb-1 flex items-center gap-1.5 text-[11px] text-slate-400"><span>Admin Portal</span><ChevronRight size={13} /><span className="font-medium text-slate-600">Dashboard</span></div>
      <section
        role="link"
        tabIndex={0}
        onClick={() => navigate('/admin/education')}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            navigate('/admin/education')
          }
        }}
        className="relative isolate cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-6 py-6 text-white shadow-sm focus-visible:outline-2 focus-visible:outline-blue-500 sm:px-8 sm:py-7"
      >
        <div className="pointer-events-none absolute -right-10 -top-20 -z-10 h-64 w-64 rounded-full border-[38px] border-white/10" />
        <div className="pointer-events-none absolute right-40 top-12 -z-10 h-28 w-28 rounded-full bg-cyan-300/20 blur-2xl" />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.16em] text-blue-100"><Layers3 size={14} /> ACHIEVOS ADMIN PORTAL</p>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Welcome, Admin!</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-blue-50">Education is the passport to the future. So learn more &amp; manage more across Achievos.</p>
          </div>
          <div className="relative hidden h-36 w-56 shrink-0 items-center justify-center md:flex">
            <div className="absolute h-32 w-32 rounded-full border border-white/20" />
            <div className="absolute h-24 w-24 rounded-full border border-white/20" />
            <div className="relative grid h-20 w-20 place-items-center rounded-3xl border border-white/30 bg-white/15 shadow-xl backdrop-blur"><GraduationCap size={43} strokeWidth={1.5} /></div>
            <span className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white text-blue-600 shadow-lg"><BookOpen size={20} /></span>
            <span className="absolute bottom-1 left-5 grid h-10 w-10 place-items-center rounded-xl bg-indigo-400 text-white shadow-lg"><BarChart3 size={19} /></span>
          </div>
        </div>
      </section>

      <section className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-[0.8fr_1.7fr]">
        <div className="flex flex-col justify-center border-b border-slate-100 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-600"><Clock3 size={20} /></span>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">{greeting}, Admin</h2>
          <p className="mt-1 text-sm text-slate-500">Here’s your schedule and priorities for today.</p>
        </div>
        <div className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800"><ListTodo size={17} className="text-blue-600" /> Today’s Exams &amp; To-Do List</h3>
            <button type="button" onClick={() => navigate('/admin/examinations')} className="text-xs font-semibold text-blue-600 hover:text-blue-700">View exam schedule <span aria-hidden="true">→</span></button>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Exam schedule</p>
              {examCards.map((exam) => (
                <div key={exam.title} className="flex items-center gap-3">
                  <span className="w-[66px] shrink-0 text-[11px] font-bold text-slate-500">{exam.time.split(' – ')[0]}</span>
                  <span className="h-8 w-1 shrink-0 rounded-full bg-blue-500" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-slate-700">{exam.title}</p>
                    <span className="mt-1 inline-flex max-w-full truncate rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-700">{exam.program}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Quick to-do</p>
              {initialTasks.map((task) => (
                <label key={task.id} className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={tasks.find((item) => item.id === task.id)?.done ?? false}
                    onChange={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-blue-600"
                  />
                  <span className={tasks.find((item) => item.id === task.id)?.done ? 'text-slate-400 line-through' : ''}>{task.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CampusCalendar />

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div><h2 className="text-base font-bold text-slate-900">Current Running Modules</h2><p className="mt-1 text-xs text-slate-500">Track setup and completion across your institution.</p></div>
          <button type="button" onClick={() => navigate('/admin/education')} className="hidden items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 sm:inline-flex">All modules <ArrowRight size={14} /></button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {runningModules.map((module) => (
            <button key={module.title} type="button" onClick={() => navigate(module.path)} className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className={`flex w-full rounded-md px-3 py-1.5 text-[9px] font-bold tracking-wider text-white ${module.header}`}>{module.label}</span>
              <span className="mt-4 flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-800 group-hover:text-blue-700">{module.title}</span>
                <ChevronRight size={15} className="shrink-0 text-slate-300 group-hover:text-blue-600" />
              </span>
              <span className="mt-1 block text-[11px] text-slate-500">{module.subtitle}</span>
              <span className="mt-5 flex items-center justify-between text-[10px] font-semibold text-slate-500"><span>Completion</span><span>{module.progress}%</span></span>
              <span className={`mt-2 block h-1.5 overflow-hidden rounded-full ${module.track}`}><span className={`block h-full rounded-full ${module.bar}`} style={{ width: `${module.progress}%` }} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div><h3 className="text-sm font-bold text-slate-800">Upcoming Examinations</h3><p className="mt-1 text-xs text-slate-400">Keep track of today’s sessions</p></div>
            <button type="button" onClick={() => navigate('/admin/examinations')} aria-label="View all examinations" className="text-slate-400 hover:text-blue-600"><ArrowRight size={17} /></button>
          </div>
          <div className="space-y-3">
            {examCards.map((exam) => (
              <article key={exam.title} className={`rounded-xl border border-slate-100 border-t-4 ${exam.border} p-3.5`}>
                <div className="flex items-start gap-2">
                  <button type="button" onClick={() => navigate('/admin/examinations')} className="min-w-0 flex-1 text-left">
                    <span className="block truncate text-xs font-bold text-slate-800">{exam.title}</span>
                    <span className="mt-1 block truncate text-[10px] text-slate-500">{exam.program}</span>
                    <span className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-slate-600"><Clock3 size={12} />{exam.time}</span>
                  </button>
                  <button type="button" onClick={() => navigate('/admin/examinations')} aria-label={`Open ${exam.title}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-900 text-white transition hover:bg-blue-700"><Plus size={16} /></button>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                  <div className="flex -space-x-2">
                    {exam.candidates.map((candidate) => <span key={candidate} className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[8px] font-bold ${candidate.startsWith('+') ? 'bg-slate-100 text-slate-500' : exam.avatar}`}>{candidate}</span>)}
                  </div>
                  <span className="text-[9px] text-slate-400">{exam.room}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4"><h3 className="text-sm font-bold text-slate-800">Quick Management</h3><p className="mt-1 text-xs text-slate-400">Get to your most used tools</p></div>
          <div className="space-y-1">
            {managementLinks.map((item) => {
              const Icon = item.icon
              return (
                <button key={item.title} type="button" onClick={() => navigate(item.path)} className="group flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition hover:bg-slate-50">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${item.tone}`}><Icon size={17} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-slate-700 group-hover:text-blue-700">{item.title}</span><span className="mt-0.5 block truncate text-[10px] text-slate-400">{item.subtitle}</span></span>
                  <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-600" />
                </button>
              )
            })}
          </div>
          <button type="button" onClick={() => navigate('/admin/education')} className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-blue-50 text-xs font-semibold text-blue-700 transition hover:bg-blue-100">View All Modules <ArrowRight size={14} /></button>
        </div>

        <ClickableCard onClick={() => navigate('/admin/notifications')} className="min-h-[330px]">
          <div className="mb-4 flex items-start justify-between">
            <div><h3 className="text-sm font-bold text-slate-800">Recent Notifications</h3><p className="mt-1 text-xs text-slate-400">Latest updates across Achievos</p></div>
            <Bell size={17} className="text-blue-600" />
          </div>
          <div className="space-y-0">
            {recentNotifications.map((notification, index) => (
              <div key={notification.time} className="relative flex gap-3 pb-5 last:pb-0">
                {index < recentNotifications.length - 1 && <span className="absolute left-[4px] top-3 h-[calc(100%-5px)] w-px bg-slate-100" />}
                <span className={`relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${notification.tone}`} />
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <time className="w-10 shrink-0 text-[10px] font-bold text-slate-700">{notification.time}</time>
                  <p className="text-[11px] leading-4 text-slate-500">{notification.text}</p>
                </div>
              </div>
            ))}
          </div>
        </ClickableCard>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ClickableCard onClick={() => navigate('/admin/examinations')} className="min-h-[300px]">
          <div className="mb-3"><h3 className="text-sm font-bold text-slate-800">Working Hours / Pass Rate</h3><p className="mt-1 text-xs text-slate-400">Weekly completion overview</p></div>
          <div className="relative mx-auto h-[190px] max-w-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart data={[{ name: 'Pass rate', value: 77, fill: '#2563EB' }]} startAngle={90} endAngle={-270} innerRadius="76%" outerRadius="100%">
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" cornerRadius={20} background={{ fill: '#E2E8F0' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><strong className="text-3xl font-bold text-slate-800">77%</strong><span className="mt-1 text-[10px] text-slate-400">PASS RATE</span></div>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500"><CheckCircle2 size={13} className="text-emerald-500" /> On track this semester</div>
        </ClickableCard>

        <ClickableCard onClick={() => navigate('/admin/enrollments')} className="min-h-[300px]">
          <div className="mb-2"><h3 className="text-sm font-bold text-slate-800">Total Enrollments</h3><p className="mt-1 text-xs text-slate-400">Student distribution by program</p></div>
          <div className="relative mx-auto h-[185px] max-w-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={enrollmentDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={78} paddingAngle={4} stroke="none">
                  {enrollmentDistribution.map((item) => <Cell key={item.name} fill={item.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><strong className="text-2xl font-bold text-slate-800">2,480</strong><span className="mt-0.5 text-[9px] text-slate-400">STUDENTS</span></div>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {enrollmentDistribution.map((item) => <span key={item.name} className="flex items-center gap-1.5 text-[9px] text-slate-500"><i className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />{item.name}<b className="ml-auto text-slate-700">{item.value}%</b></span>)}
          </div>
        </ClickableCard>

        <ClickableCard onClick={() => navigate('/admin/education/academic-years')} className="min-h-[300px]">
          <div className="mb-3 flex items-start justify-between">
            <div><h3 className="text-sm font-bold text-slate-800">Semester Activity</h3><p className="mt-1 text-xs text-slate-400">Monthly engagement overview</p></div>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[9px] font-semibold text-blue-700">This year</span>
          </div>
          <div className="h-[225px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={semesterActivity} margin={{ top: 8, right: 4, bottom: 0, left: -22 }}>
                <CartesianGrid stroke="#eef2f7" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 9 }} />
                <Tooltip cursor={{ fill: '#eff6ff' }} contentStyle={{ borderRadius: 10, border: '1px solid #e2e8f0', fontSize: 11 }} />
                <Bar dataKey="activity" name="Activity" fill="#3B82F6" radius={[7, 7, 2, 2]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ClickableCard>
      </section>
    </div>
  )
}
