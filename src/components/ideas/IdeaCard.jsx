import { motion } from 'framer-motion'

function formatLabel(key) {
  return key
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (s) => s.toUpperCase())
}

function getExtraFields(idea) {
  const hidden = new Set(['category', 'title', 'duration', 'type', 'description'])
  return Object.entries(idea)
    .filter(([k, v]) => !hidden.has(k) && v != null && String(v).trim() !== '')
    .slice(0, 4)
}

export default function IdeaCard({ idea, index, onSelect }) {
  const extras = getExtraFields(idea)

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.04 * Math.min(index, 12), duration: 0.35 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(idea)}
      className="group w-full rounded-2xl bg-white/75 p-4 text-left shadow-soft ring-1 ring-lavender-100/80 backdrop-blur-sm transition-shadow hover:bg-white hover:shadow-card sm:rounded-3xl sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold leading-snug text-lavender-800 sm:text-xl">
          {idea.title}
        </h3>
        <span
          className="shrink-0 rounded-full bg-lavender-100/80 px-2.5 py-1 text-[11px] font-semibold text-lavender-600 ring-1 ring-white/60"
          aria-label="Tap to open"
        >
          Open →
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-honey-100/80 px-2.5 py-1 text-[11px] font-semibold text-lavender-700 ring-1 ring-white/60">
          ⏳ {idea.duration}
        </span>
        <span className="rounded-full bg-lavender-50 px-2.5 py-1 text-[11px] font-semibold text-lavender-700 ring-1 ring-lavender-100/70">
          🧩 {idea.type}
        </span>
      </div>

      {extras.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {extras.map(([key, value]) => (
            <span
              key={key}
              className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-lavender-600 ring-1 ring-lavender-100/70"
              title={`${formatLabel(key)}: ${String(value)}`}
            >
              {formatLabel(key)}: {String(value)}
            </span>
          ))}
        </div>
      )}

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-lavender-500">
        {idea.description}
      </p>

      <p className="mt-3 text-xs font-semibold text-honey-600 transition-transform group-hover:translate-x-0.5">
        Tap for the full lore →
      </p>
    </motion.button>
  )
}
