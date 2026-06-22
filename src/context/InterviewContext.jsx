import { createContext, useContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { DEFAULT_PROGRESS, DAILY_CHECKLIST } from '../data/defaultPlan'

const InterviewContext = createContext(null)

function getToday() {
  return new Date().toISOString().split('T')[0]
}

export function InterviewProvider({ children }) {
  const [progress, setProgress] = useLocalStorage('interview-progress', DEFAULT_PROGRESS)
  const [checklist, setChecklist] = useLocalStorage('daily-checklist', DAILY_CHECKLIST)
  const [bookmarks, setBookmarks] = useLocalStorage('bookmarked-questions', [])
  const [theme, setTheme] = useLocalStorage('app-theme', 'corporate')
  const [practiceHistory, setPracticeHistory] = useLocalStorage('practice-history', [])
  const [journal, setJournal] = useLocalStorage('interview-journal', [])
  const [companies, setCompanies] = useLocalStorage('company-tracker', [])
  const [studyStreak, setStudyStreak] = useLocalStorage('study-streak', { count: 0, lastDate: '' })

  const updateStreak = useCallback(() => {
    const today = getToday()
    setStudyStreak((prev) => {
      if (prev.lastDate === today) return prev
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      const yesterdayStr = yesterday.toISOString().split('T')[0]
      const newCount = prev.lastDate === yesterdayStr ? prev.count + 1 : 1
      return { count: newCount, lastDate: today }
    })
  }, [setStudyStreak])

  const toggleChecklistItem = useCallback((id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    )
    updateStreak()
  }, [setChecklist, updateStreak])

  const incrementProgress = useCallback((skillId) => {
    setProgress((prev) => {
      const skill = prev[skillId]
      if (!skill || skill.completed >= skill.total) return prev
      return {
        ...prev,
        [skillId]: { ...skill, completed: skill.completed + 1, hours: skill.hours + 0.5 },
      }
    })
    updateStreak()
  }, [setProgress, updateStreak])

  const toggleBookmark = useCallback((question) => {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.id === question.id)
      if (exists) return prev.filter((b) => b.id !== question.id)
      return [...prev, { ...question, bookmarkedAt: new Date().toISOString() }]
    })
  }, [setBookmarks])

  const isBookmarked = useCallback(
    (id) => bookmarks.some((b) => b.id === id),
    [bookmarks]
  )

  const resetChecklist = useCallback(() => {
    setChecklist(DAILY_CHECKLIST.map((item) => ({ ...item, done: false })))
  }, [setChecklist])

  const addPracticeRecord = useCallback((record) => {
    setPracticeHistory((prev) => [
      { ...record, id: `practice-${Date.now()}`, date: new Date().toISOString() },
      ...prev,
    ].slice(0, 100))
    updateStreak()
  }, [setPracticeHistory, updateStreak])

  const addJournalEntry = useCallback((entry) => {
    setJournal((prev) => [
      { ...entry, id: `journal-${Date.now()}`, date: entry.date || getToday() },
      ...prev,
    ])
    updateStreak()
  }, [setJournal, updateStreak])

  const deleteJournalEntry = useCallback((id) => {
    setJournal((prev) => prev.filter((j) => j.id !== id))
  }, [setJournal])

  const addCompany = useCallback((company) => {
    setCompanies((prev) => [
      { ...company, id: `company-${Date.now()}`, addedAt: getToday() },
      ...prev,
    ])
  }, [setCompanies])

  const updateCompany = useCallback((id, updates) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    )
  }, [setCompanies])

  const deleteCompany = useCallback((id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id))
  }, [setCompanies])

  const avgScore = practiceHistory.length
    ? Math.round(practiceHistory.reduce((s, p) => s + (p.score || 0), 0) / practiceHistory.length * 10) / 10
    : 0

  const value = {
    progress,
    checklist,
    bookmarks,
    theme,
    practiceHistory,
    journal,
    companies,
    studyStreak,
    avgScore,
    setTheme,
    toggleChecklistItem,
    incrementProgress,
    toggleBookmark,
    isBookmarked,
    resetChecklist,
    addPracticeRecord,
    addJournalEntry,
    deleteJournalEntry,
    addCompany,
    updateCompany,
    deleteCompany,
    checklistDone: checklist.filter((c) => c.done).length,
    checklistTotal: checklist.length,
  }

  return (
    <InterviewContext.Provider value={value}>
      {children}
    </InterviewContext.Provider>
  )
}

export function useInterview() {
  const context = useContext(InterviewContext)
  if (!context) throw new Error('useInterview must be used within InterviewProvider')
  return context
}
