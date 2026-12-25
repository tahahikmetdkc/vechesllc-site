// Will it pay for itself? Simple payback from the visitor's own numbers.
{
const v=i=>+document.getElementById('pb-'+i).value||0,o=document.getElementById('pb-o'),s=document.getElementById('pb-s'),usd=x=>'$'+Math.round(x).toLocaleString('en-US');
const run=()=>{const y=v('h')*v('w')*50-v('u'),m=v('c')/y*12,ok=y>0&&m<=60;o.className='dres '+(ok?'yes':'no');
  o.textContent=y<=0?'It won\u2019t pay back':m<1?'Pays back in under a month':m<24?`Pays back in ${Math.ceil(m)} months`:`Pays back in ${(m/12).toFixed(1)} years`;
  s.textContent=y<=0?'The upkeep costs more than the hours it saves.':`${usd(y)} saved a year after upkeep. ${ok?'Quality and safety gains come on top.':'That\u2019s slow. We\u2019d look for a cheaper fix first.'}`};
for(const i of 'chwu')document.getElementById('pb-'+i).addEventListener('input',run);run();
}
