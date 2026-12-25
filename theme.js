(() => {
  const system = matchMedia('(prefers-color-scheme: dark)')
  const key = 'portfolio-theme'
  const root = document.documentElement
  const themeColor = document.querySelector('meta[name="theme-color"]')
  let preference = null

  try {
    preference = localStorage.getItem(key)
  } catch {
    preference = null
  }

  function applyTheme() {
    const dark = preference === 'dark' || (preference !== 'light' && system.matches)
    root.classList.toggle('dark', dark)
    themeColor.content = dark ? '#141312' : '#f3efe7'
    const toggle = document.querySelector('.theme-toggle')
    if (!toggle) return
    toggle.setAttribute('aria-pressed', String(dark))
    toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
    document.querySelector('.theme-reset').hidden = !preference
  }

  function chooseTheme(next) {
    preference = next
    applyTheme()
    try {
      if (next) localStorage.setItem(key, next)
      else localStorage.removeItem(key)
    } catch {
      return
    }
  }

  applyTheme()
  system.addEventListener('change', applyTheme)
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return
    preference = event.newValue
    applyTheme()
  })

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme()
    document.querySelector('.theme-toggle').addEventListener('click', () => {
      chooseTheme(root.classList.contains('dark') ? 'light' : 'dark')
    })
    document.querySelector('.theme-reset').addEventListener('click', () => {
      chooseTheme(null)
      document.querySelector('.theme-toggle').focus({ preventScroll: true })
    })
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('ready')))
  })
})()
