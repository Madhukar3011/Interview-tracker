import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getHint, getModelAnswer } from '../../services/aiService'
import { useInterview } from '../../context/InterviewContext'
import AnswerPractice from '../practice/AnswerPractice'

const difficultyColors = {
  Easy: 'badge-success',
  Medium: 'badge-warning',
  Hard: 'badge-error',
}

const TABS = ['Practice', 'Hint', 'Model Answer', 'Tips']

export default function QuestionModal({ question, isOpen, onClose }) {
  const { toggleBookmark, isBookmarked } = useInterview()
  const [activeTab, setActiveTab] = useState('Practice')
  const [hint, setHint] = useState('')
  const [modelAnswer, setModelAnswer] = useState('')
  const [loadingHint, setLoadingHint] = useState(false)
  const [loadingModel, setLoadingModel] = useState(false)

  if (!question) return null

  const bookmarked = isBookmarked(question.id)
  const skill = question.skill || 'dsa'

  const loadHint = async () => {
    if (hint) return
    setLoadingHint(true)
    const h = await getHint(question.question, skill)
    setHint(h)
    setLoadingHint(false)
  }

  const loadModelAnswer = async () => {
    if (modelAnswer) return
    setLoadingModel(true)
    const m = await getModelAnswer(question.question, skill)
    setModelAnswer(m)
    setLoadingModel(false)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab === 'Hint') loadHint()
    if (tab === 'Model Answer') loadModelAnswer()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <dialog className="modal modal-open">
          <motion.div
            className="modal-box max-w-3xl max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex flex-wrap gap-2">
                <span className={`badge ${difficultyColors[question.difficulty] || 'badge-ghost'}`}>
                  {question.difficulty}
                </span>
                <span className="badge badge-outline">{question.topic}</span>
                {question.source && (
                  <span className="badge badge-ghost badge-sm">{question.source}</span>
                )}
              </div>
              <button
                type="button"
                className={`btn btn-sm btn-circle ${bookmarked ? 'btn-warning' : 'btn-ghost'}`}
                onClick={() => toggleBookmark(question)}
                aria-label="Bookmark"
              >
                {bookmarked ? '★' : '☆'}
              </button>
            </div>

            <h3 className="font-bold text-xl leading-relaxed mb-4">{question.question}</h3>

            <div role="tablist" className="tabs tabs-boxed mb-4">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  className={`tab ${activeTab === tab ? 'tab-active' : ''}`}
                  onClick={() => handleTabChange(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === 'Practice' && (
              <AnswerPractice question={question} skill={skill} />
            )}

            {activeTab === 'Hint' && (
              <div className="bg-info/10 rounded-lg p-4">
                {loadingHint ? (
                  <span className="loading loading-dots loading-md" />
                ) : (
                  <p>{hint || question.hint || 'Loading hint...'}</p>
                )}
              </div>
            )}

            {activeTab === 'Model Answer' && (
              <div className="bg-success/10 rounded-lg p-4">
                {loadingModel ? (
                  <span className="loading loading-dots loading-md" />
                ) : (
                  <p>{modelAnswer || 'Loading model answer...'}</p>
                )}
              </div>
            )}

            {activeTab === 'Tips' && (
              <div className="space-y-3 text-sm">
                <ul className="list-disc list-inside space-y-1 opacity-80">
                  <li>Clarify requirements before diving in</li>
                  <li>Think out loud — interviewers value your process</li>
                  <li>Start with brute force, then optimize</li>
                  <li>Discuss trade-offs and edge cases</li>
                  <li>For HR: use STAR method (Situation, Task, Action, Result)</li>
                  <li>End with a question for the interviewer</li>
                </ul>
              </div>
            )}

            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
          <form method="dialog" className="modal-backdrop">
            <button type="button" onClick={onClose}>close</button>
          </form>
        </dialog>
      )}
    </AnimatePresence>
  )
}
