import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SpeakButton from '@/components/SpeakButton'
import ConfettiBlast from '@/components/ConfettiBlast'
import { getLessonById } from '@/data/lessons'
import { markLessonComplete, addStars } from '@/lib/progress'

export default function Lesson() {
  const { id }     = useParams<{ id: string }>()
  const navigate   = useNavigate()
  const lesson     = getLessonById(id ?? '')
  const [step, setStep]         = useState(0)
  const [finished, setFinished] = useState(false)
  const [quizIdx, setQuizIdx]   = useState(0)
  const [inQuiz, setInQuiz]     = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  if (!lesson) return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="card text-center">
        <p className="font-display text-dark text-2xl mb-4">Lesson not found</p>
        <SpeakButton text="Lesson not found" size="md" autoSpeak />
        <button onClick={() => navigate('/life-skills')} className="btn-primary mt-4">Go Back</button>
      </div>
    </div>
  )

  const currentStep = lesson.steps[step]
  const totalSteps  = lesson.steps.length
  const progress    = ((step) / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1)
    } else if (lesson.quiz && lesson.quiz.length > 0) {
      setInQuiz(true)
    } else {
      handleComplete()
    }
  }

  const handleComplete = () => {
    markLessonComplete(lesson.id)
    addStars(lesson.xpReward / 10)
    setShowConfetti(true)
    setFinished(true)
  }

  const handleQuizAnswer = (idx: number) => {
    const q = lesson.quiz![quizIdx]
    if (idx === q.correct) {
      if (quizIdx < (lesson.quiz!.length - 1)) {
        setQuizIdx(quizIdx + 1)
      } else {
        handleComplete()
      }
    }
  }

  return (
    <motion.div
      className="min-h-screen bg-cream"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {showConfetti && <ConfettiBlast autoFire count={50} />}

      {/* Header */}
      <header className="px-6 pt-8 pb-4" style={{ background: lesson.color }}>
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
        <div className="flex items-center gap-3">
          <span className="text-4xl select-none">{lesson.emoji}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-white text-3xl">{lesson.title}</h1>
              <SpeakButton text={lesson.title} size="sm" variant="ghost" />
            </div>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-4 h-2 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-white/80 text-sm font-body">{step} of {totalSteps} steps</p>
          <SpeakButton text={`Step ${step} of ${totalSteps}`} size="sm" variant="ghost" />
        </div>
      </header>

      <div className="px-4 py-6">
        <AnimatePresence mode="wait">
          {/* Finished */}
          {finished ? (
            <motion.div
              key="done"
              className="card text-center py-10"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="text-7xl mb-4 select-none">🎉</div>
              <div className="flex items-center justify-center gap-3 mb-2">
                <h2 className="font-display text-dark text-3xl">You did it!</h2>
                <SpeakButton text="You did it!" size="lg" autoSpeak />
              </div>
              <div className="flex items-center justify-center gap-2 mb-6">
                <p className="text-dark/70 text-xl font-body">{lesson.title} — complete!</p>
                <SpeakButton text={`${lesson.title} complete!`} size="sm" />
              </div>
              <button onClick={() => navigate('/life-skills')} className="btn-primary">Back to Lessons</button>
            </motion.div>

          ) : inQuiz && lesson.quiz ? (
            /* Quiz */
            <motion.div key={`quiz-${quizIdx}`} className="card" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <div className="flex items-center gap-2 mb-2">
                <p className="font-body font-bold text-dark/50 text-base uppercase tracking-wide">Quick Quiz</p>
                <SpeakButton text="Quick Quiz" size="sm" variant="outline" />
              </div>
              <div className="flex items-start gap-2 mb-6">
                <h2 className="font-display text-dark text-2xl flex-1">{lesson.quiz[quizIdx].question}</h2>
                <SpeakButton text={lesson.quiz[quizIdx].question} size="md" autoSpeak />
              </div>
              <div className="space-y-3">
                {lesson.quiz[quizIdx].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuizAnswer(i)}
                    className="w-full p-4 rounded-2xl border-2 border-lavender/30 text-left font-body text-dark text-xl hover:border-pink hover:bg-pink/5 active:scale-97 transition"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-lavender/20 flex items-center justify-center font-bold">
                        {String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                      <SpeakButton text={opt} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

          ) : (
            /* Step */
            <motion.div key={`step-${step}`} className="card" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
              <div className="text-6xl text-center mb-6 select-none">{currentStep.emoji}</div>
              <div className="flex items-start gap-3 mb-8">
                <p className="font-body text-dark text-2xl flex-1 leading-relaxed">{currentStep.text}</p>
                <SpeakButton text={currentStep.text} size="lg" autoSpeak />
              </div>
              <button onClick={handleNext} className="btn-primary w-full text-2xl">
                {step < totalSteps - 1 ? 'Next Step →' : lesson.quiz?.length ? 'Take the Quiz!' : 'All Done! 🎉'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
