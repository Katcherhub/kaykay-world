/**
 * IAmFlash.tsx
 * Fullscreen affirmation card that flashes on screen.
 * Reads the affirmation aloud automatically.
 *
 * Usage:
 *   <IAmFlash text="I am brave enough to try new things." onDone={() => navigate('/home')} />
 */

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import SpeakButton from './SpeakButton'
import { speak } from '@/lib/voice'

interface IAmFlashProps {
  text:     string
  subtext?: string
  emoji?:   string
  onDone?:  () => void
  autoDismissMs?: number
}

export default function IAmFlash({
  text,
  subtext,
  emoji         = '✨',
  onDone,
  autoDismissMs = 4000,
}: IAmFlashProps) {
  useEffect(() => {
    speak(text)
    if (autoDismissMs && onDone) {
      const timer = setTimeout(onDone, autoDismissMs)
      return () => clearTimeout(timer)
    }
  }, [text, autoDismissMs, onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[9000] flex flex-col items-center justify-center px-8 text-center"
      style={{ background: 'linear-gradient(135deg, #FF3D7F 0%, #FFB347 50%, #FFD700 100%)' }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      onClick={onDone}
    >
      {/* Emoji */}
      <motion.div
        className="text-7xl mb-6 select-none"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.1 }}
      >
        {emoji}
      </motion.div>

      {/* Affirmation text */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-4"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="font-display text-white text-4xl leading-tight drop-shadow-lg">
          {text}
        </h1>
        <SpeakButton text={text} size="lg" variant="ghost" />
      </motion.div>

      {/* Subtext */}
      {subtext && (
        <motion.div
          className="flex items-center gap-3 mt-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <p className="text-white/90 text-xl font-body font-semibold">{subtext}</p>
          <SpeakButton text={subtext} size="sm" variant="ghost" />
        </motion.div>
      )}

      {/* Tap to continue hint */}
      <motion.p
        className="absolute bottom-12 text-white/60 text-base font-body"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Tap anywhere to continue
      </motion.p>
    </motion.div>
  )
}
