import { motion } from 'framer-motion'
import { useTimer } from '../../hooks/useTimer'

export default function MockTimer({ duration = 45 }) {
  const timer = useTimer(duration)

  const getProgressColor = () => {
    if (timer.progress > 80) return 'progress-error'
    if (timer.progress > 50) return 'progress-warning'
    return 'progress-primary'
  }

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body items-center">
        <h2 className="card-title">⏱️ Mock Interview Timer</h2>

        <motion.div
          className="text-6xl font-mono font-bold tabular-nums"
          key={timer.formatted}
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          {timer.formatted}
        </motion.div>

        <progress
          className={`progress ${getProgressColor()} w-full max-w-xs`}
          value={timer.progress}
          max={100}
        />

        <div className="flex gap-2 mt-2">
          {!timer.isRunning ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={timer.start}>
              ▶ Start
            </button>
          ) : (
            <button type="button" className="btn btn-warning btn-sm" onClick={timer.pause}>
              ⏸ Pause
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => timer.reset(duration)}>
            ↺ Reset
          </button>
        </div>

        {timer.secondsLeft === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="alert alert-success mt-2"
          >
            <span>🎉 Time's up! Great practice session.</span>
          </motion.div>
        )}
      </div>
    </div>
  )
}
