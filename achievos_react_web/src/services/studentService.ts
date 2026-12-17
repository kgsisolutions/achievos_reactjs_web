import { useSyncExternalStore } from 'react'

/* ------------------------------------------------------------------
   Super Admin sample data.
   Generated once, kept in localStorage so records you create survive
   a refresh. Replace these functions with API calls in src/services.
------------------------------------------------------------------- */

export type Programme = 'Intermediate' | 'Degree' | 'NSDC'
export type OrgType = 'Junior College' | 'Degree College' | 'Degree & PG College' | 'NSDC Skill Centre'
export type StaffRole = 'NSDC Staff' | 'Degree Staff' | 'Inter Staff'
export type Standard = '10th' | 'Intermediate' | 'PGMTK' | 'NSDC Degree'
export type PaymentStatus = 'Paid' | 'Pay at college' | 'Pending' | 'Failed'
export type RecordStatus = 'Active' | 'Inactive'

export type Organisation = {
  id: string
  name: string
  code: string
  type: OrgType
  programmes: Programme[]
  address: string
  city: string
  state: string
  pincode: string
  contactName: string
  contactPhone: string
  contactEmail: string
  promoCode: string
  status: RecordStatus
  createdOn: string
}

export type Staff = {
  id: string
  orgId: string
  name: string
  email: string
  phone: string
  role: StaffRole
  department: string
  joinedOn: string
  status: RecordStatus
}

export type Student = {
  id: string
  orgId: string
  name: string
  fatherName: string
  dob: string
  gender: string
  mobile: string
  whatsapp: string
  email: string
  standard: Standard
  year: string
  course: string
  city: string
  state: string
  registeredOn: string
  paymentStatus: PaymentStatus
  amount: number
}

export type Admin = {
  id: string
  name: string
  email: string
  mobile: string
  orgId: string
  status: 'Active' | 'Invited' | 'Inactive'
  createdOn: string
  lastActive: string | null
}

export type Scholarship = {
  id: string
  name: string
  standard: Standard
  amount: number
  slots: number
  applications: number
  awarded: number
  deadline: string
  status: 'Open' | 'Closed' | 'Upcoming'
}

export type SuperAdminState = {
  organisations: Organisation[]
  staff: Staff[]
  students: Student[]
  admins: Admin[]
  scholarships: Scholarship[]
}

/* ---------- Reference data (mirrors the registration form) ---------- */

export const STANDARD_FEES: Record<Standard, number> = {
  '10th': 1099,
  Intermediate: 2999,
  PGMTK: 3499,
  'NSDC Degree': 4999,
}

export const STANDARD_LABELS: Record<Standard, string> = {
  '10th': '10th',
  Intermediate: 'Intermediate',
  PGMTK: 'PGMTK (Degree)',
  'NSDC Degree': 'NSDC Degree',
}

export const STANDARD_YEARS: Record<Standard, string[]> = {
  '10th': [],
  Intermediate: ['1st Year', '2nd Year'],
  PGMTK: ['1st Year', '2nd Year', '3rd Year'],
  'NSDC Degree': ['1st Year', '2nd Year', '3rd Year'],
}

export const STANDARD_COURSES: Record<Standard, string[]> = {
  '10th': [],
  Intermediate: ['MPC', 'BiPC'],
  PGMTK: ['B.Sc', 'B.Com', 'BBA', 'BCA', 'BA', 'BBM'],
  'NSDC Degree': ['B.Sc', 'B.Com', 'BBA', 'BCA', 'BA', 'BBM'],
}

/** Which standards an organisation can enrol, based on what it offers. */
export function standardsFor(programmes: Programme[]): Standard[] {
  const list: Standard[] = []
  if (programmes.includes('Intermediate')) list.push('10th', 'Intermediate')
  if (programmes.includes('Degree')) list.push('PGMTK')
  if (programmes.includes('NSDC')) list.push('NSDC Degree')
  return list
}

export const STAFF_ROLES: StaffRole[] = ['NSDC Staff', 'Degree Staff', 'Inter Staff']
export const ORG_TYPES: OrgType[] = ['Junior College', 'Degree College', 'Degree & PG College', 'NSDC Skill Centre']
export const PROGRAMMES: Programme[] = ['Intermediate', 'Degree', 'NSDC']

