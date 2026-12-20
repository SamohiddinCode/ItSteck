import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useI18n } from '@/i18n'
import { toggleTheme } from '@/theme'

const labels = {
  ru: ['Включить светлую тему', 'Включить тёмную тему'],
  en: ['Switch to light mode', 'Switch to dark mode'],
  uz: ['Yorug‘ rejimga o‘tish', 'Qorong‘i rejimga o‘tish'],
}

export default function ThemeToggle() {
  const { lang } = useI18n()
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const light = theme === 'light'
  const Icon = light ? Moon : Sun

  return (
    <button type="button" aria-label={(labels[lang] ?? labels.ru)[light ? 1 : 0]}
      onClick={() => setTheme(toggleTheme())}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-text hover:text-primary hover:bg-surface-2 transition-colors">
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
    </button>
  )
}
