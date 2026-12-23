export const plans=[
 ['Landing page',1500,'One page, six sections, WhatsApp, maps and one revision.',[],999],
 ['Business website',3500,'Five pages, gallery, analytics and two revisions.',[0],2499],
 ['Dynamic website',7500,'Ten pages, editable content, staff training and three revisions.',[0,4,6,7]],
 ['Online store',10000,'30 products, shipping rules, orders and sales reports.',[0,6,7,10,12,13,15]],
 ['Booking platform',12500,'Manage availability, appointments and confirmations.',[0,3,4,7]],
 ['Customer portal',15000,'Private accounts, customer records and staff administration.',[6,7,8]],
 ['Custom application',25000,'A dedicated workflow, user permissions, database and documentation.',[6,7]],
 ['Marketplace',45000,'Manage sellers, commissions, orders and stock.',[6,7,8,10,12,13,15,17,18]],
 ['Enterprise system',75000,'Multi-branch operations, audit trails and integration planning.',[6,7,8,11,21]],
 ['Free consultation',0,'Tell us what you need. We’ll recommend a solution.',[]]
]
export const extras=[
 ['Enquiry form',350],['Newsletter connection',500],['Live chat setup',750],['Appointment booking',2000],['Email notifications',1000],['AI chatbot',2500],
 ['User accounts',2000],['Admin dashboard',4000],['Customer dashboard',3500],['Document uploads',1500],['Inventory management',4500],['Advanced reporting',3500],
 ['Payment gateway',1500],['Shopping cart',2500],['Courier integration',2000],['Product variations',750],['Subscription billing',3000],['Vendor management',8000],['Commission rules',5000],['Loyalty programme',3500],
 ['New logo design',650,499],['UX research and prototype',2500],['Advanced animation',1500],['Additional language',1500],['15-second reel',350,350],['Quotation generator',2500],['Invoice generation',2000],['Employee management',5000],['GPS tracking',6000]]
export const hosts=[['Recommend hosting',null],['Static hosting',99],['Shared hosting',149],['Managed cloud',399],['Virtual private server',750],['Dedicated server',null],['On premises',null],['Hybrid',null],['My existing host',null]]
export const care=[['No maintenance',0],['Essential · 15 min of edits',199],['Business · 1 hour of edits',499],['Premium · 3 hours of edits',1499]]
export const specs={'Database':['Recommend','No database','SQLite','MySQL / MariaDB','PostgreSQL','SQL Server','MongoDB','Existing database'],'vCPU':['Recommend',1,2,4,8,'16+'],'RAM':['Recommend','2 GB','4 GB','8 GB','16 GB','32 GB+'],'Storage':['Recommend','25 GB','100 GB','500 GB','1 TB+'],'OS':['Recommend','Linux','Windows Server'],'Region':['Recommend','South Africa','International'],'Backups':['Recommend','Daily','Weekly','Custom'],'Ownership':['Recommend','Client-owned','IndevTech-managed'],'Availability':['Recommend','Standard','High availability']}
export const festive=(now=Date.now())=>now>=Date.parse('2026-12-22T22:00Z')&&now<Date.parse('2026-12-31T22:00Z')
export const rand=n=>'R'+n.toLocaleString('en-US')
export function price({plan,add,host,maintenance,pages,copy,settings},sale=festive()){
 const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n
 if(!valid(plan,plans.length)||!valid(host,hosts.length)||!valid(maintenance,care.length)||!valid(pages,51)||!valid(copy,51)||!Array.isArray(add)||add.length>extras.length||add.some(i=>!valid(i,extras.length))||!Array.isArray(settings)||settings.length!==Object.keys(specs).length||settings.some((x,i)=>!valid(x,Object.values(specs)[i].length)))throw Error('Invalid selection')
 const [name,base,desc,inc,promo]=plans[plan], chosen=new Set([...inc,...add])
 if(plan===9)return {rows:[name,desc],upfront:"Free",monthly:"To scope",note:"No commitment. We’ll discuss options before quoting.",text:"Free introductory consultation requested."}
 if(chosen.has(18))chosen.add(17)
 if([8,17,19].some(i=>chosen.has(i)))chosen.add(6)
 if(chosen.has(16))chosen.add(12)
 const bundle=sale&&plan===0&&chosen.has(24)
 let total=sale&&promo?promo:base
 const rows=[name+' · '+rand(total),desc,'Brand styling, mobile layout and basic SEO included']
 for(const i of [...chosen].sort((a,b)=>a-b)){
  const [label,c,p]=extras[i],amount=inc.includes(i)?0:bundle&&i===24?250:sale&&p?p:c
  rows.push(label+' · '+(amount?rand(amount):'Included'));total+=amount
 }
 for(const [n,c,label] of [[pages,450,'Extra pages'],[copy,350,'Pages of copy']])if(n){total+=n*c;rows.push(label+' × '+n+' · '+rand(n*c))}
 let [hosting,h]=hosts[host], [support,m]=care[maintenance]
 const dynamic=plan>=2||[...chosen].some(i=>i>=6&&i<=19||i>=25||i===3)
 const review=settings.some(Boolean)||dynamic&&host===1||plan>=6&&host===2
 if(review)h=null
 rows.push(hosting+' · '+(h===null?'Quote required':rand(h)+'/mo'),support+' · '+rand(m)+'/mo')
 settings.forEach((v,i)=>{if(v)rows.push(Object.keys(specs)[i]+' · '+Object.values(specs)[i][v])})
 const upfront=plan===9?'To scope':rand(total),monthly=h===null&&!m?'On request':rand((h||0)+m)+(h===null?' + quote':'')
 const note='Indicative pricing subject to scope review. Domain, hardware, licences, usage and third-party fees are separate.'+(sale?' Christmas rates valid through 31 December 2026.':'')
 return {rows,upfront,monthly,note,text:[...rows,'','Once-off from '+upfront,'Monthly from '+monthly,note].join('\n')}
}
