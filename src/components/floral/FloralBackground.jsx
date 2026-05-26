import { motion } from 'framer-motion'
import LavenderSprig from './LavenderSprig'
import Daisy from './Daisy'
import Petal from './Petal'

const petals = [
  { top: '8%', left: '12%', rotate: 15, delay: 0 },
  { top: '22%', right: '8%', rotate: -25, delay: 0.5 },
  { top: '55%', left: '5%', rotate: 40, delay: 1 },
  { top: '70%', right: '15%', rotate: -10, delay: 0.3 },
  { top: '85%', left: '25%', rotate: 55, delay: 0.8 },
]

export default function FloralBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <LavenderSprig className="absolute -left-2 top-16 h-24 w-14 opacity-40" />
      <LavenderSprig className="absolute -right-1 top-32 h-28 w-16 opacity-35" flip />
      <LavenderSprig className="absolute bottom-24 left-2 h-20 w-12 opacity-30" flip />

      <motion.div
        className="absolute right-6 top-20"
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Daisy size={36} className="opacity-60" />
      </motion.div>
      <motion.div
        className="absolute bottom-32 left-8"
        animate={{ rotate: [0, -4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Daisy size={28} className="opacity-50" />
      </motion.div>

      {petals.map((p, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [p.rotate, p.rotate + 8, p.rotate],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: p.delay,
          }}
        >
          <Petal />
        </motion.div>
      ))}
    </div>
  )
}
