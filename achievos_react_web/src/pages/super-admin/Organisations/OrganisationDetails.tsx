import { useMemo, useState } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { SelectInput } from '../../../components/common/Input'
import {
  IconBriefcase,
  IconBuilding,
  IconCalendar,
  IconGraduation,
  IconMail,
  IconMapPin,
  IconPhone,
  IconTicket,
  IconUser,
  IconUserPlus,
  IconUserShield,
} from '../../../components/common/Icons'
import {
  Avatar,
  Badge,
  Banner,
  Card,
  ChipGroup,
  EmptyState,
  InfoItem,
  PageHeader,
  PersonCell,
  SearchInput,
  Tabs,
  type Tone,
} from '../../../components/common/UI'
import {
  STAFF_ROLES,
  STANDARD_LABELS,
  formatDate,
  formatINR,
  standardsFor,
  useSuperAdminData,
  type PaymentStatus,
  type Programme,
  type Staff,
  type StaffRole,
  type Student,
} from '../../../services/studentService'

const PAYMENT_TONES: Record<PaymentStatus, Tone> = {
  Paid: 'green',
  'Pay at college': 'amber',
  Pending: 'gray',
  Failed: 'red',
}

const STAFF_ROLE_TONES: Record<StaffRole, Tone> = {
  'NSDC Staff': 'violet',
  'Degree Staff': 'teal',
  'Inter Staff': 'orange',
}

const ROLE_PROGRAMME: Record<StaffRole, Programme> = {
  'NSDC Staff': 'NSDC',
  'Degree Staff': 'Degree',
  'Inter Staff': 'Intermediate',
}

const ROLE_HINTS: Record<StaffRole, string> = {
  'NSDC Staff': 'Skill trainers, placement and assessment',
  'Degree Staff': 'Faculty for degree programmes',
  'Inter Staff': 'Faculty for intermediate (junior college)',
}

