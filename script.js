// Page helpers, the in-page Buzi explorer, the security self-check and the contact form.
{
const $=i=>document.getElementById(i), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const money=v=>v>=1e6?`$${(v/1e6).toFixed(v<1e7?2:1)}M`:`$${Math.round(v/1e3)}K`;
const pick=(need,notes)=>{ $('f-need').value=need; if(notes)$('f-notes').value=notes; };
for(const a of document.querySelectorAll('[data-need]:not(#sendplan)'))a.addEventListener('click',()=>pick(a.dataset.need));

/* links into the services menu open the right row */
const openRow=h=>{const d=h&&h.length>1&&document.getElementById(h.slice(1));if(d&&d.tagName==='DETAILS')d.open=true};
addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)openRow(a.getAttribute('href'))},true);addEventListener('hashchange',()=>openRow(location.hash));openRow(location.hash);

/* ---------- explorer ---------- */
const STATES=['Massachusetts','Rhode Island','New Hampshire','Vermont','Maine'], AB=['MA','RI','NH','VT','ME'];
const F=[['pot','People nearby'],['amen','Shops, services'],['open','Open land'],['hwy','Highway access'],['sub','Near a substation'],['val','Lower land price'],['flow','Commuter traffic'],['chg','Far from chargers']];
const USES={
  mf:{n:'apartments',w:[4,3,2,1,0,1,0,0],re:/apartment|multi-?family|housing|homes?\b|condo|residential/},
  rt:{n:'retail',w:[3,2,1,2,0,0,5,0],re:/retail|shops?\b|stores?\b|restaurant|cafe|mall/},
  wh:{n:'a warehouse',w:[1,0,3,5,0,2,0,0],re:/warehouse|industrial|logistics|distribution|factory/},
  dc:{n:'a data center',w:[0,0,3,1,5,2,0,0],re:/data ?cent(er|re)|server farm|hyperscale/},
  ev:{n:'EV charging',w:[0,2,0,1,0,0,5,4],re:/\bev\b|charg(er|ing)(?! *free)|electric (car|vehicle)/}};
const WANT=[[/cheap|afford|low(er)?[- ]cost|inexpensive|bargain/,5,'cheaper land'],[/highway|interstate|freeway/,3,'highway access'],[/substation|grid|near power|electricity|transmission/,4,'power nearby'],[/busy|traffic|commut/,6,'commuter traffic'],[/people|residents|customers|populat|dense/,0,'people nearby'],[/walkable|amenit|services|restaurants nearby/,1,'shops and services'],[/open land|big site|large|acre(s|age)\b|empty/,2,'open land'],[/no chargers|underserved|charging desert|far from charg/,7,'a gap in chargers']];
const EX=['Apartments near Worcester under $1M an acre','A data center near a substation','EV charging where commuters are underserved'];
let W=[...USES.mf.w], filt={st:-1,max:0,near:null}, D=null, sel=-1, saved=[], ranked=[], view={x:0,y:0,z:1}, home;
$('chips').innerHTML=EX.map((t,i)=>`<button type="button" id="ex${i}">${esc(t)}</button>`).join('');
$('sl').innerHTML=F.map(([k,n],i)=>`<label for="w${i}">${n}<input type="range" id="w${i}" min="0" max="5" step="1" value="${W[i]}"></label>`).join('');

const KX=Math.cos(44*Math.PI/180), KM=111;           // map units are degrees of latitude
const km=(i,x,y)=>Math.hypot(D.x[i]-x,D.y[i]-y)*KM;
const u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)), u16=s=>new Uint16Array(u8(s).buffer);
function decode(s){const o=[];let i=0,a=0,l=0;const d=()=>{let r=0,h=0,b;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<h;h+=5}while(b>=32);return r&1?~(r>>1):r>>1};while(i<s.length){a+=d();l+=d();o.push(l/2e3*KX,-a/2e3)}return o}
const price=i=>80000*50**(D.val[i]/100);
function good(k,v){ // each measure as 0..1, higher is better
  return k==='open'?v/100:k==='hwy'?Math.exp(-v/20):k==='sub'?Math.exp(-v/20):k==='val'?1-v/110:k==='chg'?Math.min(1,v/30):v/255}

