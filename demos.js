// Working demos on made-up data. Each one reruns its calculation when a control moves.
{
const root=document.querySelector('.demo'),$=i=>document.getElementById('d-'+i),TAU=Math.PI*2;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const nrm=r=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(TAU*r());
const col=n=>{const e=document.createElement('i');e.style.color=`var(--${n})`;root.append(e);const c=getComputedStyle(e).color;e.remove();return c};
let C={},ctx,W,H;
const line=(p,c,w=2,d=[])=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(d);ctx.stroke();ctx.setLineDash([])};
const text=(s,x,y,c=C.mut,a='left',f='14px')=>{ctx.fillStyle=c;ctx.textAlign=a;ctx.font=`${f} -apple-system,"Segoe UI",Roboto,Arial,sans-serif`;ctx.fillText(s,x,y)};
const pct=x=>(x*100).toFixed(1)+'%';
// least squares by normal equations
function fit(X,y){const n=X[0].length,A=Array.from({length:n},(_,i)=>[...Array.from({length:n},(_,j)=>X.reduce((s,r)=>s+r[i]*r[j],0)+(i==j?1e-6:0)),X.reduce((s,r,k)=>s+r[i]*y[k],0)]);
 for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];for(let k=0;k<n;k++)if(k!=i){const f=A[k][i]/A[i][i];for(let j=i;j<=n;j++)A[k][j]-=f*A[i][j]}}return A.map((r,i)=>r[n]/r[i])}
