import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../../../components/common/Button'
import { Field, SelectInput, TextInput } from '../../../components/common/Input'
import { IconBuilding, IconCheck, IconMail, IconMapPin, IconPhone, IconUser } from '../../../components/common/Icons'
import { Card, EmptyState, PageHeader } from '../../../components/common/UI'
import {
  STANDARD_COURSES,
  STANDARD_FEES,
  STANDARD_LABELS,
  STANDARD_YEARS,
  addStudent,
  formatINR,
  standardsFor,
  useSuperAdminData,
  type PaymentStatus,
  type Standard,
} from '../../../services/studentService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^[6-9][0-9]{9}$/
const digitsOnly = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)

type Form = {
  name: string
  fatherName: string
  dob: string
  gender: string
  mobile: string
  whatsapp: string
  email: string
  standard: string
  year: string
  course: string
  city: string
  state: string
  paymentStatus: PaymentStatus
}
type Errors = Partial<Record<keyof Form, string>>

const ORDER: (keyof Form)[] = ['name', 'fatherName', 'dob', 'gender', 'mobile', 'whatsapp', 'email', 'standard', 'year', 'course', 'city', 'state']

export default function AddOrgStudent() {
  const { orgId = '' } = useParams()
  const navigate = useNavigate()
  const { organisations } = useSuperAdminData()
  const org = organisations.find((o) => o.id === orgId)

  const [form, setForm] = useState<Form>({
    name: '',
    fatherName: '',
    dob: '',
    gender: '',
    mobile: '',
    whatsapp: '',
    email: '',
    standard: '',
    year: '',
    course: '',
    city: org?.city ?? '',
    state: org?.state ?? '',
    paymentStatus: 'Pay at college',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  if (!org) {
    return (
      <Card>
        <EmptyState
          icon={<IconBuilding />}
          title="Organisation not found"
          action={<Button to="/super-admin/organisations" variant="primary" size="sm">Back to organisations</Button>}
        />
      </Card>
    )
  }

  const standard = form.standard as Standard | ''
  const years = standard ? STANDARD_YEARS[standard] : []
  const courses = standard ? STANDARD_COURSES[standard] : []
  const orgPath = `/super-admin/organisations/${org.id}`

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const changeStandard = (value: string) => {
    setForm((f) => ({ ...f, standard: value, year: '', course: '' }))
    setErrors((e) => ({ ...e, standard: undefined, year: undefined, course: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    const req = (k: keyof Form, msg: string) => {
      if (!String(form[k]).trim()) e[k] = msg
    }
    req('name', 'Enter the student name.')
    req('fatherName', 'Enter the father / guardian name.')
    req('dob', 'Select the date of birth.')
    req('gender', 'Select a gender.')
    if (!form.mobile) e.mobile = 'Enter the mobile number.'
    else if (!MOBILE_PATTERN.test(form.mobile)) e.mobile = 'Enter a valid 10 digit mobile number.'
    if (!form.whatsapp) e.whatsapp = 'Enter the WhatsApp number.'
    else if (!MOBILE_PATTERN.test(form.whatsapp)) e.whatsapp = 'Enter a valid 10 digit WhatsApp number.'
    if (!form.email.trim()) e.email = 'Enter the email address.'
    else if (!EMAIL_PATTERN.test(form.email.trim())) e.email = 'Enter a valid email address.'
    req('standard', 'Select the class / standard.')
    if (years.length) req('year', 'Select the year.')
    if (courses.length) req('course', 'Select the course.')
    req('city', 'Enter the city.')
    req('state', 'Enter the state.')
    return e
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    const first = ORDER.find((k) => next[k])
    if (first) {
      const el = document.getElementById(`stu-${first}`)
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSaving(true)
    // Replace with POST /organisations/:id/students when the API is ready.
    window.setTimeout(() => {
      const st = form.standard as Standard
      const student = addStudent({
        orgId: org.id,
        name: form.name.trim(),
        fatherName: form.fatherName.trim(),
        dob: form.dob,
        gender: form.gender,
        mobile: form.mobile,
        whatsapp: form.whatsapp,
        email: form.email.trim(),
        standard: st,
        year: form.year,
        course: form.course,
        city: form.city.trim(),
        state: form.state.trim(),
        paymentStatus: form.paymentStatus,
        amount: STANDARD_FEES[st],
      })
      navigate(orgPath, { state: { flash: `${student.name} was added to ${org.name}.` } })
    }, 600)
  }

  return (
    <div className="ui-stack">
      <PageHeader
        back={{ to: orgPath, label: `Back to ${org.name}` }}
        eyebrow={org.name}
        title="Add student"
        description="Enrol a student directly into this organisation."
      />

      <form className="ui-form" onSubmit={handleSubmit} noValidate>
        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">1</span>
            <div>
              <h2>Personal details</h2>
              <p>Same details the student gives at registration.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Student name" htmlFor="stu-name" error={errors.name}>
              <TextInput id="stu-name" icon={<IconUser size={18} />} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Enter student name" invalid={!!errors.name} />
            </Field>
            <Field label="Father / guardian name" htmlFor="stu-fatherName" error={errors.fatherName}>
              <TextInput id="stu-fatherName" icon={<IconUser size={18} />} value={form.fatherName} onChange={(e) => set('fatherName', e.target.value)} placeholder="Enter father name" invalid={!!errors.fatherName} />
            </Field>
            <Field label="Date of birth" htmlFor="stu-dob" error={errors.dob}>
              <TextInput id="stu-dob" type="date" value={form.dob} max={new Date().toISOString().slice(0, 10)} onChange={(e) => set('dob', e.target.value)} invalid={!!errors.dob} />
            </Field>
            <Field label="Gender" htmlFor="stu-gender" error={errors.gender}>
              <SelectInput id="stu-gender" value={form.gender} onChange={(e) => set('gender', e.target.value)} placeholder="Select gender" options={['Male', 'Female', 'Other'].map((g) => ({ value: g, label: g }))} invalid={!!errors.gender} />
            </Field>
            <Field label="Mobile number" htmlFor="stu-mobile" error={errors.mobile}>
              <TextInput id="stu-mobile" type="tel" inputMode="numeric" icon={<IconPhone size={18} />} value={form.mobile} onChange={(e) => set('mobile', digitsOnly(e.target.value, 10))} placeholder="10 digit mobile number" invalid={!!errors.mobile} />
            </Field>
            <Field label="WhatsApp number" htmlFor="stu-whatsapp" error={errors.whatsapp}>
              <TextInput id="stu-whatsapp" type="tel" inputMode="numeric" icon={<IconPhone size={18} />} value={form.whatsapp} onChange={(e) => set('whatsapp', digitsOnly(e.target.value, 10))} placeholder="WhatsApp number" invalid={!!errors.whatsapp} />
            </Field>
            <Field label="Email address" htmlFor="stu-email" error={errors.email} full>
              <TextInput id="stu-email" type="email" icon={<IconMail size={18} />} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="example@email.com" invalid={!!errors.email} />
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">2</span>
            <div>
              <h2>Educational details</h2>
              <p>Only classes offered by {org.name} are listed.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Class / standard" htmlFor="stu-standard" error={errors.standard}>
              <SelectInput
                id="stu-standard"
                value={form.standard}
                onChange={(e) => changeStandard(e.target.value)}
                placeholder="Select standard"
                options={standardsFor(org.programmes).map((s) => ({ value: s, label: STANDARD_LABELS[s] }))}
                invalid={!!errors.standard}
              />
            </Field>
            <Field label="Registration fee" htmlFor="stu-fee">
              <TextInput id="stu-fee" value={standard ? formatINR(STANDARD_FEES[standard]) : ''} readOnly placeholder="Select a standard first" />
            </Field>
            {years.length > 0 && (
              <Field label="Year" htmlFor="stu-year" error={errors.year}>
                <SelectInput id="stu-year" value={form.year} onChange={(e) => set('year', e.target.value)} placeholder="Select year" options={years.map((y) => ({ value: y, label: y }))} invalid={!!errors.year} />
              </Field>
            )}
            {courses.length > 0 && (
              <Field label="Course" htmlFor="stu-course" error={errors.course}>
                <SelectInput id="stu-course" value={form.course} onChange={(e) => set('course', e.target.value)} placeholder="Select course" options={courses.map((c) => ({ value: c, label: c }))} invalid={!!errors.course} />
              </Field>
            )}
            <Field label="Payment" htmlFor="stu-payment" full>
              <SelectInput
                id="stu-payment"
                value={form.paymentStatus}
                onChange={(e) => set('paymentStatus', e.target.value as PaymentStatus)}
                options={[
                  { value: 'Pay at college', label: 'Pay at college' },
                  { value: 'Paid', label: 'Paid (collected already)' },
                  { value: 'Pending', label: 'Pending' },
                ]}
              />
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">3</span>
            <div>
              <h2>Location</h2>
              <p>Pre-filled from the organisation.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="City" htmlFor="stu-city" error={errors.city}>
              <TextInput id="stu-city" icon={<IconMapPin size={18} />} value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Enter city" invalid={!!errors.city} />
            </Field>
            <Field label="State" htmlFor="stu-state" error={errors.state}>
              <TextInput id="stu-state" value={form.state} onChange={(e) => set('state', e.target.value)} placeholder="Enter state" invalid={!!errors.state} />
            </Field>
          </div>
        </section>

        <div className="ui-form-actions">
          <Button to={orgPath}>Cancel</Button>
          <Button type="submit" variant="primary" loading={saving} icon={<IconCheck size={18} />}>
            Add student
          </Button>
        </div>
      </form>
    </div>
  )
}
