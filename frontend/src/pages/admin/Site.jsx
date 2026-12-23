import { useState } from 'react'
import { Check, RotateCcw, Search } from 'lucide-react'
import { dictionaries, useI18n } from '@/i18n'
import { defaults } from '@/config'
import api from '@/services/api'
import Button from '@/components/ui/Button'

const sections = ['contacts','landing','business','academy','nav','footer','courses','courseDetail','apply','verify','contact']
const labels = {
  ru:['Контакты','Главная','Для бизнеса','О нас','Меню','Подвал','Курсы','Страница курса','Заявка','Сертификат','Связь','Найти текст','Опубликовано','Обновите страницу. Данные изменились.','Загрузка…','Сбросить','Телефон академии','Телефон B2B'],
  en:['Contacts','Home','Business','About','Menu','Footer','Courses','Course details','Application','Certificate','Contact labels','Find text','Published','Data changed. Reload the page.','Loading…','Reset','Academy phone','B2B phone'],
  uz:['Kontaktlar','Bosh sahifa','Biznes','Biz haqimizda','Menyu','Quyi qism','Kurslar','Kurs sahifasi','Ariza','Sertifikat','Aloqa','Matn qidirish','Saqlandi','Ma’lumotlar yangilandi. Sahifani qayta yuklang.','Yuklanmoqda…','Tiklash','Akademiya telefoni','B2B telefoni']
}
function fields(obj, path) {
  if (typeof obj === 'string') return [[path,obj]]
  return Object.entries(obj || {}).flatMap(([key,value])=>fields(value,path+'.'+key))
}

export default function Site() {
  const { lang, t, site, setSite, failed } = useI18n()
  const [locale,setLocale] = useState(lang)
  const [part,setPart] = useState('contacts')
  const [search,setSearch] = useState('')
  const [draft,setDraft] = useState({})
  const [busy,setBusy] = useState(false)
  const [status,setStatus] = useState('')
  const ui = labels[lang]
  if (!site) return <p role="status">{failed ? t('common.somethingWrong') : ui[14]}</p>
  const names = {phone:ui[16], businessPhone:ui[17], telegram:'Telegram', businessTelegram:'Telegram B2B', instagram:'Instagram'}
  const contacts = part === 'contacts'
  const rows = contacts ? Object.entries(defaults) : fields(dictionaries[locale][part],locale+'.'+part)
  const update = (k,v) => {setStatus(''); setDraft({...draft,[k]:v})}
  async function save() {
    setBusy(true)
    setStatus('')
    const values = {...site.values}
    for (const [key,value] of Object.entries(draft)) {
      if (value === null) delete values[key]
      else if (!value.trim()) {setStatus(t('common.updateFailed')+' · '+key);setBusy(false);return}
      else values[key]=value
    }
    try {
      const {data} = await api.patch('/site',{version:site.version,values})
      setSite(data)
      setDraft({})
      setStatus(ui[12])
    } catch (e) {
      const detail=e.response?.data?.detail
      setStatus(e.response?.status===409 ? ui[13] : t('common.updateFailed')+(typeof detail==='string'?' · '+detail:''))
    } finally {setBusy(false)}
  }
  return <div className="max-w-4xl mx-auto">
    <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
      <h1 className="page-title">{t('siteLabel')}</h1>
      <Button onClick={save} disabled={!Object.keys(draft).length} loading={busy}><Check size={17}/>{t('common.saveChanges')}</Button>
    </div>
    <fieldset disabled={busy}>
      <div className="grid sm:grid-cols-2 gap-3 mb-5">
        <select className="input-field" aria-label={t('siteLabel')} value={part} onChange={e=>{setPart(e.target.value);setSearch('')}}>
          {sections.map((key,i)=><option key={key} value={key}>{ui[i]}</option>)}
        </select>
        {!contacts && <select className="input-field" aria-label={t('lang.label')} value={locale} onChange={e=>{setLocale(e.target.value);setSearch('')}}>
          <option value="ru">Русский</option><option value="uz">O‘zbekcha</option><option value="en">English</option>
        </select>}
        {!contacts && <label className="relative sm:col-span-2"><Search className="absolute left-4 top-4 text-muted" size={16}/><input className="input-field pl-11" placeholder={ui[11]} value={search} onChange={e=>setSearch(e.target.value)}/></label>}
      </div>
      <p role="status" className="text-sm mb-4">{status}</p>
      <div className="card divide-y divide-border px-5">
        {rows.map(([k,base])=>{
          const value = k in draft ? draft[k] ?? base : site.values[k] ?? base
          if (search && !(k+' '+base+' '+value).toLowerCase().includes(search.toLowerCase())) return null
          const label = names[k] || k.split('.').slice(2).join(' · ')
          const props = {value,id:k,'aria-label':label,onChange:e=>update(k,e.target.value)}
          return <div key={k} className="py-4">
            <div className="flex items-center justify-between mb-2 gap-3">
              <label className="label break-all" htmlFor={k}>{label}</label>
              <button className="icon-control shrink-0" type="button" title={ui[15]} aria-label={ui[15]+' '+label} onClick={()=>update(k,null)}><RotateCcw size={15}/></button>
            </div>
            {contacts ? <input className="input-field" {...props}/> : <textarea className="input-field resize-y" style={{height:'auto'}} rows={Math.min(7,Math.ceil(base.length/72)+1)} {...props}/>}
          </div>
        })}
      </div>
    </fieldset>
  </div>
}
