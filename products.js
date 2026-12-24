// Filter products by goal, and carry the chosen product into the request.
{const G=document.getElementById('goals'),P=[...document.querySelectorAll('#prods article')];
G.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const x of G.children)x.setAttribute('aria-pressed',x===b);for(const p of P)p.hidden=b.dataset.g!=='all'&&p.dataset.g!==b.dataset.g});
document.getElementById('prods').addEventListener('click',e=>{const a=e.target.closest('[data-note]');if(a)document.getElementById('f-notes').value=`Product: ${a.dataset.note}\nWhat we use today: \n`})}
