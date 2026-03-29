import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL  as string
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    '[Supabase] Missing env vars. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
  )
}

export const supabase = createClient(
  supabaseUrl  || 'https://placeholder.supabase.co',
  supabaseKey  || 'placeholder-key'
)

// ─── Types ────────────────────────────────────────────────────────
export interface UserProfile {
  id: string
  name: string
  avatar_url?: string
  streak_days: number
  total_stars: number
  created_at: string
}

export interface SessionLog {
  id: string
  user_id: string
  screen: string
  activity: string
  score?: number
  duration_seconds?: number
  completed: boolean
  created_at: string
}

export interface ProgressEntry {
  id: string
  user_id: string
  skill_area: string
  level: number
  xp: number
  updated_at: string
}
