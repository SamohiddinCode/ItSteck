import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { truncate } from '@/utils/formatters'
import { useT } from '@/i18n'

export default function CourseCard({ course }) {
  const t = useT()

  return (
    <Link to={`/course/?id=${encodeURIComponent(course.id)}`} className="group card p-6 h-full flex flex-col gap-4 hover:border-primary/30 hover:shadow-glow-sm transition-all duration-300">
      {/* Image */}
      <div className="w-full h-44 rounded-xl overflow-hidden bg-surface-2 border border-border flex items-center justify-center">
        {course.image_url ? (
          <img src={course.image_url} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <BookOpen className="w-10 h-10 text-muted/30" />
        )}
      </div>
      {/* Content */}
      <div className="flex-1 flex flex-col gap-2">
        <h3 className="card-title group-hover:text-primary transition-colors line-clamp-2">
          {course.title}
        </h3>
        {course.price_uzs != null && <p className="font-semibold text-primary mb-3">{course.price_uzs.toLocaleString('ru-RU')} UZS</p>}
        <p className="card-copy flex-1">{truncate(course.description, 100)}</p>
      </div>
      <div className="action-link">
        {t('courses.learnMore')} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  )
}
