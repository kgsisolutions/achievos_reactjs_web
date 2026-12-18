export type ClassStudent = {
  rollNumber: string
  name: string
  status: 'Active' | 'Pending'
}

export type ClassRecord = {
  id: string
  name: string
  level: string
  classTeacher: string
  classLeader: string
  subjects: string[]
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
    classTeacher: 'Olivia Brown',
    classLeader: 'Aarav Sharma',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English', 'Computer Science'],
    status: 'Active',
    students: createStudents('10A', 28, 0),
  },
  {
    id: 'class-9-b',
    name: 'Class 9 - B',
    level: 'Junior',
    classTeacher: 'Noah Wilson',
    classLeader: 'Maya Chen',
    subjects: ['Mathematics', 'Biology', 'English', 'History'],
    status: 'Active',
    students: createStudents('9B', 25, 4),
  },
  {
    id: 'class-11-c',
    name: 'Class 11 - C',
    level: 'Senior',
    classTeacher: 'Emma Davis',
    classLeader: 'Rohan Patel',
    subjects: ['Mathematics', 'Physics', 'Literature', 'Economics', 'Computer Science'],
    status: 'Pending',
    students: createStudents('11C', 24, 9),
  },
]