/* ---------- Seed generation ---------- */

function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const FIRST = ['Aarav', 'Ananya', 'Arjun', 'Bhavya', 'Charan', 'Deepika', 'Divya', 'Harsha', 'Ishita', 'Karthik', 'Keerthi', 'Lakshmi', 'Manoj', 'Meghana', 'Nikhil', 'Pavan', 'Pooja', 'Pranav', 'Priya', 'Rahul', 'Ravi', 'Sai', 'Sandeep', 'Sneha', 'Srinivas', 'Swathi', 'Teja', 'Varun', 'Vamsi', 'Yamini']
const LAST = ['Reddy', 'Rao', 'Kumar', 'Sharma', 'Naidu', 'Varma', 'Goud', 'Chowdary', 'Prasad', 'Murthy', 'Patel', 'Iyer']
const FATHER = ['Ramesh', 'Suresh', 'Venkatesh', 'Srinivas', 'Krishna', 'Prakash', 'Mahesh', 'Nagaraju', 'Satyanarayana', 'Rajesh']

const ORG_SEED: Array<Pick<Organisation, 'name' | 'code' | 'type' | 'programmes' | 'city' | 'state' | 'promoCode'>> = [
  { name: 'Sunrise Degree College', code: 'SDC101', type: 'Degree College', programmes: ['Degree', 'NSDC'], city: 'Hyderabad', state: 'Telangana', promoCode: 'SUNRISE20' },
  { name: 'Green Valley Junior College', code: 'GVJ204', type: 'Junior College', programmes: ['Intermediate'], city: 'Warangal', state: 'Telangana', promoCode: 'GVALLEY15' },
  { name: 'Lakeview Degree & PG College', code: 'LDP312', type: 'Degree & PG College', programmes: ['Intermediate', 'Degree', 'NSDC'], city: 'Vijayawada', state: 'Andhra Pradesh', promoCode: 'LAKE25' },
  { name: 'Horizon Degree College', code: 'HDC118', type: 'Degree College', programmes: ['Degree'], city: 'Visakhapatnam', state: 'Andhra Pradesh', promoCode: '' },
  { name: 'Pinnacle Skill Academy', code: 'PSA450', type: 'NSDC Skill Centre', programmes: ['NSDC'], city: 'Guntur', state: 'Andhra Pradesh', promoCode: 'PINNACLE10' },
  { name: 'Riverside Junior College', code: 'RJC227', type: 'Junior College', programmes: ['Intermediate'], city: 'Karimnagar', state: 'Telangana', promoCode: '' },
  { name: 'Silver Oak Degree College', code: 'SOD336', type: 'Degree College', programmes: ['Intermediate', 'Degree'], city: 'Tirupati', state: 'Andhra Pradesh', promoCode: 'SILVER20' },
  { name: 'Bright Future Skill Centre', code: 'BFS519', type: 'NSDC Skill Centre', programmes: ['NSDC', 'Degree'], city: 'Nellore', state: 'Andhra Pradesh', promoCode: '' },
]

const DEPARTMENTS: Record<StaffRole, string[]> = {
  'NSDC Staff': ['Skill Trainer – IT', 'Skill Trainer – Retail', 'Placement Officer', 'Assessment Coordinator', 'Centre Coordinator'],
  'Degree Staff': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'Commerce', 'English', 'Economics'],
  'Inter Staff': ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology', 'English'],
}

const ROLE_FOR: Record<Programme, StaffRole> = { Intermediate: 'Inter Staff', Degree: 'Degree Staff', NSDC: 'NSDC Staff' }

const iso = (d: Date) => d.toISOString().slice(0, 10)
const daysAgo = (n: number) => {
  const d = new Date()
  d.setHours(9, 0, 0, 0)
  d.setDate(d.getDate() - n)
  return iso(d)
}
const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, '')

