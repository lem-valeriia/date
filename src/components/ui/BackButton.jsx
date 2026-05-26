import { motion } from 'framer-motion'

export default function BackButton({ onClick, label = 'Back' }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-2 text-sm font-semibold text-lavender-600 shadow-sm ring-1 ring-lavender-100/80 backdrop-blur-sm transition-colors hover:bg-white"
    >
      <span aria-hidden>←</span>
      {label}
    </motion.button>
  )
}
