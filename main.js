function firstFriday(y,m){const d=new Date(y,m,1,17);d.setDate(1+(5-d.getDay()+7)%7);return d}
function tick(){
  const now=new Date();
  let n=firstFriday(now.getFullYear(),now.getMonth());
  if(now-n>6*36e5)n=firstFriday(now.getFullYear(),now.getMonth()+1);
  const s=Math.floor((n-now)/1000);
  const el=document.getElementById('countdown');
  if(s<0){el.textContent='We are open right now!';return}
  el.innerHTML='<small>Next market in</small>'+[[Math.floor(s/86400),'days'],[Math.floor(s/3600)%24,'hours'],[Math.floor(s/60)%60,'mins'],[s%60,'secs']].map(([v,l])=>`<span><strong>${v}</strong>${l}</span>`).join('');
}
tick();setInterval(tick,1000);
