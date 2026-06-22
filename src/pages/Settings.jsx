import { useInterview } from '../context/InterviewContext'
import { isAIConfigured, getActiveProvider } from '../services/aiService'
import { SKILLS } from '../data/defaultPlan'

const themes = ['corporate', 'light', 'dark', 'cupcake', 'dracula']

export default function Settings() {
  const { theme, setTheme, practiceHistory, studyStreak, journal, companies } = useInterview()

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">⚙️ Settings</h1>
        <p className="opacity-70">Customize your interview prep experience</p>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">🎨 Theme</h2>
          <div className="flex flex-wrap gap-2">
            {themes.map((t) => (
              <button
                key={t}
                type="button"
                className={`btn btn-sm capitalize ${theme === t ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setTheme(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">🤖 AI Configuration</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Sarvam AI</span>
              <span className={`badge ${isAIConfigured() ? 'badge-success' : 'badge-ghost'}`}>
                {isAIConfigured() ? 'Connected' : 'Not configured'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Active Provider</span>
              <span className="badge badge-outline">{getActiveProvider()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Skills Covered</span>
              <span className="badge badge-primary">{SKILLS.length} tracks</span>
            </div>
          </div>
          <div className="alert alert-info mt-4 text-sm">
            <span>API key is stored in <code className="text-xs">.env</code> as <code className="text-xs">VITE_SARVAM_API_KEY</code>. Never commit this file to git.</span>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">📊 Your Stats</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-base-200 rounded-lg p-3">
              <p className="opacity-60">Study Streak</p>
              <p className="text-xl font-bold">{studyStreak.count} days</p>
            </div>
            <div className="bg-base-200 rounded-lg p-3">
              <p className="opacity-60">Practice Sessions</p>
              <p className="text-xl font-bold">{practiceHistory.length}</p>
            </div>
            <div className="bg-base-200 rounded-lg p-3">
              <p className="opacity-60">Journal Entries</p>
              <p className="text-xl font-bold">{journal.length}</p>
            </div>
            <div className="bg-base-200 rounded-lg p-3">
              <p className="opacity-60">Companies Tracked</p>
              <p className="text-xl font-bold">{companies.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="card-title">📦 Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {['React 19', 'Vite 8', 'Tailwind CSS 4', 'DaisyUI 5', 'Framer Motion', 'Sarvam AI', 'React Router'].map((tech) => (
              <span key={tech} className="badge badge-outline">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
