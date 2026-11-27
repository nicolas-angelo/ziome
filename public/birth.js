/* One native-scroll sequence: departure flight, arrival, then awakening. */
window.initZonosStoryAwakening=()=>{
 const controller=new AbortController();const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:controller.signal});
 const scene=document.querySelector('.rune-awakening'),track=document.querySelector('.awakening-track');if(!scene||!track)return()=>{};
 const journey=document.querySelector('[data-awakening-journey]'),route=journey?.querySelector('[data-journey-route]'),trail=journey?.querySelector('[data-journey-trail]'),ship=journey?.querySelector('[data-journey-ship]');
 let routeLength=0,journeyStart=0,journeyEnd=1,previousJourney=0,journeyStarted=false,journeyPosition=0,journeyTarget=0;
 function measureJourney(){if(!journey||!route||!trail)return;const flightTrack=journey.closest('[data-journey-track]');flightTrack.classList.toggle('scroll-journey',!motion.matches&&innerHeight>500);const box=journey.getBoundingClientRect(),w=box.width,h=box.height,startX=w*.2,startY=50,endX=w*.78,endY=h-(innerWidth<640?40:65),bend=Math.min(100,w*.22);const d=`M${startX} ${startY}C${startX-bend} ${startY+h*.38},${endX+bend} ${endY-h*.38},${endX} ${endY}`;route.setAttribute('d',d);trail.setAttribute('d',d);routeLength=route.getTotalLength();journey.querySelector('[data-journey-origin]').setAttribute('transform',`translate(${startX} ${startY})`);journey.querySelector('[data-journey-destination]').setAttribute('transform',`translate(${endX} ${endY})`);journeyStart=flightTrack.getBoundingClientRect().top+scrollY-120;journeyEnd=journeyStart+Math.max(1,flightTrack.offsetHeight-h);}

 const clamp=n=>Math.max(0,Math.min(1,n));
 function paintJourney(dt=16){if(!journey||!route||!ship)return;journeyTarget=clamp((scrollY-journeyStart)/Math.max(1,journeyEnd-journeyStart));journeyPosition+=(journeyTarget-journeyPosition)*(1-Math.exp(-dt/200));if(Math.abs(journeyTarget-journeyPosition)<.0002)journeyPosition=journeyTarget;const progress=journeyPosition,at=progress*routeLength,p=route.getPointAtLength(at),a=route.getPointAtLength(Math.max(0,at-1)),b=route.getPointAtLength(Math.min(routeLength,at+1));ship.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90})`);ship.style.opacity=String(journeyStarted?1-clamp((progress-.94)/.06):0);const moving=journeyStarted&&Math.abs(journeyTarget-journeyPosition)>.0002&&Math.abs(progress-previousJourney)>.0001&&progress>0&&progress<1;ship.querySelector('[data-journey-flame]').style.opacity=moving?'1':'0';previousJourney=progress;trail.style.strokeDashoffset=String(1-progress);}

 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let frames=[],textFrames=[],chat=null,chatShown=false,raf=0,target=0,position=0,last=0,top=0,distance=1,viewportWidth=innerWidth;
 function measure(){measureJourney();top=track.getBoundingClientRect().top+scrollY;distance=Math.max(1,track.offsetHeight-track.querySelector('.awakening-pin').offsetHeight)}
 function paint(dt){paintJourney(dt);const awakening=clamp(position);frames.forEach(a=>{a.currentTime=awakening*5300});textFrames.forEach((a,i)=>{a.currentTime=Math.max(0,Math.min(1,(awakening-(.64+i*.055))/.16))*1000});if(awakening>=.6&&!chatShown&&chat){chatShown=true;chat.currentTime=0;chat.play()}}
 function tick(now){raf=0;const dt=Math.min(50,now-last||16);last=now;position+=(target-position)*(1-Math.exp(-dt/65));if(Math.abs(target-position)<.0002)position=target;paint(dt);if(position!==target||journeyPosition!==journeyTarget)raf=requestAnimationFrame(tick)}
 function queue(event){if(!track.classList.contains('scroll-awakening'))return;if(!journeyStarted&&event?.type==='scroll'&&journey){const box=journey.getBoundingClientRect();if(box.top<innerHeight*.9&&box.bottom>0&&scrollY>journeyStart&&scrollY<journeyEnd&&Number(getComputedStyle(journey).opacity)>.05)journeyStarted=true;}target=Math.min(1,(scrollY-top)/distance);if(!raf){last=0;raf=requestAnimationFrame(tick)}}
 function setup(){cancelAnimationFrame(raf);raf=0;frames.forEach(a=>a.cancel());textFrames.forEach(a=>a.cancel());chat?.cancel();frames=[];textFrames=[];scene.classList.remove('awakened');track.classList.toggle('scroll-awakening',!motion.matches&&innerHeight>500);scene.classList.add('awakened');
  if(!track.classList.contains('scroll-awakening')){measure();position=(scrollY-top)/distance;paintJourney();return;}
  frames=scene.getAnimations({subtree:true});frames.forEach(a=>{a.pause();a.currentTime=0});
  const bubble=scene.querySelector('.awakening-chat');frames=frames.filter(a=>{if(a.effect?.target===bubble){a.cancel();return false}return true});
  chat=bubble?.animate([{opacity:0,transform:'translate(-50%,10px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:850,fill:'both',easing:'ease-out'});if(chat){chat.pause();chat.currentTime=chatShown?850:0;}
  track.querySelectorAll('.encounter-intro .eyebrow,.encounter-intro h2,.encounter-intro [data-section-description],.encounter-traits').forEach(el=>{const a=el.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:1000,fill:'both',easing:'ease-out'});a.pause();textFrames.push(a)});
  measure();journeyPosition=clamp((scrollY-journeyStart)/Math.max(1,journeyEnd-journeyStart));target=position=Math.min(1,(scrollY-top)/distance);paint();
 }
 setup();listen(window,'scroll',queue,{passive:true});
 listen(window,'resize',()=>{if(innerWidth!==viewportWidth){viewportWidth=innerWidth;setup()}});
 document.fonts.ready.then(()=>{if(!controller.signal.aborted){measure();queue()}});
 listen(window,'pageshow',()=>{measure();queue()});listen(document,'visibilitychange',()=>{if(!document.hidden){measure();queue()}});listen(motion,'change',setup);
return()=>{controller.abort();cancelAnimationFrame(raf);frames.forEach(a=>a.cancel());textFrames.forEach(a=>a.cancel());chat?.cancel()};
};
