import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, ChevronRight, Clock3, Edit2, GraduationCap, Plus, Search, Trash2, UserPlus, Users, X, type LucideIcon } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import ConfirmDeleteModal from '../../components/ConfirmDeleteModal'
import { useAuth } from '../../app/providers/AuthProvider'
import { useAdminAcademicData } from '../../app/providers/AdminAcademicDataContext'
import { useDegreeData } from '../../app/providers/DegreeDataContext'
import { useSubjectData } from '../../app/providers/SubjectDataContext'
import { useTopicData } from '../../app/providers/TopicDataContext'
import {
  establishmentAcademicYear,
  formatAcademicDate,
  getAcademicTerms,
  getCurrentAcademicYearStart,
} from '../../data/academicCalendar'
import { classesData } from '../../data/classesData'
import type { ClassRecord } from '../../data/classesData'
import { studentsData, type StudentRecord } from '../../data/studentsData'
import { teachersData } from '../../data/teachersData'
import type { DegreeRecord, DegreeSubject, DegreeStatus } from '../../data/degreesData'
import type { SubjectRecord } from '../../data/subjectsData'
import type { TopicRecord } from '../../data/topicsData'
import StudentDetailsModal from './Students/StudentDetailsModal'
import TeacherDetailsModal from './Teachers/TeacherDetailsModal'

type ResourceConfig = {
  title: string
  description: string
  addLabel: string
  columns: string[]
  formFields?: string[]
  stats: Array<{ label: string; value: string; change: string; tone: string }>
  rows: Array<Record<string, string>>
}

