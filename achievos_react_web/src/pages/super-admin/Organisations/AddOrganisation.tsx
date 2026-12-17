import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../../components/common/Button'
import { Field, SelectInput, TextArea, TextInput } from '../../../components/common/Input'
import { IconBuilding, IconCheck, IconMail, IconMapPin, IconPhone, IconTicket, IconUser } from '../../../components/common/Icons'
import { PageHeader } from '../../../components/common/UI'
import { ORG_TYPES, addOrganisation, useSuperAdminData, type OrgType, type Programme } from '../../../services/studentService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MOBILE_PATTERN = /^[6-9][0-9]{9}$/
const digitsOnly = (value: string, max: number) => value.replace(/\D/g, '').slice(0, max)

type Form = {
  name: string
  code: string
  type: string
  programmes: Programme[]
  contactName: string
  contactPhone: string
  contactEmail: string
  address: string
  city: string
  state: string
  pincode: string
  promoCode: string
  active: boolean
}
type Errors = Partial<Record<keyof Form, string>>

const PROGRAMME_OPTIONS: { value: Programme; label: string; text: string }[] = [
  { value: 'Intermediate', label: 'Intermediate', text: '10th and Inter students · Inter staff' },
  { value: 'Degree', label: 'Degree', text: 'PGMTK students · Degree staff' },
  { value: 'NSDC', label: 'NSDC', text: 'NSDC Degree students · NSDC staff' },
]

const ORDER: (keyof Form)[] = ['name', 'code', 'type', 'programmes', 'contactName', 'contactPhone', 'contactEmail', 'address', 'city', 'state', 'pincode']

