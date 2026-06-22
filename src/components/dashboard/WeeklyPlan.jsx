import { motion } from 'framer-motion'
import { WEEKLY_PLAN } from '../../data/defaultPlan'

const focusColors = {
  DSA: 'badge-primary',
  React: 'badge-secondary',
  'System Design': 'badge-accent',
  JavaScript: 'badge-info',
  Python: 'badge-success',
  Java: 'badge-warning',
  Mixed: 'badge-info',
  Rest: 'badge-ghost',
  'React + HR': 'badge-secondary',
}

export default function WeeklyPlan() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short' })

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">
        <h2 className="card-title">📅 Weekly Interview Plan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 mt-2">
          {WEEKLY_PLAN.map((day, i) => {
            const isToday = day.day === today
            return (
              <motion.div
                key={day.day}
                className={`card bg-base-200 border-2 ${isToday ? 'border-primary' : 'border-transparent'}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="card-body p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">{day.day}</span>
                    {isToday && <span className="badge badge-primary badge-sm">Today</span>}
                  </div>
                  <span className={`badge ${focusColors[day.focus] || 'badge-ghost'} badge-sm w-fit`}>
                    {day.focus}
                  </span>
                  <ul className="text-sm mt-2 space-y-1">
                    {day.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
