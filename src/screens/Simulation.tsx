import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import ConfettiBlast from '@/components/ConfettiBlast'
import { simScenes, SimScene } from '@/data/simScenes'
import { addStars } from '@/lib/progress'

export default function Simulation() {
  const navigate = useNavigate()
  const [active, setActive]   = useState<SimScene | null>(null)
  const [step, setStep]       = useState(0)
  const [done, setDone]       = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const handleComplete = () => {
    if (!active) return
    addStars(active.xpReward / 10)
    setShowConfetti(true)
    setDone(true)
  }

  const handleNext = () => {
    if (!active) return
    if (step < active.steps.length - 1) setStep(step + 1)
    else handleComplete()
  }

  const reset = () => { setStep(0); setDone(false); setShowConfetti(false) }

  if (!active) {
    return (
      <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #00D68F, #B388FF)' }}>
          <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
          <SpeakRow text="Simulations" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
          <div className="flex items-center gap-2 mt-2"><p className="text-white/85 text-lg font-body">Practice real-world tasks step by step!</p><SpeakButton text="Practice real-world tasks step by step!" size="sm" variant="ghost" /></div>
        </header>
        <div className="px-4 mt-6 space-y-4">
          {simScenes.map((scene, i) => (
            <motion.button key={scene.id} onClick={() => { setActive(scene); reset() }}
              className="w-full card text-left" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileTap={{ scale: 0.98 }}>
              <div className="flex items-center gap-3">
                <span className="text-5xl select-none">{scene.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2"><h2 className="font-display text-dark text-2xl">{scene.title}</h2><SpeakButton text={scene.title} size="sm" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                  <div className="flex items-center gap-2"><p className="text-dark/60 text-base font-body">{scene.steps.length} steps · {scene.xpReward} XP</p><SpeakButton text={`${scene.steps.length} steps`} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    )
  }

  const currentStep = active.steps[step]
  const progress = (step / active.steps.length) * 100

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {showConfetti && <ConfettiBlast autoFire count={50} />}
      <header className="px-6 pt-8 pb-4" style={{ background: active.color }}>
        <button onClick={() => setActive(null)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Simulations</button>
        <SpeakRow text={active.title} as="h1" textClassName="font-display text-white text-3xl" buttonVariant="ghost" />
        <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden"><motion.div className="h-full bg-white rounded-full" animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} /></div>
        <div className="flex items-center gap-2 mt-1"><p className="text-white/80 text-sm font-body">Step {step + 1} of {active.steps.length}</p><SpeakButton text={`Step ${step + 1} of ${active.steps.length}`} size="sm" variant="ghost" /></div>
      </header>

      <div className="px-4 py-6">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" className="card text-center py-8" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
              <div className="text-6xl mb-3 select-none">🎉</div>
              <div className="flex items-center justify-center gap-2 mb-2"><h2 className="font-display text-dark text-3xl">You did it!</h2><SpeakButton text="You did it!" size="lg" autoSpeak /></div>
              <div className="flex items-center justify-center gap-2 mb-6"><p className="text-dark/70 text-xl font-body flex-1">{active.successMsg}</p><SpeakButton text={active.successMsg} size="sm" /></div>
              <div className="flex gap-3"><button onClick={reset} className="btn-secondary flex-1">Try Again</button><button onClick={() => setActive(null)} className="btn-primary flex-1">More Sims</button></div>
            </motion.div>
          ) : (
            <motion.div key={step} className="card" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <div className="text-6xl text-center mb-5 select-none">{currentStep.emoji}</div>
              <div className="flex items-start gap-3 mb-4"><p className="font-body text-dark text-2xl flex-1 leading-relaxed">{currentStep.text}</p><SpeakButton text={currentStep.text} size="lg" autoSpeak /></div>
              {currentStep.tip && (
                <div className="flex items-start gap-2 bg-mint/10 rounded-2xl p-3 mb-4">
                  <span className="text-xl select-none">💡</span>
                  <p className="font-body text-dark text-base flex-1">{currentStep.tip}</p>
                  <SpeakButton text={currentStep.tip} size="sm" variant="outline" />
                </div>
              )}
              <button onClick={handleNext} className="btn-primary w-full text-2xl">
                {step < active.steps.length - 1 ? 'Got it! Next →' : 'All Done! 🎉'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
