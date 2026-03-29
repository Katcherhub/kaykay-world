/**
 * SpeakButton.tsx
 *
 * THE most important component in the entire app.
 * Every piece of visible text must have one of these next to it.
 * No exceptions.
 *
 * Usage:
 *   <SpeakButton text="Hello Kay Kay!" />
 *   <SpeakButton text="Tap to pay" size="lg" />
 *   <SpeakButton text="Great job!" variant="ghost" autoSpeak />
 */

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { speak, stopSpeaking } from '@/lib/voice'

// ─── Types ────────────────────────────────────────────────────────

type SpeakButtonSize    = 'sm' | 'md' | 'lg' | 'xl'
type SpeakButtonVariant = 'filled' | 'outline' | 'ghost' | 'floating'

interface SpeakButtonProps {
  /** The text to be spoken when tapped */
  text: string
  /** Button size — md is default */
  size?: SpeakButtonSize
  /** Visual style — filled is default */
  variant?: SpeakButtonVariant
  /** Automatically speak when component first mounts */
  autoSpeak?: boolean
  /** Override the aria-label (defaults to "Hear: {text}") */
  label?: string
  /** Extra Tailwind classes */
  className?: string
  /** Called after speech completes or errors */
  onSpoken?: () => void
  /** Optional click handler (e.g. stopPropagation in nested buttons) */
  onClick?: (e: React.MouseEvent) => void
}

// ─── Size Maps ────────────────────────────────────────────────────

const sizeMap: Record<SpeakButtonSize, { button: string; icon: number; ring: string }> = {
  sm: { button: 'w-9 h-9  min-w-[36px]',  icon: 18, ring: 'w-12 h-12' },
  md: { button: 'w-11 h-11 min-w-[44px]', icon: 22, ring: 'w-14 h-14' },
  lg: { button: 'w-14 h-14 min-w-[56px]', icon: 28, ring: 'w-18 h-18' },
  xl: { button: 'w-16 h-16 min-w-[64px]', icon: 32, ring: 'w-20 h-20' },
}

// ─── Variant Maps ─────────────────────────────────────────────────

const variantMap: Record<SpeakButtonVariant, string> = {
  filled:   'bg-pink text-white shadow-lg shadow-pink/30',
  outline:  'border-2 border-pink text-pink bg-white/80 backdrop-blur-sm',
  ghost:    'bg-white/60 text-pink backdrop-blur-sm',
  floating: 'bg-gradient-to-br from-pink to-coral text-white shadow-xl shadow-pink/40',
}

// ─── Speaker Icon SVG ─────────────────────────────────────────────

function SpeakerIcon({ size, playing }: { size: number; playing: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {/* Speaker body */}
      <path
        d="M11 5L6 9H3a1 1 0 00-1 1v4a1 1 0 001 1h3l5 4V5z"
        fill="currentColor"
      />
      {/* Sound waves — animated when playing */}
      {playing ? (
        <>
          <motion.path
            d="M15.54 8.46a5 5 0 010 7.07"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          <motion.path
            d="M19.07 4.93a10 10 0 010 14.14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
          />
        </>
      ) : (
        <>
          <path
            d="M15.54 8.46a5 5 0 010 7.07"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M19.07 4.93a10 10 0 010 14.14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.25"
          />
        </>
      )}
    </svg>
  )
}

// ─── Component ────────────────────────────────────────────────────

export default function SpeakButton({
  text,
  size     = 'md',
  variant  = 'filled',
  autoSpeak = false,
  label,
  className = '',
  onSpoken,
  onClick,
}: SpeakButtonProps) {
  const [playing, setPlaying] = useState(false)
  const [wasAutoSpoken, setWasAutoSpoken] = useState(false)

  // Auto-speak on mount
  const autoSpeakRef = useCallback((node: HTMLButtonElement | null) => {
    if (node && autoSpeak && !wasAutoSpoken) {
      setWasAutoSpoken(true)
      // Small delay so the page finishes rendering first
      setTimeout(() => handleSpeak(), 400)
    }
  }, [autoSpeak, wasAutoSpoken]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSpeak = useCallback(async () => {
    if (playing) {
      stopSpeaking()
      setPlaying(false)
      return
    }

    setPlaying(true)
    try {
      await speak(text)
    } finally {
      setPlaying(false)
      onSpoken?.()
    }
  }, [text, playing, onSpoken])

  const { button: btnSize, icon: iconSize, ring: ringSize } = sizeMap[size]
  const variantClass = variantMap[variant]

  return (
    <span className="relative inline-flex items-center justify-center flex-shrink-0">
      {/* Pulse ring while speaking */}
      <AnimatePresence>
        {playing && (
          <motion.span
            className={`absolute ${ringSize} rounded-full bg-pink/20 pointer-events-none`}
            initial={{ scale: 0.8, opacity: 0.8 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </AnimatePresence>

      {/* Main button */}
      <motion.button
        ref={autoSpeakRef}
        type="button"
        aria-label={label ?? `Hear: ${text}`}
        onClick={(e) => { onClick?.(e); handleSpeak() }}
        className={[
          'relative inline-flex items-center justify-center rounded-full',
          'transition-all duration-150',
          'focus:outline-none focus-visible:ring-4 focus-visible:ring-pink/50',
          'active:scale-90',
          btnSize,
          variantClass,
          className,
        ].join(' ')}
        whileTap={{ scale: 0.88 }}
        whileHover={{ scale: 1.08 }}
      >
        <SpeakerIcon size={iconSize} playing={playing} />
      </motion.button>
    </span>
  )
}

// ─── Convenience wrapper: inline text + speak button ─────────────

interface SpeakRowProps {
  text: string
  as?: keyof JSX.IntrinsicElements
  textClassName?: string
  buttonSize?: SpeakButtonSize
  buttonVariant?: SpeakButtonVariant
  className?: string
  autoSpeak?: boolean
}

/**
 * SpeakRow — renders text alongside its SpeakButton in one line.
 *
 * <SpeakRow text="Hello Kay Kay!" as="h1" textClassName="text-4xl font-display" />
 */
export function SpeakRow({
  text,
  as: Tag = 'span',
  textClassName = '',
  buttonSize = 'md',
  buttonVariant = 'filled',
  className = '',
  autoSpeak = false,
}: SpeakRowProps) {
  return (
    <span className={`speak-row ${className}`}>
      <Tag className={textClassName}>{text}</Tag>
      <SpeakButton
        text={text}
        size={buttonSize}
        variant={buttonVariant}
        autoSpeak={autoSpeak}
      />
    </span>
  )
}
