const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=document.querySelector('#field'),ctx=canvas.getContext('2d');let w=0,h=0,t=0,frame=0;
const stars=Array.from({length:45},(_,i)=>({x:((i*137.508)%997)/997,y:((i*97.37)%991)/991,s:i%9===0?.8:.35}));
function resize(){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=rect.width;h=rect.height;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(reduced)draw()}
function draw(){ctx.clearRect(0,0,w,h);const mobile=w<=420,x=w/2,y=h/2,r=Math.max(10,Math.min(w*.28,(h/2-43)/1.25,150)),orbit=r*1.25;
stars.forEach((s,i)=>{ctx.fillStyle=`rgba(155,194,164,${.09+(Math.sin(t*.15+i)+1)*.04})`;ctx.beginPath();ctx.arc(s.x*w,s.y*h,s.s,0,Math.PI*2);ctx.fill()});
ctx.save();ctx.translate(x,y);ctx.lineWidth=.5;ctx.strokeStyle=mobile?'#91bda85c':'#50735824';const extent=orbit*1.4;
for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(-extent,i*orbit*.55);ctx.lineTo(extent,i*orbit*.55);ctx.stroke();ctx.beginPath();ctx.moveTo(i*orbit*.55,-extent);ctx.lineTo(i*orbit*.55,extent);ctx.stroke()}
// The rings are outlines; the space between the globe and orbit is unfilled.
ctx.strokeStyle=mobile?'#a9d7baaa':'#70977a66';ctx.beginPath();ctx.arc(0,0,orbit,0,Math.PI*2);ctx.stroke();ctx.strokeStyle=mobile?'#8eb69a80':'#5b80673b';ctx.beginPath();ctx.arc(0,0,orbit+6,0,Math.PI*2);ctx.stroke();ctx.setLineDash([.7,5]);ctx.strokeStyle=mobile?'#acd7ac99':'#86aa8642';ctx.beginPath();ctx.arc(0,0,orbit+11,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
for(let i=0;i<72;i++){const a=i*Math.PI/36,major=i%6===0,length=major?6:2.5;ctx.strokeStyle=major?(mobile?'#c0e7c8cc':'#9dbea068'):(mobile?'#8cbd9699':'#5b85603b');ctx.beginPath();ctx.moveTo(Math.cos(a)*(orbit+15),Math.sin(a)*(orbit+15));ctx.lineTo(Math.cos(a)*(orbit+15+length),Math.sin(a)*(orbit+15+length));ctx.stroke()}
// A faint luminous atmosphere sits close to the globe, inside the clear orbital gap.
ctx.save();ctx.globalAlpha=.8+Math.sin(t*.14)*.1;const atmosphere=ctx.createRadialGradient(0,0,r*.985,0,0,r*1.155);atmosphere.addColorStop(0,'#5eeaa800');atmosphere.addColorStop(.12,'#7cf1ae2c');atmosphere.addColorStop(.4,'#5eeaa811');atmosphere.addColorStop(1,'#5eeaa800');ctx.fillStyle=atmosphere;ctx.beginPath();ctx.arc(0,0,r*1.155,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#8af1b044';ctx.lineWidth=.85;ctx.shadowColor='#5eeaa8';ctx.shadowBlur=8;ctx.beginPath();ctx.arc(0,0,r*1.006,Math.PI*.72,Math.PI*1.85);ctx.stroke();ctx.restore();
// Smooth graphic shading and projected engraving match the site's other relics.
ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.clip();const shade=ctx.createRadialGradient(-r*.48,-r*.55,r*.03,-r*.2,-r*.2,r*1.58);shade.addColorStop(0,'#52765d');shade.addColorStop(.29,'#34533f');shade.addColorStop(.58,mobile?'#294d38':'#1b3526');shade.addColorStop(.83,mobile?'#143021':'#0a1b11');shade.addColorStop(1,'#050e09');ctx.fillStyle=shade;ctx.fillRect(-r,-r,r*2,r*2);
const pitch=.28,roll=-.24;
function point(lon,lat){let px=Math.sin(lon)*Math.cos(lat),py=Math.sin(lat),pz=Math.cos(lon)*Math.cos(lat);const yy=py*Math.cos(pitch)-pz*Math.sin(pitch),zz=py*Math.sin(pitch)+pz*Math.cos(pitch);return {x:(px*Math.cos(roll)-yy*Math.sin(roll))*r,y:(px*Math.sin(roll)+yy*Math.cos(roll))*r,z:zz}}
function line(fn,steps=120){ctx.beginPath();let started=false;for(let i=0;i<=steps;i++){const p=fn(i/steps);if(p.z<0){started=false;continue}if(!started){ctx.moveTo(p.x,p.y);started=true}else ctx.lineTo(p.x,p.y)}ctx.stroke()}
ctx.strokeStyle=mobile?'rgba(180,224,187,.4)':'rgba(157,195,159,.16)';ctx.lineWidth=mobile?.85:.55;
for(let j=-4;j<=4;j++){const lon=j*Math.PI/6;line(u=>point(lon,-Math.PI/2+u*Math.PI))}
for(let j=-3;j<=3;j++){const lat=j*Math.PI/8;line(u=>point(-Math.PI+u*Math.PI*2,lat))}
ctx.strokeStyle=mobile?'rgba(165,221,178,.34)':'rgba(147,194,151,.14)';ctx.lineWidth=mobile?.9:.6;
for(let j=0;j<7;j++){const base=-.63+j*.16;line(u=>{const lon=-Math.PI+u*Math.PI*2,lat=base+.085*Math.sin(lon*2.4+.4)+.038*Math.sin(lon*6+j*.5);return point(lon,lat)})}
// A narrow terminator gives dimension without photographic terrain.
const night=ctx.createLinearGradient(-r*.7,-r*.15,r*.9,r*.4);night.addColorStop(0,'#040b0700');night.addColorStop(.55,'#040b0722');night.addColorStop(1,mobile?'#03080666':'#030806ba');ctx.fillStyle=night;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore();
ctx.strokeStyle='#8cba8f66';ctx.lineWidth=.7;ctx.beginPath();ctx.arc(0,0,r,Math.PI*.65,Math.PI*1.77);ctx.stroke();ctx.strokeStyle='#345b4099';ctx.lineWidth=.5;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
ctx.strokeStyle=mobile?'#b1dbc0aa':'#668c6e60';[[0,-orbit-31],[0,orbit+31],[-orbit-31,0],[orbit+31,0]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a-4,b);ctx.lineTo(a+4,b);ctx.moveTo(a,b-4);ctx.lineTo(a,b+4);ctx.stroke()});
ctx.font=`${mobile?9:5.5}px "IBM Plex Mono",monospace`;ctx.textAlign='center';ctx.fillStyle=mobile?'#b2d7bf':'#6f947b88';
for(let j=0;j<4;j++){const a=t*(j%2===0?.12:-.085)+j*1.71-.4;ctx.save();ctx.rotate(a);ctx.strokeStyle=j===0?'#9ed4ab66':'#77ad8a38';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,0,orbit,-.11,0);ctx.stroke();ctx.shadowColor='#5eeaa8';ctx.shadowBlur=j===0?12:7;ctx.fillStyle=j===0?'#d1f8d9':'#8bdaa9';ctx.beginPath();ctx.arc(orbit,0,j===0?2.25:1.55,0,Math.PI*2);ctx.fill();ctx.restore()}ctx.restore();
if(!reduced){t+=.014;frame=requestAnimationFrame(draw)}}
resize();if(!reduced)draw();addEventListener('resize',resize);
new ResizeObserver(resize).observe(canvas);
document.fonts.ready.then(resize);
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>{if(!reduced)el.classList.add('pending');revealObserver.observe(el)});
const progress=document.querySelector('.reading-progress span');let scrollQueued=false;function updateProgress(){const distance=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleY(${distance>0?Math.min(1,Math.max(0,scrollY/distance)):0})`;scrollQueued=false}addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateProgress)}},{passive:true});addEventListener('resize',updateProgress);updateProgress();
function resumeHero(){cancelAnimationFrame(frame);resize();draw();updateProgress()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else resumeHero()});
addEventListener('pagehide',()=>cancelAnimationFrame(frame));
addEventListener('pageshow',resumeHero);
