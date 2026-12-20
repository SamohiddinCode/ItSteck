import { useT } from '@/i18n'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Compass, Eye, GraduationCap, Handshake, Heart, Lightbulb, ShieldCheck, Target, Users } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, delay },
})

const valueIcons = [Heart, Compass, Lightbulb, Target]
const communityIcons = [Users, Handshake, ShieldCheck]

export default function About() {
  const c = useT()('academy')
  const values = c.values.map((pair, i) => [valueIcons[i], ...pair])
  const community = c.community.map((pair, i) => [communityIcons[i], ...pair])
  return <div className="overflow-hidden">


    <section className="max-w-6xl mx-auto px-6 py-24">
      <motion.div {...fadeUp()} className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-primary text-xs uppercase tracking-[.2em] font-semibold mb-3">{c.tag}</p>
        <h1 className="section-title mb-5">{c.title}</h1>
        <p className="text-muted text-lg leading-relaxed">{c.intro}</p>
      </motion.div>
      <div className="grid md:grid-cols-2 gap-6">
        <motion.article {...fadeUp()} className="card p-8 glow-border"><div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 grid place-items-center mb-5"><Target className="w-5 h-5 text-primary" /></div><h3 className="font-display text-2xl font-bold mb-3">{c.mission}</h3><p className="text-muted leading-relaxed">{c.missionText}</p></motion.article>
        <motion.article {...fadeUp(.1)} className="card p-8"><div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 grid place-items-center mb-5"><Eye className="w-5 h-5 text-primary" /></div><h3 className="font-display text-2xl font-bold mb-3">{c.vision}</h3><p className="text-muted leading-relaxed">{c.visionText}</p></motion.article>
      </div>
    </section>

    <section className="border-y border-border/40 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-[.9fr_1.1fr] gap-12 items-center">
        <motion.div {...fadeUp()}>
          <p className="text-primary text-xs uppercase tracking-[.2em] font-semibold mb-3">{c.why}</p>
          <h2 className="section-title mb-6">{c.heading}</h2>
          <p className="text-muted text-lg leading-relaxed mb-5">{c.reason}</p>
          <p className="text-muted text-lg leading-relaxed">{c.goal}</p>
        </motion.div>
        <motion.div {...fadeUp(.1)} className="relative card p-8 md:p-10 overflow-hidden">
          <div className="absolute -right-16 -top-16 w-48 h-48 bg-primary/15 rounded-full blur-3xl" />
          <GraduationCap className="w-12 h-12 text-primary mb-7" />
          <h3 className="relative font-bold text-primary mb-4">{c.belief}</h3><blockquote className="font-display text-2xl md:text-3xl font-bold leading-tight relative">{c.quote}</blockquote>
        </motion.div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-24">
      <motion.div {...fadeUp()} className="text-center mb-12"><p className="text-primary text-xs uppercase tracking-[.2em] font-semibold mb-3">{c.valuesTag}</p><h2 className="section-title">{c.valuesHeading}</h2></motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{values.map(([Icon,title,text],i)=><motion.article key={title} {...fadeUp(i*.07)} className="card p-6 hover:border-primary/30 transition-colors"><Icon className="w-5 h-5 text-primary mb-5" /><h3 className="font-display text-lg font-semibold mb-2">{title}</h3><p className="text-muted text-sm leading-relaxed">{text}</p></motion.article>)}</div>
    </section>

    <section className="border-y border-border/40 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <motion.div {...fadeUp()} className="text-center mb-14"><p className="text-primary text-xs uppercase tracking-[.2em] font-semibold mb-3">{c.path}</p><h2 className="section-title mb-4">{c.roadmap}</h2><p className="text-muted text-lg">{c.roadmapText}</p></motion.div>
        <div className="relative max-w-4xl mx-auto before:absolute before:left-[19px] md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-border">
          {c.timeline.map(([year,title,text],i)=><motion.div key={year} {...fadeUp()} className={`relative grid md:grid-cols-2 gap-8 mb-8 ${i%2?'md:text-left':'md:text-right'}`}>
            <div className={`ml-14 md:ml-0 ${i%2?'md:col-start-2 md:pl-8':'md:pr-8'}`}><div className="card p-6"><p className="font-display text-xl font-bold text-primary">{year}{i === 0 && ` · ${c.phase}`}</p><h3 className="font-display text-lg font-semibold mt-2 mb-2">{title}</h3><p className="text-muted text-sm leading-relaxed">{text}</p></div></div>
            <span className="absolute left-[12px] md:left-1/2 top-7 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-bg shadow-glow" />
          </motion.div>)}
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {community.map(([Icon,title,text],i)=><motion.div key={title} {...fadeUp(i*.08)} className="card p-6"><Icon className="w-5 h-5 text-primary mb-4"/><h3 className="font-display font-semibold mb-2">{title}</h3><p className="text-muted text-sm">{text}</p></motion.div>)}
      </div>
      <motion.div {...fadeUp()} className="card glow-border bg-gradient-to-br from-primary/10 to-surface p-10 md:p-14 text-center"><Award className="w-10 h-10 text-primary mx-auto mb-5"/><h2 className="font-display text-3xl md:text-4xl font-bold">{c.start}</h2><p className="text-muted text-lg max-w-xl mx-auto mt-4 mb-8">{c.prompt}</p><div className="flex flex-col sm:flex-row justify-center gap-3"><Link to="/test" className="btn bg-primary hover:bg-primary-hover text-white h-12 px-8 shadow-glow">{c.find}<ArrowRight className="w-4 h-4"/></Link><Link to="/business" className="btn bg-surface-2 hover:bg-border border border-border h-12 px-8">{c.corporate}</Link></div></motion.div>
    </section>
  </div>
}
