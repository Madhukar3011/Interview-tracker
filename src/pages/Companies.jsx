import { useState } from 'react'
import { motion } from 'framer-motion'
import { COMPANY_STATUSES } from '../data/defaultPlan'
import { useInterview } from '../context/InterviewContext'

export default function Companies() {
  const { companies, addCompany, updateCompany, deleteCompany } = useInterview()
  const [form, setForm] = useState({ name: '', role: '', status: 'Applied', notes: '' })
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    addCompany(form)
    setForm({ name: '', role: '', status: 'Applied', notes: '' })
    setShowForm(false)
  }

  const statusColor = {
    Applied: 'badge-ghost',
    Screening: 'badge-info',
    Interviewing: 'badge-warning',
    Offer: 'badge-success',
    Rejected: 'badge-error',
    'On Hold': 'badge-neutral',
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">🏢 Company Tracker</h1>
          <p className="opacity-70">Track applications, interview stages, and follow-ups</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          + Add Company
        </button>
      </div>

      {showForm && (
        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card bg-base-100 shadow-md"
          onSubmit={handleSubmit}
        >
          <div className="card-body grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input className="input input-bordered" placeholder="Company name *" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className="input input-bordered" placeholder="Role (e.g. SDE-1)" value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })} />
            <select className="select select-bordered" value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {COMPANY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input className="input input-bordered" placeholder="Notes (referral, recruiter name...)" value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <button type="submit" className="btn btn-primary sm:col-span-2">Add Company</button>
          </div>
        </motion.form>
      )}

      {companies.length === 0 ? (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body items-center text-center py-12">
            <span className="text-5xl mb-4">🏢</span>
            <p className="opacity-60">Track companies you're applying to and their interview status.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companies.map((c, i) => (
            <motion.div
              key={c.id}
              className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="card-body">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="card-title text-lg">{c.name}</h3>
                    {c.role && <p className="text-sm opacity-70">{c.role}</p>}
                  </div>
                  <button type="button" className="btn btn-ghost btn-xs text-error"
                    onClick={() => deleteCompany(c.id)}>✕</button>
                </div>

                <select
                  className={`select select-sm select-bordered w-fit ${statusColor[c.status]}`}
                  value={c.status}
                  onChange={(e) => updateCompany(c.id, { status: e.target.value })}
                >
                  {COMPANY_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>

                {c.notes && <p className="text-sm opacity-60 mt-2">{c.notes}</p>}
                <p className="text-xs opacity-40">Added {c.addedAt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
