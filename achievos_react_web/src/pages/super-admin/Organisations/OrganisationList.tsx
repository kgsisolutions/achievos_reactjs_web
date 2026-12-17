import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { SelectInput } from '../../../components/common/Input'
import { IconBriefcase, IconBuilding, IconGraduation, IconMapPin, IconPlus } from '../../../components/common/Icons'
import { Avatar, Badge, Banner, Card, EmptyState, PageHeader, SearchInput, StatCard } from '../../../components/common/UI'
import { ORG_TYPES, PROGRAMMES, useSuperAdminData, type Organisation } from '../../../services/studentService'

export default function OrganisationList() {
  const navigate = useNavigate()
  const location = useLocation()
  const flash = (location.state as { flash?: string } | null)?.flash
  const { organisations, students, staff, admins } = useSuperAdminData()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [programme, setProgramme] = useState('')

  const counts = useMemo(() => {
    const map = new Map<string, { students: number; staff: number; admins: number }>()
    organisations.forEach((o) => map.set(o.id, { students: 0, staff: 0, admins: 0 }))
    students.forEach((s) => {
      const c = map.get(s.orgId)
      if (c) c.students++
    })
    staff.forEach((s) => {
      const c = map.get(s.orgId)
      if (c) c.staff++
    })
    admins.forEach((a) => {
      const c = map.get(a.orgId)
      if (c) c.admins++
    })
    return map
  }, [organisations, students, staff, admins])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return organisations.filter(
      (o) =>
        (!type || o.type === type) &&
        (!programme || o.programmes.includes(programme as Organisation['programmes'][number])) &&
        (!q || `${o.name} ${o.code} ${o.city}`.toLowerCase().includes(q)),
    )
  }, [organisations, query, type, programme])

  const columns: Column<Organisation>[] = [
    {
      key: 'name',
      header: 'Organisation',
      render: (o) => (
        <span className="ui-person">
          <Avatar name={o.name} size={38} square />
          <span className="ui-person__text">
            <strong>{o.name}</strong>
            <span>{o.type} · Code {o.code}</span>
          </span>
        </span>
      ),
    },
    {
      key: 'programmes',
      header: 'Programmes',
      secondary: true,
      render: (o) => (
        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {o.programmes.map((p) => (
            <Badge key={p} tone={p === 'NSDC' ? 'violet' : p === 'Degree' ? 'teal' : 'orange'}>{p}</Badge>
          ))}
        </span>
      ),
    },
    {
      key: 'city',
      header: 'Location',
      secondary: true,
      render: (o) => (
        <span className="ui-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <IconMapPin size={14} /> {o.city}, {o.state}
        </span>
      ),
    },
    { key: 'students', header: 'Students', align: 'right', render: (o) => <span className="ui-strong ui-num">{counts.get(o.id)?.students ?? 0}</span> },
    { key: 'staff', header: 'Staff', align: 'right', secondary: true, render: (o) => <span className="ui-num">{counts.get(o.id)?.staff ?? 0}</span> },
    { key: 'status', header: 'Status', render: (o) => <Badge tone={o.status === 'Active' ? 'green' : 'gray'} dot>{o.status}</Badge> },
  ]

  return (
    <div className="ui-stack">
      {flash && <Banner>{flash}</Banner>}
      <PageHeader
        title="Organisations"
        description="Colleges and skill centres on Achievos, with their students and staff."
        actions={<Button to="/super-admin/organisations/new" variant="primary" icon={<IconPlus size={18} />}>Create </Button>}
      />

      <div className="ui-stats">
        <StatCard label="Organisations" value={organisations.length} icon={<IconBuilding />} tone="blue" hint={`${organisations.filter((o) => o.status === 'Active').length} active`} />
        <StatCard label="Students" value={students.length.toLocaleString('en-IN')} icon={<IconGraduation />} tone="green" hint="Across all organisations" />
        <StatCard label="Staff" value={staff.length} icon={<IconBriefcase />} tone="violet" hint="NSDC, Degree and Inter staff" />
        <StatCard label="With promo codes" value={organisations.filter((o) => o.promoCode).length} icon={<IconBuilding />} tone="amber" hint="Partner colleges" />
      </div>

      <Card flush>
        <div className="ui-toolbar" style={{ paddingTop: 4 }}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search name, code or city" label="Search organisations" />
          <SelectInput id="org-type-filter" aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value)} placeholder="All types" options={ORG_TYPES.map((t) => ({ value: t, label: t }))} />
          <SelectInput id="org-programme-filter" aria-label="Filter by programme" value={programme} onChange={(e) => setProgramme(e.target.value)} placeholder="All programmes" options={PROGRAMMES.map((p) => ({ value: p, label: p }))} />
        </div>
        <DataTable
          key={`${query}|${type}|${programme}`}
          columns={columns}
          rows={rows}
          rowKey={(o) => o.id}
          onRowClick={(o) => navigate(`/super-admin/organisations/${o.id}`)}
          empty={
            <EmptyState
              icon={<IconBuilding />}
              title="No organisations found"
              text="Try a different search, or create a new organisation."
              action={<Button to="/super-admin/organisations/new" variant="primary" size="sm" icon={<IconPlus size={16} />}>Create college</Button>}
            />
          }
        />
      </Card>
    </div>
  )
}
