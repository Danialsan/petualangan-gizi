// Pembungkus Web Speech API (text-to-speech bahasa Indonesia).
// Jika peramban tidak mendukung / tidak punya suara, teks tetap tampil
// dan animasi mulut tetap berjalan dengan timer.

export const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined'

let voices = []
function loadVoices() {
  if (!speechSupported) return
  voices = window.speechSynthesis.getVoices() || []
}
if (speechSupported) {
  loadVoices()
  try {
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices)
  } catch {
    window.speechSynthesis.onvoiceschanged = loadVoices
  }
}

export function getIndonesianVoice() {
  if (!speechSupported) return null
  if (!voices.length) loadVoices()
  return voices.find((v) => /^id[-_]/i.test(v.lang)) || voices.find((v) => /indonesia/i.test(v.name)) || null
}

export function cancelSpeech() {
  if (!speechSupported) return
  try {
    window.speechSynthesis.cancel()
  } catch {
    /* abaikan */
  }
}

/**
 * Ucapkan satu kalimat. Mengembalikan fungsi `cancel`.
 * onStart / onEnd dipanggil tepat satu kali.
 */
export function speakLine(text, { pitch = 1.4, rate = 0.85, voice = true, onStart, onEnd } = {}) {
  let finished = false
  let timer = null
  const done = () => {
    if (finished) return
    finished = true
    clearTimeout(timer)
    onEnd && onEnd()
  }
  onStart && onStart()

  if (voice && speechSupported) {
    try {
      const u = new window.SpeechSynthesisUtterance(text)
      u.lang = 'id-ID'
      const v = getIndonesianVoice()
      if (v) u.voice = v
      u.pitch = pitch
      u.rate = rate
      u.volume = 1
      u.onend = done
      u.onerror = done
      window.speechSynthesis.speak(u)
      // Pengaman bila peramban tidak mengirim event 'end'.
      timer = setTimeout(done, Math.max(4000, text.length * 150 + 3000))
    } catch {
      timer = setTimeout(done, Math.max(1800, text.length * 65))
    }
  } else {
    timer = setTimeout(done, Math.max(1800, text.length * 65))
  }

  return () => {
    finished = true
    clearTimeout(timer)
    if (voice) cancelSpeech()
  }
}
