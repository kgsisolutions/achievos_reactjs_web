import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, ChevronRight, Clock3, Edit2, GraduationCap, Plus, Search, Trash2, Users, X, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { useAdminAcademicData } from '../../app/providers/AdminAcademicDataContext'
import { classesData } from '../../data/classesData'
import type { ClassRecord } from '../../data/classesData'
import { studentsData, type StudentRecord } from '../../data/studentsData'
import { teachersData } from '../../data/teachersData'
import StudentDetailsModal from './Students/StudentDetailsModal'
import TeacherDetailsModal from './Teachers/TeacherDetailsModal'

type ResourceConfig = {
  title: string
  description: string
  addLabel: string
  columns: string[]
  stats: Array<{ label: string; value: string; change: string; tone: string }>
  rows: Array<Record<string, string>>
}

const resourceConfigs = {
  academicYears: {
    title: 'Academic Years',
    description: 'Organize semesters and academic calendars for your institution.',
    addLabel: 'Add Academic Year',
    columns: ['Academic Year', 'Term', 'Students', 'Start Date', 'Status'],
    stats: [{ label: 'Academic Years', value: '8', change: '+1 this year', tone: 'blue' }, { label: 'Active Terms', value: '3', change: 'Across 2 years', tone: 'green' }, { label: 'Enrolled Students', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Upcoming Starts', value: '2', change: 'Next 60 days', tone: 'amber' }],
    rows: [
      { 'Academic Year': '2025 – 2026', Term: 'Fall Semester', Students: '1,248', 'Start Date': 'Aug 18, 2025', Status: 'Active' },
      { 'Academic Year': '2025 – 2026', Term: 'Spring Semester', Students: '1,232', 'Start Date': 'Jan 12, 2026', Status: 'Upcoming' },
      { 'Academic Year': '2024 – 2025', Term: 'Summer Semester', Students: '842', 'Start Date': 'May 20, 2025', Status: 'Completed' },
    ],
  },
  classes: {
    title: 'Classes',
    description: 'Manage class groups, levels, and assigned instructors.',
    addLabel: 'Add Class',
    columns: ['Class', 'Level', 'Students', 'Class Teacher', 'Status'],
    stats: [{ label: 'Total Classes', value: '48', change: '+4 this term', tone: 'blue' }, { label: 'Active Classes', value: '42', change: 'Across 6 levels', tone: 'green' }, { label: 'Average Size', value: '26', change: 'Students per class', tone: 'purple' }, { label: 'Unassigned', value: '3', change: 'Needs a teacher', tone: 'amber' }],
    rows: classesData.map((classRecord) => ({
      Class: classRecord.name,
      Level: classRecord.level,
      Students: String(classRecord.students.length),
      'Class Teacher': classRecord.classTeacher,
      Status: classRecord.status,
    })),
  },
  degrees: {
    title: 'Degrees',
    description: 'Create and maintain degree programs offered by your institution.',
    addLabel: 'Add Degree',
    columns: ['Degree', 'Code', 'Department', 'Students', 'Status'],
    stats: [{ label: 'Total Programs', value: '24', change: '+3 this year', tone: 'blue' }, { label: 'Active Programs', value: '19', change: 'Currently enrolling', tone: 'green' }, { label: 'Students Enrolled', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Pending Review', value: '2', change: 'Review required', tone: 'amber' }],
    rows: [
      { Degree: 'BSc Computer Science', Code: 'BCS-101', Department: 'Computer Science', Students: '482', Status: 'Active' },
      { Degree: 'MBA Business Administration', Code: 'MBA-201', Department: 'Business & Commerce', Students: '316', Status: 'Active' },
      { Degree: 'BEng Mechanical Engineering', Code: 'BME-110', Department: 'Engineering', Students: '274', Status: 'Active' },
    ],
  },
  educationTypes: {
    title: 'Education Types',
    description: 'Set up the education categories used to organize programs.',
    addLabel: 'Add Education Type',
    columns: ['Education Type', 'Description', 'Programs', 'Status'],
    stats: [{ label: 'Education Types', value: '6', change: 'Across all programs', tone: 'blue' }, { label: 'Undergraduate', value: '12', change: 'Active programs', tone: 'green' }, { label: 'Postgraduate', value: '8', change: 'Active programs', tone: 'purple' }, { label: 'Other Types', value: '4', change: 'Diploma & certificate', tone: 'amber' }],
    rows: [
      { 'Education Type': 'Undergraduate', Description: 'Bachelor degree programs', Programs: '12', Status: 'Active' },
      { 'Education Type': 'Postgraduate', Description: 'Masters and doctoral programs', Programs: '8', Status: 'Active' },
      { 'Education Type': 'Professional', Description: 'Career-focused qualifications', Programs: '4', Status: 'Active' },
    ],
  },
  streams: {
    title: 'Streams',
    description: 'Organize degree programs into academic streams and departments.',
    addLabel: 'Add Stream',
    columns: ['Stream', 'Degree', 'Students', 'Head of Department', 'Status'],
    stats: [{ label: 'Total Streams', value: '18', change: '+2 this year', tone: 'blue' }, { label: 'Active Streams', value: '16', change: 'Across 5 departments', tone: 'green' }, { label: 'Students', value: '2,480', change: 'In active streams', tone: 'purple' }, { label: 'Needs Review', value: '2', change: 'Update details', tone: 'amber' }],
    rows: [
      { Stream: 'Artificial Intelligence', Degree: 'BSc Computer Science', Students: '184', 'Head of Department': 'Dr. Sarah Chen', Status: 'Active' },
      { Stream: 'Data Science', Degree: 'BSc Computer Science', Students: '162', 'Head of Department': 'Dr. Liam Patel', Status: 'Active' },
      { Stream: 'Finance', Degree: 'MBA Business Administration', Students: '128', 'Head of Department': 'Dr. Ava Roberts', Status: 'Active' },
    ],
  },
  subjects: {
    title: 'Subjects',
    description: 'Manage the subjects taught across classes, streams, and programs.',
    addLabel: 'Add Subject',
    columns: ['Subject', 'Code', 'Stream', 'Topics', 'Status'],
    stats: [{ label: 'Total Subjects', value: '86', change: '+8 this year', tone: 'blue' }, { label: 'Active Subjects', value: '74', change: 'Currently taught', tone: 'green' }, { label: 'Topics', value: '642', change: 'Across all subjects', tone: 'purple' }, { label: 'Draft Subjects', value: '4', change: 'Ready to publish', tone: 'amber' }],
    rows: [
      { Subject: 'Data Structures & Algorithms', Code: 'CS-202', Stream: 'Computer Science', Topics: '12', Status: 'Active' },
      { Subject: 'Applied Mathematics', Code: 'MA-110', Stream: 'Engineering', Topics: '9', Status: 'Active' },
      { Subject: 'Principles of Accounting', Code: 'BA-105', Stream: 'Business & Commerce', Topics: '8', Status: 'Draft' },
    ],
  },
  topics: {
    title: 'Topics',
    description: 'Build a clear learning structure with subject topics and resources.',
    addLabel: 'Add Topic',
    columns: ['Topic', 'Subject', 'Class', 'Resources', 'Status'],
    stats: [{ label: 'Total Topics', value: '642', change: '+36 this month', tone: 'blue' }, { label: 'Published', value: '584', change: 'Available to students', tone: 'green' }, { label: 'Learning Resources', value: '1,280', change: 'Attached to topics', tone: 'purple' }, { label: 'Draft Topics', value: '58', change: 'Ready for review', tone: 'amber' }],
    rows: [
      { Topic: 'Introduction to Algorithms', Subject: 'Data Structures & Algorithms', Class: 'Year 2', Resources: '8', Status: 'Published' },
      { Topic: 'Linear Equations', Subject: 'Applied Mathematics', Class: 'Year 1', Resources: '5', Status: 'Published' },
      { Topic: 'Database Normalization', Subject: 'Database Systems', Class: 'Year 3', Resources: '4', Status: 'Draft' },
    ],
  },
  enrollments: {
    title: 'Enrollments',
    description: 'Review student applications and track enrollment status.',
    addLabel: 'New Enrollment',
    columns: ['Student', 'Program', 'Applied', 'Payment', 'Status'],
    stats: [{ label: 'Total Students', value: '2,480', change: '+12.8% this term', tone: 'blue' }, { label: 'New Applications', value: '128', change: 'Needs review', tone: 'amber' }, { label: 'Enrolled', value: '2,216', change: '89.4% completion', tone: 'green' }, { label: 'Pending Payment', value: '46', change: 'Follow-up needed', tone: 'purple' }],
    rows: [
      { Student: 'Amelia Johnson', Program: 'BSc Computer Science', Applied: 'Dec 12, 2025', Payment: 'Paid', Status: 'Approved' },
      { Student: 'Ethan Williams', Program: 'MBA Business Administration', Applied: 'Dec 11, 2025', Payment: 'Pending', Status: 'Pending' },
      { Student: 'Sophia Martinez', Program: 'BEng Mechanical Engineering', Applied: 'Dec 10, 2025', Payment: 'Paid', Status: 'Approved' },
    ],
  },
  examinations: {
    title: 'Examinations',
    description: 'Schedule assessments and coordinate examination sessions.',
    addLabel: 'Schedule Exam',
    columns: ['Examination', 'Program', 'Date', 'Candidates', 'Status'],
    stats: [{ label: 'Scheduled Exams', value: '18', change: 'This semester', tone: 'blue' }, { label: 'Upcoming', value: '6', change: 'Next 30 days', tone: 'amber' }, { label: 'Completed', value: '42', change: 'This academic year', tone: 'green' }, { label: 'Candidates', value: '1,864', change: 'Across all exams', tone: 'purple' }],
    rows: [
      { Examination: 'Applied Mathematics', Program: 'BSc Computer Science', Date: 'Dec 20, 2025', Candidates: '124', Status: 'Scheduled' },
      { Examination: 'Database Systems', Program: 'BSc Computer Science', Date: 'Dec 21, 2025', Candidates: '86', Status: 'Scheduled' },
      { Examination: 'Business Strategy', Program: 'MBA Business Administration', Date: 'Dec 14, 2025', Candidates: '98', Status: 'Completed' },
    ],
  },
  notifications: {
    title: 'Notifications',
    description: 'Send timely updates and keep your campus community informed.',
    addLabel: 'Create Notification',
    columns: ['Notification', 'Audience', 'Sent', 'Date', 'Status'],
    stats: [{ label: 'Total Sent', value: '1,284', change: 'This month', tone: 'blue' }, { label: 'Delivered', value: '98.6%', change: '+1.2% this month', tone: 'green' }, { label: 'Scheduled', value: '4', change: 'Coming up', tone: 'purple' }, { label: 'Unread', value: '186', change: 'Across all groups', tone: 'amber' }],
    rows: [
      { Notification: 'Spring enrollment is now open', Audience: 'All Students', Sent: '2,184', Date: 'Dec 12, 2025', Status: 'Sent' },
      { Notification: 'Exam schedule published', Audience: 'Year 2 Students', Sent: '642', Date: 'Dec 10, 2025', Status: 'Sent' },
      { Notification: 'Campus maintenance notice', Audience: 'Staff & Faculty', Sent: '218', Date: 'Dec 22, 2025', Status: 'Scheduled' },
    ],
  },
  payments: {
    title: 'Payments',
    description: 'Monitor tuition payments, transactions, and outstanding balances.',
    addLabel: 'Record Payment',
    columns: ['Transaction', 'Student', 'Amount', 'Date', 'Status'],
    stats: [{ label: 'Total Revenue', value: '$284,650', change: '+8.4% this month', tone: 'green' }, { label: 'Transactions', value: '1,284', change: 'This month', tone: 'blue' }, { label: 'Outstanding', value: '$38,420', change: 'Across 164 accounts', tone: 'amber' }, { label: 'Refunds', value: '$2,180', change: '12 processed', tone: 'purple' }],
    rows: [
      { Transaction: 'TXN-20481', Student: 'Amelia Johnson', Amount: '$1,250.00', Date: 'Dec 12, 2025', Status: 'Paid' },
      { Transaction: 'TXN-20480', Student: 'Ethan Williams', Amount: '$840.00', Date: 'Dec 11, 2025', Status: 'Pending' },
      { Transaction: 'TXN-20479', Student: 'Sophia Martinez', Amount: '$1,250.00', Date: 'Dec 10, 2025', Status: 'Paid' },
    ],
  },
  refunds: {
    title: 'Refunds',
    description: 'Review refund requests and track their processing status.',
    addLabel: 'Process Refund',
    columns: ['Refund', 'Student', 'Amount', 'Requested', 'Status'],
    stats: [{ label: 'Refund Requests', value: '12', change: 'This month', tone: 'blue' }, { label: 'Pending Review', value: '4', change: 'Needs approval', tone: 'amber' }, { label: 'Processed', value: '8', change: 'This month', tone: 'green' }, { label: 'Total Refunded', value: '$2,180', change: 'Across all requests', tone: 'purple' }],
    rows: [
      { Refund: 'REF-1024', Student: 'Ethan Williams', Amount: '$240.00', Requested: 'Dec 12, 2026', Status: 'Pending' },
      { Refund: 'REF-1023', Student: 'Sophia Martinez', Amount: '$120.00', Requested: 'Dec 10, 2026', Status: 'Completed' },
      { Refund: 'REF-1022', Student: 'Noah Wilson', Amount: '$85.00', Requested: 'Dec 08, 2026', Status: 'Pending' },
    ],
  },
  students: {
    title: 'Students',
    description: 'Manage student profiles, enrollment, and academic status.',
    addLabel: 'Add Student',
    columns: ['Student', 'Student ID', 'Program', 'Class', 'Joined', 'Status'],
    stats: [{ label: 'Total Students', value: '2,480', change: '+12.8% this term', tone: 'blue' }, { label: 'Active Students', value: '2,216', change: 'Across all programs', tone: 'green' }, { label: 'New Enrollments', value: '128', change: 'This month', tone: 'purple' }, { label: 'Needs Review', value: '46', change: 'Applications pending', tone: 'amber' }],
    rows: studentsData.map((student) => ({
      Student: student.name,
      'Student ID': student.studentId,
      Program: student.program,
      Joined: student.joinedDate,
      Status: student.status,
    })),
  },
  teachers: {
    title: 'Teachers',
    description: 'Manage faculty profiles, subjects, and teaching assignments.',
    addLabel: 'Add Teacher',
    columns: ['Teacher', 'Department', 'Subjects', 'Email', 'Status'],
    stats: [{ label: 'Total Teachers', value: '186', change: '+8 this year', tone: 'blue' }, { label: 'Active Faculty', value: '172', change: 'Across 8 departments', tone: 'green' }, { label: 'Subjects Covered', value: '86', change: 'Across all streams', tone: 'purple' }, { label: 'Unassigned', value: '6', change: 'Needs a class', tone: 'amber' }],
    rows: teachersData.map((teacher) => ({
      Teacher: teacher.name,
      Department: teacher.department,
      Subjects: String(teacher.subjects.length),
      Email: teacher.email,
      Status: teacher.status,
    })),
  },
  programs: {
    title: 'Programs',
    description: 'Manage programs, degree pathways, and enrollment targets.',
    addLabel: 'Add Program',
    columns: ['Program', 'Code', 'Department', 'Enrolled', 'Status'],
    stats: [{ label: 'Total Programs', value: '24', change: '+3 this year', tone: 'blue' }, { label: 'Active Programs', value: '19', change: 'Open for enrollment', tone: 'green' }, { label: 'Total Enrolled', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Draft Programs', value: '2', change: 'Ready for review', tone: 'amber' }],
    rows: [
      { Program: 'BSc Computer Science', Code: 'BCS-101', Department: 'Computer Science', Enrolled: '482', Status: 'Active' },
      { Program: 'MBA Business Administration', Code: 'MBA-201', Department: 'Business & Commerce', Enrolled: '316', Status: 'Active' },
      { Program: 'BEng Mechanical Engineering', Code: 'BME-110', Department: 'Engineering', Enrolled: '274', Status: 'Draft' },
    ],
  },
  questionBank: {
    title: 'Question Bank',
    description: 'Create, review, and organize assessment questions by subject.',
    addLabel: 'Add Question',
    columns: ['Question', 'Subject', 'Question Type', 'Updated', 'Status'],
    stats: [{ label: 'Total Questions', value: '3,842', change: '+186 this month', tone: 'blue' }, { label: 'Published', value: '3,418', change: 'Available in exams', tone: 'green' }, { label: 'Subjects', value: '86', change: 'Across all programs', tone: 'purple' }, { label: 'Needs Review', value: '42', change: 'Pending approval', tone: 'amber' }],
    rows: [
      { Question: 'Explain the time complexity of binary search.', Subject: 'Data Structures & Algorithms', 'Question Type': 'Short Answer', Updated: 'Dec 16, 2026', Status: 'Published' },
      { Question: 'Which normal form removes transitive dependencies?', Subject: 'Database Systems', 'Question Type': 'Multiple Choice', Updated: 'Dec 14, 2026', Status: 'Published' },
      { Question: 'Define the principle of opportunity cost.', Subject: 'Business Economics', 'Question Type': 'Short Answer', Updated: 'Dec 12, 2026', Status: 'Draft' },
    ],
  },
  results: {
    title: 'Results',
    description: 'Review assessment outcomes and student performance.',
    addLabel: 'Add Results',
    columns: ['Assessment', 'Program', 'Submissions', 'Average Score', 'Status'],
    stats: [{ label: 'Assessments', value: '64', change: 'This academic year', tone: 'blue' }, { label: 'Results Published', value: '48', change: 'Ready to view', tone: 'green' }, { label: 'Submissions', value: '1,864', change: 'Across all exams', tone: 'purple' }, { label: 'Awaiting Review', value: '6', change: 'Requires marking', tone: 'amber' }],
    rows: [
      { Assessment: 'Applied Mathematics Midterm', Program: 'BSc Computer Science', Submissions: '124', 'Average Score': '82%', Status: 'Published' },
      { Assessment: 'Database Systems Quiz', Program: 'BSc Computer Science', Submissions: '86', 'Average Score': '76%', Status: 'Published' },
      { Assessment: 'Business Strategy Final', Program: 'MBA Business Administration', Submissions: '98', 'Average Score': '—', Status: 'Pending' },
    ],
  },
  reports: {
    title: 'Reports',
    description: 'Generate and review academic, enrollment, and finance reports.',
    addLabel: 'Generate Report',
    columns: ['Report', 'Category', 'Generated', 'Generated By', 'Status'],
    stats: [{ label: 'Available Reports', value: '36', change: 'Across 5 categories', tone: 'blue' }, { label: 'Generated This Month', value: '18', change: '+4 from last month', tone: 'green' }, { label: 'Scheduled Reports', value: '6', change: 'Automated delivery', tone: 'purple' }, { label: 'In Progress', value: '2', change: 'Preparing now', tone: 'amber' }],
    rows: [
      { Report: 'Semester Enrollment Summary', Category: 'Academic', Generated: 'Dec 17, 2026', 'Generated By': 'Admin', Status: 'Completed' },
      { Report: 'Tuition Collection Report', Category: 'Finance', Generated: 'Dec 15, 2026', 'Generated By': 'Finance Team', Status: 'Completed' },
      { Report: 'Faculty Workload Overview', Category: 'Staff', Generated: 'Dec 18, 2026', 'Generated By': 'Admin', Status: 'Pending' },
    ],
  },
  scholarships: {
    title: 'Scholarships',
    description: 'Manage scholarship opportunities, awards, and recipients.',
    addLabel: 'Add Scholarship',
    columns: ['Scholarship', 'Type', 'Recipients', 'Deadline', 'Status'],
    stats: [{ label: 'Scholarships', value: '18', change: '+3 this year', tone: 'blue' }, { label: 'Active Awards', value: '12', change: 'Applications open', tone: 'green' }, { label: 'Recipients', value: '284', change: 'Across all programs', tone: 'purple' }, { label: 'Applications', value: '46', change: 'Awaiting review', tone: 'amber' }],
    rows: [
      { Scholarship: 'Academic Excellence Award', Type: 'Merit-based', Recipients: '48', Deadline: 'Jan 20, 2027', Status: 'Active' },
      { Scholarship: 'Future Leaders Grant', Type: 'Need-based', Recipients: '32', Deadline: 'Feb 05, 2027', Status: 'Active' },
      { Scholarship: 'STEM Innovation Fund', Type: 'Departmental', Recipients: '18', Deadline: 'Dec 10, 2026', Status: 'Completed' },
    ],
  },
} satisfies Record<string, ResourceConfig>

export type AdminResourceKey = keyof typeof resourceConfigs

const singularResourceNames: Record<AdminResourceKey, string> = {
  academicYears: 'Academic Year',
  classes: 'Class',
  degrees: 'Degree',
  educationTypes: 'Education Type',
  streams: 'Stream',
  subjects: 'Subject',
  topics: 'Topic',
  enrollments: 'Enrollment',
  examinations: 'Examination',
  notifications: 'Notification',
  payments: 'Payment',
  refunds: 'Refund',
  students: 'Student',
  teachers: 'Teacher',
  programs: 'Program',
  questionBank: 'Question',
  results: 'Result',
  reports: 'Report',
  scholarships: 'Scholarship',
}

const statTones: Record<string, { classes: string; accent: string; icon: LucideIcon }> = {
  blue: { classes: 'bg-blue-50 text-blue-600', accent: 'bg-blue-600', icon: Users },
  green: { classes: 'bg-emerald-50 text-emerald-600', accent: 'bg-emerald-600', icon: CheckCircle2 },
  purple: { classes: 'bg-violet-50 text-violet-600', accent: 'bg-violet-600', icon: GraduationCap },
  amber: { classes: 'bg-amber-50 text-amber-600', accent: 'bg-amber-500', icon: Clock3 },
}

function statusClass(status: string) {
  const normalized = status.toLowerCase()
  if (['active', 'approved', 'paid', 'completed', 'published', 'sent'].includes(normalized)) return 'bg-emerald-50 text-emerald-700'
  if (['pending', 'upcoming', 'scheduled', 'draft'].includes(normalized)) return 'bg-amber-50 text-amber-700'
  if (['cancelled', 'failed', 'rejected'].includes(normalized)) return 'bg-rose-50 text-rose-700'
  return 'bg-slate-100 text-slate-600'
}

function findStudentProfile(value: string, students: StudentRecord[], classes: ClassRecord[]): StudentRecord | undefined {
  const record = students.find((student) => (
    student.name === value || student.studentId === value || student.rollNumber === value
  ))
  if (record) return record

  for (const classRecord of classes) {
    const rosterStudent = classRecord.students.find((student) => (
      student.name === value || student.rollNumber === value || student.studentId === value
    ))
    if (rosterStudent) {
      return {
        name: rosterStudent.name,
        studentId: rosterStudent.studentId ?? `STU-${rosterStudent.rollNumber.replace(/[^a-zA-Z0-9]/g, '')}`,
        rollNumber: rosterStudent.rollNumber,
        program: 'Not recorded',
        classId: classRecord.id,
        joinedDate: 'Not recorded',
        status: rosterStudent.status,
        profilePic: '',
        previousResult: '',
        remarks: '',
        subjects: classRecord.subjects,
      }
    }
  }
  return undefined
}

function findTeacherProfile(value: string, classes: ClassRecord[]) {
  const teacher = teachersData.find((record) => record.name === value || record.employeeId === value)
  if (!teacher) return undefined
  const assignedClass = classes.find((classRecord) => classRecord.teacherId === teacher.employeeId)
    ?? classes.find((classRecord) => classRecord.classTeacher === teacher.name)
  return { ...teacher, classInCharge: assignedClass?.name ?? teacher.classInCharge }
}

export default function AdminResourcePage({
  resourceKey,
  initialAction,
  pageTitle,
  initialRows,
}: {
  resourceKey: AdminResourceKey
  initialAction?: 'add' | 'edit'
  pageTitle?: string
  initialRows?: Array<Record<string, string>>
}) {
  const config: ResourceConfig = resourceConfigs[resourceKey]
  const { classes, students, saveClass, deleteClass, saveStudent, deleteStudent } = useAdminAcademicData()
  const sourceRows = resourceKey === 'students'
    ? students.map((student) => ({
      Student: student.name,
      'Student ID': student.studentId,
      Program: student.program,
      Class: classes.find((classRecord) => classRecord.id === student.classId)?.name ?? '',
      Joined: student.joinedDate,
      Status: student.status,
    }))
    : resourceKey === 'classes'
      ? classes.map((classRecord) => ({
        Class: classRecord.name,
        Level: classRecord.level,
        Students: String(classRecord.students.length),
        'Class Teacher': classRecord.classTeacher,
        Status: classRecord.status,
      }))
      : initialRows ?? config.rows
  const editableColumns = config.columns.filter((column) => (
    column.toLowerCase() !== 'id'
    && !(resourceKey === 'students' && column === 'Student ID')
    && !(resourceKey === 'classes' && column === 'Students')
  ))
  const [rows, setRows] = useState<Array<Record<string, string>>>(sourceRows)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(Boolean(initialAction))
  const [editingIndex, setEditingIndex] = useState<number | null>(initialAction === 'edit' ? 0 : null)
  const [formValues, setFormValues] = useState<Record<string, string>>(() => (
    initialAction === 'edit'
      ? { ...(sourceRows[0] ?? {}) }
      : Object.fromEntries(config.columns.map((column, index) => [column, index === config.columns.length - 1 && column.toLowerCase() === 'status' ? 'Active' : '']))
  ))
  const [deleteTarget, setDeleteTarget] = useState<{ index: number; name: string } | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<(typeof teachersData)[number] | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)
  const selectedStudentClass = selectedStudent
    ? classes.find((classRecord) => classRecord.id === selectedStudent.classId) ?? null
    : null

  const filteredRows = useMemo(
    () => rows.filter((row) => Object.values(row).some((value) => value.toLowerCase().includes(search.trim().toLowerCase()))),
    [rows, search],
  )
  const heading = pageTitle ?? config.title

  const openAddModal = () => {
    setEditingIndex(null)
    const values = Object.fromEntries(editableColumns.map((column, index) => [column, index === editableColumns.length - 1 && column.toLowerCase() === 'status' ? 'Active' : '']))
    if (resourceKey === 'students') values.Class = classes[0]?.name ?? ''
    setFormValues(values)
    setModalOpen(true)
  }

  const openEditModal = (index: number) => {
    setEditingIndex(index)
    setFormValues({ ...rows[index] })
    setModalOpen(true)
  }

  const saveRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const previousRow = editingIndex === null ? null : rows[editingIndex]
    const nextRow = { ...formValues }

    if (resourceKey === 'classes') {
      const previousClass = previousRow
        ? classes.find((classRecord) => classRecord.name === previousRow.Class)
        : undefined
      const classRecord: ClassRecord = previousClass
        ? {
          ...previousClass,
          name: formValues.Class ?? previousClass.name,
          level: formValues.Level ?? previousClass.level,
          teacherId: teachersData.find((teacher) => teacher.name === formValues['Class Teacher'])?.employeeId ?? '',
          classTeacher: formValues['Class Teacher'] ?? previousClass.classTeacher,
          status: formValues.Status === 'Pending' ? 'Pending' : 'Active',
        }
        : {
          id: `class-${Date.now()}`,
          name: formValues.Class ?? '',
          level: formValues.Level ?? '',
          teacherId: teachersData.find((teacher) => teacher.name === formValues['Class Teacher'])?.employeeId ?? '',
          classTeacher: formValues['Class Teacher'] ?? '',
          classLeader: '',
          subjects: [],
          status: formValues.Status === 'Pending' ? 'Pending' : 'Active',
          students: [],
        }
      saveClass(classRecord)
      nextRow.Class = classRecord.name
      nextRow.Students = String(classRecord.students.length)
    }

    if (resourceKey === 'students') {
      const previousStudent = previousRow
        ? students.find((student) => student.studentId === previousRow['Student ID'])
        : undefined
      const assignedClass = classes.find((classRecord) => classRecord.name === formValues.Class)
      const nextId = previousStudent?.studentId ?? `STU-${students.reduce((max, student) => {
        const number = Number(student.studentId.match(/\d+$/)?.[0] ?? 0)
        return Math.max(max, number)
      }, 0) + 1}`
      const student: StudentRecord = {
        name: formValues.Student ?? '',
        studentId: nextId,
        rollNumber: previousStudent?.rollNumber ?? (assignedClass
          ? `${assignedClass.id.replace(/^class-/, '').replace(/-/g, '').toUpperCase()}-${String(assignedClass.students.length + 1).padStart(3, '0')}`
          : nextId),
        program: formValues.Program ?? '',
        classId: assignedClass?.id ?? '',
        streamId: previousStudent?.streamId ?? '',
        joinedDate: formValues.Joined ?? '',
        status: formValues.Status === 'Pending' ? 'Pending' : 'Active',
        profilePic: previousStudent?.profilePic ?? '',
        email: previousStudent?.email ?? '',
        phone: previousStudent?.phone ?? '',
        previousResult: previousStudent?.previousResult ?? 'No previous results yet.',
        attendance: previousStudent?.attendance,
        remarks: previousStudent?.remarks ?? 'No remarks added yet.',
        subjects: previousStudent?.subjects ?? assignedClass?.subjects ?? [],
      }
      saveStudent(student)
      nextRow.Student = student.name
      nextRow['Student ID'] = student.studentId
      nextRow.Class = assignedClass?.name ?? ''
    }

    if (editingIndex === null) {
      setRows((current) => [nextRow, ...current])
    } else {
      setRows((current) => current.map((row, index) => index === editingIndex ? { ...row, ...nextRow } : row))
    }

    setModalOpen(false)
  }

  const deleteRecord = (index: number) => {
    const recordName = rows[index][editableColumns[0]] || 'this record'
    setDeleteTarget({ index, name: recordName })
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    const targetRow = rows[deleteTarget.index]
    if (resourceKey === 'students' && targetRow?.['Student ID']) deleteStudent(targetRow['Student ID'])
    if (resourceKey === 'classes') {
      const classRecord = classes.find((record) => record.name === targetRow?.Class)
      if (classRecord) deleteClass(classRecord.id)
    }
    setRows((current) => current.filter((_, rowIndex) => rowIndex !== deleteTarget.index))
    setToast(`${singularResourceNames[resourceKey]} deleted`)
    setDeleteTarget(null)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
  }, [])

  useEffect(() => {
    if (!selectedStudent && !selectedTeacher) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (selectedTeacher) setSelectedTeacher(null)
      else setSelectedStudent(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedStudent, selectedTeacher])

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400"><span>Admin Portal</span><ChevronRight size={13} /><span>{heading}</span></div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{heading}</h2>
          <p className="mt-1.5 text-sm text-slate-500">{config.description}</p>
        </div>
        <button type="button" onClick={openAddModal} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:brightness-105">
          <Plus size={17} /> {config.addLabel}
        </button>
      </div>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {config.stats.map((stat) => (
          <article key={stat.label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className={`block h-1 ${statTones[stat.tone].accent}`} />
            <div className="p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-2"><p className="text-xs font-medium text-slate-500">{stat.label}</p><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${statTones[stat.tone].classes}`}><StatIcon icon={statTones[stat.tone].icon} /></span></div>
              <p className="text-2xl font-bold tracking-tight text-slate-800">{stat.value}</p>
              <p className="mt-1.5 text-[10px] text-slate-400">{stat.change}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div><h3 className="text-sm font-bold text-slate-800">All {config.title}</h3><p className="mt-1 text-xs text-slate-400">{filteredRows.length} records found</p></div>
          <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[260px]">
            <Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} className="w-full border-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50/80">
              <tr>{config.columns.map((column) => <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>)}<th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => {
                const index = rows.indexOf(row)
                return (
                  <tr key={`${row[editableColumns[0]]}-${index}`} className="transition hover:bg-slate-50/70">
                    {config.columns.map((column) => {
                      const value = row[column] || '—'
                      const linkedClass = classes.find((classRecord) => classRecord.name === value)
                      const teacherDetails = findTeacherProfile(value, classes)
                      const studentProfile = findStudentProfile(value, students, classes)
                      return (
                        <td key={column} className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                          {column.toLowerCase() === 'status'
                            ? <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusClass(row[column] ?? '')}`}>{row[column]}</span>
                            : studentProfile
                              ? <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedStudent(studentProfile) }} className="cursor-pointer font-semibold text-slate-800 transition hover:text-blue-400 hover:underline focus-visible:outline-2 focus-visible:outline-blue-500">{value}</button>
                            : teacherDetails
                              ? <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedTeacher(teacherDetails) }} className="cursor-pointer font-semibold text-slate-800 transition hover:text-blue-400 hover:underline focus-visible:outline-2 focus-visible:outline-blue-500">{value}</button>
                            : linkedClass
                              ? <Link to={`/admin/education/classes/${linkedClass.id}`} className="font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                              : <span className={column === editableColumns[0] ? 'font-semibold text-slate-800' : ''}>{value}</span>}
                        </td>
                      )
                    })}
                    <td className="whitespace-nowrap px-5 py-4 text-right">
                      <div className="inline-flex gap-1">
                        <button type="button" onClick={() => openEditModal(index)} aria-label={`Edit ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"><Edit2 size={15} /></button>
                        <button type="button" onClick={() => deleteRecord(index)} aria-label={`Delete ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filteredRows.length === 0 && <tr><td colSpan={config.columns.length + 1} className="px-5 py-12 text-center text-sm text-slate-400">No matching records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}>
          <form onSubmit={saveRecord} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-start justify-between"><div><h3 className="text-lg font-bold text-slate-900">{editingIndex === null ? config.addLabel : `Edit ${singularResourceNames[resourceKey]}`}</h3><p className="mt-1 text-xs text-slate-500">Enter the details below to save this record.</p></div><button type="button" aria-label="Close dialog" onClick={() => setModalOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={17} /></button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {editableColumns.map((column) => (
                <label key={column} className="grid gap-1.5 text-xs font-semibold text-slate-600">
                  {column}
                  {resourceKey === 'students' && column === 'Class'
                    ? <select value={formValues.Class ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, Class: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Unassigned</option>{classes.map((classRecord) => <option key={classRecord.id} value={classRecord.name}>{classRecord.name}</option>)}</select>
                    : resourceKey === 'classes' && column === 'Class Teacher'
                      ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select teacher</option>{teachersData.map((teacher) => <option key={teacher.employeeId} value={teacher.name}>{teacher.name}</option>)}</select>
                    : column.toLowerCase() === 'status'
                      ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select status</option>{(resourceKey === 'students' || resourceKey === 'classes' ? ['Active', 'Pending'] : ['Active', 'Pending', 'Completed', 'Scheduled', 'Published', 'Paid', 'Draft']).map((status) => <option key={status}>{status}</option>)}</select>
                      : <input required={column === editableColumns[0]} value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />}
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={() => setModalOpen(false)} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white">{editingIndex === null ? 'Create record' : 'Save changes'}</button></div>
          </form>
        </div>
      )}
      <ConfirmDeleteModal
        open={deleteTarget !== null}
        title={`Delete ${singularResourceNames[resourceKey]}?`}
        itemName={deleteTarget?.name ?? ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
      {selectedStudent && (
        <StudentDetailsModal
          student={selectedStudent}
          classRecord={selectedStudentClass}
          onClose={() => setSelectedStudent(null)}
          onTeacherClick={(teacher) => setSelectedTeacher(findTeacherProfile(teacher.name, classes) ?? teacher)}
        />
      )}
      {selectedTeacher && (
        <TeacherDetailsModal
          teacher={selectedTeacher}
          onClose={() => setSelectedTeacher(null)}
        />
      )}
      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-5 right-5 z-[80] rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}

function StatIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon size={15} />
}
