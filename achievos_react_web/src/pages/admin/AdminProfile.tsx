import { useState, type FormEvent } from 'react'
import { ChevronRight, Save, UserRound } from 'lucide-react'
import { useAuth } from '../../app/providers/AuthProvider'

export default function AdminProfile() {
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
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex items-center gap-1.5 text-xs text-slate-400"><span>Admin Portal</span><ChevronRight size={13} /><span>Profile</span></div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Edit Profile</h2>
        <p className="mt-1.5 text-sm text-slate-500">Update the account details used in your admin portal.</p>
      </div>
      <form onSubmit={saveProfile} className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center gap-4 border-b border-slate-100 pb-6">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><UserRound size={25} /></span>
          <div><h3 className="font-bold text-slate-800">Account information</h3><p className="mt-1 text-xs text-slate-500">Changes apply to this signed-in session.</p></div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-1.5 text-xs font-semibold text-slate-600">Full name
            <input required value={name} onChange={(event) => { setName(event.target.value); setSaved(false) }} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
          </label>
          <label className="grid gap-1.5 text-xs font-semibold text-slate-600">Email address
            <input required type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false) }} className="h-10 rounded-lg border border-slate-200 px-3 text-sm font-normal text-slate-700 outline-none focus:border-blue-500" />
          </label>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          {saved && <span role="status" className="text-xs font-medium text-emerald-700">Profile updated.</span>}
          <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-4 text-sm font-semibold text-white"><Save size={16} /> Save changes</button>
        </div>
      </form>
    </div>
  )
}
