import { motion } from 'framer-motion'
import { useInterview } from '../../context/InterviewContext'

const difficultyColors = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-error',
}

export default function BookmarkList({ onSelect }) {
  const { bookmarks, toggleBookmark } = useInterview()

  if (!bookmarks.length) {
    return (
      <div className="card bg-base-100 shadow-md">
        <div className="card-body items-center text-center py-12">
          <span className="text-5xl mb-4">🔖</span>
          <h3 className="font-bold text-lg">No bookmarks yet</h3>
          <p className="opacity-60 text-sm">Bookmark questions during mock interviews to review later.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((q, i) => (
        <motion.div
          key={q.id}
          className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect?.(q)}
        >
          <div className="card-body p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex gap-2 mb-2">
                  <span className={`badge badge-sm ${difficultyColors[q.difficulty]}`}>
                    {q.difficulty}
                  </span>
                  <span className="badge badge-outline badge-sm">{q.topic}</span>
                </div>
                <p className="font-medium">{q.question}</p>
                {q.bookmarkedAt && (
                  <p className="text-xs opacity-50 mt-2">
                    Saved {new Date(q.bookmarkedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="btn btn-warning btn-sm btn-circle shrink-0"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleBookmark(q)
                }}
                aria-label="Remove bookmark"
              >
                ★
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
