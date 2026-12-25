// Filter, sort and price each case.
{
const $=i=>document.getElementById(i),L=$('case-list'),A=[...L.children],F={help:''};
const money=v=>v>=1e9?`$${(v/1e9).toFixed(1)}B`:v>=1e6?`$${(v/1e6).toFixed(1)}M`:v>=1e3?`$${Math.round(v/1e3)}K`:`$${Math.round(v)}`;
function show(){const s=$('c-sector').value,k=$('c-skill').value,q=$('c-q').value.trim().toLowerCase();let n=0;
  for(const c of A){const o=(!F.help||c.dataset.help===F.help)&&(!k||c.dataset.skills.split(' ').includes(k))&&(!s||c.dataset.sector===s)&&(!q||q.split(/\s+/).every(w=>c.textContent.toLowerCase().includes(w)));c.hidden=!o;n+=o}
  $('c-n').textContent=n?`${n} case ${n>1?'studies':'study'}`:'Nothing matches. Try fewer filters.'}
for(const b of document.querySelectorAll('[data-f]'))b.addEventListener('click',()=>{const k=b.dataset.f;F[k]=F[k]===b.dataset.v?'':b.dataset.v;document.querySelectorAll(`[data-f=${k}]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===F[k]));show()});
$('c-sector').addEventListener('change',show);$('c-skill').addEventListener('change',show);$('c-q').addEventListener('input',show);
function price(c){let v=1;c.querySelectorAll('.cost input').forEach(i=>{v*=Math.max(0,+i.value||0)/(i.dataset.p?100:1)});c.querySelector('.cost output').textContent=money(v)}
A.forEach(c=>{price(c);c.querySelector('.cost').addEventListener('input',()=>price(c));
  c.querySelector('[data-case]').addEventListener('click',()=>{const t=c.querySelector('h3').textContent;$('f-need').value='Plan for my business';$('f-notes').value=`Case study: ${t}\nMy estimate: ${c.querySelector('.cost output').textContent}\n`})});
const open=()=>{const c=$(location.hash.slice(1));if(c&&A.includes(c)){c.hidden=false;c.firstElementChild.open=true;requestAnimationFrame(()=>c.scrollIntoView({block:'start'}))}};
addEventListener('hashchange',open);show();open();
}
