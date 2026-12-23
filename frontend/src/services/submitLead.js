// Public intake only. Never attach an admin session to the notification service.
const endpoint = 'https://itstek-leads.onrender.com/leads'

export const deliveryCopy = {
  ru: {wait:'Отправляем заявку…', fail:'Доставка не подтверждена. Данные остались в форме. Попробуйте ещё раз или свяжитесь с нами в Telegram.', limit:'Слишком много попыток. Повторите через минуту.'},
  en: {wait:'Sending application…', fail:'Delivery was not confirmed. Your entries are still here. Try again or contact us on Telegram.', limit:'Too many attempts. Please try again in a minute.'},
  uz: {wait:'Ariza yuborilmoqda…', fail:'Yetkazilganligi tasdiqlanmadi. Ma’lumotlaringiz shaklda qoldi. Qayta urinib ko‘ring yoki Telegram orqali bog‘laning.', limit:'Urinishlar juda ko‘p. Bir daqiqadan keyin qayta urinib ko‘ring.'},
}

export async function submitLead(data) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 100000)
  try {
    const response = await fetch(endpoint, {
      method:'POST', credentials:'omit', redirect:'error', signal:controller.signal,
      headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),
    })
    if (!response.ok || (await response.json()).ok !== true) {
      const error = new Error('Delivery not confirmed')
      error.status = response.status
      throw error
    }
  } finally { clearTimeout(timeout) }
}
