const greeting = document.querySelector('.portrait')
const figure = greeting.querySelector('img')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const restImage = 'images/rest.webp?v=4'
const waveImage = 'images/wave.webp?v=5'
let animation
let currentUrl

async function wave() {
  animation ??= fetch(waveImage).then(response => {
    if (!response.ok) throw new Error('Could not load greeting')
    return response.blob()
  })

  try {
    const data = await animation
    if (currentUrl) URL.revokeObjectURL(currentUrl)
    currentUrl = URL.createObjectURL(data)
    figure.src = currentUrl
  } catch {
    animation = undefined
    figure.src = waveImage
  }
}

greeting.addEventListener('click', wave)
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) figure.src = restImage
})

if (reducedMotion.matches) figure.src = restImage
else wave()
