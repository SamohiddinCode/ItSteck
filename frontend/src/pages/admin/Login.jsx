import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/features/auth/AuthContext'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Logo from '@/components/ui/Logo'
import ThemeToggle from '@/components/ui/ThemeToggle'
import LangSwitcher from '@/components/ui/LangSwitcher'
import { useT } from '@/i18n'

export default function Login() {
  const t = useT()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/admin'

  const [form, setForm] = useState({ email: '', password: '' })
  const [change, setChange] = useState(false)
  const [next, setNext] = useState('')
  const [repeat, setRepeat] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!form.email || !form.password) return setError(t('login.fillAll'))
    if (change && (next !== repeat || next === form.password || next.trim().length < 12 || new TextEncoder().encode(next).length > 72)) return setError(t('login.mismatch'))
    setError('')
    setLoading(true)
    try {
      await login(form.email.trim(), form.password, change ? next : undefined)
      navigate(from, { replace: true })
    } catch (err) {
      if (err.response?.status === 409) return setChange(true)
      setError(err.response?.status === 401 ? t('login.invalid') : t('login.unavailable'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg bg-noise flex items-center justify-center px-4 pt-20 pb-10">
      {/* bg glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[100px]" />
      </div>

      <div className="fixed top-4 right-4 z-10 flex items-center gap-2">
        <ThemeToggle />
        <LangSwitcher />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm"
      >
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <Logo orientation="vertical" className="h-24" />
        </div>

        <div className="card p-8 glow-border">
          <h1 className="page-title mb-1">{t('login.title')}</h1>
          <p className="text-muted text-sm mb-8">{t('login.subtitle')}</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Input
              label={t('login.identity')}
              type="text" autoComplete="username"
              placeholder="admin"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoFocus
            />
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-password" className="label">{t('login.password')}</label>
              <div className="relative">
                <input
                  autoComplete="current-password" id="login-password" type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input-field pr-12"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  aria-label={t('login.password')} aria-pressed={showPass} className="icon-control absolute right-1 top-1/2 -translate-y-1/2">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {change && <>
              <Input label={t('login.fresh')} type="password" autoComplete="new-password" required value={next} onChange={e=>setNext(e.target.value)} />
              <Input label={t('login.repeat')} type="password" autoComplete="new-password" required value={repeat} onChange={e=>setRepeat(e.target.value)} />
            </>}
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-danger text-sm bg-danger/10 border border-danger/20 rounded-lg px-4 py-2.5">
                {error}
              </motion.p>
            )}

            <Button type="submit" loading={loading} size="lg" className="w-full mt-1">
              {t('login.submit')}
            </Button>
          </form>
        </div>

        <p className="text-center text-muted/40 text-xs mt-6">
          {t('login.footer')}
        </p>
      </motion.div>
    </div>
  )
}
