(()=>{
if(location.hostname!=='indevtech.co.za')return
const key='indev-measure-v1',id='G-WJ4V51S7MD',clean=location.origin+location.pathname
let state='',active=false
try{state=localStorage.getItem(key)||''}catch{}
const root=document.createElement('div')
root.style='position:fixed;bottom:10px;left:10px;z-index:10000;max-width:min(370px,93vw);font:14px/1.45 system-ui;color:#102146'
root.innerHTML='<section style="padding:14px;background:#fff;border:1px solid #c8d4ec;border-radius:14px;box-shadow:0 5px 30px #071a4830"><b>Optional analytics</b><div style="margin:8px 0">May Asterion Holdings use Google Analytics cookies to measure visits and quote requests? Google may process device and visit data outside South Africa. Your choice is saved on this browser. Change it at any time. <a style="color:#1542a0" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></div><button>Allow analytics</button> <button>Decline</button></section><button>Cookie settings</button>'
document.body.append(root)
const [yes,no,settings]=root.querySelectorAll('button')
for(const b of [yes,no,settings])b.style='background:#fff;color:#1745a6;border:1px solid #9bb3df;border-radius:10px;font:600 13px system-ui;padding:9px;cursor:pointer;width:auto'
function show(open){root.firstChild.hidden=!open;settings.hidden=open;root.firstChild.style.display=open?'block':'none';settings.style.display=open?'none':'inline-block';if(document.getElementById('contact')){document.getElementById('contact').append(settings);settings.style.marginLeft='12px';root.hidden=!open}}
settings.onclick=()=>show(true)
function enable(){
 if(active)return
 active=true
 const p=new URLSearchParams(location.search)
 let tags={channel:'direct',campaign:'unassigned'}
 try{const saved=JSON.parse(sessionStorage.getItem('imos-campaign'));if(saved)tags=saved}catch{}
 const ch=p.get('utm_source'),camp=p.get('utm_campaign')
 if(/^(instagram|facebook|linkedin|tiktok|partner|search)$/.test(ch))tags.channel=ch
 if(/^(two-taps|built-around-you|powered-by-indev|(?:sme|artist|professional)-\d{4}-\d\d-\d\d-\d{1,3})$/.test(camp))tags.campaign=camp
 window.imosCampaign=tags
 try{sessionStorage.setItem('imos-campaign',JSON.stringify(tags))}catch{}
 window.dataLayer=window.dataLayer||[]
 function tag(){window.dataLayer.push(arguments)}
 window.gtag=tag
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 tag('js',new Date())
 const opts={page_location:clean,page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:location.hostname,cookie_expires:7776000}
 if(tags.channel!=='direct')Object.assign(opts,{campaign_source:tags.channel,campaign_medium:'organic_social',campaign_name:tags.campaign})
 tag('config',id,opts)
 window.imosEvent=name=>{if(active)tag('event',name,{page_location:clean,page_referrer:''})}
 document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.origin===location.origin&&a.pathname==='/build')window.imosEvent('quote_click')})
 const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s)
}
yes.onclick=()=>{try{localStorage.setItem(key,'yes')}catch{}show(false);enable()}
no.onclick=()=>{
 window['ga-disable-'+id]=true
 try{localStorage.setItem(key,'no');sessionStorage.removeItem('imos-campaign')}catch{}
 for(let c of document.cookie.split(';')){let k=c.trim().split('=')[0];if(k==='_ga'||k==='_ga_WJ4V51S7MD')for(let d of ['', ';Domain=indevtech.co.za'])document.cookie=k+'=;Max-Age=0;Path=/'+d}
 show(false);if(active){active=false;window.imosCampaign=undefined;location.reload()}
}
show(!['yes','no'].includes(state))
if(state==='yes')enable()
})()
