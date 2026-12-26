const colours=['#ff3cac','#c6ff3d','#ff9f43','#f5eeff'];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function firework(x,y){
  if(still||document.hidden)return;
  const colour=colours[Math.floor(Math.random()*colours.length)];
  for(let i=0;i<30;i++){
    const d=document.createElement('i');
    d.style.cssText=`position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;border-radius:50%;background:${colour};pointer-events:none;z-index:20`;
    document.body.append(d);
    const a=i/30*Math.PI*2,r=60+Math.random()*80;
    d.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px)`,opacity:0}],{duration:1200,easing:'ease-out',fill:'forwards'}).onfinish=()=>d.remove();
  }
}
const random=()=>firework(innerWidth*(.55+Math.random()*.4),100+Math.random()*innerHeight*.4);
[500,950,1400].forEach(t=>setTimeout(random,t));
setInterval(random,2500);
addEventListener('click',e=>{if(!e.target.closest('a,button,summary'))firework(e.clientX,e.clientY)});

const up=document.createElement('button');
up.id='top';
up.textContent='↑ Top';
up.hidden=true;
document.body.append(up);
up.onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});
addEventListener('scroll',()=>up.hidden=scrollY<300,{passive:true});
