import worker from './quote-worker.mjs'
import assert from 'node:assert/strict'
const origin='https://movanta.co.za'
const env={MOVANTA_BREVO_API_KEY:'demo',MOVANTA_SENDER:'sender@example.com',QUOTE_LIMIT:{limit:async()=>({success:true})}}
const sent=[]
global.fetch=async(u,o)=>{sent.push(JSON.parse(o.body));return {ok:sent.length!==4}}
async function test(method,from=origin,config=env,topic='Movanta Platform pilot interest'){
 const body=method==='POST'?JSON.stringify({name:'Test',company:'',email:'test@example.com',message:'private details',topic}):undefined
 return worker.fetch(new Request('https://indevtech.co.za/api/movanta',{method,body,headers:{origin:from,'Content-Type':'application/json','Content-Length':String(body?.length||0)}}),config)
}
assert.equal((await test('OPTIONS')).status,204)
assert.equal((await test('POST','https://example.com')).status,403)
assert.equal((await test('POST',origin,env,'invalid')).status,400)
assert.equal((await test('POST',origin,{})).status,503)
assert.equal((await (await test('POST')).json()).confirmed,true)
assert.equal(sent[0].to[0].email,'ntulib203@gmail.com')
assert.equal(sent[1].to[0].email,'test@example.com')
assert(!sent[1].textContent.includes('private details'))
assert.equal((await (await test('POST')).json()).confirmed,false)
console.log('Movanta passed')
const shared={...env,MOVANTA_BREVO_API_KEY:undefined,BREVO_API_KEY:'mock',MOVANTA_SENDER:'enquiries@movanta.co.za'}
assert.equal((await (await test('POST',origin,shared)).json()).confirmed,true)
assert.equal(sent.at(-1).sender.email,shared.MOVANTA_SENDER)
assert.equal(sent.at(-1).replyTo.email,'ntulib203@gmail.com')