function seed(): SuperAdminState {
  const r = rng(20261217)
  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(r() * arr.length)]
  const int = (min: number, max: number) => Math.floor(r() * (max - min + 1)) + min
  const phone = () => `${pick(['9', '8', '7', '6'])}${String(int(100000000, 999999999))}`

  const organisations: Organisation[] = ORG_SEED.map((o, i) => {
    const contact = `${pick(FIRST)} ${pick(LAST)}`
    return {
      ...o,
      id: `org-${i + 1}`,
      address: `${int(1, 48)}-${int(1, 120)}, Main Road`,
      pincode: String(int(500001, 530099)),
      contactName: contact,
      contactPhone: phone(),
      contactEmail: `principal@${slug(o.name).slice(0, 14)}.edu.in`,
      status: i === 5 ? 'Inactive' : 'Active',
      createdOn: daysAgo(int(90, 400)),
    }
  })

  const staff: Staff[] = []
  const students: Student[] = []
  let sid = 1
  let tid = 1

  organisations.forEach((org) => {
    // Staff: a team for each programme the organisation offers.
    org.programmes.forEach((prog) => {
      const role = ROLE_FOR[prog]
      for (let k = 0; k < int(3, 7); k++) {
        const name = `${pick(FIRST)} ${pick(LAST)}`
        staff.push({
          id: `stf-${tid++}`,
          orgId: org.id,
          name,
          email: `${slug(name)}${int(1, 99)}@${slug(org.name).slice(0, 10)}.edu.in`,
          phone: phone(),
          role,
          department: pick(DEPARTMENTS[role]),
          joinedOn: daysAgo(int(30, 1200)),
          status: r() < 0.9 ? 'Active' : 'Inactive',
        })
      }
    })

    // Students: registrations spread over the last 45 days.
    const standards = standardsFor(org.programmes)
    const size = org.status === 'Inactive' ? int(8, 14) : int(26, 64)
    for (let k = 0; k < size; k++) {
      const standard = pick(standards)
      const first = pick(FIRST)
      const last = pick(LAST)
      const roll = r()
      const paymentStatus: PaymentStatus = roll < 0.68 ? 'Paid' : roll < 0.86 ? 'Pay at college' : roll < 0.95 ? 'Pending' : 'Failed'
      const years = STANDARD_YEARS[standard]
      const courses = STANDARD_COURSES[standard]
      const discount = org.promoCode && r() < 0.35 ? 0.85 : 1
      students.push({
        id: `stu-${sid++}`,
        orgId: org.id,
        name: `${first} ${last}`,
        fatherName: `${pick(FATHER)} ${last}`,
        dob: `${int(2002, 2011)}-${String(int(1, 12)).padStart(2, '0')}-${String(int(1, 28)).padStart(2, '0')}`,
        gender: pick(['Male', 'Female']),
        mobile: phone(),
        whatsapp: phone(),
        email: `${slug(first)}.${slug(last)}${int(1, 999)}@gmail.com`,
        standard,
        year: years.length ? pick(years) : '',
        course: courses.length ? pick(courses) : '',
        city: org.city,
        state: org.state,
        registeredOn: daysAgo(Math.floor(r() ** 1.15 * 45)),
        paymentStatus,
        amount: Math.round(STANDARD_FEES[standard] * discount),
      })
    }
  })

  const admins: Admin[] = organisations.slice(0, 7).map((org, i) => {
    const name = `${pick(FIRST)} ${pick(LAST)}`
    return {
      id: `adm-${i + 1}`,
      name,
      email: `${slug(name)}@achievos.in`,
      mobile: phone(),
      orgId: org.id,
      status: i === 4 ? 'Invited' : i === 6 ? 'Inactive' : 'Active',
      createdOn: daysAgo(int(20, 300)),
      lastActive: i === 4 ? null : daysAgo(int(0, 6)),
    }
  })

  const scholarships: Scholarship[] = [
    { id: 'sch-1', name: '10th Merit Scholarship', standard: '10th', amount: 10000, slots: 120, applications: 486, awarded: 84, deadline: daysAgo(-12), status: 'Open' },
    { id: 'sch-2', name: 'EAMCET Excellence Award', standard: 'Intermediate', amount: 25000, slots: 60, applications: 732, awarded: 60, deadline: daysAgo(18), status: 'Closed' },
    { id: 'sch-3', name: 'PG Entrance Achiever Grant', standard: 'PGMTK', amount: 30000, slots: 40, applications: 214, awarded: 22, deadline: daysAgo(-25), status: 'Open' },
    { id: 'sch-4', name: 'NSDC Skill Champion', standard: 'NSDC Degree', amount: 15000, slots: 50, applications: 0, awarded: 0, deadline: daysAgo(-60), status: 'Upcoming' },
  ]

  return { organisations, staff, students, admins, scholarships }
}

