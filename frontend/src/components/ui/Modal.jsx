import { useT } from '@/i18n'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, size = 'md' }) {
  const t = useT()
  useEffect(() => {
    if (!open) return
    const escape = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open, onClose])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const sizes = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.2 }}
            role="dialog" aria-label={title} aria-modal="true" className={`relative w-full ${sizes[size]} card shadow-card max-h-[90dvh] flex flex-col overflow-hidden`}
          >
            <div className="flex items-center justify-between px-5 py-3 gap-3 border-b border-border">
              <h2 className="font-display text-lg font-semibold text-text">{title}</h2>
              <button type="button" aria-label={t("common.close")} onClick={onClose} className="icon-control">
                <X className="w-4 h-4" />
              </button>
            </div>
            {/* Tall forms (e.g. a long subject list) scroll instead of
                overflowing the viewport. */}
            <div className="p-4 sm:p-6 min-h-0 overflow-y-auto">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
