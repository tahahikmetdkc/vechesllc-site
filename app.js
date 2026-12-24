(()=>{
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
  const sec=document.getElementById('app'),btn=document.getElementById('install'),msg=document.getElementById('appmsg');
  const inApp=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(inApp){sec.hidden=true;document.querySelectorAll('a[href="#app"]').forEach(a=>a.hidden=true);return}
  let ask;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;btn.hidden=false});
  btn.addEventListener('click',async()=>{if(!ask)return;ask.prompt();const r=await ask.userChoice;ask=null;btn.hidden=true;msg.textContent=r.outcome==='accepted'?'Installing. Look for Veches with your other apps.':'No problem. You can add it later from your browser menu.'});
  addEventListener('appinstalled',()=>{btn.hidden=true;msg.textContent='Veches is installed. Look for it with your other apps.'});
})();
