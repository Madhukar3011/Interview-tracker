import { useState } from 'react'
import { motion } from 'framer-motion'
import { SKILLS } from '../../data/defaultPlan'
import { generateQuestions, isAIConfigured, getActiveProvider } from '../../services/aiService'
import { useInterview } from '../../context/InterviewContext'

const DIFFICULTIES = ['Mixed', 'Easy', 'Medium', 'Hard']

export default function AIQuestionGenerator({ onQuestionsGenerated }) {
  const [selectedSkill, setSelectedSkill] = useState('dsa')
  const [difficulty, setDifficulty] = useState('Mixed')
  const [count, setCount] = useState(3)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { incrementProgress } = useInterview()

  const handleGenerate = async () => {
    setLoading(true)
    setError('')
    try {
      const questions = await generateQuestions(selectedSkill, count, difficulty)
      onQuestionsGenerated(questions)
      incrementProgress(selectedSkill)
    } catch (err) {
      setError(err.message || 'Failed to generate questions')
    } finally {
      setLoading(false)
    }
  }

  const provider = getActiveProvider()

  return (
    <div className="card bg-base-100 shadow-md">
      <div className="card-body">
        <h2 className="card-title">🤖 AI Question Generator</h2>
        <p className="text-sm opacity-70">
          {isAIConfigured()
            ? `Live AI via ${provider} — real interview questions`
            : 'Using curated questions — add Sarvam API key in .env'}
        </p>

        <div className="flex flex-wrap gap-2 mt-2">
          {SKILLS.map((skill) => (
            <button
              key={skill.id}
              type="button"
              className={`btn btn-xs sm:btn-sm ${selectedSkill === skill.id ? `btn-${skill.color}` : 'btn-outline'}`}
              onClick={() => setSelectedSkill(skill.id)}
            >
              {skill.icon} {skill.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-3 items-center">
          <span className="text-sm font-medium">Difficulty:</span>
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              type="button"
              className={`btn btn-xs ${difficulty === d ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setDifficulty(d)}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-2">
          <span className="text-sm">Count:</span>
          {[3, 5, 10].map((n) => (
            <button
              key={n}
              type="button"
              className={`btn btn-xs btn-circle ${count === n ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setCount(n)}
            >
              {n}
            </button>
          ))}
        </div>

        <motion.button
          type="button"
          className="btn btn-primary mt-4 gap-2"
          onClick={handleGenerate}
          disabled={loading}
          whileTap={{ scale: 0.97 }}
        >
          {loading ? (
            <>
              <span className="loading loading-spinner loading-sm" />
              Generating...
            </>
          ) : (
            <>✨ Generate {count} Questions</>
          )}
        </motion.button>

        {error && (
          <div className="alert alert-error mt-2 text-sm">
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  )
}
