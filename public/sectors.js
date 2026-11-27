window.initZonosStorySectors=()=>{
const controller=new AbortController();const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:controller.signal});
const track=document.querySelector('.sector-track');if(!track)return()=>{};
const cards=[...track.querySelectorAll('.sector-card')],prev=document.querySelector('.sector-prev'),next=document.querySelector('.sector-next'),position=document.querySelector('.sector-position'),progress=document.querySelector('.sector-progress span');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0;
function update(){
current=cards.reduce((best,card,i)=>Math.abs(card.offsetLeft-track.offsetLeft-track.scrollLeft)<Math.abs(cards[best].offsetLeft-track.offsetLeft-track.scrollLeft)?i:best,0);
const end=track.scrollLeft>=track.scrollWidth-track.clientWidth-4;
prev.disabled=track.scrollLeft<4;next.disabled=end;
position.textContent=String(current+1).padStart(2,'0')+' / 04';
progress.style.width=(track.clientWidth/(track.scrollWidth)*100)+'%';
progress.style.transform='translateX('+(track.scrollLeft/track.clientWidth*100)+'%)';
}
function move(dir){const target=Math.max(0,Math.min(cards.length-1,current+dir));track.scrollTo({left:cards[target].offsetLeft-track.offsetLeft,behavior:reduced.matches?'instant':'smooth'});}
listen(prev,'click',()=>move(-1));listen(next,'click',()=>move(1));
listen(track,'keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
listen(track,'scroll',update,{passive:true});const observer=new ResizeObserver(update);observer.observe(track);update();
return()=>{controller.abort();observer.disconnect()};
};

