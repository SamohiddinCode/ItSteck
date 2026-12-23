import { pathLang, prefix } from '@/seo'
import { useEffect, createContext, useContext, useCallback, useMemo, useState } from 'react'
import ru from './locales/ru'
import en from './locales/en'
import uz from './locales/uz'
import { setDateLocale } from '@/utils/formatters'

export const LANGUAGES = [
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
]

import { business } from './business'
import { defaults } from '@/config'
import api from '@/services/api'

export const dictionaries = { ru: {...ru,business:business.ru}, en: {...en,business:business.en}, uz: {...uz,business:business.uz} }
export const useContacts = () => useI18n().contacts

// Walk only known strings. A saved path can never create a key, URL or element.
function localize(obj, path, values) {
  if (typeof obj === 'string') return values[path] ?? obj
  if (Array.isArray(obj)) return obj.map((item,i) => localize(item,path+'.'+i,values))
  if (obj && typeof obj === 'object') return Object.fromEntries(
    Object.entries(obj).map(([k,v])=>[k,localize(v,path+'.'+k,values)]))
  return obj
}
const DEFAULT_LANG = 'ru'

const I18nContext = createContext(null)

const lookup = (dict, key) =>
  key.split('.').reduce((acc, part) => (acc == null ? acc : acc[part]), dict)

export function I18nProvider({ children, initialLang }) {
  const [site, setSite] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(()=>{
    const controller = new AbortController()
    api.get('/site',{signal:controller.signal,timeout:95000}).then(({data})=>{
      if (!data?.version || !data.values) throw Error()
      setSite(data)
    }).catch(()=>{if(!controller.signal.aborted) setFailed(true)})
    return ()=>controller.abort()
  },[])
  const contacts = useMemo(()=>Object.fromEntries(Object.entries(defaults).map(([k,v])=>[k,site?.values[k] ?? v])),[site])
  const [lang, setLangState] = useState(() => initialLang || pathLang(location.pathname))
  useEffect(() => {
    const sync = () => setLangState(pathLang(location.pathname))
    window.addEventListener('popstate',sync)
    return () => window.removeEventListener('popstate',sync)
  }, [])

  const setLang = useCallback((next) => {
    if (!dictionaries[next]) return
    const rest = location.pathname.slice(prefix(pathLang(location.pathname)).length) || '/'
    const nextUrl = new URL(location.href)
    nextUrl.pathname = prefix(next) + rest
    history.replaceState(history.state, '', nextUrl.href)
    setLangState(next)
    window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}))
  }, [])

  // Dates come from a plain module, so keep its locale in sync during render —
  // an effect would leave the first frame after a switch formatted in the old one.
  setDateLocale(lang)
  if (typeof document !== 'undefined') document.documentElement.lang = lang

  const copy = useMemo(()=>site ? localize(dictionaries[lang],lang,site.values) : dictionaries[lang],[site,lang])
  const t = useCallback((key, vars) => {
    // Fall back to Russian, then the key itself: a missing string stays visible but harmless.
    const raw = lookup(copy, key) ?? lookup(dictionaries[DEFAULT_LANG], key) ?? key
    if (typeof raw !== 'string' || !vars) return raw
    return raw.replace(/\{(\w+)\}/g, (match, name) => (vars[name] ?? match))
  }, [copy])

  const value = useMemo(() => ({ lang, setLang, t, site, setSite, failed, contacts }), [lang, setLang, t, site, failed, contacts])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** Shorthand for the common case: `const t = useT()`. */
export const useT = () => useI18n().t
