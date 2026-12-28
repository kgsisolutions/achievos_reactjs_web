import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import Button from '../../components/common/Button'
import DataTable, { type Column } from '../../components/common/DataTable'
import { Badge, Card, PageHeader, StatCard } from '../../components/common/UI'

export type PortalModule =
  | 'users'
  | 'roles'
  | 'permissions'
  | 'enrollments'
  | 'examinations'
  | 'payments'
  | 'programs'
  | 'reports'
  | 'results'
  | 'scholarships'
  | 'settings'
  | 'notifications'

type PortalRow = Record<string, string>

type ModuleConfig = {
  title: string
  eyebrow: string
  description: string
  action: string
  stats: [string, string, string][]
  headers: string[]
  rows: PortalRow[]
  bars: [string, number, string][]
}

const configs: Record<PortalModule, ModuleConfig> = {
  users: { title: 'User management', eyebrow: 'Directory', description: 'Manage portal accounts, access status, and organisation assignments.', action: 'Invite user', stats: [['Total users', '24,892', 'Across all organisations'], ['Active today', '8,412', '+12.4% this month'], ['Pending invites', '184', 'Needs action'], ['Suspended', '46', '0.2% of accounts']], headers: ['Name', 'Email', 'Organisation', 'Role', 'Status'], rows: [{Name:'Aarav Sharma',Email:'aarav@northstar.edu',Organisation:'Northstar University',Role:'Administrator',Status:'Active'}, {Name:'Maya Patel',Email:'maya@lakeside.edu',Organisation:'Lakeside College',Role:'Faculty',Status:'Active'}, {Name:'Daniel Kim',Email:'daniel@meridian.edu',Organisation:'Meridian Institute',Role:'Student',Status:'Active'}, {Name:'Sara Wilson',Email:'sara@northstar.edu',Organisation:'Northstar University',Role:'Staff',Status:'Invited'}, {Name:'Leo Martin',Email:'leo@westbridge.edu',Organisation:'Westbridge Academy',Role:'Student',Status:'Suspended'}], bars: [['Northstar',88,'8.9k'],['Lakeside',72,'5.4k'],['Meridian',61,'4.2k']] },
  roles: { title: 'Roles & permissions', eyebrow: 'Access control', description: 'Define reusable roles and control feature-level access across the platform.', action: 'Create role', stats: [['Roles', '18', '3 custom roles'], ['Assignments', '6,214', 'Active assignments'], ['Protected roles', '4', 'Cannot be deleted'], ['Permission sets', '42', 'Policy groups']], headers: ['Role', 'Type', 'Members', 'Permissions', 'Status'], rows: [{Role:'Super administrator',Type:'System',Members:'8',Permissions:'Full access',Status:'Protected'}, {Role:'Organisation admin',Type:'Custom',Members:'76',Permissions:'Organisation',Status:'Active'}, {Role:'Faculty',Type:'Standard',Members:'1,842',Permissions:'Academic',Status:'Active'}, {Role:'Student',Type:'Standard',Members:'18,420',Permissions:'Student',Status:'Active'}], bars: [['Admins',92,'76'],['Faculty',78,'1.8k'],['Students',65,'18.4k']] },
  permissions: { title: 'Permissions', eyebrow: 'Security', description: 'Review capabilities granted to roles and organisation administrators.', action: 'New permission', stats: [['Permissions', '42', 'Across 8 modules'], ['High-risk', '7', 'Requires review'], ['Groups', '12', 'Policy groups'], ['Overrides', '23', 'Organisation-level']], headers: ['Permission', 'Module', 'Risk', 'Assigned roles', 'Status'], rows: [{Permission:'Manage organisations',Module:'Organisations',Risk:'High', 'Assigned roles':'2',Status:'Active'}, {Permission:'Publish examinations',Module:'Examinations',Risk:'High','Assigned roles':'5',Status:'Active'}, {Permission:'View financial reports',Module:'Finance',Risk:'Medium','Assigned roles':'8',Status:'Active'}, {Permission:'Manage notifications',Module:'System',Risk:'Low','Assigned roles':'11',Status:'Active'}], bars: [['Academic',84,'16'],['Finance',70,'8'],['System',52,'18']] },
  enrollments: { title: 'Enrollments', eyebrow: 'Student lifecycle', description: 'Monitor enrolment pipelines, cohorts, and application progress.', action: 'Create enrollment', stats: [['Active enrollments', '142,736', '+8.2% this year'], ['Applications', '18,420', 'This admission cycle'], ['Waiting list', '2,184', 'Across 14 programs'], ['Completion', '91.4%', '+2.1% YoY']], headers: ['Student', 'Program', 'Organisation', 'Date', 'Status'], rows: [{Student:'Aarav Sharma',Program:'Computer Science',Organisation:'Northstar University',Date:'18 Jun 2026',Status:'Enrolled'}, {Student:'Maya Patel',Program:'Business Analytics',Organisation:'Lakeside College',Date:'16 Jun 2026',Status:'Approved'}, {Student:'Daniel Kim',Program:'Mechanical Engineering',Organisation:'Meridian Institute',Date:'12 Jun 2026',Status:'Pending'}, {Student:'Sara Wilson',Program:'Health Sciences',Organisation:'Northstar University',Date:'10 Jun 2026',Status:'Enrolled'}], bars: [['Science',86,'42k'],['Business',74,'31k'],['Engineering',68,'28k']] },
  examinations: { title: 'Examinations', eyebrow: 'Assessment operations', description: 'Track examination schedules, invigilators, and live assessments.', action: 'Schedule exam', stats: [['Scheduled', '286', 'Next 30 days'], ['Live now', '18', 'Across 9 campuses'], ['Completed', '1,842', 'This academic year'], ['Incidents', '12', 'Require review']], headers: ['Examination', 'Program', 'Date', 'Candidates', 'Status'], rows: [{Examination:'Computer Science — Semester 4',Program:'B.Sc. Computer Science',Date:'24 Jun 2026',Candidates:'1,284',Status:'Scheduled'}, {Examination:'Advanced Business Analytics',Program:'M.Sc. Analytics',Date:'22 Jun 2026',Candidates:'842',Status:'Live'}, {Examination:'Engineering Mechanics',Program:'B.E. Mechanical',Date:'20 Jun 2026',Candidates:'976',Status:'Completed'}, {Examination:'Clinical Foundations',Program:'Health Sciences',Date:'28 Jun 2026',Candidates:'612',Status:'Scheduled'}], bars: [['Scheduled',72,'286'],['Completed',91,'1.8k'],['Live',38,'18']] },
  payments: { title: 'Payments & finance', eyebrow: 'Finance', description: 'Monitor collections, payouts, refunds, and outstanding balances.', action: 'Export statement', stats: [['Total revenue', '$28.4M', '+14.2% this year'], ['Collected', '96.8%', 'This quarter'], ['Outstanding', '$4.2M', '18,420 invoices'], ['Refunds', '$184K', 'Down 6.4%']], headers: ['Reference', 'Organisation', 'Amount', 'Due date', 'Status'], rows: [{Reference:'INV-26084',Organisation:'Northstar University',Amount:'$184,200', 'Due date':'30 Jun 2026',Status:'Paid'}, {Reference:'INV-26083',Organisation:'Lakeside College',Amount:'$92,400','Due date':'28 Jun 2026',Status:'Pending'}, {Reference:'INV-26082',Organisation:'Meridian Institute',Amount:'$248,600','Due date':'25 Jun 2026',Status:'Overdue'}, {Reference:'INV-26081',Organisation:'Westbridge Academy',Amount:'$76,800','Due date':'24 Jun 2026',Status:'Paid'}], bars: [['Tuition',94,'$21.8M'],['Services',61,'$4.1M'],['Other',38,'$2.5M']] },
  programs: { title: 'Academic programs', eyebrow: 'Academics', description: 'Govern programs, approvals, curriculum, and delivery capacity.', action: 'Add program', stats: [['Programs', '248', 'Across 18 organisations'], ['Accredited', '216', '87% of portfolio'], ['New proposals', '32', '12 awaiting approval'], ['Active students', '142K', '+9.8% YoY']], headers: ['Program', 'Level', 'Organisation', 'Students', 'Status'], rows: [{Program:'Computer Science',Level:'Undergraduate',Organisation:'Northstar University',Students:'8,420',Status:'Active'}, {Program:'Business Analytics',Level:'Postgraduate',Organisation:'Lakeside College',Students:'2,184',Status:'Active'}, {Program:'Mechanical Engineering',Level:'Undergraduate',Organisation:'Meridian Institute',Students:'6,840',Status:'Review'}, {Program:'Health Sciences',Level:'Graduate',Organisation:'Westbridge Academy',Students:'3,260',Status:'Active'}], bars: [['Undergraduate',92,'124'],['Postgraduate',78,'86'],['Doctoral',42,'38']] },
  reports: { title: 'Reports & analytics', eyebrow: 'Insights', description: 'Create and review platform-wide operational and academic reports.', action: 'Build report', stats: [['Saved reports', '86', '14 scheduled'], ['Generated today', '214', '+18.2%'], ['Data sources', '12', 'All healthy'], ['Scheduled', '28', 'Next 24 hours']], headers: ['Report', 'Category', 'Owner', 'Last run', 'Status'], rows: [{Report:'Organisation performance',Category:'Executive',Owner:'Central analytics', 'Last run':'Today 09:42',Status:'Ready'}, {Report:'Enrollment funnel',Category:'Admissions',Owner:'Admissions team','Last run':'Today 08:15',Status:'Ready'}, {Report:'Finance reconciliation',Category:'Finance',Owner:'Finance team','Last run':'Yesterday',Status:'Ready'}, {Report:'Exam incident summary',Category:'Assessment',Owner:'Academic office','Last run':'Yesterday',Status:'Review'}], bars: [['Academic',88,'28'],['Finance',72,'16'],['Operations',64,'42']] },
  results: { title: 'Results', eyebrow: 'Academic outcomes', description: 'Publish, review, and analyse examination results across organisations.', action: 'Publish results', stats: [['Results published', '12,846', 'This academic year'], ['Pass rate', '92.6%', '+1.8% YoY'], ['Pending review', '184', 'Across 9 exams'], ['Appeals', '42', 'Needs response']], headers: ['Examination', 'Organisation', 'Candidates', 'Pass rate', 'Status'], rows: [{Examination:'Semester 4 — CS',Organisation:'Northstar University',Candidates:'1,284', 'Pass rate':'94.2%',Status:'Published'}, {Examination:'Business Analytics',Organisation:'Lakeside College',Candidates:'842','Pass rate':'91.8%',Status:'Published'}, {Examination:'Engineering Mechanics',Organisation:'Meridian Institute',Candidates:'976','Pass rate':'88.4%',Status:'Review'}, {Examination:'Health Sciences',Organisation:'Westbridge Academy',Candidates:'612','Pass rate':'93.1%',Status:'Published'}], bars: [['Pass',93,'92.6'],['Distinction',68,'68'],['Review',24,'184']] },
  scholarships: { title: 'Scholarships', eyebrow: 'Student support', description: 'Manage scholarship programmes, applications, awards, and disbursement.', action: 'Create programme', stats: [['Active programmes', '64', 'Across 18 organisations'], ['Applications', '12,846', '+16.4%'], ['Awarded', '$312M', 'This cycle'], ['Pending review', '1,284', '42 urgent']], headers: ['Programme', 'Organisation', 'Award', 'Applications', 'Status'], rows: [{Programme:'Merit Excellence',Organisation:'Northstar University',Award:'$18,000',Applications:'2,184',Status:'Open'}, {Programme:'Future Leaders',Organisation:'Lakeside College',Award:'$12,000',Applications:'1,842',Status:'Open'}, {Programme:'Research Fellowship',Organisation:'Meridian Institute',Award:'$24,000',Applications:'684',Status:'Review'}, {Programme:'Community Impact',Organisation:'Westbridge Academy',Award:'$8,000',Applications:'1,420',Status:'Closed'}], bars: [['Merit',88,'$96M'],['Need-based',74,'$128M'],['Research',58,'$88M']] },
  settings: { title: 'System settings', eyebrow: 'Platform', description: 'Configure organisation defaults, security policies, integrations, and notifications.', action: 'Save changes', stats: [['Integrations', '18', '16 healthy'], ['Security policies', '12', 'All enforced'], ['Automations', '28', 'Running'], ['System status', 'Healthy', '99.98% uptime']], headers: ['Setting', 'Scope', 'Owner', 'Last updated', 'Status'], rows: [{Setting:'Password policy',Scope:'Platform',Owner:'Security team','Last updated':'Today',Status:'Enforced'}, {Setting:'SSO configuration',Scope:'Organisation',Owner:'Identity team','Last updated':'Yesterday',Status:'Healthy'}, {Setting:'Data retention',Scope:'Platform',Owner:'Compliance','Last updated':'12 Jun 2026',Status:'Review'}, {Setting:'Email notifications',Scope:'Platform',Owner:'Platform team','Last updated':'10 Jun 2026',Status:'Active'}], bars: [['Security',96,'12'],['Integrations',82,'18'],['Automations',74,'28']] },
  notifications: { title: 'Notifications', eyebrow: 'Communications', description: 'Create announcements and monitor notifications sent across the platform.', action: 'Create notification', stats: [['Sent today', '18,420', '+8.6%'], ['Delivery rate', '99.2%', 'Above target'], ['Unread', '42,184', 'Across users'], ['Scheduled', '28', 'Next 7 days']], headers: ['Notification', 'Audience', 'Channel', 'Sent', 'Status'], rows: [{Notification:'Admission cycle opened',Audience:'Applicants',Channel:'Email + Push',Sent:'Today 09:00',Status:'Sent'}, {Notification:'Exam schedule update',Audience:'Faculty',Channel:'In-app',Sent:'Today 08:30',Status:'Sent'}, {Notification:'Fee payment reminder',Audience:'Students',Channel:'SMS + Email',Sent:'Yesterday',Status:'Sent'}, {Notification:'Maintenance window',Audience:'Administrators',Channel:'Email',Sent:'Scheduled',Status:'Scheduled'}], bars: [['Email',96,'24.8k'],['In-app',82,'18.4k'],['SMS',64,'8.2k']] },
}

