/**
 * voice.ts — Kay Kay's Voice Engine
 *
 * Priority order:
 *  1. ElevenLabs API (Rachel voice) — rich, warm, natural
 *  2. Web Speech API (browser TTS) — always-available fallback
 *
 * Usage:
 *   import { speak, stopSpeaking, isSpeaking } from '@/lib/voice'
 *   await speak("Hello Kay Kay!")
 */

const ELEVENLABS_KEY     = import.meta.env.VITE_ELEVENLABS_KEY     as string | undefined
const ELEVENLABS_VOICE   = import.meta.env.VITE_ELEVENLABS_VOICE_ID as string | undefined

// ─── State ────────────────────────────────────────────────────────
let currentAudio:    HTMLAudioElement | null = null
let currentUtterance: SpeechSynthesisUtterance | null = null
let _isSpeaking = false

// Audio cache so we don't re-fetch the same phrase twice per session
const audioCache = new Map<string, string>()

// ─── Public API ───────────────────────────────────────────────────

/** Returns true if audio or TTS is currently playing */
export function isSpeaking(): boolean {
  return _isSpeaking
}

/** Stop whatever is currently speaking */
export function stopSpeaking(): void {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = null
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
  currentUtterance = null
  _isSpeaking = false
}

/**
 * Speak text aloud.
 * Tries ElevenLabs first; falls back to Web Speech API.
 * Calling speak() while something is playing will stop it first.
 */
export async function speak(text: string): Promise<void> {
  if (!text?.trim()) return

  stopSpeaking()
  _isSpeaking = true

  const canUseElevenLabs = !!(ELEVENLABS_KEY && ELEVENLABS_VOICE)

  if (canUseElevenLabs) {
    const success = await speakElevenLabs(text)
    if (success) return
    // ElevenLabs failed — fall through to browser TTS
  }

  speakBrowser(text)
}

// ─── ElevenLabs ───────────────────────────────────────────────────

async function speakElevenLabs(text: string): Promise<boolean> {
  try {
    // Check cache first
    if (audioCache.has(text)) {
      return playAudioUrl(audioCache.get(text)!)
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_VOICE}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key':   ELEVENLABS_KEY!,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability:        0.50,
            similarity_boost: 0.85,
            style:            0.30,
            use_speaker_boost: true,
          },
        }),
      }
    )

    if (!response.ok) {
      console.warn('[ElevenLabs] API error:', response.status)
      return false
    }

    const blob      = await response.blob()
    const objectUrl = URL.createObjectURL(blob)
    audioCache.set(text, objectUrl)

    return playAudioUrl(objectUrl)
  } catch (err) {
    console.warn('[ElevenLabs] Fetch failed, using browser TTS:', err)
    return false
  }
}

function playAudioUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const audio = new Audio(url)
    currentAudio = audio

    audio.onended = () => {
      _isSpeaking = false
      currentAudio = null
      resolve(true)
    }
    audio.onerror = () => {
      _isSpeaking = false
      currentAudio = null
      resolve(false)
    }

    audio.play().catch(() => {
      _isSpeaking = false
      resolve(false)
    })
  })
}

// ─── Web Speech API (fallback) ────────────────────────────────────

function speakBrowser(text: string): void {
  if (!('speechSynthesis' in window)) {
    console.warn('[Voice] speechSynthesis not supported')
    _isSpeaking = false
    return
  }

  // Cancel anything in progress
  window.speechSynthesis.cancel()

  const utterance = new SpeechSynthesisUtterance(text)
  currentUtterance = utterance

  // Try to find a natural female voice
  const voices = window.speechSynthesis.getVoices()
  const preferred = voices.find(
    (v) =>
      v.name.includes('Samantha') ||
      v.name.includes('Karen')    ||
      v.name.includes('Victoria') ||
      v.name.includes('Moira')    ||
      (v.lang.startsWith('en') && v.name.toLowerCase().includes('female'))
  )
  if (preferred) utterance.voice = preferred

  utterance.rate   = 0.88  // Slightly slower for clarity
  utterance.pitch  = 1.05
  utterance.volume = 1.0
  utterance.lang   = 'en-US'

  utterance.onend = () => {
    _isSpeaking = false
    currentUtterance = null
  }
  utterance.onerror = () => {
    _isSpeaking = false
    currentUtterance = null
  }

  window.speechSynthesis.speak(utterance)
}

// ─── Pre-warm voices (call once at app start) ─────────────────────
export function initVoice(): void {
  if ('speechSynthesis' in window) {
    // Trigger voice list load
    window.speechSynthesis.getVoices()
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices() // populate cache
    }
  }
}
