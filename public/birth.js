/* A first awakening. No trigger, no sleep loop: the presence remains. */
(()=>{
 const scene=document.querySelector('.birth-scene'),cv=document.querySelector('#birth-field');if(!scene||!cv)return;
 const mark=scene.querySelector('.birth-mark'),light=scene.querySelector('.birth-light');
 const ctx=cv.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,start=null,frame=0,active=false,begun=false,markTimer;
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const dust=Array.from({length:100},(_,i)=>({a:i*2.399963,r:.2+(i*37%101)/125,z:(i*17%103)/103,s:i%11===0?1:.45}));
 function resize(){let box=scene.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=box.width;h=box.height;cv.width=w*d;cv.height=h*d;ctx.setTransform(d,0,0,d,0,0);if(motion.matches)draw(7000)}
 function draw(ms){
  ctx.clearRect(0,0,w,h);let t=ms/1000,cx=w/2,cy=h*.47,birth=ease((t-.4)/4.5),settled=ease((t-4)/3);
  const lift=motion.matches?0:(1-Math.cos(Math.max(0,t-6)*Math.PI*2/6))/2*ease((t-6)/2);
  mark.style.translate=`0 ${-8*lift}px`;light.style.translate=`0 ${-5*lift}px`;
  const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(w*.5,240));glow.addColorStop(0,`rgba(94,234,168,${.045*birth})`);glow.addColorStop(.4,`rgba(46,124,85,${.025*birth})`);glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  dust.forEach((p,i)=>{const arrival=ease((t-p.z*1.7)/4),radius=p.r*Math.min(w*.48,330)*(1-arrival*.78),a=p.a+t*(.015+p.z*.012),x=cx+Math.cos(a)*radius,y=cy+Math.sin(a)*radius*.57;let alpha=(.035+(1-settled)*.24*Math.sin(arrival*Math.PI))*(.5+p.z*.5);ctx.fillStyle=`rgba(158,236,189,${alpha})`;ctx.beginPath();ctx.arc(x,y,p.s,0,Math.PI*2);ctx.fill();});
  // A seam of light opens and dissolves into the newly formed emblem.
  const seam=ease((t-.5)/1.6)*(1-ease((t-3.3)/2));
  if(seam>0){ctx.save();ctx.translate(cx,cy);ctx.scale(1,.6+birth*.5);const beam=ctx.createRadialGradient(0,0,0,0,0,140);beam.addColorStop(0,`rgba(204,255,224,${seam*.7})`);beam.addColorStop(.12,`rgba(94,234,168,${seam*.17})`);beam.addColorStop(1,'rgba(94,234,168,0)');ctx.fillStyle=beam;ctx.fillRect(-140,-140,280,280);ctx.shadowColor='#5eeaa8';ctx.shadowBlur=20;ctx.fillStyle=`rgba(220,255,231,${seam*.8})`;ctx.beginPath();ctx.ellipse(0,0,1.2,45*birth,0,0,Math.PI*2);ctx.fill();ctx.restore();}
  // Sparse light below the mark quietly connects the presence to the surrounding world.
  const base=ease((t-3)/3);ctx.save();ctx.translate(cx,cy+93);ctx.scale(1+lift*.12,.08+lift*.012);const pool=ctx.createRadialGradient(0,0,0,0,0,145);pool.addColorStop(0,`rgba(94,234,168,${base*.19*(1-lift*.22)})`);pool.addColorStop(1,'rgba(94,234,168,0)');ctx.fillStyle=pool;ctx.fillRect(-145,-145,290,290);ctx.restore();
 }
 function tick(now){if(!active||motion.matches)return;if(start===null)start=now;draw(now-start);frame=requestAnimationFrame(tick)}
 function awaken(){if(begun)return;begun=true;markTimer=setTimeout(()=>scene.classList.add('born'),motion.matches?0:2100);}
 const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;cancelAnimationFrame(frame);if(active){awaken();if(motion.matches){scene.classList.add('born');draw(7000)}else frame=requestAnimationFrame(tick)}},{threshold:.25});
 resize();observer.observe(scene);new ResizeObserver(resize).observe(scene);
 motion.addEventListener('change',()=>{cancelAnimationFrame(frame);if(motion.matches){clearTimeout(markTimer);scene.classList.add('born');draw(7000)}else if(active)frame=requestAnimationFrame(tick)});
 function resume(){cancelAnimationFrame(frame);resize();const rect=scene.getBoundingClientRect();active=rect.bottom>0&&rect.top<innerHeight;observer.observe(scene);if(begun){clearTimeout(markTimer);scene.classList.add('born')}if(active){awaken();if(motion.matches)draw(7000);else frame=requestAnimationFrame(tick)}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else resume()});
 addEventListener('pagehide',()=>{cancelAnimationFrame(frame);clearTimeout(markTimer)});
 addEventListener('pageshow',resume);
})();
