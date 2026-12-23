export type TopicResourceType = 'Document' | 'Link' | 'Text'

export type TopicResource = {
  id: string
  title: string
  type: TopicResourceType
  content: string
}

export type TopicStatus = 'Published' | 'Draft'

export type TopicRecord = {
  id: string
  name: string
  subjectId: string
  unit: string
  classId: string
  semester: number
  teacherId: string
  subtopics: string[]
  learningContent: string
  resources: TopicResource[]
  status: TopicStatus
}

export const topicsData: TopicRecord[] = [
  {
    id: 'topic-introduction-to-algorithms',
    name: 'Introduction to Algorithms',
    subjectId: 'subject-dsa-202',
    unit: 'Unit 1: Algorithm Design',
    classId: 'class-10-a',
    semester: 3,
    teacherId: 'EMP-1042',
    subtopics: ['Problem decomposition', 'Algorithm analysis', 'Pseudocode'],
    learningContent: 'An algorithm is a finite sequence of clear steps used to solve a problem. This unit introduces problem decomposition, correctness, and basic time-complexity analysis.',
    resources: [
      {
        id: 'resource-algorithm-design-notes',
        title: 'Algorithm Design Notes',
        type: 'Document',
        content: 'Algorithm design notes\n\n1. Define the inputs and expected output.\n2. Break the problem into smaller steps.\n3. Check correctness with representative cases.\n4. Estimate time and space complexity.',
      },
    ],
    status: 'Published',
  },
  {
    id: 'topic-linear-equations',
    name: 'Linear Equations',
    subjectId: 'subject-ma-210',
    unit: 'Unit 1: Algebra',
    classId: 'class-11-c',
    semester: 2,
    teacherId: 'EMP-1031',
    subtopics: ['Equations in one variable', 'Systems of equations', 'Graphical solutions'],
    learningContent: 'Represent relationships with linear equations, solve equations using equivalent operations, and interpret solutions in algebraic and graphical forms.',
    resources: [
      {
        id: 'resource-linear-equations-worksheet',
        title: 'Linear Equations Worksheet',
        type: 'Document',
        content: 'Practice worksheet\n\n1. Solve 3x + 5 = 20.\n2. Solve the system x + y = 8 and x - y = 2.\n3. Graph y = 2x - 3 and identify its intercepts.',
      },
    ],
    status: 'Published',
  },
  {
    id: 'topic-database-normalization',
    name: 'Database Normalization',
    subjectId: 'subject-db-301',
    unit: 'Unit 3: Relational Design',
    classId: 'class-10-a',
    semester: 4,
    teacherId: 'EMP-1042',
    subtopics: ['Functional dependencies', 'First normal form', 'Second and third normal forms'],
    learningContent: 'Study how normalization reduces redundancy and update anomalies by organizing relational data into well-structured tables.',
    resources: [
      {
        id: 'resource-normalization-reading',
        title: 'Normalization Reading',
        type: 'Text',
        content: 'Normalization organizes data to reduce duplication. First normal form requires atomic values; higher normal forms address partial and transitive dependencies.',
      },
    ],
    status: 'Draft',
  },
]