async function load(){
  const r=await fetch('data/preview.json'); if(!r.ok)throw Error(r.status);
  const rd=r.body.getReader(), parts=[]; let got=0;
  for(;;){const {done,value}=await rd.read(); if(done)break; parts.push(value); got+=value.length; $('pc').textContent=(got/1e6).toFixed(1)+' MB'}
  const j=JSON.parse(await new Blob(parts).text()), [a0,a1,o0,o1]=j.box, la=u16(j.lat), lo=u16(j.lon), N=la.length;
  D={N,x:new Float32Array(N),y:new Float32Array(N),st:new Uint8Array(N),town:u16(j.town),towns:j.towns,roads:j.roads.map(([c,n,p])=>({c,n,p:decode(p)})),score:new Float32Array(N),ln:[],gate:new Float32Array(N)};
  for(const k of ['pot','amen','flow','open','hwy','sub','val','chg','flood','cons'])D[k]=u8(j[k]);
  D.ts=j.ts;D.free=[j.free[0]*KX,-j.free[1],j.free[2]];
  const da=u16(j.dla),dl=u16(j.dlo);D.dots=Float32Array.from({length:da.length*2},(_,i)=>i%2?-(a0+da[i>>1]/65535*(a1-a0)):(o0+dl[i>>1]/65535*(o1-o0))*KX);
  let c=0; j.n.forEach((n,s)=>{D.st.fill(s,c,c+=n)});
  for(let i=0;i<N;i++){D.x[i]=(o0+lo[i]/65535*(o1-o0))*KX;D.y[i]=-(a0+la[i]/65535*(a1-a0));
    D.gate[i]=Math.min(1,D.open[i]/15)*(1-.8*D.cons[i]/100)}
  for(const [k] of F){const t=Float32Array.from({length:256},(_,v)=>Math.log(Math.max(good(k,v),.02)));D.ln.push(t)}
}
function calc(){
  const S=D.score, sw=W.reduce((a,b)=>a+b,0)||1, on=F.map(([k],f)=>[D[k],D.ln[f],W[f]/sw]).filter(a=>a[2]), dry=$('dry').checked; let m=1e-9;
  for(let i=0;i<D.N;i++){let l=0;for(const [v,t,w] of on)l+=w*t[v[i]];let s=Math.exp(l)*D.gate[i];if(D.flood[i])s*=.5;S[i]=s;if(s>m)m=s}
  for(let i=0;i<D.N;i++)S[i]=S[i]/m*100;
  D.ok=i=>(filt.st<0||D.st[i]===filt.st)&&(!filt.max||price(i)<=filt.max)&&!(dry&&D.flood[i])&&(!filt.near||km(i,filt.near[0],filt.near[1])<=30);
}
function best(n,gap){ // highest scores that pass the filters, spaced apart
  const B=Array.from({length:101},()=>[]); for(let i=0;i<D.N;i++)if(D.score[i]>5&&D.ok(i))B[D.score[i]|0].push(i);
  const o=[]; for(let b=100;b>=0&&o.length<n;b--){B[b].sort((p,q)=>D.score[q]-D.score[p]);for(const i of B[b]){if(o.every(k=>km(i,D.x[k],D.y[k])>=gap)){o.push(i);if(o.length>=n)break}}}
  return o}
const place=i=>`Near ${esc(D.towns[D.town[i]][2])}, ${AB[D.st[i]]}`;

/* drawing: WebGL points for cells, 2D overlay for roads, towns and pins */
let gl,pr,bufA,bufB,cv,ox,wd=0,ht=0,dpr=1,mix=1,colA,colB;
function initGL(){
  cv=$('gl');ox=$('ov').getContext('2d');gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});if(!gl)return;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(pr,o)};pr=gl.createProgram();
  sh(gl.VERTEX_SHADER,`attribute vec2 p;attribute float a,b;uniform vec2 c,r;uniform float z,m,s;varying float v;void main(){v=mix(a,b,m);gl_Position=vec4((p-c)*z*2./r*vec2(1,-1),0,1);gl_PointSize=s;}`);
  sh(gl.FRAGMENT_SHADER,`precision highp float;varying float v;uniform float s;void main(){vec2 q=abs(gl_PointCoord-.5);if(s>5.&&q.x*.866+q.y*.5>.433)discard;
    vec3 c=v<.55?mix(vec3(.035,.13,.13),vec3(0.,.55,.36),v/.55):v<.78?mix(vec3(0.,.55,.36),vec3(.29,.84,.59),(v-.55)/.23):mix(vec3(.29,.84,.59),vec3(1.,.95,.66),(v-.78)/.22);gl_FragColor=vec4(v<.004?vec3(.03,.09,.11):c,1.);}`);
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));gl=null;return}gl.useProgram(pr);
  const at=(n,sz,d)=>{const b=gl.createBuffer(),l=gl.getAttribLocation(pr,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,sz===2?gl.FLOAT:gl.UNSIGNED_BYTE,sz===1,0,0);return b};
  const M=D.dots.length/2,P=new Float32Array((D.N+M)*2);for(let i=0;i<M;i++){P[2*(D.N+i)]=D.dots[2*i]+53;P[2*(D.N+i)+1]=D.dots[2*i+1]+44}  // dots mark land in the full map
  for(let i=0;i<D.N;i++){P[2*i]=D.x[i]+53;P[2*i+1]=D.y[i]+44}  // offset keeps float precision
  at('p',2,P);colA=new Uint8Array(D.N+M).fill(70,D.N);colB=colA.slice();bufA=at('a',1,colA);bufB=at('b',1,colB);
}
function size(){dpr=Math.min(2,devicePixelRatio||1);const r=$('map').getBoundingClientRect();wd=r.width;ht=r.height;for(const c of [$('gl'),$('ov')]){c.width=wd*dpr;c.height=ht*dpr}
  const cx=(-73.75-66.9)/2*KX,cy=-(41.05+47.5)/2;const z=Math.min(wd/(6.9*KX),ht/6.5);if(!home||view.z===home.z)view={x:cx,y:cy,z};home={x:cx,y:cy,z}}
