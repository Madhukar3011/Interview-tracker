import { useState } from 'react'
import { motion } from 'framer-motion'
import { INTERVIEW_ROUNDS } from '../data/defaultPlan'
import { useInterview } from '../context/InterviewContext'

const RESULTS = ['Pending', 'Passed', 'Failed', 'On Hold']

export default function Journal() {
  const { journal, addJournalEntry, deleteJournalEntry } = useInterview()
  const [form, setForm] = useState({
    company: '', round: 'dsa', result: 'Pending', notes: '', date: new Date().toISOString().split('T')[0],
  })
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.company.trim()) return
    addJournalEntry(form)
    setForm({ company: '', round: 'dsa', result: 'Pending', notes: '', date: new Date().toISOString().split('T')[0] })
    setShowForm(false)
  }

  const passed = journal.filter((j) => j.result === 'Passed').length
  const failed = journal.filter((j) => j.result === 'Failed').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">📓 Interview Journal</h1>
          <p className="opacity-70">Log every interview round — learn from wins and losses</p>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          + Log Interview
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="stat bg-base-100 rounded-box shadow-sm">
          <div className="stat-value text-primary">{journal.length}</div>
          <div className="stat-desc">Total Rounds</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow-sm">
          <div className="stat-value text-success">{passed}</div>
          <div className="stat-desc">Passed</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow-sm">
          <div className="stat-value text-error">{failed}</div>
          <div className="stat-desc">Failed</div>
        </div>
      </div>

      {showForm && (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="card bg-base-100 shadow-md"
          onSubmit={handleSubmit}
        >
          <div className="card-body grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="input input-bordered"
              placeholder="Company name *"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
            />
            <input
              type="date"
              className="input input-bordered"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <select
              className="select select-bordered"
              value={form.round}
              onChange={(e) => setForm({ ...form, round: e.target.value })}
            >
              {INTERVIEW_ROUNDS.map((r) => (
                <option key={r.id} value={r.id}>{r.icon} {r.label}</option>
              ))}
            </select>
            <select
              className="select select-bordered"
              value={form.result}
              onChange={(e) => setForm({ ...form, result: e.target.value })}
            >
              {RESULTS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <textarea
              className="textarea textarea-bordered sm:col-span-2"
              placeholder="What questions were asked? What went well? What to improve?"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              rows={3}
            />
            <button type="submit" className="btn btn-primary sm:col-span-2">Save Entry</button>
          </div>
        </motion.form>
      )}

      {journal.length === 0 ? (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body items-center text-center py-12">
            <span className="text-5xl mb-4">📓</span>
            <p className="opacity-60">No interviews logged yet. After every round, write what you learned.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {journal.map((entry, i) => {
            const round = INTERVIEW_ROUNDS.find((r) => r.id === entry.round)
            return (
              <motion.div
                key={entry.id}
                className="card bg-base-100 shadow-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
              >
                <div className="card-body p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold">{entry.company}</h3>
                        <span className="badge badge-outline badge-sm">{round?.icon} {round?.label}</span>
                        <span className={`badge badge-sm ${
                          entry.result === 'Passed' ? 'badge-success' :
                          entry.result === 'Failed' ? 'badge-error' : 'badge-ghost'
                        }`}>{entry.result}</span>
                      </div>
                      <p className="text-xs opacity-50 mt-1">{entry.date}</p>
                      {entry.notes && <p className="text-sm mt-2 opacity-80">{entry.notes}</p>}
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-xs text-error"
                      onClick={() => deleteJournalEntry(entry.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
