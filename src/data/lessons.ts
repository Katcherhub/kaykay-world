/**
 * lessons.ts
 * Life Skills lesson definitions.
 */

export type LessonCategory =
  | 'daily-living'
  | 'social'
  | 'safety'
  | 'community'
  | 'self-care'
  | 'communication'

export interface LessonStep {
  id:     string
  text:   string
  emoji:  string
  image?: string   // future: image URL
}

export interface Lesson {
  id:         string
  title:      string
  category:   LessonCategory
  emoji:      string
  color:      string    // Tailwind gradient class or hex
  xpReward:   number
  steps:      LessonStep[]
  quiz?:      QuizQuestion[]
}

export interface QuizQuestion {
  id:       string
  question: string
  options:  string[]
  correct:  number   // index of correct option
  emoji:    string
}

export const lessons: Lesson[] = [
  {
    id:       'lesson-morning-routine',
    title:    'My Morning Routine',
    category: 'daily-living',
    emoji:    '☀️',
    color:    '#FFB347',
    xpReward: 30,
    steps: [
      { id: 's1', text: 'Wake up and turn off your alarm.',       emoji: '⏰' },
      { id: 's2', text: 'Go to the bathroom and wash your face.', emoji: '🚿' },
      { id: 's3', text: 'Brush your teeth for two minutes.',      emoji: '🦷' },
      { id: 's4', text: 'Get dressed in a clean outfit.',         emoji: '👗' },
      { id: 's5', text: 'Eat a healthy breakfast.',               emoji: '🥞' },
      { id: 's6', text: 'Pack your bag for the day.',             emoji: '🎒' },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What should you do first when you wake up?',
        options: ['Eat breakfast', 'Turn off your alarm', 'Get dressed', 'Pack your bag'],
        correct: 1,
        emoji: '⏰',
      },
      {
        id: 'q2',
        question: 'How long should you brush your teeth?',
        options: ['30 seconds', '5 minutes', '2 minutes', '10 seconds'],
        correct: 2,
        emoji: '🦷',
      },
    ],
  },
  {
    id:       'lesson-asking-for-help',
    title:    'Asking for Help',
    category: 'communication',
    emoji:    '🙋',
    color:    '#FF3D7F',
    xpReward: 25,
    steps: [
      { id: 's1', text: "It is okay to ask for help. Everyone needs help sometimes.", emoji: '💜' },
      { id: 's2', text: 'Find a trusted person — a teacher, parent, or friend.',        emoji: '👩' },
      { id: 's3', text: 'Say: "Excuse me, I need some help please."',                   emoji: '🗣️' },
      { id: 's4', text: 'Explain what you need in simple words.',                       emoji: '💬' },
      { id: 's5', text: 'Say thank you when they help you.',                            emoji: '🙏' },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Is it okay to ask for help?',
        options: ['No, never', 'Only sometimes', 'Yes, always okay', 'Only from strangers'],
        correct: 2,
        emoji: '🙋',
      },
    ],
  },
  {
    id:       'lesson-staying-safe',
    title:    'Staying Safe in Public',
    category: 'safety',
    emoji:    '🛡️',
    color:    '#00C9FF',
    xpReward: 40,
    steps: [
      { id: 's1', text: 'Stay with your group or trusted adult.',           emoji: '👥' },
      { id: 's2', text: 'If you feel unsafe, move to a busy public area.',  emoji: '🏪' },
      { id: 's3', text: 'Memorize your phone number and address.',          emoji: '📱' },
      { id: 's4', text: 'Trust your gut — if something feels wrong, leave.', emoji: '🚨' },
      { id: 's5', text: 'Call 911 in an emergency.',                        emoji: '📞' },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What number do you call in an emergency?',
        options: ['411', '211', '311', '911'],
        correct: 3,
        emoji: '📞',
      },
    ],
  },
  {
    id:       'lesson-making-friends',
    title:    'Making New Friends',
    category: 'social',
    emoji:    '🤝',
    color:    '#00D68F',
    xpReward: 25,
    steps: [
      { id: 's1', text: 'Smile and make eye contact.',              emoji: '😊' },
      { id: 's2', text: 'Say hi and introduce yourself.',           emoji: '👋' },
      { id: 's3', text: 'Ask them a question about themselves.',    emoji: '❓' },
      { id: 's4', text: 'Listen when they talk to you.',            emoji: '👂' },
      { id: 's5', text: 'Find something you both like.',            emoji: '💛' },
      { id: 's6', text: 'Ask if they want to hang out sometime.',   emoji: '🎉' },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is a good way to start a conversation?',
        options: [
          'Ignore them',
          'Talk only about yourself',
          'Smile and say hi',
          'Walk away',
        ],
        correct: 2,
        emoji: '👋',
      },
    ],
  },
]

export const getLessonById = (id: string): Lesson | undefined =>
  lessons.find((l) => l.id === id)

export const getLessonsByCategory = (cat: LessonCategory): Lesson[] =>
  lessons.filter((l) => l.category === cat)
