function firstFriday(y,m){const d=new Date(y,m,1,17);d.setDate(1+(5-d.getDay()+7)%7);return d}
function tick(){
  const now=new Date();
  let n=firstFriday(now.getFullYear(),now.getMonth());
  if(now-n>6*36e5)n=firstFriday(now.getFullYear(),now.getMonth()+1);
  const s=Math.floor((n-now)/1000);
  document.getElementById('countdown').textContent=s<0?'We are open right now!':`${Math.floor(s/86400)}d ${Math.floor(s/3600)%24}h ${Math.floor(s/60)%60}m ${s%60}s to go`;
}
tick();setInterval(tick,1000);
