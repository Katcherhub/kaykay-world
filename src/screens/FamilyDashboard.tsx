import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import { loadProgress } from '@/lib/progress'
import { lessons } from '@/data/lessons'

export default function FamilyDashboard() {
  const navigate = useNavigate()
  const progress = loadProgress()

  const completedLessons = lessons.filter((l) => progress.completedLessons.includes(l.id))
  const remainingLessons = lessons.filter((l) => !progress.completedLessons.includes(l.id))

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #1A1A2E, #B388FF)' }}>
        <button onClick={() => navigate(-1)} className="text-white/70 text-lg mb-4 flex items-center gap-2">← Back</button>
        <SpeakRow text="Family Dashboard" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-1">
          <p className="text-white/70 text-lg font-body">Kay Kay's progress at a glance.</p>
          <SpeakButton text="Kay Kay's progress at a glance." size="sm" variant="ghost" />
        </div>
      </header>

      <div className="px-4 mt-6 space-y-4">
        {/* Overview cards */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Day Streak',       value: progress.streak,                    emoji: '🔥', color: '#FF6B6B' },
            { label: 'Stars Earned',     value: progress.totalStars,                emoji: '⭐', color: '#FFD700' },
            { label: 'Lessons Finished', value: progress.completedLessons.length,   emoji: '✅', color: '#00D68F' },
            { label: 'Total Sessions',   value: progress.sessionCount,              emoji: '🎯', color: '#00C9FF' },
          ].map((stat) => (
            <div key={stat.label} className="card text-center">
              <div className="text-4xl mb-2 select-none">{stat.emoji}</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <p className="font-display text-dark text-3xl">{stat.value}</p>
                <SpeakButton text={`${stat.value} ${stat.label}`} size="sm" />
              </div>
              <p className="text-dark/60 text-base font-body">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Completed lessons */}
        {completedLessons.length > 0 && (
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="font-display text-dark text-2xl">Completed Lessons</h2>
              <SpeakButton text={`Kay Kay has completed ${completedLessons.length} lessons`} size="sm" />
            </div>
            {completedLessons.map((lesson) => (
              <div key={lesson.id} className="flex items-center gap-3 py-2 border-b border-dark/5 last:border-0">
                <span className="text-2xl select-none">{lesson.emoji}</span>
                <div className="flex-1 flex items-center gap-2">
                  <p className="font-body text-dark text-xl">{lesson.title}</p>
                  <SpeakButton text={lesson.title} size="sm" variant="outline" />
                </div>
                <span className="text-mint text-2xl">✓</span>
              </div>
            ))}
          </div>
        )}

        {/* Up next */}
        {remainingLessons.length > 0 && (
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="font-display text-dark text-2xl">Up Next</h2>
              <SpeakButton text="Up Next" size="sm" />
            </div>
            {remainingLessons.slice(0, 3).map((lesson) => (
              <div key={lesson.id} className="flex items-center gap-3 py-2 border-b border-dark/5 last:border-0">
                <span className="text-2xl select-none">{lesson.emoji}</span>
                <div className="flex-1 flex items-center gap-2">
                  <p className="font-body text-dark text-xl">{lesson.title}</p>
                  <SpeakButton text={lesson.title} size="sm" variant="outline" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Note for family */}
        <div className="bg-lavender/10 rounded-3xl p-5 border border-lavender/20">
          <div className="flex items-start gap-2 mb-1">
            <p className="font-display text-dark text-xl flex-1">For Parents & Caregivers</p>
            <SpeakButton text="For Parents and Caregivers" size="sm" />
          </div>
          <div className="flex items-start gap-2">
            <p className="text-dark/70 text-base font-body flex-1">
              This dashboard shows Kay Kay's real-time progress. Celebrate every completed lesson with her — each one represents real effort and real growth.
            </p>
            <SpeakButton text="This dashboard shows Kay Kay's real-time progress. Celebrate every completed lesson with her — each one represents real effort and real growth." size="sm" variant="outline" />
          </div>
        </div>
      </div>
      <div className="h-12" />
    </motion.div>
  )
}
