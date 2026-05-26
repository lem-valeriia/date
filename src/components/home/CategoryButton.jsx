import { motion } from 'framer-motion'

export default function CategoryButton({ category, index, onSelect }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.4, ease: 'easeOut' }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(category.id)}
      className={`group flex w-full items-center gap-4 rounded-2xl bg-gradient-to-r ${category.accent} p-4 text-left shadow-soft ring-1 ring-white/60 transition-shadow hover:shadow-card sm:rounded-3xl sm:p-5`}
    >
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70 text-2xl shadow-sm"
        aria-hidden
      >
        {category.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-xl font-semibold text-lavender-800">
          {category.label}
        </span>
        <span className="mt-0.5 block truncate text-sm text-lavender-600/90">
          {category.description}
        </span>
      </span>
      <span
        className="text-lavender-400 transition-transform group-hover:translate-x-0.5"
        aria-hidden
      >
        →
      </span>
    </motion.button>
  )
}
