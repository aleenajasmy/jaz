/* Bag: items are saved in the browser as [{id, q, size}] and shared by every page. */
const BAG={get(){let a=[];try{a=JSON.parse(localStorage.getItem('lune-bag'))||[]}catch(e){}return a.filter(x=>x&&Object.values(PRODUCTS).flat().some(p=>p.id===x.id))},
set(a){try{localStorage.setItem('lune-bag',JSON.stringify(a))}catch(e){}BAG.ui()},
add(id,q,size){const a=BAG.get(),i=a.find(x=>x.id===id&&x.size===size);i?i.q=Math.min(10,i.q+q):a.push({id,q,size});BAG.set(a)},
ui(){const n=document.getElementById('cartn');if(n)n.textContent=BAG.get().reduce((s,x)=>s+x.q,0)||''}};
BAG.ui();
