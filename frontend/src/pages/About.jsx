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

function SectionHeading({ label, title, description }) {
  return (
    <motion.div {...fadeUp()} className="text-center max-w-3xl mx-auto mb-10">
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="text-muted leading-relaxed mt-4">{description}</p>}
    </motion.div>
  )
}

function InfoCard({ icon: Icon, title, text, index }) {
  return (
    <motion.article {...fadeUp(index * .06)} className="card p-6 md:p-7">
      <span className="icon-tile h-10 w-10 mb-5">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
      <p className="text-muted leading-relaxed">{text}</p>
    </motion.article>
  )
}

export default function About() {
  const c = useT()('academy')
  const [before, after] = c.title.split(c.titleAccent)

  return (
    <div className="overflow-x-hidden">
      <section className="relative max-w-7xl mx-auto px-6 pt-20 md:pt-24 pb-16">
        <div aria-hidden="true" className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#7814B9]/[0.15] rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp()} className="hero-badge mb-8">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            {c.tag}
          </motion.div>
          <motion.h1 {...fadeUp(.1)} className="hero-title">
            {before}<span className="text-gradient">{c.titleAccent}</span>{after}
          </motion.h1>
          <motion.p {...fadeUp(.2)} className="text-muted text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {c.intro}
          </motion.p>
        </div>
        <div className="relative grid md:grid-cols-2 gap-5 mt-14">
          <InfoCard icon={Target} title={c.mission} text={c.missionText} index={0} />
          <InfoCard icon={Eye} title={c.vision} text={c.visionText} index={1} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeading label={c.why} title={c.heading} />
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <motion.div {...fadeUp()} className="text-muted leading-relaxed space-y-5">
            <p>{c.reason}</p>
            <p>{c.goal}</p>
          </motion.div>
          <motion.div {...fadeUp(.1)} className="card glow-border p-6 md:p-8">
            <h3 className="section-label">{c.belief}</h3>
            <blockquote className="font-display font-bold text-xl md:text-2xl leading-snug">{c.quote}</blockquote>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeading label={c.valuesTag} title={c.valuesHeading} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {c.values.map(([title, text], i) => (
            <InfoCard key={title} icon={valueIcons[i]} title={title} text={text} index={i} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeading label={c.path} title={c.roadmap} description={c.roadmapText} />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {c.timeline.map(([year, title, text], i) => (
            <motion.li key={year} {...fadeUp(i * .06)} className={`card p-5 sm:last:col-span-2 lg:last:col-span-1 ${i === 0 ? 'glow-border' : ''}`}>
              <div className="flex flex-wrap gap-2 items-center justify-between lg:min-h-16 lg:content-center">
                <span className="metric-value font-display font-bold text-2xl">{year}</span>
                {i === 0 && <span className="badge bg-primary/10 text-purple-300">{c.phase}</span>}
              </div>
              <h3 className="font-display font-bold my-3">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{text}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-5">
          {c.community.map(([title, text], i) => (
            <InfoCard key={title} icon={communityIcons[i]} title={title} text={text} index={i} />
          ))}
        </div>
        <motion.div {...fadeUp()} className="relative card p-6 md:p-16 mt-16 text-center overflow-hidden glow-border">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <div className="relative max-w-3xl mx-auto">
            <span className="icon-tile w-11 h-11 mx-auto mb-5"><Award className="w-5 h-5" aria-hidden="true" /></span>
            <h2 className="section-title mb-4">{c.start}</h2>
            <p className="text-muted leading-relaxed mb-10">{c.prompt}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/test" className="btn bg-primary hover:bg-primary-hover text-white min-h-12 py-3 px-8 shadow-glow">
                {c.find}<ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/business" className="btn bg-surface-2 hover:bg-border text-text border border-border min-h-12 py-3 px-8">
                {c.corporate}
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
