export type StudentRecord = {
  name: string
  studentId: string
  program: string
  joinedDate: string
  status: 'Active' | 'Pending'
  profilePic: string
  previousResult: string
  remarks: string
  assignedTeacher: string
  subjects: string[]
}

export const studentsData: StudentRecord[] = [
  {
    name: 'Amelia Johnson',
    studentId: 'STU-24081',
    program: 'BSc Computer Science',
    joinedDate: 'Aug 18, 2025',
    status: 'Active',
    profilePic: '',
    previousResult: 'GPA 3.85 / 88.4% (Semester 2 - Distinction)',
    remarks: 'Consistent performer, active in coding club. Eligible for upcoming exams.',
    assignedTeacher: 'Olivia Brown',
    subjects: ['Data Structures', 'Operating Systems', 'DBMS', 'Algorithms'],
  },
  {
    name: 'Ethan Williams',
    studentId: 'STU-24080',
    program: 'MBA Business Administration',
    joinedDate: 'Aug 18, 2025',
    status: 'Pending',
    profilePic: '',
    previousResult: 'GPA 3.42 / 81.6% (Semester 2 - Merit)',
    remarks: 'Strong participation in group projects. Final enrollment documents are awaiting review.',
    assignedTeacher: 'Emma Davis',
    subjects: ['Financial Accounting', 'Business Strategy', 'Marketing Management', 'Organizational Behaviour'],
  },
  {
    name: 'Sophia Martinez',
    studentId: 'STU-24079',
    program: 'BEng Mechanical Engineering',
    joinedDate: 'Jan 12, 2025',
    status: 'Active',
    profilePic: '',
    previousResult: 'GPA 3.71 / 85.2% (Semester 2 - Distinction)',
    remarks: 'Reliable lab work and strong attendance. Recommended for the engineering design project.',
    assignedTeacher: 'Noah Wilson',
    subjects: ['Engineering Mechanics', 'Thermodynamics', 'Applied Mathematics', 'Materials Science'],
  },
]
