const F=`Ethiopian Orthodox Church|Religion|Faith, hymns and fellowship|Divine Liturgy,Sunday School,Choir and Hymns
Sunday School|Religion|Growing together in faith|Children’s Classes,Youth Program,Hymn Department
Catholic Parish|Religion|A home for prayer and service|Holy Mass,Sacraments,Parish Outreach
Protestant Church|Religion|Come as you are|Sunday Worship,Bible Study,Youth Fellowship
Mosque|Religion|Prayer, learning and community|Daily Prayers,Quran Classes,Charity
Synagogue|Religion|Tradition, study and community|Shabbat Services,Torah Study,Holidays
Hindu Temple|Religion|A place of devotion|Daily Puja,Festivals,Cultural Classes
Buddhist Center|Religion|Stillness and compassion|Meditation,Dharma Talks,Retreats
Sikh Gurdwara|Religion|Open doors, shared meals|Kirtan,Langar,Gurmukhi Classes
Bahá’í Community|Religion|Unity in diversity|Devotions,Study Circles,Children’s Classes
Tech Company|Business|Software that works for you|Web Apps,Mobile Apps,Support
Developer Portfolio|Creative|I build things for the web|Projects,Skills,Freelance Work
Restaurant|Services|Fresh food, warm table|Lunch,Dinner,Catering
Café|Services|Your daily cup|Coffee,Pastries,Events
Hotel|Services|Rest well with us|Rooms,Dining,Meeting Hall
Real Estate|Business|Find your next home|Sales,Rentals,Valuation
School|Community|Learning that lasts|Admissions,Academics,Activities
University|Community|Study with purpose|Programs,Research,Campus Life
Clinic|Services|Care close to you|Consultation,Laboratory,Follow-up
Pharmacy|Services|Trusted advice and medicine|Prescriptions,Health Products,Advice
Law Firm|Business|Clear counsel|Contracts,Disputes,Advisory
Finance|Business|Plan with confidence|Accounting,Tax Help,Advisory
Construction|Business|Built to stand|Design,Building,Renovation
Agriculture|Business|Grown with care|Crops,Livestock,Supply
Fashion|Creative|Wear your story|Collections,Tailoring,Accessories
Photography|Creative|Moments worth keeping|Weddings,Portraits,Events
Music|Creative|Hear what we make|Performances,Lessons,Recording
Fitness|Services|Stronger every week|Training,Classes,Coaching
Travel|Services|See more of the world|Tours,Tickets,Guides
Online Shop|Business|Good things, delivered|New Arrivals,Delivery,Returns
Charity|Community|Every hand helps|Programs,Volunteer,Donate
Events and Weddings|Creative|Your day, planned well|Planning,Decor,Coordination
Automotive|Services|Keep moving|Repairs,Parts,Inspection
News and Media|Community|Stories that matter|Local News,Features,Interviews`.split('\n').map(l=>{const[n,g,h,s]=l.split('|');return{n,g,h,s:s.split(',')}});
const L=['Centered','Split','Reverse split','Full color','Editorial','Bento','Minimal','Side accent','Framed','Banded'];
const P=[['Forest','#0b0f0c','#141e17','#ffffff','#5ce08a'],['Paper','#ffffff','#f1f4f8','#172033','#2457d6'],['Royal','#1b1035','#2a1b4d','#fff8e6','#f2c14e'],['Burgundy','#3a0d16','#521522','#fff4ec','#e8b04b'],['Sky','#eef7ff','#ffffff','#0b2a43','#0077b6'],['Sunset','#fff6f0','#ffffff','#3b1f16','#d9480f'],['Night','#07111f','#10213a','#eaf2ff','#38bdf8'],['Rose','#fff0f5','#ffffff','#3d1027','#be185d']];
const ALL=[];for(let q=0;q<80;q++)F.forEach((f,c)=>{const i=ALL.length;ALL.push({c,l:q%10,p:(Math.floor(q/10)+i)%8})});
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));

