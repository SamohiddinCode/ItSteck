import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ChevronRight, Zap, Globe, Users, Briefcase, Video, Clock, User, Star, Monitor, Rocket, GraduationCap } from 'lucide-react'
import { courseService } from '@/services/courseService'
import { teacherService } from '@/services/teacherService'
import CourseCard from '@/features/courses/CourseCard'
import TeacherCard from '@/features/teachers/TeacherCard'
import Modal from '@/components/ui/Modal'
import { useT } from '@/i18n'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.25, 0.1, 0.25, 1] },
})

const stepIcons = [Star, Monitor, Rocket, Briefcase, GraduationCap]
const icons = [Video, Zap, Briefcase, Users, Globe, Clock]

function Heading({ copy: [label, title, description] }) {
  return <div className="max-w-3xl mx-auto mb-10 text-center">
    <p className="section-label">{label}</p>
    <h2 className="section-title mb-4">{title}</h2>
    <p className="section-intro">{description}</p>
  </div>
}

function Checklist({ items }) {
  return <ul className="space-y-3">
    {items.map(item => <li key={item} className="flex gap-3 text-sm leading-relaxed">
      <Check className="text-primary w-5 h-5 shrink-0" />{item}
    </li>)}
  </ul>
}

export default function Landing() {
  const t = useT()
  const c = t('landing')
  const [beforeAccent, afterAccent] = c.title.includes(c.titleAccent) ? [c.title.slice(0,c.title.indexOf(c.titleAccent)),c.title.slice(c.title.indexOf(c.titleAccent)+c.titleAccent.length)] : [c.title]
  const [courses, setCourses] = useState([])
  const [teachers, setTeachers] = useState([])
  const [activeTeacher, setActiveTeacher] = useState(null)

  useEffect(() => {
    courseService.list({ active_only: true, size: 3 })
      .then((d) => setCourses(d.items || []))
      .catch(() => {})
    teacherService.list({ size: 4 })
      .then((d) => setTeachers(d.items || []))
      .catch(() => {})
  }, [])

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative flex items-center justify-center px-4 sm:px-6 pt-16 md:pt-24 pb-12 md:pb-16">
        {/* bg glow */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#7814B9]/[0.15] rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-indigo-900/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative w-full max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp(0.1)} className="hero-badge mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse2" />
            {t('landing.badge')}
          </motion.div>

          <motion.h1 {...fadeUp(0.2)} className="hero-title">
            {beforeAccent}<span className="text-gradient">{c.title.includes(c.titleAccent) && c.titleAccent}</span>{afterAccent}
          </motion.h1>

          <motion.p {...fadeUp(0.3)} className="section-intro mb-9">
            {t('landing.subtitle')}
          </motion.p>

          <motion.div {...fadeUp(0.4)} className="hero-actions">
            <Link to="/courses" className="btn btn-primary btn-lg">
              {t('landing.browse')} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/apply" className="btn btn-secondary btn-lg">
              {t('landing.apply')} <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div {...fadeUp(0.5)} className="mt-14 grid gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {c.stats.map(([value, label]) => (
              <div key={label} className="hero-stat">
                <p className="hero-stat-value">{value}</p>
                <p className="text-muted text-xs leading-5 sm:text-sm">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-wrap">
        <Heading copy={c.journey} />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {c.steps.map(([step, title, description], i) => {
            const StepIcon = stepIcons[i]
            return (
              <li key={step} className="card p-5 sm:last:col-span-2 lg:last:col-span-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="icon-tile h-10 w-10">
                    <StepIcon aria-hidden="true" size={20} strokeWidth={1.7} />
                  </span>
                  <p className="text-xs text-primary tracking-widest font-bold">{step}</p>
                </div>
                <h3 className="card-title my-3">{title}</h3>
                <p className="card-copy">{description}</p>
                {i === 0 && <Link className="action-link mt-3" to="/test">{c.test}<ArrowRight size={16}/></Link>}
              </li>
            )
          })}
        </ol>
      </section>

      <section className="section-wrap">
        <Heading copy={c.why} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {c.features.map(([title, description], i) => {
            const Icon = icons[i]
            return <article key={title} className="card p-7">
              <span className="icon-tile h-10 w-10 mb-5"><Icon className="h-5 w-5" /></span>
              <h3 className="card-title mb-2">{title}</h3>
              <p className="card-copy">{description}</p>
            </article>
          })}
        </div>
      </section>

      <section className="section-wrap">
        <Heading copy={c.classes} />
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          <Checklist items={c.points} />
          <div className="lg:col-span-2 overflow-hidden card">
            <table className="hidden sm:table w-full text-sm text-left" aria-label={c.classes[1]}>
              <thead><tr>{c.comparison[0].map(label => <th scope="col" key={label} className="p-4 text-xs last:text-primary">{label}</th>)}</tr></thead>
              <tbody>{c.comparison.slice(1).map(([label, other, academy]) => (
                <tr key={label} className="border-t border-border">
                  <th scope="row" className="p-4">{label}</th>
                  <td className="p-4 text-muted">{other}</td>
                  <td className="p-4 bg-primary/5">{academy}</td>
                </tr>
              ))}</tbody>
            </table>
            <dl className="sm:hidden divide-y divide-border">
              {c.comparison.slice(1).map(([label, other, academy]) => (
                <div key={label} className="p-5">
                  <dt className="card-title mb-3">{label}</dt>
                  <dd className="card-copy">
                    <span className="block text-xs font-semibold mb-1">{c.comparison[0][1]}</span>
                    {other}
                  </dd>
                  <dd className="mt-3 text-sm leading-relaxed">
                    <span className="block text-xs font-semibold text-primary mb-1">{c.comparison[0][2]}</span>
                    {academy}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section-wrap">
        <Heading copy={c.formats} />
        <div className="grid lg:grid-cols-3 gap-6">
          {c.plans.map((plan, i) => (
            <article key={plan.title} className={`card p-7 flex flex-col gap-5 ${i === 1 ? 'glow-border border-primary' : ''}`}>
              <div className="flex flex-wrap justify-between gap-2 text-sm text-primary font-semibold">
                {plan.size}{i === 1 && <span>{c.popular}</span>}
              </div>
              <h3 className="card-title">{plan.title}</h3>
              <p className="card-copy">{plan.description}</p>
              <Checklist items={plan.items} />
              <Link to="/apply" className="btn btn-primary btn-lg mt-auto">{c.apply}</Link>
            </article>
          ))}
        </div>
      </section>

      {/* Teachers */}
      {teachers.length > 0 && (
        <section className="section-wrap border-t border-border/30">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <h2 className="section-title mb-4">{t('landing.teachers.heading')}</h2>
            <p className="section-intro">{t('landing.teachers.sub')}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((teacher, i) => (
              <motion.div key={teacher.id} {...fadeUp(i * 0.08)}>
                <TeacherCard teacher={teacher} onLearnMore={() => setActiveTeacher(teacher)} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Teacher bio — the full text the card truncates */}
      <Modal open={!!activeTeacher} onClose={() => setActiveTeacher(null)} title={activeTeacher?.name || ''}>
        {activeTeacher && (
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-surface-2 border border-border flex items-center justify-center">
              {activeTeacher.photo_url ? (
                <img src={activeTeacher.photo_url} alt={activeTeacher.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-9 h-9 text-muted/30" />
              )}
            </div>
            <p className="text-muted leading-relaxed whitespace-pre-line">{activeTeacher.bio}</p>
          </div>
        )}
      </Modal>

      {/* Featured courses */}
      {courses.length > 0 && (
        <section className="section-wrap border-t border-border/30">
          <motion.div {...fadeUp()} className="flex flex-wrap gap-3 items-end justify-between mb-10">
            <div>
              <h2 className="section-title mb-2">{t('landing.featured.heading')}</h2>
              <p className="text-muted">{t('landing.featured.sub')}</p>
            </div>
            <Link to="/courses" className="action-link">
              {t('landing.featured.viewAll')} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((c, i) => (
              <motion.div key={c.id} {...fadeUp(i * 0.1)}>
                <CourseCard course={c} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-wrap">
        <motion.div {...fadeUp()} className="relative card p-6 md:p-16 text-center overflow-hidden glow-border">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <div className="relative"><Heading copy={c.mission} /></div>
          <Link to="/apply" className="btn btn-primary btn-lg relative">
            {c.apply} <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  )
}
