import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,ShadowMaterial,PlaneGeometry,CylinderGeometry,BoxGeometry,HemisphereLight,DirectionalLight,CanvasTexture,SRGBColorSpace,Raycaster,Vector2,Vector3,Plane,PCFShadowMap,CatmullRomCurve3,TubeGeometry,RepeatWrapping} from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const TAU=Math.PI*2,L1=2.05,L2=1.95,SX=.42,SY=1.42,TOOL=.86,BW=1.12,BH=.82;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;

export function start(cv,items,go){
  const R=new WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sc=new Scene(),cam=new PerspectiveCamera(27,1,.1,80);
  const M=(c,r=.55,m=0)=>new MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const orange=M('#e4e5e9',.34),ink=M('#2a2a2e',.45,.15),steel=M('#c9cace',.3,.5),rubber=M('#1d1d1f',.85);
  sc.add(new HemisphereLight('#ffffff','#d5d6dc',1.9));
  const sun=new DirectionalLight('#ffffff',2.5);sun.position.set(-4.5,9,6);sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-6,right:9,top:7,bottom:-6,near:1,far:26});sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.normalBias=.03;sc.add(sun);
  const add=(p,g,m,x=0,y=0,z=0)=>{const o=new Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const cyl=(p,r1,r2,h,m,x,y,z,side)=>{const o=add(p,new CylinderGeometry(r1,r2,h,48),m,x,y,z);if(side)o.rotation.x=Math.PI/2;return o};
  const fl=new Mesh(new PlaneGeometry(80,80),new ShadowMaterial({color:'#000000',opacity:.13}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);

  // robot
  cyl(sc,1.02,1.12,.16,ink,0,.08,0);cyl(sc,.78,.9,.42,ink,0,.36,0);
  for(let i=0;i<8;i++)cyl(sc,.055,.055,.06,steel,Math.cos(i*TAU/8)*.95,.18,Math.sin(i*TAU/8)*.95);
  const turret=new Group();sc.add(turret);
  cyl(turret,.68,.74,.36,orange,0,.74,0);add(turret,new RoundedBoxGeometry(1.05,.86,.62,5,.16),orange,.12,1.18,0);
  add(turret,new RoundedBoxGeometry(.62,.62,.5,4,.12),ink,-.5,1.12,0);
  const lower=new Group();lower.position.set(SX,SY,0);turret.add(lower);
  const joint=(p,r,w)=>{cyl(p,r,r,w,orange,0,0,0,1);cyl(p,r*.66,r*.66,w+.07,ink,0,0,0,1);cyl(p,r*.2,r*.2,w+.12,steel,0,0,0,1)};
  joint(lower,.44,.86);
  for(const z of[-.3,.3])add(lower,new RoundedBoxGeometry(L1,.42,.17,4,.08),orange,L1/2,0,z);
  add(lower,new RoundedBoxGeometry(L1*.62,.24,.46,4,.08),ink,L1/2,0,0);
  const fore=new Group();fore.position.x=L1;lower.add(fore);joint(fore,.37,.8);
  add(fore,new RoundedBoxGeometry(.72,.62,.44,4,.14),orange,-.18,.12,0);
  add(fore,new RoundedBoxGeometry(L2-.3,.34,.34,4,.12),orange,L2/2+.1,.04,0);
  cyl(fore,.2,.2,.3,ink,L2-.34,.04,0).rotation.z=Math.PI/2;
  const hose=new CatmullRomCurve3([new Vector3(-.4,.4,.1),new Vector3(.1,.72,.16),new Vector3(.9,.5,.2),new Vector3(1.5,.42,.16),new Vector3(L2,.22,.05)]);
  add(fore,new TubeGeometry(hose,40,.05,10),rubber);
  const wrist=new Group();wrist.position.x=L2;fore.add(wrist);joint(wrist,.22,.44);
  cyl(wrist,.15,.17,.34,orange,0,-.28,0);cyl(wrist,.2,.2,.08,steel,0,-.48,0);
  add(wrist,new RoundedBoxGeometry(.82,.1,.6,3,.04),ink,0,-.57,0);
  const cups=[];for(const x of[-.28,.28])for(const z of[-.18,.18]){cyl(wrist,.035,.035,.12,steel,x,-.67,z);cups.push(cyl(wrist,.07,.12,.13,rubber,x,-.79,z))}

  const pose={a:2.2,r:1.9,y:3.1};
  const setPose=()=>{const dx=pose.r-SX;let dy=pose.y+TOOL-SY;const d=clamp(Math.hypot(dx,dy),.6,L1+L2-.02);
    const s=Math.atan2(dy,dx)+Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),e=-(Math.PI-Math.acos(clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1)));
    turret.rotation.y=pose.a;lower.rotation.z=s;fore.rotation.z=e;wrist.rotation.z=-(s+e)};

  // belt
  const bt=document.createElement('canvas');bt.width=64;bt.height=64;{const g=bt.getContext('2d');g.fillStyle='#3a3a3e';g.fillRect(0,0,64,64);g.fillStyle='#4a4a4f';g.fillRect(0,0,5,64)}
  const btx=new CanvasTexture(bt);btx.wrapS=btx.wrapT=RepeatWrapping;btx.repeat.set(26,1);btx.colorSpace=SRGBColorSpace;
  const BZ=-1.15,BX=2.05,BY=.62;
  const belt=add(sc,new BoxGeometry(18,.14,1.35),new MeshStandardMaterial({map:btx,roughness:.9}),BX+8.3,BY-.07,BZ);belt.castShadow=true;
  for(const z of[-.74,.74])add(sc,new BoxGeometry(18,.2,.1),orange,BX+8.3,BY-.08,BZ+z);
  cyl(sc,.12,.12,1.35,steel,BX-.72,BY-.09,BZ,1);
  for(let i=0;i<7;i++)for(const z of[-.6,.6])add(sc,new BoxGeometry(.12,BY-.14,.12),ink,BX-.2+i*2.4,(BY-.14)/2,BZ+z);

  // crates
  const face=(t,bg,fg,w,h)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);
    g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const ls=t.split('\n');let s=132;g.font=`800 ${s}px Archivo,sans-serif`;
    const mw=Math.max(...ls.map(l=>g.measureText(l).width));s=Math.min(132,s*430/mw);g.font=`800 ${s}px Archivo,sans-serif`;
    ls.forEach((l,i)=>g.fillText(l,c.width/2,c.height/2+(i-(ls.length-1)/2)*s*.98));
    const x=new CanvasTexture(c);x.colorSpace=SRGBColorSpace;x.anisotropy=8;return new MeshStandardMaterial({map:x,roughness:.8})};
  const tones=Array(5).fill(['#0c9c83','#0c9c83']);
  const crates=items.map((it,i)=>{const [bg,fg]=tones[i%5],a=[-3.44,-2.5,-1.86,-1.12,-.36][i],r=[3.4,3.0,2.75,3.0,3.25][i];
    const side=M(bg,.8),g=new Group(),b=new Mesh(new BoxGeometry(BW,BH,BW),[side,side,face(it.label,bg,fg,1,1),side,face(it.label,bg,fg,BW,BH),side]);
    b.castShadow=b.receiveShadow=true;b.position.y=BH/2;g.add(b);
    const x=Math.cos(a)*r,z=-Math.sin(a)*r;g.position.set(x,0,z);g.rotation.y=[.14,.06,0,-.07,-.16][i];sc.add(g);b.userData.i=i;
    return{g,b,a,r,x,z,ry:g.rotation.y,it,lift:0,state:'floor'}});

  // layout
  let W=0,H=0;const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||(w===W&&h===H))return;W=w;H=h;R.setSize(w,h,false);cam.aspect=w/h;
    const wide=w>900,k=wide?1:clamp(1.42/(w/h),1,1.3);cam.position.set(0,5.6*k,14.2*k);cam.lookAt(0,wide?1.55:1.7,0);
    if(wide)cam.setViewOffset(w,h,-w*.2,h*.045,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix();dirty=true};

  let dirty=true,job=null,hover=-1,seen=true,aim=null,intro=calm?1:0,last=0;
  const rest={a:-1.35,r:2.3,y:2.35},from0={...pose};
  if(calm){Object.assign(pose,rest)}
  const ptr=new Vector2(),ray=new Raycaster(),ground=new Plane(new Vector3(0,1,0),-1),hit=new Vector3();
  const at=e=>{const b=cv.getBoundingClientRect();ptr.set((e.clientX-b.left)/b.width*2-1,-((e.clientY-b.top)/b.height*2-1));ray.setFromCamera(ptr,cam);
    const h=ray.intersectObjects(crates.filter(c=>c.state==='floor').map(c=>c.b))[0];return h?h.object.userData.i:-1};
  const setHover=i=>{if(i!==hover){hover=i;cv.style.cursor=i<0?'':'pointer';items.forEach((it,n)=>it.el.classList.toggle('on',n===i));dirty=true}};
  cv.addEventListener('pointermove',e=>{if(job)return;setHover(at(e));if(e.pointerType==='mouse'&&!calm&&ray.ray.intersectPlane(ground,hit)){
    let a=Math.atan2(-hit.z,hit.x);if(a>.35)a=a>1.9?a-TAU:.35;aim={a:clamp(a,-3.5,.35),r:clamp(Math.hypot(hit.x,hit.z),1.9,3.3),y:1.75};dirty=true}});
  cv.addEventListener('pointerleave',()=>{if(!job){setHover(-1);aim=null;dirty=true}});
  cv.addEventListener('click',e=>{const i=at(e);if(i>=0)pick(i)});
  items.forEach((it,i)=>{it.el.addEventListener('pointerenter',()=>{if(!job){setHover(i);const c=crates[i];aim={a:c.a,r:c.r,y:1.5};dirty=true}});it.el.addEventListener('pointerleave',()=>{if(!job){setHover(-1);aim=null;dirty=true}})});

  const beltA=Math.atan2(-BZ,BX+.55)*1,beltR=Math.hypot(BX+.55,BZ);
  function pick(i){
    const c=crates[i];
    if(calm||!seen||job||c.state!=='floor'){const t=job?.c;go(items[i]);if(!job)return;job.quiet=true;return}
    setHover(-1);aim=null;
    const up=2.35,t=[{a:pose.a,r:pose.r,y:pose.y,d:0}];
    t.push({a:c.a,r:c.r,y:BH+.55,d:.62},{a:c.a,r:c.r,y:BH,d:.24,grab:1},{a:c.a,r:c.r,y:up,d:.42},{a:beltA,r:beltR,y:up,d:.72},{a:beltA,r:beltR,y:BY+BH,d:.34,drop:1},{a:beltA,r:beltR,y:up-.2,d:.4,end:1});
    job={c,i,t,n:1,k:0};dirty=true;
  }
  const seg=(dt)=>{const j=job,p=j.t[j.n-1],q=j.t[j.n];j.k=Math.min(1,j.k+dt/q.d);const e=ease(j.k);
    pose.a=mix(p.a,q.a,e);pose.r=mix(p.r,q.r,e);pose.y=mix(p.y,q.y,e);
    if(j.held){const c=j.c;c.g.position.set(Math.cos(pose.a)*pose.r,pose.y-BH,-Math.sin(pose.a)*pose.r)}
    if(j.k===1){if(q.grab)j.held=true,j.c.state='held';if(q.drop){j.held=false;j.c.state='belt';if(!j.quiet)go(items[j.i])}
      if(q.end){job=null;return}j.n++;j.k=0}};
  function frame(now){
    requestAnimationFrame(frame);const dt=Math.min(.04,(now-last)/1000||.016);last=now;if(!seen)return;size();
    let move=dirty;dirty=false;
    if(intro<1){intro=Math.min(1,intro+dt/1.5);const e=ease(intro);for(const k in pose)pose[k]=mix(from0[k],rest[k],e);move=true}
    else if(job){seg(dt);move=true}
    else{const g=aim||rest,f=1-Math.exp(-dt*5);for(const k in pose){const d=g[k]-pose[k];if(Math.abs(d)>.002){pose[k]+=d*f;move=true}}}
    let run=false;
    crates.forEach((c,i)=>{const L=hover===i&&c.state==='floor'?.16:0;if(Math.abs(L-c.lift)>.002){c.lift+=(L-c.lift)*Math.min(1,dt*12);move=true}
      if(c.state==='floor')c.g.position.y=c.lift;
      if(c.state==='belt'){c.g.position.x+=dt*2.3;run=true;if(c.g.position.x>13){c.state='back';c.g.position.set(c.x,6.4,c.z);c.v=0}}
      if(c.state==='back'){c.v+=dt*16;c.g.position.y-=c.v*dt;run=true;if(c.g.position.y<=0){c.g.position.y=0;c.state='floor';c.lift=0}}});
    if(run){btx.offset.x-=dt*2.3*26/18;move=true}
    if(!move)return;setPose();R.render(sc,cam);
  }
  new IntersectionObserver(e=>{seen=e[0].isIntersecting;dirty=true}).observe(cv);
  addEventListener('resize',()=>{dirty=true});
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();cv.hidden=true});
  requestAnimationFrame(frame);
  if(!calm)setInterval(()=>{if(seen&&!job&&!aim&&hover<0&&intro>=1&&!document.hidden){const f=crates.map((c,i)=>i).filter(i=>crates[i].state==='floor');if(f.length)pick(f[Math.random()*f.length|0])}},1500);
  return{pick};
}
