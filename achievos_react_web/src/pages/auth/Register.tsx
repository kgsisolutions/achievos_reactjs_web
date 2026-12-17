import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { AuthBackButton, AuthField, Spinner } from './AuthFields'
import {
  IconAlert,
  IconArrowRight,
  IconCheck,
  IconKey,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSchool,
  IconTag,
  IconUser,
} from './AuthIcons'

/* ------------------------------------------------------------------
   Field options and rules — mirrored from https://achievos.in/register
------------------------------------------------------------------- */

const GENDERS = ['Male', 'Female', 'Other']

const STANDARDS = [
  { value: '10th', label: '10th' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'PGMTK', label: 'PGMTK (Degree)' },
  { value: 'NSDC Degree', label: 'NSDC Degree' },
]

const DEGREE_COURSES = ['B.Sc', 'B.Com', 'BBA', 'BCA', 'BA', 'BBM']

const HIGHER_STUDIES: Record<string, string[]> = {
  'B.Sc': ['M.Sc - Mathematics', 'M.Sc - Physics', 'M.Sc - Chemistry', 'M.Sc - Computer Science', 'MCA', 'MBA'],
  'B.Com': ['M.Com - Accounting & Finance', 'M.Com - Taxation', 'MBA - Finance', 'MBA - Marketing', 'MBA - HR', 'MCA'],
  BA: ['M.A - History', 'M.A - Economics', 'M.A - English', 'MBA', 'MCA'],
  BBA: ['MBA - Finance', 'MBA - Marketing', 'MBA - HR', 'MBA - Business Analytics', 'M.Com'],
  BCA: ['MCA - General', 'MCA - AI', 'MCA - Data Science', 'M.Sc - Computer Science', 'MBA'],
  BBM: ['MBA', 'PGDM', 'M.Com'],
}

const UNIVERSITIES = [
  { value: 'Osmania University', label: 'Osmania University' },
  { value: 'Andhra University', label: 'Andhra University' },
  { value: 'JNTU Hyderabad', label: 'JNTU Hyderabad' },
  { value: 'Kakatiya University', label: 'Kakatiya University' },
  { value: 'Other', label: 'Other University' },
]

type StandardConfig = {
  applyingFor: string
  fee: number
  years?: string[]
  courses?: string[]
  degree?: boolean
}

const STANDARD_CONFIG: Record<string, StandardConfig> = {
  '10th': { applyingFor: '10th Scholarship Test', fee: 1099 },
  Intermediate: {
    applyingFor: 'EAMCET Mock Test Kit',
    fee: 2999,
    years: ['1st Year', '2nd Year'],
    courses: ['MPC', 'BiPC'],
  },
  PGMTK: {
    applyingFor: 'Postgraduation Mock Test Kit',
    fee: 3499,
    years: ['1st Year', '2nd Year', '3rd Year'],
    courses: DEGREE_COURSES,
    degree: true,
  },
  'NSDC Degree': {
    applyingFor: 'NSDC Degree Mock Test Kit',
    fee: 4999,
    years: ['1st Year', '2nd Year', '3rd Year'],
    courses: DEGREE_COURSES,
    degree: true,
  },
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^[6-9][0-9]{9}$/
const PINCODE_PATTERN = /^[0-9]{6}$/
const OTP_SECONDS = 60

type Form = {
  student_name: string
  father_name: string
  dob: string
  gender: string
  mobile: string
  whatsapp: string
  email: string
  otp: string
  address: string
  pincode: string
  city: string
  state: string
  standard: string
  school_college_name: string
  academic_year: string
  course: string
  pg_entrance_exam: string
  university: string
  university_other: string
  college_code: string
  promo_code: string
  terms: boolean
}

type Errors = Partial<Record<keyof Form, string>>

const initialForm: Form = {
  student_name: '',
  father_name: '',
  dob: '',
  gender: '',
  mobile: '',
  whatsapp: '',
  email: '',
  otp: '',
  address: '',
  pincode: '',
  city: '',
  state: '',
  standard: '',
  school_college_name: '',
  academic_year: '',
  course: '',
  pg_entrance_exam: '',
  university: '',
  university_other: '',
  college_code: '',
  promo_code: '',
  terms: false,
}

// Element id for each field, used to focus the first invalid one.
const fieldIds: Partial<Record<keyof Form, string>> = {
  student_name: 'studentName',
  father_name: 'fatherName',
  dob: 'dob',
  gender: 'gender',
  mobile: 'mobile',
  whatsapp: 'whatsapp',
  email: 'email',
  otp: 'otp',
  address: 'address',
  pincode: 'pincode',
  city: 'city',
  state: 'state',
  standard: 'standard',
  school_college_name: 'collegeName',
  academic_year: 'year',
  course: 'course',
  pg_entrance_exam: 'pgExam',
  university: 'university',
  university_other: 'universityOther',
  terms: 'terms',
}

const rupees = (amount: number) => `₹${Number.isInteger(amount) ? amount : amount.toFixed(2)}`

/* ------------------------------------------------------------------
   Small field helpers (same look as the other auth fields)
------------------------------------------------------------------- */

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={`${id}-error`} className="auth-field__error">
      <IconAlert width={14} height={14} /> {error}
    </p>
  )
}

type SelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
  disabled?: boolean
}

function SelectField({ id, label, value, onChange, options, placeholder, error, disabled }: SelectProps) {
  return (
    <div className={`auth-field${error ? ' has-error' : ''}`}>
      <div className="auth-field__label-row">
        <label htmlFor={id}>{label}</label>
      </div>
      <div className="auth-input auth-input--plain">
        <select
          id={id}
          className={`auth-select${value === '' ? ' is-empty' : ''}`}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <FieldError id={id} error={error} />
    </div>
  )
}

function ReadOnlyField({ id, label, value, highlight = false }: { id: string; label: string; value: string; highlight?: boolean }) {
  return (
    <div className="auth-field">
      <div className="auth-field__label-row">
        <label htmlFor={id}>{label}</label>
      </div>
      <div className="auth-input auth-input--plain">
        <input id={id} className={`auth-readonly${highlight ? ' auth-readonly--amount' : ''}`} value={value} readOnly />
      </div>
    </div>
  )
}

function Section({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <section className="auth-section" aria-labelledby={`section-${step}`}>
      <header className="auth-section__head">
        <span className="auth-section__step">{step}</span>
        <h2 id={`section-${step}`}>{title}</h2>
      </header>
      <div className="auth-grid">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------
   Page
------------------------------------------------------------------- */

type Status = { tone: 'success' | 'error'; text: string } | null

export default function Register() {
  const [form, setForm] = useState<Form>(initialForm)
  const [errors, setErrors] = useState<Errors>({})

  // Email OTP
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)
  const [otpCooldown, setOtpCooldown] = useState(0)
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [sendStatus, setSendStatus] = useState<Status>(null)
  const [otpStatus, setOtpStatus] = useState<Status>(null)

  // Promo code
  const [applyingPromo, setApplyingPromo] = useState(false)
  const [discount, setDiscount] = useState(0)
  const [promoStatus, setPromoStatus] = useState<Status>(null)

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (otpCooldown <= 0) return
    const timer = window.setTimeout(() => setOtpCooldown((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [otpCooldown])

  const config = STANDARD_CONFIG[form.standard]
  const isDegree = Boolean(config?.degree)
  const fee = config?.fee ?? 0
  const payable = Math.max(fee - discount, 0)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const digitsOnly = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)

  const resetPromo = () => {
    setDiscount(0)
    setPromoStatus(null)
  }

  const changeStandard = (standard: string) => {
    const next = STANDARD_CONFIG[standard]
    setForm((prev) => ({
      ...prev,
      standard,
      // Intermediate has no "Select" option, so the first option is chosen (as on the live form).
      academic_year: next && !next.degree && next.years ? next.years[0] : '',
      course: next && !next.degree && next.courses ? next.courses[0] : '',
      pg_entrance_exam: '',
      university: '',
      university_other: '',
      promo_code: '',
    }))
    setErrors((prev) => ({
      ...prev,
      standard: undefined,
      academic_year: undefined,
      course: undefined,
      pg_entrance_exam: undefined,
      university: undefined,
      university_other: undefined,
    }))
    resetPromo()
  }

  const changeCourse = (course: string) => {
    setForm((prev) => ({ ...prev, course, pg_entrance_exam: isDegree ? '' : prev.pg_entrance_exam }))
    setErrors((prev) => ({ ...prev, course: undefined, pg_entrance_exam: undefined }))
  }

  const changeUniversity = (university: string) => {
    setForm((prev) => ({ ...prev, university, university_other: university === 'Other' ? prev.university_other : '' }))
    setErrors((prev) => ({ ...prev, university: undefined, university_other: undefined }))
  }

  /* ---------- OTP (replace timeouts with POST /otp/send and /otp/verify) ---------- */

  const sendOtp = () => {
    const email = form.email.trim()
    if (!email) return setErrors((prev) => ({ ...prev, email: 'Please enter your email.' }))
    if (!EMAIL_PATTERN.test(email)) return setErrors((prev) => ({ ...prev, email: 'Enter a valid email address.' }))
    setSendingOtp(true)
    setSendStatus(null)
    window.setTimeout(() => {
      setSendingOtp(false)
      setOtpSent(true)
      setSendStatus({ tone: 'success', text: 'OTP sent successfully' })
      setOtpCooldown(OTP_SECONDS)
    }, 700)
  }

  const verifyOtp = () => {
    if (!form.otp.trim()) return setOtpStatus({ tone: 'error', text: 'Please enter OTP.' })
    setVerifyingOtp(true)
    setOtpStatus(null)
    window.setTimeout(() => {
      setVerifyingOtp(false)
      if (/^\d{6}$/.test(form.otp.trim())) {
        setOtpVerified(true)
        setOtpCooldown(0)
        setOtpStatus({ tone: 'success', text: 'OTP Verified Successfully' })
        setErrors((prev) => ({ ...prev, email: undefined, otp: undefined }))
      } else {
        setOtpStatus({ tone: 'error', text: 'Invalid OTP. Please try again.' })
      }
    }, 700)
  }

  /* ---------- Promo (replace timeout with POST /promo/validate) ---------- */

  const applyPromo = () => {
    resetPromo()
    if (!fee) return setPromoStatus({ tone: 'error', text: 'Select your Class / Standard first.' })
    if (!form.promo_code.trim()) return setPromoStatus({ tone: 'error', text: 'Enter a promo code.' })
    if (!form.college_code.trim()) {
      return setPromoStatus({ tone: 'error', text: 'Enter your college code to apply a promo code.' })
    }
    setApplyingPromo(true)
    window.setTimeout(() => {
      setApplyingPromo(false)
      // Not connected to the backend yet, so no code is accepted.
      setPromoStatus({ tone: 'error', text: 'This promo code could not be applied.' })
    }, 700)
  }

  /* ---------- Submit ---------- */

  const validate = (): Errors => {
    const e: Errors = {}
    const required = (key: keyof Form, message: string) => {
      const value = form[key]
      if (typeof value === 'string' && !value.trim()) e[key] = message
    }

    required('student_name', 'Enter the student name.')
    required('father_name', 'Enter the father / guardian name.')
    required('dob', 'Select the date of birth.')
    required('gender', 'Select a gender.')
    if (!form.mobile) e.mobile = 'Enter the mobile number.'
    else if (!MOBILE_PATTERN.test(form.mobile)) e.mobile = 'Enter a valid 10 digit mobile number.'
    if (!form.whatsapp) e.whatsapp = 'Enter the WhatsApp number.'
    else if (!MOBILE_PATTERN.test(form.whatsapp)) e.whatsapp = 'Enter a valid 10 digit WhatsApp number.'
    if (!form.email.trim()) e.email = 'Enter the email address.'
    else if (!EMAIL_PATTERN.test(form.email.trim())) e.email = 'Enter a valid email address.'
    else if (!otpVerified) e.otp = 'Please verify your email before registering.'

    required('address', 'Enter the address.')
    if (!form.pincode) e.pincode = 'Enter the pincode.'
    else if (!PINCODE_PATTERN.test(form.pincode)) e.pincode = 'Enter a valid 6 digit pincode.'
    required('city', 'Enter the city.')
    required('state', 'Enter the state.')

    required('standard', 'Select your class / standard.')
    required('school_college_name', 'Enter the school / college name.')
    if (config?.years) required('academic_year', 'Select the year.')
    if (config?.courses) required('course', 'Select the course.')
    if (isDegree) {
      required('pg_entrance_exam', 'Select the PG entrance exam.')
      required('university', 'Select the university.')
      if (form.university === 'Other') required('university_other', 'Enter the university name.')
    }
    if (!form.terms) e.terms = 'Please accept the Terms & Conditions.'
    return e
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    const firstKey = (Object.keys(initialForm) as (keyof Form)[]).find((key) => nextErrors[key])
    if (firstKey) {
      const el = document.getElementById(fieldIds[firstKey] ?? '')
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitting(true)
    // Replace with POST /register/initiate and the payment step.
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 900)
  }

  if (submitted) {
    return (
      <AuthLayout>
        <AuthBackButton onBack={() => setSubmitted(false)} label="Back to form" />
        <div className="auth-status">
          <div className="auth-badge auth-badge--success"><IconCheck /></div>
          <h1 className="auth-title">Registration details received</h1>
          <p className="auth-subtitle">Review your registration summary below.</p>
          <dl className="auth-summary">
            <div><dt>Student Name</dt><dd>{form.student_name}</dd></div>
            <div><dt>Applying For</dt><dd>{config?.applyingFor}</dd></div>
            <div><dt>School / College</dt><dd>{form.school_college_name}</dd></div>
            <div className="auth-summary__total"><dt>Payable Amount</dt><dd>{rupees(payable)}</dd></div>
          </dl>
        </div>
        <p className="auth-switch">
          <Link to="/login" className="auth-link">Return to sign in</Link>
        </p>
      </AuthLayout>
    )
  }

  const statusLine = (status: Status) =>
    status && <p className={`auth-inline-status is-${status.tone}`}>{status.tone === 'success' ? <IconCheck width={14} height={14} strokeWidth={2.6} /> : <IconAlert width={14} height={14} />} {status.text}</p>

  return (
    <AuthLayout wide>
      <AuthBackButton />
      <p className="auth-eyebrow">Scholarship Registration</p>
      <h1 className="auth-title">Scholarship Exam Registration</h1>
      <p className="auth-subtitle">Fill in the details below to apply for the Scholarship Examination.</p>

      <form className="auth-form auth-form--register" onSubmit={handleSubmit} noValidate>
        <Section step={1} title="Personal Details">
          <AuthField
            id="studentName"
            label="Student Name"
            icon={<IconUser />}
            value={form.student_name}
            onChange={(e) => set('student_name', e.target.value)}
            placeholder="Enter Student Name"
            autoComplete="name"
            error={errors.student_name}
          />
          <AuthField
            id="fatherName"
            label="Father / Guardian Name"
            icon={<IconUser />}
            value={form.father_name}
            onChange={(e) => set('father_name', e.target.value)}
            placeholder="Enter Father Name"
            error={errors.father_name}
          />
          <AuthField
            id="dob"
            label="Date of Birth"
            type="date"
            value={form.dob}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => set('dob', e.target.value)}
            placeholder="YYYY-MM-DD"
            error={errors.dob}
          />
          <SelectField
            id="gender"
            label="Gender"
            value={form.gender}
            onChange={(v) => set('gender', v)}
            placeholder="Select Gender"
            options={GENDERS.map((g) => ({ value: g, label: g }))}
            error={errors.gender}
          />
          <AuthField
            id="mobile"
            label="Mobile Number"
            type="tel"
            inputMode="numeric"
            icon={<IconPhone />}
            value={form.mobile}
            onChange={(e) => set('mobile', digitsOnly(e.target.value, 10))}
            placeholder="10 Digit Mobile Number"
            autoComplete="tel-national"
            error={errors.mobile}
          />
          <AuthField
            id="whatsapp"
            label="WhatsApp Number"
            type="tel"
            inputMode="numeric"
            icon={<IconPhone />}
            value={form.whatsapp}
            onChange={(e) => set('whatsapp', digitsOnly(e.target.value, 10))}
            placeholder="WhatsApp Number"
            error={errors.whatsapp}
          />

          <div className="auth-grid__full">
            <div className={`auth-field${errors.email ? ' has-error' : ''}`}>
              <div className="auth-field__label-row">
                <label htmlFor="email">Email Address</label>
              </div>
              <div className="auth-inline">
                <div className="auth-input">
                  <span className="auth-input__icon"><IconMail /></span>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    readOnly={otpVerified}
                    onChange={(e) => set('email', e.target.value)}
                    placeholder="example@email.com"
                    autoComplete="email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                </div>
                <button
                  type="button"
                  className="auth-button auth-button--outline"
                  onClick={sendOtp}
                  disabled={sendingOtp || otpCooldown > 0 || otpVerified}
                >
                  {otpVerified ? 'OTP Verified' : sendingOtp ? <Spinner /> : otpCooldown > 0 ? `Resend OTP (${otpCooldown}s)` : otpSent ? 'Resend OTP' : 'Send OTP'}
                </button>
              </div>
              <FieldError id="email" error={errors.email} />
              {!errors.email && statusLine(sendStatus)}
            </div>
          </div>

          <div className="auth-grid__full">
            <div className={`auth-field${errors.otp ? ' has-error' : ''}`}>
              <label htmlFor="otp" className="sr-only">OTP</label>
              <div className="auth-inline">
                <div className="auth-input">
                  <span className="auth-input__icon"><IconKey /></span>
                  <input
                    id="otp"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.otp}
                    readOnly={otpVerified}
                    onChange={(e) => {
                      set('otp', digitsOnly(e.target.value, 6))
                      setOtpStatus(null)
                    }}
                    placeholder="Enter OTP"
                    autoComplete="one-time-code"
                    aria-invalid={errors.otp ? true : undefined}
                    aria-describedby={errors.otp ? 'otp-error' : undefined}
                  />
                </div>
                <button
                  type="button"
                  className="auth-button auth-button--outline"
                  onClick={verifyOtp}
                  disabled={verifyingOtp || otpVerified}
                >
                  {otpVerified ? 'Verified' : verifyingOtp ? <Spinner /> : 'Verify OTP'}
                </button>
              </div>
              <FieldError id="otp" error={errors.otp} />
              {!errors.otp && statusLine(otpStatus)}
            </div>
          </div>
        </Section>

        <Section step={2} title="Address Details">
          <div className="auth-grid__full">
            <div className={`auth-field${errors.address ? ' has-error' : ''}`}>
              <div className="auth-field__label-row">
                <label htmlFor="address">Address</label>
              </div>
              <textarea
                id="address"
                className="auth-textarea"
                rows={3}
                value={form.address}
                onChange={(e) => set('address', e.target.value)}
                placeholder="Enter Address"
                autoComplete="street-address"
                aria-invalid={errors.address ? true : undefined}
                aria-describedby={errors.address ? 'address-error' : undefined}
              />
              <FieldError id="address" error={errors.address} />
            </div>
          </div>
          <AuthField
            id="pincode"
            label="Pincode"
            inputMode="numeric"
            icon={<IconMapPin />}
            value={form.pincode}
            onChange={(e) => set('pincode', digitsOnly(e.target.value, 6))}
            placeholder="Enter Pincode"
            autoComplete="postal-code"
            error={errors.pincode}
          />
          <AuthField
            id="city"
            label="City"
            value={form.city}
            onChange={(e) => set('city', e.target.value)}
            placeholder="Enter City"
            autoComplete="address-level2"
            error={errors.city}
          />
          <AuthField
            id="state"
            label="State"
            value={form.state}
            onChange={(e) => set('state', e.target.value)}
            placeholder="Enter State"
            autoComplete="address-level1"
            error={errors.state}
          />
        </Section>

        <Section step={3} title="Educational Details">
          <SelectField
            id="standard"
            label="Class / Standard"
            value={form.standard}
            onChange={changeStandard}
            placeholder="Select Standard"
            options={STANDARDS}
            error={errors.standard}
          />
          <AuthField
            id="collegeName"
            label="School / College Name"
            icon={<IconSchool />}
            value={form.school_college_name}
            onChange={(e) => set('school_college_name', e.target.value)}
            placeholder="Enter School / College Name"
            error={errors.school_college_name}
          />

          {config?.years && (
            <SelectField
              id="year"
              label="Year"
              value={form.academic_year}
              onChange={(v) => set('academic_year', v)}
              placeholder={isDegree ? 'Select Year' : undefined}
              options={config.years.map((y) => ({ value: y, label: y }))}
              error={errors.academic_year}
            />
          )}
          {config?.courses && (
            <SelectField
              id="course"
              label="Course"
              value={form.course}
              onChange={changeCourse}
              placeholder={isDegree ? 'Select Course' : undefined}
              options={config.courses.map((c) => ({ value: c, label: c }))}
              error={errors.course}
            />
          )}
          {isDegree && (
            <>
              <SelectField
                id="pgExam"
                label="Apply Exam"
                value={form.pg_entrance_exam}
                onChange={(v) => set('pg_entrance_exam', v)}
                placeholder="Select PG Entrance Exam"
                options={(HIGHER_STUDIES[form.course] ?? []).map((x) => ({ value: x, label: x }))}
                error={errors.pg_entrance_exam}
              />
              <SelectField
                id="university"
                label="University"
                value={form.university}
                onChange={changeUniversity}
                placeholder="Select University"
                options={UNIVERSITIES}
                error={errors.university}
              />
              {form.university === 'Other' && (
                <AuthField
                  id="universityOther"
                  label="Enter University Name"
                  value={form.university_other}
                  onChange={(e) => set('university_other', e.target.value)}
                  placeholder="Type your university name"
                  error={errors.university_other}
                />
              )}
            </>
          )}

          <ReadOnlyField id="applyingFor" label="Applying For" value={config?.applyingFor ?? ''} />
          <ReadOnlyField id="registrationFee" label="Registration Fee" value={fee ? rupees(fee) : ''} />

          <div className="auth-grid__full">
          <AuthField
            id="collegeCode"
            label="College Code"
            value={form.college_code}
            onChange={(e) => {
              set('college_code', e.target.value)
              if (promoStatus) resetPromo()
            }}
            placeholder="Required only to apply a Promo Code"
          />
          </div>

          <div className="auth-field auth-grid__full">
            <div className="auth-field__label-row">
              <label htmlFor="promoCode">Promo Code</label>
            </div>
            <div className="auth-inline">
              <div className="auth-input">
                <span className="auth-input__icon"><IconTag /></span>
                <input
                  id="promoCode"
                  value={form.promo_code}
                  onChange={(e) => {
                    set('promo_code', e.target.value)
                    if (promoStatus) resetPromo()
                  }}
                  placeholder="Enter Promo Code"
                />
              </div>
              <button type="button" className="auth-button auth-button--outline" onClick={applyPromo} disabled={applyingPromo}>
                {applyingPromo ? <Spinner /> : 'Apply'}
              </button>
            </div>
            {statusLine(promoStatus)}
          </div>

          <div className="auth-grid__full">
            <ReadOnlyField id="payableAmount" label="Payable Amount" value={fee ? rupees(payable) : ''} highlight />
          </div>
        </Section>

        <div className={`auth-terms${errors.terms ? ' has-error' : ''}`}>
          <label className="auth-check" htmlFor="terms">
            <input
              id="terms"
              type="checkbox"
              checked={form.terms}
              onChange={(e) => set('terms', e.target.checked)}
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? 'terms-error' : undefined}
            />
            <span>I acknowledge that I have read, understood, and accepted the Terms &amp; Conditions of AchievO.</span>
          </label>
          <FieldError id="terms" error={errors.terms} />
        </div>

        <button type="submit" className="auth-button" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner /> Registering…
            </>
          ) : (
            <>
              Register Now <IconArrowRight width={18} height={18} />
            </>
          )}
        </button>
      </form>

      <p className="auth-switch">
        Already registered? <Link to="/login" className="auth-link">Sign in</Link>
      </p>
    </AuthLayout>
  )
}
