import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useInterview } from '../../context/InterviewContext'

export default function StatsOverview() {
  const {
    progress, checklistDone, checklistTotal, bookmarks,
    studyStreak, avgScore, practiceHistory, companies,
  } = useInterview()

  const totalCompleted = Object.values(progress).reduce((sum, s) => sum + s.completed, 0)
  const totalTopics = Object.values(progress).reduce((sum, s) => sum + s.total, 0)
  const totalHours = Object.values(progress).reduce((sum, s) => sum + s.hours, 0)
  const overallPercent = Math.round((totalCompleted / totalTopics) * 100)
  const activeCompanies = companies.filter((c) => !['Rejected', 'Offer'].includes(c.status)).length

  const stats = [
    { label: 'Overall Progress', value: `${overallPercent}%`, icon: '📈', color: 'text-primary' },
    { label: 'Study Streak', value: `${studyStreak.count} days`, icon: '🔥', color: 'text-error' },
    { label: 'Avg AI Score', value: avgScore ? `${avgScore}/10` : '—', icon: '🎯', color: 'text-secondary' },
    { label: 'Practice Sessions', value: practiceHistory.length, icon: '💪', color: 'text-accent' },
    { label: 'Today\'s Tasks', value: `${checklistDone}/${checklistTotal}`, icon: '✅', color: 'text-success' },
    { label: 'Bookmarks', value: bookmarks.length, icon: '🔖', color: 'text-info' },
    { label: 'Study Hours', value: `${Math.round(totalHours)}h`, icon: '⏱️', color: 'text-warning' },
    { label: 'Active Applications', value: activeCompanies, icon: '🏢', color: 'text-neutral' },
  ]

  return (
    <div className="card bg-gradient-to-br from-primary/10 to-secondary/10 shadow-md">
      <div className="card-body">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="card-title text-2xl">Welcome back, Future Engineer! 👋</h2>
            <p className="opacity-70">
              {studyStreak.count > 0
                ? `${studyStreak.count}-day streak — keep going!`
                : 'Start today — consistency cracks interviews.'}
            </p>
          </div>
          <div className="flex gap-2">
            <Link to="/practice" className="btn btn-primary btn-sm gap-1">
              💪 Practice
            </Link>
            <Link to="/interview" className="btn btn-outline btn-sm gap-1">
              🎯 Mock Interview
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat bg-base-100 rounded-box shadow-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="stat-figure text-2xl">{stat.icon}</div>
              <div className={`stat-value text-lg ${stat.color}`}>{stat.value}</div>
              <div className="stat-desc text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
