import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { courseService } from '@/services/courseService'
import Spinner from '@/components/ui/Spinner'
import { updateHead } from '@/seo'
import { useI18n } from '@/i18n'

export default function CourseDetail() {
  const { t, lang } = useI18n()
  const [params] = useSearchParams()
  const id = params.get('id')
  const valid = /^[a-zA-Z0-9_-]+$/.test(id || '')
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setCourse(null)
    setError(false)
    if (!valid) { setError(true); setLoading(false); return }
    let active = true
    setLoading(true)
    courseService.get(id)
      .then(data => { if (active) setCourse(data) })
      .catch(() => { if (active) setError(true) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id, valid])
  useEffect(() => {
    if (error) updateHead('/not-found', lang)
    else if (course) updateHead('/course', lang, course)
  }, [course, error, lang])

  if (loading) return <div className="flex justify-center py-32"><Spinner size="lg" /></div>
  if (error || !course) return (
    <div className="text-center py-32">
      <p className="text-muted mb-4">{t('courseDetail.notFound')}</p>
      <Link to="/courses" className="action-link">{t('courseDetail.backLink')}</Link>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/courses" className="action-link mb-8">
          <ArrowLeft className="w-4 h-4" /> {t('courseDetail.back')}
        </Link>

        {course.image_url ? (
          <img src={course.image_url} alt={course.title}
            className="w-full h-72 object-cover rounded-2xl border border-border mb-8" />
        ) : (
          <div className="w-full h-72 rounded-2xl border border-border bg-surface-2 flex items-center justify-center mb-8">
            <BookOpen className="w-16 h-16 text-muted/20" />
          </div>
        )}

        <h1 className="section-title mb-4">{course.title}</h1>
        {course.price_uzs != null && <p className="font-semibold text-primary mb-3">{course.price_uzs.toLocaleString('ru-RU')} UZS</p>}
        <p className="section-intro !ml-0 mb-10">{course.description}</p>

        <Link to={`/apply?course=${course.id}`}
          className="btn btn-primary btn-lg">
          {t('courseDetail.apply')} →
        </Link>
      </motion.div>
    </div>
  )
}
