import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { InterviewProvider, useInterview } from './context/InterviewContext'
import Navbar from './components/layout/Navbar'
import PageTransition from './components/layout/PageTransition'
import Dashboard from './pages/Dashboard'
import Practice from './pages/Practice'
import InterviewMode from './pages/InterviewMode'
import Roadmap from './pages/Roadmap'
import Journal from './pages/Journal'
import Companies from './pages/Companies'
import Bookmarks from './pages/Bookmarks'
import Settings from './pages/Settings'

function ThemedLayout() {
  const { theme } = useInterview()
  const location = useLocation()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
            <Route path="/practice" element={<PageTransition><Practice /></PageTransition>} />
            <Route path="/interview" element={<PageTransition><InterviewMode /></PageTransition>} />
            <Route path="/roadmap" element={<PageTransition><Roadmap /></PageTransition>} />
            <Route path="/journal" element={<PageTransition><Journal /></PageTransition>} />
            <Route path="/companies" element={<PageTransition><Companies /></PageTransition>} />
            <Route path="/bookmarks" element={<PageTransition><Bookmarks /></PageTransition>} />
            <Route path="/settings" element={<PageTransition><Settings /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <footer className="footer footer-center p-4 bg-base-100 text-base-content opacity-60 text-sm">
        <p>AI Interview Preparation Tracker — Crack Real Interviews</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <InterviewProvider>
      <BrowserRouter>
        <ThemedLayout />
      </BrowserRouter>
    </InterviewProvider>
  )
}
