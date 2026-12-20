const key = 'itstek_theme'

function apply(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ffffff' : '#090911')
}

export function initTheme() {
  let theme = 'dark'
  try {
    if (localStorage.getItem(key) === 'light') theme = 'light'
  } catch { /* Storage is optional. */ }
  apply(theme)
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
  apply(next)
  try { localStorage.setItem(key, next) } catch { /* Keep the change for this session. */ }
  return next
}
