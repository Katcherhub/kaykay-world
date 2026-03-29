import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SpeakButton, { SpeakRow } from '@/components/SpeakButton'
import ConfettiBlast from '@/components/ConfettiBlast'
import { moneyScenarios, moneyItems, formatMoney, calcTotal, MoneyItem } from '@/data/moneyItems'

export default function MoneySkills() {
  const navigate = useNavigate()
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [selected, setSelected]       = useState<MoneyItem[]>([])
  const [submitted, setSubmitted]     = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const scenario = moneyScenarios[scenarioIdx]
  const total    = calcTotal(selected)
  const overBudget = total > scenario.budget
  const underBudget = total === 0

  const toggleItem = (item: MoneyItem) => {
    setSelected((prev) =>
      prev.find((i) => i.id === item.id)
        ? prev.filter((i) => i.id !== item.id)
        : [...prev, item]
    )
  }

  const handleSubmit = () => {
    if (!overBudget && !underBudget) {
      setShowConfetti(true)
      setSubmitted(true)
    }
  }

  const handleReset = () => {
    setSelected([])
    setSubmitted(false)
    setShowConfetti(false)
  }

  return (
    <motion.div className="min-h-screen bg-cream" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
      {showConfetti && <ConfettiBlast autoFire count={45} />}

      <header className="px-6 pt-8 pb-6" style={{ background: 'linear-gradient(135deg, #00D68F, #00C9FF)' }}>
        <button onClick={() => navigate(-1)} className="text-white/80 text-lg mb-4 flex items-center gap-2">← Back</button>
        <SpeakRow text="Money Skills" as="h1" textClassName="font-display text-white text-4xl" buttonVariant="ghost" />
        <div className="flex items-center gap-2 mt-2">
          <p className="text-white/85 text-lg font-body">Learn to spend smart!</p>
          <SpeakButton text="Learn to spend smart!" size="sm" variant="ghost" />
        </div>
      </header>

      <div className="px-4 mt-6">
        {/* Scenario selector */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {moneyScenarios.map((s, i) => (
            <button
              key={s.id}
              onClick={() => { setScenarioIdx(i); handleReset() }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl font-body font-bold text-lg transition ${
                i === scenarioIdx ? 'bg-mint text-white shadow-md' : 'bg-white text-dark border border-mint/30'
              }`}
            >
              {s.emoji} {s.title}
            </button>
          ))}
        </div>

        {/* Scenario card */}
        <div className="card mb-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl select-none">{scenario.emoji}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-dark text-2xl">{scenario.title}</h2>
                <SpeakButton text={scenario.title} size="sm" />
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2 mb-3">
            <p className="font-body text-dark text-xl flex-1">{scenario.description}</p>
            <SpeakButton text={scenario.description} size="sm" variant="outline" />
          </div>
          {/* Budget display */}
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-mint/10">
            <span className="text-2xl select-none">💰</span>
            <div className="flex items-center gap-2">
              <p className="font-display text-dark text-2xl">Budget: {formatMoney(scenario.budget)}</p>
              <SpeakButton text={`Your budget is ${formatMoney(scenario.budget)}`} size="sm" />
            </div>
          </div>
        </div>

        {/* Items */}
        {!submitted && (
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-display text-dark text-2xl">Choose items:</h3>
              <SpeakButton text="Choose your items" size="sm" />
            </div>
            {scenario.items.map((item) => {
              const isSelected = !!selected.find((i) => i.id === item.id)
              return (
                <motion.button
                  key={item.id}
                  onClick={() => toggleItem(item)}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition ${
                    isSelected ? 'border-mint bg-mint/10 shadow-md' : 'border-lavender/20 bg-white'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl select-none">{item.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-body font-bold text-dark text-xl">{item.name}</p>
                        <SpeakButton text={`${item.name} costs ${formatMoney(item.price)}`} size="sm" variant="outline" onClick={(e: React.MouseEvent) => e.stopPropagation()} />
                      </div>
                      <p className="text-dark/60 text-base font-body">{item.description}</p>
                    </div>
                    <p className="font-display text-dark text-2xl">{formatMoney(item.price)}</p>
                    {isSelected && <span className="text-mint text-2xl">✓</span>}
                  </div>
                </motion.button>
              )
            })}
          </div>
        )}

        {/* Total + submit */}
        {!submitted ? (
          <div className="card sticky bottom-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <p className="font-display text-dark text-2xl">Total: {formatMoney(total)}</p>
                <SpeakButton text={`Your total is ${formatMoney(total)}`} size="sm" />
              </div>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${overBudget ? 'bg-coral/20 text-coral' : 'bg-mint/20 text-mint'}`}>
                <p className="font-body font-bold text-base">{overBudget ? 'Over budget!' : `${formatMoney(scenario.budget - total)} left`}</p>
                <SpeakButton text={overBudget ? 'Over budget! Remove some items.' : `You have ${formatMoney(scenario.budget - total)} left`} size="sm" variant="ghost" />
              </div>
            </div>
            <button
              onClick={handleSubmit}
              disabled={overBudget || underBudget}
              className={`btn-primary w-full text-2xl ${(overBudget || underBudget) ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              Check My Choices!
            </button>
          </div>
        ) : (
          <motion.div className="card text-center py-8" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
            <div className="text-6xl mb-3 select-none">🎉</div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <h2 className="font-display text-dark text-3xl">Great choices!</h2>
              <SpeakButton text="Great choices! You stayed in your budget!" size="md" autoSpeak />
            </div>
            <div className="flex items-center justify-center gap-2 mb-6">
              <p className="text-dark/70 text-xl font-body">You spent {formatMoney(total)} of {formatMoney(scenario.budget)}</p>
              <SpeakButton text={`You spent ${formatMoney(total)} out of ${formatMoney(scenario.budget)}`} size="sm" />
            </div>
            <button onClick={handleReset} className="btn-secondary">Try Again</button>
          </motion.div>
        )}
      </div>
      <div className="h-12" />
    </motion.div>
  )
}
