export type ClassStudent = {
  rollNumber: string
  name: string
  status: 'Active' | 'Pending'
  studentId?: string
}

export type ClassSubjectResult = {
  subject: string
  percentage: number
}

export type ClassRecord = {
  id: string
  name: string
  level: string
  capacity?: number
  teacherId?: string
  classTeacher: string
  classLeader: string
  subjects: string[]
  subjectTeachers?: Record<string, string>
  subjectResults?: ClassSubjectResult[]
  status: 'Active' | 'Pending'
  students: ClassStudent[]
}

const firstNames = [
  'Aarav', 'Maya', 'Noah', 'Olivia', 'Ethan', 'Sophia', 'Liam', 'Ava',
  'Arjun', 'Isabella', 'Lucas', 'Amara', 'Mateo', 'Emma', 'Zara', 'Daniel',
  'Mia', 'Rohan', 'Grace', 'Leo', 'Anaya', 'Samuel', 'Priya', 'Henry',
  'Isha', 'Benjamin', 'Nina', 'David',
]

const lastNames = [
  'Sharma', 'Chen', 'Wilson', 'Brown', 'Patel', 'Martinez', 'Kim', 'Garcia',
  'Singh', 'Roberts', 'Johnson', 'Khan', 'Davis', 'Nguyen', 'Gupta', 'Taylor',
  'Anderson', 'Thomas', 'Clark', 'Lewis', 'Walker', 'Hall', 'Young', 'Allen',
  'King', 'Wright', 'Scott', 'Green',
]

function createStudents(rollPrefix: string, count: number, offset: number): ClassStudent[] {
  return Array.from({ length: count }, (_, index) => ({
    rollNumber: `${rollPrefix}-${String(index + 1).padStart(3, '0')}`,
    name: `${firstNames[(index + offset) % firstNames.length]} ${lastNames[(index * 5 + offset * 7) % lastNames.length]}`,
    status: index % 13 === 12 ? 'Pending' : 'Active',
  }))
}

export const classesData: ClassRecord[] = [
  {
    id: 'class-10-a',
    name: 'Class 10 - A',
    level: 'Senior',
    capacity: 40,
    teacherId: 'EMP-1042',
    classTeacher: 'Olivia Brown',
    classLeader: 'Aarav Sharma',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'],
    subjectTeachers: {
      Mathematics: 'Noah Wilson',
      Physics: 'Noah Wilson',
      Chemistry: 'Emma Davis',
      English: 'Emma Davis',
      'Computer Science': 'Olivia Brown',
    },
    subjectResults: [
      { subject: 'Mathematics', percentage: 82 },
      { subject: 'Physics', percentage: 78 },
      { subject: 'Chemistry', percentage: 85 },
      { subject: 'English', percentage: 91 },
      { subject: 'Computer Science', percentage: 88 },
    ],
    status: 'Active',
    students: createStudents('10A', 28, 0),
  },
  {
    id: 'class-9-b',
    name: 'Class 9 - B',
    level: 'Junior',
    capacity: 40,
    teacherId: 'EMP-1031',
    classTeacher: 'Noah Wilson',
    classLeader: 'Maya Chen',
    subjects: ['Mathematics', 'Biology', 'English', 'History'],
    subjectTeachers: {
      Mathematics: 'Noah Wilson',
      Biology: 'Emma Davis',
      English: 'Emma Davis',
      History: 'Olivia Brown',
    },
    subjectResults: [
      { subject: 'Mathematics', percentage: 79 },
      { subject: 'Biology', percentage: 86 },
      { subject: 'English', percentage: 84 },
      { subject: 'History', percentage: 81 },
    ],
    status: 'Active',
    students: createStudents('9B', 25, 4),
  },
  {
    id: 'class-11-c',
    name: 'Class 11 - C',
    level: 'Senior',
    capacity: 40,
    teacherId: 'EMP-1068',
    classTeacher: 'Emma Davis',
    classLeader: 'Rohan Patel',
    subjects: ['Mathematics', 'Physics', 'Literature', 'Economics', 'Computer Science'],
    subjectTeachers: {
      Mathematics: 'Noah Wilson',
      Physics: 'Noah Wilson',
      Literature: 'Emma Davis',
      Economics: 'Emma Davis',
      'Computer Science': 'Olivia Brown',
    },
    subjectResults: [
      { subject: 'Mathematics', percentage: 88 },
      { subject: 'Physics', percentage: 82 },
      { subject: 'Literature', percentage: 91 },
      { subject: 'Economics', percentage: 85 },
      { subject: 'Computer Science', percentage: 89 },
    ],
    status: 'Pending',
    students: createStudents('11C', 24, 9),
  },
]
