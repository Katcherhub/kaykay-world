/**
 * ConfettiBlast.tsx
 * Celebration confetti that fires on command.
 *
 * Usage:
 *   const { fire } = useConfetti()
 *   <ConfettiBlast />
 *   <button onClick={fire}>Win!</button>
 *
 * Or self-contained:
 *   <ConfettiBlast autoFire />
 */

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Particle {
  id:     number
  x:      number  // % from left
  color:  string
  size:   number
  delay:  number
  rotate: number
  shape:  'circle' | 'square' | 'star'
}

const COLORS = ['#FF3D7F', '#FF6B6B', '#FFB347', '#FFD700', '#00D68F', '#00C9FF', '#B388FF']

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a)
}

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id:     i,
    x:      randomBetween(5, 95),
    color:  COLORS[Math.floor(Math.random() * COLORS.length)],
    size:   randomBetween(8, 18),
    delay:  randomBetween(0, 0.4),
    rotate: randomBetween(0, 360),
    shape:  (['circle', 'square', 'star'] as const)[Math.floor(Math.random() * 3)],
  }))
}

interface ConfettiBlastProps {
  autoFire?: boolean
  count?:    number
  onDone?:   () => void
}

export default function ConfettiBlast({
  autoFire = false,
  count    = 40,
  onDone,
}: ConfettiBlastProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const fire = useCallback(() => {
    setParticles(makeParticles(count))
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      setParticles([])
      onDone?.()
    }, 2500)
  }, [count, onDone])

  useEffect(() => {
    if (autoFire) fire()
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [autoFire, fire])

  // Expose fire via ref for imperative usage — see useConfetti hook below
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            style={{
              position:   'absolute',
              left:       `${p.x}%`,
              top:        '-20px',
              width:      p.size,
              height:     p.size,
              background: p.color,
              borderRadius: p.shape === 'circle' ? '50%' : p.shape === 'square' ? '2px' : '0',
              clipPath:   p.shape === 'star'
                ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                : undefined,
            }}
            initial={{
              y:       0,
              opacity: 1,
              rotate:  p.rotate,
              scale:   1,
            }}
            animate={{
              y:       window.innerHeight + 100,
              opacity: [1, 1, 0],
              rotate:  p.rotate + randomBetween(180, 720),
              x:       randomBetween(-80, 80),
              scale:   [1, 1.2, 0.8],
            }}
            transition={{
              duration: randomBetween(1.4, 2.2),
              delay:    p.delay,
              ease:     'easeIn',
            }}
            exit={{ opacity: 0 }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

// ─── useConfetti hook ─────────────────────────────────────────────

export function useConfetti() {
  const [firing, setFiring] = useState(false)

  const fire = useCallback(() => {
    setFiring(true)
    setTimeout(() => setFiring(false), 100)
  }, [])

  return { fire, firing }
}
