export type DegreeStatus = 'Active' | 'Pending' | 'Rejected'

export type DegreeSubject = {
  name: string
  code: string
  semester: number
  credits: number
}

export type DegreeRecord = {
  id: string
  name: string
  code: string
  department: string
  educationType: string
  durationYears: number
  semesters: number
  intake: number
  totalCredits: number
  eligibility: string
  coordinatorId: string
  coordinatorName: string
  classIds: string[]
  subjects: DegreeSubject[]
  status: DegreeStatus
}

export const degreesData: DegreeRecord[] = [
  {
    id: 'degree-bsc-computer-science',
    name: 'BSc Computer Science',
    code: 'BCS-101',
    department: 'Computer Science',
    educationType: 'Undergraduate',
    durationYears: 4,
    semesters: 8,
    intake: 120,
    totalCredits: 160,
    eligibility: '10+2 with Mathematics',
    coordinatorId: 'EMP-1042',
    coordinatorName: 'Olivia Brown',
    classIds: ['class-10-a'],
    subjects: [
      { name: 'Mathematics', code: 'MA-101', semester: 1, credits: 4 },
      { name: 'English', code: 'EN-104', semester: 1, credits: 3 },
      { name: 'Data Structures', code: 'CS-202', semester: 3, credits: 4 },
      { name: 'Operating Systems', code: 'CS-204', semester: 4, credits: 4 },
      { name: 'DBMS', code: 'CS-206', semester: 4, credits: 4 },
      { name: 'Algorithms', code: 'CS-208', semester: 5, credits: 4 },
    ],
    status: 'Active',
  },
  {
    id: 'degree-mba-business',
    name: 'MBA Business Administration',
    code: 'MBA-201',
    department: 'Business & Commerce',
    educationType: 'Postgraduate',
    durationYears: 2,
    semesters: 4,
    intake: 80,
    totalCredits: 96,
    eligibility: 'Bachelor degree from a recognized institution',
    coordinatorId: 'EMP-1068',
    coordinatorName: 'Emma Davis',
    classIds: ['class-9-b'],
    subjects: [
      { name: 'Financial Accounting', code: 'BA-105', semester: 1, credits: 4 },
      { name: 'Business Strategy', code: 'BA-201', semester: 2, credits: 4 },
      { name: 'Marketing Management', code: 'BA-206', semester: 3, credits: 4 },
      { name: 'Organizational Behaviour', code: 'BA-208', semester: 1, credits: 3 },
    ],
    status: 'Active',
  },
  {
    id: 'degree-beng-mechanical',
    name: 'BEng Mechanical Engineering',
    code: 'BME-110',
    department: 'Engineering',
    educationType: 'Undergraduate',
    durationYears: 4,
    semesters: 8,
    intake: 70,
    totalCredits: 160,
    eligibility: '10+2 with Physics, Chemistry and Mathematics',
    coordinatorId: 'EMP-1031',
    coordinatorName: 'Noah Wilson',
    classIds: ['class-11-c'],
    subjects: [
      { name: 'Engineering Mechanics', code: 'EN-101', semester: 1, credits: 4 },
      { name: 'Thermodynamics', code: 'EN-203', semester: 3, credits: 4 },
      { name: 'Applied Mathematics', code: 'MA-210', semester: 2, credits: 4 },
      { name: 'Materials Science', code: 'EN-205', semester: 4, credits: 3 },
    ],
    status: 'Pending',
  },
]
