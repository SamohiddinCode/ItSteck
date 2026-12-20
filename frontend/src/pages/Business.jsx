import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight, BarChart3, Bot, BriefcaseBusiness, Building2, Check,
  ChevronDown, Clock3, Code2, FileCheck2, Headphones, Laptop2,
  MessageSquareText, ShieldCheck, Sparkles, Users, Zap,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Input, { Select } from '@/components/ui/Input'
import PhoneInput from '@/components/ui/PhoneInput'
import { leadService } from '@/services/leadService'
import { isValidSubscriber, toE164 } from '@/utils/phone'
import { useI18n } from '@/i18n'

import en from '@/i18n/locales/business.en'
import uz from '@/i18n/locales/business.uz'
import { CONTACT_PHONE } from '@/config'
import { formatPhone } from '@/utils/phone'

const teamPresets = [5, 8, 12, 20, 35, 50]
// Provisional estimate based on the first team-size band (5–10).
const estimatedGroupCapacity = 10

const audienceIcons = [Code2, Building2, Headphones]
const benefitIcons = [Users, BarChart3, Clock3, Sparkles, Zap, FileCheck2]
const copy = {
  ru: {
    audienceTag: 'Кому мы помогаем', unit: 'чел.', hour: 'часов',
    durations: ['1–2 месяца', '2–4 месяца', '2–4 недели', 'Индивидуально'],
    consent: 'Я согласен на обработку персональных данных согласно политике конфиденциальности.',
    failed: 'Что-то пошло не так. Попробуйте ещё раз.',
    long: 'Сократите данные заявки до 255 символов.',
    direct: 'Ответим и уточним задачи команды', confidential: 'Конфиденциальность и NDA',
    alternate: 'Telegram / Email', notes: 'Дополнительные пожелания к программе',
    badge: 'Корпоративное обучение IT-команд',
    title: 'Развивайте команду. Усиливайте бизнес.',
    sub: 'Практическое обучение под задачи вашей компании: от цифровой грамотности до разработки, кибербезопасности и AI-автоматизации.',
    discuss: 'Обсудить обучение', programs: 'Смотреть программы',
    facts: [['100%', 'живые занятия с менторами'], ['HR-дашборд', 'контроль посещаемости и прогресса'], ['Кастомный стек', 'программа под задачи компании'], ['от 5 чел.', 'скидки от объёма']],
    audienceTitle: 'Решения для трёх ключевых типов команд',
    audienceSub: 'Каждое направление сфокусировано на конкретной бизнес-задаче.',
    audiences: [
      { tag: 'IT-команды и стартапы', title: 'Доучить и переквалифицировать Junior-сотрудников', text: 'Повышаем продуктивность новичков, синхронизируем стек технологий и сокращаем срок онбординга.', bullets: ['Frontend: React, TypeScript, Next.js', 'Backend: Node.js, Python', 'Code review, Git flow и CI/CD', 'QA и кибербезопасность'] },
      { tag: 'Компании вне IT', title: 'Цифровая грамотность, AI-инструменты и кибергигиена', text: 'Обучаем маркетинг, продажи, логистику, финансы и HR практической работе с современными инструментами.', bullets: ['ChatGPT, Claude, Copilot', 'Автоматизация отчётов и презентаций', 'Работа с данными', 'Безопасная работа с информацией'] },
      { tag: 'Кол-центры и операционные отделы', title: 'Автоматизация через «вайб-кодинг» и no-code', text: 'Учим автоматизировать рутинные процессы без глубокого погружения в computer science.', bullets: ['Cursor, Claude Code и ChatGPT', 'Утилиты за часы', 'Telegram-боты и интеграции', 'Быстрее обработка запросов'] },
    ],
    formatTag: 'Что мы предлагаем', formatTitle: 'Корпоративный формат под ключ', formatSub: 'Всё необходимое для прозрачного, эффективного и измеримого обучения вашей команды.',
    benefits: [
      ['Корпоративные группы', 'Закрытый поток только для вашей команды с разбором реальных кейсов под NDA.'],
      ['Отчётность для руководства', 'Посещаемость, успеваемость, домашние задания и срезы прогресса для HR.'],
      ['Гибкий график', 'Утром, днём, вечером или в выходные — без остановки рабочих процессов.'],
      ['Скидки от объёма', 'Специальные условия для групп от 5, 15 и 30 сотрудников.'],
      ['Кастомные программы', 'Адаптируем программу под стек, инструменты и реальные задачи компании.'],
      ['Официальный договор', 'Полный пакет закрывающих документов и счетов-фактур.'],
    ],
    programTag: 'Популярные направления B2B', programTitle: 'Готовые программы и кастомные треки', custom: 'Запросить программу под свой стек',
    programList: [
      ['AI-инструменты и вайб-кодинг для бизнеса', '1–2 месяца · 32 часа', ['Промпт-инжиниринг', 'Cursor и AI-кодинг', 'Автоматизация таблиц и CRM', 'Telegram-боты']],
      ['Upskilling Junior → Middle разработчиков', '2–4 месяца · 64 часа', ['TypeScript и React Architecture', 'Node.js / Python REST API', 'Clean Code & Patterns', 'Code Review и CI/CD']],
      ['Кибергигиена и цифровая безопасность', '2–4 недели · 16 часов', ['Защита от фишинга', 'Парольная политика и 2FA', 'Безопасная работа с данными', 'Инцидент-менеджмент']],
      ['Кастомный стек под запрос компании', 'Индивидуально', ['Анализ вашего стека', 'Авторская программа', 'Проект на кодовой базе компании', 'Финальная аттестация']],
    ],
    calcTag: 'Калькулятор обучения', calcTitle: 'Оцените параметры для вашей команды', calcSub: 'Выберите размер группы и направление — получите предварительную оценку условий.',
    employees: 'Количество сотрудников', direction: 'Направление обучения', schedule: 'График занятий',
    directions: ['AI-инструменты и вайб-кодинг', 'Junior → Middle Upskilling', 'Кибергигиена и безопасность', 'Кастомная программа'],
    schedules: ['Рабочие дни', 'Вечерний / Выходные', 'Экспресс-интенсив'],
    estimate: 'Ориентировочные параметры потока', discount: 'Скидка от объёма', hours: 'Объём занятий', duration: 'Срок обучения', report: 'Отчётность для руководства включена', requestCalc: 'Запросить детальный расчёт',
    stepsTag: 'Как мы работаем', stepsTitle: 'От заявки до измеримого результата',
    steps: [['01', 'Аудит и брифинг', 'Определяем стек, задачи и бизнес-KPI.'], ['02', 'Кастомизация программы', 'Методисты адаптируют трек под вашу команду.'], ['03', 'Входное тестирование', 'Оцениваем уровень и делим сотрудников на группы.'], ['04', 'Живые занятия и отчёты', 'Менторы ведут практику, HR получает аналитику.'], ['05', 'Защита проектов', 'Итоговый срез компетенций и сертификаты.']],
    formTag: 'Прямая связь', formTitle: 'Обсудить корпоративное обучение', formSub: 'Оставьте заявку — B2B-эксперт свяжется с вами и подготовит персональное предложение.', company: 'Название компании', companyPh: 'ООО «Ваша компания»', contact: 'Ваше имя и должность', contactPh: 'Имя, HR Director', team: 'Размер команды', phone: 'Рабочий телефон', wish: 'Направление', send: 'Запросить коммерческое предложение', sending: 'Отправляем…', success: 'Заявка отправлена. Мы свяжемся с вами в ближайшее время.', required: 'Заполните название компании, имя и корректный телефон.',
    faqTag: 'FAQ', faqTitle: 'Частые вопросы о корпоративном обучении', faqs: [
      ['Работаете ли вы по официальному договору и безналичному расчёту?', 'Да, работаем с юридическими лицами по официальному договору и предоставляем полный пакет закрывающих документов.'],
      ['Можно ли адаптировать программу под специфику нашего бизнеса?', 'Да. Перед стартом проводим аудит задач, стека и уровня команды, после чего адаптируем программу и практические проекты.'],
      ['Как руководство узнает о прогрессе?', 'Предоставляем регулярные отчёты по посещаемости, успеваемости, домашним заданиям и динамике навыков.'],
      ['На каком языке проходят занятия?', 'Занятия доступны на русском и узбекском языках.'],
      ['Что делать, если сотрудник пропустил занятие?', 'Предоставим материалы и запись, а при необходимости организуем отработку с куратором.'],
    ],
    cta: 'Готовы повысить продуктивность и IT-навыки вашей команды?', ctaSub: 'Обсудим задачи бизнеса и составим программу за один рабочий день.',
  },
  en, uz,
}

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.5, delay } })

