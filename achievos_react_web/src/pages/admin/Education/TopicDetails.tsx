import { useEffect, useState, type FormEvent } from 'react'
import { ArrowDownToLine, ArrowLeft, BookOpen, CalendarDays, ChevronRight, Edit2, ExternalLink, FileText, Plus, Trash2, Users, X } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAdminAcademicData } from '../../../app/providers/AdminAcademicDataContext'
import { useSubjectData } from '../../../app/providers/SubjectDataContext'
import { useTopicData } from '../../../app/providers/TopicDataContext'
import ConfirmDeleteModal from '../../../components/ConfirmDeleteModal'
import type { TopicResource, TopicResourceType } from '../../../data/topicsData'
import { teachersData } from '../../../data/teachersData'
import TeacherDetailsModal from '../Teachers/TeacherDetailsModal'

type ResourceFormValues = {
  title: string
  type: TopicResourceType
  content: string
}

const emptyResourceForm: ResourceFormValues = {
  title: '',
  type: 'Document',
  content: '',
}

function resourceFileName(resource: TopicResource) {
  const safeName = resource.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'learning-resource'
  return `${safeName}${resource.type === 'Link' ? '.url' : '.txt'}`
}

export default function TopicDetails() {
  const { topicId } = useParams<{ topicId: string }>()
  const navigate = useNavigate()
  const { topics, saveTopic } = useTopicData()
  const { subjects } = useSubjectData()
  const { classes } = useAdminAcademicData()
  const [selectedTeacher, setSelectedTeacher] = useState<(typeof teachersData)[number] | null>(null)
  const [previewResource, setPreviewResource] = useState<TopicResource | null>(null)
  const [resourceModalOpen, setResourceModalOpen] = useState(false)
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null)
  const [resourceForm, setResourceForm] = useState<ResourceFormValues>(emptyResourceForm)
  const [resourceError, setResourceError] = useState<string | null>(null)
  const [deleteResource, setDeleteResource] = useState<TopicResource | null>(null)
  const topic = topics.find((record) => record.id === topicId)
  const subject = topic ? subjects.find((record) => record.id === topic.subjectId) : undefined
  const classRecord = topic ? classes.find((record) => record.id === topic.classId) : undefined
  const teacher = topic ? teachersData.find((record) => record.employeeId === topic.teacherId) : undefined

  useEffect(() => {
    if (!selectedTeacher && !previewResource && !resourceModalOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (resourceModalOpen) setResourceModalOpen(false)
      else if (previewResource) setPreviewResource(null)
      else setSelectedTeacher(null)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [previewResource, resourceModalOpen, selectedTeacher])

  if (!topic) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <button type="button" onClick={() => navigate('/admin/education/topics')} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Topics
        </button>
        <h2 className="text-xl font-bold text-slate-900">Topic not found</h2>
        <p className="mt-2 text-sm text-slate-500">The requested topic is unavailable. Return to Topics to choose another record.</p>
      </section>
    )
  }

  const openAddResource = () => {
    setEditingResourceId(null)
    setResourceForm(emptyResourceForm)
    setResourceError(null)
    setResourceModalOpen(true)
  }

  const openEditResource = (resource: TopicResource) => {
    setEditingResourceId(resource.id)
    setResourceForm({ title: resource.title, type: resource.type, content: resource.content })
    setResourceError(null)
    setResourceModalOpen(true)
  }

  const saveResource = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = resourceForm.title.trim()
    const content = resourceForm.content.trim()
    if (!title || !content) {
      setResourceError('Enter a resource title and content before saving.')
      return
    }
    if (resourceForm.type === 'Link') {
      try {
        const url = new URL(content)
        if (url.protocol !== 'https:' && url.protocol !== 'http:') {
          setResourceError('Enter a valid http or https link.')
          return
        }
      } catch {
        setResourceError('Enter a valid http or https link.')
        return
      }
    }
    let resourceId = 1
    while (topic.resources.some((resource) => resource.id === `resource-${topic.id}-${resourceId}`)) {
      resourceId += 1
    }
    const resource: TopicResource = {
      id: editingResourceId ?? `resource-${topic.id}-${resourceId}`,
      title,
      type: resourceForm.type,
      content,
    }
    const resources = editingResourceId
      ? topic.resources.map((record) => record.id === editingResourceId ? resource : record)
      : [...topic.resources, resource]
    saveTopic({ ...topic, resources })
    setResourceModalOpen(false)
  }

  const confirmResourceDelete = () => {
    if (!deleteResource) return
    saveTopic({
      ...topic,
      resources: topic.resources.filter((resource) => resource.id !== deleteResource.id),
    })
    setDeleteResource(null)
  }

  const downloadResource = (resource: TopicResource) => {
    const content = resource.type === 'Link'
      ? `[InternetShortcut]\r\nURL=${resource.content}\r\n`
      : resource.content
    const blob = new Blob([content], {
      type: resource.type === 'Link' ? 'application/internet-shortcut' : 'text/plain;charset=utf-8',
    })
    const url = window.URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = resourceFileName(resource)
    anchor.click()
    window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="space-y-6">
      <header className="space-y-3">
        <button type="button" onClick={() => navigate(`/admin/education/topics${subject ? `?subject=${encodeURIComponent(subject.id)}` : ''}`)} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800">
          <ArrowLeft size={17} /> Back to Topics
        </button>
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400">
            <span>Education</span><ChevronRight size={13} />
            <button type="button" onClick={() => navigate('/admin/education/topics')} className="transition hover:text-blue-600">Topics</button>
            <ChevronRight size={13} /><span>{topic.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">{topic.name}</h2>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${topic.status === 'Published' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
              {topic.status}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-500">{topic.unit || 'Unit not assigned'}</p>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Subject', value: subject?.name ?? 'Unknown', icon: BookOpen },
          { label: 'Unit', value: topic.unit || '—', icon: FileText },
          { label: 'Class', value: classRecord?.name ?? 'Unassigned', icon: Users },
          { label: 'Semester', value: String(topic.semester), icon: CalendarDays },
        ].map(({ label, value, icon: Icon }) => (
          <article key={label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <span className="block h-1 bg-blue-600" />
            <div className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">{label}</p>
                <p className="mt-2 truncate text-sm font-bold text-slate-800">{value}</p>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600"><Icon size={17} /></span>
            </div>
          </article>
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800">Topic Information</h3>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Subject</dt>
              <dd className="mt-1 text-xs font-semibold text-slate-700">
                {subject
                  ? <Link to={`/admin/education/subjects/${subject.id}`} className="text-blue-700 hover:underline">{subject.name} · {subject.code}</Link>
                  : 'Not assigned'}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Class</dt>
              <dd className="mt-1 text-xs font-semibold text-slate-700">
                {classRecord
                  ? <Link to={`/admin/education/classes/${classRecord.id}`} className="text-blue-700 hover:underline">{classRecord.name}</Link>
                  : 'Not assigned'}
              </dd>
            </div>
            <div><dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Semester</dt><dd className="mt-1 text-xs font-semibold text-slate-700">Semester {topic.semester}</dd></div>
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Assigned Teacher</dt>
              <dd className="mt-1 text-xs font-semibold">
                {teacher
                  ? <button type="button" onClick={() => setSelectedTeacher(teacher)} className="text-blue-700 hover:underline">{teacher.name}</button>
                  : <span className="text-slate-500">Not assigned</span>}
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Subtopics</h3>
              <p className="mt-1 text-xs text-slate-400">{topic.subtopics.length} items in this topic</p>
            </div>
          </div>
          {topic.subtopics.length ? (
            <ol className="mt-4 space-y-2">
              {topic.subtopics.map((subtopic, index) => (
                <li key={`${subtopic}-${index}`} className="flex items-center gap-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-blue-50 text-[10px] font-bold text-blue-700">{index + 1}</span>
                  {subtopic}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-xs text-slate-400">No subtopics have been added.</p>
          )}
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-bold text-slate-800">Learning Content</h3>
        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{topic.learningContent || 'Learning content has not been added yet.'}</p>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Learning Resources</h3>
            <p className="mt-1 text-xs text-slate-400">{topic.resources.length} attached resources · preview or download</p>
          </div>
          <button type="button" onClick={openAddResource} className="inline-flex h-9 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-3 text-xs font-semibold text-white shadow-sm transition hover:brightness-105">
            <Plus size={15} /> Add Resource
          </button>
        </div>
        {topic.resources.length ? (
          <div className="divide-y divide-slate-100">
            {topic.resources.map((resource) => (
              <article key={resource.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600"><FileText size={16} /></span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-800">{resource.title}</p>
                    <p className="mt-1 text-[10px] text-slate-400">{resource.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => setPreviewResource(resource)} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-100">
                    <ExternalLink size={13} /> Preview
                  </button>
                  <button type="button" onClick={() => downloadResource(resource)} className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 text-[10px] font-semibold text-emerald-700 transition hover:bg-emerald-100">
                    <ArrowDownToLine size={13} /> Download
                  </button>
                  <button type="button" onClick={() => openEditResource(resource)} aria-label={`Edit ${resource.title}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"><Edit2 size={14} /></button>
                  <button type="button" onClick={() => setDeleteResource(resource)} aria-label={`Delete ${resource.title}`} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"><Trash2 size={14} /></button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-xs text-slate-400">No learning resources are attached to this topic.</p>
        )}
      </section>

      {resourceModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setResourceModalOpen(false) }}>
          <form onSubmit={saveResource} className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">{editingResourceId ? 'Edit Resource' : 'Add Resource'}</h3>
                <p className="mt-1 text-xs text-slate-500">Manage a document, link, or text resource for this topic.</p>
              </div>
              <button type="button" aria-label="Close resource form" onClick={() => setResourceModalOpen(false)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={17} /></button>
            </div>
            <div className="grid gap-4">
              <label className="grid gap-1.5 text-xs font-semibold text-slate-600">
                Resource title
                <input required value={resourceForm.title} onChange={(event) => setResourceForm((current) => ({ ...current, title: event.target.value }))} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-600">
                Resource type
                <select value={resourceForm.type} onChange={(event) => {
                  const type = event.target.value
                  if (type === 'Document' || type === 'Link' || type === 'Text') {
                    setResourceForm((current) => ({ ...current, type }))
                  }
                }} className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500">
                  <option>Document</option><option>Link</option><option>Text</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-600">
                {resourceForm.type === 'Link' ? 'Web address' : 'Resource content'}
                <textarea required rows={5} value={resourceForm.content} onChange={(event) => setResourceForm((current) => ({ ...current, content: event.target.value }))} placeholder={resourceForm.type === 'Link' ? 'https://example.com/resource' : 'Enter the resource content'} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
              </label>
              {resourceError && <p role="alert" className="text-xs font-medium text-rose-600">{resourceError}</p>}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setResourceModalOpen(false)} className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="submit" className="h-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white">{editingResourceId ? 'Save Resource' : 'Add Resource'}</button>
            </div>
          </form>
        </div>
      )}

      {previewResource && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreviewResource(null) }}>
          <section role="dialog" aria-modal="true" aria-labelledby="resource-preview-title" className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xl">
            <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{previewResource.type} preview</p>
                <h3 id="resource-preview-title" className="mt-1 text-base font-bold text-slate-900">{previewResource.title}</h3>
              </div>
              <button type="button" aria-label="Close resource preview" onClick={() => setPreviewResource(null)} className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100"><X size={17} /></button>
            </header>
            <div className="max-h-[60vh] overflow-y-auto p-5">
              {previewResource.type === 'Link'
                ? <a href={previewResource.content} target="_blank" rel="noreferrer" className="break-all text-sm font-semibold text-blue-700 underline">{previewResource.content}</a>
                : <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6 text-slate-700">{previewResource.content}</pre>}
            </div>
            <footer className="flex justify-end gap-2 border-t border-slate-100 px-5 py-4">
              <button type="button" onClick={() => downloadResource(previewResource)} className="inline-flex h-9 items-center gap-2 rounded-lg bg-emerald-50 px-3 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"><ArrowDownToLine size={14} /> Download</button>
              <button type="button" onClick={() => setPreviewResource(null)} className="h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-600 hover:bg-slate-50">Close</button>
            </footer>
          </section>
        </div>
      )}

      {selectedTeacher && <TeacherDetailsModal teacher={selectedTeacher} onClose={() => setSelectedTeacher(null)} />}
      <ConfirmDeleteModal
        open={deleteResource !== null}
        title="Delete learning resource?"
        itemName={deleteResource?.title ?? ''}
        onCancel={() => setDeleteResource(null)}
        onConfirm={confirmResourceDelete}
      />
    </div>
  )
}
