import { useState } from 'react'
import { motion } from 'framer-motion'
import MockTimer from '../components/interview/MockTimer'
import QuestionPanel from '../components/interview/QuestionPanel'
import QuestionModal from '../components/interview/QuestionModal'
import SlideInPanel from '../components/interview/SlideInPanel'
import AIQuestionGenerator from '../components/ai/AIQuestionGenerator'

export default function InterviewMode() {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedQuestion, setSelectedQuestion] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)

  const handleQuestionsGenerated = (newQuestions) => {
    setQuestions(newQuestions)
    setCurrentIndex(0)
    setPanelOpen(true)
  }

  const handleSelect = (question) => {
    setSelectedQuestion(question)
    setModalOpen(true)
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">🎯 Mock Interview Mode</h1>
          <p className="opacity-70">Practice under timed conditions with AI-generated questions</p>
        </div>
        {questions.length > 0 && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setPanelOpen(true)}
          >
            📋 View All Questions ({questions.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MockTimer duration={45} />
        <AIQuestionGenerator onQuestionsGenerated={handleQuestionsGenerated} />
      </div>

      {questions.length > 0 && (
        <QuestionPanel
          questions={questions}
          currentIndex={currentIndex}
          onSelect={handleSelect}
          onNext={() => setCurrentIndex((i) => Math.min(i + 1, questions.length - 1))}
          onPrev={() => setCurrentIndex((i) => Math.max(i - 1, 0))}
        />
      )}

      <QuestionModal
        question={selectedQuestion}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      <SlideInPanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        title="📋 Question Bank"
      >
        <div className="space-y-3">
          {questions.map((q, i) => (
            <motion.div
              key={q.id}
              className={`card bg-base-200 cursor-pointer hover:bg-base-300 transition-colors ${
                i === currentIndex ? 'ring-2 ring-primary' : ''
              }`}
              whileHover={{ x: 4 }}
              onClick={() => {
                setCurrentIndex(i)
                setPanelOpen(false)
              }}
            >
              <div className="card-body p-4">
                <div className="flex gap-2 mb-1">
                  <span className="badge badge-sm badge-outline">{q.difficulty}</span>
                  <span className="badge badge-sm badge-ghost">{q.topic}</span>
                </div>
                <p className="text-sm">{q.question}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </SlideInPanel>
    </motion.div>
  )
}
