// Clash check on a sample pipe, duct and beam. Runs the real overlap test.
{
const $=i=>document.getElementById('p-'+i),first=()=>({h:3100,g:50,yaw:38,pit:24,q:[2,4,6,3],k:[310,45,22,18],end:4,panels:0,link:false,r:[2.24,9.96,1.098,0]});
let s=first();
// ---------- 3D
const over=(a,b)=>Math.min(...[0,1,2].map(i=>Math.min(a[1][i],b[1][i])-Math.max(a[0][i],b[0][i])));
const duct=[[0,1000,3000],[6000,1600,3400]],beam=[[0,4000,3600],[6000,4200,4000]];
const pipes=()=>[[[3000,0,s.h],[3150,3000,s.h+150]],[[3000,3000+s.g,s.h],[3150,5050,s.h+150]]];
const cut=(b,ax,n)=>Array.from({length:n},(_,i)=>{const l=[...b[0]],u=[...b[1]],w=(u[ax]-l[ax])/n;u[ax]=l[ax]+w*(i+1);l[ax]+=w*i;return[l,u,i==0,i==n-1]});
function draw(){
 const A=s.yaw*Math.PI/180,B=s.pit*Math.PI/180,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B),sb=Math.sin(B),K=.088;
 const P=p=>{const x=p[0]-3000,y=p[1]-2500,z=p[2]-3400,u=x*ca+y*sa,d=-x*sa+y*ca;return[350+u*K,222-(z*cb+d*sb)*K,d*cb-z*sb]};
 const F=[];
 const solid=(b,col,op,ax,line)=>{const[l,u]=b,N=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];
  for(const n of N){const a=n.findIndex(v=>v),pos=n[a]>0;if(a===ax&&((pos&&b[3]===false)||(!pos&&b[2]===false)))continue;
   const nd=(-n[0]*sa+n[1]*ca)*cb-n[2]*sb;if(nd>=0)continue;
   const o=[0,1,2].filter(i=>i!==a),v=[[0,0],[1,0],[1,1],[0,1]].map(c=>{const p=[];p[a]=pos?u[a]:l[a];p[o[0]]=c[0]?u[o[0]]:l[o[0]];p[o[1]]=c[1]?u[o[1]]:l[o[1]];return P(p)});
   const sh=a===2?1:a===1?.8:.62,c=col.map(x=>Math.round(x*sh));
   F.push([v.reduce((t,q)=>t+q[2],0)/4,`<polygon points="${v.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')}" fill="rgb(${c})" fill-opacity="${op}" stroke="${line||`rgb(${c})`}" stroke-width=".7"/>`])}};
 const ps=pipes(),hits=[];
 for(const p of ps){cut(p,1,16).forEach(b=>solid(b,[24,160,136],1,1));for(const o of[duct,beam])if(over(p,o)>0)hits.push([0,1].map(k=>[0,1,2].map(i=>k?Math.min(p[1][i],o[1][i]):Math.max(p[0][i],o[0][i]))))}
 cut(duct,0,14).forEach(b=>solid(b,[150,160,170],.34,0));cut(beam,0,14).forEach(b=>solid(b,[226,198,140],.9,0));
 F.sort((a,b)=>b[0]-a[0]);let out=F.map(f=>f[1]).join('');F.length=0;hits.forEach(b=>solid(b,[216,72,31],.95,-1,'#fff'));out+=F.sort((a,b)=>b[0]-a[0]).map(f=>f[1]).join('');
 const fs=Math.max(15,13*700/($('view').clientWidth||700)).toFixed(0);const T=(p,t,an)=>{const q=P(p);return`<text x="${Math.max(8,Math.min(692,q[0])).toFixed(0)}" y="${(q[1]-9).toFixed(0)}" text-anchor="${an||'middle'}" font-size="${fs}" font-weight="600" fill="#1d1d1f" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`};
 out+=T([900,1300,3400],'Duct')+T([900,4100,4000],'Beam')+T([3075,150,s.h+150],'Pipe');
 if(s.g)out+=T([3075,3000+s.g/2,s.h+150],'Gap');
 $('view').innerHTML=out+`<text x="686" y="428" text-anchor="end" font-size="${fs}" fill="#6e6e73">Drag to turn</text>`;
 $('ho').textContent=(s.h/1000).toFixed(2)+' m';$('go').textContent=s.g+' mm';
 const dz=o=>Math.max(...ps.map(p=>over(p,o))),clear=Math.max(s.h-3400,3000-(s.h+150));
 const li=(n,c,t)=>`<li><span>${n}</span><b class="${c}">${t}</b></li>`,d=dz(duct),b=dz(beam);
 $('c3').innerHTML=(d>2?li('Pipe and duct','no',`Clash, ${d} mm`):li('Pipe and duct','yes','Clear'))+(b>2?li('Pipe and beam','no',`Clash, ${b} mm`):li('Pipe and beam','yes','Clear'))
  +(clear>=50?li('50 mm clearance to duct','yes',`${clear} mm`):li('50 mm clearance to duct','no',`${Math.max(0,clear)} mm`))+(s.g>2?li('Pipe run','no','In 2 pieces'):li('Pipe run','yes','Connected'));
}
let drag;const V=$('view');
V.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,s.yaw,s.pit];V.setPointerCapture(e.pointerId)});
V.addEventListener('pointermove',e=>{if(!drag)return;s.yaw=drag[2]-(e.clientX-drag[0])*.4;s.pit=Math.max(5,Math.min(80,drag[3]+(e.clientY-drag[1])*.3));draw()});
for(const t of['pointerup','pointercancel'])V.addEventListener(t,()=>{drag=null});
$('h').oninput=e=>{s.h=+e.target.value;draw()};$('g').oninput=e=>{s.g=+e.target.value;draw()};
const set3=(h,g)=>{s.h=h;s.g=g;$('h').value=h;$('g').value=g;draw()};
$('fix3').onclick=()=>set3(2800,0);$('re3').onclick=()=>{s.yaw=38;s.pit=24;set3(3100,50)};
set3(3100,50);addEventListener('resize',draw);
}