const sx=x=>(x-view.x)*view.z+wd/2, sy=y=>(y-view.y)*view.z+ht/2;
function draw(){
  if(!D||!wd)return;
  if(gl){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.016,.078,.1,1);gl.clear(gl.COLOR_BUFFER_BIT);const u=n=>gl.getUniformLocation(pr,n),s=Math.max(1.6,view.z*1.06/KM)*dpr;
    gl.uniform2f(u('c'),view.x+53,view.y+44);gl.uniform2f(u('r'),wd,ht);gl.uniform1f(u('z'),view.z);gl.uniform1f(u('m'),mix);gl.uniform1f(u('s'),s);gl.drawArrays(gl.POINTS,0,D.N+D.dots.length/2)}
  const g=ox;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,wd,ht);
  const k=view.z/home.z;g.strokeStyle='#fff';g.lineJoin='round';
  for(const r of D.roads){if(k<2&&r.c<3)continue;g.globalAlpha=k<2?.45:.7;g.lineWidth=Math.min(3,.5+r.c*.18*Math.sqrt(k));g.beginPath();for(let i=0;i<r.p.length;i+=2)g[i?'lineTo':'moveTo'](sx(r.p[i]),sy(r.p[i+1]));g.stroke()}
  g.globalAlpha=1;g.lineWidth=2;g.setLineDash([7,6]);g.beginPath();g.arc(sx(D.free[0]),sy(D.free[1]),D.free[2]/KM*view.z,0,7);g.stroke();g.setLineDash([]);g.textAlign='center';g.lineWidth=4;g.strokeStyle='#04141a';const put=[];
  const pins=sel>=0&&!ranked.includes(sel)?[...ranked,sel]:ranked;
  for(const i of pins)put.push([sx(D.x[i])-20,sy(D.y[i])-36,40,44]);
  g.font='600 14px Archivo,sans-serif';
  for(const t of D.big){const X=sx(t[0]*KX),Y=sy(-t[1]);if(X<30||Y<16||X>wd-30||Y>ht-40)continue;const w=g.measureText(t[2]).width+14,b=[X-w/2,Y-11,w,20];if(put.length>pins.length+Math.min(26,9*k)||put.some(q=>b[0]<q[0]+q[2]&&q[0]<b[0]+w&&b[1]<q[1]+q[3]&&q[1]<b[1]+20))continue;put.push(b);g.strokeText(t[2],X,Y+5);g.fillStyle='#fff';g.fillText(t[2],X,Y+5)}
  pins.forEach((i,n)=>{const X=sx(D.x[i]),Y=sy(D.y[i]),on=i===sel;g.fillStyle=on?'#ff6b3d':'#fff';g.beginPath();g.moveTo(X,Y);g.lineTo(X-11,Y-16);g.arc(X,Y-21,13,Math.PI*.8,Math.PI*.2);g.closePath();g.fill();g.fillStyle='#071a20';g.font='800 14px Manrope,sans-serif';g.fillText(ranked.includes(i)?ranked.indexOf(i)+1:'•',X,Y-16)});
}
let raf=0;const ask=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};
function tween(ms,f,end){if(still){f(1);draw();end&&end();return}const t0=performance.now();const s=()=>{const t=Math.min(1,(performance.now()-t0)/ms);f(1-(1-t)**3);draw();if(t<1)requestAnimationFrame(s);else end&&end()};s()}
let fl=0;function fly(x,y,z){const a={...view},me=++fl;z=Math.min(home.z*40,Math.max(home.z,z));tween(700,t=>{if(me!==fl)return;view={x:a.x+(x-a.x)*t,y:a.y+(y-a.y)*t,z:a.z*(z/a.z)**t}})}
function frame(){ // fit the filtered area
  if(filt.near)return fly(filt.near[0],filt.near[1],Math.min(wd,ht)/(70/KM));
  fly(D.free[0],D.free[1],freeZ())}
