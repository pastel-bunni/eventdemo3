const cards=[...document.querySelectorAll('li')];
const filters=document.querySelectorAll('[data-f]');
filters.forEach(b=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
  cards.forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f;c.classList.remove('picked')});
});
document.getElementById('pick').onclick=()=>{
  filters[0].click();
  const food=cards.filter(c=>c.dataset.c==='food');
  const choice=food[Math.floor(Math.random()*food.length)];
  choice.classList.add('picked');
  document.getElementById('result').textContent='Go to '+choice.querySelector('b').textContent+'!';
};
