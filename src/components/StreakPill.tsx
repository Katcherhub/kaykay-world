/**
 * StreakPill.tsx
 * Shows Kay Kay's current day streak with a flame.
 *
 * Usage:
 *   <StreakPill days={7} />
 */

import { motion } from 'framer-motion'
import SpeakButton from './SpeakButton'

interface StreakPillProps {
  days:      number
  className?: string
  showSpeak?: boolean
}

export default function StreakPill({ days, className = '', showSpeak = true }: StreakPillProps) {
  const streakText = days === 0
    ? 'Start your streak today!'
    : days === 1
    ? '1 day streak — you started!'
    : `${days} day streak — keep it going!`

  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-body font-bold text-white shadow-lg ${className}`}
      style={{ background: 'linear-gradient(135deg, #FF6B6B, #FFB347)' }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Flame */}
      <motion.span
        className="text-2xl leading-none select-none"
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        🔥
      </motion.span>

      {/* Count */}
      <span className="text-xl leading-none">{days}</span>

      {/* Label */}
      <span className="text-base leading-none">
        {days === 1 ? 'day' : 'days'}
      </span>

      {/* Speak button */}
      {showSpeak && (
        <SpeakButton
          text={streakText}
          size="sm"
          variant="ghost"
          className="text-white"
        />
      )}
    </motion.div>
  )
}
