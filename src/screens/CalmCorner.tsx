import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { speak } from '@/lib/voice'

type Mode = 'menu' | 'breathing' | 'affirmations' | 'music'

const breathingSteps = [
  { label: 'Breathe IN',  duration: 4000, color: '#00C9FF', scale: 1.4 },
  { label: 'Hold',        duration: 4000, color: '#B388FF', scale: 1.4 },
  { label: 'Breathe OUT', duration: 6000, color: '#00D68F', scale: 0.8 },
]

const calmAffirmations = [
  "I am safe right now.",
  "I can handle this.",
  "This feeling will pass.",
  "I am strong and capable.",
  "Take one breath at a time.",
  "I am loved and supported.",
]

export default function CalmCorner() {
  const navigate = useNavigate()
  const [mode, setMode]       = useState<Mode>('menu')
  const [breathStep, setBreathStep] = useState(0)
  const [breathing, setBreathing]   = useState(false)
  const [affIdx, setAffIdx]         = useState(0)

  const startBreathing = useCallback(() => {
    setBreathing(true)
    setBreathStep(0)
  }, [])

  useEffect(() => {
    if (!breathing) return
    speak(breathingSteps[breathStep].label)
    const timer = setTimeout(() => {
      setBreathStep((prev) => (prev + 1) % breathingSteps.length)
    }, breathingSteps[breathStep].duration)
    return () => clearTimeout(timer)
  }, [breathing, breathStep])

  return (
    <motion.div
      className="min-h-screen"
      style={{ background: 'linear-gradient(135deg, #B388FF 0%, #00C9FF 100%)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="px-6 pt-8 pb-4">
        <button onClick={() => mode === 'menu' ? navigate(-1) : setMode('menu')} className="text-white/80 text-lg mb-4 flex items-center gap-2">
          {mode === 'menu' ? '← Back' : '← Calm Corner'}
        </button>
        <SpeakRow text="Calm Corner" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-1"><p className="text-white/80 text-lg font-body">A safe place to breathe and reset.</p><SpeakButton text="A safe place to breathe and reset." size="sm" variant="ghost" /></div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'menu' && (
          <motion.div key="menu" className="px-4 space-y-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {[
              { id: 'breathing',    label: 'Breathing Exercise', emoji: '🌬️', desc: 'Calm your body with slow breaths' },
              { id: 'affirmations', label: 'Kind Words',         emoji: '💜', desc: 'Hear something good about yourself' },
            ].map((item) => (
              <motion.button key={item.id} onClick={() => setMode(item.id as Mode)}
                className="w-full bg-white/20 backdrop-blur-sm rounded-3xl p-6 text-left border border-white/30"
                whileTap={{ scale: 0.97 }}>
                <div className="flex items-center gap-3">
                  <span className="text-5xl select-none">{item.emoji}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><h2 className="font-display text-white text-2xl">{item.label}</h2><SpeakButton text={item.label} size="sm" variant="ghost" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                    <div className="flex items-center gap-2"><p className="text-white/80 text-base font-body">{item.desc}</p><SpeakButton text={item.desc} size="sm" variant="ghost" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        {mode === 'breathing' && (
          <motion.div key="breathing" className="flex flex-col items-center justify-center px-6 pt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {!breathing ? (
              <div className="text-center">
                <div className="text-7xl mb-6 select-none">🌬️</div>
                <div className="flex items-center justify-center gap-2 mb-3"><h2 className="font-display text-white text-3xl">Box Breathing</h2><SpeakButton text="Box Breathing" size="md" variant="ghost" /></div>
                <div className="flex items-center justify-center gap-2 mb-8"><p className="text-white/80 text-xl font-body">Breathe in, hold, breathe out — repeat.</p><SpeakButton text="Breathe in, hold, breathe out — repeat." size="sm" variant="ghost" /></div>
                <button onClick={startBreathing} className="bg-white text-lavender font-display text-2xl px-10 py-4 rounded-2xl shadow-xl">Start</button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <motion.div
                  className="w-48 h-48 rounded-full flex items-center justify-center mb-8"
                  style={{ background: breathingSteps[breathStep].color }}
                  animate={{ scale: breathingSteps[breathStep].scale }}
                  transition={{ duration: breathingSteps[breathStep].duration / 1000, ease: 'easeInOut' }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <p className="font-display text-white text-2xl">{breathingSteps[breathStep].label}</p>
                    <SpeakButton text={breathingSteps[breathStep].label} size="sm" variant="ghost" />
                  </div>
                </motion.div>
                <button onClick={() => setBreathing(false)} className="bg-white/20 text-white font-body text-xl px-8 py-3 rounded-2xl border border-white/30">Stop</button>
              </div>
            )}
          </motion.div>
        )}

        {mode === 'affirmations' && (
          <motion.div key="affirmations" className="flex flex-col items-center px-6 pt-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div
              key={affIdx}
              className="bg-white/20 backdrop-blur-sm rounded-4xl p-8 mb-8 border border-white/30 w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="text-6xl mb-5 select-none">💜</div>
              <div className="flex items-center justify-center gap-3">
                <p className="font-display text-white text-3xl leading-snug">{calmAffirmations[affIdx]}</p>
                <SpeakButton text={calmAffirmations[affIdx]} size="lg" variant="ghost" autoSpeak />
              </div>
            </motion.div>
            <button
              onClick={() => setAffIdx((affIdx + 1) % calmAffirmations.length)}
              className="bg-white text-lavender font-display text-2xl px-10 py-4 rounded-2xl shadow-xl"
            >
              Next ✨
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
