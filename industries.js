// Pick a business, pick what you want, send it as one request.
{
const $=i=>document.getElementById(i),J=JSON.parse($('b-data').textContent),K=Object.keys(J.help),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let biz=null,stage='open',on=new Set(J.first.open);
const count=()=>{const n=on.size;$('count').textContent=n?`Your plan: ${n} thing${n>1?'s':''}`:'Tap at least one';$('ask-plan').disabled=!n};
function draw(){const [name,tools,lines]=J.biz[biz];$('b-name').textContent=name;
  document.querySelectorAll('#biz button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===biz));document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.stage===stage));
  const order=[...J.first[stage],...K.filter(k=>!J.first[stage].includes(k))];
  $('help').innerHTML=order.map(k=>`<div class="opt"><button data-k="${k}" aria-pressed="${on.has(k)}"><b>${J.help[k][0]}</b><span>${lines[K.indexOf(k)]}</span></button>${J.help[k][1]?`<a href="${J.help[k][1]}" aria-label="More about ${J.help[k][0].toLowerCase()}">More</a>`:''}</div>`).join('');
  $('free').innerHTML=tools.map(([t,u])=>`<a class="more" href="${u}">${t}</a>`).join('');count()}
function choose(k,move){if(!J.biz[k])return;biz=k;$('plan-for').hidden=false;draw();history.replaceState(null,'','#'+k);if(move)$('plan-for').scrollIntoView({behavior:still||move==='now'?'instant':'smooth'})}
$('biz').addEventListener('click',e=>{const b=e.target.closest('button');if(b){choose(b.dataset.b,true);$('b-name').focus({preventScroll:true})}});
document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{stage=b.dataset.stage;on=new Set(J.first[stage]);draw()}));
$('help').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);b.setAttribute('aria-pressed',on.has(k));count()});
$('ask-plan').addEventListener('click',()=>{const [name,,lines]=J.biz[biz];$('f-need').value='Plan for my business';$('f-notes').value=`Business: ${name} (${stage==='open'?'opening one':'already running'})\nI want help with:\n${K.filter(k=>on.has(k)).map(k=>`- ${J.help[k][0]}: ${lines[K.indexOf(k)]}`).join('\n')}\n`;$('contact').scrollIntoView({behavior:still?'auto':'smooth'})});
const byHash=()=>choose(location.hash.slice(1),'now');addEventListener('hashchange',byHash);if(location.hash)requestAnimationFrame(byHash);
}
