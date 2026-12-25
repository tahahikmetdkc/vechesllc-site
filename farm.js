// Farm planners: soil water, weeds and recalls. Runs in the page. Nothing is sent.
{
const $=i=>document.getElementById(i),v=i=>+$('x-'+i).value,out=(i,t)=>$('x-'+i+'-o').textContent=t,num=x=>Math.round(x).toLocaleString('en-US'),usd=x=>'$'+num(x>=10000?Math.round(x/100)*100:x),day=d=>d+(d===1?' day':' days');
const big=(i,t,ok,s)=>{const b=$(i+'-big');b.textContent=t;b.className='dres '+(ok?'yes':'no');$(i+'-say').textContent=s};
const S={crop:'corn',soil:'loam',records:'lot'};
for(const k in S)for(const b of document.querySelectorAll(`button[data-${k}]`))b.addEventListener('click',()=>{S[k]=b.dataset[k];document.querySelectorAll(`button[data-${k}]`).forEach(x=>x.setAttribute('aria-pressed',x===b));run()});

/* water: roots (ft), crop factor and the share of water it can lose before it suffers (FAO-56 mid-season style values) */
const CROP={corn:[3,1.2,.5,'corn'],soy:[2.5,1.15,.5,'soybeans'],hay:[4,1.15,.5,'alfalfa'],veg:[1.5,1.05,.35,'vegetables'],tree:[4,.95,.5,'orchard']},HOLD={sand:.9,loam:2,clay:1.8},HOT=[0,.15,.22,.32],SKY=['','Cool','Warm','Hot'];
function water(){const [root,kc,lose,name]=CROP[S.crop],cap=root*HOLD[S.soil],low=cap*(1-lose),use=HOT[v('heat')]*kc,rain=v('rain')/10,ac=v('acre');
  out('soil',v('soil')+'% of full');out('rain',rain.toFixed(1)+' in');out('heat',SKY[v('heat')]);out('acre',num(ac)+' acres');
  const wet=d=>d<7?rain/7:0,start=cap*v('soil')/100;
  /* the plan: just before the crop would suffer, put on up to an inch */
  let w=start,first=-1,tot=0,times=0;const P=[[w]],A=[];
  for(let d=0;d<14;d++){if(w-use+wet(d)<low){const add=Math.min(1,cap-w);if(first<0)first=d;tot+=add;times++;A.push([d,add]);w+=add;P[d].push(w)}w=Math.max(0,Math.min(cap,w-use+wet(d)));P.push([w])}
  /* the habit: an inch every week, needed or not */
  let h=start,short=false;for(let d=0;d<14;d++){if(d%7===0)h=Math.min(cap,h+.85);h=Math.min(cap,h-use+wet(d));if(h<low)short=true}
  const X=d=>56+d*58.5,Y=q=>222-q/cap*188;let path='',area='';P.forEach((q,d)=>{q.forEach((z,i)=>{path+=(path?'L':'M')+X(d).toFixed(1)+' '+Y(z).toFixed(1)})});area=path+`L${X(14)} 222L${X(0)} 222Z`;
  $('w-svg').innerHTML=`<rect class="full1" x="56" y="34" width="819" height="188" rx="12"/><path class="wet" d="${area}"/><path class="wl" d="${path}"/><path class="low" d="M56 ${Y(low)}H875"/><text x="866" y="${Y(low)+21}" text-anchor="end">Crop starts to suffer</text>`+A.map(([d,a])=>`<g class="drop"><path d="M${X(d)} 5c7 9 11 14 11 20a11 11 0 0 1-22 0c0-6 4-11 11-20Z"/></g>`).join('')+[0,7,14].map(d=>`<text x="${X(d)}" y="250" text-anchor="${d?d===14?'end':'middle':'start'}">${d?'Day '+d:'Today'}</text>`).join('');
  const gal=tot/.85*ac*27154,fix=2/.85*ac*27154;
  const G=x=>x>=1e6?(x/1e6).toFixed(1)+' million gallons':num(Math.round(x/1000)*1000)+' gallons';
  const habit=short?'An inch every week would leave this crop short.':gal<fix*.95?`Two weeks take ${G(fix-gal)} less than an inch every week.`:'That\u2019s about an inch a week, but on the right days.';
  if(first<0)big('w','Skip it for 2 weeks',true,`An inch every week would pour on ${G(fix)} this crop doesn\u2019t need yet.`);
  else big('w',first?`Water in ${day(first)}`:'Water today',first>0,`Put on ${(A[0][1]/.85).toFixed(1)} inches, about ${G(A[0][1]/.85*ac*27154)}. ${times>1?`Then ${times===2?'once':times-1+' times'} more within two weeks. `:''}${habit}`)}

/* weeds: patches grow from fixed seeds, so the same slider always shows the same field */
const NX=45,NY=17,cell=[];{let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,C=Array.from({length:9},()=>[rnd()*NX,rnd()*NY,1.6+rnd()*3.2]);for(let y=0;y<NY;y++)for(let x=0;x<NX;x++)cell.push([x,y,Math.max(...C.map(([a,b,r])=>1-Math.hypot(x-a,(y-b)*1.1)/(r*4)))+rnd()*.34])}const rank=[...cell].sort((a,b)=>b[2]-a[2]);rank.forEach((c,i)=>c[3]=i/cell.length);const at=new Map(cell.map(c=>[c[0]+','+c[1],c]));
function weeds(){const p=v('weed')/100,ac=v('gacre'),cost=v('gcost'),n=v('pass');out('weed',v('weed')+'%');out('gacre',num(ac)+' acres');out('gcost','$'+cost);out('pass',n);
  let t=0;const R=cell.map(c=>{const w=c[3]<p,near=w||[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>(at.get((c[0]+a)+','+(c[1]+b))||[0,0,0,1])[3]<p);t+=near;return `<rect class="${w?'w':near?'n':'c'}" x="${c[0]*20+1.5}" y="${c[1]*20+1.5}" width="17" height="17" rx="4"/>`}).join('');$('g-svg').innerHTML=R;
  const f=t/cell.length,save=(1-f)*ac*cost*n-ac*n*3;
  save>0&&f<.75?big('g',`${usd(save)} saved a year`,true,`Treat ${Math.round(f*100)}% of the field, with a safety edge around each patch. We set aside $3 an acre to fly and map it.`):big('g','Spray it all this time',false,`Weeds and their safety edge cover ${Math.round(f*100)}% of the field, so mapping won\u2019t pay.`)}

/* recall: what comes back depends on how small a lot you can name */
function recall(){const a=v('box'),lot=Math.min(v('lotn'),a),d=v('late'),val=v('val');out('box',num(a));out('lotn',num(v('lotn')));out('late',day(d));out('val','$'+val);
  const all=a*d,back=S.records==='none'?all:S.records==='day'?a:lot,N=360,k=Math.max(1,Math.round(back/all*N)),per=Math.max(1,Math.round(all/N));let o='';for(let i=0;i<N;i++){const x=i%40,y=Math.floor(i/40);o+=`<rect class="${i<k?'bad':'n'}" x="${x*22.5+3}" y="${y*28+6}" width="17" height="20" rx="4"/>`}$('r-svg').innerHTML=o;
  big('r',`Pull ${num(back)} boxes`,S.records==='lot',S.records==='none'?`Nobody can say which boxes are safe, so all ${num(all)} come back. That\u2019s ${usd(all*val)}.`:`${usd(back*val)} comes back, not ${usd(all*val)}. ${S.records==='day'&&lot<a?`Smaller lots would cut it to ${num(lot)} boxes.`:'The rest stays on sale.'}`)}
const run=()=>{water();weeds();recall()};document.querySelectorAll('#tools input[type=range]').forEach(i=>i.addEventListener('input',run));run();
}