// connected bright areas in an image
function blobs(m,w,h,min){const seen=new Uint8Array(w*h),out=[];for(let s=0;s<w*h;s++)if(m[s]&&!seen[s]){const q=[s];seen[s]=1;let n=0,x0=w,x1=0,y0=h,y1=0;while(q.length){const p=q.pop(),x=p%w,y=p/w|0;n++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const X=x+a,Y=y+b,k=Y*w+X;if(X>=0&&Y>=0&&X<w&&Y<h&&m[k]&&!seen[k]){seen[k]=1;q.push(k)}}}if(n>=min)out.push([x0,y0,x1,y1])}return out}
function blur(a,w,h,r){const b=new Float32Array(w*h),t=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0;for(let k=-r;k<=r;k++)if(x+k>=0&&x+k<w){s+=a[y*w+x+k];n++}t[y*w+x]=s/n}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0;for(let k=-r;k<=r;k++)if(y+k>=0&&y+k<h){s+=t[(y+k)*w+x];n++}b[y*w+x]=s/n}return b}
function picture(img,w,h,boxes,hit){const o=document.createElement('canvas');o.width=w;o.height=h;const c=o.getContext('2d'),d=c.createImageData(w,h);for(let i=0;i<w*h;i++){const v=Math.max(0,Math.min(255,img[i]*255));d.data.set([v,v,v,255],i*4)}c.putImageData(d,0,0);const s=Math.min(W/w,H/h),X=(W-w*s)/2,Y=(H-h*s)/2;ctx.imageSmoothingEnabled=false;ctx.drawImage(o,X,Y,w*s,h*s);boxes.forEach((b,i)=>{ctx.strokeStyle=hit[i]?'#3ddc97':'#ff7a50';ctx.lineWidth=2.5;ctx.strokeRect(X+(b[0]-2)*s,Y+(b[1]-2)*s,(b[2]-b[0]+5)*s,(b[3]-b[1]+5)*s)})}
const match=(bx,real)=>{const near=(b,p)=>p.some(q=>q[0]>=b[0]-3&&q[0]<=b[2]+3&&q[1]>=b[1]-3&&q[1]<=b[3]+3);const hit=bx.map(b=>near(b,real));return{hit,found:real.filter(p=>bx.some(b=>near(b,[p]))).length,wrong:hit.filter(x=>!x).length}};
const R=(id,n,a,b,s,v,f)=>({id,n,a,b,s,v,f:f||(x=>x)}),K=(id,n,v)=>({id,n,v,c:1});
const seen=(m,n)=>`Found ${m.found} of ${n}`;
const ALL=[
{id:'energy',n:'Building energy',t:'Predict next week\'s energy use',q:'A building\'s use depends on people and weather. Learn from past days, then predict the last four.',key:'Dark: measured. Green: predicted.',
 c:[R('d','Days to learn from',1,10,1,5),K('w','Use the weather forecast',false)],
 f(v){const r=rng(7),N=14*24,T=[],o=[],y=[];for(let h=0;h<N;h++){const hr=h%24,day=h/24|0;T.push(20+6*Math.sin((hr-9)/24*TAU)+(day>9?5:day*.35)+nrm(r)*.5);o.push(hr>7&&hr<19?1:.15);y.push(150+90*o[h]+9*Math.max(0,T[h]-18)+nrm(r)*7)}
  const X=h=>v.w?[1,o[h],Math.max(0,T[h]-18)]:[1,o[h]],s=240-v.d*24,ix=[...Array(v.d*24)].map((_,i)=>s+i),b=fit(ix.map(X),ix.map(h=>y[h])),P=h=>X(h).reduce((t,x,i)=>t+x*b[i],0);
  let e=0,u=0;const mx=400,xy=(h,a)=>[(h-144)/(N-144)*W,H-24-(a-100)/(mx-100)*(H-44)];for(let h=240;h<N;h++){e+=Math.abs(P(h)-y[h]);u+=y[h]}
  const q=[...Array(N-144)].map((_,i)=>144+i);line(q.map(h=>xy(h,y[h])),C.ink,1.8);line(q.slice(96).map(h=>xy(h,P(h))),C.a,2.6);const x0=xy(240,0)[0];line([[x0,10],[x0,H-20]],C.mut,1,[4,4]);text('Prediction starts',x0+8,18);
  return[pct(e/u)+' average error',v.w?'With the weather included, the hotter week is predicted well.':'The last four days are hotter, and this version can\'t see that. Turn on the weather.',e/u<.05]},
 how:'Fits a small model to past hours, then scores it only on days it has never seen.'},
{id:'spots',n:'Small spots in images',t:'Find small spots in a noisy image',q:'Six faint spots are hidden in the picture. Find them without too many false alarms.',key:'Green box: real spot. Orange box: false alarm.',
 c:[R('s','Sensitivity',1,10,1,6),K('b','Smooth the noise first',false)],
 f(v){const r=rng(21),w=170,h=80,a=new Float32Array(w*h),real=[[22,18],[58,60],[80,26],[112,54],[140,16],[152,66]];for(let i=0;i<w*h;i++)a[i]=.38+nrm(r)*.1;real.forEach(([x,y],k)=>{for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++)a[(y+j)*w+x+i]+=(.105+.012*k)*Math.exp(-(i*i+j*j)/9)});
  const z=v.b?blur(a,w,h,2):a,sd=v.b?.021:.1,m=z.map(x=>x>.38+sd*(6.2-v.s*.42)?1:0),bx=blobs(m,w,h,v.b?5:4),k=match(bx,real);picture(a,w,h,bx,k.hit);return[seen(k,6),k.wrong+' false alarm'+(k.wrong==1?'':'s')+'. '+(v.b?'Higher sensitivity finds more, but also flags more noise.':'The noise hides the spots. Turn on smoothing.'),k.found>=5&&k.wrong<2]},
 how:'Averages each point with its neighbors, then keeps bright areas big enough to be real. The same idea applies to particles, pinholes and contamination. This demo isn\'t for medical use.'},
{id:'surface',n:'Surface inspection',t:'Find scratches under uneven light',q:'Five scratches cross a metal sheet, but one side is lit more than the other.',key:'Green box: real scratch. Orange box: false alarm.',
 c:[R('s','Sensitivity',1,10,1,6),K('l','Correct the lighting',false)],
 f(v){const r=rng(5),w=170,h=80,a=new Float32Array(w*h),real=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[y*w+x]=.25+.5*x/w+nrm(r)*.018;for(const[x,y,dx,dy,n]of[[16,14,1,.5,22],[50,58,1,-.4,20],[78,14,.4,1,22],[106,60,1,.3,24],[138,20,1,.7,22]]){real.push([Math.round(x+dx*n/2),Math.round(y+dy*n/2)]);for(let k=0;k<n;k+=.5){const p=Math.round(y+dy*k)*w+Math.round(x+dx*k);a[p]=Math.min(a[p],.25+.5*(p%w)/w-.15)}}
  const g=blur(a,w,h,9),lim=.17-v.s*.012,m=a.map((x,i)=>(v.l?g[i]-x:.5-x)>lim?1:0),bx=blobs(m,w,h,6),k=match(bx,real);picture(a,w,h,bx,k.hit);const huge=bx.some(b=>(b[2]-b[0])*(b[3]-b[1])>2500);return[huge?'Shadow flagged as damage':seen(k,5),huge?'Without correction, the whole dark side looks like a defect.':k.wrong+' false alarms. Each point is compared with the area around it.',!huge&&k.found==5&&!k.wrong]},
 how:'Compares each point with its own surroundings, so shadows and glare stop looking like defects.'},
{id:'line',n:'Power line faults',t:'Hear a power line start to fail',q:'Damaged lines give off tiny pulses that hide in the normal wave.',key:'Top: raw signal. Bottom: normal wave removed. Orange: pulses counted.',
 c:[R('n','Damage on the line',0,20,1,12,x=>x+' pulses added'),R('t','Alarm level',2,10,.5,5)],
 f(v){const r=rng(11),N=1600,a=[];for(let i=0;i<N;i++)a.push(Math.sin(i/N*TAU*2)*20+nrm(r)*.8);const p=rng(99);for(let k=0;k<v.n;k++){const i=40+Math.floor(p()*(N-80)),z=(p()<.5?-1:1)*(4+p()*7);a[i]+=z;a[i+1]-=z*.5}
  const d=a.map((x,i)=>{let s=0,n=0;for(let k=-8;k<=8;k++)if(a[i+k]!==undefined&&Math.abs(k)>1){s+=a[i+k];n++}return x-s/n}),X=i=>i/N*W;line(a.map((x,i)=>[X(i),H*.25-x/30*H*.21]),C.ink,1.1);line(d.map((x,i)=>[X(i),H*.76-x/13*H*.2]),C.a,1);
  let c=0,last=-9;d.forEach((x,i)=>{if(Math.abs(x)>v.t){if(i-last>3){c++;ctx.beginPath();ctx.arc(X(i),H*.76-x/13*H*.2,5,0,TAU);ctx.strokeStyle=C.b;ctx.lineWidth=2;ctx.stroke()}last=i}});for(const s of[1,-1])line([[0,H*.76-s*v.t/13*H*.2],[W,H*.76-s*v.t/13*H*.2]],C.mut,1,[4,4]);
  return[c>4?'Send a crew: '+c+' pulses':c+' pulse'+(c==1?'':'s')+', looks healthy',`${v.n} were added. This demo raises an alarm at five or more.`,(c>4)==(v.n>4)]},
 how:'Subtracts the slow wave, then counts what is left above the alarm level.'},
{id:'pressure',n:'Pressure control',t:'Reach the pressure without overshooting',q:'Set how hard the controller reacts. Too soft is slow, too hard overshoots.',key:'Dashed: target. Green: actual pressure over 30 seconds.',btn:'Tune it for me',
 c:[R('p','Reaction strength',.2,6,.1,1,x=>(+x).toFixed(1)),R('i','Correction over time',0,3,.05,2,x=>(+x).toFixed(2))],
 sim(P,I){let y=0,s=0,o=[];const q=Array(8).fill(0);for(let k=0;k<600;k++){const e=20-y,u=Math.max(0,Math.min(60,P*e+I*s));if(u<60&&u>0||e<0)s+=e*.05;q.push(u);y+=.05*(q.shift()-y)/2.2;o.push(y)}const over=Math.max(0,Math.max(...o)-20)/20;let t=600;while(t&&Math.abs(o[t-1]-20)<.4)t--;return{o,over,t:t/20}},
 f(v){const s=this.sim(v.p,v.i),Y=a=>H-20-a/32*(H-34);line([[0,Y(20)],[W,Y(20)]],C.mut,1.5,[6,5]);text('Target 20 kPa',W-6,Y(20)-8,C.mut,'right');line(s.o.map((a,k)=>[k/600*W,Y(a)]),C.a,3);
  const set=s.t<30;return[set?`Steady in ${s.t.toFixed(1)} s`:'Never settles',`Overshoot: ${pct(s.over)}. The target band is 2% either side.`,set&&s.over<.05]},
 tune(){let b=[1e9];for(let p=.2;p<=6;p+=.2)for(let i=0;i<=3;i+=.05){const s=this.sim(p,i),z=s.t+(s.over>.02?s.over*200:0);if(z<b[0])b=[z,p,i]}return{p:+b[1].toFixed(1),i:+b[2].toFixed(2)}},
 how:'Simulates the system with its delay. The button tries about 1,800 settings and keeps the fastest one with little overshoot.'},
{id:'stock',n:'Stock planning',t:'Hold less stock without running out',q:'New stock takes 3 days to arrive. Choose how much spare stock to keep.',key:'Green: stock on hand. Orange: days with nothing left.',
 c:[R('s','Spare stock',0,120,5,10,x=>x+' units'),K('w','Plan for busy weekends',false)],
 f(v){const r=rng(31),N=180,dem=d=>30*(d%7>4?1.9:.8),q=[];let s=160,out=0,sum=0,pipe=[];const y=[];for(let d=0;d<N;d++){pipe=pipe.filter(o=>o[0]!=d||(s+=o[1],false));const x=Math.max(0,Math.round(dem(d)+nrm(r)*9));if(x>s)out++;s=Math.max(0,s-x);y.push(s);sum+=s;let need=0;for(let k=1;k<=4;k++)need+=v.w?dem(d+k):33.4;const on=s+pipe.reduce((a,o)=>a+o[1],0);if(on<need+v.s)pipe.push([d+3,Math.ceil(need+v.s-on)])}
  const mx=Math.max(...y,200),X=d=>d/N*W,Y=a=>H-14-a/mx*(H-30);ctx.fillStyle=C.b;y.forEach((a,d)=>{if(!a)ctx.fillRect(X(d),8,Math.max(3,W/N),H-22)});line(y.map((a,d)=>[X(d),Y(a)]),C.a,2.4);
  return[out+' day'+(out==1?'':'s')+' short',`Average stock: ${Math.round(sum/N)} units over 180 days. ${v.w?'Orders follow the weekly pattern.':'Every day is treated the same.'}`,out==0]},
 how:'Replays 180 days of orders, deliveries and demand, so you see the cost of each choice before making it.'},
{id:'risk',n:'Risk ranking',t:'Rank what will fail first',q:'200 made-up records, each with two measurements. Find the mix that best predicts who or what fails sooner.',key:'Share still running over time. Green: lower-risk half. Orange: higher-risk half.',btn:'Find the best mix',
 c:[R('w','Weight on the second measurement',0,100,5,0,x=>x+'%')],
 data(){if(this.z)return this.z;const r=rng(77);return this.z=[...Array(200)].map(()=>{const a=nrm(r),b=nrm(r),t=-Math.log(1-r())*24/Math.exp(.45*a+.95*b),c=12+r()*36;return{a,b,t:Math.min(t,c),e:t<=c}})},
 ci(w){const z=this.data(),s=z.map(p=>(1-w)*p.a+w*p.b);let n=0,g=0;for(let i=0;i<200;i++)if(z[i].e)for(let j=0;j<200;j++)if(z[j].t>z[i].t){n++;g+=s[i]>s[j]?1:s[i]==s[j]?.5:0}return g/n},
 f(v){const w=v.w/100,z=this.data(),s=z.map(p=>(1-w)*p.a+w*p.b),md=[...s].sort((a,b)=>a-b)[100],X=t=>48+t/48*(W-58),Y=p=>H-26-p*(H-44);for(const p of[0,.5,1]){line([[48,Y(p)],[W,Y(p)]],C.line,1);text(p*100+'%',42,Y(p)+5,C.mut,'right','13px')}text('48 months',W-4,H-6,C.mut,'right');
  for(const hi of[0,1]){const g=z.filter((_,i)=>(s[i]>=md)==!!hi).sort((a,b)=>a.t-b.t);let p=1,n=g.length;const o=[[X(0),Y(1)]];for(const q of g){if(q.e){o.push([X(q.t),Y(p)]);p*=1-1/n;o.push([X(q.t),Y(p)])}n--}line(o,hi?C.b:C.g,3)}
  const c=this.ci(w);return[pct(c)+' ranked correctly','A coin flip gets 50%. The wider the gap between the two lines, the better the ranking.',c>.72]},
 tune(){let b=[0,0];for(let w=0;w<=100;w+=5){const c=this.ci(w/100);if(c>b[0])b=[c,w]}return{w:b[1]}},
 how:'Compares every usable pair of records and checks which one the score ranked higher. It handles records where the failure hasn\'t happened yet. This demo isn\'t for medical use.'},
{id:'security',n:'Login security',t:'Spot stolen accounts in normal traffic',q:'Six of 400 logins are attackers. Your team can only review a few.',key:'Each dot is a login. Orange: sent for review. Ringed: a real attack.',
 c:[R('n','Logins your team can review',3,40,1,10),K('u','Compare each person with their own habits',false)],
 f(v){const r=rng(13),us=[...Array(20)].map((_,i)=>({h:7+r()*13,m:20+r()*(i%5==0?900:220)})),L=[];for(let i=0;i<394;i++){const u=i%20;L.push({u,h:us[u].h+nrm(r)*.8,m:Math.max(1,us[u].m*(1+nrm(r)*.15))})}for(const u of[1,3,7,9,12,16])L.push({u,h:us[u].h+(us[u].h>13?-1:1)*(4+r()*2),m:us[u].m*(1.8+r()*.8),x:1});
  const st=k=>{const n=k.length,a=q=>k.reduce((s,l)=>s+l[q],0)/n,z={};for(const q of['h','m']){const m=a(q),d=Math.sqrt(k.reduce((s,l)=>s+(l[q]-m)**2,0)/n)||1;z[q]=[m,d]}return z},all=st(L),by=us.map((_,u)=>st(L.filter(l=>l.u==u)));
  const sc=L.map(l=>{const z=v.u?by[l.u]:all;return Math.hypot((l.h-z.h[0])/z.h[1],(l.m-z.m[0])/z.m[1])}),cut=[...sc].sort((a,b)=>b-a)[v.n-1];let f=0;const X=h=>30+Math.max(0,Math.min(1,(h-2)/23))*(W-44),Y=m=>H-26-Math.min(1,m/1300)*(H-42);
  L.forEach((l,i)=>{const on=sc[i]>=cut;ctx.beginPath();ctx.arc(X(l.h),Y(l.m),on?5:3,0,TAU);ctx.fillStyle=on?C.b:C.mut;ctx.globalAlpha=on?1:.45;ctx.fill();ctx.globalAlpha=1;if(l.x){if(on)f++;ctx.beginPath();ctx.arc(X(l.h),Y(l.m),9,0,TAU);ctx.strokeStyle=C.ink;ctx.lineWidth=2;ctx.stroke()}});text('Time of day',W-4,H-6,C.mut,'right');text('Data downloaded',30,14);
  return[`Caught ${f} of 6`,v.u?'Unusual for this person stands out, even when it looks normal overall.':'Compared with everyone, the attacks look ordinary. Turn on personal habits.',f>=5]},
 how:'Learns what is normal for each person, then puts the most unusual logins first in the queue.'},
{id:'factory',n:'Production line',t:'Find the station causing bad parts',q:'Parts pass through eight stations. One is drifting and causes failures.',key:'Taller bar: readings differ more between good and bad parts.',
 c:[R('n','Parts checked',50,3000,50,100)],
 f(v){const r=rng(8),bad=[],good=[];for(let i=0;i<v.n;i++){const x=[...Array(8)].map(()=>nrm(r)),p=1/(1+Math.exp(3.1-1.05*x[4]));(r()<p?bad:good).push(x)}
  const mean=(g,k)=>g.reduce((s,x)=>s+x[k],0)/g.length,vr=(g,k,m)=>g.reduce((s,x)=>s+(x[k]-m)**2,0)/Math.max(1,g.length-1),z=[...Array(8)].map((_,k)=>{if(bad.length<2)return 0;const a=mean(bad,k),b=mean(good,k);return Math.abs(a-b)/Math.sqrt(vr(bad,k,a)/bad.length+vr(good,k,b)/good.length)});
  const lim=2.8,mx=Math.max(...z,5),top=z.indexOf(Math.max(...z)),bw=W/8,Y=a=>H-28-a/mx*(H-50);z.forEach((a,k)=>{ctx.fillStyle=k==top&&a>lim?C.b:C.a;ctx.globalAlpha=k==top?1:.45;ctx.fillRect(k*bw+bw*.18,Y(a),bw*.64,H-28-Y(a));ctx.globalAlpha=1;text(W<460?k+1:'Station '+(k+1),k*bw+bw/2,H-8,C.mut,'center',W<620?'12px':'14px')});line([[0,Y(lim)],[W,Y(lim)]],C.ink,1.2,[5,4]);text('Strong evidence',W-4,Y(lim)-7,C.ink,'right');
  const sure=z[top]>lim;return[sure?'Station '+(top+1):'Not enough evidence',`${bad.length} bad parts out of ${v.n}. ${sure?top==4?'This is the station that really drifts.':'This is the wrong station: chance alone can do this.':'Check more parts before stopping the line.'}`,sure&&top==4]},
 how:'Compares readings from good and bad parts at every station, and says so when there isn\'t enough data to blame one.'},
{id:'pipe',n:'Pipe sizing',t:'Choose the cheapest pipe that is safe',q:'Small pipes are cheap to buy but costly to pump through. The water must stay under a speed limit.',key:'10-year cost by size. Green: pipe. Grey: pumping. Faded: over the speed limit.',
 c:[R('q','Water flow',5,120,1,40,x=>x+' L/s'),R('e','Electricity price',.05,.4,.01,.15,x=>'$'+(+x).toFixed(2)+' per kWh')],
 f(v){const S=[80,100,125,150,200,250,300,350],q=v.q/1000,L=200,o=S.map(d=>{const D=d/1000,u=q/(Math.PI*D*D/4),f=.019*L/D*u*u/2*1000,kw=f*q/.7/1000;return{d,u,a:L*(18+.012*Math.pow(d,1.75)),b:kw*6000*10*v.e,ok:u<=2.5}}),ok=o.filter(x=>x.ok),best=ok.length?ok.reduce((a,b)=>a.a+a.b<=b.a+b.b?a:b):null,mx=Math.max(...ok.map(x=>x.a+x.b),1)*1.15,bw=W/8,h=a=>Math.min(1,a/mx)*(H-50);
  o.forEach((x,k)=>{const X=k*bw+bw*.18,w=bw*.64;ctx.globalAlpha=x.ok?1:.22;ctx.fillStyle=C.a;const A=h(x.a),T=h(x.a+x.b);ctx.fillRect(X,H-26-A,w,A);ctx.fillStyle=C.mut;ctx.fillRect(X,H-26-T,w,T-A);ctx.globalAlpha=1;if(x===best){ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.strokeRect(X-4,H-26-T-4,w+8,T+4)}text(x.d,k*bw+bw/2,H-8,x===best?C.ink:C.mut,'center','14px')});
  return[best?best.d+' mm pipe':'No size fits',best?`About $${Math.round((best.a+best.b)/100)/10}k over 10 years. Water speed is ${best.u.toFixed(2)} m/s, and the limit is 2.5.`:'Every size is over the speed limit.',!!best]},
 how:'Works out the friction, pumping power and cost for every size, rules out the unsafe ones, then picks the cheapest. Prices are examples for a 200 m pipe.'}];
