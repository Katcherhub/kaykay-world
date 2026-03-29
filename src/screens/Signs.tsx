import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { signs, Sign } from '@/data/signs'

export default function Signs() {
  const navigate = useNavigate()
  const [active, setActive] = useState<Sign | null>(null)

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
      <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #00C9FF, #B388FF)' }}>
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
        <SpeakRow text="Signs & Symbols" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-2">
          <p className="text-white/85 text-lg font-body">Know what every sign means!</p>
          <SpeakButton text="Know what every sign means!" size="sm" variant="ghost" />
        </div>
      </header>

      <div className="px-4 mt-6 grid grid-cols-2 gap-3">
        {signs.map((sign, i) => (
          <motion.button
            key={sign.id}
            onClick={() => setActive(sign)}
            className={`card text-left relative ${sign.importance === 'critical' ? 'border-2 border-coral' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.96 }}
          >
            {sign.importance === 'critical' && (
              <span className="absolute top-2 right-2 text-xs bg-coral text-white px-2 py-0.5 rounded-full font-bold">Important</span>
            )}
            <span className="text-5xl block mb-2 select-none">{sign.emoji}</span>
            <div className="flex items-center gap-1 mb-1">
              <p className="font-display text-dark text-xl">{sign.name}</p>
              <SpeakButton text={`${sign.name}. ${sign.meaning}`} size="sm" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
            </div>
            <p className="text-dark/60 text-base font-body line-clamp-2">{sign.meaning}</p>
          </motion.button>
        ))}
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-end justify-center bg-dark/50 px-4 pb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="w-full max-w-lg bg-cream rounded-4xl p-6 shadow-2xl"
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-6xl text-center mb-4 select-none">{active.emoji}</div>
              <div className="flex items-center justify-center gap-3 mb-4">
                <h2 className="font-display text-dark text-3xl">{active.name}</h2>
                <SpeakButton text={active.name} size="md" autoSpeak />
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2 bg-lavender/10 rounded-2xl p-3">
                  <div className="flex-1">
                    <p className="font-body font-bold text-dark/60 text-sm uppercase mb-1">What it means</p>
                    <p className="font-body text-dark text-xl">{active.meaning}</p>
                  </div>
                  <SpeakButton text={active.meaning} size="sm" />
                </div>
                <div className="flex items-start gap-2 bg-mint/10 rounded-2xl p-3">
                  <div className="flex-1">
                    <p className="font-body font-bold text-dark/60 text-sm uppercase mb-1">What to do</p>
                    <p className="font-body text-dark text-xl">{active.action}</p>
                  </div>
                  <SpeakButton text={active.action} size="sm" />
                </div>
              </div>
              <button onClick={() => setActive(null)} className="btn-secondary w-full mt-4">Got it!</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="h-12" />
    </motion.div>
  )
}
