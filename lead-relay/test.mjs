import assert from 'node:assert/strict'
import {server} from './server.mjs'
import {once} from 'node:events'
const calls=[]
const app=server(async text=>{calls.push(text); if(text.includes('Fail'))throw Error()})
app.listen(0,'127.0.0.1')
await once(app,'listening')
try {
 const apply={name:'Test',phone:'+998901234567',source:'apply',consent:true,course:'Python'}
 const post=async(data,origin='https://itstek-web.onrender.com')=>(await fetch('http://127.0.0.1:'+app.address().port+'/leads',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify(data)})).status
 assert.equal(await post(apply,'https://example.org'),403)
 assert.equal(await post({...apply,source:'test'}),422)
 assert.equal(await post({...apply,consent:false}),422)
 assert.equal(await post(apply),200)
 assert.equal(await post(apply),200)
 assert.equal(await post({...apply,source:'business',company:'Example'}),200)
 assert.equal(await post({...apply,name:'Fail'}),502)
 assert.equal(calls.length,3)
 assert.match(calls[1],/B2B/)
 assert.equal(await post(apply),429)
 console.log('OK')
}finally{app.close()}
