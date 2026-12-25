// The economy map: tap a stop to open it, then step or swipe to the next one.
{
const box=document.getElementById('sheet'),map=document.querySelector('.board'),stops=[...map.querySelectorAll('.stop')],P=[...box.querySelectorAll('.ep')],ids=stops.map(s=>s.dataset.e),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lines=[...map.querySelectorAll('[data-l]')];let now=-1,back=null;
function open(i,by){i=(i+ids.length)%ids.length;now=i;const id=ids[i],near=new Set([id]);
  lines.forEach(l=>{const [a,b]=l.dataset.l.split('-'),on=a===id||b===id;l.classList.toggle('on',on);if(on){near.add(a);near.add(b)}});
  stops.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('near',near.has(ids[k]));k===i?s.setAttribute('aria-current','true'):s.removeAttribute('aria-current')});
  map.classList.add('picked');P.forEach((p,k)=>p.hidden=k!==i);box.hidden=false;document.body.classList.add('sheet-on');history.replaceState(null,'','#e-'+id);
  const r=stops[i].getBoundingClientRect(),room=innerHeight-box.offsetHeight-20,head=document.querySelector('.bar').offsetHeight;scrollTo({top:scrollY+r.top+r.height/2-head-(room-head)/2,behavior:still?'instant':'smooth'});
  if(by!=='load')P[i].querySelector('h3').focus({preventScroll:true})}
function close(){box.hidden=true;now=-1;map.classList.remove('picked');document.body.classList.remove('sheet-on');lines.forEach(l=>l.classList.remove('on'));stops.forEach(s=>{s.classList.remove('on','near');s.removeAttribute('aria-current')});history.replaceState(null,'',location.pathname);back?.focus({preventScroll:true});back=null}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#e-"]'),g=e.target.closest('[data-go]');
  if(g){back=g;open(ids.indexOf(g.dataset.go))}else if(a){e.preventDefault();const i=ids.indexOf(a.hash.slice(3));if(a.classList.contains('stop'))back=a;a.classList.contains('stop')&&i===now?close():open(i)}
  else if(!box.hidden&&e.target.closest('.sheet .btn')){back=null;box.hidden=true;close()}});
box.querySelector('.sx').addEventListener('click',close);box.querySelector('.sp').addEventListener('click',()=>open(now-1));box.querySelector('.sn').addEventListener('click',()=>open(now+1));
addEventListener('keydown',e=>{if(box.hidden||e.target.matches('input,select,textarea'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')open(now+1);if(e.key==='ArrowLeft')open(now-1)});
let x0=null,y0;box.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});box.addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],d=t.clientX-x0;if(Math.abs(d)>50&&Math.abs(d)>1.5*Math.abs(t.clientY-y0))open(now+(d<0?1:-1));x0=null});
/* leave the map and the panel steps aside */
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!box.hidden){back=null;close()}}).observe(map);
const i=ids.indexOf(location.hash.slice(3));if(location.hash.startsWith('#e-')&&i>=0)requestAnimationFrame(()=>open(i,'load'));
}