export default function AddOrganisation() {
  const navigate = useNavigate()
  const { organisations } = useSuperAdminData()
  const [form, setForm] = useState<Form>({
    name: '',
    code: '',
    type: '',
    programmes: [],
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    promoCode: '',
    active: true,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const toggleProgramme = (p: Programme) =>
    set('programmes', form.programmes.includes(p) ? form.programmes.filter((x) => x !== p) : [...form.programmes, p])

  const validate = (): Errors => {
    const e: Errors = {}
    const req = (k: keyof Form, msg: string) => {
      const v = form[k]
      if (typeof v === 'string' && !v.trim()) e[k] = msg
    }
    req('name', 'Enter the organisation name.')
    if (!form.code.trim()) e.code = 'Enter a college code.'
    else if (organisations.some((o) => o.code.toLowerCase() === form.code.trim().toLowerCase())) e.code = 'This college code is already in use.'
    req('type', 'Select the organisation type.')
    if (form.programmes.length === 0) e.programmes = 'Select at least one programme.'
    req('contactName', 'Enter the contact person’s name.')
    if (!form.contactPhone) e.contactPhone = 'Enter a mobile number.'
    else if (!MOBILE_PATTERN.test(form.contactPhone)) e.contactPhone = 'Enter a valid 10 digit mobile number.'
    if (!form.contactEmail.trim()) e.contactEmail = 'Enter an email address.'
    else if (!EMAIL_PATTERN.test(form.contactEmail.trim())) e.contactEmail = 'Enter a valid email address.'
    req('address', 'Enter the address.')
    req('city', 'Enter the city.')
    req('state', 'Enter the state.')
    if (!form.pincode) e.pincode = 'Enter the pincode.'
    else if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a valid 6 digit pincode.'
    return e
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    const first = ORDER.find((k) => next[k])
    if (first) {
      const el = document.getElementById(`org-${first}`)
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSaving(true)
    // Replace with POST /organisations when the API is ready.
    window.setTimeout(() => {
      const org = addOrganisation({
        name: form.name.trim(),
        code: form.code.trim().toUpperCase(),
        type: form.type as OrgType,
        programmes: form.programmes,
        contactName: form.contactName.trim(),
        contactPhone: form.contactPhone,
        contactEmail: form.contactEmail.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode,
        promoCode: form.promoCode.trim().toUpperCase(),
        status: form.active ? 'Active' : 'Inactive',
      })
      navigate(`/super-admin/organisations/${org.id}`, { state: { flash: `${org.name} was created. Add its students and an admin next.` } })
    }, 600)
  }

  return (
    <div className="ui-stack">
      <PageHeader
        back={{ to: '/super-admin/organisations', label: 'Back to organisations' }}
        title="Create college"
        description="Add a college or skill centre. You can add its students, staff and admin after it’s created."
      />

      <form className="ui-form" onSubmit={handleSubmit} noValidate>
        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">1</span>
            <div>
              <h2>Organisation details</h2>
              <p>Name, code and what it offers.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Organisation name" htmlFor="org-name" error={errors.name} full>
              <TextInput id="org-name" icon={<IconBuilding size={18} />} value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Enter organisation name" invalid={!!errors.name} />
            </Field>
            <Field label="College code" htmlFor="org-code" error={errors.code} hint="Students enter this code to use a promo code.">
              <TextInput id="org-code" value={form.code} onChange={(e) => set('code', e.target.value.toUpperCase().replace(/\s/g, ''))} placeholder="e.g. SDC101" invalid={!!errors.code} maxLength={10} />
            </Field>
            <Field label="Organisation type" htmlFor="org-type" error={errors.type}>
              <SelectInput id="org-type" value={form.type} onChange={(e) => set('type', e.target.value)} placeholder="Select type" options={ORG_TYPES.map((t) => ({ value: t, label: t }))} invalid={!!errors.type} />
            </Field>
            <Field label="Programmes offered" htmlFor="org-programmes" error={errors.programmes} full>
              <div className="ui-check-group" id="org-programmes" tabIndex={-1}>
                {PROGRAMME_OPTIONS.map((p) => {
                  const checked = form.programmes.includes(p.value)
                  return (
                    <label key={p.value} className={`ui-check-card${checked ? ' is-checked' : ''}`}>
                      <input type="checkbox" checked={checked} onChange={() => toggleProgramme(p.value)} />
                      <span>
                        {p.label}
                        <small>{p.text}</small>
                      </span>
                    </label>
                  )
                })}
              </div>
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">2</span>
            <div>
              <h2>Contact person</h2>
              <p>Usually the principal or centre head.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Full name" htmlFor="org-contactName" error={errors.contactName} full>
              <TextInput id="org-contactName" icon={<IconUser size={18} />} value={form.contactName} onChange={(e) => set('contactName', e.target.value)} placeholder="Enter full name" invalid={!!errors.contactName} />
            </Field>
            <Field label="Mobile number" htmlFor="org-contactPhone" error={errors.contactPhone}>
              <TextInput id="org-contactPhone" type="tel" inputMode="numeric" icon={<IconPhone size={18} />} value={form.contactPhone} onChange={(e) => set('contactPhone', digitsOnly(e.target.value, 10))} placeholder="10 digit mobile number" invalid={!!errors.contactPhone} />
            </Field>
            <Field label="Email address" htmlFor="org-contactEmail" error={errors.contactEmail}>
              <TextInput id="org-contactEmail" type="email" icon={<IconMail size={18} />} value={form.contactEmail} onChange={(e) => set('contactEmail', e.target.value)} placeholder="principal@college.edu.in" invalid={!!errors.contactEmail} />
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">3</span>
            <div>
              <h2>Address</h2>
              <p>Where the organisation is located.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Address" htmlFor="org-address" error={errors.address} full>
              <TextArea id="org-address" rows={3} value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="Enter address" invalid={!!errors.address} />
            </Field>
            <Field label="City" htmlFor="org-city" error={errors.city}>
              <TextInput id="org-city" icon={<IconMapPin size={18} />} value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Enter city" invalid={!!errors.city} />
            </Field>
            <Field label="State" htmlFor="org-state" error={errors.state}>
              <TextInput id="org-state" value={form.state} onChange={(e) => set('state', e.target.value)} placeholder="Enter state" invalid={!!errors.state} />
            </Field>
            <Field label="Pincode" htmlFor="org-pincode" error={errors.pincode}>
              <TextInput id="org-pincode" inputMode="numeric" value={form.pincode} onChange={(e) => set('pincode', digitsOnly(e.target.value, 6))} placeholder="Enter pincode" invalid={!!errors.pincode} />
            </Field>
          </div>
        </section>

        <section className="ui-form-section">
          <header className="ui-form-section__head">
            <span className="ui-form-section__step">4</span>
            <div>
              <h2>Settings</h2>
              <p>Promo code and status.</p>
            </div>
          </header>
          <div className="ui-form-grid">
            <Field label="Promo code" htmlFor="org-promoCode" optional hint="Students of this college can apply it at registration.">
              <TextInput id="org-promoCode" icon={<IconTicket size={18} />} value={form.promoCode} onChange={(e) => set('promoCode', e.target.value.toUpperCase().replace(/\s/g, ''))} placeholder="e.g. SUNRISE20" maxLength={16} />
            </Field>
            <div className="ui-field">
              <span className="ui-field__label">Status</span>
              <label className="ui-check" style={{ marginTop: 10 }}>
                <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} />
                <span>
                  <span className="ui-strong">Active</span>
                  <span className="ui-muted" style={{ display: 'block', fontSize: 13 }}>Students can register under this organisation.</span>
                </span>
              </label>
            </div>
          </div>
        </section>

        <div className="ui-form-actions">
          <Button to="/super-admin/organisations">Cancel</Button>
          <Button type="submit" variant="primary" loading={saving} icon={<IconCheck size={18} />}>
            Create colleges
          </Button>
        </div>
      </form>
    </div>
  )
}
