// Example factory line: a small simulation with made-up numbers, drawn on a canvas.
{
const $=i=>document.getElementById(i), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S=[['Load',14,.92],['Assemble',24,.88],['Test',19,.93],['Inspect',22,.90],['Pack',16,.90]];
const UP={code:['Improve the control code','Every cycle 8% shorter',70000],pred:['Predict failures','5 points more running time',90000],night:['Add a lights-out shift','Eight more hours, unattended',400000]};
let st={r:[0,0,0,0,0],code:0,pred:0,night:0};
const num=(i,d)=>{const v=parseFloat($(i).value);return v>0?v:d}, usd=v=>v>=1e6?`$${(v/1e6).toFixed(2)}M`:`$${Math.round(v/1e3)}K`;
const cyc=(o,i)=>S[i][1]*(o.r[i]?.6:1)*(o.code?.92:1), upt=(o,i)=>Math.min(.97,S[i][2]+(o.pred?.05:0)), rate=(o,i)=>3600/cyc(o,i)*upt(o,i);
const canNight=o=>o.pred&&o.r.reduce((a,b)=>a+b)>=3;
function calc(o){
  const rs=S.map((_,i)=>rate(o,i)), line=Math.min(...rs), slow=rs.indexOf(line), robots=o.r.reduce((a,b)=>a+b), parts=line*(o.night?24:16);
  const cost=14000-robots*400+(o.night?3500:0), cap=robots*num('n-r',3e5)+(o.code?UP.code[2]:0)+(o.pred?UP.pred[2]:0)+(o.night?UP.night[2]:0);
  return {line,slow,parts,cost,cap,per:cost/parts,net:(parts*num('n-m',4)-cost)*250}}
const base=()=>calc({r:[0,0,0,0,0]}), clone=o=>({...o,r:[...o.r]});
let next=null;
function options(){const now=calc(st),o=[];const add=(label,ch)=>{const c=calc(ch),gain=c.net-now.net,cost=c.cap-now.cap;o.push({label,ch,gain,cost,c,pay:gain>0?cost/gain*12:Infinity})};
  S.forEach((s,i)=>{if(!st.r[i]){const c=clone(st);c.r[i]=1;add(`a robot at ${s[0]}`,c)}});
  for(const k of ['code','pred','night'])if(!st[k]&&(k!=='night'||canNight(st)))add({code:'better control code',pred:'failure prediction',night:'a lights-out shift'}[k],{...clone(st),[k]:1});
  return o.sort((a,b)=>a.pay-b.pay)}
function ui(){
  if(st.night&&!canNight(st))st.night=0;
  const n=calc(st),b=base(),pc=(n.parts/b.parts-1)*100;
  $('stations').innerHTML=S.map((s,i)=>`<button data-s="${i}" class="${i===n.slow?'slow':''}" aria-pressed="${!!st.r[i]}" aria-label="${st.r[i]?'Remove robot from':'Add robot to'} ${s[0]}">${s[0]}<small>${Math.round(rate(st,i))}/hour</small><em>${st.r[i]?'Robot ✓':'+ Robot'}</em></button>`).join('');
  $('ups').innerHTML=Object.entries(UP).map(([k,u])=>{const no=k==='night'&&!canNight(st);return `<button data-u="${k}" aria-pressed="${!!st[k]}" aria-disabled="${no}"><i>${st[k]?'✓':''}</i><span>${u[0]}<small>${no?'Needs three robots and failure prediction first':u[1]}</small></span><span>${usd(u[2])}</span></button>`}).join('');
  const gain=n.net-b.net;
  $('kpi').innerHTML=[[Math.round(n.parts).toLocaleString('en-US'),`parts a day${pc>.5?`, up ${Math.round(pc)}%`:''}`,pc>.5],[`$${n.per.toFixed(2)}`,'running cost a part',n.per<b.per-.005],[n.cap?usd(n.cap):'$0','capital spent',0],[n.cap?(gain>0?`${(n.cap/gain*12).toFixed(1)} mo`:'Never'):'–','to pay it back',0]].map(k=>`<div><b class="${k[2]?'up':''}">${k[0]}</b><span>${k[1]}</span></div>`).join('');
  const o=options();next=o[0]&&o[0].pay<35?o[0]:null;$('doit').hidden=!next;
  const rob=o.filter(x=>x.label.startsWith('a robot')).sort((a,b)=>a.pay-b.pay)[0];
  let t=`${S[n.slow][0]} is the slowest station, so it sets the pace. `;
  if(next){t+=`Best next move: ${next.label}, paid back in about ${next.pay.toFixed(1)} months.`;if(!next.label.startsWith('a robot')&&rob&&!next.ch.night)t+=rob.pay<120?` The best robot would take ${rob.pay.toFixed(1)}.`:''}
  else t+=o.length?'Nothing left here pays back within three years. This is where to stop spending.':'You have made every change. More output now needs a different line.';
  const w=st.r.findIndex((x,i)=>x&&(()=>{const c=clone(st);c.r[i]=0;return calc(c).line>=n.line-.01})());
  if(w>=0)t+=` The robot at ${S[w][0]} isn’t raising output, because that station wasn’t the limit.`;
  $('advice').textContent=t}
const set=o=>{st=o;ui();if(still)settle()};
$('stations').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=clone(st),i=+b.dataset.s;o.r[i]=o.r[i]?0:1;set(o);$('stations').children[i].focus()});
$('ups').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.getAttribute('aria-disabled')==='true')return;set({...clone(st),[b.dataset.u]:st[b.dataset.u]?0:1});$('ups').querySelector(`[data-u=${b.dataset.u}]`).focus()});
$('doit').addEventListener('click',()=>next&&set(next.ch));
$('reset').addEventListener('click',()=>set({r:[0,0,0,0,0],code:0,pred:0,night:0}));
for(const i of ['n-m','n-r'])$(i).addEventListener('input',ui);

