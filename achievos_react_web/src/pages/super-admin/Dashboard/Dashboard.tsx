import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { ChartLegend, DonutChart, LineChart } from '../../../components/common/Charts'
import {
  IconAlert,
  IconAward,
  IconBriefcase,
  IconBuilding,
  IconCalendar,
  IconClock,
  IconGraduation,
  IconPlus,
  IconRupee,
  IconTicket,
  IconUserShield,
  IconUsers,
} from '../../../components/common/Icons'
import { Avatar, Badge, Card, PageHeader, PersonCell, Progress, StatCard, type Tone } from '../../../components/common/UI'
import {
  STANDARD_LABELS,
  formatDate,
  formatINR,
  formatINRShort,
  relativeDay,
  useSuperAdminData,
  addOrganisation,
  addAdmin,
  type PaymentStatus,
  type Standard,
  type Student,
  type Scholarship,
} from '../../../services/studentService'

const PAYMENT_TONES: Record<PaymentStatus, Tone> = {
  Paid: 'green',
  'Pay at college': 'amber',
  Pending: 'gray',
  Failed: 'red',
}

const STANDARD_COLORS: Record<Standard, string> = {
  Intermediate: '#3157d5',
  '10th': '#f79009',
  PGMTK: '#12b76a',
  'NSDC Degree': '#7a5af8',
}

const iso = (d: Date) => d.toISOString().slice(0, 10)

