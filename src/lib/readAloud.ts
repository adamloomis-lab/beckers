// Shared read-aloud plumbing for the chat Listen button and the page
// narration player. The browser's built-in speech engine is the universal
// fallback; the preferred path is pre-generated / API audio in Adam's
// ElevenLabs voice.

export const speech =
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

export function pickVoice(): SpeechSynthesisVoice | null {
  if (!speech) return null
  const voices = speech.getVoices()
  // Warmest widely-available voices first, then any US English, then any English.
  const preferred = ['Samantha', 'Google US English', 'Aria', 'Allison', 'Ava', 'Karen']
  for (const name of preferred) {
    const hit = voices.find((v) => v.name.includes(name))
    if (hit) return hit
  }
  return voices.find((v) => v.lang === 'en-US') ?? voices.find((v) => v.lang.startsWith('en')) ?? null
}

// Some engines load voices asynchronously; touching getVoices() once warms them.
export function warmVoices(): () => void {
  if (!speech) return () => {}
  speech.getVoices()
  const warm = () => speech.getVoices()
  speech.addEventListener?.('voiceschanged', warm)
  return () => speech.removeEventListener?.('voiceschanged', warm)
}

// Browser-native sha1 (matches Node's createHash('sha1') hex output). Used by
// the narration player to hash the SPOKEN (expanded) text into the same file
// name the generator writes: /audio/narration/<slug>/<sha1>.mp3.
export async function sha1Hex(text: string): Promise<string> {
  const enc = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-1', enc)
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 12)
}
