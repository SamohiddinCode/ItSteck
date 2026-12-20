import { useT } from '@/i18n'
import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, size = 'md' }) {
  const t = useT()
  const dialog = useRef(null)
  useEffect(() => {
    if (!open) return
    const escape = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open, onClose])

  useEffect(() => {
    if (!open) return
    const trigger = document.activeElement
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = previous
      trigger?.focus({ preventScroll: true })
    }
  }, [open])

  function keepFocus(event) {
    if (event.key !== 'Tab') return
    const items = [...dialog.current.querySelectorAll(
      'a[href], button, input, textarea, select, [tabindex]'
    )].filter(el => el.tabIndex >= 0 && !el.disabled && el.getClientRects().length)
    const first = items[0], last = items[items.length - 1]
    if (!first || (event.shiftKey
      ? document.activeElement === first || document.activeElement === dialog.current
      : document.activeElement === last)) {
      event.preventDefault()
      ;(event.shiftKey ? last : first)?.focus()
    }
  }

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
            ref={dialog} tabIndex={-1} onKeyDown={keepFocus}
            role="dialog" aria-label={title} aria-modal="true" className={`relative w-full ${sizes[size]} card shadow-card max-h-[90dvh] flex flex-col overflow-hidden`}
          >
            <div className="flex items-center justify-between px-5 py-3 gap-3 border-b border-border">
              <h2 className="card-title">{title}</h2>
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
