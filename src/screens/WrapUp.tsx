import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import ShareCard from '@/components/ShareCard'
import ConfettiBlast from '@/components/ConfettiBlast'
import { loadProgress } from '@/lib/progress'
import { getRandomCelebration } from '@/lib/affirmations'
import { useMemo, useState } from 'react'

export default function WrapUp() {
  const navigate      = useNavigate()
  const progress      = loadProgress()
  const celebration   = useMemo(() => getRandomCelebration(), [])
  const [showShare, setShowShare] = useState(false)

  const sessionCount  = progress.sessionCount
  const starsToday    = Math.min(progress.totalStars, 5)

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <ConfettiBlast autoFire count={35} />

      <div className="px-6 pt-12 pb-8 text-center" style={{ background: 'linear-gradient(135deg, #FF3D7F, #FFB347)' }}>
        <div className="text-7xl mb-4 select-none">🌙</div>
        <div className="flex items-center justify-center gap-3 mb-2">
          <h1 className="font-display text-white text-4xl">Great session, Kay Kay!</h1>
          <SpeakButton text="Great session, Kay Kay!" size="lg" variant="ghost" autoSpeak />
        </div>
        <div className="flex items-center justify-center gap-2">
          <p className="text-white/85 text-xl font-body">{celebration}</p>
          <SpeakButton text={celebration} size="sm" variant="ghost" />
        </div>
      </div>

      <div className="px-4 mt-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Day Streak', value: `${progress.streak} 🔥`,  speak: `${progress.streak} day streak!` },
            { label: 'Total Stars', value: `${progress.totalStars} ⭐`, speak: `${progress.totalStars} total stars earned!` },
            { label: 'Lessons Done', value: `${progress.completedLessons.length} 📚`, speak: `${progress.completedLessons.length} lessons completed!` },
            { label: 'Sessions', value: `${sessionCount} 🎯`, speak: `${sessionCount} sessions completed!` },
          ].map((stat) => (
            <div key={stat.label} className="card text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <p className="text-dark/50 text-sm font-body uppercase tracking-wide">{stat.label}</p>
                <SpeakButton text={stat.label} size="sm" variant="outline" />
              </div>
              <div className="flex items-center justify-center gap-1">
                <p className="font-display text-dark text-3xl">{stat.value}</p>
                <SpeakButton text={stat.speak} size="sm" />
              </div>
            </div>
          ))}
        </div>

        {/* Share */}
        {!showShare ? (
          <button onClick={() => setShowShare(true)} className="btn-primary w-full text-2xl py-5">
            Share My Win! 🎉
          </button>
        ) : (
          <ShareCard
            name="Kay Kay"
            achievement={`${progress.completedLessons.length} lessons complete!`}
            stars={starsToday}
            onClose={() => setShowShare(false)}
          />
        )}

        {/* Home button */}
        <button onClick={() => navigate('/home')} className="btn-secondary w-full text-2xl py-5">
          Back to Home
        </button>
      </div>
    </motion.div>
  )
}
