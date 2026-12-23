import {price,festive,plans} from './pricing.mjs'
import worker from './quote-worker.mjs'
import assert from 'node:assert/strict'
const d={plan:0,add:[24],pages:0,copy:0,settings:Array(9).fill(0),host:3,maintenance:2,client:'Demo',notes:'Test',email:'demo@example.com'}
assert.equal(price(d,true).upfront,'R1,249')
assert.equal(price(d,false).upfront,'R1,850')
assert.equal(price(d).monthly,'R898')
assert.equal(festive(Date.parse('2026-12-31T22:00Z')),false)
for(let i=0;i<plans.length;i++)assert.deepEqual(price({...d,plan:i,add:plans[i][3]}),price({...d,plan:i,add:[]}))
const sent=[]
global.fetch=async (url,opts)=>{sent.push(JSON.parse(opts.body));return Response.json({messageId:'mock'})}
const env={BREVO_API_KEY:'mock',QUOTE_SENDER:'sender@example.com',QUOTE_LIMIT:{limit:async()=>({success:true})}}
async function test(display,e=env){
const body=JSON.stringify({...d,display})
return (await worker.fetch(new Request('https://indevtech.co.za/api/quote',{method:'POST',headers:{origin:'https://indevtech.co.za','Content-Type':'application/json','Content-Length':String(Buffer.byteLength(body))},body}),e)).status
}
assert.equal(await test('R1'),409)
assert.equal(await test('',{}),503)
assert.equal(await test(price(d).text),200)
assert.equal(sent.length,2)
assert.equal(sent[1].to[0].email,d.email)
assert.equal(await test(price(d).text,{...env,QUOTE_LIMIT:{limit:async()=>({success:false})}}),429)
console.log('Passed')
