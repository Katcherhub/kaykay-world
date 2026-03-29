import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { speakUpCategories, SpeakUpCategory } from '@/data/speakUpPhrases'

export default function SpeakUp() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState<SpeakUpCategory>(speakUpCategories[0])

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
      <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #FF6B6B, #FFB347)' }}>
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
        <SpeakRow text="Speak Up!" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-2">
          <p className="text-white/85 text-lg font-body">Tap any phrase to hear it!</p>
          <SpeakButton text="Tap any phrase to hear it!" size="sm" variant="ghost" />
        </div>
      </header>

      {/* Category tabs */}
      <div className="px-4 mt-4 flex gap-2 overflow-x-auto pb-2">
        {speakUpCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat)}
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl font-body font-bold text-lg transition ${
              activeCategory.id === cat.id ? 'text-white shadow-md' : 'bg-white text-dark border border-lavender/20'
            }`}
            style={activeCategory.id === cat.id ? { background: cat.color } : {}}
          >
            <span>{cat.emoji}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Phrases */}
      <div className="px-4 mt-4 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="font-display text-dark text-2xl">{activeCategory.name}</h2>
          <SpeakButton text={activeCategory.name} size="sm" />
        </div>
        {activeCategory.phrases.map((phrase, i) => (
          <motion.div
            key={phrase.id}
            className="card flex items-start gap-3"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <span className="text-3xl select-none mt-1">{phrase.emoji}</span>
            <div className="flex-1">
              <div className="flex items-start gap-2">
                <p className="font-body text-dark text-xl flex-1 leading-snug">{phrase.text}</p>
                <SpeakButton text={phrase.text} size="lg" variant="filled" />
              </div>
              {phrase.tip && (
                <div className="flex items-start gap-2 mt-2 bg-lavender/10 rounded-xl p-2">
                  <span className="text-base select-none">💡</span>
                  <p className="text-dark/70 text-base font-body flex-1">{phrase.tip}</p>
                  <SpeakButton text={phrase.tip} size="sm" variant="outline" />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="h-12" />
    </motion.div>
  )
}
