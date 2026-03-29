/**
 * ShareCard.tsx
 * A shareable card Kay Kay can send to friends/family to show her progress.
 *
 * Usage:
 *   <ShareCard name="Kay Kay" achievement="Finished Money Skills!" stars={5} />
 */

import { motion } from 'framer-motion'
import SpeakButton from './SpeakButton'

interface ShareCardProps {
  name:        string
  achievement: string
  stars?:      number
  emoji?:      string
  date?:       string
  onShare?:    () => void
  onClose?:    () => void
}

export default function ShareCard({
  name,
  achievement,
  stars    = 5,
  emoji    = '🌟',
  date,
  onShare,
  onClose,
}: ShareCardProps) {
  const shareText = `${name} just earned: ${achievement}! ${emoji}`
  const displayDate = date ?? new Date().toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  })

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Kay Kay's World — Achievement Unlocked!`,
          text:  shareText,
        })
      } catch {
        // User cancelled share sheet
      }
    }
    onShare?.()
  }

  return (
    <motion.div
      className="relative w-full max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl"
      style={{ background: 'linear-gradient(135deg, #FF3D7F 0%, #FFB347 50%, #FFD700 100%)' }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Close */}
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Close share card"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/30 text-white flex items-center justify-center text-lg leading-none hover:bg-white/50 transition"
        >
          ×
        </button>
      )}

      <div className="p-8 text-center text-white">
        {/* Big emoji */}
        <div className="text-6xl mb-4 select-none">{emoji}</div>

        {/* Name */}
        <div className="flex items-center justify-center gap-2 mb-1">
          <p className="font-body font-bold text-white/80 text-base uppercase tracking-widest">
            {name}
          </p>
          <SpeakButton text={`${name} achieved something amazing!`} size="sm" variant="ghost" />
        </div>

        {/* Achievement */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <h2 className="font-display text-3xl leading-tight">{achievement}</h2>
          <SpeakButton text={achievement} size="md" variant="ghost" />
        </div>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-6" aria-label={`${stars} stars`}>
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className="text-3xl select-none"
              style={{ opacity: i < stars ? 1 : 0.25 }}
            >
              ⭐
            </span>
          ))}
        </div>

        {/* Date */}
        <p className="text-white/70 text-base font-body mb-6">{displayDate}</p>

        {/* Share button */}
        <motion.button
          onClick={handleShare}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-2xl bg-white text-pink font-display text-xl shadow-lg"
        >
          Share This Win 🎉
        </motion.button>
      </div>
    </motion.div>
  )
}