export default function SuperAdminDashboard() {
  const navigate = useNavigate()
  const { organisations, students, staff, admins, scholarships } = useSuperAdminData()
  const [quickModal, setQuickModal] = useState<'organisation' | 'admin' | null>(null)
  const [peopleModal, setPeopleModal] = useState<'NSDC Staff' | 'Degree Staff' | 'Inter Staff' | null>(null)
  const [scholarshipModal, setScholarshipModal] = useState<Scholarship | null>(null)
  const [quickOrgName, setQuickOrgName] = useState('')
  const [orgCode, setOrgCode] = useState('')
  const [orgCity, setOrgCity] = useState('')
  const [adminName, setAdminName] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [adminMobile, setAdminMobile] = useState('')
  const [adminOrgId, setAdminOrgId] = useState('')

  const createQuickOrganisation = (event: FormEvent) => {
    event.preventDefault()
    addOrganisation({
      name: quickOrgName,
      code: orgCode,
      type: 'Junior College',
      programmes: ['Intermediate'],
      address: '',
      city: orgCity,
      state: '',
      pincode: '',
      contactName: '',
      contactPhone: '',
      contactEmail: '',
      promoCode: '',
      status: 'Active',
    })
    setQuickModal(null)
  }

  const createQuickAdmin = (event: FormEvent) => {
    event.preventDefault()
    addAdmin({ name: adminName, email: adminEmail, mobile: adminMobile, orgId: adminOrgId })
    setQuickModal(null)
  }

  const stats = useMemo(() => {
    const today = new Date()
    const dayKey = (offset: number) => {
      const d = new Date(today)
      d.setDate(d.getDate() - offset)
      return iso(d)
    }
    const last15 = new Set(Array.from({ length: 15 }, (_, i) => dayKey(i)))
    const prev15 = new Set(Array.from({ length: 15 }, (_, i) => dayKey(i + 15)))
    const recent = students.filter((s) => last15.has(s.registeredOn)).length
    const before = students.filter((s) => prev15.has(s.registeredOn)).length
    const growth = before ? Math.round(((recent - before) / before) * 100) : 0

    const paid = students.filter((s) => s.paymentStatus === 'Paid')
    const atCollege = students.filter((s) => s.paymentStatus === 'Pay at college')
    const failed = students.filter((s) => s.paymentStatus === 'Failed')

    // Daily registrations, last 30 days.
    const days = Array.from({ length: 30 }, (_, i) => dayKey(29 - i))
    const online = days.map((d) => students.filter((s) => s.registeredOn === d && s.paymentStatus !== 'Pay at college').length)
    const college = days.map((d) => students.filter((s) => s.registeredOn === d && s.paymentStatus === 'Pay at college').length)
    const labels = days.map((d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))

    const byStandard = (Object.keys(STANDARD_LABELS) as Standard[]).map((st) => ({
      label: STANDARD_LABELS[st],
      value: students.filter((s) => s.standard === st).length,
      color: STANDARD_COLORS[st],
    }))

    const colleges = organisations
      .map((org) => {
        const list = students.filter((s) => s.orgId === org.id)
        return {
          org,
          registrations: list.length,
          revenue: list.filter((s) => s.paymentStatus === 'Paid').reduce((sum, s) => sum + s.amount, 0),
        }
      })
      .sort((a, b) => b.registrations - a.registrations)

    return {
      growth,
      paidTotal: paid.reduce((sum, s) => sum + s.amount, 0),
      atCollegeCount: atCollege.length,
      atCollegeAmount: atCollege.reduce((sum, s) => sum + s.amount, 0),
      failedCount: failed.length,
      labels,
      online,
      college,
      byStandard,
      colleges,
    }
  }, [students, organisations])

  const people = useMemo(() => {
    const activeStaff = staff.filter((s) => s.status === 'Active')
    const rows = [
      { label: 'Admins', count: admins.length, sub: `${admins.filter((a) => a.status === 'Invited').length} invited`, icon: <IconUserShield size={18} />, tone: 'blue' as Tone, color: 'var(--primary)' },
      { label: 'NSDC Staff', count: activeStaff.filter((s) => s.role === 'NSDC Staff').length, sub: 'Skill trainers and coordinators', icon: <IconBriefcase size={18} />, tone: 'violet' as Tone, color: '#7a5af8' },
      { label: 'Degree Staff', count: activeStaff.filter((s) => s.role === 'Degree Staff').length, sub: 'Degree faculty', icon: <IconBriefcase size={18} />, tone: 'teal' as Tone, color: '#15b79e' },
      { label: 'Inter Staff', count: activeStaff.filter((s) => s.role === 'Inter Staff').length, sub: 'Junior college faculty', icon: <IconBriefcase size={18} />, tone: 'orange' as Tone, color: '#f79009' },
      { label: 'Students', count: students.length, sub: `${organisations.length} organisations`, icon: <IconGraduation size={18} />, tone: 'green' as Tone, color: '#12b76a' },
    ]
    return { rows, total: rows.reduce((s, r) => s + r.count, 0) }
  }, [admins, staff, students, organisations])

  const scholarshipTotals = useMemo(
    () => ({
      open: scholarships.filter((s) => s.status === 'Open').length,
      applications: scholarships.reduce((s, x) => s + x.applications, 0),
      awarded: scholarships.reduce((s, x) => s + x.awarded, 0),
      amount: scholarships.reduce((s, x) => s + x.awarded * x.amount, 0),
    }),
    [scholarships],
  )

  const orgName = (id: string) => organisations.find((o) => o.id === id)?.name ?? '—'
  const recent = useMemo(
    () => [...students].sort((a, b) => b.registeredOn.localeCompare(a.registeredOn)).slice(0, 6),
    [students],
  )
  const totalRegistrations = students.length
  const maxCollege = stats.colleges[0]?.registrations || 1

  const recentColumns: Column<Student>[] = [
    { key: 'student', header: 'Student', render: (s) => <PersonCell name={s.name} sub={orgName(s.orgId)} /> },
    { key: 'standard', header: 'Applying for', secondary: true, render: (s) => <span className="ui-muted" style={{ whiteSpace: 'nowrap' }}>{STANDARD_LABELS[s.standard]}</span> },
    { key: 'amount', header: 'Amount', align: 'right', render: (s) => <span className="ui-num ui-strong">{formatINR(s.amount)}</span> },
    { key: 'status', header: 'Status', render: (s) => <Badge tone={PAYMENT_TONES[s.paymentStatus]} dot>{s.paymentStatus}</Badge> },
    { key: 'date', header: 'Registered', secondary: true, render: (s) => <span className="ui-muted" style={{ whiteSpace: 'nowrap' }}>{relativeDay(s.registeredOn)}</span> },
  ]

  const attention: { icon: ReactNode; tone: Tone; title: string; text: string }[] = [
    { icon: <IconAlert size={18} />, tone: 'red', title: `${stats.failedCount} failed payments`, text: 'Students may need help completing payment.' },
    { icon: <IconClock size={18} />, tone: 'amber', title: `${stats.atCollegeCount} pay at college pending`, text: `${formatINRShort(stats.atCollegeAmount)} to be collected by partner colleges.` },
    { icon: <IconUserShield size={18} />, tone: 'blue', title: (() => { const n = admins.filter((a) => a.status === 'Invited').length; return `${n} admin ${n === 1 ? 'invite' : 'invites'} not accepted` })(), text: 'Resend the invitation if it has expired.' },
    { icon: <IconTicket size={18} />, tone: 'violet', title: `${organisations.filter((o) => o.promoCode).length} colleges have promo codes`, text: 'Review discount usage this month.' },
  ]

  return (
    <div className="ui-stack">
      <PageHeader
        eyebrow="Super Admin"
        title="Platform overview"
        description="Registrations, payments, people and scholarships across every organisation."
        actions={
          <>
            <Button type="button" icon={<IconBuilding size={18} />} onClick={() => setQuickModal('organisation')}>Create College</Button>
            <Button type="button" variant="primary" icon={<IconPlus size={18} />} onClick={() => setQuickModal('admin')}>Create accounts</Button>
          </>
        }
      />

      <div className="ui-stats">
        <StatCard
          label="Registrations"
          value={totalRegistrations.toLocaleString('en-IN')}
          icon={<IconGraduation />}
          tone="blue"
          onClick={() => navigate('/super-admin/enrollments')}
          trend={{ direction: stats.growth >= 0 ? 'up' : 'down', text: `${Math.abs(stats.growth)}% vs previous 15 days` }}
        />
        <StatCard label="Fees collected" value={formatINRShort(stats.paidTotal)} icon={<IconRupee />} tone="green" hint="Online payments received" onClick={() => navigate('/super-admin/payments')} />
        <StatCard label="Pay at college due" value={stats.atCollegeCount} icon={<IconClock />} tone="amber" hint={`${formatINRShort(stats.atCollegeAmount)} pending`} onClick={() => navigate('/super-admin/payments')} />
        <StatCard
          label="Organisations"
          value={organisations.filter((o) => o.status === 'Active').length}
          icon={<IconBuilding />}
          tone="violet"
          onClick={() => navigate('/super-admin/organisations')}
          hint={`${organisations.filter((o) => o.status !== 'Active').length} inactive`}
        />
      </div>

      <div className="ui-row ui-row--2-1">
        <Card
          title="Daily registrations"
          subtitle="Last 30 days"
          actions={
            <ChartLegend
              items={[
                { label: 'Online', color: 'var(--primary)' },
                { label: 'Pay at college', color: '#f79009', dashed: true },
              ]}
            />
          }
        >
          <LineChart
            labels={stats.labels}
            series={[
              { name: 'Online', color: 'var(--primary)', values: stats.online },
              { name: 'Pay at college', color: '#f79009', values: stats.college, dashed: true },
            ]}
            ariaLabel="Daily registrations over the last 30 days, online and pay at college"
          />
        </Card>

        <Card title="By class / standard" subtitle="All registrations">
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <DonutChart data={stats.byStandard} centerValue={totalRegistrations.toLocaleString('en-IN')} centerLabel="Students" />
            <div style={{ display: 'grid', gap: 10, width: '100%' }}>
              {stats.byStandard.map((s) => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <i style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flex: 'none' }} />
                  <span className="ui-muted" style={{ flex: 1 }}>{s.label}</span>
                  <span className="ui-strong ui-num">{s.value}</span>
                  <span className="ui-muted ui-num" style={{ width: 40, textAlign: 'right' }}>
                    {totalRegistrations ? Math.round((s.value / totalRegistrations) * 100) : 0}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="ui-row ui-row--3-2">
        <Card
          title="Top colleges"
          subtitle="Ranked by registrations"
          actions={<Link to="/super-admin/organisations" className="ui-link">View all</Link>}
          flush
        >
          <div className="ui-table-scroll">
            <table className="ui-table">
              <thead>
                <tr>
                  <th style={{ width: 44 }}>#</th>
                  <th>College</th>
                  <th style={{ textAlign: 'right' }}>Registrations</th>
                  <th style={{ textAlign: 'right' }} className="is-secondary">Fees collected</th>
                  <th style={{ width: '22%' }} className="is-secondary">Share</th>
                </tr>
              </thead>
              <tbody>
                {stats.colleges.slice(0, 5).map((c, i) => (
                  <tr key={c.org.id} className="is-clickable" tabIndex={0} onClick={() => navigate(`/super-admin/organisations/${c.org.id}`)} onKeyDown={(e) => e.key === 'Enter' && navigate(`/super-admin/organisations/${c.org.id}`)}>
                    <td>
                      <span className={`ui-badge ${i === 0 ? 'tone-amber' : 'tone-gray'}`}>{i + 1}</span>
                    </td>
                    <td>
                      <span className="ui-person">
                        <Avatar name={c.org.name} size={34} square />
                        <span className="ui-person__text">
                          <strong>{c.org.name}</strong>
                          <span>{c.org.city} · {c.org.code}</span>
                        </span>
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }} className="ui-strong ui-num">{c.registrations}</td>
                    <td style={{ textAlign: 'right' }} className="ui-num is-secondary">{formatINRShort(c.revenue)}</td>
                    <td className="is-secondary">
                      <Progress value={(c.registrations / maxCollege) * 100} tone="blue" label={`${c.org.name} share`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="People on the platform" subtitle="Admins, staff and students">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 30, fontWeight: 800, color: 'var(--ink)' }} className="ui-num">{people.total.toLocaleString('en-IN')}</span>
            <span className="ui-muted">total users</span>
          </div>
          <div style={{ display: 'flex', height: 10, borderRadius: 999, overflow: 'hidden', gap: 2, marginBottom: 18 }} aria-hidden="true">
            {people.rows.map((r) => (
              <span key={r.label} style={{ flex: Math.max(r.count, people.total * 0.02), background: r.color }} title={`${r.label}: ${r.count}`} />
            ))}
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            {people.rows.map((r) => {
              const openPeopleSection = () => {
                if (r.label === 'Admins') {
                  navigate('/super-admin/admins')
                } else if (r.label === 'Students') {
                  navigate('/super-admin/enrollments')
                } else if (r.label === 'NSDC Staff' || r.label === 'Degree Staff' || r.label === 'Inter Staff') {
                  setPeopleModal(r.label)
                }
              }
              return (
              <div
                className="super-admin-people-row"
                key={r.label}
                role="button"
                tabIndex={0}
                onClick={openPeopleSection}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    openPeopleSection()
                  }
                }}
                style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              >
                <span className={`ui-stat__icon tone-${r.tone}`} style={{ width: 36, height: 36 }}>{r.icon}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="ui-strong" style={{ display: 'block' }}>{r.label}</span>
                  <span className="ui-muted" style={{ fontSize: 12 }}>{r.sub}</span>
                </span>
                <span className="ui-strong ui-num" style={{ fontSize: 16 }}>{r.count.toLocaleString('en-IN')}</span>
              </div>
              )
            })}
          </div>
        </Card>
      </div>

      <Card title="Scholarships" subtitle="Schemes, applications and awards" flush>
        <div className="ui-stats" style={{ padding: '4px 20px 18px' }}>
          {[
            { label: 'Open schemes', value: scholarshipTotals.open, icon: <IconAward size={18} />, tone: 'blue' as Tone },
            { label: 'Applications', value: scholarshipTotals.applications.toLocaleString('en-IN'), icon: <IconUsers size={18} />, tone: 'violet' as Tone },
            { label: 'Students awarded', value: scholarshipTotals.awarded, icon: <IconGraduation size={18} />, tone: 'green' as Tone },
            { label: 'Amount awarded', value: formatINRShort(scholarshipTotals.amount), icon: <IconRupee size={18} />, tone: 'amber' as Tone },
          ].map((s) => (
            <div
              className="super-admin-highlight-row super-admin-scholarship-row"
              key={s.label}
              role="button"
              tabIndex={0}
              onClick={() => navigate('/super-admin/scholarships')}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  navigate('/super-admin/scholarships')
                }
              }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)', cursor: 'pointer' }}
            >
              <span className={`ui-stat__icon tone-${s.tone}`}>{s.icon}</span>
              <span>
                <span className="ui-muted" style={{ display: 'block', fontSize: 12 }}>{s.label}</span>
                <span className="ui-strong ui-num" style={{ fontSize: 20, fontWeight: 800 }}>{s.value}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="ui-table-scroll">
          <table className="ui-table">
            <thead>
              <tr>
                <th>Scheme</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                <th style={{ textAlign: 'right' }} className="is-secondary">Applications</th>
                <th style={{ width: '24%' }}>Awarded</th>
                <th className="is-secondary">Deadline</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {scholarships.map((s) => (
                <tr
                  className="super-admin-highlight-row super-admin-scholarship-table-row is-clickable"
                  key={s.id}
                  tabIndex={0}
                  role="button"
                  onClick={() => setScholarshipModal(s)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setScholarshipModal(s)
                    }
                  }}
                >
                  <td>
                    <span className="ui-person">
                      <span className="ui-stat__icon tone-blue" style={{ width: 34, height: 34 }}><IconAward size={17} /></span>
                      <span className="ui-person__text">
                        <strong>{s.name}</strong>
                        <span>{STANDARD_LABELS[s.standard]}</span>
                      </span>
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }} className="ui-num ui-strong">{formatINR(s.amount)}</td>
                  <td style={{ textAlign: 'right' }} className="ui-num is-secondary">{s.applications.toLocaleString('en-IN')}</td>
                  <td>
                    <div style={{ display: 'grid', gap: 6 }}>
                      <span className="ui-muted" style={{ fontSize: 12 }}>
                        <b className="ui-strong">{s.awarded}</b> of {s.slots} slots
                      </span>
                      <Progress value={(s.awarded / s.slots) * 100} tone={s.awarded >= s.slots ? 'green' : 'blue'} label={`${s.name} slots awarded`} />
                    </div>
                  </td>
                  <td className="is-secondary">
                    <span className="ui-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <IconCalendar size={15} /> {formatDate(s.deadline)}
                    </span>
                  </td>
                  <td>
                    <Badge tone={s.status === 'Open' ? 'green' : s.status === 'Upcoming' ? 'blue' : 'gray'} dot>{s.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="ui-row ui-row--2-1">
        <Card title="Recent registrations" subtitle="Latest students across all organisations" flush>
          <DataTable columns={recentColumns} rows={recent} rowKey={(s) => s.id} pageSize={6} onRowClick={(s) => navigate(`/super-admin/organisations/${s.orgId}`)} />
        </Card>

        <Card title="Needs attention">
          <div style={{ display: 'grid', gap: 12 }}>
            {attention.map((a) => {
              const openAttention = () => {
                if (/failed payments|pay at college/i.test(a.title)) navigate('/super-admin/payments')
                else if (/admin invite/i.test(a.title)) navigate('/super-admin/admins')
                else if (/promo codes/i.test(a.title)) navigate('/super-admin/organisations')
              }
              return (
                <div
                  className="super-admin-highlight-row super-admin-attention-row"
                  key={a.title}
                  role="button"
                  tabIndex={0}
                  onClick={openAttention}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      openAttention()
                    }
                  }}
                  style={{ display: 'flex', gap: 12, padding: 12, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface-2)', cursor: 'pointer' }}
                >
                  <span className={`ui-stat__icon tone-${a.tone}`} style={{ width: 36, height: 36 }}>{a.icon}</span>
                  <span>
                    <span className="ui-strong" style={{ display: 'block' }}>{a.title}</span>
                    <span className="ui-muted" style={{ fontSize: 13 }}>{a.text}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </Card>
      </div>
      {quickModal && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickModal(null) }}>
          {quickModal === 'organisation' ? (
            <form className="super-portal-modal" onSubmit={createQuickOrganisation}>
              <div className="super-portal-modal__head"><div><strong>Create college</strong><span>Add a new organisation</span></div><button type="button" onClick={() => setQuickModal(null)} aria-label="Close">×</button></div>
              <div className="super-portal-modal__fields">
                <label><span>Organisation name</span><input required value={quickOrgName} onChange={(event) => setQuickOrgName(event.target.value)} /></label>
                <label><span>Code</span><input required value={orgCode} onChange={(event) => setOrgCode(event.target.value.toUpperCase())} /></label>
                <label><span>City</span><input required value={orgCity} onChange={(event) => setOrgCity(event.target.value)} /></label>
              </div>
              <div className="super-portal-modal__actions"><Button type="button" variant="secondary" onClick={() => setQuickModal(null)}>Cancel</Button><Button type="submit" variant="primary">Create college</Button></div>
            </form>
          ) : (
            <form className="super-portal-modal" onSubmit={createQuickAdmin}>
              <div className="super-portal-modal__head"><div><strong>Create admin account</strong><span>Add an organisation administrator</span></div><button type="button" onClick={() => setQuickModal(null)} aria-label="Close">×</button></div>
              <div className="super-portal-modal__fields">
                <label><span>Name</span><input required value={adminName} onChange={(event) => setAdminName(event.target.value)} /></label>
                <label><span>Email</span><input required type="email" value={adminEmail} onChange={(event) => setAdminEmail(event.target.value)} /></label>
                <label><span>Mobile</span><input required value={adminMobile} onChange={(event) => setAdminMobile(event.target.value)} /></label>
                <label><span>Organisation</span><select required value={adminOrgId} onChange={(event) => setAdminOrgId(event.target.value)}><option value="">Select organisation</option>{organisations.map((organisation) => <option key={organisation.id} value={organisation.id}>{organisation.name}</option>)}</select></label>
              </div>
              <div className="super-portal-modal__actions"><Button type="button" variant="secondary" onClick={() => setQuickModal(null)}>Cancel</Button><Button type="submit" variant="primary">Create account</Button></div>
            </form>
          )}
        </div>
      )}
      {peopleModal && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setPeopleModal(null) }}>
          <div className="super-portal-modal super-people-modal" role="dialog" aria-modal="true" aria-labelledby="people-modal-title">
            <div className="super-portal-modal__head">
              <div><strong id="people-modal-title">{peopleModal}</strong><span>Staff directory for this role</span></div>
              <button type="button" onClick={() => setPeopleModal(null)} aria-label="Close">×</button>
            </div>
            <div className="super-people-modal__summary">
              <span>{staff.filter((person) => person.role === peopleModal && person.status === 'Active').length} active staff</span>
            </div>
            <div className="super-people-modal__list">
              {staff.filter((person) => person.role === peopleModal).map((person) => (
                <button
                  type="button"
                  className="super-people-modal__person"
                  key={person.id}
                  onClick={() => navigate(`/super-admin/organisations/${person.orgId}`)}
                >
                  <span className="super-people-modal__avatar">{person.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
                  <span className="super-people-modal__identity">
                    <strong>{person.name}</strong>
                    <small>{person.department} · {organisations.find((organisation) => organisation.id === person.orgId)?.name ?? 'Organisation'}</small>
                  </span>
                  <Badge tone={person.status === 'Active' ? 'green' : 'gray'} dot>{person.status}</Badge>
                </button>
              ))}
              {staff.filter((person) => person.role === peopleModal).length === 0 && (
                <div className="super-people-modal__empty">No staff are assigned to this role.</div>
              )}
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setPeopleModal(null)}>Close</Button>
            </div>
          </div>
        </div>
      )}
      {scholarshipModal && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setScholarshipModal(null) }}>
          <div className="super-portal-modal super-scholarship-modal" role="dialog" aria-modal="true" aria-labelledby="scholarship-modal-title">
            <div className="super-portal-modal__head">
              <div><strong id="scholarship-modal-title">{scholarshipModal.name}</strong><span>{STANDARD_LABELS[scholarshipModal.standard]} scholarship scheme</span></div>
              <button type="button" onClick={() => setScholarshipModal(null)} aria-label="Close">×</button>
            </div>
            <div className="super-scholarship-modal__body">
              <div className="super-scholarship-modal__status">
                <Badge tone={scholarshipModal.status === 'Open' ? 'green' : scholarshipModal.status === 'Upcoming' ? 'blue' : 'gray'} dot>{scholarshipModal.status}</Badge>
              </div>
              <div className="super-scholarship-modal__grid">
                <div><span>Amount</span><strong>{formatINR(scholarshipModal.amount)}</strong></div>
                <div><span>Applications</span><strong>{scholarshipModal.applications.toLocaleString('en-IN')}</strong></div>
                <div><span>Awards</span><strong>{scholarshipModal.awarded} / {scholarshipModal.slots}</strong></div>
                <div><span>Deadline</span><strong>{formatDate(scholarshipModal.deadline)}</strong></div>
              </div>
              <div className="super-scholarship-modal__progress">
                <span>Slots awarded</span>
                <Progress value={(scholarshipModal.awarded / scholarshipModal.slots) * 100} tone={scholarshipModal.awarded >= scholarshipModal.slots ? 'green' : 'blue'} label={`${scholarshipModal.name} slots awarded`} />
              </div>
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setScholarshipModal(null)}>Close</Button>
              <Button type="button" variant="primary" onClick={() => navigate('/super-admin/scholarships')}>Manage scheme</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
