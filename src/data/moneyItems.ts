/**
 * moneyItems.ts
 * Items and scenarios for the Money Skills module.
 */

export interface MoneyItem {
  id:          string
  name:        string
  price:       number   // in cents to avoid float math
  emoji:       string
  category:    'food' | 'drink' | 'fun' | 'need' | 'clothing'
  description: string
}

export interface MoneyScenario {
  id:          string
  title:       string
  description: string
  budget:      number   // in cents
  items:       MoneyItem[]
  goal:        string
  emoji:       string
}

export const moneyItems: MoneyItem[] = [
  { id: 'mi-coffee',   name: 'Coffee',       price: 599,  emoji: '☕', category: 'drink',    description: 'A warm cup of coffee from the café' },
  { id: 'mi-sandwich', name: 'Sandwich',     price: 899,  emoji: '🥪', category: 'food',     description: 'A yummy sandwich for lunch' },
  { id: 'mi-soda',     name: 'Soda',         price: 250,  emoji: '🥤', category: 'drink',    description: 'A cold soda drink' },
  { id: 'mi-chips',    name: 'Bag of Chips', price: 199,  emoji: '🍟', category: 'food',     description: 'Crunchy snack chips' },
  { id: 'mi-movie',    name: 'Movie Ticket', price: 1500, emoji: '🎬', category: 'fun',      description: 'See a movie at the theater' },
  { id: 'mi-bus',      name: 'Bus Ride',     price: 175,  emoji: '🚌', category: 'need',     description: 'A one-way bus ride' },
  { id: 'mi-tshirt',   name: 'T-Shirt',      price: 1999, emoji: '👕', category: 'clothing', description: 'A cute new t-shirt' },
  { id: 'mi-lipgloss', name: 'Lip Gloss',    price: 799,  emoji: '💋', category: 'fun',      description: 'Pretty and sparkly lip gloss' },
  { id: 'mi-water',    name: 'Water Bottle', price: 150,  emoji: '💧', category: 'drink',    description: 'Refreshing bottled water' },
  { id: 'mi-pizza',    name: 'Pizza Slice',  price: 350,  emoji: '🍕', category: 'food',     description: 'A warm cheesy pizza slice' },
]

export const moneyScenarios: MoneyScenario[] = [
  {
    id:          'ms-lunch',
    title:       'Lunch at the Mall',
    description: 'You have $10 to spend on lunch. Choose what to eat and drink!',
    budget:      1000,
    items:       moneyItems.filter((i) => ['food', 'drink'].includes(i.category)),
    goal:        'Pick a meal that fits in your budget.',
    emoji:       '🛍️',
  },
  {
    id:          'ms-movie-day',
    title:       'Movie Day',
    description: "It's movie day! You have $20. Get a ticket, snack, and drink.",
    budget:      2000,
    items:       moneyItems.filter((i) => ['fun', 'food', 'drink'].includes(i.category)),
    goal:        'Spend wisely and have the best movie day!',
    emoji:       '🎬',
  },
  {
    id:          'ms-bus-and-snack',
    title:       'Getting Around',
    description: "You need to take the bus and get a snack. You have $5.",
    budget:      500,
    items:       moneyItems.filter((i) => ['need', 'food', 'drink'].includes(i.category)),
    goal:        'Make sure you save enough for the bus!',
    emoji:       '🚌',
  },
]

/** Format cents to dollar string: 1099 → "$10.99" */
export function formatMoney(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

/** Calculate total of selected items */
export function calcTotal(selected: MoneyItem[]): number {
  return selected.reduce((sum, item) => sum + item.price, 0)
}
