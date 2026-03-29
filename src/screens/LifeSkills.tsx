import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { lessons } from '@/data/lessons'
import { loadProgress } from '@/lib/progress'

export default function LifeSkills() {
  const navigate = useNavigate()
  const progress = loadProgress()

  return (
    <motion.div
      className="min-h-screen bg-cream"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #FFB347, #FFD700)' }}>
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">
          ← Back
        </button>
        <SpeakRow text="Life Skills" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-2">
          <p className="text-white/85 text-lg font-body">Real skills for real life!</p>
          <SpeakButton text="Real skills for real life!" size="sm" variant="ghost" />
        </div>
      </header>

      <div className="px-4 mt-6 space-y-4">
        {lessons.map((lesson, i) => {
          const done = progress.completedLessons.includes(lesson.id)
          return (
            <motion.button
              key={lesson.id}
              onClick={() => navigate(`/lesson/${lesson.id}`)}
              className="w-full card text-left relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileTap={{ scale: 0.98 }}
            >
              {done && (
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-mint flex items-center justify-center text-white text-lg">
                  ✓
                </div>
              )}
              <div className="flex items-center gap-4">
                <span className="text-5xl select-none">{lesson.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="font-display text-dark text-2xl">{lesson.title}</h2>
                    <SpeakButton text={lesson.title} size="sm" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-dark/60 text-base font-body">{lesson.steps.length} steps · {lesson.xpReward} XP</p>
                    <SpeakButton text={`${lesson.steps.length} steps, ${lesson.xpReward} experience points`} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
                  </div>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
      <div className="h-12" />
    </motion.div>
  )
}
