import {enquiry} from './movanta-mail.mjs'
import {price} from './pricing.mjs'
const inbox='quotes@indevtech.co.za'
export default {async fetch(req,env,ctx){
 const url=new URL(req.url)
 if(url.pathname==='/api/movanta')return enquiry(req,env)
 if(url.pathname!='/api/quote')return env.ASSETS.fetch(req)
 const ready=!!(env.BREVO_API_KEY&&env.QUOTE_SENDER&&env.QUOTE_LIMIT)
 const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}})
 if(req.method==='GET')return reply({ready})
 if(!ready)return reply({},503)
 if(req.method!=='POST'||req.headers.get('Origin')!==url.origin||req.headers.get('Content-Type')!=='application/json')return reply({},403)
 if(!(Number(req.headers.get('content-length')??Infinity)<=10000))return reply({},413)
 try{
 const body=await req.json(),{client,email,notes}=body
 if(typeof client!=='string'||!client.trim()||client.length>80||typeof notes!=='string'||notes.length>600||typeof email!=='string'||email.length>150||!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))return reply({},400)
 const q=price(body)
 if(body.display!==q.text)return reply({},409)
 for(const key of ['ip:'+req.headers.get('CF-Connecting-IP'),'email:'+email.toLowerCase()]){
 if(!(await env.QUOTE_LIMIT.limit({key})).success)return reply({},429)
 }
 const id=crypto.randomUUID().slice(0,8).toUpperCase()
 const msg={sender:{name:'IndevTech',email:env.QUOTE_SENDER},replyTo:{email:inbox},to:[{email}],subject:'IndevTech | Project estimate '+id,textContent:'Thank you for requesting a quotation.\n\n'+q.text+'\n\nReply to discuss your requirements and confirm the final scope.\nIndev Technologies • indevtech.co.za'}
 const send=async payload=>fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':env.BREVO_API_KEY,'Content-Type':'application/json'},body:JSON.stringify(payload)})
 const owner=await send({...msg,to:[{email:inbox}],replyTo:{email},subject:'New project enquiry '+id,textContent:[client,email,notes,q.text].join('\n')})
 if(!owner.ok)return reply({},502)
 let accepted=false
 try{accepted=(await send(msg)).ok}finally{
  const {channel,campaign}=body.attribution||{}
  const src=typeof channel==='string'&&/^(instagram|facebook|linkedin|tiktok|partner|search)$/.test(channel)?channel:'unknown'
  const code=typeof campaign==='string'&&/^(two-taps|built-around-you|powered-by-indev|(?:sme|artist|professional)-\d{4}-\d\d-\d\d-\d{1,3})$/.test(campaign)?campaign:'unassigned'
  if(env.IMOS_RECEIPTS&&ctx)ctx.waitUntil((async()=>{
   await env.IMOS_RECEIPTS.prepare('INSERT OR IGNORE INTO receipts(ref,plan,channel,campaign,status) VALUES(?,?,?,?,?)').bind(id,body.plan,src,code,accepted?'accepted':'check delivery').run()
   await env.IMOS_RECEIPTS.prepare("DELETE FROM receipts WHERE created < datetime('now','-90 days')").run()
  })().catch(()=>console.error('Receipt write failed')))
 }
 if(!accepted)return reply({},502)
 return reply({ok:true})
 }catch{return reply({},400)}
}}
