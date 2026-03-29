/**
 * signs.ts
 * Common signs and symbols Kay Kay will encounter in the community.
 */

export interface Sign {
  id:          string
  name:        string
  meaning:     string
  action:      string   // What to DO when you see this sign
  emoji:       string
  color:       string   // Dominant color of real sign
  category:    'traffic' | 'safety' | 'business' | 'restroom' | 'exit' | 'food'
  importance:  'critical' | 'important' | 'good-to-know'
}

export const signs: Sign[] = [
  {
    id:         'sign-stop',
    name:       'STOP',
    meaning:    'You must stop completely.',
    action:     'Stop. Look both ways. Wait until it is clear. Then go.',
    emoji:      '🛑',
    color:      'red',
    category:   'traffic',
    importance: 'critical',
  },
  {
    id:         'sign-exit',
    name:       'EXIT',
    meaning:    'This is the way out of the building.',
    action:     'Follow this sign to leave the building safely.',
    emoji:      '🚪',
    color:      'green',
    category:   'exit',
    importance: 'critical',
  },
  {
    id:         'sign-restroom',
    name:       'RESTROOM',
    meaning:    'This is where the bathroom is.',
    action:     'Go here when you need to use the bathroom.',
    emoji:      '🚻',
    color:      'blue',
    category:   'restroom',
    importance: 'important',
  },
  {
    id:         'sign-no-entry',
    name:       'NO ENTRY',
    meaning:    'You are not allowed to go in this area.',
    action:     'Do not go through. Find another way.',
    emoji:      '⛔',
    color:      'red',
    category:   'safety',
    importance: 'critical',
  },
  {
    id:         'sign-open',
    name:       'OPEN',
    meaning:    'This store or place is open for business.',
    action:     'You can go in and get help or buy things.',
    emoji:      '🟢',
    color:      'green',
    category:   'business',
    importance: 'good-to-know',
  },
  {
    id:         'sign-closed',
    name:       'CLOSED',
    meaning:    'This store or place is not open right now.',
    action:     'Come back later or find another location.',
    emoji:      '🔴',
    color:      'red',
    category:   'business',
    importance: 'good-to-know',
  },
  {
    id:         'sign-emergency',
    name:       'EMERGENCY',
    meaning:    'There is a dangerous situation happening.',
    action:     'Stay calm. Follow instructions. Get to safety. Call 911 if needed.',
    emoji:      '🚨',
    color:      'red',
    category:   'safety',
    importance: 'critical',
  },
  {
    id:         'sign-caution',
    name:       'CAUTION',
    meaning:    'Be careful — there may be a hazard nearby.',
    action:     'Slow down and watch where you are going.',
    emoji:      '⚠️',
    color:      'yellow',
    category:   'safety',
    importance: 'important',
  },
  {
    id:         'sign-walk',
    name:       'WALK / DON\'T WALK',
    meaning:    'Controls when it is safe to cross the street.',
    action:     'Only cross when you see the WALK signal or white walking person.',
    emoji:      '🚶',
    color:      'white',
    category:   'traffic',
    importance: 'critical',
  },
  {
    id:         'sign-menu',
    name:       'MENU',
    meaning:    'This shows what food and drinks you can order.',
    action:     'Read it to pick what you want. Ask for help if needed.',
    emoji:      '📋',
    color:      'varies',
    category:   'food',
    importance: 'good-to-know',
  },
]

export const getSignsByCategory = (cat: Sign['category']) =>
  signs.filter((s) => s.category === cat)

export const getCriticalSigns = () =>
  signs.filter((s) => s.importance === 'critical')
