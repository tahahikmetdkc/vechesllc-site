// Two-minute security self-check. Answers stay on the page.
{
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pick=(need,notes)=>{$('f-need').value=need;$('f-notes').value=notes};
const tween=(ms,f)=>{if(still)return f(1);const t0=performance.now(),s=()=>{const t=Math.min(1,(performance.now()-t0)/ms);f(1-(1-t)**3);if(t<1)requestAnimationFrame(s)};s()};
/* ---------- security self-check ---------- */
const QS=[['Identity','Does everyone sign in with multi-factor authentication?',5,'Turn on multi-factor sign-in, starting with email and administrators.'],['Backups','Have you restored a backup successfully in the last 90 days?',5,'Restore one important system from backup and record how long it takes.'],['Exposure','Do you know every service that is reachable from the internet?',4,'List every internet-facing service and close the ones nobody owns.'],['Endpoints','Is every laptop and server patched and monitored?',4,'Find the devices with no monitoring or late patches and cover them.'],['Email','Are SPF, DKIM and DMARC set up for your domain?',3,'Publish SPF, DKIM and DMARC, then review the reports.'],['Incidents','Would staff know who to call in the first hour of an incident?',3,'Write a one-page incident contact sheet and walk through it once.'],['VMware','Do you know your next VMware renewal cost and your options?',2,'Get the renewal terms in writing and compare renew, optimize and migrate.'],['AI use','Do staff have rules for putting work data into AI tools?',2,'List the AI tools in use and set rules for which data may go in.']];
const OP=['Yes','Partly','No','Not sure'],GV=[0,.5,1,.8];let ans=[1,3,2,1,0,2,3,2];
$('qs').innerHTML=QS.map((q,i)=>`<fieldset><legend>${q[1]}</legend><div class="opts">${OP.map((o,k)=>`<label><input type="radio" name="q${i}" id="q${i}-${k}" value="${k}"><span>${o}</span></label>`).join('')}</div></fieldset>`).join('');
let shown=QS.map(()=>0);
function radar(v){const cx=230,cy=195,R=122,pt=(i,r)=>{const a=i/8*2*Math.PI-Math.PI/2;return [cx+Math.cos(a)*r,cy+Math.sin(a)*r]},poly=f=>v.map((x,i)=>pt(i,f(x)).map(n=>n.toFixed(1)).join()).join(' ');
  $('radar').innerHTML=[1,.66,.33].map(k=>`<polygon points="${poly(()=>R*k)}" fill="none" stroke="#d2d2d7"/>`).join('')+v.map((_,i)=>{const [x,y]=pt(i,R);return `<path d="M${cx} ${cy}L${x} ${y}" stroke="#d2d2d7"/>`}).join('')+`<polygon points="${poly(x=>14+(R-14)*x)}" fill="#0a8f78" fill-opacity=".28" stroke="#0a8f78" stroke-width="3" stroke-linejoin="round"/>`+QS.map((q,i)=>{const [x,y]=pt(i,R+24);return `<text x="${x}" y="${y+5}" text-anchor="${Math.abs(x-cx)<9?'middle':x<cx?'end':'start'}" font-size="17" font-weight="600" fill="#1d1d1f">${q[0]}</text>`}).join('')}
let plan=[];
function check(){
  const g=ans.map(a=>GV[a]),from=[...shown];tween(400,t=>{shown=g.map((v,i)=>from[i]+(v-from[i])*t);radar(shown)});
  plan=QS.map((q,i)=>({q,s:g[i]*q[2],a:ans[i]})).filter(p=>p.s).sort((a,b)=>b.s-a.s).map((p,i)=>({...p,d:i<3?30:i<6?60:90}));
  const no=ans.filter(a=>a===3).length;
  $('verdict').textContent=!plan.length?'No gaps by your own account':`Start with ${plan[0].q[0]==='AI use'?'AI use':plan[0].q[0]==='VMware'?'VMware':plan[0].q[0].toLowerCase()}`;
  $('plan').innerHTML=plan.length?plan.map((p,i)=>`<li><b>${i&&plan[i-1].d===p.d?'':'Day '+p.d}</b><span>${p.a===3?'Find out first. ':''}${p.q[3]}</span></li>`).join(''):'<li><b>Next</b><span>Have someone independent check the evidence behind each yes.</span></li>'}
const setAns=()=>ans.forEach((a,i)=>$(`q${i}-${a}`).checked=true);
$('qs').addEventListener('change',e=>{ans[+e.target.name.slice(1)]=+e.target.value;check()});
$('sendplan').addEventListener('click',()=>pick('Security and Risk Assessment','My self-check\n'+plan.map(p=>`Day ${p.d}: ${p.q[0]} (${OP[p.a].toLowerCase()})`).join('\n')));

setAns();check();
}
