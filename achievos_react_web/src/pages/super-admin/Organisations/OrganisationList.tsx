import { useMemo, useRef, useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { SelectInput } from '../../../components/common/Input'
import { IconBriefcase, IconBuilding, IconGraduation, IconMapPin, IconPlus } from '../../../components/common/Icons'
import { Avatar, Badge, Banner, Card, EmptyState, PageHeader, SearchInput, StatCard } from '../../../components/common/UI'
import { ORG_TYPES, PROGRAMMES, addOrganisation, deleteOrganisation, updateOrganisation, useSuperAdminData, type Organisation, type OrgType, type Programme } from '../../../services/studentService'

type OrganisationDraft = {
  name: string
  code: string
  type: OrgType
  programmes: Programme[]
  city: string
  status: 'Active' | 'Inactive'
}

const emptyOrganisationDraft: OrganisationDraft = { name: '', code: '', type: 'Junior College', programmes: ['Intermediate'], city: '', status: 'Active' }

export default function OrganisationList() {
  const navigate = useNavigate()
  const location = useLocation()
  const flash = (location.state as { flash?: string } | null)?.flash
  const { organisations, students, staff, admins } = useSuperAdminData()
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [programme, setProgramme] = useState('')
  const [summaryFilter, setSummaryFilter] = useState<'all' | 'students' | 'staff' | 'promo'>('all')
  const tableRef = useRef<HTMLDivElement>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<OrganisationDraft>(emptyOrganisationDraft)
  const [deleteTarget, setDeleteTarget] = useState<Organisation | null>(null)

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
        (summaryFilter !== 'promo' || !!o.promoCode) &&
        (summaryFilter !== 'students' || (counts.get(o.id)?.students ?? 0) > 0) &&
        (summaryFilter !== 'staff' || (counts.get(o.id)?.staff ?? 0) > 0) &&
        (!q || `${o.name} ${o.code} ${o.city}`.toLowerCase().includes(q)),
    )
  }, [organisations, query, type, programme, summaryFilter, counts])

  const applySummaryFilter = (filter: 'all' | 'students' | 'staff' | 'promo') => {
    setSummaryFilter(filter)
    window.requestAnimationFrame(() => tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const openCreate = () => {
    setEditingId(null)
    setDraft(emptyOrganisationDraft)
    setModalOpen(true)
  }

  const openEdit = (organisation: Organisation) => {
    setEditingId(organisation.id)
    setDraft({
      name: organisation.name,
      code: organisation.code,
      type: organisation.type,
      programmes: organisation.programmes,
      city: organisation.city,
      status: organisation.status,
    })
    setModalOpen(true)
  }

  const saveOrganisation = (event: FormEvent) => {
    event.preventDefault()
    if (editingId) {
      updateOrganisation(editingId, draft)
    } else {
      addOrganisation({
        ...draft,
        address: '',
        state: '',
        pincode: '',
        contactName: '',
        contactPhone: '',
        contactEmail: '',
        promoCode: '',
      })
    }
    setModalOpen(false)
  }

  const removeOrganisation = (organisation: Organisation) => {
    setDeleteTarget(organisation)
  }

  const confirmDeleteOrganisation = () => {
    if (!deleteTarget) return
    deleteOrganisation(deleteTarget.id)
    setDeleteTarget(null)
  }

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
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (o) => (
        <span className="super-portal-row-actions" onClick={(event) => event.stopPropagation()}>
          <button type="button" onClick={() => openEdit(o)}>Edit</button>
          <button type="button" className="is-danger" onClick={() => removeOrganisation(o)}>Delete</button>
        </span>
      ),
    },
  ]

  return (
    <div className="ui-stack">
      {flash && <Banner>{flash}</Banner>}
      <PageHeader
        title="Organisations"
        description="Colleges and skill centres on Achievos, with their students and staff."
        actions={<Button type="button" variant="primary" icon={<IconPlus size={18} />} onClick={openCreate}>Create</Button>}
      />

      <div className="ui-stats">
        <StatCard label="Organisations" value={organisations.length} icon={<IconBuilding />} tone="blue" hint={`${organisations.filter((o) => o.status === 'Active').length} active`} onClick={() => applySummaryFilter('all')} />
        <StatCard label="Students" value={students.length.toLocaleString('en-IN')} icon={<IconGraduation />} tone="green" hint="Across all organisations" onClick={() => applySummaryFilter('students')} />
        <StatCard label="Staff" value={staff.length} icon={<IconBriefcase />} tone="violet" hint="NSDC, Degree and Inter staff" onClick={() => applySummaryFilter('staff')} />
        <StatCard label="With promo codes" value={organisations.filter((o) => o.promoCode).length} icon={<IconBuilding />} tone="amber" hint="Partner colleges" onClick={() => applySummaryFilter('promo')} />
      </div>

      <div ref={tableRef}>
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
      {modalOpen && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}>
          <form className="super-portal-modal" onSubmit={saveOrganisation}>
            <div className="super-portal-modal__head">
              <div><strong>{editingId ? 'Edit organisation' : 'Create organisation'}</strong><span>{editingId ? 'Update organisation details' : 'Add an organisation to Achievos'}</span></div>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="super-portal-modal__fields">
              <label><span>Name</span><input required value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} /></label>
              <label><span>Code</span><input required value={draft.code} onChange={(event) => setDraft((current) => ({ ...current, code: event.target.value.toUpperCase() }))} /></label>
              <label><span>Type</span><select required value={draft.type} onChange={(event) => setDraft((current) => ({ ...current, type: event.target.value as OrgType }))}>{ORG_TYPES.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label><span>City</span><input required value={draft.city} onChange={(event) => setDraft((current) => ({ ...current, city: event.target.value }))} /></label>
              <label><span>Status</span><select value={draft.status} onChange={(event) => setDraft((current) => ({ ...current, status: event.target.value as 'Active' | 'Inactive' }))}><option>Active</option><option>Inactive</option></select></label>
              <label><span>Programmes</span><select multiple value={draft.programmes} onChange={(event) => setDraft((current) => ({ ...current, programmes: Array.from(event.currentTarget.selectedOptions, (option) => option.value as Programme) }))}>{PROGRAMMES.map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">{editingId ? 'Save changes' : 'Create organisation'}</Button>
            </div>
          </form>
        </div>
      )}
      {deleteTarget && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDeleteTarget(null) }}>
          <div className="super-delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-org-title">
            <div className="super-delete-modal__icon" aria-hidden="true">×</div>
            <div className="super-delete-modal__copy">
              <strong id="delete-org-title">Delete organisation?</strong>
              <span>“{deleteTarget.name}” will be permanently removed.</span>
            </div>
            <div className="super-delete-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button type="button" variant="danger" onClick={confirmDeleteOrganisation}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
