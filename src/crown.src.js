// Live crown, coping and prepared tooth on /dental/ and the Dental tab.
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {crown,cap} from './tooth.js';
export function start(cv,labels){
 const R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),s=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,60),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;s.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.3;
 s.add(new T.HemisphereLight('#fff','#aab0c0',.8));const l=new T.DirectionalLight('#fff',1.3);l.position.set(-5,6.5,4);l.castShadow=true;Object.assign(l.shadow.camera,{left:-3,right:3,top:4,bottom:-3});l.shadow.mapSize.set(2048,2048);l.shadow.radius=4;l.shadow.normalBias=.03;s.add(l);
 const M=(c,r,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide}),g=new T.Group();s.add(g);
 const mats={zirconia:M('#f3efe4',.2),resin:M('#ead9b8',.4),metal:M('#e4e7ee',.24,.85)},add=(geo,m,y)=>{const o=new T.Mesh(geo,m);o.position.y=y;o.castShadow=o.receiveShadow=true;g.add(o);return o};
 add(new T.CylinderGeometry(1.5,1.56,.12,90),M('#ececf0',.7),-.24);add(new T.CylinderGeometry(1.08,1.32,.2,80),M('#f0aaa2',.45),-.09);
 const prep=add(cap(.74,.86),M('#e6d3aa',.5),0),cop=add(cap(.85,.95),mats.metal,0),top=add(crown(180),mats.zirconia,0);
 let open=.75,now=.75,kind='both',turn=.5,drag=null,on=true,last=0;
 const parts=[top,cop,prep],fit=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 const draw=()=>{const o=now;cop.visible=kind!=='crown';top.visible=kind!=='coping';cop.position.y=.02+o*1.0;top.position.y=(kind==='crown'?.03:.05)+o*(kind==='crown'?1.15:2.0);g.rotation.y=turn;const hi=kind==='both'?o*2:o*1.1,d=8.9+hi*1.15,z=Math.max(1,1.12/cam.aspect);cam.position.set(0,(4.9+hi*.62)*z,d*z);cam.lookAt(0,.42+hi*.5,0);R.render(s,cam);
  if(labels){const w=cv.clientWidth,h=cv.clientHeight,b=cv.getBoundingClientRect();labels.forEach((e,i)=>{const m=parts[i],v=new T.Vector3(0,m.position.y+(i?.45:.55),0).project(cam);e.hidden=!m.visible||(o<.3&&i>0);e.style.top=(1-(v.y+1)/2)*h+'px'})}};
 const tick=t=>{if(!on){last=0;return}requestAnimationFrame(tick);const dt=last?Math.min(.05,(t-last)/1000):0;last=t;if(!drag&&!still)turn+=dt*.32;now+=(open-now)*Math.min(1,still?1:dt*7);draw()};
 cv.addEventListener('pointerdown',e=>{drag=[e.clientX,turn];cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(drag){turn=drag[1]+(e.clientX-drag[0])*.011;if(still)draw()}});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
 new ResizeObserver(()=>{fit();draw()}).observe(cv);new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!on){on=true;requestAnimationFrame(tick)}else if(!v)on=false}).observe(cv);
 fit();requestAnimationFrame(tick);
 return{set(o){if(o.open!==undefined)open=o.open;if(o.kind)kind=o.kind;if(o.crown)top.material=mats[o.crown];if(o.coping)cop.material=mats[o.coping];if(still){now=open;draw()}}}}
