(()=>{
  const cv=document.getElementById('robot'),links=[...document.querySelectorAll('.crates a')],bay=document.getElementById('top');
  const go=it=>{const t=document.querySelector(it.href);if(!t)return;if(t.tagName==='DETAILS')t.open=true;t.scrollIntoView();history.replaceState(null,'',it.href);t.setAttribute('tabindex','-1');t.focus({preventScroll:true})};
  const items=links.map(el=>({el,href:el.getAttribute('href'),label:el.dataset.crate.replace('|','\n')}));
  let bot=null;
  links.forEach((el,i)=>el.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;if(bot){e.preventDefault();bot.pick(i)}}));
  const boot=()=>Promise.all([import('/robot.js'),document.fonts.load('800 40px Archivo')]).then(([m])=>{bot=m.start(cv,items,go);bay.classList.add('live')}).catch(()=>{cv.hidden=true});
  if(document.readyState==='complete')boot();else addEventListener('load',boot);

  // phone menu
  const menu=document.getElementById('menu');menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.firstElementChild.focus()}});
  addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false});

  // sound over distance: hemispherical spreading, level = power - 20 log10(r) - 8
  const r=document.getElementById('dist'),svg=document.getElementById('sound'),rings=svg.querySelector('#rings'),home=svg.querySelector('#homes'),say=document.getElementById('db'),why=document.getElementById('dbsay'),LW=110,LIM=45;
  const lv=d=>LW-20*Math.log10(d)-8,X=d=>150+d*.52,edge=Math.pow(10,(LW-8-LIM)/20);
  rings.innerHTML=[100,200,300,450,edge,1000,1400].map(d=>`<path d="M${X(-d)<-800?-800:150-d*.52} 300A${d*.52} ${d*.52} 0 0 1 ${X(d)} 300" ${d===edge?'class="lim"':`style="opacity:${Math.max(.12,(lv(d)-34)/30)}"`}/>`).join('')+`<text x="${X(edge)+8}" y="292">45 dBA</text>`;
  const draw=()=>{const d=+r.value,L=lv(d),ok=L<=LIM;home.setAttribute('transform',`translate(${X(d)} 300)`);svg.classList.toggle('loud',!ok);say.textContent=Math.round(L)+' dBA';
    why.textContent=ok?`At ${d.toLocaleString()} m the homes are under the 45 dBA example limit.`:`At ${d.toLocaleString()} m it’s too loud. Move the site about ${(Math.ceil((edge-d)/10)*10).toLocaleString()} m farther away, or make it quieter.`;
    r.setAttribute('aria-valuetext',`${d} metres, ${Math.round(L)} decibels`)};
  r.addEventListener('input',draw);draw();
})();
