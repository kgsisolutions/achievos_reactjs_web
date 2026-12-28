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

export function updateOrganisation(id: string, changes: Partial<Omit<Organisation, 'id' | 'createdOn'>>): Organisation | null {
  const organisation = state.organisations.find((item) => item.id === id)
  if (!organisation) return null
  const updated = { ...organisation, ...changes }
  commit({ ...state, organisations: state.organisations.map((item) => item.id === id ? updated : item) })
  return updated
}

export function deleteOrganisation(id: string) {
  commit({ ...state, organisations: state.organisations.filter((item) => item.id !== id) })
}

export function updateAdmin(id: string, changes: Partial<Omit<Admin, 'id' | 'createdOn'>>): Admin | null {
  const admin = state.admins.find((item) => item.id === id)
  if (!admin) return null
  const updated = { ...admin, ...changes }
  commit({ ...state, admins: state.admins.map((item) => item.id === id ? updated : item) })
  return updated
}

export function deleteAdmin(id: string) {
  commit({ ...state, admins: state.admins.filter((item) => item.id !== id) })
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

/* ---------- Examination module sample data ----------
   Shaped like the "Unified Examination Module" design: exam_programs,
   subjects/topics, questions, exam_sessions, exam_attempts and the
   subject/topic results. Attempts are worked out from each student's id,
   so every student (seeded or added later) gets stable sample results
   without changing what is stored. Replace with the exam API later.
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

export type ExamLevel = 'INTERMEDIATE' | 'DEGREE'
export type ExamProgramCode = 'DAILY_LIVE' | 'WEEKLY_GRAND' | 'FINAL_SCHOLARSHIP'

export type ExamProgram = {
  code: ExamProgramCode
  name: string
  schedule: string
  durationMinutes: number
  totalQuestions: number
  syllabus: string
}

/** exam_programs: the three confirmed exam patterns, shared by Intermediate and Degree. */
export const EXAM_PROGRAMS: ExamProgram[] = [
  { code: 'DAILY_LIVE', name: 'Daily Live', schedule: 'Mon–Sat', durationMinutes: 60, totalQuestions: 60, syllabus: 'Student picks subject and topics' },
  { code: 'WEEKLY_GRAND', name: 'Weekly Grand', schedule: 'Sunday', durationMinutes: 60, totalQuestions: 60, syllabus: "Admin sets the week's topics" },
  { code: 'FINAL_SCHOLARSHIP', name: 'Final Scholarship', schedule: 'Every 30 days', durationMinutes: 180, totalQuestions: 160, syllabus: 'Admin sets the syllabus' },
]

export const EXAM_LEVEL_LABELS: Record<ExamLevel, string> = { INTERMEDIATE: 'Intermediate', DEGREE: 'Degree' }

/** Which exam level a registration belongs to. 10th students are not part of the exam module yet. */
export function examLevelFor(standard: Standard): ExamLevel | null {
  if (standard === 'Intermediate') return 'INTERMEDIATE'
  if (standard === 'PGMTK' || standard === 'NSDC Degree') return 'DEGREE'
  return null
}

/** subjects → topics, with a typical score per topic so some come out weaker than others. */
const SUBJECT_TOPICS: Record<string, Array<[topic: string, typicalScore: number]>> = {
  Mathematics: [['Integration', 41], ['Probability', 46], ['Matrices', 63], ['Trigonometry', 58]],
  Physics: [['Rotational Motion', 44], ['Electrostatics', 50], ['Optics', 61], ['Thermodynamics', 57]],
  Chemistry: [['Chemical Bonding', 67], ['Organic Chemistry Basics', 55], ['Chemical Equilibrium', 61]],
  Botany: [['Plant Physiology', 68], ['Genetics', 56]],
  Zoology: [['Human Physiology', 66], ['Animal Diversity', 72]],
  'Quantitative Aptitude': [['Percentages', 64], ['Time and Work', 52], ['Data Interpretation', 47]],
  Reasoning: [['Coding-Decoding', 61], ['Seating Arrangement', 45], ['Syllogisms', 56]],
  English: [['Grammar', 70], ['Reading Comprehension', 63]],
  'Computer Awareness': [['Python Basics', 58], ['SQL Basics', 53]],
}

export const LEVEL_SUBJECTS: Record<ExamLevel, string[]> = {
  INTERMEDIATE: ['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology'],
  DEGREE: ['Quantitative Aptitude', 'Reasoning', 'English', 'Computer Awareness'],
}

export function examSubjectsFor(student: Student): string[] {
  const level = examLevelFor(student.standard)
  if (level === 'INTERMEDIATE') return student.course === 'BiPC' ? ['Botany', 'Zoology', 'Physics', 'Chemistry'] : ['Mathematics', 'Physics', 'Chemistry']
  if (level === 'DEGREE') return LEVEL_SUBJECTS.DEGREE
  return []
}

export function topicsOf(subject: string): string[] {
  return (SUBJECT_TOPICS[subject] ?? []).map(([topic]) => topic)
}

/** questions: active questions per topic in the question bank. The Degree bank is still small. */
export const QUESTION_BANK: Record<string, number> = {
  Integration: 142, Probability: 118, Matrices: 96, Trigonometry: 124,
  'Rotational Motion': 88, Electrostatics: 102, Optics: 76, Thermodynamics: 91,
  'Chemical Bonding': 110, 'Organic Chemistry Basics': 84, 'Chemical Equilibrium': 72,
  'Plant Physiology': 64, Genetics: 58, 'Human Physiology': 70, 'Animal Diversity': 52,
  Percentages: 22, 'Time and Work': 18, 'Data Interpretation': 14,
  'Coding-Decoding': 16, 'Seating Arrangement': 12, Syllogisms: 15,
  Grammar: 20, 'Reading Comprehension': 9, 'Python Basics': 11, 'SQL Basics': 7,
}

export type TopicResult = { subject: string; total: number; correct: number; wrong: number; unanswered: number }

/** One exam_attempts row with its exam_results and exam_result_topics. */
export type ExamAttempt = {
  code: ExamProgramCode
  date: string
  status: 'SUBMITTED' | 'AUTO_SUBMITTED'
  totalQuestions: number
  correct: number
  wrong: number
  unanswered: number
  /** Marks obtained / total marks × 100 (1 mark each, no negative marking). */
  percentage: number
  topics: Record<string, TopicResult>
}

function hashId(id: string) {
  let h = 2166136261
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619)
  return h >>> 0
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
const inDays = (n: number) => daysAgo(-n)

/** The date n days ago as YYYY-MM-DD, matching the dates used in the sample data. */
export const isoDaysAgo = (n: number) => daysAgo(n)
const dayOfWeek = (isoDate: string) => new Date(`${isoDate}T00:00:00`).getDay()

/** Days since the last Final Scholarship exam; the next one is 30 days after it. */
const LAST_FINAL_DAYS_AGO = 18

function makeAttempt(
  r: () => number,
  code: ExamProgramCode,
  date: string,
  topics: Array<[subject: string, topic: string]>,
  ability: number,
): ExamAttempt {
  const program = EXAM_PROGRAMS.find((p) => p.code === code)!
  const autoSubmitted = r() < (code === 'FINAL_SCHOLARSHIP' ? 0.14 : 0.06)
  const skipShare = autoSubmitted ? 0.12 + r() * 0.18 : r() * 0.1
  const perTopic = Math.floor(program.totalQuestions / topics.length)
  let extra = program.totalQuestions - perTopic * topics.length
  const result: Record<string, TopicResult> = {}
  let correct = 0
  let wrong = 0
  let unanswered = 0
  topics.forEach(([subject, topic]) => {
    const total = perTopic + (extra-- > 0 ? 1 : 0)
    const typical = (SUBJECT_TOPICS[subject] ?? []).find(([t]) => t === topic)?.[1] ?? 60
    const accuracy = clamp(typical + ability + (r() - 0.5) * 26, 5, 98) / 100
    const skipped = Math.round(total * skipShare)
    const right = Math.round((total - skipped) * accuracy)
    result[topic] = { subject, total, correct: right, wrong: total - skipped - right, unanswered: skipped }
    correct += right
    wrong += total - skipped - right
    unanswered += skipped
  })
  return {
    code,
    date,
    status: autoSubmitted ? 'AUTO_SUBMITTED' : 'SUBMITTED',
    totalQuestions: program.totalQuestions,
    correct,
    wrong,
    unanswered,
    percentage: Math.round((correct / program.totalQuestions) * 100),
    topics: result,
  }
}

const attemptCache = new Map<string, ExamAttempt[]>()

/** The last 28 days of exam attempts for a student (sample data). */
export function studentAttempts(student: Student): ExamAttempt[] {
  const level = examLevelFor(student.standard)
  const enrolled = student.paymentStatus === 'Paid' || student.paymentStatus === 'Pay at college'
  if (!level || !enrolled) return []
  const key = `${student.id}|${student.registeredOn}|${student.course}`
  const cached = attemptCache.get(key)
  if (cached) return cached

  const r = rng(hashId(student.id) ^ 0x2f6b)
  const ability = (r() - 0.5) * 30
  const diligence = 0.25 + r() * 0.6
  const subjects = examSubjectsFor(student)
  const allTopics = subjects.flatMap((subject) => topicsOf(subject).map((topic) => [subject, topic] as [string, string]))
  const attempts: ExamAttempt[] = []

  for (let d = 27; d >= 0; d--) {
    const date = daysAgo(d)
    if (date < student.registeredOn) continue
    if (d === LAST_FINAL_DAYS_AGO && r() < 0.85) {
      attempts.push(makeAttempt(r, 'FINAL_SCHOLARSHIP', date, allTopics, ability))
    } else if (dayOfWeek(date) === 0) {
      if (r() < 0.5 + diligence * 0.45) attempts.push(makeAttempt(r, 'WEEKLY_GRAND', date, allTopics, ability))
    } else if (r() < diligence) {
      const subject = subjects[Math.floor(r() * subjects.length)]
      const topics = topicsOf(subject)
      const count = 1 + Math.floor(r() * Math.min(3, topics.length))
      const start = Math.floor(r() * topics.length)
      const chosen = Array.from({ length: count }, (_, i) => [subject, topics[(start + i) % topics.length]] as [string, string])
      attempts.push(makeAttempt(r, 'DAILY_LIVE', date, chosen, ability))
    }
  }
  attemptCache.set(key, attempts)
  return attempts
}

export type ExamSessionStatus = 'DRAFT' | 'SCHEDULED' | 'LIVE' | 'CLOSED' | 'CANCELLED'

/** One exam_sessions row with its exam_session_topics. */
export type ExamSession = {
  id: string
  code: ExamProgramCode
  title: string
  /** null means open to both levels. */
  level: ExamLevel | null
  date: string
  status: ExamSessionStatus
  topics: string[]
}

/** Recent and upcoming exam sessions around today (sample data). */
export function examSessions(): ExamSession[] {
  const today = daysAgo(0)
  const toSunday = (7 - dayOfWeek(today)) % 7
  const nextSunday = inDays(toSunday === 0 ? 7 : toSunday)
  const lastSunday = daysAgo(dayOfWeek(today) === 0 ? 7 : dayOfWeek(today))
  const nextFinal = inDays(30 - LAST_FINAL_DAYS_AGO)
  const lastFinal = daysAgo(LAST_FINAL_DAYS_AGO)
  const interTopics = LEVEL_SUBJECTS.INTERMEDIATE.flatMap(topicsOf)
  const degreeTopics = LEVEL_SUBJECTS.DEGREE.flatMap(topicsOf)
  const isSunday = dayOfWeek(today) === 0
  return [
    {
      id: 'ses-today',
      code: isSunday ? 'WEEKLY_GRAND' : 'DAILY_LIVE',
      title: isSunday ? 'Weekly Grand · today' : 'Daily Live · today',
      level: null,
      date: today,
      status: 'LIVE',
      topics: [...interTopics, ...degreeTopics],
    },
    {
      id: 'ses-weekly-next',
      code: 'WEEKLY_GRAND',
      title: 'Weekly Grand · this Sunday',
      level: null,
      date: nextSunday,
      status: 'SCHEDULED',
      topics: ['Integration', 'Probability', 'Rotational Motion', 'Chemical Bonding', 'Genetics', 'Percentages', 'Syllogisms', 'Grammar'],
    },
    { id: 'ses-final-inter', code: 'FINAL_SCHOLARSHIP', title: 'Final Scholarship · Intermediate', level: 'INTERMEDIATE', date: nextFinal, status: 'SCHEDULED', topics: interTopics },
    { id: 'ses-final-degree', code: 'FINAL_SCHOLARSHIP', title: 'Final Scholarship · Degree', level: 'DEGREE', date: nextFinal, status: 'DRAFT', topics: degreeTopics },
    { id: 'ses-weekly-last', code: 'WEEKLY_GRAND', title: 'Weekly Grand · last Sunday', level: null, date: lastSunday, status: 'CLOSED', topics: [...interTopics, ...degreeTopics] },
    { id: 'ses-final-last', code: 'FINAL_SCHOLARSHIP', title: 'Final Scholarship · last month', level: null, date: lastFinal, status: 'CLOSED', topics: [...interTopics, ...degreeTopics] },
  ]
}

/** The PG course a PGMTK learner is preparing for (sample; the real value comes from registration). */
export function pgCourseFor(student: Student): string | null {
  const options = HIGHER_STUDIES[student.course] ?? []
  if (student.standard !== 'PGMTK' || !options.length) return null
  return options[hashId(`${student.id}-pg`) % options.length]
}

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
