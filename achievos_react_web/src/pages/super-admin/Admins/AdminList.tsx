import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { SelectInput } from '../../../components/common/Input'
import { IconPhone, IconPlus, IconUserShield } from '../../../components/common/Icons'
import { Badge, Banner, Card, ChipGroup, EmptyState, PageHeader, PersonCell, SearchInput, StatCard, type Tone } from '../../../components/common/UI'
import { formatDate, relativeDay, useSuperAdminData, type Admin } from '../../../services/studentService'

const STATUS_TONES: Record<Admin['status'], Tone> = { Active: 'green', Invited: 'blue', Inactive: 'gray' }

export default function AdminList() {
  const location = useLocation()
  const flash = (location.state as { flash?: string } | null)?.flash
  const { admins, organisations } = useSuperAdminData()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [orgId, setOrgId] = useState('')

  const orgName = (id: string) => organisations.find((o) => o.id === id)?.name ?? '—'

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return admins.filter(
      (a) =>
        (status === 'all' || a.status === status) &&
        (!orgId || a.orgId === orgId) &&
        (!q || `${a.name} ${a.email} ${a.mobile}`.toLowerCase().includes(q)),
    )
  }, [admins, query, status, orgId])

  const count = (s: Admin['status']) => admins.filter((a) => a.status === s).length

  const columns: Column<Admin>[] = [
    { key: 'admin', header: 'Admin', render: (a) => <PersonCell name={a.name} sub={a.email} /> },
    {
      key: 'org',
      header: 'Organisation',
      render: (a) => (
        <Link to={`/super-admin/organisations/${a.orgId}`} className="ui-link" onClick={(e) => e.stopPropagation()}>
          {orgName(a.orgId)}
        </Link>
      ),
    },
    {
      key: 'mobile',
      header: 'Mobile',
      secondary: true,
      render: (a) => (
        <span className="ui-muted ui-num" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <IconPhone size={14} /> {a.mobile}
        </span>
      ),
    },
    { key: 'status', header: 'Status', render: (a) => <Badge tone={STATUS_TONES[a.status]} dot>{a.status}</Badge> },
    { key: 'created', header: 'Created', secondary: true, render: (a) => <span className="ui-muted">{formatDate(a.createdOn)}</span> },
    { key: 'active', header: 'Last active', secondary: true, render: (a) => <span className="ui-muted">{relativeDay(a.lastActive)}</span> },
  ]

  return (
    <div className="ui-stack">
      {flash && <Banner>{flash}</Banner>}
      <PageHeader
        title="Admins"
        description="Admins manage an organisation’s students, staff, exams and payments."
        actions={<Button to="/super-admin/admins/new" variant="primary" icon={<IconPlus size={18} />}>Create admin</Button>}
      />

      <div className="ui-stats">
        <StatCard label="Total admins" value={admins.length} icon={<IconUserShield />} tone="blue" hint={`Across ${new Set(admins.map((a) => a.orgId)).size} organisations`} />
        <StatCard label="Active" value={count('Active')} icon={<IconUserShield />} tone="green" hint="Signed in and managing" />
        <StatCard label="Invited" value={count('Invited')} icon={<IconUserShield />} tone="blue" hint="Waiting to accept invite" />
        <StatCard label="Inactive" value={count('Inactive')} icon={<IconUserShield />} tone="gray" hint="Access turned off" />
      </div>

      <Card flush>
        <div className="ui-toolbar" style={{ paddingTop: 4 }}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, email or mobile" label="Search admins" />
          <SelectInput
            id="admin-org-filter"
            aria-label="Filter by organisation"
            value={orgId}
            onChange={(e) => setOrgId(e.target.value)}
            placeholder="All organisations"
            options={organisations.map((o) => ({ value: o.id, label: o.name }))}
          />
          <span className="ui-toolbar__spacer" />
          <ChipGroup
            label="Filter by status"
            value={status}
            onChange={setStatus}
            items={[
              { id: 'all', label: 'All', count: admins.length },
              { id: 'Active', label: 'Active', count: count('Active') },
              { id: 'Invited', label: 'Invited', count: count('Invited') },
              { id: 'Inactive', label: 'Inactive', count: count('Inactive') },
            ]}
          />
        </div>
        <DataTable
          key={`${query}|${status}|${orgId}`}
          columns={columns}
          rows={rows}
          rowKey={(a) => a.id}
          empty={
            <EmptyState
              icon={<IconUserShield />}
              title="No admins match your filters"
              text="Try a different search or clear the filters."
            />
          }
        />
      </Card>
    </div>
  )
}
