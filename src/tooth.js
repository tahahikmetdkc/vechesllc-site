import * as T from 'three';
// A lower molar made from curves. inset shrinks it into the coping and the prepared tooth.
const PI=Math.PI,cusps=[[-.46,.4,.3],[.1,.46,.29],[.55,.3,.2],[-.42,-.42,.26],[.4,-.42,.25]];
const ring=a=>{const c=Math.cos(a),s=Math.sin(a),n=2.7;return 1/Math.pow(Math.pow(Math.abs(c),n)+Math.pow(Math.abs(s),n),1/n)};
export function crown(n=150){const P=[],I=[],side=46,top=60,rows=side+top+1;
 for(let j=0;j<rows;j++)for(let i=0;i<=n;i++){const a=i/n*PI*2,k=ring(a);let r,y;
  if(j<=side){const t=j/side;r=.84+.2*Math.sin(Math.min(1,t*1.25)*PI*.5)-.17*Math.pow(t,5);y=t*.98-.05*Math.cos(a*2)*(1-t)*(1-t)}else{const s=1-(j-side)/top;r=.87*Math.pow(s,.92);y=.98}
  const x=Math.cos(a)*k*r*1.12,z=Math.sin(a)*k*r;
  let h=0;for(const [cx,cz,q] of cusps)h+=q*Math.exp(-(((x-cx)/.27)**2+((z-cz)/.25)**2));h-=.13*Math.exp(-((z/.075)**2))*Math.exp(-((x/.62)**4));h-=.09*Math.exp(-(((x+.17+z*.1)/.06)**2))*Math.exp(-((z/.6)**4));h-=.07*Math.exp(-(((x-.33)/.055)**2))*(z>0?1:.35);h-=.1*Math.exp(-((x*x+z*z)/.12));
  const w=j<=side?Math.pow(j/side,7):1;y+=h*w;P.push(x,y,z)}
 for(let j=0;j<rows-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();seam(g,n,rows);return g}
function seam(g,n,rows){const N=g.attributes.normal;for(let j=0;j<rows;j++){const a=j*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}}
// smooth cap: scale, height, open bottom. Used for the coping and the prepared tooth.
export function cap(s,h,n=110){const P=[],I=[],rows=56;for(let j=0;j<rows;j++){const t=j/(rows-1);for(let i=0;i<=n;i++){const a=i/n*PI*2,k=1+(ring(a)-1)*.75;let r,y;if(t<.6){const u=t/.6;r=s*(1-.13*u);y=u*h*.86}else{const u=(t-.6)/.4*PI/2;r=s*.87*(.72+.28*Math.cos(u))*(1-Math.max(0,(t-.8)/.2));y=h*(.86+.14*Math.sin(Math.min(1,u/1.1)*PI/2))-.05*Math.exp(-((r/.3)**2))}P.push(Math.cos(a)*k*r*1.12,y,Math.sin(a)*k*r)}}
 for(let j=0;j<rows-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();seam(g,n,rows);return g}
