const greeting = document.querySelector('.portrait')
const figure = greeting.querySelector('img')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const restImage = 'images/rest.webp?v=6'
const intro = { src: 'images/wave.webp?v=6', duration: 8250 }
const replay = { src: 'images/replay.webp?v=6', duration: 9210 }
let currentUrl
let playback
let timer

function stopGreeting() {
  playback?.abort()
  playback = undefined
  clearTimeout(timer)
  figure.onload = null
  figure.onerror = null
  figure.src = restImage
  if (currentUrl) URL.revokeObjectURL(currentUrl)
  currentUrl = undefined
}

async function wave(clip) {
  if (playback) return
  const controller = new AbortController()
  playback = controller

  try {
    const response = await fetch(clip.src, { signal: controller.signal })
    if (!response.ok) throw new Error('Could not load greeting')
    const data = await response.blob()
    if (controller.signal.aborted) return

    if (currentUrl) URL.revokeObjectURL(currentUrl)
    currentUrl = URL.createObjectURL(data)
    figure.onerror = stopGreeting
    figure.onload = () => {
      timer = setTimeout(() => {
        playback = undefined
      }, clip.duration)
    }
    figure.src = currentUrl
  } catch {
    if (!controller.signal.aborted) stopGreeting()
  }
}

greeting.addEventListener('click', () => wave(replay))
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) stopGreeting()
})

if (reducedMotion.matches) stopGreeting()
else wave(intro)
