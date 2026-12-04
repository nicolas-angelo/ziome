window.initZonosStoryHero=()=>{
const controller=new AbortController();const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:controller.signal});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=document.querySelector('#field');if(!canvas)return()=>{};const ctx=canvas.getContext('2d');if(!ctx)return()=>{};const stage=canvas.closest('.planet-stage');let w=0,h=0,t=0,frame=0;
const stars=Array.from({length:45},(_,i)=>({x:((i*137.508)%997)/997,y:((i*97.37)%991)/991,s:i%9===0?.8:.35}));
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=rect.width;h=rect.height;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(reduced)draw()}
function draw(){ctx.clearRect(0,0,w,h);const mobile=w<=420,x=w/2,y=h/2,r=Math.max(10,Math.min(w*.28,(h/2-43)/1.25,150)),orbit=r*1.25;
stars.forEach((s,i)=>{ctx.fillStyle=`rgba(155,194,164,${.09+(Math.sin(t*.15+i)+1)*.04})`;ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.s,0,Math.PI*2);ctx.fill()});
ctx.save();ctx.translate(x,y);ctx.lineWidth=.5;
// The rings are outlines; the space between the globe and orbit is unfilled.
ctx.strokeStyle=mobile?'#a9d7c8aa':'#70978a66';ctx.beginPath();ctx.arc(0,0,orbit,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=mobile?'#8eb6a980':'#5b80743b';ctx.beginPath();ctx.arc(0,0,orbit+6,0,Math.PI*2);ctx.stroke();ctx.setLineDash([.7,5]);ctx.strokeStyle=mobile?'#acd7c999':'#86aa9e42';ctx.beginPath();ctx.arc(0,0,orbit+11,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
for(let i=0;i<72;i++){const a=i*Math.PI/36,major=i%6===0,length=major?6:2.5;ctx.strokeStyle=major?(mobile?'#c0e7dacc':'#9dbeb368'):(mobile?'#8cbdad99':'#5b85773b');ctx.beginPath();ctx.moveTo(Math.cos(a)*(orbit+15),Math.sin(a)*(orbit+15));ctx.lineTo(Math.cos(a)*(orbit+15+length),Math.sin(a)*(orbit+15+length));ctx.stroke()}
// A restrained atmospheric rim follows the upper-left light source.
ctx.save();const halo=ctx.createRadialGradient(0,0,r*.98,0,0,r*1.15);halo.addColorStop(0,'#79debb00');halo.addColorStop(.2,'#79debb48');halo.addColorStop(.55,'#79debb20');halo.addColorStop(1,'#79debb00');ctx.fillStyle=halo;ctx.beginPath();ctx.arc(0,0,r*1.15,0,Math.PI*2);ctx.clip();// Draw the halo in angular bands so the shadow side stays quiet.
for(let i=0;i<48;i++){const a=i*Math.PI*2/48;ctx.globalAlpha=.15+.85*Math.max(0,Math.cos(a+Math.PI*.75));ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r*1.15,a,a+Math.PI*2/48+.002);ctx.closePath();ctx.fill()}ctx.restore();
ctx.save();ctx.lineWidth=1;const rim=ctx.createLinearGradient(-r*.7,-r*.7,r*.55,r*.65);rim.addColorStop(0,'#9de8cb55');rim.addColorStop(.45,'#79debb24');rim.addColorStop(.8,'#79debb00');ctx.strokeStyle=rim;ctx.shadowColor='#79debb55';ctx.shadowBlur=9;ctx.beginPath();ctx.arc(0,0,r*1.012,0,Math.PI*2);ctx.stroke();ctx.restore();
// Smooth graphic shading and projected engraving match the site's other relics.
ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.clip();const shade=ctx.createRadialGradient(-r*.48,-r*.55,r*.03,-r*.2,-r*.2,r*1.58);shade.addColorStop(0,'#52766a');shade.addColorStop(.29,'#345349');shade.addColorStop(.58,mobile?'#294d41':'#1b352c');shade.addColorStop(.83,mobile?'#143027':'#0a1b15');shade.addColorStop(1,'#050e0b');ctx.fillStyle=shade;ctx.fillRect(-r,-r,r*2,r*2);
const pitch=.28,roll=-.24;
function point(lon,lat){let px=Math.sin(lon)*Math.cos(lat),py=Math.sin(lat),pz=Math.cos(lon)*Math.cos(lat);const yy=py*Math.cos(pitch)-pz*Math.sin(pitch),zz=py*Math.sin(pitch)+pz*Math.cos(pitch);return {x:(px*Math.cos(roll)-yy*Math.sin(roll))*r,y:(px*Math.sin(roll)+yy*Math.cos(roll))*r,z:zz}}
function line(fn,steps=120){ctx.beginPath();let started=false;for(let i=0;i<=steps;i++){const p=fn(i/steps);if(p.z<0){started=false;continue}if(!started){ctx.moveTo(p.x,p.y);started=true}else ctx.lineTo(p.x,p.y)}ctx.stroke()}
ctx.strokeStyle=mobile?'rgba(180,224,187,.4)':'rgba(157,195,159,.16)';ctx.lineWidth=mobile?.85:.55;
for(let j=-4;j<=4;j++){const lon=j*Math.PI/6;line(u=>point(lon,-Math.PI/2+u*Math.PI))}
for(let j=-3;j<=3;j++){const lat=j*Math.PI/8;line(u=>point(-Math.PI+u*Math.PI*2,lat))}
ctx.strokeStyle=mobile?'rgba(165,221,178,.34)':'rgba(147,194,151,.14)';ctx.lineWidth=mobile?.9:.6;
for(let j=0;j<7;j++){const base=-.63+j*.16;line(u=>{const lon=-Math.PI+u*Math.PI*2,lat=base+.085*Math.sin(lon*2.4+.4)+.038*Math.sin(lon*6+j*.5);return point(lon,lat)})}
// A narrow terminator gives dimension without photographic terrain.
const night=ctx.createLinearGradient(-r*.7,-r*.15,r*.9,r*.4);night.addColorStop(0,'#040b0900');night.addColorStop(.55,'#040b0918');night.addColorStop(1,mobile?'#03080655':'#03080688');ctx.fillStyle=night;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore();
ctx.strokeStyle='#8cbaab66';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(0,0,r,Math.PI*.65,Math.PI*1.77);ctx.stroke();ctx.strokeStyle='#345b4e99';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
ctx.strokeStyle=mobile?'#b1dbcdaa':'#668c7f60';[[0,-orbit-31],[0,orbit+31],[-orbit-31,0],[orbit+31,0]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a-4,b);ctx.lineTo(a+4,b);ctx.moveTo(a,b-4);ctx.lineTo(a,b+4);ctx.stroke()});
ctx.font=`${mobile?9:5.5}px "IBM Plex Mono",monospace`;ctx.textAlign='center';ctx.fillStyle=mobile?'#b2d7cb':'#6f948888';
for(let j=0;j<4;j++){const a=t*(j%2===0?.12:-.085)+j*1.71-.4;ctx.save();ctx.rotate(a);ctx.strokeStyle=j===0?'#9ed4c266':'#77ad9b38';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,0,orbit,-.11,0);ctx.stroke();ctx.shadowColor='#79debb';ctx.shadowBlur=j===0?12:7;ctx.fillStyle=j===0?'#d1f8eb':'#8bdac0';ctx.beginPath();ctx.arc(orbit,0,j===0?2.25:1.55,0,Math.PI*2);ctx.fill();ctx.restore()}ctx.restore();
if(w>0&&h>0)stage?.setAttribute('data-canvas-ready','true');
if(!reduced){t+=.014;frame=requestAnimationFrame(draw)}}
resize();if(!reduced)draw();listen(window,'resize',resize);
const observer=new ResizeObserver(resize);observer.observe(canvas);
document.fonts.ready.then(()=>{if(!controller.signal.aborted)resize()});
function resumeHero(){cancelAnimationFrame(frame);resize();draw()}
listen(document,'visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else resumeHero()});
listen(window,'pagehide',()=>cancelAnimationFrame(frame));
listen(window,'pageshow',resumeHero);

return()=>{controller.abort();observer.disconnect();cancelAnimationFrame(frame);stage?.removeAttribute('data-canvas-ready')};
};