const only=root.dataset.demos,D=only?only.split(',').map(i=>ALL.find(d=>d.id===i)):ALL;
const S=Object.fromEntries(D.map(d=>[d.id,Object.fromEntries(d.c.map(c=>[c.id,c.v]))]));let cur=D[0];
$('nav').innerHTML=D.map(d=>`<button data-i="${d.id}">${d.n}</button>`).join('');
function draw(){const cv=$('cv'),p=window.devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*p;cv.height=H*p;ctx=cv.getContext('2d');ctx.scale(p,p);for(const n of['ink','mut','line','a','b','g'])C[n]=col(n);const o=cur.f(S[cur.id]);$('big').textContent=o[0];$('big').className='dres '+(o[2]?'yes':'no');$('say').textContent=o[1];cv.setAttribute('aria-label',cur.t+'. '+o[0]+'. '+o[1])}
function show(id){cur=D.find(d=>d.id==id)||D[0];const v=S[cur.id];root.querySelectorAll('.pick button').forEach(b=>b.setAttribute('aria-current',b.dataset.i==cur.id));$('t').textContent=cur.t;$('q').textContent=cur.q;$('key').textContent=cur.key;$('how').textContent=cur.how;
 $('ct').innerHTML=cur.c.map(c=>c.c?`<div class="dc c"><label><input type="checkbox" id="d-c-${c.id}" ${v[c.id]?'checked':''}>${c.n}</label></div>`:`<div class="dc"><label for="d-c-${c.id}">${c.n}<output id="d-o-${c.id}">${c.f(v[c.id])}</output></label><input type="range" id="d-c-${c.id}" min="${c.a}" max="${c.b}" step="${c.s}" value="${v[c.id]}"></div>`).join('')+(cur.btn?`<button class="btn" id="d-tune">${cur.btn}</button>`:'');
 for(const c of cur.c)$('c-'+c.id).oninput=e=>{v[c.id]=c.c?e.target.checked:+e.target.value;if(!c.c)$('o-'+c.id).textContent=c.f(v[c.id]);draw();save()};if(cur.btn)$('tune').onclick=()=>{Object.assign(v,cur.tune());show(cur.id);save()};draw()}
const save=()=>{};
const own=!only,go=id=>{show(id);const n=$('nav'),b=n.querySelector('[aria-current=true]');if(n.scrollWidth>n.clientWidth)n.scrollLeft=b.offsetLeft-n.offsetLeft-16};
$('nav').onclick=e=>{const i=e.target.dataset.i;if(!i)return;go(i);if(own)history.replaceState(null,'','#'+i)};
if(own)addEventListener('hashchange',()=>go(location.hash.slice(1)));
go(own?location.hash.slice(1):'');new ResizeObserver(()=>draw()).observe($('cv'));
}
