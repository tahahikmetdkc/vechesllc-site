// Tabs, pictures, contact form and app install.
{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');

/* old one-page links */
if(location.pathname==='/'){const to={robots:'/automation/',try:'/automation/',validation:'/regulatory/',dental:'/dental/',datacenters:'/decisions/#data-centers',security:'/security/',ai:'/decisions/#ai',buzi:'/decisions/',coverage:'/map/#coverage',watch:'/map/#watch','map-tool':'/map/',app:'/app/'}[location.hash.slice(1)];if(to)location.replace(to)}

function molar(cv){import('/crown.js').then(m=>{const c=m.start(cv,[...cv.parentElement.querySelectorAll('.tag')]);document.addEventListener('crown',e=>c.set(e.detail));document.dispatchEvent(new CustomEvent('crown-ready'))}).catch(()=>{cv.parentElement.classList.add('flat')})}
function robot(cv){import('/robot.js').then(m=>m.start(cv,[0,1,2,3,4].map(()=>({el:document.createElement('i'),label:''})),()=>{})).catch(()=>{cv.hidden=true})}
const seen=new WeakSet(),paint=r=>r.querySelectorAll('canvas[data-v]').forEach(c=>{if(seen.has(c)||c.closest('[hidden]'))return;seen.add(c);c.dataset.v==='crown'?molar(c):robot(c)});

/* tabs */
for(const l of document.querySelectorAll('[role=tablist]')){const T=[...l.children],show=(i,f)=>{T.forEach((t,k)=>{const o=k===i;t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1;$(t.getAttribute('aria-controls')).hidden=!o});if(f){T[i].focus({preventScroll:true});}
    const b=T[i];if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-l.offsetLeft-(l.clientWidth-b.offsetWidth)/2,behavior:still?'auto':'smooth'});const p=$(b.getAttribute('aria-controls'));paint(p);if(p.dataset.demo)document.dispatchEvent(new CustomEvent('demo',{detail:p.dataset.demo}));if(p.dataset.pick&&$('f-need'))$('f-need').value=p.dataset.pick};
  T.forEach((t,i)=>t.addEventListener('click',()=>{show(i);const w=$(t.getAttribute('aria-controls'));if(l.classList.contains('areas')&&(innerWidth<821||w.getBoundingClientRect().bottom>innerHeight))w.scrollIntoView({block:innerWidth<821?'center':'end',behavior:still?'auto':'smooth'})}));
  l.addEventListener('keydown',e=>{const i=T.indexOf(document.activeElement),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:T.length-1}[e.key];if(n===undefined)return;e.preventDefault();show((n+T.length)%T.length,true)});
  const byHash=()=>{const i=T.findIndex(t=>t.getAttribute('aria-controls')===location.hash.slice(1));if(i>=0){show(i);requestAnimationFrame(()=>l.previousElementSibling.scrollIntoView({block:'start',behavior:'instant'}))}return i>=0};
  l.hidden=false;if(!byHash())show(0);addEventListener('hashchange',byHash)}
paint(document);

/* pictures and headings rise in as you scroll */
if(!still&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.rise').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('wait');io.observe(e)}})}

/* card gallery arrows */
for(const r of document.querySelectorAll('.rail')){const [a,b]=r.parentElement.querySelectorAll('.arrows button'),step=()=>r.firstElementChild.offsetWidth+20,set=()=>{a.disabled=r.scrollLeft<8;b.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-8};
  a.addEventListener('click',()=>r.scrollBy({left:-step(),behavior:still?'auto':'smooth'}));b.addEventListener('click',()=>r.scrollBy({left:step(),behavior:still?'auto':'smooth'}));r.addEventListener('scroll',set,{passive:true});addEventListener('resize',set);set()}

/* keep the current tab in view on phones */
{const n=document.querySelector('.bar nav'),a=n.querySelector('[aria-current]');if(a&&n.scrollWidth>n.clientWidth)n.scrollLeft=a.offsetLeft-n.offsetLeft-60}

/* leaders or engineers: one choice, kept on every page */
{const B=document.querySelectorAll('[data-who]'),set=w=>{document.documentElement.dataset.who=w;B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.who===w));try{localStorage.setItem('who',w)}catch{}};let w='lead';try{w=localStorage.getItem('who')||w}catch{}B.forEach(b=>b.addEventListener('click',()=>set(b.dataset.who)));set(w==='eng'?'eng':'lead')}

/* contact */
for(const a of document.querySelectorAll('[data-need]:not(#sendplan)'))a.addEventListener('click',()=>{$('f-need').value=a.dataset.need});
$('lead')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),n=$('note'),b=`Name: ${d.get('name')}\nOrganization: ${d.get('organization')}\nEmail: ${d.get('email')}\nInterest: ${d.get('need')}\n\n${d.get('notes')}`;
  const u=`mailto:info@vechesllc.com?subject=${encodeURIComponent('Website request: '+d.get('need'))}&body=${encodeURIComponent(b)}`,a=document.createElement('a');a.href=u;a.textContent='Open it again';n.replaceChildren('Your request is ready in your email app. Press send there to finish. ',a);location.href=u});

/* app */
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
const btn=$('install');if(btn){let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;btn.hidden=false});btn.addEventListener('click',async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;btn.hidden=true});addEventListener('appinstalled',()=>{btn.hidden=true;$('appmsg').textContent='Veches is installed.'})}
}
