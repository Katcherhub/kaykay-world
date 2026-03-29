/**
 * speakUpPhrases.ts
 * Ready-to-use phrases Kay Kay can practice and use IRL.
 * Organized by situation.
 */

export interface SpeakUpPhrase {
  id:       string
  text:     string
  emoji:    string
  category: string
  tip?:     string
}

export interface SpeakUpCategory {
  id:      string
  name:    string
  emoji:   string
  color:   string
  phrases: SpeakUpPhrase[]
}

export const speakUpCategories: SpeakUpCategory[] = [
  {
    id:    'asking-for-help',
    name:  'Asking for Help',
    emoji: '🙋',
    color: '#FF3D7F',
    phrases: [
      { id: 'p1', text: 'Excuse me, can you help me please?',      emoji: '🙋', category: 'asking-for-help' },
      { id: 'p2', text: 'I need some help with this.',             emoji: '💬', category: 'asking-for-help' },
      { id: 'p3', text: 'Can you say that again more slowly?',     emoji: '🔄', category: 'asking-for-help', tip: 'It is always okay to ask someone to repeat themselves.' },
      { id: 'p4', text: 'I did not understand. Can you explain?',  emoji: '❓', category: 'asking-for-help' },
      { id: 'p5', text: 'Where is the bathroom please?',           emoji: '🚻', category: 'asking-for-help' },
    ],
  },
  {
    id:    'being-social',
    name:  'Being Social',
    emoji: '💬',
    color: '#00D68F',
    phrases: [
      { id: 'p1', text: 'Hi! My name is Kay Kay.',                 emoji: '👋', category: 'being-social' },
      { id: 'p2', text: 'Nice to meet you!',                       emoji: '🤝', category: 'being-social' },
      { id: 'p3', text: 'How are you doing today?',                emoji: '😊', category: 'being-social' },
      { id: 'p4', text: 'That is so cool! Tell me more.',          emoji: '✨', category: 'being-social' },
      { id: 'p5', text: 'I really like your style!',              emoji: '💅', category: 'being-social' },
      { id: 'p6', text: 'Do you want to hang out sometime?',       emoji: '🎉', category: 'being-social' },
    ],
  },
  {
    id:    'at-a-store',
    name:  'Shopping',
    emoji: '🛍️',
    color: '#FFB347',
    phrases: [
      { id: 'p1', text: 'Do you have this in a different size?',   emoji: '👗', category: 'at-a-store' },
      { id: 'p2', text: 'How much does this cost?',                emoji: '💰', category: 'at-a-store' },
      { id: 'p3', text: 'I would like to pay with cash please.',   emoji: '💵', category: 'at-a-store' },
      { id: 'p4', text: 'Can I get a receipt please?',             emoji: '🧾', category: 'at-a-store' },
      { id: 'p5', text: 'Where can I find the fitting rooms?',     emoji: '🪞', category: 'at-a-store' },
    ],
  },
  {
    id:    'feelings',
    name:  'Sharing Feelings',
    emoji: '💜',
    color: '#B388FF',
    phrases: [
      { id: 'p1', text: 'I am feeling really happy today!',          emoji: '😊', category: 'feelings' },
      { id: 'p2', text: 'I need a minute to think.',                  emoji: '🤔', category: 'feelings', tip: 'It is smart to pause before responding.' },
      { id: 'p3', text: 'That made me uncomfortable. Please stop.',   emoji: '✋', category: 'feelings' },
      { id: 'p4', text: 'I am proud of what I did today.',            emoji: '🌟', category: 'feelings' },
      { id: 'p5', text: 'I feel nervous but I am going to try.',      emoji: '💪', category: 'feelings' },
    ],
  },
  {
    id:    'advocating',
    name:  'Self-Advocacy',
    emoji: '🌟',
    color: '#00C9FF',
    phrases: [
      { id: 'p1', text: 'I have a speech difference. Please be patient with me.',  emoji: '🗣️', category: 'advocating', tip: 'Telling people about your speech difference is brave and smart.' },
      { id: 'p2', text: 'I learn better when you show me instead of just telling.',emoji: '👀', category: 'advocating' },
      { id: 'p3', text: 'Please give me a moment to get my words out.',            emoji: '⏳', category: 'advocating' },
      { id: 'p4', text: 'I know what I want to say, I just need a little time.',   emoji: '💬', category: 'advocating' },
      { id: 'p5', text: 'I am great at lots of things.',                           emoji: '🌈', category: 'advocating' },
    ],
  },
]
