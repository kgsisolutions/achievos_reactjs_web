export type SubjectRecord = {
  id: string
  name: string
  code: string
  stream: string
  topics: string[]
  credits: number
  semester: number
  internalMarks: number
  externalMarks: number
  curriculum: string
  status: 'Active' | 'Draft'
}

const subjectSeedRows: Array<Omit<SubjectRecord, 'id' | 'topics' | 'credits' | 'semester' | 'internalMarks' | 'externalMarks' | 'curriculum' | 'status'> & {
  topics?: string[]
  credits?: number
  semester?: number
  status?: SubjectRecord['status']
}> = [
  { name: 'Mathematics', code: 'MA-101', stream: 'General', credits: 4 },
  { name: 'Physics', code: 'PHY-101', stream: 'Science' },
  { name: 'Chemistry', code: 'CHE-101', stream: 'Science' },
  { name: 'English', code: 'EN-104', stream: 'General', credits: 3 },
  { name: 'Computer Science', code: 'CS-101', stream: 'Computer Science' },
  { name: 'Biology', code: 'BIO-101', stream: 'Science' },
  { name: 'History', code: 'HIS-101', stream: 'Humanities' },
  { name: 'Literature', code: 'LIT-101', stream: 'Humanities' },
  { name: 'Economics', code: 'ECO-101', stream: 'Business & Commerce' },
  { name: 'Data Structures', code: 'CS-202', stream: 'Computer Science', credits: 4, semester: 3 },
  { name: 'Operating Systems', code: 'CS-204', stream: 'Computer Science', credits: 4, semester: 4 },
  { name: 'DBMS', code: 'CS-206', stream: 'Computer Science', credits: 4, semester: 4 },
  { name: 'Algorithms', code: 'CS-208', stream: 'Computer Science', credits: 4, semester: 5 },
  { name: 'Financial Accounting', code: 'BA-105', stream: 'Business & Commerce', credits: 4 },
  { name: 'Business Strategy', code: 'BA-201', stream: 'Business & Commerce', credits: 4, semester: 2 },
  { name: 'Marketing Management', code: 'BA-206', stream: 'Business & Commerce', credits: 4, semester: 3 },
  { name: 'Organizational Behaviour', code: 'BA-208', stream: 'Business & Commerce', credits: 3 },
  { name: 'Engineering Mechanics', code: 'EN-110', stream: 'Engineering', credits: 4 },
  { name: 'Thermodynamics', code: 'EN-203', stream: 'Engineering', credits: 4, semester: 3 },
  { name: 'Applied Mathematics', code: 'MA-210', stream: 'Engineering', credits: 4, semester: 2, topics: ['Linear Equations'] },
  { name: 'Materials Science', code: 'EN-205', stream: 'Engineering', credits: 3, semester: 4 },
  { name: 'Data Structures & Algorithms', code: 'DSA-202', stream: 'Computer Science', topics: ['Introduction to Algorithms'] },
  { name: 'Database Systems', code: 'DB-301', stream: 'Computer Science', topics: ['Database Normalization'] },
  { name: 'Principles of Accounting', code: 'BA-105A', stream: 'Business & Commerce', status: 'Draft' },
]

export const subjectsData: SubjectRecord[] = subjectSeedRows.map((subject) => ({
  ...subject,
  id: `subject-${subject.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  topics: subject.topics ?? [],
  credits: subject.credits ?? 3,
  semester: subject.semester ?? 1,
  internalMarks: 40,
  externalMarks: 60,
  curriculum: '',
  status: subject.status ?? 'Active',
}))
