import { motion } from 'framer-motion'

const variants = {
  primary:
    'bg-gradient-to-br from-lavender-500 to-lavender-600 text-white shadow-soft hover:shadow-card',
  secondary:
    'bg-white/80 text-lavender-700 border border-lavender-200/80 shadow-soft backdrop-blur-sm hover:bg-white',
  honey:
    'bg-gradient-to-br from-honey-300 to-honey-400 text-lavender-800 shadow-soft hover:shadow-glow',
  ghost: 'bg-transparent text-lavender-600 hover:bg-lavender-100/50',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={onClick}
      className={`w-full rounded-2xl px-5 py-4 text-left font-semibold transition-shadow duration-300 sm:rounded-3xl sm:py-4 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
