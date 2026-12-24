// "What changed near you": compares two monthly releases of the open map (built by build_changes.py).
{
const $=i=>document.getElementById(i), esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const KIND={c:['construction area','construction areas'],i:['industrial site','industrial sites'],r:['commercial or retail site','commercial or retail sites'],p:['power site','power sites'],e:['EV charging station','EV charging stations'],s:['shop, restaurant or health service','shops, restaurants and health services']};
let D=null;const K=Math.cos(44*Math.PI/180), R=15, mon=m=>new Date(m+'-15T12:00').toLocaleDateString('en-US',{month:'long',year:'numeric'});
function find(q){const t=q.trim().toLowerCase(),m=t.match(/^(.*?)(?:,\s*([a-z]{2}))?$/),c=D.towns.map((x,i)=>[x,i]).filter(([x])=>x[2].toLowerCase()===m[1].trim()&&(!m[2]||x[3].toLowerCase()===m[2]));return c.length?c[0][0]:null}
function show(){
  const t=find($('town').value);
  if(!t){$('news').innerHTML='<h3>That town isn’t on the map yet</h3><p>We cover Massachusetts, Rhode Island, New Hampshire, Vermont and Maine. Pick a town from the list as you type, or add yours in the notes when you join the list.</p>';return}
  const near=D.items.map(o=>({k:o[0],n:o[3],d:Math.hypot((o[1]-t[0])*K,o[2]-t[1])*111.2,dx:(o[1]-t[0])*K,dy:o[2]-t[1]})).filter(o=>o.d<=R).sort((a,b)=>a.d-b.d);
  const n=k=>near.filter(o=>o.k===k).length,big=near.filter(o=>o.k!=='s'),shops=near.filter(o=>o.k==='s'),dir=o=>['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(((Math.atan2(o.dx,o.dy)*180/Math.PI+360)%360)/45)%8];
  const pick=[...big.slice(0,3),...shops.slice(0,Math.max(2,5-Math.min(3,big.length)))].slice(0,5);
  $('news').innerHTML=`<h3>Around ${esc(t[2])}, ${esc(t[3])}</h3><p>Newly on the map in the ${mon(D.to)} release, within ${R} km.</p><div class="tot">${Object.keys(KIND).filter(n).map(k=>`<div><b>${n(k)}</b><span>${KIND[k][n(k)>1?1:0]}</span></div>`).join('')||'<div><b>0</b><span>new entries this month</span></div>'}</div>`+
   (pick.length?`<ul>${pick.map(o=>`<li><b>${esc(o.n||KIND[o.k][0][0].toUpperCase()+KIND[o.k][0].slice(1))}</b><span>${o.d<1?'Under 1':Math.round(o.d)} km ${dir(o)}</span></li>`).join('')}</ul>`:'<p>A quiet month here. Members still hear from us, in one line.</p>')+
   `<p>${near.length>pick.length?`That’s ${pick.length} of ${near.length}. `:''}“New on the map” means Overture Maps added it since the ${mon(D.from)} release. Some places opened earlier and were only mapped now, so check before you act on one.</p>`}
$('tf').addEventListener('submit',e=>{e.preventDefault();if(D)show()});
$('town').addEventListener('change',()=>D&&show());
$('joinw').addEventListener('click',()=>{$('f-notes').value=`Please add me to the Buzi Watch opening list.\nPlaces to watch: ${$('town').value}\n`});
fetch('/data/changes.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(j=>{D=j;j.towns.sort((a,b)=>a[2].localeCompare(b[2]));const f=document.createDocumentFragment();for(const t of j.towns){const o=document.createElement('option');o.value=`${t[2]}, ${t[3]}`;f.append(o)}$('tl').append(f);show()}).catch(e=>{console.error(e);$('news').innerHTML='<h3>This month’s list didn’t load</h3><p>Reload the page to try again.</p>'});
}