function SectionHead({ tag, title, sub }) {
  return <motion.div {...fadeUp()} className="text-center max-w-3xl mx-auto mb-12">
    {tag && <p className="section-label">{tag}</p>}
    <h2 className="section-title mb-4">{title}</h2>
    {sub && <p className="text-muted text-lg leading-relaxed">{sub}</p>}
  </motion.div>
}

export default function Business() {
  const { lang } = useI18n()
  const c = copy[lang] ?? copy.ru
  const contactPhone = c.contactPhone ?? CONTACT_PHONE
  const [people, setPeople] = useState(8)
  const [direction, setDirection] = useState(0)
  const [schedule, setSchedule] = useState(0)
  const [faq, setFaq] = useState(0)
  const [form, setForm] = useState({ company: '', contact: '', phone: '', team: '5–10', wish: 0, alternate: '', notes: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [consent, setConsent] = useState(false)
  const discount = people >= 30 ? '25%' : people >= 15 ? '20%' : people >= 8 ? '15%' : '10%'
  const hours = [32, 64, 16, null][direction]
  const wishes = c.wishes ?? c.directions
  const groupCount = Math.ceil(people / estimatedGroupCapacity)
  const groupText = groupCount === 1 ? c.oneGroup : c.manyGroups?.replace('{count}', groupCount)
  const sizeText = groupText
    ? `${people} ${c.employeesUnit} (${groupText})`
    : `${people} ${c.unit}`
  const rows = [
    [c.group ?? c.employees, sizeText],
    [c.hours, hours ? `${hours} ${c.hour}` : c.durations[direction]],
    [c.duration, c.durations[direction]],
    [c.discount, c.discountBadge ? `−${discount}` : discount],
    [c.schedule, c.schedules[schedule]],
  ]
  const audiences = c.audiences.map((item, i) => ({ ...item, icon: audienceIcons[i] }))
  const benefits = c.benefits.map((pair, i) => [benefitIcons[i], ...pair])
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const request = (wish, team = form.team) => {
    setForm({ ...form, wish, team })
    scrollTo('b2b-form')
  }
  const submit = async () => {
    if (!form.company.trim() || !form.contact.trim() || !isValidSubscriber(form.phone)) return setStatus('error')
    const name = [
      `${form.contact.trim()} — B2B: ${form.company.trim()}`, form.team,
      wishes[form.wish], form.alternate.trim(), form.notes.trim(),
    ].filter(Boolean).join(' · ')
    if (name.length > 255) return setStatus('long')
    setLoading(true); setStatus('')
    try {
      await leadService.create({ name, phone: toE164(form.phone) })
      setStatus('success')
    } catch { setStatus('failed') } finally { setLoading(false) }
  }

  return <div className="overflow-hidden">
    <section className="relative px-6 py-24 md:py-32">
      <div className="absolute inset-0 pointer-events-none">
      <div className="absolute w-[700px] h-[430px] bg-primary/10 blur-[130px] rounded-full left-1/2 top-1/3 -translate-x-1/2" /></div>
      <div className="relative max-w-5xl mx-auto text-center">
        {c.intro && <p className="text-muted text-sm mb-4">{c.intro}</p>}
        <motion.div {...fadeUp()} className="hero-badge mb-7"><BriefcaseBusiness className="w-4 h-4" />{c.badge}</motion.div>
        <motion.h1 {...fadeUp(.1)} className="hero-title">{c.title}</motion.h1>
        <motion.p {...fadeUp(.2)} className="text-muted text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-9">{c.sub}</motion.p>
        <motion.div {...fadeUp(.3)} className="flex flex-col sm:flex-row gap-3 justify-center">
      <button onClick={() => scrollTo('b2b-form')} className="btn bg-primary hover:bg-primary-hover text-white min-h-12 py-3 whitespace-normal px-7 shadow-glow">{c.discuss}<ArrowRight className="w-4 h-4" /></button>
      <button onClick={() => scrollTo(c.assurances ? 'b2b-calculator' : 'b2b-programs')} className="btn bg-surface-2 hover:bg-border border border-border min-h-12 py-3 whitespace-normal px-7">{c.programs}</button></motion.div>
        {c.assurances && <p className="text-muted text-sm mt-6">{c.assurances.join(' · ')}</p>}
        <div className="grid gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4 mt-14">{c.facts.map(([v,l],i)=>
      <motion.div key={v} {...fadeUp(.35+i*.06)} className="hero-stat">
      <div className="metric-value self-center text-base sm:text-xl font-bold leading-tight break-words">{v}</div>
      <div className="text-muted text-xs sm:text-sm">{l}</div></motion.div>)}</div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-24">
      <SectionHead tag={c.audienceTag} title={c.audienceTitle} sub={c.audienceSub}/>
      <div className="grid lg:grid-cols-3 gap-6">{audiences.map(({icon:Icon,tag,title,text,bullets,target},i)=>
      <motion.article key={title} {...fadeUp(i*.08)} className="card p-7 flex flex-col hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-3 text-xs text-primary font-semibold mb-5"><span className="icon-tile w-10 h-10"><Icon className="w-5 h-5"/></span>{tag}</div>
      <h3 className="font-display text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted text-sm leading-relaxed mb-6">{text}</p>
      <ul className="space-y-3 mt-auto">{bullets.map(x=><li key={x} className="flex gap-2 text-sm text-muted"><Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>{x}</li>)}</ul>{target && <p className="text-muted text-sm mb-5">{target}</p>}<button onClick={() => request([1,2,0][i])} className="btn bg-surface-2 hover:bg-border min-h-10 py-2 whitespace-normal mt-7 text-sm">{c.custom}<ArrowRight className="w-4 h-4"/></button></motion.article>)}</div></section>

    <section className="border-y border-border/40 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6 py-24">
      <SectionHead tag={c.formatTag} title={c.formatTitle} sub={c.formatSub}/>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{benefits.map(([Icon,title,text],i)=>
      <motion.div key={title} {...fadeUp(i*.05)} className="card p-6"><span className="icon-tile h-10 w-10 mb-4"><Icon className="h-5 w-5" /></span>
      <h3 className="font-display font-semibold mb-2">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{text}</p></motion.div>)}</div></div></section>

    <section id="b2b-programs" className="max-w-7xl mx-auto px-6 py-24 scroll-mt-24">
      <SectionHead tag={c.programTag} title={c.programTitle}/>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">{c.programList.map(([title,meta,items,team],i)=>
      <motion.article key={title} {...fadeUp(i*.07)} className="card p-6 flex flex-col">
      <div className="icon-tile w-10 h-10 mb-5">{i===0?<Bot/>:i===1?<Laptop2/>:i===2?<ShieldCheck/>:<Sparkles/>}</div>{team && <p className="text-sm text-muted mb-3">{team}</p>}<h3 className="font-display font-bold text-lg min-h-14">{title}</h3>
      <p className="text-primary text-xs font-semibold mt-3 mb-5">{meta}</p>
      <ul className="space-y-2.5 flex-1">{items.map(x=><li key={x} className="flex gap-2 text-muted text-sm"><Check className="w-4 h-4 text-primary shrink-0"/>{x}</li>)}</ul>
      <button onClick={() => request(i)} className="btn bg-primary hover:bg-primary-hover text-white min-h-10 py-2 whitespace-normal mt-6 text-sm">{c.proposal ?? c.discuss}</button></motion.article>)}</div></section>

    <section id="b2b-calculator" className="scroll-mt-24 border-y border-border/40 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 py-24">
      <SectionHead tag={c.calcTag} title={c.calcTitle} sub={c.calcSub}/>
      <div className="grid lg:grid-cols-2 gap-6">
      <motion.div {...fadeUp()} className="card p-7 space-y-7">
      <div>
        <label htmlFor="team-size" className="label">
          {c.employees}: <span className="text-text">{people} {c.unit}</span>
        </label>
        <input id="team-size" type="range" min="5" max="60" value={people}
          aria-valuetext={`${people} ${c.unit}`}
          onChange={e => setPeople(Number(e.target.value))} className="w-full accent-primary" />
        <div className="flex flex-wrap justify-between gap-1 text-xs text-muted mt-2">
          {[5, 15, 30, '60+'].map(n => (
            <span key={n}>{n}{c.teamUnit && ` ${c.unit}`}{n === 5 && c.minimum && ` (${c.minimum})`}</span>
          ))}
        </div>
        {c.teamUnit && (
          <div role="group" aria-label={c.employees} className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
            {teamPresets.map(n => (
              <button type="button" key={n} aria-pressed={people === n}
                onClick={() => setPeople(n)}
                className={`btn min-h-10 px-2 text-sm ${people === n ? 'bg-primary text-white' : 'bg-surface-2 hover:bg-border'}`}>
                {n} {c.unit}
              </button>
            ))}
          </div>
        )}
      </div>
      <Select label={c.direction} value={direction} onChange={e=>setDirection(+e.target.value)}>{c.directions.map((x,i)=><option key={x} value={i}>{x}</option>)}</Select>{c.hints && <p className="text-sm text-muted">{c.hints[direction]}</p>}<Select label={c.schedule} value={schedule} onChange={e=>setSchedule(+e.target.value)}>{c.schedules.map((x,i)=><option key={x} value={i}>{x}</option>)}</Select></motion.div>
      <motion.div {...fadeUp(.1)} className="card p-7 glow-border">
      <p className="text-xs uppercase tracking-widest text-muted mb-5">{c.estimate}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h3 className="font-display text-xl font-bold">{c.directions[direction]}</h3>
        {c.discountBadge && (
          <span className="badge text-emerald-300 bg-emerald-400/10 border border-emerald-400/20">
            {c.discountBadge.replace('{discount}', discount)}
          </span>
        )}
      </div>
      <div className="space-y-4" aria-live="polite">{rows.map(([l,v])=>
      <div key={l} className="flex justify-between gap-4 border-b border-border/50 pb-3 text-sm"><span className="text-muted">{l}</span><strong className="text-right">{v}</strong></div>)}</div>
      {c.capacityHint && <p className="text-muted text-xs mt-3">{c.capacityHint.replace('{max}', estimatedGroupCapacity)}</p>}
      <p className="flex gap-2 text-sm text-emerald-400 mt-5"><Check className="w-4 h-4"/>{c.report}</p>
    {c.nda && <p className="text-sm mt-3">{c.nda}</p>}
    <button onClick={() => request(direction, people <= 10 ? '5–10' : people <= 25 ? '11–25' : people <= 50 ? '26–50' : '50+')} className="btn bg-primary hover:bg-primary-hover text-white min-h-11 py-3 whitespace-normal w-full mt-7">{c.requestCalc}</button>{c.response && <p className="mt-4 text-sm text-muted">{c.response}</p>}</motion.div></div></div></section>

    <section className="max-w-7xl mx-auto px-6 py-24">
      <SectionHead tag={c.stepsTag} title={c.stepsTitle}/>
      <div className="grid md:grid-cols-5 gap-4">{c.steps.map(([n,title,text],i)=>
      <motion.div key={n} {...fadeUp(i*.06)} className="card p-5"><span className="font-display text-2xl font-bold metric-value">{n}</span>
      <h3 className="font-display font-semibold mt-4 mb-2">{title}</h3>
      <p className="text-muted text-sm leading-relaxed">{text}</p></motion.div>)}</div></section>

    <section id="b2b-form" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-24">
      <div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 items-start">
      <motion.div {...fadeUp()}>
      <p className="section-label">{c.formTag}</p>
      <h2 className="section-title mb-5">{c.formTitle}</h2>
      <p className="text-muted text-lg leading-relaxed">{c.formSub}</p>
      <div className="mt-8 space-y-3 text-sm text-muted">
      <p className="flex gap-3"><MessageSquareText className="w-5 h-5 text-primary"/>{c.direct}</p>
    <a className="block text-primary" href={`tel:${contactPhone}`}>{formatPhone(contactPhone)}</a>
    {c.telegram && (
      <a className="block text-primary hover:underline" href="https://t.me/itstek_business" target="_blank" rel="noopener noreferrer">
        {c.telegram}
      </a>
    )}
    {c.linkedin && (
      <a className="block text-primary hover:underline" href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
        {c.linkedin}
      </a>
    )}
    <p className="flex gap-3"><ShieldCheck className="w-5 h-5 shrink-0 text-primary"/>{c.confidential}</p></div></motion.div>
      <motion.div {...fadeUp(.1)} className="card p-7 md:p-8 grid sm:grid-cols-2 gap-5">
      <Input label={c.company} placeholder={c.companyPh} value={form.company} onChange={e=>setForm({...form,company:e.target.value})}/>
      <Input label={c.contact} placeholder={c.contactPh} value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})}/>
      <Select label={c.team} value={form.team} onChange={e=>setForm({...form,team:e.target.value})}>{['5–10','11–25','26–50','50+'].map(x=><option key={x} value={x}>{x}{c.teamUnit && ` ${c.teamUnit}`}</option>)}</Select>
      <PhoneInput label={c.phone} value={form.phone} onChange={phone=>setForm({...form,phone})}/>
      <div className="sm:col-span-2">
      <Select label={c.wish} value={form.wish} onChange={e=>setForm({...form,wish:+e.target.value})}>{wishes.map((x,i)=><option key={x} value={i}>{x}</option>)}</Select></div>
      <Input label={c.alternate} value={form.alternate} onChange={e=>setForm({...form,alternate:e.target.value})}/>
    <Input label={c.notes} value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
    <label className="sm:col-span-2 flex items-start gap-3 text-xs text-muted leading-relaxed cursor-pointer"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-0.5 accent-primary"/><span>{c.consent}</span></label>{status && <p className={`sm:col-span-2 text-sm ${status==='success'?'text-emerald-400':'text-danger'}`}>{status==='success'?c.success:status==='error'?c.required:status==='long'?c.long:c.failed}</p>}<Button onClick={submit} disabled={!consent} loading={loading} size="lg" className="sm:col-span-2 w-full whitespace-normal h-auto min-h-12 py-3">{loading && c.sending ? c.sending : c.send}<ArrowRight className="w-4 h-4"/></Button></motion.div></div></section>

    <section className="max-w-4xl mx-auto px-6 py-24">
      <SectionHead tag={c.faqTag} title={c.faqTitle}/>
      <div className="space-y-3">{c.faqs.map(([q,a],i)=>
      <div key={q} className="card overflow-hidden">
      <button onClick={()=>setFaq(faq===i?-1:i)} className="w-full flex justify-between gap-4 text-left p-5 font-medium">{q}<ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform ${faq===i?'rotate-180':''}`}/></button>{faq===i&&<motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} className="px-5 pb-5 text-muted text-sm leading-relaxed">{a}</motion.p>}</div>)}</div></section>

    <section className="max-w-6xl mx-auto px-6 pb-16">
      <motion.div {...fadeUp()} className="card glow-border p-10 md:p-14 text-center bg-gradient-to-br from-primary/10 to-surface">
      <h2 className="font-display text-3xl md:text-4xl font-bold max-w-3xl mx-auto">{c.cta}</h2>
      <p className="text-muted mt-4 mb-7">{c.ctaSub}</p>
      <button onClick={() => scrollTo('b2b-form')} className="btn bg-primary hover:bg-primary-hover text-white min-h-12 py-3 whitespace-normal px-8 shadow-glow">{c.discuss}<ArrowRight className="w-4 h-4"/></button></motion.div></section>
  </div>
}
