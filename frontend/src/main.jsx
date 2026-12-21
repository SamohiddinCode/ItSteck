import { MotionConfig } from 'framer-motion'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import ErrorBoundary from '@/components/ErrorBoundary'
import { initTheme } from './theme'
import './index.css'

// Keep links from the original hash router, including certificate queries.
function migrateLink() {
  const route = location.hash.slice(1)
  if (!/^\/(?![\/\\])/.test(route)) return
  const target = new URL(route, location.origin)
  if (target.origin !== location.origin) return
  const course = target.pathname.match(/^\/courses\/([^/]+)$/)
  if (course) {
    target.pathname = '/course/'
    target.searchParams.set('id', course[1])
  }
  history.replaceState(history.state, '', target.href)
}
migrateLink()
window.addEventListener('popstate', migrateLink)
initTheme()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <ErrorBoundary><App /></ErrorBoundary>
    </MotionConfig>
  </React.StrictMode>
)
