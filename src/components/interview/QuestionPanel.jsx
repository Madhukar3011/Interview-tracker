import { motion } from 'framer-motion'
import { useInterview } from '../../context/InterviewContext'

const difficultyColors = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-error',
}

export default function QuestionPanel({ questions, onSelect, currentIndex, onNext, onPrev }) {
  const { toggleBookmark, isBookmarked } = useInterview()

  if (!questions.length) {
    return (
      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center">
          <p className="opacity-60">Generate questions to start practicing</p>
        </div>
      </div>
    )
  }

  const current = questions[currentIndex]

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="card-title">📝 Interview Questions</h2>
          <span className="badge badge-outline">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="bg-base-200 rounded-xl p-6 mt-4 min-h-[160px] flex flex-col justify-between"
        >
          <div>
            <div className="flex gap-2 mb-3">
              <span className={`badge ${difficultyColors[current.difficulty]}`}>
                {current.difficulty}
              </span>
              <span className="badge badge-outline">{current.topic}</span>
            </div>
            <p className="text-lg font-medium leading-relaxed">{current.question}</p>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button
              type="button"
              className={`btn btn-sm ${isBookmarked(current.id) ? 'btn-warning' : 'btn-ghost'}`}
              onClick={() => toggleBookmark(current)}
            >
              {isBookmarked(current.id) ? '★ Bookmarked' : '☆ Bookmark'}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onSelect(current)}>
              View Details
            </button>
          </div>
        </motion.div>

        <div className="flex justify-between mt-4">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onPrev}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onNext}
            disabled={currentIndex === questions.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
