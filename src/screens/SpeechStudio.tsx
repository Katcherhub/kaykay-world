/**
 * SpeechStudio.tsx
 * Kay Kay practices speech sounds and patterns here.
 * Full build coming in Stage 2.
 */
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { speechPatterns } from '@/data/speechPatterns'

export default function SpeechStudio() {
  const navigate = useNavigate()

  return (
    <motion.div
      className="min-h-screen bg-cream"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      {/* Header */}
      <header className="px-6 pt-8 pb-6 bg-gradient-to-r from-pink to-coral">
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">
          ← Back
        </button>
        <SpeakRow
          text="Speech Studio"
          as="h1"
          textClassName="font-display text-white text-4xl"
          buttonVariant="ghost"
        />
        <div className="flex items-center gap-2 mt-2">
          <p className="text-white/85 text-lg font-body">Practice your sounds every day!</p>
          <SpeakButton text="Practice your sounds every day!" size="sm" variant="ghost" />
        </div>
      </header>

      {/* Sound cards */}
      <div className="px-4 mt-6 space-y-4">
        {speechPatterns.map((pattern) => (
          <div key={pattern.id} className="card">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl select-none">{pattern.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-dark text-2xl">{pattern.sound}</h2>
                  <SpeakButton text={pattern.sound} size="sm" />
                </div>
                <span className={`text-sm px-2 py-0.5 rounded-full font-body font-bold ${
                  pattern.difficulty === 'easy'   ? 'bg-mint/20 text-mint' :
                  pattern.difficulty === 'medium' ? 'bg-peach/30 text-dark' :
                  'bg-coral/20 text-coral'
                }`}>
                  {pattern.difficulty}
                </span>
              </div>
            </div>

            {/* Tip */}
            <div className="flex items-start gap-2 bg-lavender/10 rounded-2xl p-3 mb-3">
              <span className="text-xl select-none mt-0.5">💡</span>
              <div className="flex-1">
                <p className="font-body text-dark text-base">{pattern.tip}</p>
              </div>
              <SpeakButton text={pattern.tip} size="sm" variant="outline" />
            </div>

            {/* Practice words */}
            <div className="flex items-center gap-2 mb-2">
              <p className="font-body font-bold text-dark/70 text-base uppercase tracking-wide">Practice Words</p>
              <SpeakButton text="Practice Words" size="sm" variant="outline" />
            </div>
            <div className="flex flex-wrap gap-2">
              {pattern.words.map((word) => (
                <div key={word} className="flex items-center gap-1 bg-cream border border-lavender/30 rounded-xl px-3 py-1.5">
                  <span className="font-body font-bold text-dark text-lg">{word}</span>
                  <SpeakButton text={word} size="sm" variant="ghost" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="h-12" />
    </motion.div>
  )
}