export default function OrganisationDetails() {
  const { orgId = '' } = useParams()
  const location = useLocation()
  const flash = (location.state as { flash?: string } | null)?.flash
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'staff' ? 'staff' : 'students'
  const { organisations, students, staff, admins } = useSuperAdminData()

  const org = organisations.find((o) => o.id === orgId)
  const orgStudents = useMemo(
    () => students.filter((s) => s.orgId === orgId).sort((a, b) => b.registeredOn.localeCompare(a.registeredOn)),
    [students, orgId],
  )
  const orgStaff = useMemo(() => staff.filter((s) => s.orgId === orgId), [staff, orgId])
  const orgAdmins = admins.filter((a) => a.orgId === orgId)

  const [studentQuery, setStudentQuery] = useState('')
  const [standard, setStandard] = useState('')
  const [staffQuery, setStaffQuery] = useState('')
  const [role, setRole] = useState<'all' | StaffRole>('all')

  const filteredStudents = useMemo(() => {
    const q = studentQuery.trim().toLowerCase()
    return orgStudents.filter(
      (s) => (!standard || s.standard === standard) && (!q || `${s.name} ${s.email} ${s.mobile}`.toLowerCase().includes(q)),
    )
  }, [orgStudents, studentQuery, standard])

  const filteredStaff = useMemo(() => {
    const q = staffQuery.trim().toLowerCase()
    return orgStaff.filter(
      (s) => (role === 'all' || s.role === role) && (!q || `${s.name} ${s.email} ${s.department}`.toLowerCase().includes(q)),
    )
  }, [orgStaff, staffQuery, role])

  if (!org) {
    return (
      <Card>
        <EmptyState
          icon={<IconBuilding />}
          title="Organisation not found"
          text="It may have been removed, or the link is incorrect."
          action={<Button to="/super-admin/organisations" variant="primary" size="sm">Back to organisations</Button>}
        />
      </Card>
    )
  }

  const staffCount = (r: StaffRole) => orgStaff.filter((s) => s.role === r).length
  const paidCount = orgStudents.filter((s) => s.paymentStatus === 'Paid').length

  const studentColumns: Column<Student>[] = [
    { key: 'student', header: 'Student', render: (s) => <PersonCell name={s.name} sub={s.email} /> },
    {
      key: 'class',
      header: 'Class / Standard',
      render: (s) => (
        <span>
          <span className="ui-strong" style={{ display: 'block' }}>{STANDARD_LABELS[s.standard]}</span>
          <span className="ui-muted" style={{ fontSize: 12 }}>{[s.course, s.year].filter(Boolean).join(' · ') || '—'}</span>
        </span>
      ),
    },
    { key: 'mobile', header: 'Mobile', secondary: true, render: (s) => <span className="ui-muted ui-num">{s.mobile}</span> },
    { key: 'amount', header: 'Fee', align: 'right', secondary: true, render: (s) => <span className="ui-num">{formatINR(s.amount)}</span> },
    { key: 'payment', header: 'Payment', render: (s) => <Badge tone={PAYMENT_TONES[s.paymentStatus]} dot>{s.paymentStatus}</Badge> },
    { key: 'registered', header: 'Registered', secondary: true, render: (s) => <span className="ui-muted">{formatDate(s.registeredOn)}</span> },
  ]

  const staffColumns: Column<Staff>[] = [
    { key: 'name', header: 'Staff member', render: (s) => <PersonCell name={s.name} sub={s.email} /> },
    { key: 'role', header: 'Role', render: (s) => <Badge tone={STAFF_ROLE_TONES[s.role]}>{s.role}</Badge> },
    { key: 'dept', header: 'Department / subject', secondary: true, render: (s) => <span>{s.department}</span> },
    { key: 'phone', header: 'Mobile', secondary: true, render: (s) => <span className="ui-muted ui-num">{s.phone}</span> },
    { key: 'joined', header: 'Joined', secondary: true, render: (s) => <span className="ui-muted">{formatDate(s.joinedOn)}</span> },
    { key: 'status', header: 'Status', render: (s) => <Badge tone={s.status === 'Active' ? 'green' : 'gray'} dot>{s.status}</Badge> },
  ]

  const setTab = (id: string) => setParams(id === 'staff' ? { tab: 'staff' } : {}, { replace: true })
  const addStudentPath = `/super-admin/organisations/${org.id}/students/new`

  return (
    <div className="ui-stack">
      {flash && <Banner>{flash}</Banner>}
      <PageHeader
        back={{ to: '/super-admin/organisations', label: 'All organisations' }}
        title={org.name}
        description={
          <span style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <Badge tone={org.status === 'Active' ? 'green' : 'gray'} dot>{org.status}</Badge>
            <span>{org.type}</span>
            <span aria-hidden="true">·</span>
            <span>Code <b className="ui-strong">{org.code}</b></span>
            {org.programmes.map((p) => (
              <Badge key={p} tone={p === 'NSDC' ? 'violet' : p === 'Degree' ? 'teal' : 'orange'}>{p}</Badge>
            ))}
          </span>
        }
        actions={
          <>
            <Button to={`/super-admin/admins/new?org=${org.id}`} icon={<IconUserShield size={18} />}>Add admin</Button>
            <Button to={addStudentPath} variant="primary" icon={<IconUserPlus size={18} />}>Add student</Button>
          </>
        }
      />

      <div className="ui-row ui-row--2-1">
        <Card title="Organisation details">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 18 }}>
            <InfoItem icon={<IconUser size={17} />} label="Contact person" value={org.contactName} />
            <InfoItem icon={<IconPhone size={17} />} label="Mobile" value={org.contactPhone} />
            <InfoItem icon={<IconMail size={17} />} label="Email" value={org.contactEmail} />
            <InfoItem icon={<IconMapPin size={17} />} label="Address" value={`${org.address}, ${org.city}, ${org.state} ${org.pincode}`} />
            <InfoItem icon={<IconTicket size={17} />} label="Promo code" value={org.promoCode || 'None'} />
            <InfoItem icon={<IconCalendar size={17} />} label="Created" value={formatDate(org.createdOn)} />
          </div>
        </Card>

        <Card title="At a glance">
          <div style={{ display: 'grid', gap: 14 }}>
            {[
              { label: 'Students', value: orgStudents.length, sub: `${paidCount} paid online`, icon: <IconGraduation size={18} />, tone: 'green' },
              ...STAFF_ROLES.filter((r) => staffCount(r) > 0 || org.programmes.includes(ROLE_PROGRAMME[r])).map((r) => ({
                label: r,
                value: staffCount(r),
                sub: ROLE_HINTS[r],
                icon: <IconBriefcase size={18} />,
                tone: STAFF_ROLE_TONES[r],
              })),
              {
                label: 'Admins',
                value: orgAdmins.length,
                sub: orgAdmins[0] ? orgAdmins.map((a) => a.name).join(', ') : 'No admin yet',
                icon: <IconUserShield size={18} />,
                tone: 'blue',
              },
            ].map((row) => (
              <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className={`ui-stat__icon tone-${row.tone}`} style={{ width: 36, height: 36 }}>{row.icon}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="ui-strong" style={{ display: 'block' }}>{row.label}</span>
                  <span className="ui-muted" style={{ fontSize: 12 }}>{row.sub}</span>
                </span>
                <span className="ui-strong ui-num" style={{ fontSize: 18 }}>{row.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card flush className="ui-card--tabs">
        <Tabs
          label="Organisation sections"
          value={tab}
          onChange={setTab}
          items={[
            { id: 'students', label: 'Students', count: orgStudents.length, icon: <IconGraduation size={18} /> },
            { id: 'staff', label: 'Staff', count: orgStaff.length, icon: <IconBriefcase size={18} /> },
          ]}
        />

        {tab === 'students' ? (
          <>
            <div className="ui-toolbar">
              <SearchInput value={studentQuery} onChange={setStudentQuery} placeholder="Search name, email or mobile" label="Search students" />
              <SelectInput
                id="student-standard-filter"
                aria-label="Filter by class / standard"
                value={standard}
                onChange={(e) => setStandard(e.target.value)}
                placeholder="All classes"
                options={standardsFor(org.programmes).map((s) => ({ value: s, label: STANDARD_LABELS[s] }))}
              />
              <span className="ui-toolbar__spacer" />
              <Button to={addStudentPath} variant="primary" size="sm" icon={<IconUserPlus size={16} />}>Add student</Button>
            </div>
            <DataTable
              key={`${studentQuery}|${standard}`}
              columns={studentColumns}
              rows={filteredStudents}
              rowKey={(s) => s.id}
              empty={
                orgStudents.length === 0 ? (
                  <EmptyState
                    icon={<IconGraduation />}
                    title="Add the first student"
                    text="Students you add here appear in this organisation’s list and in platform reports."
                    action={<Button to={addStudentPath} variant="primary" size="sm" icon={<IconUserPlus size={16} />}>Add student</Button>}
                  />
                ) : (
                  <EmptyState icon={<IconGraduation />} title="No students match your filters" text="Try a different search or class." />
                )
              }
            />
          </>
        ) : (
          <>
            <div className="ui-toolbar">
              <ChipGroup
                label="Filter staff by role"
                value={role}
                onChange={(v) => setRole(v as 'all' | StaffRole)}
                items={[
                  { id: 'all', label: 'All staff', count: orgStaff.length },
                  ...STAFF_ROLES.map((r) => ({ id: r, label: r, count: staffCount(r) })),
                ]}
              />
              <span className="ui-toolbar__spacer" />
              <SearchInput value={staffQuery} onChange={setStaffQuery} placeholder="Search name or subject" label="Search staff" />
            </div>
            <DataTable
              key={`${staffQuery}|${role}`}
              columns={staffColumns}
              rows={filteredStaff}
              rowKey={(s) => s.id}
              empty={
                <EmptyState
                  icon={<IconBriefcase />}
                  title={role === 'all' ? 'No staff yet' : `No ${role} here`}
                  text={role === 'all' ? 'Staff added by this organisation’s admin will appear here.' : `${org.name} has no ${role} members yet.`}
                />
              }
            />
          </>
        )}
      </Card>

      {orgAdmins.length === 0 && (
        <p className="ui-muted" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={org.name} size={22} square />
          This organisation has no admin yet. <Link to={`/super-admin/admins/new?org=${org.id}`} className="ui-link">Add one</Link>
        </p>
      )}
    </div>
  )
}
