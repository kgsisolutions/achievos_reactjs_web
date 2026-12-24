import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from '../../../components/common/Button'
import DataTable, { type Column } from '../../../components/common/DataTable'
import { SelectInput } from '../../../components/common/Input'
import { IconPhone, IconPlus, IconUserShield } from '../../../components/common/Icons'
import { Badge, Banner, Card, ChipGroup, EmptyState, PageHeader, PersonCell, SearchInput, StatCard, type Tone } from '../../../components/common/UI'
import { addAdmin, deleteAdmin, formatDate, relativeDay, updateAdmin, useSuperAdminData, type Admin } from '../../../services/studentService'

type AdminDraft = { name: string; email: string; mobile: string; orgId: string; status: Admin['status'] }
const emptyAdminDraft: AdminDraft = { name: '', email: '', mobile: '', orgId: '', status: 'Invited' }

const STATUS_TONES: Record<Admin['status'], Tone> = { Active: 'green', Invited: 'blue', Inactive: 'gray' }

export default function AdminList() {
  const location = useLocation()
  const flash = (location.state as { flash?: string } | null)?.flash
  const { admins, organisations } = useSuperAdminData()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [orgId, setOrgId] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draft, setDraft] = useState<AdminDraft>(emptyAdminDraft)
  const [deleteTarget, setDeleteTarget] = useState<Admin | null>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  const applySummaryFilter = (nextStatus: 'all' | Admin['status']) => {
    setStatus(nextStatus)
    setOrgId('')
    setQuery('')
    window.requestAnimationFrame(() => tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const openCreate = () => {
    setEditingId(null)
    setDraft(emptyAdminDraft)
    setModalOpen(true)
  }

  const openEdit = (admin: Admin) => {
    setEditingId(admin.id)
    setDraft({ name: admin.name, email: admin.email, mobile: admin.mobile, orgId: admin.orgId, status: admin.status })
    setModalOpen(true)
  }

  const saveAdmin = (event: FormEvent) => {
    event.preventDefault()
    if (editingId) updateAdmin(editingId, draft)
    else {
      const created = addAdmin({ name: draft.name, email: draft.email, mobile: draft.mobile, orgId: draft.orgId })
      if (draft.status !== 'Invited') updateAdmin(created.id, { status: draft.status })
    }
    setModalOpen(false)
  }

  const removeAdmin = (admin: Admin) => {
    setDeleteTarget(admin)
  }

  const confirmDeleteAdmin = () => {
    if (!deleteTarget) return
    deleteAdmin(deleteTarget.id)
    setDeleteTarget(null)
  }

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
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (a) => (
        <span className="super-portal-row-actions">
          <button type="button" onClick={() => openEdit(a)}>Edit</button>
          <button type="button" className="is-danger" onClick={() => removeAdmin(a)}>Delete</button>
        </span>
      ),
    },
  ]

  return (
    <div className="ui-stack">
      {flash && <Banner>{flash}</Banner>}
      <PageHeader
        title="Admins"
        description="Admins manage an organisation’s students, staff, exams and payments."
        actions={<Button type="button" variant="primary" icon={<IconPlus size={18} />} onClick={openCreate}>Create admin</Button>}
      />

      <div className="ui-stats">
        <StatCard label="Total admins" value={admins.length} icon={<IconUserShield />} tone="blue" hint={`Across ${new Set(admins.map((a) => a.orgId)).size} organisations`} onClick={() => applySummaryFilter('all')} />
        <StatCard label="Active" value={count('Active')} icon={<IconUserShield />} tone="green" hint="Signed in and managing" onClick={() => applySummaryFilter('Active')} />
        <StatCard label="Invited" value={count('Invited')} icon={<IconUserShield />} tone="blue" hint="Waiting to accept invite" onClick={() => applySummaryFilter('Invited')} />
        <StatCard label="Inactive" value={count('Inactive')} icon={<IconUserShield />} tone="gray" hint="Access turned off" onClick={() => applySummaryFilter('Inactive')} />
      </div>

      <div ref={tableRef}>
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
      {modalOpen && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}>
          <form className="super-portal-modal" onSubmit={saveAdmin}>
            <div className="super-portal-modal__head">
              <div><strong>{editingId ? 'Edit admin' : 'Create admin'}</strong><span>{editingId ? 'Update administrator details' : 'Add an organisation administrator'}</span></div>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="super-portal-modal__fields">
              <label><span>Name</span><input required value={draft.name} onChange={(event) => setDraft((current) => ({ ...current, name: event.target.value }))} /></label>
              <label><span>Email</span><input required type="email" value={draft.email} onChange={(event) => setDraft((current) => ({ ...current, email: event.target.value }))} /></label>
              <label><span>Mobile</span><input required value={draft.mobile} onChange={(event) => setDraft((current) => ({ ...current, mobile: event.target.value }))} /></label>
              <label><span>Organisation</span><select required value={draft.orgId} onChange={(event) => setDraft((current) => ({ ...current, orgId: event.target.value }))}><option value="">Select organisation</option>{organisations.map((organisation) => <option key={organisation.id} value={organisation.id}>{organisation.name}</option>)}</select></label>
              <label><span>Status</span><select value={draft.status} onChange={(event) => setDraft((current) => ({ ...current, status: event.target.value as Admin['status'] }))}><option>Invited</option><option>Active</option><option>Inactive</option></select></label>
            </div>
            <div className="super-portal-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary">{editingId ? 'Save changes' : 'Create admin'}</Button>
            </div>
          </form>
        </div>
      )}
      {deleteTarget && (
        <div className="super-portal-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDeleteTarget(null) }}>
          <div className="super-delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-admin-title">
            <div className="super-delete-modal__icon" aria-hidden="true">×</div>
            <div className="super-delete-modal__copy">
              <strong id="delete-admin-title">Delete admin?</strong>
              <span>“{deleteTarget.name}” will be permanently removed.</span>
            </div>
            <div className="super-delete-modal__actions">
              <Button type="button" variant="secondary" onClick={() => setDeleteTarget(null)}>Cancel</Button>
              <Button type="button" variant="danger" onClick={confirmDeleteAdmin}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
