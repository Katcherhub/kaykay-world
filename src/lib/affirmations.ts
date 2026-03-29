/**
 * affirmations.ts
 * Daily affirmations and celebration phrases for Kay Kay.
 * Used in IAmFlash, WrapUp, and random moments throughout the app.
 */

export const morningAffirmations: string[] = [
  "I am smart and I work hard.",
  "I am brave enough to try new things.",
  "My voice matters.",
  "I am a great friend.",
  "I can do hard things.",
  "I am proud of how far I've come.",
  "Today is going to be a great day.",
  "I am worthy of all good things.",
  "I am learning every single day.",
  "I am Kay Kay and I am amazing.",
]

export const celebrationPhrases: string[] = [
  "Yes! You nailed it!",
  "That's what I'm talking about!",
  "Kay Kay, you are on FIRE!",
  "Perfect! Keep going!",
  "Gold star for you!",
  "Wow wow wow — amazing!",
  "You did that so well!",
  "I knew you could do it!",
  "Unstoppable!",
  "That deserves a celebration!",
]

export const encouragementPhrases: string[] = [
  "You've totally got this.",
  "Try one more time — you're close!",
  "Deep breath. You can do it.",
  "Every try makes you stronger.",
  "It's okay — let's go again.",
  "I believe in you.",
  "One more time, nice and slow.",
  "You're doing great, keep going.",
]

export const getRandomAffirmation = (): string =>
  morningAffirmations[Math.floor(Math.random() * morningAffirmations.length)]

export const getRandomCelebration = (): string =>
  celebrationPhrases[Math.floor(Math.random() * celebrationPhrases.length)]

export const getRandomEncouragement = (): string =>
  encouragementPhrases[Math.floor(Math.random() * encouragementPhrases.length)]
