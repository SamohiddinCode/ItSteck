import http from 'node:http'
import {createHash} from 'node:crypto'

const origin = 'https://itstek-web.onrender.com'
const {BOT_TOKEN, CHAT_ID} = process.env
const attempts = new Map(), sent = new Map()
const clean = (val, limit) => typeof val === 'string' && val.length <= limit
  ? val.replace(/[\s\u0000-\u001f\u202a-\u202e\u2066-\u2069]+/gu,' ').trim() : ''

export function message(d) {
  if (!d || d.consent !== true || !['apply','business'].includes(d.source)) return
  const phone = clean(d.phone,13), name = clean(d.name,255)
  if (!name || !/^\+998(?:20|33|50|55|6[1-9]|7\d|88|9\d)\d{7}$/.test(phone)) return
  const b2b = d.source === 'business'
  const fields = b2b ? [['Компания',d.company],['Команда',d.team],['Направление',d.direction],
    ['Telegram / Email',d.contact],['Пожелания',d.notes]] : [['Курс',d.course],['Telegram',d.telegram]]
  if (b2b && !clean(d.company,255)) return
  const lines = [b2b ? 'IT STEK · Заявка B2B' : 'IT STEK · Заявка на обучение', 'Имя: '+name,'Телефон: '+phone]
  for (const [key,value] of fields) {
    if (!value) continue
    const v = clean(value,500)
    if (!v) return
    lines.push(key+': '+v)
  }
  return lines.join('\n')
}

async function telegram(method, data={}) {
  const r = await fetch('https://api.telegram.org/bot'+BOT_TOKEN+'/'+method, {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data),
    signal:AbortSignal.timeout(10000),redirect:'error'
  })
  const body=await r.json()
  if (!r.ok || !body.ok) throw new Error(String(r.status))
  return body.result
}

export function server(send) {
  return http.createServer(async (req,res)=>{
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Content-Type','application/json')
    const end = code => { res.statusCode=code; res.end(JSON.stringify({ok:code<300})) }
    if (req.url==='/health' && req.method==='GET') return end(200)
    if (req.url!=='/leads') return end(404)
    if (req.headers.origin!==origin) return end(403)
    res.setHeader('Access-Control-Allow-Origin',origin)
    res.setHeader('Access-Control-Allow-Headers','Content-Type')
    res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS')
    if(req.method==='OPTIONS') return end(204)
    if(req.method!=='POST'||req.headers['content-type']?.split(';')[0]!=='application/json') return end(415)
    const now=Date.now()
    for (const cache of [sent,attempts]) for(const [k,v] of cache) if(v.until<=now) cache.delete(k)
    const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',').pop().trim()
    const bucket=attempts.get(ip)||{n:0,until:now+60000}
    attempts.set(ip,bucket)
    if(++bucket.n>6||sent.size>=150) return end(429)
    let raw='',text
    try{
      req.setEncoding('utf8')
      for await (const chunk of req){raw+=chunk;if(raw.length>8192)return end(413)}
      text=message(JSON.parse(raw))
    }catch{return end(400)}
    if(!text)return end(422)
    const key=createHash('sha256').update(text).digest('hex')
    try{
      if(!sent.has(key)) sent.set(key,{until:now+120000,promise:send(text)})
      await sent.get(key).promise
      return end(200)
    }catch{sent.delete(key);return end(502)}
  })
}

if (process.env.NODE_ENV!=='test') {
  let verified=false
  async function verify(){
    const me=await telegram('getMe')
    if(me.username?.toLowerCase()!=='itstek_bot') throw new Error('wrong bot')
    verified=true
  }
  server(async text=>{
    if(!verified) await verify()
    await telegram('sendMessage',{chat_id:CHAT_ID,text,link_preview_options:{is_disabled:true}})
  }).listen(Number(process.env.PORT||3000),'0.0.0.0')
  verify().then(async()=>{
    console.log('Bot verified')
    const m=await telegram('getChatMember',{chat_id:CHAT_ID,user_id:Number(BOT_TOKEN.split(':')[0])})
    console.log('Group membership:',m.status)
  }).catch(()=>console.log(verified?'Group access pending':'Bot verification failed'))
}
