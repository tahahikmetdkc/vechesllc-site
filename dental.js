// Dental tools with sample numbers: an order, the supplies behind it and the print plan.
{
const $=i=>document.getElementById(i),all=(q,r=document)=>[...r.querySelectorAll(q)],press=(q,b)=>all(q).forEach(x=>x.setAttribute('aria-pressed',x===b)),day=d=>d+(d===1?' day':' days');
let kind='both',mat='metal',style='u',prn='resin';const teeth=new Set([30]);
const NAME={crown:'crown',coping:'coping',both:'coping with crown'},MAT={zirconia:'zirconia',resin:'printed resin',metal:'cobalt-chrome'},OK={crown:['zirconia','resin'],coping:['zirconia','metal'],both:['zirconia','metal']};
/* hands: working hours. alone: hours a machine runs by itself. */
const STEPS={resin:[['Print',0,2],['Wash and cure',1,0],['Finish and shade',2,0]],zirconia:[['Print',0,4],['Dry and fire',0,36],['Finish and shade',3,0]],metal:[['Print',0,9],['Heat treat and cut free',1,8],['Finish',3,0]]};
const label=n=>style==='u'?n:document.querySelector(`.th[data-n="${n}"]`).dataset.f;
function order(){all('[data-material]').forEach(b=>b.disabled=!OK[kind].includes(b.dataset.material));if(!OK[kind].includes(mat)){mat=OK[kind][0];press('[data-material]',document.querySelector(`[data-material=${mat}]`))}
  const n=teeth.size,need=+$('x-days').value;$('x-days-o').textContent=day(need);
  const S=[['Check the scan',1,0],['Design',2+n,0],['Dentist approves',4,0],...STEPS[mat],...(kind==='both'?[['Layer the crown',5+n,6]]:[]),['Check the fit',1,0]];
  const d=Math.ceil(S.reduce((a,[,h,m])=>a+h/8+m/24,0))+1,ok=n>0&&d<=need;
  $('o-big').textContent=n?`Ready in ${day(d)}`:'Pick a tooth';$('o-big').className='dres '+(ok?'yes':'no');
  const list=[...teeth].sort((a,b)=>a-b).map(label).join(', ');
  $('o-say').textContent=n?`${n} ${MAT[mat]} ${NAME[kind]}${n>1&&kind!=='both'?'s':''}, tooth ${list}. ${ok?'On time.':`That’s ${day(d-need)} late, so we’d tell you before you order.`}`:'Tap one or more teeth on the chart.';
  $('o-route').innerHTML=[...S,['Ship',0,24]].map(([t,h,m])=>`<li><span>${t}</span><small>${h&&m?`${h} h, then ${m} h alone`:h?h+' h':m+(t==='Ship'?' h':' h alone')}</small></li>`).join('');$('o-send').disabled=!n;
  $('o-send').onclick=()=>send('Crowns or copings',`Teeth (${style==='u'?'US numbers':'FDI numbers'}): ${list}\nWork: ${NAME[kind]}\nMaterial: ${MAT[mat]}\nNeeded in: ${day(need)}\n`);
  document.dispatchEvent(new CustomEvent('crown',{detail:{kind,crown:kind==='both'&&mat==='metal'?'zirconia':mat==='metal'?'zirconia':mat,coping:mat==='metal'?'metal':'zirconia'}}))}
function send(need,text){$('f-need').value=need;$('f-notes').value=text;$('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('f-name').focus({preventScroll:true})}
/* supplies: in stock, used per order, share of orders */
const STOCK=[['Crown resin',900,3,.5,'g'],['Zirconia',2400,7,.3,'g'],['Cobalt-chrome powder',1500,12,.2,'g'],['Shipping boxes',420,1,1,'']];
function supply(){const j=+$('x-jobs').value,lead=+$('x-lead').value;$('x-jobs-o').textContent=j;$('x-lead-o').textContent=day(lead);let now=[];
  $('s-list').innerHTML=STOCK.map(([n,s,u,k,g])=>{const d=Math.floor(s/(j*u*k)),low=d<=lead+2;if(low)now.push(n);return`<div class="${low?'low':''}"><b>${n}</b><i><u style="width:${Math.min(100,d/30*100)}%"></u><s style="left:${Math.min(100,(lead+2)/30*100)}%"></s></i><span>${d>60?'60+':d} days left</span><em>${low?'Order today':'Order in '+day(d-lead-2)}</em></div>`}).join('');
  $('s-big').textContent=now.length?`Order ${now.length} today`:'Nothing to order today';$('s-big').className='dres '+(now.length?'no':'yes');$('s-say').textContent=(now.length?now.join(', ')+'. ':'')+'The black mark is the last safe day to order: delivery time plus two spare days.'}
/* printing: units on a plate, hours a plate */
const PRN={resin:[12,.75],ceramic:[10,3],metal:[60,8]};
function print(){const u=+$('x-units').value,m=+$('x-mach').value,h=+$('x-shift').value,[per,t]=PRN[prn],n=Math.ceil(u/per),rounds=Math.ceil(n/m),need=rounds*t,ok=need<=h;$('x-units-o').textContent=u;$('x-mach-o').textContent=m;$('x-shift-o').textContent=h+' h';
  const c=8*60+Math.round(need*60),day2=c>=1440,x=c%1440,clock=`${(Math.floor(x/60)+11)%12+1}:${String(x%60).padStart(2,'0')} ${x<720?'am':'pm'}`;const fit=Math.floor(h/t)*m*per;
  $('p-big').textContent=ok?`Done by ${clock}${day2?' tomorrow':''}`:`${u-fit} won’t be ready`;$('p-big').className='dres '+(ok?'yes':'no');$('p-say').textContent=`${n} plate${n>1?'s':''}, starting at 8:00 am. `+(ok?`${m*Math.floor(h/t)*per-u} more units would fit today.`:'Add a printer, or run longer without staff.');
  const show=Math.min(n,8);$('p-plates').setAttribute('aria-label',`${n} print plates. The last one holds ${u-(n-1)*per} of ${per}.`);$('p-plates').innerHTML=Array.from({length:show},(_,i)=>{const k=i===show-1?u-(n-1)*per:per;return`<div style="--c:${per>20?10:per>10?4:5}">${Array.from({length:per},(_,q)=>`<i class="${q<k?'on':''}"></i>`).join('')}</div>`}).join('')+(n>show?`<p>and ${n-show} more</p>`:'')}
const T=all('.th'),tap=g=>{const n=+g.dataset.n;teeth.has(n)?teeth.delete(n):teeth.add(n);g.setAttribute('aria-pressed',teeth.has(n));order()};
T.forEach((g,i)=>{g.addEventListener('click',()=>tap(g));g.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();tap(g)}const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();const o=T[(i+k+32)%32];g.tabIndex=-1;o.tabIndex=0;o.focus()}})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-kind],[data-material],[data-number],[data-printer]');if(!b)return;const d=b.dataset;
  if(d.kind){kind=d.kind;press('[data-kind]',b)}if(d.material){mat=d.material;press('[data-material]',b)}if(d.printer){prn=d.printer;press('[data-printer]',b);print();return}
  if(d.number){style=d.number;press('[data-number]',b);T.forEach(g=>g.querySelector('text').textContent=label(+g.dataset.n))}order()});
$('x-days').oninput=order;for(const i of['x-jobs','x-lead'])$(i).oninput=supply;for(const i of['x-units','x-mach','x-shift'])$(i).oninput=print;
$('x-open').oninput=e=>document.dispatchEvent(new CustomEvent('crown',{detail:{open:e.target.value/100}}));document.addEventListener('crown-ready',()=>{order();$('x-open').oninput({target:$('x-open')})});order();supply();print();
}
