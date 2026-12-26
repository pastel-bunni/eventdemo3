const cards=[...document.querySelectorAll('li')];
const filters=document.querySelectorAll('[data-f]');
filters.forEach(b=>b.onclick=()=>{
  filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
  cards.forEach(c=>{c.hidden=b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f});
});

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const flip=(c,delay=0)=>c.animate([{opacity:0,transform:'perspective(600px) rotateX(-80deg) translateY(40px)'},{opacity:1,transform:'none'}],{duration:600,delay,easing:'ease-out',fill:'backwards'});
  const seen=new IntersectionObserver(found=>found.filter(f=>f.isIntersecting).forEach((f,i)=>{flip(f.target,i*80);seen.unobserve(f.target)}),{threshold:.2});
  cards.forEach(c=>seen.observe(c));
  filters.forEach(b=>b.addEventListener('click',()=>cards.filter(c=>!c.hidden).forEach((c,i)=>flip(c,i*80))));
}
