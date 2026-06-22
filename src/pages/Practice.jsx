import { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILLS, FALLBACK_QUESTIONS } from '../data/defaultPlan'
import { generateQuestions } from '../services/aiService'
import QuestionModal from '../components/interview/QuestionModal'
import AnswerPractice from '../components/practice/AnswerPractice'
import { useInterview } from '../context/InterviewContext'

export default function Practice() {
  const [skill, setSkill] = useState('javascript')
  const [question, setQuestion] = useState(null)
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const { practiceHistory } = useInterview()

  const loadQuestion = async () => {
    setLoading(true)
    try {
      const questions = await generateQuestions(skill, 1, 'Mixed')
      setQuestion(questions[0])
    } catch {
      const fallback = FALLBACK_QUESTIONS[skill]
      setQuestion(fallback[Math.floor(Math.random() * fallback.length)])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">💪 Practice Mode</h1>
        <p className="opacity-70">Answer questions and get instant AI feedback — like a real interviewer</p>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">Choose Skill</h2>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`btn btn-sm ${skill === s.id ? `btn-${s.color}` : 'btn-outline'}`}
                onClick={() => { setSkill(s.id); setQuestion(null) }}
              >
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary mt-4 gap-2"
            onClick={loadQuestion}
            disabled={loading}
          >
            {loading ? (
              <><span className="loading loading-spinner loading-sm" /> Loading...</>
            ) : (
              <>🎲 Get Random Question</>
            )}
          </button>
        </div>
      </div>

      {question && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card bg-base-100 shadow-md"
        >
          <div className="card-body">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex gap-2 mb-2">
                  <span className="badge badge-outline">{question.difficulty}</span>
                  <span className="badge badge-ghost">{question.topic}</span>
                </div>
                <h3 className="text-lg font-semibold">{question.question}</h3>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setModalOpen(true)}
              >
                Full View
              </button>
            </div>
            <div className="divider" />
            <AnswerPractice question={question} skill={skill} />
          </div>
        </motion.div>
      )}

      {practiceHistory.length > 0 && (
        <div className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h2 className="card-title">📊 Recent Practice Sessions</h2>
            <div className="overflow-x-auto">
              <table className="table table-sm">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Skill</th>
                    <th>Score</th>
                    <th>Verdict</th>
                    <th>Question</th>
                  </tr>
                </thead>
                <tbody>
                  {practiceHistory.slice(0, 10).map((p) => (
                    <tr key={p.id}>
                      <td className="text-xs">{new Date(p.date).toLocaleDateString()}</td>
                      <td><span className="badge badge-sm badge-outline">{p.skill}</span></td>
                      <td className="font-bold">{p.score}/10</td>
                      <td>
                        <span className={`badge badge-sm ${
                          p.verdict === 'Strong' ? 'badge-success' :
                          p.verdict === 'Average' ? 'badge-warning' : 'badge-error'
                        }`}>{p.verdict}</span>
                      </td>
                      <td className="text-xs max-w-xs truncate">{p.question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <QuestionModal question={question} isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
