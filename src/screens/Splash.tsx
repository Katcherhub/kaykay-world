import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { speak } from '@/lib/voice'
import { updateStreak } from '@/lib/progress'

export default function Splash() {
  const navigate = useNavigate()

  useEffect(() => {
    updateStreak()
    speak("Welcome to Kay Kay's World!")
    const timer = setTimeout(() => navigate('/home'), 3000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: 'linear-gradient(135deg, #FF3D7F 0%, #FFB347 50%, #FFD700 100%)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* App icon placeholder */}
      <motion.div
        className="w-32 h-32 rounded-4xl bg-white/30 backdrop-blur-sm flex items-center justify-center mb-8 shadow-2xl"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.2 }}
      >
        <span className="text-6xl select-none">🌟</span>
      </motion.div>

      {/* Title */}
      <motion.h1
        className="font-display text-white text-5xl drop-shadow-lg mb-3"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Kay Kay's World
      </motion.h1>

      {/* Tagline */}
      <motion.p
        className="text-white/90 text-xl font-body font-semibold"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Made just for you 💜
      </motion.p>

      {/* Loading dots */}
      <motion.div
        className="flex gap-2 mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 rounded-full bg-white/70"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}
