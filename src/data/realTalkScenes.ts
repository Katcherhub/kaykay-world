/**
 * realTalkScenes.ts
 * Real-world conversation scenarios for the Real Talk module.
 * Kay Kay practices what to say in tricky social situations.
 */

export interface DialogueLine {
  speaker:  'other' | 'kaykay'
  text:     string
  emoji?:   string
  isChoice?: boolean
  choices?: ResponseChoice[]
}

export interface ResponseChoice {
  id:       string
  text:     string
  emoji:    string
  outcome:  'great' | 'okay' | 'try-again'
  feedback: string
}

export interface RealTalkScene {
  id:          string
  title:       string
  description: string
  setting:     string
  emoji:       string
  color:       string
  difficulty:  'easy' | 'medium' | 'hard'
  dialogue:    DialogueLine[]
  winMessage:  string
}

export const realTalkScenes: RealTalkScene[] = [
  {
    id:          'rt-ordering-food',
    title:       'Ordering at a Restaurant',
    description: 'Practice ordering your own food at a restaurant.',
    setting:     'A casual restaurant. You sit down and the server comes over.',
    emoji:       '🍽️',
    color:       '#FFB347',
    difficulty:  'easy',
    winMessage:  "You ordered your food all by yourself! That's amazing!",
    dialogue: [
      { speaker: 'other', text: 'Hi! Welcome in. Can I get you something to drink?', emoji: '😊' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: 'Yes, I would like a water please.', emoji: '💧', outcome: 'great',    feedback: 'Perfect! Polite and clear!' },
          { id: 'c2', text: 'Um... water.',                     emoji: '💧', outcome: 'okay',     feedback: "Good! Next time try adding 'please' — it sounds even better." },
          { id: 'c3', text: 'I don\'t know.',                   emoji: '🤷', outcome: 'try-again', feedback: "It's okay to take a second. Try looking at the menu and picking a drink!" },
        ],
      },
      { speaker: 'other', text: 'Great! Are you ready to order or do you need a minute?', emoji: '📋' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: "I'd like the grilled chicken sandwich, please.",    emoji: '🥪', outcome: 'great',    feedback: "Wow! That was so confident and clear!" },
          { id: 'c2', text: 'Can I have the chicken sandwich?',                  emoji: '🥪', outcome: 'great',    feedback: "Yes! Great job asking clearly." },
          { id: 'c3', text: 'Can you give me a minute to look at the menu?',     emoji: '📋', outcome: 'great',    feedback: "That is perfectly fine to ask! Very mature." },
        ],
      },
      { speaker: 'other', text: "Perfect choice! I'll have that right out for you.", emoji: '✅' },
    ],
  },
  {
    id:          'rt-meeting-new-person',
    title:       'Meeting Someone New',
    description: 'A new person wants to be your friend. Practice introducing yourself!',
    setting:     'You are at a social event. Someone walks up and smiles at you.',
    emoji:       '👋',
    color:       '#00D68F',
    difficulty:  'easy',
    winMessage:  "You made a great first impression! Friendships start just like that.",
    dialogue: [
      { speaker: 'other', text: 'Hey! I don\'t think we\'ve met. I\'m Maya!', emoji: '😊' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: "Hi Maya! I'm Kay Kay. Nice to meet you!", emoji: '✨', outcome: 'great',    feedback: "That was perfect! Warm and friendly!" },
          { id: 'c2', text: "Hey, I'm Kay Kay.",                        emoji: '👋', outcome: 'great',    feedback: "Good! Short and sweet works great." },
          { id: 'c3', text: '...',                                       emoji: '😶', outcome: 'try-again', feedback: "It can feel nervous, but try saying your name! They want to be your friend." },
        ],
      },
      { speaker: 'other', text: 'Cool! Are you having fun today?', emoji: '🎉' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: "Yes! I really like the music. Do you?", emoji: '🎵', outcome: 'great',    feedback: "Amazing! You answered AND asked them a question. That's real conversation!" },
          { id: 'c2', text: 'Yeah, it\'s pretty fun!',               emoji: '😊', outcome: 'great',    feedback: "Great! Simple, positive, friendly." },
          { id: 'c3', text: 'I guess.',                              emoji: '😑', outcome: 'okay',     feedback: "That works, but try to sound a little more enthusiastic — you're awesome!" },
        ],
      },
    ],
  },
  {
    id:          'rt-saying-no',
    title:       'Saying No with Confidence',
    description: "Practice saying no when you don't want to do something.",
    setting:     "A peer is pressuring you to do something you don't feel right about.",
    emoji:       '🙅',
    color:       '#FF3D7F',
    difficulty:  'medium',
    winMessage:  "Saying no is powerful. You stood up for yourself — that takes real courage!",
    dialogue: [
      { speaker: 'other', text: "Come on, everyone is doing it. Just come with us.", emoji: '😏' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: "No thank you, that's not something I want to do.",    emoji: '🙅', outcome: 'great',    feedback: "That was STRONG and clear. Perfect!" },
          { id: 'c2', text: "I don't think so.",                                   emoji: '🤔', outcome: 'great',    feedback: "Good! You said no clearly. Trust that feeling." },
          { id: 'c3', text: 'Okay fine I guess...',                                emoji: '😬', outcome: 'try-again', feedback: "If something doesn't feel right, it's always okay to say no. You don't have to do anything you don't want to." },
        ],
      },
      { speaker: 'other', text: "Are you sure? You might miss out.", emoji: '🙄' },
      {
        speaker: 'kaykay', text: '', isChoice: true,
        choices: [
          { id: 'c1', text: "I'm sure. I'm going to do my own thing.",             emoji: '💪', outcome: 'great',    feedback: "YES! Confident and final. Amazing!" },
          { id: 'c2', text: "Yes, I'm sure. Thanks though.",                       emoji: '🙂', outcome: 'great',    feedback: "Polite but firm — that's the perfect combo!" },
          { id: 'c3', text: 'Well... maybe just for a little bit.',                emoji: '😬', outcome: 'try-again', feedback: "Remember — your feelings are valid. Once you say no, you can stick with it!" },
        ],
      },
    ],
  },
]