const freeZ=()=>Math.min(wd,ht)/(2.25*D.free[2]/KM);
let mt=0;function refresh(){
  calc();ranked=best(8,filt.near?4:6);
  if(gl){colA.set(colB);const hi=ranked.length?D.score[ranked[0]]:100;for(let i=0;i<D.N;i++)colB[i]=D.ok(i)?Math.max(2,Math.round(255*(D.score[i]/hi)**1.35)):0; // brightest = best place that passes the filters
    
    gl.bindBuffer(gl.ARRAY_BUFFER,bufA);gl.bufferSubData(gl.ARRAY_BUFFER,0,colA);gl.bindBuffer(gl.ARRAY_BUFFER,bufB);gl.bufferSubData(gl.ARRAY_BUFFER,0,colB);const me=++mt;tween(450,t=>{if(me===mt)mix=t})}
  sel>=0?detail():list();ask()}

/* side panel */
const FULL='Full map access';
const upsell=t=>`<div class="full"><b>${t}</b><p>The free map covers 30 km around Worcester. Full access covers all 199,914 places in five states, with every detail.</p><button class="btn" data-act="full">Get full access</button></div>`;
let want='';
function locked(name){want=name;sel=-1;ranked=[];ask();$('side').innerHTML=`<button class="back" data-act="back">← Free Worcester map</button><h2>${esc(name)} is in the full map</h2><p>Full access shows you, for every place there:</p><ul class="gets"><li>Its score for your use, and why</li><li>Modeled land price per acre</li><li>Distance to substations, highways and chargers</li><li>Traffic and flood checks</li><li>Better options nearby</li></ul>${upsell('Unlock '+esc(name))}`}
function list(){
  let tip='';if(filt.max&&ranked.length){const cap=filt.max;filt.max=0;const [o]=best(1,1);filt.max=cap;if(o!==undefined&&D.score[o]>D.score[ranked[0]]+8)tip=`<button class="better" data-act="cap" data-v="${price(o)}">Your price limit is costing you ${Math.round(D.score[o]-D.score[ranked[0]])} points. At ${money(price(o))} an acre, ${place(o).replace('Near','near')} scores ${Math.round(D.score[o])}. Raise the limit</button>`}
  $('side').innerHTML=ranked.length?`<h2>Best matches</h2><p>Choose one, or click anywhere on the map.</p>${tip}<ol class="rank">${ranked.map((i,n)=>`<li><button data-i="${i}"><i>${n+1}</i><span>${place(i)}<small>${money(price(i))} an acre, modeled</small></span><b>${Math.round(D.score[i])}</b></button></li>`).join('')}</ol>${savedHtml()}<p>Scores run from 0 to 100 against places in the free area, so they can differ in the full map. They come from open data and models, so use them to choose where to look, not as an appraisal or investment advice.</p>${upsell('Looking somewhere else?')}`:`<h2>Nothing here fits all of that</h2><p>Raise the price limit or allow places that need a flood check.</p>${upsell('Or search all five states')}`}
