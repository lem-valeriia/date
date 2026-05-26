import { motion } from 'framer-motion'
import Button from '../ui/Button'

export default function RandomDateButton({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45, duration: 0.4 }}
      className="mt-8 sm:mt-10"
    >
      <Button variant="honey" onClick={onClick} className="text-center">
        <span className="flex items-center justify-center gap-2">
          <span aria-hidden>🌼</span>
          <span>Random date</span>
        </span>
      </Button>
      <p className="mt-2 text-center text-xs text-lavender-400">
        A surprise from any category
      </p>
    </motion.div>
  )
}