export default function SuperAdminPortalPage({ module }: { module: PortalModule }) {
  const [query, setQuery] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [draft, setDraft] = useState<PortalRow>({})
  const [editingRowKey, setEditingRowKey] = useState<string | null>(null)
  const [deleteRow, setDeleteRow] = useState<PortalRow | null>(null)
  const [summaryFilter, setSummaryFilter] = useState('all')
  const directoryRef = useRef<HTMLDivElement>(null)
  const config = configs[module]
  const storageKey = `achievos-super-admin-${module}`
  const skipNextSave = useRef(true)
  const [customRows, setCustomRows] = useState<PortalRow[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) as PortalRow[] : config.rows
    } catch {
      return config.rows
    }
  })

  useEffect(() => {
    skipNextSave.current = true
    try {
      const saved = localStorage.getItem(storageKey)
      setCustomRows(saved ? JSON.parse(saved) as PortalRow[] : config.rows)
    } catch {
      setCustomRows(config.rows)
    }
    setQuery('')
    setDraft({})
    setCreateOpen(false)
    setEditingRowKey(null)
    setDeleteRow(null)
    setSummaryFilter('all')
  }, [module, config, storageKey])

  useEffect(() => {
    if (skipNextSave.current) {
      skipNextSave.current = false
      return
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(customRows))
    } catch {
      // Storage can be unavailable in private/restricted browser contexts.
    }
  }, [customRows, storageKey])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return customRows.filter((row) => {
      const status = (row.Status ?? '').toLowerCase()
      const matchesSummary =
        summaryFilter === 'all' ||
        (summaryFilter === 'active' && status === 'active') ||
        (summaryFilter === 'invited' && status === 'invited') ||
        (summaryFilter === 'suspended' && status === 'suspended')
      const matchesQuery = !needle || Object.values(row).some((value) => value.toLowerCase().includes(needle))
      return matchesSummary && matchesQuery
    })
  }, [customRows, query, summaryFilter])

  const applySummaryFilter = (filter: string) => {
    setSummaryFilter(filter)
    window.requestAnimationFrame(() => directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const exportCsv = () => {
    const csvEscape = (value: string) => `"${value.replace(/"/g, '""')}"`
    const csv = [
      config.headers.map(csvEscape).join(','),
      ...rows.map((row) => config.headers.map((header) => csvEscape(row[header] ?? '')).join(',')),
    ].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${config.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`
    link.click()
    URL.revokeObjectURL(url)
    setNotice(`${rows.length} records exported.`)
  }

  const handlePrimaryAction = () => {
    if (/export|save changes/i.test(config.action)) {
      if (/export/i.test(config.action)) exportCsv()
      else setNotice('Changes saved.')
      return
    }
    setEditingRowKey(null)
    setDraft(Object.fromEntries(config.headers.map((header) => [header, header === 'Status' ? 'Active' : ''])))
    setCreateOpen(true)
  }

  const createRecord = (event: FormEvent) => {
    event.preventDefault()
    if (editingRowKey) {
      setCustomRows((current) => current.map((row) => Object.values(row)[0] === editingRowKey ? draft : row))
      setNotice(`${config.title} record updated.`)
    } else {
      setCustomRows((current) => [draft, ...current])
      setNotice(`${config.title} record created.`)
    }
    setCreateOpen(false)
    setEditingRowKey(null)
  }

  const editRecord = (row: PortalRow) => {
    setEditingRowKey(Object.values(row)[0] ?? null)
    setDraft({ ...row })
    setCreateOpen(true)
  }

  const deleteRecord = (row: PortalRow) => {
    setDeleteRow(row)
  }

  const confirmDelete = () => {
    if (!deleteRow) return
    const label = Object.values(deleteRow)[0] ?? 'record'
    setCustomRows((current) => current.filter((item) => item !== deleteRow))
    setNotice(`${label} deleted.`)
    setDeleteRow(null)
  }

  const columns: Column<PortalRow>[] = config.headers.map((header) => ({
    key: header,
    header,
    render: (row) => {
      const value = row[header] ?? row[header.toLowerCase()] ?? Object.entries(row).find(([key]) => key.toLowerCase() === header.toLowerCase())?.[1] ?? ''
      if (header === 'Status') {
        const tone = /active|paid|ready|sent|published|healthy|enforced|enrolled|approved|open/i.test(value) ? 'green' : /pending|review|invited|scheduled|overdue/i.test(value) ? 'amber' : 'gray'
        return <Badge tone={tone as 'green' | 'amber' | 'gray'} dot>{value}</Badge>
      }
      return header === config.headers[0] ? <strong>{value}</strong> : value
    },
  }))

  columns.push({
    key: 'actions',
    header: 'Actions',
    align: 'right',
    render: (row) => (
      <span className="super-portal-row-actions">
        <button type="button" onClick={(event) => { event.stopPropagation(); editRecord(row) }}>Edit</button>
        <button type="button" className="is-danger" onClick={(event) => { event.stopPropagation(); deleteRecord(row) }}>Delete</button>
      </span>
    ),
  })

  return (
    <div className="super-portal-page">
      <PageHeader
        eyebrow={config.eyebrow}
        title={config.title}
        description={config.description}
        actions={<><Button variant="secondary" onClick={exportCsv}>Export</Button><Button variant="primary" onClick={handlePrimaryAction}>{config.action}</Button></>}
      />

      {notice && <div className="super-portal-notice" role="status">{notice}</div>}

      <div className="super-portal-stats">
        {config.stats.map((stat, index) => (
          <StatCard
            key={stat[0]}
            label={stat[0]}
            value={stat[1]}
            hint={stat[2]}
            tone={(['blue','green','violet','amber'] as const)[index % 4]}
            onClick={() => applySummaryFilter(module === 'users' ? (['all', 'active', 'invited', 'suspended'] as const)[index] : 'all')}
          />
        ))}
      </div>

      <div className="super-portal-grid">
        <Card title="Portfolio overview" subtitle="Platform distribution" className="super-portal-chart">
          <div className="super-portal-bars">
            {config.bars.map(([label, amount, meta]) => (
              <button
                type="button"
                className="super-portal-bar"
                key={label}
                onClick={() => {
                  setQuery(label)
                  window.requestAnimationFrame(() => directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
                }}
              >
                <div className="super-portal-bar__label"><span>{label}</span><strong>{meta}</strong></div>
                <div className="super-portal-bar__track"><span style={{ width: `${amount}%` }} /></div>
              </button>
            ))}
          </div>
        </Card>
        <Card title="Operational health" subtitle="Live platform indicators">
          <div className="super-portal-health">
            <button type="button" onClick={() => setNotice('All services are operational.')}><span className="is-live" /> <strong>Services operational</strong><small>All systems healthy</small></button>
            <button type="button" onClick={() => setNotice('Data sync status checked.')}><span /> <strong>Data sync</strong><small>Updated 4 min ago</small></button>
            <button type="button" onClick={() => setNotice('Compliance checks are scheduled for 18 Jun.')}><span /> <strong>Compliance checks</strong><small>Next audit 18 Jun</small></button>
          </div>
        </Card>
      </div>

      <div ref={directoryRef}>
        <Card title={`${config.title} directory`} subtitle={`${rows.length} records shown`} actions={
          <label className="super-portal-search">
            <span aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records" />
          </label>
        }>
          <DataTable columns={columns} rows={rows} rowKey={(row) => Object.values(row)[0] ?? ''} pageSize={6} onRowClick={editRecord} />
        </Card>
      </div>

      {createOpen && (
        <div className="super-portal-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCreateOpen(false) }}>
          <form className="super-portal-modal" onSubmit={createRecord}>
            <div className="super-portal-modal__head">
              <div><strong>{editingRowKey ? 'Edit record' : config.action}</strong><span>{editingRowKey ? 'Update' : 'Add'} {config.title.toLowerCase()} record</span></div>
              <button type="button" onClick={() => setCreateOpen(false)} aria-label="Close">×</button>
            </div>
            <div className="super-portal-modal__fields">
              {config.headers.map((header) => (
                <label key={header}>
                  <span>{header}</span>
                  <input required value={draft[header] ?? ''} onChange={(event) => setDraft((current) => ({ ...current, [header]: event.target.value }))} />
                </label>
              ))}
            </div>
            <div className="super-portal-modal__actions">
              <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button variant="primary" type="submit">{editingRowKey ? 'Save changes' : config.action}</Button>
            </div>
          </form>
        </div>
      )}

      {deleteRow && (
        <div
          className="super-portal-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setDeleteRow(null) }}
        >
          <div className="super-delete-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-modal-title">
            <div className="super-delete-modal__icon" aria-hidden="true">×</div>
            <div className="super-delete-modal__copy">
              <strong id="delete-modal-title">Delete record?</strong>
              <span>
                {Object.values(deleteRow)[0] ? `“${Object.values(deleteRow)[0]}” will be permanently removed.` : 'This record will be permanently removed.'}
              </span>
            </div>
            <div className="super-delete-modal__actions">
              <Button variant="secondary" onClick={() => setDeleteRow(null)}>Cancel</Button>
              <Button variant="danger" onClick={confirmDelete}>Delete</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
