const origins=['https://movanta.co.za','https://www.movanta.co.za']
const inbox='hello@indevtech.co.za'
const topics=['Supply chain advisory','Mining & commodity logistics','Logistics & operations solutions','Corporate transactions & partnerships','Supply chain finance','Become a partner','Other enquiry','Wholesale and SME distribution','Movanta Platform pilot interest','Transporter partnership']
export async function enquiry(req,env){
 const origin=req.headers.get('Origin')
 if(!origins.includes(origin))return new Response(null,{status:403})
 const headers={'Access-Control-Allow-Origin':origin,'Vary':'Origin','Cache-Control':'no-store','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type'}
 const reply=(data,status=200)=>Response.json(data,{status,headers})
 const mailKey=env.MOVANTA_BREVO_API_KEY || env.BREVO_API_KEY
 const ready=Boolean(mailKey&&env.MOVANTA_SENDER&&env.QUOTE_LIMIT)
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers})
 if(req.method==='GET')return reply({ready})
 if(!ready)return reply({},503)
 if(req.method!=='POST'||req.headers.get('Content-Type')!=='application/json'||!(Number(req.headers.get('content-length')??Infinity)<=8000))return reply({},400)
 try{
 const {name,company,email,topic,message}=await req.json()
 if(!topics.includes(topic)||typeof name!=='string'||!name.trim()||name.length>100||typeof company!=='string'||company.length>150||typeof message!=='string'||!message.trim()||message.length>800||typeof email!=='string'||email.length>150||!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))return reply({},400)
 for(const key of ['ip:'+req.headers.get('CF-Connecting-IP'),'email:'+email.toLowerCase()]){
 if(!(await env.QUOTE_LIMIT.limit({key:'movanta:'+key})).success)return reply({},429)
 }
 const id='MV-'+crypto.randomUUID().slice(0,8).toUpperCase()
 const send=(to,replyTo,subject,textContent)=>fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':mailKey,'Content-Type':'application/json'},body:JSON.stringify({sender:{name:'Movanta',email:env.MOVANTA_SENDER},to:[{email:to}],replyTo:{email:replyTo},subject,textContent})})
 const admin=await send(inbox,email,'Movanta | '+topic+' | '+id,[name,company,email,topic,message].join('\n'))
 if(!admin.ok)return reply({},502)
 if(['Transporter partnership','Wholesale and SME distribution','Movanta Platform pilot interest'].includes(topic)){
  try{
   const kind=topic==='Transporter partnership'?'Carrier':'Delivery'
   const summary=[name,company,message].join('\n')
   await env.MOVANTA_INTAKE_KV.put('lead:'+id+':'+crypto.randomUUID(),JSON.stringify({ref:id,kind,email,summary}),{expirationTtl:604800})
  }catch{console.warn('Movanta manual import needed',id)}
 }
 let confirmed=false
 try{confirmed=(await send(email,inbox,'Movanta enquiry | '+id,'Thank you for contacting Movanta. Your reference is '+id+'.\n\n'+topic+'\n\nOur team will review your request and contact you about next steps. This is not a confirmed booking or an invitation to the pilot.\n\nReply with your reference for assistance.\nMovanta • movanta.co.za')).ok}catch{}
 return reply({ok:true,id,confirmed})
 }catch{return reply({},400)}
}
