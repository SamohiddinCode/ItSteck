/** Site-wide contact details. Overridable at build time — see .env.example. */
export const CONTACT_PHONE = import.meta.env.VITE_CONTACT_PHONE || '+998920236090'
// Existing deployments can still supply the previous handles as build arguments.
const telegram = import.meta.env.VITE_TELEGRAM_URL?.trim()
const instagram = import.meta.env.VITE_INSTAGRAM_URL?.trim()
const TELEGRAM_URL = !telegram || /^https?:\/\/t\.me\/itstek\/?$/i.test(telegram)
  ? 'https://t.me/it_stek' : telegram
const INSTAGRAM_URL = !instagram || /^https?:\/\/(www\.)?instagram\.com\/itstek\/?$/i.test(instagram)
  ? 'https://www.instagram.com/it_stek' : instagram

export const defaults = { phone: CONTACT_PHONE, businessPhone: '+998901234567', telegram: TELEGRAM_URL, businessTelegram: 'https://t.me/itstek_business', instagram: INSTAGRAM_URL }
