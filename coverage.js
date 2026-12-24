// Coverage map: which places are scored now and which are built on request.
fetch('/data/coverage.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(j=>{
  const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg',box=$('world'),sel=$('region'),go=$('rgo');
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${j.w} ${j.h}`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Map of the United States and Europe. Five New England states are ready now. Use the list to choose any other place.');
  const add=(p,t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
  add(svg,'path',{class:'land',d:j.land});const g=add(svg,'g',{class:'g'}),el={};
  for(const [n,k,d] of j.r){el[n]=add(g,'path',{d,class:k===2?'live':''});add(el[n],'title',{}).textContent=n}
  const grp=(l,f)=>{const o=document.createElement('optgroup');o.label=l;for(const [n] of j.r.filter(f).sort((a,b)=>a[0].localeCompare(b[0]))){o.append(new Option(n,n))}sel.append(o)};
  grp('United States',r=>r[1]!==1);grp('Europe',r=>r[1]===1);
  const kind=Object.fromEntries(j.r);let cur;
  const show=n=>{el[cur]?.classList.remove('on');cur=n;g.append(el[n]);el[n].classList.add('on');sel.value=n;$('rname').textContent=n;
    const live=kind[n]===2;$('rsay').textContent=live?'Scored and ready. Full access opens every place in the state.':'Built when you ask. Tell us the area and what you want to build, and we’ll reply with a scope, a price and a date.';go.textContent=live?'Get full access':'Ask for this map'};
  sel.addEventListener('change',()=>show(sel.value));g.addEventListener('click',e=>{const n=Object.keys(el).find(k=>el[k]===e.target);if(n)show(n)});
  go.addEventListener('click',()=>{document.getElementById('f-notes').value=kind[cur]===2?`I’d like full access to the Buzi map for ${cur}.\n`:`Please build a Buzi map for: ${cur}\nArea or city: \nWhat I want to build: \n`});
  box.replaceChildren(svg);show('Texas');
  window.vechesRegions={names:Object.keys(el).filter(n=>kind[n]!==2),show};
}).catch(e=>{console.error(e);document.getElementById('world').innerHTML='<p>The coverage map didn’t load. Reload the page to try again.</p>'});
