/**
 * simScenes.ts
 * Real-world simulation scenarios (Simulation screen).
 * These are step-by-step walkthroughs of doing things in the real world.
 */

export interface SimStep {
  id:      string
  text:    string
  emoji:   string
  image?:  string
  tip?:    string
}

export interface SimScene {
  id:          string
  title:       string
  description: string
  emoji:       string
  color:       string
  xpReward:    number
  steps:       SimStep[]
  successMsg:  string
}

export const simScenes: SimScene[] = [
  {
    id:          'sim-bus',
    title:       'Taking the Bus',
    description: 'Practice riding the city bus from start to finish.',
    emoji:       '🚌',
    color:       '#00C9FF',
    xpReward:    50,
    successMsg:  "You just took the bus all by yourself! That is a big deal!",
    steps: [
      { id: 's1', text: 'Check the bus schedule or app to find the right bus number.',    emoji: '📱', tip: 'Google Maps can show you exactly which bus to take.' },
      { id: 's2', text: 'Walk to the bus stop and wait in a safe spot.',                  emoji: '🚏' },
      { id: 's3', text: 'When the bus arrives, check the number on the front.',           emoji: '🔢', tip: 'Make sure it matches the bus you need before you get on.' },
      { id: 's4', text: 'Tap your card or pay your fare when you get on.',               emoji: '💳' },
      { id: 's5', text: 'Find a seat near the front if possible.',                        emoji: '💺', tip: 'Sitting near the front means you can hear announcements better.' },
      { id: 's6', text: 'Watch the stops on the display or listen for your stop name.',  emoji: '👁️' },
      { id: 's7', text: 'Pull the cord or press the button before your stop.',           emoji: '🔔' },
      { id: 's8', text: 'Exit through the back doors and say thank you to the driver!', emoji: '🙏' },
    ],
  },
  {
    id:          'sim-grocery',
    title:       'Grocery Shopping',
    description: 'Go to the store and buy what you need with your budget.',
    emoji:       '🛒',
    color:       '#00D68F',
    xpReward:    45,
    successMsg:  "You shopped all by yourself! Look at you go!",
    steps: [
      { id: 's1', text: 'Make a list of what you need before you go.',          emoji: '📝', tip: 'A list helps you remember everything and stay on budget.' },
      { id: 's2', text: 'Grab a basket or cart when you walk in.',              emoji: '🛒' },
      { id: 's3', text: 'Follow your list — go section by section.',            emoji: '🗺️' },
      { id: 's4', text: 'Check prices as you go. Stay in your budget.',         emoji: '💰' },
      { id: 's5', text: 'If you can\'t find something, ask a store employee.',  emoji: '🙋', tip: 'Look for someone in a store uniform or name tag.' },
      { id: 's6', text: 'Go to the checkout line. Put your items on the belt.', emoji: '🏷️' },
      { id: 's7', text: 'Pay with cash or card. Get your receipt.',             emoji: '💳' },
      { id: 's8', text: 'Pack your bags and head home!',                        emoji: '🎒' },
    ],
  },
  {
    id:          'sim-doctor',
    title:       'Going to a Doctor\'s Appointment',
    description: 'Practice what happens when you go to the doctor.',
    emoji:       '🏥',
    color:       '#B388FF',
    xpReward:    40,
    successMsg:  "You handled your appointment like a pro!",
    steps: [
      { id: 's1', text: 'Write down your symptoms or questions before you go.',           emoji: '📝', tip: 'Having it written down means you won\'t forget in the moment.' },
      { id: 's2', text: 'Check in at the front desk. Give them your name.',              emoji: '📋' },
      { id: 's3', text: 'Fill out any paperwork they give you.',                         emoji: '✏️', tip: 'It is okay to ask for help filling out forms.' },
      { id: 's4', text: 'Wait in the waiting room until your name is called.',           emoji: '🪑' },
      { id: 's5', text: 'Tell the nurse or doctor your symptoms honestly.',              emoji: '🗣️' },
      { id: 's6', text: 'Ask questions if you don\'t understand something they say.',   emoji: '❓', tip: '"Can you explain that in simpler words?" is a great question.' },
      { id: 's7', text: 'Listen to your treatment plan and write it down if you can.',  emoji: '👂' },
      { id: 's8', text: 'Schedule a follow-up if needed. Say thank you.',               emoji: '📅' },
    ],
  },
  {
    id:          'sim-job-interview',
    title:       'A Job Interview',
    description: 'Practice being confident in a job interview.',
    emoji:       '💼',
    color:       '#FF3D7F',
    xpReward:    60,
    successMsg:  "You absolutely CRUSHED that interview! So proud of you!",
    steps: [
      { id: 's1', text: 'Research the job and company before you go.',            emoji: '🔍' },
      { id: 's2', text: 'Pick out a neat, clean outfit the night before.',        emoji: '👗', tip: 'First impressions matter. Dress like you want the job.' },
      { id: 's3', text: 'Arrive 5-10 minutes early. Never late!',                emoji: '⏰' },
      { id: 's4', text: 'Smile, shake hands, and introduce yourself.',           emoji: '🤝' },
      { id: 's5', text: 'Listen carefully to each question before answering.',   emoji: '👂' },
      { id: 's6', text: 'Speak clearly and take your time. It is okay to pause.',emoji: '🗣️', tip: 'A pause before answering shows you are thoughtful, not unsure.' },
      { id: 's7', text: 'Ask them at least one question about the job.',         emoji: '❓' },
      { id: 's8', text: 'Thank them for their time at the end.',                 emoji: '🙏' },
      { id: 's9', text: 'Send a thank-you message the next day.',               emoji: '📧' },
    ],
  },
]
