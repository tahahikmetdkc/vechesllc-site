// Tabs, pictures, contact form and app install.
{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');

/* old one-page links */
if(location.pathname==='/'){const to={robots:'/automation/',try:'/automation/#line-tool',validation:'/regulatory/',dental:'/automation/#dental',datacenters:'/decisions/#data-centers',security:'/security/',ai:'/decisions/#ai',buzi:'/decisions/',coverage:'/map/#coverage',watch:'/map/#watch','map-tool':'/map/',app:'/app/'}[location.hash.slice(1)];if(to)location.replace(to)}

/* airflow over vials: smoke falls straight and slides around the glass */
function smoke(cv){
  const g=cv.getContext('2d');let w=0,h=0,V=[],P=[],on=false,last=0;
  const sd=(b,x,y)=>{const r=b.r,qx=Math.abs(x-b.x)-b.w+r,qy=Math.abs(y-b.y)-b.h+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r};
  const born=(p,any)=>{p.x=p.x0+(Math.random()-.5)*2;p.y=any?Math.random()*h:-5;p.s=.75+Math.random()*.5};
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;if(!w)return;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);
    const ph=w<760,a=ph?0:w*.5,u=Math.min((w-a)/7.4,h/7.5),n=3;
    V=[...Array(n)].map((_,i)=>({x:a+(w-a)*(i+.5)/n*(ph?1:.94),y:h-(ph?.2:.32)*h,w:u*.62,h:u*1.25,r:u*.26}));
    P=[];const step=ph?4:4.5;for(let x=a-(ph?0:w*.04);x<w+4;x+=step)for(let k=0;k<4;k++){const p={x0:x};born(p,true);P.push(p)}
    if(still)for(let i=0;i<260;i++)tick(.016)};
  const tick=dt=>{g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.035)';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';g.lineWidth=1.1;
    const edge=w<760?0:w*.46;
    for(const p of P){let vx=0,vy=1;for(const b of V){const d=sd(b,p.x,p.y),R=b.w*1.5;if(d>R)continue;const e=1.5,nx=(sd(b,p.x+e,p.y)-sd(b,p.x-e,p.y))/(2*e),ny=(sd(b,p.x,p.y+e)-sd(b,p.x,p.y-e))/(2*e),k=Math.exp(-Math.max(d,0)/(b.w*.45)),dot=vx*nx+vy*ny;
        vx-=nx*dot*k;vy-=ny*dot*k;if(d<b.w*.5&&ny<-.5)vx+=(p.x<b.x?-1:1)*k*.9;if(d<2){vx+=nx*1.4;vy+=ny*1.4}}
      const q=h*.24*p.s*dt,x=p.x+vx*q,y=p.y+vy*q,a=.5*Math.min(1,Math.max(0,(x-edge)/(w*.12+1)))*(w<760?Math.min(1,Math.max(0,(y-h*.38)/(h*.16))):1);
      if(a>.01){g.strokeStyle=`rgba(226,246,242,${a})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(x,y);g.stroke()}p.x=x;p.y=y;if(y>h+4||x>w+30)born(p)}
    for(const b of V){g.fillStyle='#0b0b0d';g.beginPath();g.roundRect(b.x-b.w,b.y-b.h*.5,b.w*2,b.h*1.5,b.r);g.fill();
      const l=b.y+b.h*.05;g.save();g.beginPath();g.roundRect(b.x-b.w,b.y-b.h*.5,b.w*2,b.h*1.5,b.r);g.clip();g.fillStyle='rgba(47,211,179,.72)';g.fillRect(b.x-b.w,l,b.w*2,b.h);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(b.x-b.w,l,b.w*2,1.5);g.restore();
      g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.6;g.beginPath();g.roundRect(b.x-b.w,b.y-b.h*.5,b.w*2,b.h*1.5,b.r);g.stroke();
      g.fillStyle='#c9cace';g.beginPath();g.roundRect(b.x-b.w*.68,b.y-b.h,b.w*1.36,b.h*.4,b.r*.35);g.fill();g.fillStyle='#8e8e93';g.fillRect(b.x-b.w*.5,b.y-b.h*.6,b.w,b.h*.11);
      g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.roundRect(b.x-b.w*.76,b.y-b.h*.28,b.w*.14,b.h*1.02,3);g.fill()}};
  new ResizeObserver(size).observe(cv);new IntersectionObserver(e=>{on=e[0].isIntersecting}).observe(cv);
  if(!still)requestAnimationFrame(function f(t){const dt=Math.min(.033,(t-last)/1e3||0);last=t;if(on&&w&&!document.hidden)tick(dt);requestAnimationFrame(f)})}
function robot(cv){import('/robot.js').then(m=>m.start(cv,[0,1,2,3,4].map(()=>({el:document.createElement('i'),label:''})),()=>{})).catch(()=>{cv.hidden=true})}
const seen=new WeakSet(),paint=r=>r.querySelectorAll('canvas[data-v]').forEach(c=>{if(seen.has(c)||c.closest('[hidden]'))return;seen.add(c);(c.dataset.v==='smoke'?smoke:robot)(c)});

/* tabs */
for(const l of document.querySelectorAll('[role=tablist]')){const T=[...l.children],show=(i,f)=>{T.forEach((t,k)=>{const o=k===i;t.setAttribute('aria-selected',o);t.tabIndex=o?0:-1;$(t.getAttribute('aria-controls')).hidden=!o});if(f){T[i].focus({preventScroll:true});}
    const b=T[i];if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-l.offsetLeft-(l.clientWidth-b.offsetWidth)/2,behavior:still?'auto':'smooth'});paint($(b.getAttribute('aria-controls')))};
  T.forEach((t,i)=>t.addEventListener('click',()=>show(i)));
  l.addEventListener('keydown',e=>{const i=T.indexOf(document.activeElement),n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:T.length-1}[e.key];if(n===undefined)return;e.preventDefault();show((n+T.length)%T.length,true)});
  const byHash=()=>{const i=T.findIndex(t=>t.getAttribute('aria-controls')===location.hash.slice(1));if(i>=0){show(i);l.scrollIntoView({block:'center'})}return i>=0};
  l.hidden=false;if(!byHash())show(0);addEventListener('hashchange',byHash)}
paint(document);

/* contact */
for(const a of document.querySelectorAll('[data-need]:not(#sendplan)'))a.addEventListener('click',()=>{$('f-need').value=a.dataset.need});
$('lead')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),n=$('note'),b=`Name: ${d.get('name')}\nOrganization: ${d.get('organization')}\nEmail: ${d.get('email')}\nInterest: ${d.get('need')}\n\n${d.get('notes')}`;
  const u=`mailto:info@vechesllc.com?subject=${encodeURIComponent('Website request: '+d.get('need'))}&body=${encodeURIComponent(b)}`,a=document.createElement('a');a.href=u;a.textContent='Open it again';n.replaceChildren('Your request is ready in your email app. Press send there to finish. ',a);location.href=u});

/* app */
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
const btn=$('install');if(btn){let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;btn.hidden=false});btn.addEventListener('click',async()=>{if(!ask)return;ask.prompt();await ask.userChoice;ask=null;btn.hidden=true});addEventListener('appinstalled',()=>{btn.hidden=true;$('appmsg').textContent='Veches is installed.'})}
}
