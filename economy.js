// The home map: point at a stop and its connections stay bright. A click opens its page.
{
const map=document.querySelector('.board'),stops=[...map.querySelectorAll('.stop')],lines=[...map.querySelectorAll('[data-l]')];
const lit=id=>{map.classList.toggle('picked',!!id);const near=new Set([id]);lines.forEach(l=>{const [a,b]=l.dataset.l.split('-'),on=a===id||b===id;l.classList.toggle('on',on);if(on){near.add(a);near.add(b)}});stops.forEach(s=>{s.classList.toggle('on',s.dataset.e===id);s.classList.toggle('near',near.has(s.dataset.e))})};
for(const s of stops){if(matchMedia('(hover:hover)').matches){s.addEventListener('pointerenter',()=>lit(s.dataset.e));s.addEventListener('pointerleave',()=>lit(''))}s.addEventListener('focus',()=>s.matches(':focus-visible')&&lit(s.dataset.e));s.addEventListener('blur',()=>lit(''))}
addEventListener('pageshow',()=>lit(''));
}
