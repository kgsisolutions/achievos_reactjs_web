export type StudentRecord = {
  name: string
  studentId: string
  rollNumber?: string
  program: string
  classId: string
  streamId?: string
  joinedDate: string
  status: 'Active' | 'Pending'
  profilePic: string
  email?: string
  phone?: string
  previousResult: string
  attendance?: string
  remarks: string
  subjects: string[]
}

export const studentsData: StudentRecord[] = [
  {
    name: 'Amelia Johnson',
    studentId: 'STU-24081',
    rollNumber: '10A-029',
    program: 'BSc Computer Science',
    classId: 'class-10-a',
    streamId: 'computer-science',
    joinedDate: 'Aug 18, 2025',
    status: 'Active',
    profilePic: '',
    email: 'amelia.johnson@student.achievos.edu',
    phone: '+91 98765 12081',
    previousResult: 'GPA 3.85 / 88.4% (Semester 2 - Distinction)',
    attendance: '96%',
    remarks: 'Consistent performer, active in coding club. Eligible for upcoming exams.',
    subjects: ['Data Structures', 'Operating Systems', 'DBMS', 'Algorithms'],
  },
  {
    name: 'Ethan Williams',
    studentId: 'STU-24080',
    rollNumber: '9B-026',
    program: 'MBA Business Administration',
    classId: 'class-9-b',
    streamId: 'business',
    joinedDate: 'Aug 18, 2025',
    status: 'Pending',
    profilePic: '',
    email: 'ethan.williams@student.achievos.edu',
    phone: '+91 98220 12080',
    previousResult: 'GPA 3.42 / 81.6% (Semester 2 - Merit)',
    attendance: '91%',
    remarks: 'Strong participation in group projects. Final enrollment documents are awaiting review.',
    subjects: ['Financial Accounting', 'Business Strategy', 'Marketing Management', 'Organizational Behaviour'],
  },
  {
    name: 'Sophia Martinez',
    studentId: 'STU-24079',
    rollNumber: '11C-025',
    program: 'BEng Mechanical Engineering',
    classId: 'class-11-c',
    streamId: 'engineering',
    joinedDate: 'Jan 12, 2025',
    status: 'Active',
    profilePic: '',
    email: 'sophia.martinez@student.achievos.edu',
    phone: '+91 97654 12079',
    previousResult: 'GPA 3.71 / 85.2% (Semester 2 - Distinction)',
    attendance: '94%',
    remarks: 'Reliable lab work and strong attendance. Recommended for the engineering design project.',
    subjects: ['Engineering Mechanics', 'Thermodynamics', 'Applied Mathematics', 'Materials Science'],
  },
]