const savedHtml=()=>saved.length?`<h3>Your shortlist</h3><ol class="rank">${saved.map(i=>`<li><button data-i="${i}"><i>★</i><span>${place(i)}<small>${money(price(i))} an acre, modeled</small></span><b>${Math.round(D.score[i])}</b></button></li>`).join('')}</ol><div class="row"><button class="btn" data-act="send">Send shortlist to Veches</button></div>`:'';
const TB=[10,15,20,30,45,70,100,150];
function road(i){let m=1,o=null;for(const r of D.roads)for(let p=0;p<r.p.length;p+=2){const d=km(i,r.p[p],r.p[p+1]);if(d<1&&(!o||r.c>o.c)){m=d;o=r}}return o}
const dist=(v,cap,s=1)=>v>=cap?`Over ${Math.floor(cap*s)} km`:`${(v*s).toFixed(1)} km`;
const GOOD=['many people within reach','plenty of shops and services','open land','close to a highway','close to a substation','lower modeled land price','heavy commuter traffic','a real gap in chargers'],BAD=['few people within reach','few shops and services','little open land','far from a highway','far from a substation','expensive land','little commuter traffic','chargers already close by'];
function detail(){
  const i=sel,s=D.score[i],p=F.map(([k],f)=>[f,good(k,D[k][i])]).filter(a=>W[a[0]]);
  let n=0,b=0;for(let k=0;k<D.N;k++)if(D.st[k]===D.st[i]){n++;if(D.score[k]>s)b++}
  const topPc=Math.max(1,Math.ceil(b/n*100)),up=[...p].sort((a,c)=>c[1]*W[c[0]]-a[1]*W[a[0]]).filter(a=>a[1]>=.55).slice(0,2),dn=[...p].sort((a,c)=>(1-c[1])*W[c[0]]-(1-a[1])*W[a[0]]).filter(a=>a[1]<.45)[0];
  let alt=-1;for(let k=0;k<D.N;k++)if(D.st[k]===D.st[i]&&!D.flood[k]&&D.score[k]>s+5&&(alt<0||D.score[k]>D.score[alt])&&km(k,D.x[i],D.y[i])<15)alt=k;
  const word=s>=80?'Strong fit':s>=60?'Worth a look':s>=35?'Mixed fit':'Weak fit',r=road(i);
  const say=(up.length?`It has ${up.map(a=>GOOD[a[0]]).join(' and ')}. `:'Nothing you chose stands out here. ')+(dn?`What holds it back: ${BAD[dn[0]]}.`:'No clear weak spot in what you chose.');
  const lock=D.cons[i]>40?' Much of it is protected land or water.':D.open[i]<15?' Most of it is already built on.':'';
  const ang=(Math.atan2(D.x[alt]-D.x[i],-(D.y[alt]-D.y[i]))*180/Math.PI+360)%360,dir=['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(ang/45)%8];
  $('side').innerHTML=`<button class="back" data-act="back">← Best matches</button><h2>${place(i)}</h2><div class="big"><b>${Math.round(s)}</b><span><strong>${word}</strong><br>Top ${topPc}% of the free area</span></div><p>${say}${lock}</p>
  ${alt>=0?`<button class="better" data-i="${alt}">Better nearby: ${Math.round(D.score[alt])}, about ${Math.round(km(alt,D.x[i],D.y[i]))} km ${dir}. Go there</button>`:'<p><b>Nothing in the free area within 15 km beats it by more than 5 points.</b></p>'}
  <h3>How it scores on what you chose</h3><div class="why">${p.map(([f,v])=>`<div class="${v<.45?'lo':''}"><span>${F[f][1]}</span><u style="--v:${Math.round(v*100)}%"></u></div>`).join('')}</div>
  <h3>What we know</h3><dl class="facts"><div><dt>Land price, modeled</dt><dd>${money(price(i))} an acre</dd></div><div><dt>Nearest substation</dt><dd>${dist(D.sub[i],255,.1)}</dd></div><div><dt>Highway</dt><dd>${dist(D.hwy[i],255,.2)}</dd></div><div><dt>Nearest mapped charger</dt><dd>${dist(D.chg[i],255,.5)}</dd></div><div><dt>Busiest road within 1 km</dt><dd>${r?`${esc(r.n||'Major road')}, ${TB[r.c]}K${r.c<7?'–'+TB[r.c+1]+'K':'+'} vehicles a day`:'Under 15K a day'}</dd></div><div><dt>Flood check</dt><dd>${D.flood[i]?'Needed':'Not flagged'}</dd></div></dl>
  <div class="row"><button class="btn" data-act="order">Order a report</button><button class="btn ghost" data-act="save">${saved.includes(i)?'Remove':'Save'}</button></div>${savedHtml()}`}
const line=i=>`${place(i).replace(/&#(\d+);/g,(_,c)=>String.fromCharCode(c))}: score ${Math.round(D.score[i])}, ${(-D.y[i]).toFixed(4)}, ${(D.x[i]/KX).toFixed(4)}`;
const prio=()=>'My priorities: '+F.map((f,i)=>W[i]?`${f[1].toLowerCase()} ${W[i]}/5`:'').filter(Boolean).join(', ');
const go=()=>$('contact').scrollIntoView({behavior:still?'auto':'smooth'});
function choose(i,move){sel=i;detail();$('side').scrollTop=0;if(move)fly(D.x[i],D.y[i],Math.max(view.z,home.z*5));else ask();if(innerWidth<=820&&move)$('map').scrollIntoView({behavior:still?'auto':'smooth',block:'start'})}
$('side').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.act;
  if(b.dataset.i)return choose(+b.dataset.i,true);
  if(a==='cap'){filt.max=Math.ceil(b.dataset.v/1e4)*1e4;$('heard').textContent=`Price limit raised to ${money(filt.max)} an acre.`;refresh()}
  if(a==='full'){pick(FULL,`I’d like full access to the Buzi map.${want?`\nPlace I’m interested in: ${want}`:''}\n${prio()}`);go()}
  if(a==='far'){window.vechesRegions.show(b.dataset.v);$('coverage').scrollIntoView({behavior:still?'auto':'smooth'})}
  if(a==='back'){sel=-1;want='';refresh();frame()}
  if(a==='save'){saved=saved.includes(sel)?saved.filter(x=>x!==sel):[...saved,sel].slice(-5);detail()}
  if(a==='order'){pick('Buzi site intelligence',`Site report request\n${line(sel)}\n${prio()}`);go()}
  if(a==='send'){pick('Buzi site intelligence',`My shortlist\n${saved.map(line).join('\n')}\n${prio()}`);go()}});