const resourceConfigs = {
  academicYears: {
    title: 'Academic Years',
    description: 'Organize semesters and academic calendars for your institution.',
    addLabel: 'Add Academic Year',
    columns: ['Academic Year', 'Term', 'Students', 'Start Date', 'Status'],
    stats: [{ label: 'Academic Years', value: '0', change: 'Since establishment', tone: 'blue' }, { label: 'Active Terms', value: '0', change: 'Currently running', tone: 'green' }, { label: 'Enrolled Students', value: '2,480', change: '+12.8% this term', tone: 'purple' }, { label: 'Upcoming Starts', value: '0', change: 'Within 12 months', tone: 'amber' }],
    rows: [],
  },
  classes: {
    title: 'Classes',
    description: 'Manage class groups, levels, and assigned instructors.',
    addLabel: 'Add Class',
    columns: ['Class', 'Level', 'Students', 'Capacity', 'Occupancy', 'Class Teacher', 'Status'],
    stats: [{ label: 'Total Classes', value: '48', change: '+4 this term', tone: 'blue' }, { label: 'Active Classes', value: '42', change: 'Across 6 levels', tone: 'green' }, { label: 'Average Size', value: '26', change: 'Students per class', tone: 'purple' }, { label: 'Unassigned', value: '3', change: 'Needs a teacher', tone: 'amber' }],
    rows: classesData.map((classRecord) => ({
      Class: classRecord.name,
      Level: classRecord.level,
      Students: String(classRecord.students.length),
      Capacity: String(classRecord.capacity ?? 40),
      Occupancy: `${getClassOccupancy(classRecord)}%`,
      'Class Teacher': classRecord.classTeacher,
      Status: classRecord.status,
    })),
  },
  degrees: {
    title: 'Degrees',
    description: 'Create and maintain degree programs offered by your institution.',
    addLabel: 'Add Degree',
    columns: ['Degree', 'Code', 'Department', 'Education Type', 'Duration', 'Credits', 'Students', 'Coordinator', 'Status'],
    formFields: ['Degree', 'Code', 'Department', 'Education Type', 'Duration (Years)', 'Semesters', 'Intake', 'Credits', 'Eligibility', 'Coordinator', 'Subjects', 'Status'],
    stats: [{ label: 'Total Programs', value: '0', change: 'All degrees', tone: 'blue' }, { label: 'Active Programs', value: '0', change: 'Currently enrolling', tone: 'green' }, { label: 'Students Enrolled', value: '0', change: 'Across active degrees', tone: 'purple' }, { label: 'Pending Review', value: '0', change: 'Awaiting approval', tone: 'amber' }],
    rows: [],
  },
  educationTypes: {
    title: 'Education Types',
    description: 'Set up the education categories used to organize programs.',
    addLabel: 'Add Education Type',
    columns: ['Education Type', 'Description', 'Programs', 'Status'],
    formFields: ['Education Type', 'Description', 'Status'],
    stats: [{ label: 'Education Types', value: '0', change: 'All categories', tone: 'blue' }, { label: 'Undergraduate', value: '0', change: 'Active degree programs', tone: 'green' }, { label: 'Postgraduate', value: '0', change: 'Active degree programs', tone: 'purple' }, { label: 'Other Types', value: '0', change: 'Diploma, certificate & other programs', tone: 'amber' }],
    rows: [],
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
    formFields: ['Subject', 'Code', 'Stream', 'Credits', 'Semester', 'Internal Marks', 'External Marks', 'Curriculum', 'Status'],
    stats: [{ label: 'Total Subjects', value: '0', change: 'All subjects', tone: 'blue' }, { label: 'Active Subjects', value: '0', change: 'Currently taught', tone: 'green' }, { label: 'Topics', value: '0', change: 'Across all subjects', tone: 'purple' }, { label: 'Draft Subjects', value: '0', change: 'Ready for review', tone: 'amber' }],
    rows: [],
  },
  topics: {
    title: 'Topics',
    description: 'Build a clear learning structure with subject topics and resources.',
    addLabel: 'Add Topic',
    columns: ['Topic', 'Subject', 'Class', 'Resources', 'Status'],
    formFields: ['Topic', 'Subject', 'Unit', 'Class', 'Semester', 'Assigned Teacher', 'Subtopics', 'Learning Content', 'Status'],
    stats: [{ label: 'Total Topics', value: '0', change: 'All topic records', tone: 'blue' }, { label: 'Published', value: '0', change: 'Available to students', tone: 'green' }, { label: 'Learning Resources', value: '0', change: 'Attached learning materials', tone: 'purple' }, { label: 'Draft Topics', value: '0', change: 'Ready for review', tone: 'amber' }],
    rows: [],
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

function StatCardContent({ stat }: { stat: ResourceConfig['stats'][number] }) {
  return (
    <>
      <span className={`block h-1 ${statTones[stat.tone].accent}`} />
      <div className="p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500">{stat.label}</p>
          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${statTones[stat.tone].classes}`}>
            <StatIcon icon={statTones[stat.tone].icon} />
          </span>
        </div>
        <p className="text-2xl font-bold tracking-tight text-slate-800">{stat.value}</p>
        <p className="mt-1.5 text-[10px] text-slate-400">{stat.change}</p>
      </div>
    </>
  )
}
function statusClass(status: string) {
  const normalized = status.toLowerCase()
  if (['active', 'approved', 'enrolled', 'paid', 'completed', 'published', 'sent'].includes(normalized)) return 'bg-emerald-50 text-emerald-700'
  if (['pending', 'preparing', 'upcoming', 'scheduled', 'draft'].includes(normalized)) return 'bg-amber-50 text-amber-700'
  if (['cancelled', 'failed', 'rejected'].includes(normalized)) return 'bg-rose-50 text-rose-700'
  return 'bg-slate-100 text-slate-600'
}

function hasInChargeTeacher(classRecord: ClassRecord) {
  return Boolean(classRecord.teacherId?.trim() || classRecord.classTeacher.trim())
}

function getClassCapacity(classRecord: ClassRecord) {
  return classRecord.capacity && classRecord.capacity > 0 ? classRecord.capacity : 40
}

function getClassOccupancy(classRecord: ClassRecord) {
  return Math.round((classRecord.students.length / getClassCapacity(classRecord)) * 100)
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

function getDegreeRow(degree: DegreeRecord, students: StudentRecord[]) {
  const enrolledCount = students.filter((student) => (
    student.program === degree.name && student.status === 'Active'
  )).length
  return {
    'Degree ID': degree.id,
    Degree: degree.name,
    Code: degree.code,
    Department: degree.department,
    'Education Type': degree.educationType,
    Duration: `${degree.durationYears} years`,
    'Duration (Years)': String(degree.durationYears),
    Semesters: String(degree.semesters),
    Intake: String(degree.intake),
    Credits: String(degree.totalCredits),
    Eligibility: degree.eligibility,
    Coordinator: degree.coordinatorName,
    Subjects: degree.subjects.map((subject) => subject.name).join(', '),
    Students: String(enrolledCount),
    Status: degree.status,
  }
}

function getEducationTypeRow(
  educationType: { id: string; name: string; description: string; status: string },
  degrees: DegreeRecord[],
) {
  return {
    'Education Type ID': educationType.id,
    'Education Type': educationType.name,
    Description: educationType.description,
    Programs: String(degrees.filter((degree) => degree.educationType === educationType.name).length),
    Status: educationType.status,
  }
}

function getSubjectRow(subject: SubjectRecord) {
  return {
    'Subject ID': subject.id,
    Subject: subject.name,
    Code: subject.code,
    Stream: subject.stream,
    Topics: '0',
    Credits: String(subject.credits),
    Semester: String(subject.semester),
    'Internal Marks': String(subject.internalMarks),
    'External Marks': String(subject.externalMarks),
    Curriculum: subject.curriculum,
    Status: subject.status,
  }
}

function getTopicRow(
  topic: TopicRecord,
  subjects: SubjectRecord[],
  classes: ClassRecord[],
  teachers: typeof teachersData,
) {
  return {
    'Topic ID': topic.id,
    Topic: topic.name,
    'Subject ID': topic.subjectId,
    Subject: subjects.find((subject) => subject.id === topic.subjectId)?.name ?? 'Unknown subject',
    Unit: topic.unit,
    'Class ID': topic.classId,
    Class: classes.find((classRecord) => classRecord.id === topic.classId)?.name ?? 'Unassigned',
    Semester: String(topic.semester),
    'Assigned Teacher ID': topic.teacherId,
    'Assigned Teacher': teachers.find((teacher) => teacher.employeeId === topic.teacherId)?.name ?? 'Unassigned',
    Subtopics: topic.subtopics.join(', '),
    'Learning Content': topic.learningContent,
    Resources: String(topic.resources.length),
    Status: topic.status,
  }
}

function getDegreeSubjects(value: string, previous: DegreeSubject[], code: string, semesterCount: number) {
  const names = [...new Set(value.split(',').map((subject) => subject.trim()).filter(Boolean))]
  const codePrefix = code.split('-')[0] || 'SUB'
  const normalizedSemesterCount = Math.max(1, semesterCount)
  return names.map((name, index) => {
    const existing = previous.find((subject) => subject.name === name)
    return {
      name,
      code: existing?.code ?? `${codePrefix}-${String(index + 1).padStart(3, '0')}`,
      semester: existing?.semester ?? Math.min(normalizedSemesterCount, index + 1),
      credits: existing?.credits ?? 3,
    }
  })
}

function positiveInteger(value: string, fallback: number) {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback
}

function getAcademicYearPath(value: string) {
  const yearParts = value.match(/\d{4}/g)
  return `/admin/education/academic-years/${yearParts?.join('-') ?? encodeURIComponent(value)}`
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
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user } = useAuth()
  const config: ResourceConfig = resourceConfigs[resourceKey]
  const { classes, students, saveClass, deleteClass, saveStudent, deleteStudent } = useAdminAcademicData()
  const {
    degrees,
    educationTypes,
    saveDegree,
    deleteDegree,
    saveEducationType,
    deleteEducationType,
  } = useDegreeData()
  const { subjects, saveSubject, deleteSubject } = useSubjectData()
  const { topics, saveTopic, deleteTopic } = useTopicData()
  const today = new Date()
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const upcomingLimit = new Date(todayStart)
  upcomingLimit.setFullYear(upcomingLimit.getFullYear() + 1)
  const academicTerms = getAcademicTerms(today)
  const activeTerms = academicTerms.filter((term) => term.status === 'Active')
  const upcomingTerms = academicTerms.filter((term) => (
    term.status === 'Preparing' && term.startDate <= upcomingLimit
  ))
  const sourceRows = resourceKey === 'academicYears'
    ? academicTerms
      .filter((term) => term.academicYearStart <= getCurrentAcademicYearStart(today))
      .map((term) => ({
        'Academic Year': term.academicYear,
        Term: term.label,
        Students: '—',
        'Start Date': formatAcademicDate(term.startDate),
        Status: term.status,
      }))
    : resourceKey === 'degrees'
      ? degrees.map((degree) => getDegreeRow(degree, students))
      : resourceKey === 'educationTypes'
        ? educationTypes.map((educationType) => getEducationTypeRow(educationType, degrees))
      : resourceKey === 'subjects'
        ? subjects.map((subject) => ({
          ...getSubjectRow(subject),
          Topics: String(topics.filter((topic) => topic.subjectId === subject.id).length),
        }))
      : resourceKey === 'topics'
        ? topics.map((topic) => getTopicRow(topic, subjects, classes, teachersData))
    : resourceKey === 'enrollments'
      ? (initialRows ?? config.rows).map((row) => ({
        ...row,
        Status: row.Status === 'Approved' ? 'Enrolled' : row.Status,
      }))
    : resourceKey === 'students'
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
        Capacity: String(getClassCapacity(classRecord)),
        Occupancy: `${getClassOccupancy(classRecord)}%`,
        'Class Teacher': classRecord.classTeacher,
        Status: classRecord.status,
      }))
      : initialRows ?? config.rows
  const formFields = config.formFields ?? config.columns
  const editableColumns = formFields.filter((column) => (
    column.toLowerCase() !== 'id'
    && !(resourceKey === 'students' && column === 'Student ID')
    && !(resourceKey === 'classes' && column === 'Students')
    && !(resourceKey === 'classes' && column === 'Occupancy')
  ))
  const [rows, setRows] = useState<Array<Record<string, string>>>(sourceRows)
  const [search, setSearch] = useState('')
  const [classTableFilter, setClassTableFilter] = useState<'all' | 'active' | 'unassigned'>('all')
  const [degreeTableFilter, setDegreeTableFilter] = useState<'all' | 'active' | 'pending'>('all')
  const [educationTypeTableFilter, setEducationTypeTableFilter] = useState<'all' | 'undergraduate' | 'postgraduate' | 'other'>('all')
  const [subjectTableFilter, setSubjectTableFilter] = useState<'all' | 'active' | 'draft'>('all')
  const [topicTableFilter, setTopicTableFilter] = useState<'all' | 'published' | 'resources' | 'draft'>('all')
  const [modalOpen, setModalOpen] = useState(Boolean(initialAction))
  const [editingIndex, setEditingIndex] = useState<number | null>(initialAction === 'edit' ? 0 : null)
  const [formValues, setFormValues] = useState<Record<string, string>>(() => (
    initialAction === 'edit'
      ? { ...(sourceRows[0] ?? {}) }
      : Object.fromEntries(formFields.map((column, index) => [
        column,
        index === formFields.length - 1 && column.toLowerCase() === 'status'
          ? resourceKey === 'enrollments' ? 'Enrolled' : resourceKey === 'degrees' ? 'Pending' : 'Active'
          : '',
      ]))
  ))
  const [deleteTarget, setDeleteTarget] = useState<{ index: number; name: string } | null>(null)
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null)
  const [selectedTeacher, setSelectedTeacher] = useState<(typeof teachersData)[number] | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)
  const statusFilter = resourceKey === 'enrollments' ? searchParams.get('status') ?? 'all' : 'all'
  const degreeFilter = resourceKey === 'enrollments' ? searchParams.get('degree') ?? 'all' : 'all'
  const topicSubjectFilter = resourceKey === 'topics' ? searchParams.get('subject') ?? 'all' : 'all'
  const selectedStudentClass = selectedStudent
    ? classes.find((classRecord) => classRecord.id === selectedStudent.classId) ?? null
    : null

  const filteredRows = useMemo(
    () => rows.filter((row) => {
      const matchesSearch = Object.values(row).some((value) => value.toLowerCase().includes(search.trim().toLowerCase()))
      const rowStatus = row.Status?.toLowerCase() ?? ''
      const matchesStatus = statusFilter === 'all'
        || (statusFilter.toLowerCase() === 'enrolled' && ['approved', 'enrolled'].includes(rowStatus))
        || rowStatus === statusFilter.toLowerCase()
      const selectedDegree = degreeFilter === 'all'
        ? undefined
        : degrees.find((degree) => degree.id === degreeFilter)
      const matchesDegree = resourceKey !== 'enrollments'
        || degreeFilter === 'all'
        || (selectedDegree !== undefined && row.Program === selectedDegree.name)
      const classRecord = resourceKey === 'classes' ? classes.find((record) => record.name === row.Class) : undefined
      const matchesClassFilter = resourceKey !== 'classes'
        || classTableFilter === 'all'
        || (classTableFilter === 'active' && row.Status === 'Active')
        || (classTableFilter === 'unassigned' && classRecord !== undefined && !hasInChargeTeacher(classRecord))
      const matchesDegreeCardFilter = resourceKey !== 'degrees'
        || degreeTableFilter === 'all'
        || (degreeTableFilter === 'active' && row.Status === 'Active')
        || (degreeTableFilter === 'pending' && row.Status === 'Pending')
      const educationTypeName = row['Education Type'] ?? ''
      const matchesEducationTypeFilter = resourceKey !== 'educationTypes'
        || educationTypeTableFilter === 'all'
        || (educationTypeTableFilter === 'undergraduate' && educationTypeName === 'Undergraduate')
        || (educationTypeTableFilter === 'postgraduate' && educationTypeName === 'Postgraduate')
        || (educationTypeTableFilter === 'other' && !['Undergraduate', 'Postgraduate'].includes(educationTypeName))
      const matchesSubjectFilter = resourceKey !== 'subjects'
        || subjectTableFilter === 'all'
        || (subjectTableFilter === 'active' && row.Status === 'Active')
        || (subjectTableFilter === 'draft' && row.Status === 'Draft')
      const matchesTopicFilter = resourceKey !== 'topics'
        || topicTableFilter === 'all'
        || (topicTableFilter === 'published' && row.Status === 'Published')
        || (topicTableFilter === 'draft' && row.Status === 'Draft')
        || (topicTableFilter === 'resources' && Number(row.Resources) > 0)
      const matchesTopicSubject = resourceKey !== 'topics'
        || topicSubjectFilter === 'all'
        || row['Subject ID'] === topicSubjectFilter
      return matchesSearch && matchesStatus && matchesDegree && matchesClassFilter && matchesDegreeCardFilter && matchesEducationTypeFilter && matchesSubjectFilter && matchesTopicFilter && matchesTopicSubject
    }),
    [classes, classTableFilter, degreeFilter, degreeTableFilter, degrees, educationTypeTableFilter, resourceKey, rows, search, statusFilter, subjectTableFilter, topicSubjectFilter, topicTableFilter],
  )
  const stats = resourceKey === 'academicYears'
    ? config.stats.map((stat) => {
      if (stat.label === 'Academic Years') {
        return {
          ...stat,
          value: String(Math.max(0, getCurrentAcademicYearStart(today) - establishmentAcademicYear + 1)),
          change: `Since ${establishmentAcademicYear} – ${establishmentAcademicYear + 1}`,
        }
      }
      if (stat.label === 'Active Terms') {
        return { ...stat, value: String(activeTerms.length), change: 'Currently running' }
      }
      if (stat.label === 'Upcoming Starts') {
        return { ...stat, value: String(upcomingTerms.length), change: 'Within 12 months' }
      }
      return stat
    })
    : config.stats
  const educationTypeStats = resourceKey === 'educationTypes'
    ? config.stats.map((stat) => {
      if (stat.label === 'Education Types') {
        return { ...stat, value: String(educationTypes.length), change: 'All education categories' }
      }
      if (stat.label === 'Undergraduate' || stat.label === 'Postgraduate') {
        const activePrograms = degrees.filter((degree) => (
          degree.educationType === stat.label && degree.status === 'Active'
        )).length
        return { ...stat, value: String(activePrograms), change: 'Active degree programs' }
      }
      if (stat.label === 'Other Types') {
        const otherPrograms = degrees.filter((degree) => !['Undergraduate', 'Postgraduate'].includes(degree.educationType)).length
        const otherCategories = educationTypes.filter((type) => !['Undergraduate', 'Postgraduate'].includes(type.name)).length
        return {
          ...stat,
          value: String(otherPrograms),
          change: `${otherCategories} categories · diploma, certificate & other`,
        }
      }
      return stat
    })
    : stats
  const subjectStats = resourceKey === 'subjects'
    ? config.stats.map((stat) => {
      if (stat.label === 'Total Subjects') {
        return { ...stat, value: String(subjects.length), change: 'All subject records' }
      }
      if (stat.label === 'Active Subjects') {
        return {
          ...stat,
          value: String(subjects.filter((subject) => subject.status === 'Active').length),
          change: 'Currently published',
        }
      }
      if (stat.label === 'Topics') {
        return {
          ...stat,
          value: String(topics.filter((topic) => subjects.some((subject) => subject.id === topic.subjectId)).length),
          change: 'Topics linked by subject record',
        }
      }
      if (stat.label === 'Draft Subjects') {
        return {
          ...stat,
          value: String(subjects.filter((subject) => subject.status === 'Draft').length),
          change: 'Unpublished · ready for review',
        }
      }
      return stat
    })
    : stats
  const topicStats = resourceKey === 'topics'
    ? config.stats.map((stat) => {
      const selectedTopics = topicSubjectFilter === 'all'
        ? topics
        : topics.filter((topic) => topic.subjectId === topicSubjectFilter)
      if (stat.label === 'Total Topics') {
        return { ...stat, value: String(selectedTopics.length), change: 'All topic records' }
      }
      if (stat.label === 'Published') {
        return { ...stat, value: String(selectedTopics.filter((topic) => topic.status === 'Published').length), change: 'Published for students' }
      }
      if (stat.label === 'Learning Resources') {
        const resourceCount = selectedTopics.reduce((total, topic) => total + topic.resources.length, 0)
        return { ...stat, value: String(resourceCount), change: 'Attached learning materials' }
      }
      if (stat.label === 'Draft Topics') {
        return { ...stat, value: String(selectedTopics.filter((topic) => topic.status === 'Draft').length), change: 'Unpublished · ready for review' }
      }
      return stat
    })
    : stats
  const classStats = resourceKey === 'classes'
    ? config.stats.map((stat) => {
      if (stat.label === 'Total Classes') {
        return { ...stat, value: String(classes.length), change: 'All class records' }
      }
      if (stat.label === 'Active Classes') {
        return {
          ...stat,
          value: String(classes.filter((classRecord) => classRecord.status === 'Active').length),
          change: 'Currently active',
        }
      }
      if (stat.label === 'Average Size') {
        const totalStudents = classes.reduce((total, classRecord) => total + classRecord.students.length, 0)
        const totalCapacity = classes.reduce((total, classRecord) => total + getClassCapacity(classRecord), 0)
        const averageSize = classes.length ? Math.round(totalStudents / classes.length) : 0
        const averageOccupancy = totalCapacity ? Math.round((totalStudents / totalCapacity) * 100) : 0
        return {
          ...stat,
          value: String(averageSize),
          change: `${averageOccupancy}% average occupancy · class-wise capacity below`,
        }
      }
      if (stat.label === 'Unassigned') {
        return {
          ...stat,
          value: String(classes.filter((classRecord) => !hasInChargeTeacher(classRecord)).length),
          change: 'Classes without an in-charge teacher',
        }
      }
      return stat
    })
    : stats
  const degreeStats = resourceKey === 'degrees'
    ? config.stats.map((stat) => {
      if (stat.label === 'Total Programs') {
        return { ...stat, value: String(degrees.length), change: 'All degree records' }
      }
      if (stat.label === 'Active Programs') {
        return {
          ...stat,
          value: String(degrees.filter((degree) => degree.status === 'Active').length),
          change: 'Active degrees',
        }
      }
      if (stat.label === 'Students Enrolled') {
        const enrolledStudents = students.filter((student) => (
          student.status === 'Active' && degrees.some((degree) => degree.name === student.program)
        ))
        return { ...stat, value: String(enrolledStudents.length), change: 'Filterable by degree' }
      }
      if (stat.label === 'Pending Review') {
        return {
          ...stat,
          value: String(degrees.filter((degree) => degree.status === 'Pending').length),
          change: 'Awaiting approval',
        }
      }
      return stat
    })
    : stats
  const displayStats = resourceKey === 'degrees'
    ? degreeStats
    : resourceKey === 'classes'
      ? classStats
      : resourceKey === 'educationTypes'
        ? educationTypeStats
        : resourceKey === 'subjects'
          ? subjectStats
          : resourceKey === 'topics'
            ? topicStats
            : stats
  const canApprove = user?.role === 'admin'
  const canApproveDegreeRows = resourceKey === 'degrees' && canApprove
  const unassignedClasses = resourceKey === 'classes'
    ? classes.filter((classRecord) => !hasInChargeTeacher(classRecord))
    : []
  const heading = pageTitle ?? config.title
  const activeTermForCard = activeTerms[0] ?? upcomingTerms[0]
  const activeTermPath = activeTermForCard
    ? `/admin/education/academic-years/${activeTermForCard.value}?${new URLSearchParams({ semester: activeTermForCard.label })}`
    : '/admin/education/academic-years/all-years'

  const openAddModal = () => {
    setEditingIndex(null)
    const values = Object.fromEntries(editableColumns.map((column, index) => [
      column,
      index === editableColumns.length - 1 && column.toLowerCase() === 'status'
        ? resourceKey === 'enrollments' ? 'Enrolled' : resourceKey === 'degrees' ? 'Pending' : 'Active'
        : '',
    ]))
    if (resourceKey === 'students') values.Class = classes[0]?.name ?? ''
    if (resourceKey === 'classes') values.Capacity = '40'
    if (resourceKey === 'subjects') {
      values.Credits = '3'
      values.Semester = '1'
      values['Internal Marks'] = '40'
      values['External Marks'] = '60'
      values.Status = 'Draft'
    }
    if (resourceKey === 'topics') {
      values.Subject = topicSubjectFilter !== 'all' ? topicSubjectFilter : subjects[0]?.id ?? ''
      values.Semester = String(subjects.find((subject) => subject.id === values.Subject)?.semester ?? 1)
      values.Status = 'Draft'
    }
    setFormValues(values)
    setModalOpen(true)
  }

  const openEditModal = (index: number) => {
    setEditingIndex(index)
    const values = { ...rows[index] }
    if (resourceKey === 'topics') {
      values.Subject = rows[index]['Subject ID'] ?? ''
      values.Class = rows[index]['Class ID'] ?? ''
      values['Assigned Teacher'] = rows[index]['Assigned Teacher ID'] ?? ''
    }
    setFormValues(values)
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
      const requestedCapacity = Number(formValues.Capacity)
      const capacity = Number.isFinite(requestedCapacity) && requestedCapacity > 0
        ? Math.floor(requestedCapacity)
        : previousClass?.capacity ?? 40
      const classRecord: ClassRecord = previousClass
        ? {
          ...previousClass,
          name: formValues.Class ?? previousClass.name,
          level: formValues.Level ?? previousClass.level,
          capacity,
          teacherId: teachersData.find((teacher) => teacher.name === formValues['Class Teacher'])?.employeeId ?? '',
          classTeacher: formValues['Class Teacher'] ?? previousClass.classTeacher,
          status: formValues.Status === 'Pending' ? 'Pending' : 'Active',
        }
        : {
          id: `class-${Date.now()}`,
          name: formValues.Class ?? '',
          level: formValues.Level ?? '',
          capacity,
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
      nextRow.Capacity = String(capacity)
      nextRow.Occupancy = `${getClassOccupancy(classRecord)}%`
    }

    if (resourceKey === 'degrees') {
      const previousDegree = degrees.find((degree) => degree.id === previousRow?.['Degree ID'])
      const coordinator = teachersData.find((teacher) => teacher.name === formValues.Coordinator)
      const semesterCount = positiveInteger(formValues.Semesters ?? '', previousDegree?.semesters ?? 1)
      const degree: DegreeRecord = {
        id: previousDegree?.id ?? `degree-${Date.now()}`,
        name: formValues.Degree?.trim() ?? '',
        code: formValues.Code?.trim() ?? '',
        department: formValues.Department ?? '',
        educationType: formValues['Education Type'] ?? '',
        durationYears: positiveInteger(formValues['Duration (Years)'] ?? '', previousDegree?.durationYears ?? 1),
        semesters: semesterCount,
        intake: positiveInteger(formValues.Intake ?? '', previousDegree?.intake ?? 1),
        totalCredits: positiveInteger(formValues.Credits ?? '', previousDegree?.totalCredits ?? 1),
        eligibility: formValues.Eligibility?.trim() ?? '',
        coordinatorId: coordinator?.employeeId ?? '',
        coordinatorName: coordinator?.name ?? '',
        classIds: previousDegree?.classIds ?? [],
        subjects: getDegreeSubjects(
          formValues.Subjects ?? '',
          previousDegree?.subjects ?? [],
          formValues.Code?.trim() ?? '',
          semesterCount,
        ),
        status: formValues.Status === 'Active'
          ? 'Active'
          : formValues.Status === 'Rejected'
            ? 'Rejected'
            : 'Pending',
      }
      saveDegree(degree)
      Object.assign(nextRow, getDegreeRow(degree, students))
    }

    if (resourceKey === 'educationTypes') {
      const previousType = previousRow
        ? educationTypes.find((educationType) => educationType.id === previousRow['Education Type ID'])
        : undefined
      const educationType = {
        id: previousType?.id ?? `education-type-${Date.now()}`,
        name: formValues['Education Type']?.trim() ?? '',
        description: formValues.Description?.trim() ?? '',
        status: formValues.Status === 'Inactive' ? 'Inactive' as const : 'Active' as const,
      }
      saveEducationType(educationType)
      if (previousType && previousType.name !== educationType.name) {
        degrees
          .filter((degree) => degree.educationType === previousType.name)
          .forEach((degree) => saveDegree({ ...degree, educationType: educationType.name }))
      }
      Object.assign(nextRow, getEducationTypeRow(educationType, degrees))
    }

    if (resourceKey === 'subjects') {
      const previousSubject = previousRow
        ? subjects.find((subject) => subject.id === previousRow['Subject ID'])
        : undefined
      const subject: SubjectRecord = {
        id: previousSubject?.id ?? `subject-${Date.now()}`,
        name: formValues.Subject?.trim() ?? '',
        code: formValues.Code?.trim() ?? '',
        stream: formValues.Stream?.trim() ?? '',
        topics: previousSubject?.topics ?? [],
        credits: positiveInteger(formValues.Credits ?? '', previousSubject?.credits ?? 3),
        semester: positiveInteger(formValues.Semester ?? '', previousSubject?.semester ?? 1),
        internalMarks: positiveInteger(formValues['Internal Marks'] ?? '', previousSubject?.internalMarks ?? 40),
        externalMarks: positiveInteger(formValues['External Marks'] ?? '', previousSubject?.externalMarks ?? 60),
        curriculum: formValues.Curriculum?.trim() ?? '',
        status: formValues.Status === 'Active' ? 'Active' : 'Draft',
      }
      saveSubject(subject)
      if (previousSubject && previousSubject.name !== subject.name) {
        const previousName = previousSubject.name.toLowerCase()
        classes.forEach((classRecord) => {
          const updatedSubjects = classRecord.subjects.map((name) => (
            name.toLowerCase() === previousName ? subject.name : name
          ))
          const teacherAssignments = { ...classRecord.subjectTeachers }
          const previousTeacherKey = Object.keys(teacherAssignments).find((name) => name.toLowerCase() === previousName)
          if (previousTeacherKey) {
            const assignedTeacher = teacherAssignments[previousTeacherKey]
            delete teacherAssignments[previousTeacherKey]
            teacherAssignments[subject.name] = assignedTeacher
          }
          const updatedResults = classRecord.subjectResults?.map((result) => (
            result.subject.toLowerCase() === previousName
              ? { ...result, subject: subject.name }
              : result
          ))
          if (updatedSubjects.some((name, index) => name !== classRecord.subjects[index])
            || previousTeacherKey
            || updatedResults?.some((result, index) => result.subject !== classRecord.subjectResults?.[index]?.subject)) {
            saveClass({
              ...classRecord,
              subjects: updatedSubjects,
              subjectTeachers: teacherAssignments,
              subjectResults: updatedResults,
            })
          }
        })
        degrees.forEach((degree) => {
          const updatedDegreeSubjects = degree.subjects.map((degreeSubject) => (
            degreeSubject.name.toLowerCase() === previousName
              ? { ...degreeSubject, name: subject.name }
              : degreeSubject
          ))
          if (updatedDegreeSubjects.some((degreeSubject, index) => degreeSubject.name !== degree.subjects[index].name)) {
            saveDegree({ ...degree, subjects: updatedDegreeSubjects })
          }
        })
      }
      Object.assign(nextRow, {
        ...getSubjectRow(subject),
        Topics: String(topics.filter((topic) => topic.subjectId === subject.id).length),
      })
    }

    if (resourceKey === 'topics') {
      const previousTopic = previousRow
        ? topics.find((topic) => topic.id === previousRow['Topic ID'])
        : undefined
      const topic: TopicRecord = {
        id: previousTopic?.id ?? `topic-${Date.now()}`,
        name: formValues.Topic?.trim() ?? '',
        subjectId: formValues.Subject ?? '',
        unit: formValues.Unit?.trim() ?? '',
        classId: formValues.Class ?? '',
        semester: positiveInteger(
          formValues.Semester ?? '',
          subjects.find((subject) => subject.id === formValues.Subject)?.semester ?? previousTopic?.semester ?? 1,
        ),
        teacherId: formValues['Assigned Teacher'] ?? '',
        subtopics: [...new Set((formValues.Subtopics ?? '').split(',').map((item) => item.trim()).filter(Boolean))],
        learningContent: formValues['Learning Content']?.trim() ?? '',
        resources: previousTopic?.resources ?? [],
        status: formValues.Status === 'Published' ? 'Published' : 'Draft',
      }
      saveTopic(topic)
      Object.assign(nextRow, getTopicRow(topic, subjects, classes, teachersData))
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

  const setDegreeReviewStatus = (degreeId: string, status: DegreeStatus) => {
    if (user?.role !== 'admin') return
    const degree = degrees.find((record) => record.id === degreeId)
    if (!degree) return
    saveDegree({ ...degree, status })
    setRows((current) => current.map((row) => (
      row['Degree ID'] === degreeId ? { ...row, Status: status } : row
    )))
    setToast(`${degree.name} ${status === 'Active' ? 'approved' : 'rejected'}`)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  const publishSubject = (subjectId: string) => {
    if (!canApprove) return
    const subject = subjects.find((record) => record.id === subjectId)
    if (!subject) return
    const publishedSubject = { ...subject, status: 'Active' as const }
    saveSubject(publishedSubject)
    setRows((current) => current.map((row) => (
      row['Subject ID'] === subjectId
        ? { ...getSubjectRow(publishedSubject), Topics: String(topics.filter((topic) => topic.subjectId === subjectId).length) }
        : row
    )))
    setToast(`${subject.name} published`)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  const publishTopic = (topicId: string) => {
    if (!canApprove) return
    const topic = topics.find((record) => record.id === topicId)
    if (!topic) return
    const publishedTopic = { ...topic, status: 'Published' as const }
    saveTopic(publishedTopic)
    setRows((current) => current.map((row) => (
      row['Topic ID'] === topicId ? getTopicRow(publishedTopic, subjects, classes, teachersData) : row
    )))
    setToast(`${topic.name} published`)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }

  const deleteRecord = (index: number) => {
    const recordName = rows[index][editableColumns[0]] || 'this record'
    setDeleteTarget({ index, name: recordName })
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    const targetRow = rows[deleteTarget.index]
    if (resourceKey === 'students' && targetRow?.['Student ID']) deleteStudent(targetRow['Student ID'])
    if (resourceKey === 'degrees' && targetRow?.['Degree ID']) deleteDegree(targetRow['Degree ID'])
    if (resourceKey === 'subjects' && targetRow?.['Subject ID']) {
      if (topics.some((topic) => topic.subjectId === targetRow['Subject ID'])) {
        setToast('This subject has linked topics and cannot be deleted.')
        setDeleteTarget(null)
        if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
        toastTimer.current = window.setTimeout(() => setToast(null), 2800)
        return
      }
      deleteSubject(targetRow['Subject ID'])
    }
    if (resourceKey === 'topics' && targetRow?.['Topic ID']) deleteTopic(targetRow['Topic ID'])
    if (resourceKey === 'educationTypes' && targetRow?.['Education Type ID']) {
      const educationType = educationTypes.find((record) => record.id === targetRow['Education Type ID'])
      if (educationType && degrees.some((degree) => degree.educationType === educationType.name)) {
        setToast('This education type is used by degree programs and cannot be deleted.')
        setDeleteTarget(null)
        if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
        toastTimer.current = window.setTimeout(() => setToast(null), 2800)
        return
      }
      deleteEducationType(targetRow['Education Type ID'])
    }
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
        {displayStats.map((stat) => {
          const statPath = resourceKey === 'academicYears'
            ? stat.label === 'Academic Years'
              ? '/admin/education/academic-years/all-years'
              : stat.label === 'Active Terms'
                ? activeTermPath
                : stat.label === 'Enrolled Students'
                  ? '/admin/enrollments?status=Enrolled'
                  : undefined
            : resourceKey === 'degrees' && stat.label === 'Students Enrolled'
              ? '/admin/enrollments?status=Enrolled&degree=all'
              : resourceKey === 'subjects' && stat.label === 'Topics'
                ? '/admin/education/topics'
              : undefined
          const classFilter = resourceKey !== 'classes'
            ? undefined
            : stat.label === 'Total Classes'
              ? 'all' as const
              : stat.label === 'Active Classes'
                ? 'active' as const
                : stat.label === 'Unassigned'
                  ? 'unassigned' as const
                  : undefined
          const degreeCardFilter = resourceKey !== 'degrees'
            ? undefined
            : stat.label === 'Total Programs'
              ? 'all' as const
              : stat.label === 'Active Programs'
                ? 'active' as const
                : stat.label === 'Pending Review'
                  ? 'pending' as const
                  : undefined
          const educationTypeCardFilter = resourceKey !== 'educationTypes'
            ? undefined
            : stat.label === 'Education Types'
              ? 'all' as const
              : stat.label === 'Undergraduate'
                ? 'undergraduate' as const
                : stat.label === 'Postgraduate'
                  ? 'postgraduate' as const
                  : 'other' as const
          const subjectCardFilter = resourceKey !== 'subjects'
            ? undefined
            : stat.label === 'Total Subjects'
              ? 'all' as const
              : stat.label === 'Active Subjects'
                ? 'active' as const
                : stat.label === 'Draft Subjects'
                  ? 'draft' as const
                  : undefined
          const topicCardFilter = resourceKey !== 'topics'
            ? undefined
            : stat.label === 'Total Topics'
              ? 'all' as const
              : stat.label === 'Published'
                ? 'published' as const
                : stat.label === 'Learning Resources'
                  ? 'resources' as const
                  : 'draft' as const
          const selected = classFilter !== undefined && classTableFilter === classFilter
          const selectedDegreeFilter = degreeCardFilter !== undefined && degreeTableFilter === degreeCardFilter
          const selectedEducationTypeFilter = educationTypeCardFilter !== undefined && educationTypeTableFilter === educationTypeCardFilter
          const selectedSubjectFilter = subjectCardFilter !== undefined && subjectTableFilter === subjectCardFilter
          const selectedTopicFilter = topicCardFilter !== undefined && topicTableFilter === topicCardFilter
          const className = 'block overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-blue-500'
          if (classFilter !== undefined) {
            return (
              <button
                key={stat.label}
                type="button"
                aria-pressed={selected}
                onClick={() => setClassTableFilter(classFilter)}
                className={`${className} w-full ${selected ? 'ring-2 ring-blue-500' : ''}`}
              >
                <StatCardContent stat={stat} />
              </button>
            )
          }
          if (degreeCardFilter !== undefined) {
            return (
              <button
                key={stat.label}
                type="button"
                aria-pressed={selectedDegreeFilter}
                onClick={() => setDegreeTableFilter(degreeCardFilter)}
                className={`${className} w-full ${selectedDegreeFilter ? 'ring-2 ring-blue-500' : ''}`}
              >
                <StatCardContent stat={stat} />
              </button>
            )
          }
          if (educationTypeCardFilter !== undefined) {
            return (
              <button
                key={stat.label}
                type="button"
                aria-pressed={selectedEducationTypeFilter}
                onClick={() => setEducationTypeTableFilter(educationTypeCardFilter)}
                className={`${className} w-full ${selectedEducationTypeFilter ? 'ring-2 ring-blue-500' : ''}`}
              >
                <StatCardContent stat={stat} />
              </button>
            )
          }
          if (subjectCardFilter !== undefined) {
            return (
              <button
                key={stat.label}
                type="button"
                aria-pressed={selectedSubjectFilter}
                onClick={() => setSubjectTableFilter(subjectCardFilter)}
                className={`${className} w-full ${selectedSubjectFilter ? 'ring-2 ring-blue-500' : ''}`}
              >
                <StatCardContent stat={stat} />
              </button>
            )
          }
          if (topicCardFilter !== undefined) {
            return (
              <button
                key={stat.label}
                type="button"
                aria-pressed={selectedTopicFilter}
                onClick={() => setTopicTableFilter(topicCardFilter)}
                className={`${className} w-full ${selectedTopicFilter ? 'ring-2 ring-blue-500' : ''}`}
              >
                <StatCardContent stat={stat} />
              </button>
            )
          }
          return statPath
            ? <Link key={stat.label} to={statPath} className={className}><StatCardContent stat={stat} /></Link>
            : <article key={stat.label} className={className}><StatCardContent stat={stat} /></article>
        })}
      </section>

      {resourceKey === 'classes' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Unassigned Classes</h3>
              <p className="mt-1 text-xs text-slate-400">Classes without an in-charge teacher</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-700">{unassignedClasses.length} unassigned</span>
          </div>
          {unassignedClasses.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {unassignedClasses.map((classRecord) => {
                const rowIndex = rows.findIndex((row) => row.Class === classRecord.name)
                return (
                  <article key={classRecord.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-800">{classRecord.name}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{classRecord.students.length} students · {classRecord.level}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEditModal(rowIndex)}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-2.5 text-[10px] font-semibold text-white transition hover:bg-blue-700"
                    >
                      <UserPlus size={13} /> Assign Teacher
                    </button>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="rounded-xl bg-slate-50 px-3 py-4 text-xs text-slate-500">All classes currently have an in-charge teacher.</p>
          )}
        </section>
      )}

      {resourceKey === 'academicYears' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Upcoming Starts</h3>
              <p className="mt-1 text-xs text-slate-400">Terms starting within the next 12 months</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-700">{upcomingTerms.length} upcoming</span>
          </div>
          {upcomingTerms.length ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {upcomingTerms.map((term) => (
                <article key={`${term.value}-${term.label}`} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-800">{term.label}</p>
                      <p className="mt-1 text-[11px] text-slate-500">{term.academicYear}</p>
                    </div>
                    <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700">Preparing</span>
                  </div>
                  <p className="mt-3 flex items-center gap-2 text-[11px] font-medium text-slate-600">
                    <CalendarDays size={14} className="text-blue-600" />
                    Starts {formatAcademicDate(term.startDate)}
                  </p>
                  <p className="mt-1 text-[10px] text-slate-400">Preparation in progress</p>
                </article>
              ))}
            </div>
          ) : (
            <p className="rounded-xl bg-slate-50 px-3 py-4 text-xs text-slate-500">No term starts are scheduled in the next 12 months.</p>
          )}
        </section>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              {resourceKey === 'subjects' && subjectTableFilter === 'active'
                ? 'Active Subjects'
                : resourceKey === 'subjects' && subjectTableFilter === 'draft'
                  ? 'Draft Subjects'
                  : resourceKey === 'topics' && topicTableFilter === 'published'
                    ? 'Published Topics'
                    : resourceKey === 'topics' && topicTableFilter === 'draft'
                      ? 'Draft Topics'
                      : resourceKey === 'topics' && topicTableFilter === 'resources'
                        ? 'Topics with Learning Resources'
                        : `All ${config.title}`}
            </h3>
            <p className="mt-1 text-xs text-slate-400">{filteredRows.length} records found</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            {resourceKey === 'enrollments' && (
              <>
                <select
                  aria-label="Filter enrollments by degree"
                  value={degreeFilter}
                  onChange={(event) => setSearchParams((current) => {
                    const next = new URLSearchParams(current)
                    if (event.target.value === 'all') next.delete('degree')
                    else next.set('degree', event.target.value)
                    return next
                  }, { replace: true })}
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
                >
                  <option value="all">All degrees</option>
                  {degrees.map((degree) => <option key={degree.id} value={degree.id}>{degree.name}</option>)}
                </select>
                <select
                  aria-label="Filter enrollment status"
                  value={statusFilter}
                  onChange={(event) => setSearchParams((current) => {
                    const next = new URLSearchParams(current)
                    if (event.target.value === 'all') next.delete('status')
                    else next.set('status', event.target.value)
                    return next
                  }, { replace: true })}
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
                >
                  <option value="all">All statuses</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="Pending">Pending</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </>
            )}
            {resourceKey === 'topics' && (
              <select
                aria-label="Filter topics by subject"
                value={topicSubjectFilter}
                onChange={(event) => setSearchParams((current) => {
                  const next = new URLSearchParams(current)
                  if (event.target.value === 'all') next.delete('subject')
                  else next.set('subject', event.target.value)
                  return next
                }, { replace: true })}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 outline-none focus:border-blue-500"
              >
                <option value="all">All subjects</option>
                {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
            )}
            <label className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-200 px-3 text-slate-400 sm:max-w-[260px]">
              <Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} className="w-full border-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
            </label>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50/80">
              <tr>{config.columns.map((column) => <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{column}</th>)}<th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-400">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => {
                const index = rows.indexOf(row)
                const classRecord = resourceKey === 'classes'
                  ? classes.find((record) => record.name === row.Class)
                  : undefined
                const academicYearPath = resourceKey === 'academicYears'
                  ? getAcademicYearPath(row['Academic Year'] ?? '')
                  : undefined
                return (
                  <tr
                    key={`${row[editableColumns[0]]}-${index}`}
                    tabIndex={academicYearPath ? 0 : undefined}
                    aria-label={academicYearPath ? `Open ${row['Academic Year']} academic performance` : undefined}
                    onClick={academicYearPath ? () => navigate(academicYearPath) : undefined}
                    onKeyDown={academicYearPath ? (event) => {
                      if (event.target !== event.currentTarget) return
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        navigate(academicYearPath)
                      }
                    } : undefined}
                    className={`transition hover:bg-slate-50/70 ${academicYearPath ? 'cursor-pointer' : ''}`}
                  >
                    {config.columns.map((column) => {
                      const value = row[column] || '—'
                      const linkedClass = classes.find((classRecord) => classRecord.name === value)
                      const teacherDetails = findTeacherProfile(value, classes)
                      const studentProfile = findStudentProfile(value, students, classes)
                      return (
                        <td key={column} className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                          {column.toLowerCase() === 'status'
                            ? <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusClass(row[column] ?? '')}`}>{row[column]}</span>
                            : academicYearPath && column === 'Academic Year'
                              ? <button type="button" onClick={(event) => { event.stopPropagation(); navigate(academicYearPath) }} className="cursor-pointer font-semibold text-slate-800 hover:text-blue-600 hover:underline">{value}</button>
                            : resourceKey === 'degrees' && column === 'Degree'
                              ? <Link to={`/admin/education/degrees/${row['Degree ID']}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                            : resourceKey === 'educationTypes' && column === 'Education Type'
                              ? <Link to={`/admin/education/education-types/${encodeURIComponent(row['Education Type ID'] ?? '')}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                            : resourceKey === 'subjects' && ['Subject', 'Code'].includes(column)
                              ? <Link to={`/admin/education/subjects/${encodeURIComponent(row['Subject ID'] ?? '')}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                            : resourceKey === 'topics' && column === 'Topic'
                              ? <Link to={`/admin/education/topics/${encodeURIComponent(row['Topic ID'] ?? '')}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                            : resourceKey === 'topics' && column === 'Subject'
                              ? <Link to={`/admin/education/subjects/${encodeURIComponent(row['Subject ID'] ?? '')}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
                            : resourceKey === 'degrees' && column === 'Students'
                              ? <Link to={`/admin/enrollments?status=Enrolled&degree=${encodeURIComponent(row['Degree ID'] ?? '')}`} className="cursor-pointer font-semibold text-blue-700 hover:text-blue-800 hover:underline">{value}</Link>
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
                        {resourceKey === 'subjects' && row.Status === 'Draft' && (
                          <>
                            <Link
                              to={`/admin/education/subjects/${encodeURIComponent(row['Subject ID'] ?? '')}`}
                              className="inline-flex h-8 items-center rounded-lg bg-blue-50 px-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                              Review
                            </Link>
                            {canApprove && (
                              <button
                                type="button"
                                onClick={() => publishSubject(row['Subject ID'] ?? '')}
                                className="h-8 rounded-lg bg-emerald-50 px-2 text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-100"
                              >
                                Publish
                              </button>
                            )}
                          </>
                        )}
                        {resourceKey === 'topics' && row.Status === 'Draft' && (
                          <>
                            <Link
                              to={`/admin/education/topics/${encodeURIComponent(row['Topic ID'] ?? '')}`}
                              className="inline-flex h-8 items-center rounded-lg bg-blue-50 px-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
                            >
                              Review
                            </Link>
                            {canApprove && (
                              <button
                                type="button"
                                onClick={() => publishTopic(row['Topic ID'] ?? '')}
                                className="h-8 rounded-lg bg-emerald-50 px-2 text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-100"
                              >
                                Publish
                              </button>
                            )}
                          </>
                        )}
                        {classRecord && !hasInChargeTeacher(classRecord) && (
                          <button
                            type="button"
                            onClick={(event) => { event.stopPropagation(); openEditModal(index) }}
                            aria-label={`Assign Teacher to ${classRecord.name}`}
                            className="inline-flex h-8 items-center gap-1 rounded-lg bg-blue-50 px-2 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100"
                          >
                            <UserPlus size={13} /> Assign Teacher
                          </button>
                        )}
                        {canApproveDegreeRows && row.Status === 'Pending' && (
                          <>
                            <button
                              type="button"
                              onClick={() => setDegreeReviewStatus(row['Degree ID'] ?? '', 'Active')}
                              className="h-8 rounded-lg bg-emerald-50 px-2 text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                              Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => setDegreeReviewStatus(row['Degree ID'] ?? '', 'Rejected')}
                              className="h-8 rounded-lg bg-rose-50 px-2 text-[10px] font-semibold text-rose-700 transition hover:bg-rose-100"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        <button type="button" onClick={(event) => { event.stopPropagation(); openEditModal(index) }} aria-label={`Edit ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"><Edit2 size={15} /></button>
                        <button type="button" onClick={(event) => { event.stopPropagation(); deleteRecord(index) }} aria-label={`Delete ${row[editableColumns[0]]}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 size={15} /></button>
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
                      ? <select value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Unassigned</option>{teachersData.map((teacher) => <option key={teacher.employeeId} value={teacher.name}>{teacher.name}</option>)}</select>
                      : resourceKey === 'classes' && column === 'Capacity'
                        ? <input type="number" min="1" step="1" required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
                      : resourceKey === 'topics' && column === 'Subject'
                        ? <select required value={formValues.Subject ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, Subject: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select subject</option>{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select>
                      : resourceKey === 'topics' && column === 'Class'
                        ? <select value={formValues.Class ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, Class: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Unassigned</option>{classes.map((classRecord) => <option key={classRecord.id} value={classRecord.id}>{classRecord.name}</option>)}</select>
                      : resourceKey === 'topics' && column === 'Assigned Teacher'
                        ? <select value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Unassigned</option>{teachersData.map((teacher) => <option key={teacher.employeeId} value={teacher.employeeId}>{teacher.name}</option>)}</select>
                    : resourceKey === 'degrees' && column === 'Education Type'
                      ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select education type</option>{educationTypes.map((type) => <option key={type.id}>{type.name}</option>)}</select>
                    : resourceKey === 'degrees' && column === 'Coordinator'
                      ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select coordinator</option>{teachersData.map((teacher) => <option key={teacher.employeeId}>{teacher.name}</option>)}</select>
                    : resourceKey === 'subjects' && column === 'Curriculum'
                    ? <textarea rows={3} value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
                    : resourceKey === 'topics' && column === 'Learning Content'
                      ? <textarea rows={4} value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
                    : column.toLowerCase() === 'status'
                    ? <select required value={formValues[column] ?? ''} onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"><option value="">Select status</option>{(resourceKey === 'students' || resourceKey === 'classes' ? ['Active', 'Pending'] : resourceKey === 'enrollments' ? ['Enrolled', 'Pending', 'Rejected'] : resourceKey === 'degrees' ? ['Active', 'Pending', 'Rejected'] : resourceKey === 'educationTypes' ? ['Active', 'Inactive'] : resourceKey === 'subjects' ? ['Active', 'Draft'] : resourceKey === 'topics' ? ['Published', 'Draft'] : ['Active', 'Pending', 'Completed', 'Scheduled', 'Published', 'Paid', 'Draft']).map((status) => <option key={status}>{status}</option>)}</select>
                      : <input
                      type={(resourceKey === 'degrees' && ['Duration (Years)', 'Semesters', 'Intake', 'Credits'].includes(column))
                        || (resourceKey === 'subjects' && ['Credits', 'Semester', 'Internal Marks', 'External Marks'].includes(column))
                        || (resourceKey === 'topics' && column === 'Semester') ? 'number' : 'text'}
                      min={((resourceKey === 'degrees' && ['Duration (Years)', 'Semesters', 'Intake', 'Credits'].includes(column))
                        || (resourceKey === 'subjects' && ['Credits', 'Semester', 'Internal Marks', 'External Marks'].includes(column))
                        || (resourceKey === 'topics' && column === 'Semester')) ? 1 : undefined}
                      step={((resourceKey === 'degrees' && ['Duration (Years)', 'Semesters', 'Intake', 'Credits'].includes(column))
                        || (resourceKey === 'subjects' && ['Credits', 'Semester', 'Internal Marks', 'External Marks'].includes(column))
                        || (resourceKey === 'topics' && column === 'Semester')) ? 1 : undefined}
                        required={column === editableColumns[0]
                          || (resourceKey === 'degrees' && column !== 'Subjects')
                          || (resourceKey === 'topics' && ['Subject', 'Unit', 'Semester'].includes(column))}
                      placeholder={
                        (resourceKey === 'degrees' && column === 'Subjects')
                          ? 'Comma-separated subject names'
                          : resourceKey === 'topics' && column === 'Subtopics'
                            ? 'Comma-separated subtopics'
                            : undefined
                      }
                        value={formValues[column] ?? ''}
                        onChange={(event) => setFormValues((values) => ({ ...values, [column]: event.target.value }))}
                        className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500"
                      />}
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
