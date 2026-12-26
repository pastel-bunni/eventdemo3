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

const sky=document.querySelector('header');
function firework(x,y){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const colour=['#ff3cac','#c6ff3d','#ff9f43','#f5eeff'][Math.floor(Math.random()*4)];
  for(let i=0;i<30;i++){
    const d=document.createElement('span');
    d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:6px;height:6px;border-radius:50%;background:${colour};pointer-events:none`;
    sky.append(d);
    const a=i/30*Math.PI*2,r=60+Math.random()*80;
    d.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px)`,opacity:0}],{duration:1200,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove();
  }
}
sky.addEventListener('click',e=>{
  const box=sky.getBoundingClientRect();
  firework(e.clientX-box.left,e.clientY-box.top);
});
[.6,.75,.85].forEach((x,i)=>setTimeout(()=>firework(sky.clientWidth*x,150+i%2*120),500+i*450));

setInterval(()=>{
  if(document.hidden)return;
  firework(sky.clientWidth*(.45+Math.random()*.5),100+Math.random()*sky.clientHeight*.4);
},2500);
