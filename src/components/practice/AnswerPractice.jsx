import { useState } from 'react'
import { motion } from 'framer-motion'
import { evaluateAnswer } from '../../services/aiService'
import { useInterview } from '../../context/InterviewContext'

export default function AnswerPractice({ question, skill }) {
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const { addPracticeRecord, incrementProgress } = useInterview()

  const handleSubmit = async () => {
    if (!answer.trim() || answer.trim().length < 20) return
    setLoading(true)
    setResult(null)
    try {
      const evaluation = await evaluateAnswer(question.question, answer, skill || question.skill || 'dsa')
      setResult(evaluation)
      addPracticeRecord({
        question: question.question,
        skill: skill || question.skill,
        answer: answer.trim(),
        score: evaluation.score,
        verdict: evaluation.verdict,
      })
      incrementProgress(skill || question.skill || 'dsa')
    } catch {
      setResult({
        score: 0,
        verdict: 'Error',
        strengths: [],
        improvements: ['Could not evaluate — check API connection'],
        modelAnswer: '',
        followUp: '',
      })
    } finally {
      setLoading(false)
    }
  }

  const scoreColor = (score) => {
    if (score >= 8) return 'text-success'
    if (score >= 5) return 'text-warning'
    return 'text-error'
  }

  return (
    <div className="space-y-4">
      <textarea
        className="textarea textarea-bordered w-full min-h-32"
        placeholder="Type your answer here... (min 20 characters). Use STAR method for HR questions."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button
        type="button"
        className="btn btn-primary btn-sm gap-2"
        onClick={handleSubmit}
        disabled={loading || answer.trim().length < 20}
      >
        {loading ? (
          <>
            <span className="loading loading-spinner loading-sm" />
            AI Evaluating...
          </>
        ) : (
          <>🎯 Submit for AI Feedback</>
        )}
      </button>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-4">
            <div className={`text-4xl font-bold ${scoreColor(result.score)}`}>
              {result.score}/10
            </div>
            <span className={`badge badge-lg ${
              result.verdict === 'Strong' ? 'badge-success' :
              result.verdict === 'Average' ? 'badge-warning' : 'badge-error'
            }`}>
              {result.verdict}
            </span>
          </div>

          {result.strengths?.length > 0 && (
            <div className="alert alert-success text-sm">
              <div>
                <p className="font-semibold">✅ Strengths</p>
                <ul className="list-disc list-inside">
                  {result.strengths.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          )}

          {result.improvements?.length > 0 && (
            <div className="alert alert-warning text-sm">
              <div>
                <p className="font-semibold">📈 Improve</p>
                <ul className="list-disc list-inside">
                  {result.improvements.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          )}

          {result.modelAnswer && (
            <div className="bg-base-200 rounded-lg p-4 text-sm">
              <p className="font-semibold mb-1">💡 Ideal Answer</p>
              <p className="opacity-80">{result.modelAnswer}</p>
            </div>
          )}

          {result.followUp && (
            <div className="bg-primary/10 rounded-lg p-3 text-sm">
              <p className="font-semibold">🔄 Follow-up Question</p>
              <p>{result.followUp}</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
