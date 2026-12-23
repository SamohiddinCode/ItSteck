import axios from 'axios'

// The static production site and the hosted panel share a single database.
const mainSite = typeof window !== 'undefined' && window.location.origin === 'https://itstek-web.onrender.com'
export const API_BASE_URL = mainSite ? 'https://itstek-panel-preview.onrender.com/api' : (import.meta.env.VITE_API_BASE_URL || '/api')

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 95000,
})

// Attach JWT on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('itstek.panel.v2')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Global 401 handler
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('itstek.panel.v2')
      if (!window.location.pathname.match(/\/admin\/login\/?$/)) {
        window.location.replace((window.location.pathname.match(/^\/(en|uz)\//)?.[0] || '/') + 'admin/login/')
      }
    }
    return Promise.reject(err)
  }
)

export default api
