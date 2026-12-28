import { useState, type FormEvent } from 'react'
import { useAuth } from '../../app/providers/AuthProvider'
import Button from '../../components/common/Button'
import { Avatar, Badge, Card, PageHeader } from '../../components/common/UI'

export default function SuperAdminProfile() {
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)

  if (!user) return null

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateProfile({ name: name.trim(), email: email.trim() })
    setSaved(true)
    setEditOpen(false)
  }

  return (
    <div className="super-profile-page">
      <PageHeader eyebrow="Account" title="Super Admin profile" description="Manage your account identity and portal contact details." />
      <section className="super-profile-hero">
        <div className="super-profile-hero__accent" />
        <Avatar name={name || user.name} size={92} />
        <div className="super-profile-hero__identity">
          <div className="super-profile-hero__name"><h2>{name || user.name}</h2><Badge tone="blue">Super Administrator</Badge></div>
          <span>{email || user.email}</span>
          <small>Central administration · Achievos portal</small>
        </div>
        <div className="super-profile-hero__actions">
          {saved && <span role="status">Profile updated.</span>}
          <button className="super-profile-edit-button" type="button" onClick={() => setEditOpen(true)}>
            <span aria-hidden="true">✎</span>
            Edit profile
          </button>
        </div>
      </section>

      <div className="super-profile-layout">
        <div className="super-profile-main">
          <Card title="Personal and account details" subtitle="Information used across the administration portal">
            <dl className="super-profile-details">
              <div><dt>Full name</dt><dd>{name || user.name}</dd></div>
              <div><dt>Email address</dt><dd>{email || user.email}</dd></div>
              <div><dt>Account role</dt><dd>Super Administrator</dd></div>
              <div><dt>Account status</dt><dd><Badge tone="green" dot>Active</Badge></dd></div>
              <div><dt>Account ID</dt><dd className="ui-num">SA-0001</dd></div>
              <div><dt>Portal access</dt><dd>Full system access</dd></div>
            </dl>
          </Card>

          <Card title="Recent account activity" subtitle="Latest security and profile events">
            <div className="super-profile-activity">
              <div><span className="super-profile-activity__dot is-success" /><div><strong>Signed in to Super Admin portal</strong><small>Current session · Today</small></div></div>
              <div><span className="super-profile-activity__dot" /><div><strong>Profile information reviewed</strong><small>Account settings · This week</small></div></div>
              <div><span className="super-profile-activity__dot" /><div><strong>Administrative session started</strong><small>Secure browser session · Recent</small></div></div>
            </div>
          </Card>
        </div>

        <aside className="super-profile-side">
          <Card title="Security" subtitle="Protect your administrator account">
            <div className="super-profile-security">
              <div className="super-profile-security__row"><span>Two-step verification</span><Badge tone="amber">Not enabled</Badge></div>
            </div>
          </Card>
          <Card title="Session" subtitle="Current portal session">
            <dl className="super-profile-details super-profile-details--compact">
              <div><dt>Device</dt><dd>This browser</dd></div>
              <div><dt>Role</dt><dd>Super Admin</dd></div>
              <div><dt>Status</dt><dd><Badge tone="green" dot>Active now</Badge></dd></div>
            </dl>
          </Card>
        </aside>
      </div>

      <aside className="super-profile-password-satellite" aria-label="Password settings">
        <div className="super-profile-password-satellite__head">
          <div className="super-profile-password-card__icon" aria-hidden="true">••••</div>
          <div><strong>Password</strong><span>Administrator credential</span></div>
        </div>
        <div className="super-profile-password-satellite__body">
          <span>Last changed</span>
          <strong>42 days ago</strong>
        </div>
        <Button type="button" variant="secondary" onClick={() => setPasswordOpen(true)}>Change password</Button>
      </aside>

      {editOpen && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditOpen(false) }}>
          <form className="super-portal-modal" onSubmit={saveProfile}>
            <div className="super-portal-modal__head">
              <div><strong>Edit profile</strong><span>Update your Super Admin account details</span></div>
              <button type="button" onClick={() => setEditOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="super-portal-modal__fields">
              <label><span>Full name</span><input required value={name} onChange={(event) => { setName(event.target.value); setSaved(false) }} /></label>
              <label><span>Email address</span><input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false) }} /></label>
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setEditOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Save changes</Button>
            </div>
          </form>
        </div>
      )}
      {passwordOpen && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPasswordOpen(false) }}>
          <form className="super-portal-modal" onSubmit={(event) => { event.preventDefault(); setPasswordSaved(true); setPasswordOpen(false) }}>
            <div className="super-portal-modal__head">
              <div><strong>Change password</strong><span>Update your administrator credentials</span></div>
              <button type="button" onClick={() => setPasswordOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="super-portal-modal__fields">
              <label><span>Current password</span><input required type="password" /></label>
              <label><span>New password</span><input required type="password" minLength={8} /></label>
              <label><span>Confirm new password</span><input required type="password" minLength={8} /></label>
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setPasswordOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">Update password</Button>
            </div>
          </form>
        </div>
      )}
      {passwordSaved && <div className="super-profile-toast" role="status">Password updated.</div>}
    </div>
  )
}
