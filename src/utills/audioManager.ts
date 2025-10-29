let volume = 0.5
let muted = false

export function getVolume() {
  return volume
}

export function getMuted() {
  return muted
}

export function setVolume(v: number) {
  volume = Math.max(0, Math.min(1, v))
}

export function setMuted(m: boolean) {
  muted = m
}

export function playSound(file: string) {
  const audio = new Audio(file)
  audio.volume = muted ? 0 : volume
  audio.play().catch((err) => {
    console.error("audioManager: failed to play sound:", file, err)
  })
}

export function initBackgroundMusic(
  file: string,
  bgAudioRef: { current: HTMLAudioElement | null }
) {
  // Si une instance existe déjà, ne pas en créer une nouvelle
  if (bgAudioRef.current) {
    return () => {} // Retourne une fonction vide pour la cleanup
  }

  const audio = new Audio(file)
  audio.loop = true
  audio.volume = getVolume()
  audio.muted = getMuted()
  bgAudioRef.current = audio

  const tryPlay = () => {
    audio.play().catch(() => {
      const onUserInteract = () => {
        audio.play().catch(() => {})
      }
      // Utiliser once: true pour retirer automatiquement les listeners
      document.addEventListener("click", onUserInteract, { once: true })
      document.addEventListener("keydown", onUserInteract, { once: true })
    })
  }

  tryPlay()

  // Fonction de cleanup
  return () => {
    try {
      audio.pause()
      audio.src = ""
    } catch {
      /* ignore */
    }
    bgAudioRef.current = null
  }
}

export function toggleBackgroundMusic(bgAudioRef: {
  current: HTMLAudioElement | null
}) {
  if (!bgAudioRef.current) return

  if (bgAudioRef.current.paused) {
    bgAudioRef.current.play().catch((err) => {
      console.error("audioManager: failed to resume background music:", err)
    })
  } else {
    bgAudioRef.current.pause()
  }
}

export default {
  getVolume,
  getMuted,
  setVolume,
  setMuted,
  playSound,
}