/* plain-words reader: rules, no server */
function read(raw){
  const t=raw.toLowerCase(),heard=[],nf={st:-1,max:0,near:null};let w=null;
  let use=Object.values(USES).find(u=>u===USES.dc&&u.re.test(t))||Object.values(USES).find(u=>u.re.test(t));
  if(use){w=[...use.w];heard.push(use.n)}
  const wants=WANT.filter(([re])=>re.test(t));if(wants.length){w=w||[0,0,1,0,0,0,0,0];for(const [,f,n] of wants){w[f]=5;heard.push(n)}}
  STATES.forEach((s,i)=>{if(t.includes(s.toLowerCase())||new RegExp(`\\b${AB[i]}\\b`).test(raw))nf.st=i});
  const m=t.match(/(?:under|below|less than|max(?:imum)?|up to)\s*\$?\s*([\d.,]*\d)\s*(k|m|thousand|million)?\b/);
  if(m){let v=parseFloat(m[1].replace(/,/g,''));v*=/^m/.test(m[2]||'')?1e6:m[2]?1e3:v<20?1e6:v<5000?1e3:1;nf.max=v}
  let T=null;for(const c of D.towns){const n=c[2].toLowerCase();if(n.length<4||!t.includes(n))continue;if(!new RegExp(`(near|in|around|by|at|close to|outside) (the )?${n.replace(/[^a-z ]/g,'.')}\\b`).test(t)||STATES.some(s=>s.toLowerCase()===n))continue;
    const st=stateOf(c);if(nf.st>=0&&st!==nf.st)continue;if(!T||n.length>T[2].length||n.length===T[2].length&&c[3]>T[3])T=c}
  if(T){nf.near=[T[0]*KX,-T[1]];heard.push(`within 30 km of ${T[2]}`)}
  if(nf.st>=0)heard.push(STATES[nf.st]);if(nf.max)heard.push(`up to ${money(nf.max)} an acre`);
  const far=!T&&nf.st<0&&(/\bCT\b/.test(raw)?'Connecticut':window.vechesRegions?.names.filter(n=>new RegExp(`\\b${n.toLowerCase()}\\b`).test(t)).sort((a,b)=>b.length-a.length)[0]);
  if(far){$('heard').textContent=`We build ${far} on request.`;sel=-1;$('side').innerHTML=`<button class="back" data-act="back">← Free Worcester map</button><h2>${esc(far)} is built when you ask</h2><p>Tell us the area and what you want to build there. We’ll reply with a scope, a price and a date.</p><div class="row"><button class="btn" data-act="far" data-v="${esc(far)}">See it on the coverage map</button></div>`;return}
  if(!heard.length){$('heard').textContent='I didn’t catch a use, a place or a priority there. Try “warehouse near a highway”.';return}
  const out=T&&Math.hypot(nf.near[0]-D.free[0],nf.near[1]-D.free[1])*KM>D.free[2]?`${T[2]}, ${AB[stateOf(T)]||''}`.replace(/, $/,''):nf.st>0&&!T?STATES[nf.st]:'';
  want='';if(w)W=w;filt=out?{st:-1,max:nf.max,near:null}:nf;sel=-1;W.forEach((v,i)=>$('w'+i).value=v);$('heard').textContent=`Looking for: ${heard.join(', ')}.`;refresh();
  if(!out)return frame();
  locked(out);if(T)fly(T[0]*KX,-T[1],freeZ());else fly(home.x,home.y,home.z)}
const stateOf=c=>D.ts[D.towns.indexOf(c)]??-1;
$('dcgo').addEventListener('click',()=>{$('q').value='A data center with cheap land';if(D)$('askf').requestSubmit()});
$('askf').addEventListener('submit',e=>{e.preventDefault();if(D&&$('q').value.trim()){read($('q').value);if(innerWidth<=820)$('map').scrollIntoView({behavior:still?'auto':'smooth'})}});
EX.forEach((t,i)=>$('ex'+i).addEventListener('click',()=>{$('q').value=t;$('askf').requestSubmit()}));
F.forEach((_,i)=>$('w'+i).addEventListener('input',e=>{W[i]=+e.target.value;if(D)refresh()}));
$('dry').addEventListener('change',()=>D&&refresh());

