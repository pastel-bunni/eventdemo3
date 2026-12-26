const cards=[...document.querySelectorAll('li')];
const filters=document.querySelectorAll('[data-f]');
filters.forEach(b=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
  cards.forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f});
});