/* moving line: each station works, waits when blocked, and passes parts along */
const M=S.map(()=>({q:1,p:0,busy:false,a:0})), CAP=5;let fly=[],out=0,T=0;
function step(dt){T+=dt;
  for(const f of fly)f.t+=dt/.9;fly=fly.filter(f=>{if(f.t<1)return true;if(f.to<5)M[f.to].q++;else out++;return false});
  M.forEach((m,i)=>{if(i===0&&m.q<3)m.q=3;
    if(!m.busy&&m.q>0){m.q--;m.busy=true;m.p=0}
    if(m.busy){m.p=Math.min(1,m.p+dt*9*upt(st,i)/cyc(st,i));if(m.p>=1){const load=i<4?M[i+1].q+fly.filter(f=>f.to===i+1).length:0;if(load<CAP){m.busy=false;fly.push({from:i,to:i+1,t:0})}}}
    m.a+=dt*(m.busy&&m.p<1?1:0)})}
const cv=$('line'),g=cv.getContext('2d');let W=0,H=0;
const box=(x,y,s,c='#f2b36b')=>{g.fillStyle=c;g.fillRect(x-s/2,y-s,s,s);g.fillStyle='rgba(7,26,32,.22)';g.fillRect(x+s/2-s*.26,y-s,s*.26,s);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x-s*.09,y-s,s*.18,s*.42)};
function arm(x,y,k,m,hot){ // two-link robot arm reaching the part
  const u=k*60,ph=m.busy?m.p*Math.PI*4:0,tx=x+Math.sin(ph)*u*.34,ty=y-u*.55-Math.abs(Math.cos(ph))*u*.4,bx=x+u*.62,by=y-u*1.85;
  const dx=tx-bx,dy=ty-by,d=Math.min(Math.hypot(dx,dy),u*1.98),a=Math.atan2(dy,dx)+Math.acos(d/2/u),ex=bx+Math.cos(a)*u,ey=by+Math.sin(a)*u;
  g.lineCap='round';g.strokeStyle='#0a7f69';g.lineWidth=k*17;g.beginPath();g.moveTo(bx,by);g.lineTo(ex,ey);g.stroke();g.strokeStyle='#17d9b1';g.lineWidth=k*12;g.beginPath();g.moveTo(ex,ey);g.lineTo(tx,ty);g.stroke();
  g.fillStyle='#e9fff9';for(const [a,b,r] of [[bx,by,9],[ex,ey,7]]){g.beginPath();g.arc(a,b,k*r,0,7);g.fill()}
  g.strokeStyle='#e9fff9';g.lineWidth=k*4;g.beginPath();g.moveTo(tx-k*10,ty+k*12);g.lineTo(tx-k*10,ty);g.lineTo(tx+k*10,ty);g.lineTo(tx+k*10,ty+k*12);g.stroke();
  g.fillStyle='#3a3a3e';g.fillRect(bx-k*13,0,k*26,by-k*6)}
