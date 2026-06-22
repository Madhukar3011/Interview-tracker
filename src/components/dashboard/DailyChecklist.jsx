import { motion, AnimatePresence } from 'framer-motion'
import { useInterview } from '../../context/InterviewContext'

const checkVariants = {
  unchecked: { scale: 1 },
  checked: { scale: [1, 1.2, 1], transition: { duration: 0.3 } },
}

export default function DailyChecklist() {
  const { checklist, toggleChecklistItem, checklistDone, checklistTotal, resetChecklist } = useInterview()
  const percent = Math.round((checklistDone / checklistTotal) * 100)

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="card-title">✅ Daily Checklist</h2>
          <div className="flex items-center gap-2">
            <span className="badge badge-outline">{checklistDone}/{checklistTotal}</span>
            <button type="button" className="btn btn-ghost btn-xs" onClick={resetChecklist}>
              Reset
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <progress className="progress progress-success flex-1" value={checklistDone} max={checklistTotal} />
          <motion.span
            key={percent}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-sm font-semibold text-success"
          >
            {percent}%
          </motion.span>
        </div>

        <ul className="space-y-2">
          <AnimatePresence>
            {checklist.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  item.done ? 'bg-success/10' : 'bg-base-200 hover:bg-base-300'
                }`}
              >
                <motion.button
                  type="button"
                  variants={checkVariants}
                  animate={item.done ? 'checked' : 'unchecked'}
                  className={`btn btn-sm btn-circle ${item.done ? 'btn-success' : 'btn-outline'}`}
                  onClick={() => toggleChecklistItem(item.id)}
                  aria-label={item.label}
                >
                  {item.done ? '✓' : ''}
                </motion.button>
                <span className={item.done ? 'line-through opacity-60' : ''}>
                  {item.label}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  )
}
