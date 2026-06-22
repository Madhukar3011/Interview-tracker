import { useState } from 'react'
import BookmarkList from '../components/bookmarks/BookmarkList'
import QuestionModal from '../components/interview/QuestionModal'
import { useInterview } from '../context/InterviewContext'

export default function Bookmarks() {
  const { bookmarks } = useInterview()
  const [selected, setSelected] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleSelect = (question) => {
    setSelected(question)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">🔖 Bookmarked Questions</h1>
        <p className="opacity-70">
          {bookmarks.length} question{bookmarks.length !== 1 ? 's' : ''} saved for review
        </p>
      </div>

      <BookmarkList onSelect={handleSelect} />

      <QuestionModal
        question={selected}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}
