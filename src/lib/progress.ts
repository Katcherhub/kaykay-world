/**
 * progress.ts
 * Local progress tracking using localStorage.
 * Will sync to Supabase once auth is set up.
 */

const STORAGE_KEY = 'kaykay_progress'

export interface ProgressState {
  streak: number
  lastActiveDate: string       // ISO date string
  totalStars: number
  completedLessons: string[]   // lesson IDs
  skillLevels: Record<string, number>  // skill area → level
  sessionCount: number
}

const defaultState: ProgressState = {
  streak:           0,
  lastActiveDate:   '',
  totalStars:       0,
  completedLessons: [],
  skillLevels:      {},
  sessionCount:     0,
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...defaultState }
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return { ...defaultState }
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    console.warn('[Progress] Could not save to localStorage')
  }
}

export function addStars(count: number): ProgressState {
  const state = loadProgress()
  state.totalStars += count
  saveProgress(state)
  return state
}

export function markLessonComplete(lessonId: string): ProgressState {
  const state = loadProgress()
  if (!state.completedLessons.includes(lessonId)) {
    state.completedLessons.push(lessonId)
  }
  saveProgress(state)
  return state
}

export function updateStreak(): ProgressState {
  const state = loadProgress()
  const today = new Date().toISOString().split('T')[0]

  if (state.lastActiveDate === today) {
    // Already counted today
    return state
  }

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  if (state.lastActiveDate === yesterdayStr) {
    state.streak += 1
  } else if (state.lastActiveDate !== today) {
    state.streak = 1  // Reset streak
  }

  state.lastActiveDate = today
  state.sessionCount += 1
  saveProgress(state)
  return state
}

export function getSkillLevel(skill: string): number {
  const state = loadProgress()
  return state.skillLevels[skill] ?? 0
}

export function incrementSkillLevel(skill: string): ProgressState {
  const state = loadProgress()
  state.skillLevels[skill] = (state.skillLevels[skill] ?? 0) + 1
  saveProgress(state)
  return state
}
