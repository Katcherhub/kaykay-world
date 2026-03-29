import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SpeakButton from '@/components/SpeakButton'
import StreakPill   from '@/components/StreakPill'
import { loadProgress } from '@/lib/progress'
import { getRandomAffirmation } from '@/lib/affirmations'
import { useMemo } from 'react'

interface NavCard {
  label:       string
  description: string
  emoji:       string
  route:       string
  gradient:    string
}

const navCards: NavCard[] = [
  { label: 'Speech Studio',  description: 'Practice your sounds',    emoji: '🎤', route: '/speech',      gradient: 'from-pink to-coral' },
  { label: 'Life Skills',    description: 'Real-world lessons',      emoji: '🌟', route: '/life-skills', gradient: 'from-peach to-gold' },
  { label: 'Money Skills',   description: 'Learn to manage money',   emoji: '💰', route: '/money',       gradient: 'from-mint to-sky' },
  { label: 'Signs & Symbols',description: 'Know what signs mean',    emoji: '🚦', route: '/signs',       gradient: 'from-sky to-lavender' },
  { label: 'Real Talk',      description: 'Practice conversations',  emoji: '💬', route: '/real-talk',   gradient: 'from-lavender to-pink' },
  { label: 'Speak Up!',      description: 'Phrases ready to use',    emoji: '🗣️', route: '/speak-up',   gradient: 'from-coral to-peach' },
  { label: 'Simulations',    description: 'Try real-world tasks',    emoji: '🎭', route: '/simulation',  gradient: 'from-mint to-lavender' },
  { label: 'Calm Corner',    description: 'Breathe and relax',       emoji: '🌸', route: '/calm',        gradient: 'from-sky to-mint' },
]

export default function Home() {
  const navigate   = useNavigate()
  const progress   = loadProgress()
  const affirmation = useMemo(() => getRandomAffirmation(), [])

  const greeting = `Good day, Kay Kay! You have a ${progress.streak} day streak. Keep it up!`

  return (
    <motion.div
      className="min-h-screen bg-cream pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <header
        className="px-6 pt-8 pb-6"
        style={{ background: 'linear-gradient(135deg, #FF3D7F 0%, #FFB347 100%)' }}
      >
        {/* Greeting row */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="font-display text-white text-4xl leading-tight">
                Hey Kay Kay! 👋
              </h1>
              <SpeakButton text="Hey Kay Kay!" size="md" variant="ghost" />
            </div>
            <div className="flex items-center gap-2">
              <p className="text-white/85 text-lg font-body font-semibold">
                Ready to learn something amazing?
              </p>
              <SpeakButton text="Ready to learn something amazing?" size="sm" variant="ghost" />
            </div>
          </div>

          {/* Family dashboard link */}
          <button
            onClick={() => navigate('/family')}
            aria-label="Family Dashboard"
            className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl active:scale-90 transition"
          >
            👨‍👩‍👧
          </button>
        </div>

        {/* Streak */}
        <StreakPill days={progress.streak} />
      </header>

      {/* Daily affirmation */}
      <div className="mx-4 mt-4">
        <div className="card flex items-center gap-4">
          <span className="text-4xl select-none">✨</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-base font-body text-dark/60 font-semibold uppercase tracking-wide">
                Today's Affirmation
              </p>
              <SpeakButton text="Today's Affirmation" size="sm" variant="outline" />
            </div>
            <div className="flex items-center gap-2">
              <p className="font-display text-dark text-xl leading-snug">{affirmation}</p>
              <SpeakButton text={affirmation} size="md" variant="filled" />
            </div>
          </div>
        </div>
      </div>

      {/* Stars total */}
      <div className="mx-4 mt-3">
        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white shadow-sm border border-gold/20">
          <span className="text-3xl select-none">⭐</span>
          <div className="flex items-center gap-2">
            <p className="font-body font-bold text-dark text-xl">
              {progress.totalStars} stars earned
            </p>
            <SpeakButton text={`You have earned ${progress.totalStars} stars!`} size="sm" variant="outline" />
          </div>
        </div>
      </div>

      {/* Nav grid */}
      <section className="px-4 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="font-display text-dark text-2xl">What do you want to do?</h2>
          <SpeakButton text="What do you want to do?" size="sm" variant="outline" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {navCards.map((card, i) => (
            <motion.button
              key={card.route}
              onClick={() => navigate(card.route)}
              className={`relative overflow-hidden rounded-3xl p-5 text-left shadow-md bg-gradient-to-br ${card.gradient} active:scale-95`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 + 0.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Speak button overlay */}
              <div
                className="absolute top-2 right-2"
                onClick={(e) => e.stopPropagation()}
              >
                <SpeakButton
                  text={`${card.label}. ${card.description}`}
                  size="sm"
                  variant="ghost"
                  className="text-white"
                />
              </div>

              <span className="text-4xl block mb-2 select-none">{card.emoji}</span>
              <p className="font-display text-white text-xl leading-tight">{card.label}</p>
              <p className="text-white/80 text-base font-body mt-1">{card.description}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Wrap Up button */}
      <div className="mx-4 mt-6">
        <motion.button
          onClick={() => navigate('/wrap-up')}
          className="btn-primary w-full text-2xl py-5 flex items-center justify-center gap-3"
          whileTap={{ scale: 0.97 }}
        >
          <span>Wrap Up Today</span>
          <span>🌙</span>
          <SpeakButton
            text="Wrap Up Today — finish your session and see how you did!"
            size="sm"
            variant="ghost"
            className="text-white"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          />
        </motion.button>
      </div>

      {/* Hidden greeting for screen reader / auto-greet */}
      <SpeakButton
        text={greeting}
        size="sm"
        variant="ghost"
        autoSpeak
        className="sr-only"
      />
    </motion.div>
  )
}
