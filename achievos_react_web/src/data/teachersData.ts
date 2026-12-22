export type TeacherRecord = {
  name: string
  employeeId: string
  profilePic: string
  department: string
  email: string
  phone: string
  address: string
  qualification: string
  experience: string
  joiningDate: string
  classInCharge: string
  subjects: string[]
  status: 'Active' | 'Pending'
}

export const teachersData: TeacherRecord[] = [
  {
    name: 'Olivia Brown',
    employeeId: 'EMP-1042',
    profilePic: '',
    department: 'Computer Science',
    email: 'olivia.brown@achievos.edu',
    phone: '+91 98765 43210',
    address: '24 Green Park Avenue, Andheri West, Mumbai, Maharashtra 400053',
    qualification: 'M.Tech in Computer Science',
    experience: '8 Years',
    joiningDate: '12 Aug 2018',
    classInCharge: 'Class 10 - A',
    subjects: ['Data Structures', 'Operating Systems', 'DBMS', 'Algorithms'],
    status: 'Active',
  },
  {
    name: 'Noah Wilson',
    employeeId: 'EMP-1031',
    profilePic: '',
    department: 'Engineering',
    email: 'noah.wilson@achievos.edu',
    phone: '+91 98220 31456',
    address: '18 Riverstone Residency, Baner Road, Pune, Maharashtra 411045',
    qualification: 'M.E. in Mechanical Engineering',
    experience: '6 Years',
    joiningDate: '03 Jun 2020',
    classInCharge: 'Class 9 - B',
    subjects: ['Applied Mathematics', 'Mechanics', 'Thermodynamics'],
    status: 'Active',
  },
  {
    name: 'Emma Davis',
    employeeId: 'EMP-1068',
    profilePic: '',
    department: 'Business & Commerce',
    email: 'emma.davis@achievos.edu',
    phone: '+91 97654 20831',
    address: '7 Lakeview Enclave, Powai, Mumbai, Maharashtra 400076',
    qualification: 'MBA in Finance',
    experience: '4 Years',
    joiningDate: '18 Jan 2022',
    classInCharge: 'Class 11 - C',
    subjects: ['Financial Accounting', 'Business Strategy'],
    status: 'Pending',
  },
]
