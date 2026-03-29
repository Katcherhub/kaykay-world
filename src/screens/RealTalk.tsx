import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import ConfettiBlast from '@/components/ConfettiBlast'
import { realTalkScenes, RealTalkScene, ResponseChoice } from '@/data/realTalkScenes'

export default function RealTalk() {
  const navigate = useNavigate()
  const [sceneIdx, setSceneIdx]   = useState<number | null>(null)
  const [lineIdx, setLineIdx]     = useState(0)
  const [feedback, setFeedback]   = useState<string | null>(null)
  const [outcome, setOutcome]     = useState<ResponseChoice['outcome'] | null>(null)
  const [done, setDone]           = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const scene: RealTalkScene | null = sceneIdx !== null ? realTalkScenes[sceneIdx] : null

  const handleChoice = (choice: ResponseChoice) => {
    setFeedback(choice.feedback)
    setOutcome(choice.outcome)
  }

  const handleContinue = () => {
    if (!scene) return
    setFeedback(null)
    setOutcome(null)
    const nextLine = lineIdx + 1
    if (nextLine >= scene.dialogue.length) {
      setShowConfetti(true)
      setDone(true)
    } else {
      setLineIdx(nextLine)
    }
  }

  const handleReset = () => {
    setLineIdx(0); setFeedback(null); setOutcome(null); setDone(false); setShowConfetti(false)
  }

  if (sceneIdx === null) {
    return (
      <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #B388FF, #FF3D7F)' }}>
          <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
          <SpeakRow text="Real Talk" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
          <div className="flex items-center gap-2 mt-2">
            <p className="text-white/85 text-lg font-body">Practice real conversations!</p>
            <SpeakButton text="Practice real conversations!" size="sm" variant="ghost" />
          </div>
        </header>
        <div className="px-4 mt-6 space-y-4">
          {realTalkScenes.map((s, i) => (
            <motion.button key={s.id} onClick={() => { setSceneIdx(i); handleReset() }}
              className="w-full card text-left" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileTap={{ scale: 0.98 }}>
              <div className="flex items-center gap-3">
                <span className="text-5xl select-none">{s.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2"><h2 className="font-display text-dark text-2xl">{s.title}</h2><SpeakButton text={s.title} size="sm" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                  <div className="flex items-center gap-2"><p className="text-dark/60 text-base font-body">{s.description}</p><SpeakButton text={s.description} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} /></div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    )
  }

  const line = scene!.dialogue[lineIdx]

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {showConfetti && <ConfettiBlast autoFire count={40} />}
      <header className="px-6 pt-8 pb-4" style={{ background: scene!.color }}>
        <button onClick={() => setSceneIdx(null)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Scenes</button>
        <SpeakRow text={scene!.title} as="h1" textClassName="font-display text-white text-3xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-1"><p className="text-white/80 text-base font-body">{scene!.setting}</p><SpeakButton text={scene!.setting} size="sm" variant="ghost" /></div>
      </header>

      <div className="px-4 py-6">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" className="card text-center py-8" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
              <div className="text-6xl mb-3 select-none">🎉</div>
              <div className="flex items-center justify-center gap-2 mb-3"><h2 className="font-display text-dark text-3xl">Nailed it!</h2><SpeakButton text="Nailed it!" size="lg" autoSpeak /></div>
              <div className="flex items-center justify-center gap-2 mb-6"><p className="text-dark/70 text-xl font-body">{scene!.winMessage}</p><SpeakButton text={scene!.winMessage} size="sm" /></div>
              <div className="flex gap-3"><button onClick={() => { handleReset(); }} className="btn-secondary flex-1">Try Again</button><button onClick={() => setSceneIdx(null)} className="btn-primary flex-1">More Scenes</button></div>
            </motion.div>
          ) : (
            <motion.div key={lineIdx} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              {line.speaker === 'other' ? (
                <div className="card mb-4">
                  <div className="flex items-start gap-2 mb-2"><p className="font-body font-bold text-dark/50 text-sm uppercase">They say:</p><SpeakButton text="They say" size="sm" variant="outline" /></div>
                  <div className="flex items-start gap-3"><p className="font-body text-dark text-2xl flex-1 leading-relaxed">{line.text}</p><SpeakButton text={line.text} size="lg" autoSpeak /></div>
                  {!feedback && <button onClick={handleContinue} className="btn-primary w-full mt-4 text-xl">My turn to respond →</button>}
                </div>
              ) : line.isChoice ? (
                <div className="card">
                  <div className="flex items-center gap-2 mb-4"><p className="font-body font-bold text-dark/60 text-base">What do YOU say?</p><SpeakButton text="What do you say?" size="sm" /></div>
                  {line.choices!.map((choice) => (
                    <button key={choice.id} onClick={() => handleChoice(choice)}
                      className="w-full p-4 rounded-2xl border-2 border-lavender/20 bg-white text-left mb-3 hover:border-pink active:scale-97 transition">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl select-none">{choice.emoji}</span>
                        <p className="font-body text-dark text-xl flex-1">{choice.text}</p>
                        <SpeakButton text={choice.text} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
                      </div>
                    </button>
                  ))}
                </div>
              ) : null}

              {feedback && (
                <motion.div className={`card mt-3 ${outcome === 'great' ? 'border-2 border-mint' : outcome === 'try-again' ? 'border-2 border-coral' : 'border-2 border-peach'}`}
                  initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                  <div className="flex items-start gap-3">
                    <span className="text-3xl select-none">{outcome === 'great' ? '🌟' : outcome === 'try-again' ? '💪' : '👍'}</span>
                    <div className="flex-1"><p className="font-body text-dark text-xl">{feedback}</p></div>
                    <SpeakButton text={feedback} size="sm" autoSpeak />
                  </div>
                  {outcome !== 'try-again' && <button onClick={handleContinue} className="btn-primary w-full mt-4 text-xl">Keep going →</button>}
                  {outcome === 'try-again' && <button onClick={() => { setFeedback(null); setOutcome(null) }} className="btn-secondary w-full mt-4 text-xl">Try again</button>}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