function worker(x,y,k,m){const b=m.busy?Math.sin(m.a*9)*k*4:0,py=y-k*34;g.fillStyle='#4f7fb5';g.beginPath();g.roundRect(x-k*17,py-k*46,k*34,k*62,k*10);g.fill();g.fillStyle='#e8b98f';g.beginPath();g.arc(x,py-k*62,k*13,0,7);g.fill();g.fillStyle='#ffd34d';g.beginPath();g.arc(x,py-k*65,k*14.5,Math.PI,0);g.fill();g.fillRect(x-k*18,py-k*66,k*36,k*4);
  g.strokeStyle='#3c6695';g.lineWidth=k*9;g.lineCap='round';g.beginPath();g.moveTo(x-k*15,py-k*34);g.lineTo(x-k*20,py-k*4+b);g.moveTo(x+k*15,py-k*34);g.lineTo(x+k*20,py-k*4-b);g.stroke()}
function draw(){
  const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(W!==w||H!==h||cv.width!==Math.round(w*d)){W=w;H=h;cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  g.setTransform(d,0,0,d,0,0);const night=st.night,k=Math.min(w/590,h/300),by=h*.8,sw=w/5,slow=calc(st).slow;
  g.fillStyle=night?'#0b0b0d':'#232326';g.fillRect(0,0,w,h);
  g.fillStyle=night?'#151518':'#2e2e33';for(let i=0;i<6;i++)g.fillRect(w/6*i+w*.02,h*.1,w/6-w*.04,h*.2);   // windows
  if(night){g.fillStyle='#e9f3ff';for(let i=0;i<14;i++)g.fillRect((i*137%97)/97*w,h*(.12+(i*53%16)/100),2,2)}
  g.fillStyle=night?'#0e0e10':'#19191b';g.fillRect(0,by+k*22,w,h);
  g.fillStyle='rgba(255,107,61,.17)';g.beginPath();g.moveTo(sw*(slow+.5)-sw*.2,0);g.lineTo(sw*(slow+.5)+sw*.2,0);g.lineTo(sw*(slow+1),by);g.lineTo(sw*slow,by);g.fill();
  S.forEach((_,i)=>{const x=sw*(i+.5);if(!st.r[i])worker(x+k*4,by-k*4,k,M[i])});
  g.fillStyle='#48484d';g.fillRect(0,by,w,k*22);g.fillStyle='#8e8e93';g.fillRect(0,by,w,k*5);g.fillStyle='#2c2c2e';const o=(T*40*k)%(k*34);for(let x=-k*34+o;x<w+k*20;x+=k*34){g.beginPath();g.arc(x+k*17,by+k*14,k*5,0,7);g.fill()}
  g.fillStyle='#3a3a3e';for(let i=0;i<=5;i++)g.fillRect(Math.min(w-k*8,sw*i),by+k*22,k*8,h);
  const s=k*25;
  M.forEach((m,i)=>{const x=sw*(i+.5);for(let q=0;q<Math.min(m.q,CAP);q++)box(x-sw*.27-(q%2)*s*1.05,by-Math.floor(q/2)*s,s*.95,i===slow?'#ff8a62':'#f2b36b');if(m.busy)box(x,by,s*1.12)});
  for(const f of fly){const a=sw*(f.from+.5),b=f.to<5?sw*(f.to+.23):w+s;box(a+(b-a)*f.t,by,s)}
  S.forEach((_,i)=>{if(st.r[i])arm(sw*(i+.5),by-k*8,k,M[i])});
  g.fillStyle='#fff';g.font=`700 ${Math.max(13,k*17)}px -apple-system,Segoe UI,Roboto,sans-serif`;g.textAlign='center';g.fillText('Slowest',sw*(slow+.5),h*.075)}
const settle=()=>{for(let i=0;i<900;i++)step(1/30);draw()};
for(let i=0;i<900;i++)step(1/30);ui();draw();
let vis=true,last=0;const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(cv);
const ro=new ResizeObserver(draw);ro.observe(cv);
if(!still)requestAnimationFrame(function f(t){if(vis&&!document.hidden){step(Math.min(.05,(t-last)/1e3||0));draw()}last=t;requestAnimationFrame(f)});
document.querySelector('.pcopy [data-need]').addEventListener('click',()=>{const n=calc(st),r=S.filter((_,i)=>st.r[i]).map(s=>s[0]);$('f-notes').value='What I tried on the example line: '+([r.length?'robots at '+r.join(', '):'',st.code?'better control code':'',st.pred?'failure prediction':'',st.night?'lights-out shift':''].filter(Boolean).join('; ')||'nothing yet')+'\nMy line: '});
window.vechesLine={get:()=>st,set:o=>{if(o)set(o)}};
}
