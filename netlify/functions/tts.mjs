// Reads a chat answer or narration section aloud in Adam's ElevenLabs voice
// (the shared "Porchlight" clone). GET ?text= AND POST { text } → audio/mpeg.
// Requires ELEVENLABS_API_KEY (Netlify team-level env var; scope to All Sites).
//
// The client falls back to the browser's built-in voice on ANY non-200, so
// this function failing (quota exhausted, outage, missing key) never breaks
// the Listen button; it just sounds less like Adam.

import { expandForSpeech } from '../../shared/speech.mjs'

const VOICE_ID = 'XAc0FruUymIjvICmNYkM'
// eleven_turbo_v2_5: half the credit cost and much lower latency than
// eleven_multilingual_v2, with near-equal quality on cloned voices.
const MODEL_ID = 'eleven_turbo_v2_5'
// ~800 chars is under a minute of speech; keeps a stray long payload from
// burning credits. Applied to the EXPANDED text (matches narrate.mjs).
const MAX_CHARS = 800

export const handler = async (event) => {
  const key = process.env.ELEVENLABS_API_KEY
  if (!key) {
    console.error('[tts] ELEVENLABS_API_KEY is not set')
    return { statusCode: 503, body: 'tts not configured' }
  }

  // GET ?text= lets the client point an <audio> element directly at this
  // endpoint, so play() starts inside the tap gesture (iOS requirement).
  // POST {text} is for scripts (narration generation).
  let text = ''
  if (event.httpMethod === 'GET') {
    text = String(event.queryStringParameters?.text || '').trim()
  } else if (event.httpMethod === 'POST') {
    try {
      text = String(JSON.parse(event.body || '{}').text || '').trim()
    } catch {
      return { statusCode: 400, body: 'bad json' }
    }
  } else {
    return { statusCode: 405, body: 'GET or POST only' }
  }
  if (!text) return { statusCode: 400, body: 'no text' }

  text = expandForSpeech(text)
  if (text.length > MAX_CHARS) text = `${text.slice(0, MAX_CHARS)}…`

  try {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: { 'xi-api-key': key, 'content-type': 'application/json' },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      },
    )
    if (!res.ok) {
      console.error('[tts] elevenlabs error', res.status, await res.text().catch(() => ''))
      return { statusCode: 502, body: 'tts failed' }
    }
    const buf = Buffer.from(await res.arrayBuffer())
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-store',
        'x-tts-cap': String(MAX_CHARS),
        'x-tts-rev': '1',
      },
      body: buf.toString('base64'),
      isBase64Encoded: true,
    }
  } catch (e) {
    console.error('[tts] exception', e)
    return { statusCode: 502, body: 'tts failed' }
  }
}
