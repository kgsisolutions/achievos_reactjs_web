import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../../../components/common/Button'
import { Field, SelectInput, TextInput } from '../../../components/common/Input'
import { IconBuilding, IconCheck, IconInfo, IconMail, IconPhone, IconUser } from '../../../components/common/Icons'
import { PageHeader } from '../../../components/common/UI'
import { addAdmin, useSuperAdminData } from '../../../services/studentService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^[6-9][0-9]{9}$/
const digitsOnly = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)

type Form = { name: string; email: string; mobile: string; orgId: string; sendInvite: boolean }
type Errors = Partial<Record<keyof Form, string>>

export default function AddAdmin() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { organisations, admins } = useSuperAdminData()
  const [form, setForm] = useState<Form>({ name: '', email: '', mobile: '', orgId: params.get('org') ?? '', sendInvite: true })
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): Errors => {
    const e: Errors = {}
    if (!form.name.trim()) e.name = 'Enter the admin’s full name.'
    if (!form.email.trim()) e.email = 'Enter an email address.'
    else if (!EMAIL_PATTERN.test(form.email.trim())) e.email = 'Enter a valid email address.'
    else if (admins.some((a) => a.email.toLowerCase() === form.email.trim().toLowerCase())) e.email = 'An admin with this email already exists.'
    if (!form.mobile) e.mobile = 'Enter a mobile number.'
    else if (!MOBILE_PATTERN.test(form.mobile)) e.mobile = 'Enter a valid 10 digit mobile number.'
    if (!form.orgId) e.orgId = 'Choose the organisation this admin manages.'
    return e
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    const first = (['name', 'email', 'mobile', 'orgId'] as const).find((k) => next[k])
    if (first) {
      document.getElementById(`admin-${first}`)?.focus()
      return
    }
    setSaving(true)
    // Replace with POST /admins when the API is ready.
    window.setTimeout(() => {
      const admin = addAdmin({ name: form.name.trim(), email: form.email.trim(), mobile: form.mobile, orgId: form.orgId })
      navigate('/super-admin/admins', {
        state: { flash: form.sendInvite ? `${admin.name} was added. An invitation was sent to ${admin.email}.` : `${admin.name} was added as an admin.` },
      })
    }, 600)
  }

  const activeOrgs = organisations.filter((o) => o.status === 'Active')

  return (
    <div className="ui-stack">
      <PageHeader
        back={{ to: '/super-admin/admins', label: 'Back to admins' }}
        title="Create admin"
        description="Give someone access to manage one organisation."
      />

      <form className="ui-form" onSubmit={handleSubmit} noValidate>
        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">1</span>
            <div>
              <h2>Admin details</h2>
              <p>Who will be managing the organisation.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Full name" htmlFor="admin-name" error={errors.name} full>
              <TextInput id="admin-name" icon={<IconUser size={18} />} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Enter full name" invalid={!!errors.name} autoComplete="off" />
            </Field>
            <Field label="Email address" htmlFor="admin-email" error={errors.email} hint="The invitation and sign-in details go here.">
              <TextInput id="admin-email" type="email" icon={<IconMail size={18} />} value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="name@college.edu.in" invalid={!!errors.email} autoComplete="off" />
            </Field>
            <Field label="Mobile number" htmlFor="admin-mobile" error={errors.mobile}>
              <TextInput id="admin-mobile" type="tel" inputMode="numeric" icon={<IconPhone size={18} />} value={form.mobile} onChange={(e) => set('mobile', digitsOnly(e.target.value, 10))} placeholder="10 digit mobile number" invalid={!!errors.mobile} />
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">2</span>
            <div>
              <h2>Organisation access</h2>
              <p>An admin manages exactly one organisation.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Organisation" htmlFor="admin-orgId" error={errors.orgId} full>
              <SelectInput
                id="admin-orgId"
                value={form.orgId}
                onChange={(e) => set('orgId', e.target.value)}
                placeholder="Select organisation"
                options={activeOrgs.map((o) => ({ value: o.id, label: `${o.name} · ${o.city}` }))}
                invalid={!!errors.orgId}
              />
            </Field>
            <div className="ui-field--full">
              <label className="ui-check">
                <input type="checkbox" checked={form.sendInvite} onChange={(e) => set('sendInvite', e.target.checked)} />
                <span>
                  <span className="ui-strong">Send an invitation email</span>
                  <span className="ui-muted" style={{ display: 'block', fontSize: 13 }}>The admin sets their own password from the link in the email.</span>
                </span>
              </label>
            </div>
            <div className="ui-field--full ui-note">
              <IconInfo size={16} />
              <span>
                The admin can add students and staff, schedule exams and view payments for their organisation only. You can change or remove access at any time.
              </span>
            </div>
          </div>
        </section>

        <div className="ui-form-actions">
          <Button to="/super-admin/admins">Cancel</Button>
          <Button type="submit" variant="primary" loading={saving} icon={<IconCheck size={18} />}>
            Create admin
          </Button>
        </div>
      </form>

      {activeOrgs.length === 0 && (
        <p className="ui-muted" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <IconBuilding size={16} /> Create an organisation first, then add its admin.
        </p>
      )}
    </div>
  )
}
