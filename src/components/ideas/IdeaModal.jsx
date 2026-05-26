import { motion } from 'framer-motion'
import { getCategoryMeta } from '../../data/dates'
import Button from '../ui/Button'
import Daisy from '../floral/Daisy'

function formatLabel(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (s) => s.toUpperCase())
}

function getExtraFields(idea) {
  const hidden = new Set(['category', 'title', 'duration', 'type', 'description'])
  return Object.entries(idea).filter(
    ([k, v]) => !hidden.has(k) && v != null && String(v).trim() !== '',
  )
}

export default function IdeaModal({ idea, onClose }) {
  const meta = getCategoryMeta(idea.category)
  const extras = getExtraFields(idea)

  return (
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="presentation"
      >
        <motion.div
          className="absolute inset-0 bg-lavender-900/25 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <motion.article
          role="dialog"
          aria-modal="true"
          aria-labelledby="idea-title"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-4xl bg-gradient-to-b from-white to-lavender-50/90 p-6 shadow-card ring-1 ring-lavender-100 sm:p-8"
        >
          <div className="absolute right-6 top-6 opacity-40">
            <Daisy size={32} />
          </div>

          {meta && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-100/80 px-3 py-1 text-xs font-semibold text-lavender-600">
              <span aria-hidden>{meta.emoji}</span>
              {meta.label}
            </span>
          )}

          <h2
            id="idea-title"
            className="mt-4 pr-8 font-display text-2xl font-semibold leading-tight text-lavender-800 sm:text-3xl"
          >
            {idea.title}
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-honey-100/80 px-3 py-1 text-xs font-semibold text-lavender-700 ring-1 ring-white/60">
              ⏳ {idea.duration}
            </span>
            <span className="rounded-full bg-lavender-50 px-3 py-1 text-xs font-semibold text-lavender-700 ring-1 ring-lavender-100/70">
              🧩 {idea.type}
            </span>
          </div>

          {extras.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {extras.map(([key, value]) => (
                <span
                  key={key}
                  className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-lavender-600 ring-1 ring-lavender-100/70"
                >
                  {formatLabel(key)}: {String(value)}
                </span>
              ))}
            </div>
          )}

          <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-lavender-600">
            {idea.description}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <Button variant="primary" onClick={onClose} className="text-center">
              Close
            </Button>
          </div>
        </motion.article>
      </motion.div>
  )
}