/* ---------- Store ---------- */

const STORAGE_KEY = 'achievos-super-admin-v1'
const listeners = new Set<() => void>()

function load(): SuperAdminState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as SuperAdminState
  } catch {
    // fall through to a fresh seed
  }
  return seed()
}

let state: SuperAdminState = load()

function commit(next: SuperAdminState) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable — keep in memory only
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useSuperAdminData(): SuperAdminState {
  return useSyncExternalStore(subscribe, () => state)
}

const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`

export function addOrganisation(input: Omit<Organisation, 'id' | 'createdOn'>): Organisation {
  const org: Organisation = { ...input, id: newId('org'), createdOn: iso(new Date()) }
  commit({ ...state, organisations: [org, ...state.organisations] })
  return org
}

export function addAdmin(input: Omit<Admin, 'id' | 'createdOn' | 'lastActive' | 'status'>): Admin {
  const admin: Admin = { ...input, id: newId('adm'), status: 'Invited', createdOn: iso(new Date()), lastActive: null }
  commit({ ...state, admins: [admin, ...state.admins] })
  return admin
}

export function addStudent(input: Omit<Student, 'id' | 'registeredOn'>): Student {
  const student: Student = { ...input, id: newId('stu'), registeredOn: iso(new Date()) }
  commit({ ...state, students: [student, ...state.students] })
  return student
}

/** Clears created records and regenerates the sample data. */
export function resetSampleData() {
  localStorage.removeItem(STORAGE_KEY)
  commit(seed())
}

/* ---------- Education sample data ----------
   Learning progress is worked out from each student's id, so every
   student (seeded or added later) gets stable sample numbers without
   changing what is stored. Replace with the results API later.
------------------------------------------------------------------- */

/** PG courses a degree student can aim for, by degree course (same list as the registration form). */
export const HIGHER_STUDIES: Record<string, string[]> = {
  'B.Sc': ['M.Sc - Mathematics', 'M.Sc - Physics', 'M.Sc - Chemistry', 'M.Sc - Computer Science', 'MCA', 'MBA'],
  'B.Com': ['M.Com - Accounting & Finance', 'M.Com - Taxation', 'MBA - Finance', 'MBA - Marketing', 'MBA - HR', 'MCA'],
  BA: ['M.A - History', 'M.A - Economics', 'M.A - English', 'MBA', 'MCA'],
  BBA: ['MBA - Finance', 'MBA - Marketing', 'MBA - HR', 'MBA - Business Analytics', 'M.Com'],
  BCA: ['MCA - General', 'MCA - AI', 'MCA - Data Science', 'M.Sc - Computer Science', 'MBA'],
  BBM: ['MBA', 'PGDM', 'M.Com'],
}

/** Mock tests in each kit. */
export const KIT_TESTS: Record<Standard, number> = { '10th': 10, Intermediate: 20, PGMTK: 15, 'NSDC Degree': 12 }

/** Score a learner needs in the 10th test to qualify for the scholarship. */
export const SCHOLARSHIP_CUTOFF = 75

export function subjectsFor(standard: Standard, course = ''): string[] {
  if (standard === '10th') return ['Mathematics', 'Science', 'Social Studies', 'English']
  if (standard === 'Intermediate') return course === 'BiPC' ? ['Botany', 'Zoology', 'Physics', 'Chemistry'] : ['Mathematics', 'Physics', 'Chemistry']
  if (standard === 'PGMTK') return ['Quantitative Aptitude', 'Analytical Reasoning', 'English', 'Subject Knowledge']
  return ['Quantitative Aptitude', 'Reasoning', 'Communication', 'Domain Skills']
}

// Typical average per subject, so some subjects come out weaker than others.
const SUBJECT_BASE: Record<string, number> = {
  Mathematics: 57, Science: 66, 'Social Studies': 70, English: 72,
  Physics: 60, Chemistry: 68, Botany: 73, Zoology: 71,
  'Quantitative Aptitude': 58, 'Analytical Reasoning': 50, Reasoning: 52,
  'Subject Knowledge': 66, Communication: 69, 'Domain Skills': 63,
}

export type LearnerProgress = {
  testsTaken: number
  kitTests: number
  /** Share of the kit finished, 0–100. */
  kitProgress: number
  /** Average across all tests taken, 0–100; null before the first test. */
  averageScore: number | null
  latestScore: number | null
  subjectScores: Record<string, number>
  /** Degree students only: the PG course they are preparing for. */
  pgCourse: string | null
}

function hashId(id: string) {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619)
  return h >>> 0
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function learnerProgress(student: Student): LearnerProgress {
  const r = rng(hashId(student.id))
  const kitTests = KIT_TESTS[student.standard]
  const paid = student.paymentStatus === 'Paid' || student.paymentStatus === 'Pay at college'
  const days = Math.max(0, Math.round((Date.now() - new Date(`${student.registeredOn}T00:00:00`).getTime()) / 86400000))
  const testsTaken = paid ? clamp(Math.floor(days * (0.2 + r() * 0.35) + r() * 2), 0, kitTests) : 0
  const ability = (r() - 0.5) * 34
  const subjects = subjectsFor(student.standard, student.course)
  const subjectScores: Record<string, number> = {}
  subjects.forEach((sub) => {
    subjectScores[sub] = Math.round(clamp((SUBJECT_BASE[sub] ?? 62) + ability + (r() - 0.5) * 22, 12, 99))
  })
  const mean = subjects.reduce((sum, sub) => sum + subjectScores[sub], 0) / subjects.length
  const options = HIGHER_STUDIES[student.course] ?? []
  const pgCourse = student.standard === 'PGMTK' && options.length ? options[Math.floor(r() * options.length)] : null
  return {
    testsTaken,
    kitTests,
    kitProgress: Math.round((testsTaken / kitTests) * 100),
    averageScore: testsTaken ? Math.round(mean) : null,
    latestScore: testsTaken ? Math.round(clamp(mean + (r() - 0.4) * 14, 10, 100)) : null,
    subjectScores: testsTaken ? subjectScores : {},
    pgCourse,
  }
}

export type ScheduledExam = {
  id: string
  name: string
  standard: Standard
  date: string
  mode: 'Online' | 'At college'
  durationMins: number
}

const inDays = (n: number) => daysAgo(-n)

export const UPCOMING_EXAMS: ScheduledExam[] = [
  { id: 'exm-1', name: 'EAMCET full mock 4', standard: 'Intermediate', date: inDays(3), mode: 'Online', durationMins: 180 },
  { id: 'exm-2', name: 'NSDC skills assessment', standard: 'NSDC Degree', date: inDays(6), mode: 'At college', durationMins: 90 },
  { id: 'exm-3', name: '10th scholarship test', standard: '10th', date: inDays(12), mode: 'At college', durationMins: 120 },
  { id: 'exm-4', name: 'PG entrance mock 3', standard: 'PGMTK', date: inDays(19), mode: 'Online', durationMins: 150 },
  { id: 'exm-5', name: 'EAMCET grand test', standard: 'Intermediate', date: inDays(27), mode: 'Online', durationMins: 180 },
]

/* ---------- Formatting helpers ---------- */

export const formatINR = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

export function formatINRShort(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`
  return formatINR(n)
}

export function formatDate(isoDate: string | null) {
  if (!isoDate) return '—'
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function relativeDay(isoDate: string | null) {
  if (!isoDate) return 'Never'
  const today = new Date(iso(new Date()))
  const diff = Math.round((today.getTime() - new Date(isoDate).getTime()) / 86400000)
  if (diff <= 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff} days ago`
  return formatDate(isoDate)
}
