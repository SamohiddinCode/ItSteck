import { Link, Outlet } from 'react-router-dom'
import { Phone } from 'lucide-react'
import Navbar from './Navbar'
import PromoTicker from '@/components/ui/PromoTicker'
import SocialLinks from '@/components/ui/SocialLinks'
import { useContacts } from '@/i18n'
import { formatPhone } from '@/utils/phone'
import { useT } from '@/i18n'

export default function PublicLayout() {
  const contacts = useContacts()
  const CONTACT_PHONE = contacts.phone
  const t = useT()

  return (
    <div className="min-h-screen bg-bg bg-noise">
      {/* Sticky rather than fixed: the ticker is only there when the director
          has a live promo, and sticky keeps the page flow correct either way. */}
      <div className="sticky top-0 z-40">
        <PromoTicker />
        <Navbar />
      </div>
      <main className="page-surface">
        <Outlet />
      </main>
      <footer className="border-t border-border bg-surface/40 mt-12 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-muted text-sm">{t('footer.rights')}</p>
            <p className="text-muted text-sm mt-1">{t('footer.company')}</p>
            <a href={`tel:${CONTACT_PHONE}`}
              className="action-link mt-2 hover:text-primary transition-colors">
              <Phone className="w-3.5 h-3.5 text-primary" />
              {formatPhone(CONTACT_PHONE)}
            </a>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-5">
            <SocialLinks />
            <Link to="/privacy" className="inline-flex items-center min-h-10 text-muted text-sm hover:text-primary transition-colors">{t('footer.privacy')}</Link>
            <Link to="/terms" className="inline-flex items-center min-h-10 text-muted text-sm hover:text-primary transition-colors">{t('footer.terms')}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
