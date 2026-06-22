import { motion, AnimatePresence } from 'framer-motion'

const panelVariants = {
  hidden: { x: '100%', opacity: 0 },
  visible: { x: 0, opacity: 1 },
  exit: { x: '100%', opacity: 0 },
}

export default function SlideInPanel({ isOpen, onClose, title, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed right-0 top-0 h-full w-full max-w-md bg-base-100 shadow-2xl z-50 overflow-y-auto"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="sticky top-0 bg-base-100 border-b border-base-300 p-4 flex items-center justify-between z-10">
              <h3 className="font-bold text-lg">{title}</h3>
              <button type="button" className="btn btn-ghost btn-sm btn-circle" onClick={onClose}>
                ✕
              </button>
            </div>
            <div className="p-4">{children}</div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