/* pan, pinch, zoom, click */
const ptr=new Map();let moved=0,armed=false;
const zoomAt=(f,X=wd/2,Y=ht/2)=>{fl++;const z=Math.min(home.z*40,Math.max(home.z*.9,view.z*f)),wx=view.x+(X-wd/2)/view.z,wy=view.y+(Y-ht/2)/view.z;view={x:wx-(X-wd/2)/z,y:wy-(Y-ht/2)/z,z};ask()};
const O=$('ov'),at=e=>{const r=O.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
O.addEventListener('pointerdown',e=>{if(!D)return;ptr.set(e.pointerId,at(e));if(ptr.size===1)moved=0;armed=true;O.setPointerCapture(e.pointerId)});
O.addEventListener('pointermove',e=>{const a=ptr.get(e.pointerId);if(!a)return;const b=at(e);moved+=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(ptr.size===2){const o=[...ptr].find(q=>q[0]!==e.pointerId)[1];zoomAt(Math.hypot(b[0]-o[0],b[1]-o[1])/Math.max(1,Math.hypot(a[0]-o[0],a[1]-o[1])),(b[0]+o[0])/2,(b[1]+o[1])/2)}
  else if(moved>4){fl++;view.x-=(b[0]-a[0])/view.z;view.y-=(b[1]-a[1])/view.z;ask()}ptr.set(e.pointerId,b)});
const end=e=>{const one=ptr.size===1,h=ptr.delete(e.pointerId);if(!h||!one||e.type!=='pointerup'||moved>6)return;const [X,Y]=at(e);
  for(const i of ranked)if(Math.hypot(sx(D.x[i])-X,sy(D.y[i])-21-Y)<18)return choose(i,false);
  const wx=view.x+(X-wd/2)/view.z,wy=view.y+(Y-ht/2)/view.z;let b=-1,m=9;for(let i=0;i<D.N;i++){const d=km(i,wx,wy);if(d<m){m=d;b=i}}if(b>=0&&m<Math.max(1.5,8/view.z*KM))return choose(b,false);
  if(Math.hypot(wx-D.free[0],wy-D.free[1])*KM<=D.free[2])return;
  let t=null,q=25;for(const c of D.towns){const d=Math.hypot(c[0]*KX-wx,-c[1]-wy)*KM;if(d<q){q=d;t=c}}if(t)locked(`${t[2]}${stateOf(t)<0?'':', '+AB[stateOf(t)]}`)};
O.addEventListener('pointerup',end);O.addEventListener('pointercancel',end);
O.addEventListener('pointerleave',()=>{if(!ptr.size)armed=false});
O.addEventListener('wheel',e=>{if(!D||!(armed||e.ctrlKey))return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),...at(e))},{passive:false});
O.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!D)return;if(d){e.preventDefault();view.x+=d[0]*60/view.z;view.y+=d[1]*60/view.z;ask()}if(e.key==='+'||e.key==='=')zoomAt(1.5);if(e.key==='-')zoomAt(1/1.5)});
$('zi').addEventListener('click',()=>D&&zoomAt(1.7));$('zo').addEventListener('click',()=>D&&zoomAt(1/1.7));$('zr').addEventListener('click',()=>D&&fly(home.x,home.y,home.z));
$('side').innerHTML='<h2>Best matches</h2><p>The ranking appears here once the map has loaded.</p>';
if(innerWidth<=820)$('tune').open=false;
function start(d){
  load().then(()=>{D.big=D.towns.filter(t=>t[3]>=9000).sort((a,b)=>b[3]-a[3]);initGL();size();
    if(d.W){W=d.W;filt=d.filt;saved=d.saved;sel=d.sel;W.forEach((v,i)=>$('w'+i).value=v);$('q').value=d.q}
    view={x:D.free[0],y:D.free[1],z:freeZ()};refresh();if(filt.near)frame();
    if(gl)$('load').classList.add('off');else $('load').hidden=true;
    const ro=new ResizeObserver(()=>{size();draw()});ro.observe($('map'));document.fonts?.ready.then(ask)}).catch(e=>{console.error(e);$('load').querySelector('p').textContent='The map data didn’t load. Reload the page to try again.'})}

