import { motion } from 'framer-motion'
import { SKILLS } from '../../data/defaultPlan'

const colorMap = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  neutral: 'bg-neutral',
}

// 1. Added a fallback default object for 'data'
function SkillCard({ skill, data = { completed: 0, total: 0, hours: 0 } }) {
  
  // 2. Safely calculate percent, avoiding NaN or Infinity if total is 0 or undefined
  const totalTopics = data?.total || 0;
  const completedTopics = data?.completed || 0;
  const percent = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return (
    <motion.div
      className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow"
      whileHover={{ y: -4 }}
      layout
    >
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-lg">
            <span>{skill.icon}</span> {skill.label}
          </h3>
          <span className={`badge badge-${skill.color || 'primary'}`}>{percent}%</span>
        </div>

        <div className="flex justify-between text-sm opacity-70">
          <span>{completedTopics} / {totalTopics} topics</span>
          <span>{data?.hours || 0}h studied</span>
        </div>

        <progress
          className={`progress progress-${skill.color || 'primary'} w-full`}
          value={completedTopics}
          max={totalTopics || 100} // Avoid progress bar bugs with 0 max
        />

        <motion.div
          className="h-1 rounded-full bg-base-300 overflow-hidden mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className={`h-full ${colorMap[skill.color] || 'bg-primary'}`}
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function SkillProgressCard({ progress }) {
  // 3. Add a loading/fallback state if the entire progress object is missing
  if (!progress) {
    return <div className="text-center p-4 opacity-50">Loading progress...</div>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {SKILLS.map((skill, i) => (
        <motion.div
          key={skill.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          {/* Fallback to empty object if skill.id key doesn't exist yet */}
          <SkillCard skill={skill} data={progress[skill.id]} />
        </motion.div>
      ))}
    </div>
  )
}