const DAY=['Sunday','Wednesday','Saturday'],WORK=['Monday','Wednesday','Friday'];
function defaults(a){const f=F[a.c],p=P[a.p],d=f.g=='Religion'?DAY:WORK,t=['8:00 AM','5:30 PM','3:00 PM'];return{name:'My '+f.n,head:f.h,sub:'Welcome. Replace this line with what makes you special.',cta:'Contact us',about:'Tell visitors who you are, when you started and whom you serve.',items:f.s.map(x=>x+' | Add a short description, time or price.').join('\n'),schedule:f.s.map((x,i)=>d[i]+' | '+t[i]+' | '+x).join('\n'),faq:'Where are you located? | Add your address and directions.\nHow can I join or book? | Send us a message from the Contact page.',quote:'',email:'hello@example.com',phone:'+251 900 000 000',address:'Your address',layout:a.l,bg:p[1],card:p[2],text:p[3],accent:p[4],font:'system-ui',order:'about,services,schedule,gallery,faq,contact',motion:true,splash:true,logo:'',hero:'',gallery:[]}}
const T={home:'Home',about:'About',services:'Services',schedule:'Schedule',gallery:'Gallery',faq:'Questions',contact:'Contact'};
const pagesOf=S=>['home',...S.order.split(',').map(x=>x.trim()).filter(x=>x!='home'&&T[x]&&(x!='gallery'||S.gallery.length))];
function site(S,file,nosplash,start){const l=+S.layout,img=(s,c='')=>s?`<img class="${c}" src="${s}" alt="">`:'',rows=k=>S[k].split('\n').filter(x=>x.trim()).map(x=>x.split('|').map(y=>esc(y.trim()))),ids=pagesOf(S),href=p=>file?(p=='home'?'index':p)+'.html':'#'+p,sec=(h,b)=>`<section><h2>${h}</h2>${b}</section>`;
const body={home:`<div class="hero${S.hero?' has':''}"><h1>${esc(S.head)}</h1><p>${esc(S.sub)}</p><a class="btn" data-p="contact" href="${href('contact')}">${esc(S.cta)}</a>${img(S.hero,'ph')}</div>${S.quote?`<section><blockquote>${esc(S.quote)}</blockquote></section>`:''}`,
about:sec('About us',`<p>${esc(S.about)}</p>`),
services:sec('What we offer',`<div class="g">${rows('items').map(([t,d=''])=>`<article><details><summary>${t}</summary><p>${d}</p></details></article>`).join('')}</div>`),
schedule:sec('Weekly schedule',`<table>${rows('schedule').map(r=>`<tr data-day="${r[0]}">${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`),
gallery:sec('Gallery',`<div class="g">${S.gallery.map(s=>img(s)).join('')}</div>`),
faq:sec('Questions',rows('faq').map(([q,a=''])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')),
contact:sec('Contact',`<p><a href="mailto:${esc(S.email)}">${esc(S.email)}</a><br>${esc(S.phone)}<br>${esc(S.address)}</p><input id="who" placeholder="Your name" aria-label="Your name"><textarea id="m" rows="4" placeholder="Your message" aria-label="Your message"></textarea><button class="btn" onclick="location.href='mailto:'+${esc(JSON.stringify(S.email))}+'?subject='+encodeURIComponent(who.value)+'&body='+encodeURIComponent(m.value)">Send by email</button>`)};
const css=`*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth}body{background:${S.bg};color:${S.text};font:17px/1.65 ${S.font}}nav{display:flex;gap:18px;flex-wrap:wrap;align-items:center;padding:16px 6%}nav strong{margin-right:auto;display:flex;gap:10px;align-items:center}nav img{height:40px}a{color:inherit}
.hero{min-height:75vh;display:flex;flex-direction:column;justify-content:center;gap:20px;padding:50px 8%;position:relative;overflow:hidden}h1{font-size:clamp(36px,7vw,76px);line-height:1.08;max-width:16ch}.hero p{max-width:50ch}.btn{background:${S.accent};color:${S.bg};padding:13px 26px;border-radius:8px;text-decoration:none;font-weight:700;align-self:flex-start}.ph{max-width:100%;max-height:440px;object-fit:cover;border-radius:16px}
section{padding:56px 8%}h2{font-size:32px;margin-bottom:18px;color:${S.accent}}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px}article{background:${S.card};padding:24px;border-radius:12px}.g img{width:100%;height:230px;object-fit:cover;border-radius:10px}blockquote{font-size:28px;text-align:center;font-style:italic}footer{padding:28px;text-align:center;background:${S.card}}
.l0 .hero,.l6 .hero{align-items:center;text-align:center}.l0 .btn,.l6 .btn{align-self:center}
.l1 .hero,.l2 .hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;align-content:center}.l1 .hero:after,.l2 .hero:after{content:"";height:360px;border-radius:40% 8px;background:${S.accent}33}.l2 .hero:after{order:-1}.has:after{display:none}
.l3 .hero{background:${S.accent};color:${S.bg}}.l3 .btn{background:${S.bg};color:${S.text}}
.l4 h1{font-family:Georgia,serif;border-block:4px double ${S.accent};max-width:none;padding:24px 0}.l4 section{display:grid;grid-template-columns:1fr 2fr;gap:24px}
.l5 .g article:first-child{grid-column:1/-1;background:${S.accent};color:${S.bg}}.l5 section,.l5 .hero{margin:12px;border-radius:28px;background:${S.card}}.l5 article{background:${S.bg}}
.l6 section{max-width:760px;margin:auto}.l6 article{background:none;border-top:1px solid ${S.accent};border-radius:0}.l6 .g{grid-template-columns:1fr}
.l7 .hero,.l7 section{border-left:14px solid ${S.accent}}
.l8{border:14px solid ${S.accent}}.l8 article{border:2px solid ${S.accent};background:none}
.l9 section:nth-of-type(odd){background:${S.card}}.l9 section:nth-of-type(odd) article{background:${S.bg}}.l9 .hero{min-height:60vh;border-bottom:18px solid ${S.accent}}
@media(max-width:700px){.l1 .hero,.l2 .hero,.l4 section{display:flex;flex-direction:column}.hero:after{display:none}}
${S.motion?`.hero>*{animation:up .9s both}.hero>*:nth-child(2){animation-delay:.15s}.hero>*:nth-child(3){animation-delay:.3s}@keyframes up{from{opacity:0;transform:translateY(40px)}}.hero:before{content:"";position:absolute;width:45vmax;height:45vmax;border-radius:42%;border:2px solid ${S.accent};opacity:.25;right:-18vmax;top:-12vmax;animation:spin 22s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}article{transition:transform .25s}article:hover{transform:translateY(-6px)}@media(prefers-reduced-motion:reduce){*{animation:none!important}}`:''}`;

const extra=`[hidden]{display:none!important}nav a.on{color:${S.accent};font-weight:700}summary{cursor:pointer;font-weight:700;font-size:20px;padding:6px 0}table{width:100%;border-collapse:collapse}td{padding:14px;border-bottom:1px solid ${S.accent}55}tr.now{background:${S.accent}33}input,textarea{display:block;width:100%;max-width:480px;margin:12px 0;padding:12px;font:inherit}button.btn{border:0;cursor:pointer}#lb{position:fixed;inset:0;background:#000d;display:grid;place-items:center;z-index:8}#lb img{max-width:92vw;max-height:92vh}#sp{position:fixed;inset:0;z-index:9;display:grid;place-content:center;text-align:center;background:${S.bg};font-size:34px;animation:out .5s 1.6s forwards}#sp:after{content:"";height:4px;background:${S.accent};margin-top:14px;animation:bar 1.5s both}@keyframes bar{from{width:0}to{width:100%}}@keyframes out{to{opacity:0;visibility:hidden}}`;
return`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(S.name)}</title><style>${css}${extra}</style></head><body class="l${l}">${S.splash&&!nosplash&&(!file||file=='home')?`<div id="sp" onclick="this.remove()">${esc(S.name)}</div>`:''}<nav><strong>${img(S.logo)}${esc(S.name)}</strong>${ids.map(p=>`<a data-p="${p}" href="${href(p)}"${p==file?' class="on"':''}>${T[p]}</a>`).join('')}</nav>${file?body[file]:ids.map(p=>`<div data-page="${p}">${body[p]}</div>`).join('')}<div id="lb" hidden></div><footer>© ${new Date().getFullYear()} ${esc(S.name)} · <a href="#" onclick="scrollTo(0,0);return false">Back to top</a></footer><script>const O=${!file};const go=p=>{document.querySelectorAll('[data-page]').forEach(d=>d.hidden=d.dataset.page!=p);document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.p==p));if(parent!==window)parent.postMessage(p,'*');scrollTo(0,0)};if(O)go(${JSON.stringify(ids.includes(start)?start:'home')});document.addEventListener('click',e=>{const a=e.target.closest('[data-p]'),i=e.target.closest('.g img'),b=document.getElementById('lb');if(a&&O){e.preventDefault();go(a.dataset.p)}if(i){b.replaceChildren(i.cloneNode());b.hidden=false}else if(e.target.closest('#lb'))b.hidden=true});const d=new Date().toLocaleDateString('en',{weekday:'long'});document.querySelectorAll('[data-day="'+d+'"]').forEach(r=>r.classList.add('now'))<\/script></body></html>`}
if(typeof module!='undefined')module.exports={F,L,P,ALL,site,defaults};
