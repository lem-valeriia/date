import { motion } from 'framer-motion'

export default function Header({ subtitle }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-8 text-center sm:mb-10"
    >
      <p className="mb-1 font-sans text-sm font-semibold uppercase tracking-widest text-lavender-400">
        Together
      </p>
      <h1 className="font-display text-3xl font-semibold leading-tight text-lavender-800 sm:text-4xl">
        {subtitle || 'Choose a date type'}
      </h1>
      <p className="mx-auto mt-3 max-w-xs text-balance text-sm leading-relaxed text-lavender-500">
        You choose one date idea, a convenient day and time, and your beloved wife organizes everything.
      </p>
    </motion.header>
  )
}
