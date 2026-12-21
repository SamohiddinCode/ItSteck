const origin = 'https://itstek-web.onrender.com'
export const languages = ['ru', 'uz', 'en']
export const pages = {
  '/': [
    ['Онлайн-курсы IT в Узбекистане на русском и узбекском', 'Освойте IT на живых занятиях с наставниками IT STEK. Практические проекты, работа с реальными заказами и помощь в трудоустройстве.'],
    ['O‘zbekistonda rus va o‘zbek tillarida onlayn IT kurslari', 'IT STEK mentorlaridan jonli darslarda IT kasbini o‘rganing. Amaliy loyihalar, haqiqiy buyurtmalar va ish topishda yordam.'],
    ['Live online IT courses in Uzbekistan', 'Learn with IT STEK mentors in Russian or Uzbek. Build a portfolio through practical projects and get support finding your first job.']
  ],
  '/courses': [
    ['Каталог IT-курсов онлайн', 'Выберите направление обучения в IT STEK. Сравните программы, узнайте подробнее о курсах и оставьте заявку на обучение.'],
    ['Onlayn IT kurslari katalogi', 'IT STEK kurslarini solishtiring, o‘quv dasturlari bilan tanishing va sizga mos yo‘nalishga ariza qoldiring.'],
    ['Online IT course catalog', 'Explore IT STEK training programs, compare courses and apply for the IT track that fits your goals.']
  ],
  '/business': [
    ['Корпоративное IT-обучение сотрудников в Узбекистане', 'Закрытые онлайн-группы для компаний, программы под задачи команды и отчётность для руководителей. Запросите предложение IT STEK.'],
    ['O‘zbekistonda xodimlar uchun korporativ IT ta’limi', 'Jamoangiz uchun yopiq onlayn guruhlar, biznes vazifalariga mos dastur va rahbariyatga hisobot. IT STEK bilan ta’limni muhokama qiling.'],
    ['Corporate IT training in Uzbekistan', 'Train your team in private online groups with practicing mentors. Get a tailored program and progress reports for your business.']
  ],
  '/about': [
    ['Об академии IT STEK в Узбекистане', 'Как устроено обучение в IT STEK, почему мы выбрали живые занятия и как помогаем студентам перейти от практики к первой работе.'],
    ['IT STEK akademiyasi haqida', 'Akademiya tarixi, jonli darslar, amaliyot va talabalarni ilk ishigacha qo‘llab-quvvatlash haqida bilib oling.'],
    ['About IT STEK Academy', 'Discover how IT STEK combines live teaching, hands-on work and mentorship to prepare students for their first IT job.']
  ],
  '/test': [
    ['Тест на выбор IT-профессии', 'Ответьте на вопросы о своих интересах и узнайте, какое направление в IT и какой курс академии вам подходят.'],
    ['IT kasbini tanlash testi', 'Qiziqishlaringiz haqida savollarga javob bering va sizga mos IT yo‘nalishi hamda kursni bilib oling.'],
    ['IT career quiz and course finder', 'Answer questions about your interests to discover an IT career path and a course that suits you.']
  ],
  '/verify': [
    ['Проверка сертификата по номеру', 'Введите номер сертификата IT STEK, чтобы проверить его подлинность и открыть оригинал в формате PDF.'],
    ['Sertifikatni raqam orqali tekshirish', 'IT STEK sertifikati raqamini kiriting, haqiqiyligini tekshiring va asl PDF faylini oching.'],
    ['Verify an IT STEK certificate', 'Enter the certificate number to confirm its authenticity and open the original PDF issued by IT STEK Academy.']
  ],
  '/apply': [
    ['Записаться на IT-курс', 'Оставьте заявку на обучение в IT STEK. Укажите контакты и интересующий курс для связи с командой академии.'],
    ['IT kursiga ariza qoldirish', 'IT STEK kursiga yozilish uchun aloqa ma’lumotlaringiz va sizni qiziqtirgan yo‘nalishni ko‘rsating.'],
    ['Apply for an IT course', 'Send your contact details and preferred course to the IT STEK team to discuss enrollment.']
  ]
}
export const prefix = lang => lang === 'ru' ? '' : '/' + lang
export const pathLang = path => path.match(/^\/(en|uz)(?:\/|$)/)?.[1] || 'ru'
export const clean = path => path.replace(/\/+$/, '') || '/'
export const urlFor = (path, lang) => origin + prefix(lang) + (path === '/' ? '/' : path + '/')
export function metadata(path, lang, course) {
  const page = pages[path]?.[languages.indexOf(lang)]
  const privatePage = !page && !course
  const title = (course?.title || page?.[0] || (path.startsWith('/admin') ? 'Admin' : 'Academy')) + ' | IT STEK'
  const description = course ? (course.description || course.title).slice(0, 160) : page?.[1] || ''
  const url = course ? urlFor('/course', lang) + '?id=' + encodeURIComponent(course.id) : urlFor(path, lang)
  const tags = [
    ['meta', {name:'robots', content:privatePage && path !== '/course' ? 'noindex,follow' : 'index,follow'}],
    ['meta', {name:'description', content:description}],
    ['meta', {property:'og:title', content:title}],
    ['meta', {property:'og:description', content:description}],
    ['meta', {property:'og:type', content:'website'}],
    ['meta', {property:'og:site_name', content:'IT STEK'}]
  ]
  if (!privatePage) tags.push(['link',{rel:'canonical', href:url}], ['meta',{property:'og:url',content:url}])
  if (page) for (const code of [...languages,'x-default']) {
    tags.push(['link',{rel:'alternate',hreflang:code,href:urlFor(path,code === 'x-default' ? 'ru' : code)}])
  }
  const schema = path === '/' ? {'@context':'https://schema.org','@type':'EducationalOrganization',name:'IT STEK',url:origin+'/',sameAs:['https://t.me/it_stek','https://www.instagram.com/it_stek']} : null
  return {title, tags, schema}
}
export function updateHead(path, lang, course) {
  const {title,tags,schema} = metadata(path,lang,course)
  document.title = title
  document.head.querySelectorAll('[data-seo]').forEach(n=>n.remove())
  for (const [tag,attrs] of tags) {
    const node = document.createElement(tag)
    node.dataset.seo = ''
    for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value)
    document.head.append(node)
  }
  if (schema) {
    const node = document.createElement('script')
    node.type = 'application/ld+json'
    node.dataset.seo = ''
    node.textContent = JSON.stringify(schema)
    document.head.append(node)
  }
}
