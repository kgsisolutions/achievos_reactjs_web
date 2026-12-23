export type EducationTypeRecord = {
  id: string
  name: string
  description: string
  status: 'Active' | 'Inactive'
}

export const educationTypesData: EducationTypeRecord[] = [
  {
    id: 'undergraduate',
    name: 'Undergraduate',
    description: 'Bachelor degree programs',
    status: 'Active',
  },
  {
    id: 'postgraduate',
    name: 'Postgraduate',
    description: 'Masters and doctoral programs',
    status: 'Active',
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Career-focused qualifications',
    status: 'Active',
  },
  {
    id: 'diploma',
    name: 'Diploma',
    description: 'Diploma and advanced diploma programs',
    status: 'Active',
  },
  {
    id: 'certificate',
    name: 'Certificate',
    description: 'Short-form certificate programs',
    status: 'Active',
  },
]
