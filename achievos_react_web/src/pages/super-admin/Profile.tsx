import { useState, type FormEvent } from 'react'
import { useAuth } from '../../app/providers/AuthProvider'
import Button from '../../components/common/Button'
import { Avatar, Card, PageHeader } from '../../components/common/UI'

export default function SuperAdminProfile() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)

  if (!user) return null

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateProfile({ name: name.trim(), email: email.trim() })
    setSaved(true)
  }

  return (
    <div className="super-profile-page">
      <PageHeader eyebrow="Account" title="Super Admin profile" description="Manage your account identity and portal contact details." />
      <div className="super-profile-grid">
        <Card>
          <div className="super-profile-summary">
            <Avatar name={name || user.name} size={72} />
            <div>
              <strong>{name || user.name}</strong>
              <span>Super Administrator</span>
              <small>{email || user.email}</small>
            </div>
          </div>
        </Card>
        <Card title="Account information" subtitle="Your details are used throughout the Super Admin portal.">
          <form className="super-profile-form" onSubmit={saveProfile}>
            <label>
              <span>Full name</span>
              <input required value={name} onChange={(event) => { setName(event.target.value); setSaved(false) }} />
            </label>
            <label>
              <span>Email address</span>
              <input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false) }} />
            </label>
            <div className="super-profile-actions">
              {saved && <span role="status">Profile updated.</span>}
              <Button variant="primary" type="submit">Save changes</Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