/* ---------- security self-check ---------- */
const QS=[['Identity','Does everyone sign in with multi-factor authentication?',5,'Turn on multi-factor sign-in, starting with email and administrators.'],['Backups','Have you restored a backup successfully in the last 90 days?',5,'Restore one important system from backup and record how long it takes.'],['Exposure','Do you know every service that is reachable from the internet?',4,'List every internet-facing service and close the ones nobody owns.'],['Endpoints','Is every laptop and server patched and monitored?',4,'Find the devices with no monitoring or late patches and cover them.'],['Email','Are SPF, DKIM and DMARC set up for your domain?',3,'Publish SPF, DKIM and DMARC, then review the reports.'],['Incidents','Would staff know who to call in the first hour of an incident?',3,'Write a one-page incident contact sheet and walk through it once.'],['VMware','Do you know your next VMware renewal cost and your options?',2,'Get the renewal terms in writing and compare renew, optimize and migrate.'],['AI use','Do staff have rules for putting work data into AI tools?',2,'List the AI tools in use and set rules for which data may go in.']];
const OP=['Yes','Partly','No','Not sure'],GV=[0,.5,1,.8];let ans=[1,3,2,1,0,2,3,2];
$('qs').innerHTML=QS.map((q,i)=>`<fieldset><legend>${q[1]}</legend><div class="opts">${OP.map((o,k)=>`<label><input type="radio" name="q${i}" id="q${i}-${k}" value="${k}"><span>${o}</span></label>`).join('')}</div></fieldset>`).join('');
let shown=QS.map(()=>0);
function radar(v){const cx=230,cy=195,R=122,pt=(i,r)=>{const a=i/8*2*Math.PI-Math.PI/2;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]},poly=f=>v.map((x,i)=>pt(i,f(x)).map(n=>n.toFixed(1)).join()).join(' ');
  $('radar').innerHTML=[1,.66,.33].map(k=>`<polygon points="${poly(()=>R*k)}" fill="none" stroke="#b9c6c0"/>`).join('')+v.map((_,i)=>{const [x,y]=pt(i,R);return `<path d="M${cx} ${cy}L${x} ${y}" stroke="#b9c6c0"/>`}).join('')+`<polygon points="${poly(x=>14+(R-14)*x)}" fill="#ff6b3d" fill-opacity=".55" stroke="#ff6b3d" stroke-width="3" stroke-linejoin="round"/>`+QS.map((q,i)=>{const [x,y]=pt(i,R+24);return `<text x="${x}" y="${y+5}" text-anchor="${Math.abs(x-cx)<9?'middle':x<cx?'end':'start'}" font-size="17" font-weight="700" font-family="DM Sans,sans-serif" fill="#071a20">${q[0]}</text>`}).join('')}
let plan=[];
function check(){
  const g=ans.map(a=>GV[a]),from=[...shown];tween(still?0:400,t=>{shown=g.map((v,i)=>from[i]+(v-from[i])*t);radar(shown)});
  plan=QS.map((q,i)=>({q,s:g[i]*q[2],a:ans[i]})).filter(p=>p.s).sort((a,b)=>b.s-a.s).map((p,i)=>({...p,d:i<3?30:i<6?60:90}));
  const no=ans.filter(a=>a===3).length;
  $('verdict').textContent=!plan.length?'No gaps by your own account':`Start with ${plan[0].q[0]==='AI use'?'AI use':plan[0].q[0]==='VMware'?'VMware':plan[0].q[0].toLowerCase()}`;
  $('plan').innerHTML=plan.length?plan.map((p,i)=>`<li><b>${i&&plan[i-1].d===p.d?'':'Day '+p.d}</b><span>${p.a===3?'Find out first. ':''}${p.q[3]}</span></li>`).join(''):'<li><b>Next</b><span>Have someone independent check the evidence behind each yes.</span></li>'}
const setAns=()=>ans.forEach((a,i)=>$(`q${i}-${a}`).checked=true);
$('qs').addEventListener('change',e=>{ans[+e.target.name.slice(1)]=+e.target.value;check()});
$('sendplan').addEventListener('click',()=>pick('Security and Risk Assessment','My self-check\n'+plan.map(p=>`Day ${p.d}: ${p.q[0]} (${OP[p.a].toLowerCase()})`).join('\n')));

/* ---------- GridRelay demo ---------- */
const relay=[...$('relay').children];let rt=0;
function run(ok){const me=++rt;$('kept').textContent='Working…';relay.forEach(l=>l.classList.add('dim'));relay.forEach((l,i)=>setTimeout(()=>{if(me!==rt)return;l.classList.remove('dim');if(i===3)$('kept').textContent=ok?'The review finished. It keeps the reviewed version.':'The review stopped early. It restores the saved first version.'},still?0:450*(i+1)))}
$('ok').addEventListener('click',()=>run(true));$('cut').addEventListener('click',()=>run(false));

/* ---------- contact ---------- */
$('lead').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),n=$('note'),b=`Name: ${d.get('name')}\nOrganization: ${d.get('organization')}\nEmail: ${d.get('email')}\nInterest: ${d.get('need')}\n\n${d.get('notes')}`;
  const u=`mailto:info@vechesllc.com?subject=${encodeURIComponent('Website request: '+d.get('need'))}&body=${encodeURIComponent(b)}`,a=document.createElement('a');a.href=u;a.textContent='Open it again';
  n.replaceChildren('Your request is ready in your email app. Press send there to finish. ',a);location.href=u});

/* keep a visitor's work when the preview reloads */
const CF=['f-name','f-org','f-email','f-need','f-notes'],hot=window.claude?.hot;
hot?.snapshot?.(()=>({line:window.vechesLine?.get(),W,filt,saved,sel,q:$('q').value,ans,c:CF.map(i=>$(i).value)}));
const boot=d=>{setTimeout(()=>window.vechesLine?.set(d.line));if(d.ans)ans=d.ans;d.c?.forEach((v,i)=>$(CF[i]).value=v);setAns();check();start(d)};
hot?.ready?hot.ready(boot):boot(hot?.data??{});
}
