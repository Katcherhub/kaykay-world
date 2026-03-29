/**
 * speechPatterns.ts
 * Phoneme targets and word patterns for Speech Studio.
 * Organized by difficulty level and sound category.
 */

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface SpeechPattern {
  id:          string
  sound:       string        // Target phoneme or sound
  words:       string[]      // Practice words
  sentences:   string[]      // Practice sentences
  difficulty:  Difficulty
  emoji:       string
  tip:         string        // Pronunciation tip
}

export const speechPatterns: SpeechPattern[] = [
  {
    id: 'sp-r',
    sound: 'R sound',
    words: ['rainbow', 'ready', 'really', 'right', 'run', 'red'],
    sentences: [
      'The rainbow is really beautiful.',
      'I am ready to run.',
      'Red is my favorite color.',
    ],
    difficulty: 'medium',
    emoji: '🌈',
    tip: 'Curl your tongue back without touching the roof of your mouth.',
  },
  {
    id: 'sp-s',
    sound: 'S sound',
    words: ['sun', 'smile', 'star', 'sweet', 'sister', 'school'],
    sentences: [
      'The sun makes me smile.',
      'I see a bright star.',
      'School is a great place.',
    ],
    difficulty: 'easy',
    emoji: '☀️',
    tip: 'Put your teeth together and push air through.',
  },
  {
    id: 'sp-l',
    sound: 'L sound',
    words: ['love', 'laugh', 'life', 'light', 'lovely', 'listen'],
    sentences: [
      'I love to laugh.',
      'Life is full of light.',
      'Listen to the lovely music.',
    ],
    difficulty: 'easy',
    emoji: '💛',
    tip: 'Touch the tip of your tongue to the bump behind your top teeth.',
  },
  {
    id: 'sp-th',
    sound: 'TH sound',
    words: ['thanks', 'think', 'three', 'through', 'birthday', 'together'],
    sentences: [
      'Thanks for thinking of me.',
      'Three is my lucky number.',
      'We do everything together.',
    ],
    difficulty: 'hard',
    emoji: '🤔',
    tip: 'Stick your tongue between your teeth gently and blow.',
  },
  {
    id: 'sp-ch',
    sound: 'CH sound',
    words: ['chocolate', 'champion', 'cheers', 'choose', 'chance', 'cheer'],
    sentences: [
      'I am a champion!',
      'Cheers to a great day!',
      'I choose to be happy.',
    ],
    difficulty: 'medium',
    emoji: '🍫',
    tip: 'Start with T then push to SH — like a sneeze sound.',
  },
  {
    id: 'sp-blend-str',
    sound: 'STR blend',
    words: ['strong', 'star', 'street', 'straight', 'stream', 'stretch'],
    sentences: [
      'I am strong.',
      'I walk down the street.',
      'Stretch before you run.',
    ],
    difficulty: 'hard',
    emoji: '💪',
    tip: 'Say S, then T, then R slowly — then speed up.',
  },
]

export const getPatternById = (id: string): SpeechPattern | undefined =>
  speechPatterns.find((p) => p.id === id)

export const getPatternsByDifficulty = (d: Difficulty): SpeechPattern[] =>
  speechPatterns.filter((p) => p.difficulty === d)
