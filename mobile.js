'use strict';

(() => {
 const hud=$('hud'), view=canvas, coarse=matchMedia('(pointer: coarse)');
 const controls=document.createElement('div');
 controls.id='touchControls';
 controls.innerHTML='<div id="touchStick" aria-hidden="true"><div class="touch-stick-tick"></div><div id="touchKnob"></div></div>'+
  '<button id="freeHop" aria-label="Прыжок">↑</button><div class="touch-actions"><button type="button" id="touchPhone" aria-label="Открыть телефон"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2" stroke-linecap="round"/></svg>Телефон</button>'+
  '<button type="button" id="touchAct" hidden></button></div>'+
  '<div id="touchGuide" aria-hidden="true">Слева движение · жест по экрану: обзор</div>';
 hud.append(controls);
 translateControls();
 const stick=$('touchStick'), knob=$('touchKnob'), use=$('touchAct'), phone=$('touchPhone'), guide=$('touchGuide');
 let moveId=null,look=null,lastTouch=-Infinity;
 let guideTimer;
 const isTouch=e=>e.pointerType==='touch'||e.pointerType==='pen';
 function activate(){
  const first=!touchInput.active;
  touchInput.active=true;
  document.documentElement.classList.add('touch-mode');
  if(first){
   if(!coarsePointer)resize();
   if(play())touchInput.showAction?.(action,context()[1])
  }
 }
 function showGuide(){clearTimeout(guideTimer);guide.hidden=false}
 function dismissGuide(){
  clearTimeout(guideTimer);
  guideTimer=setTimeout(()=>{guide.hidden=true},3500)
 }
 function capture(el,id){try{el.setPointerCapture(id)}catch{}}
 function release(el,id){try{if(el.hasPointerCapture(id))el.releasePointerCapture(id)}catch{}}
 function stopMove(){
  const id=moveId;moveId=null;touchInput.x=touchInput.z=0;
  knob.style.transform='translate3d(0,0,0)';
  if(id!==null)release(stick,id)
 }
 function stopLook(){
  const p=look;look=null;
  touchInput.tool=false;
  if(p)release(view,p.id)
 }
 touchInput.reset=()=>{stopMove();stopLook()};
 touchInput.showAction=(fn,label)=>{
  const tool=fn===useTool;
  if(!tool)touchInput.tool=false;
  use.hidden=!fn||tool||fn===launch;
  use.textContent=tr(label||'Действие');
  use.setAttribute('aria-label',use.textContent);
  guide.textContent=tr(tool?label.replace('Пальцем · ','Проведи пальцем · '):'Слева движение · жест по экрану для обзора');
  if(tool)showGuide();else guide.hidden=true
 };
 guide.hidden=true;
 if(coarse.matches)activate();
 if(coarse.addEventListener)coarse.addEventListener('change',e=>{if(e.matches)activate()});
 function updateMove(e){
  const r=stick.getBoundingClientRect(),R=Math.max(1,r.width*.34);
  let x=e.clientX-r.left-r.width/2,z=e.clientY-r.top-r.height/2;
  const length=Math.hypot(x,z),visual=Math.min(1,R/(length||1));
  knob.style.transform='translate3d('+x*visual+'px,'+z*visual+'px,0)';
  const level=Math.max(0,(Math.min(length/R,1)-.13)/.87);
  touchInput.x=level*x/(length||1);touchInput.z=level*z/(length||1)
 }
 function aim(e,p){
  const scale=(typeof shot!=="undefined"&&shot.mode==="held"?.55:1)*(s.controls34?.speed||1)*Math.min(.008,Math.max(.0045,2.4/Math.min(innerWidth,innerHeight)));
  const cameraState=fly24||s;
  cameraState.yaw-=(e.clientX-p.x)*scale;
  cameraState.pitch=Math.max(-1.32,Math.min(1.32,cameraState.pitch-(e.clientY-p.y)*scale));
  p.x=e.clientX;p.y=e.clientY
 }
 // Learn about hybrid touchscreens before the canvas gets the first gesture.
 document.addEventListener('pointerdown',e=>{
  if(isTouch(e)){lastTouch=performance.now();activate()}
 },true);
 stick.addEventListener('pointerdown',e=>{
  if(!isTouch(e)||moveId!==null||!play())return;
  e.preventDefault();moveId=e.pointerId;capture(stick,moveId);updateMove(e);if(!action){showGuide();dismissGuide()}
 });
 stick.addEventListener('pointermove',e=>{
  if(e.pointerId===moveId&&play()){e.preventDefault();updateMove(e)}
 });
 view.addEventListener('pointerdown',e=>{
  if(!isTouch(e)||look||!play())return;
  e.preventDefault();look={id:e.pointerId,x:e.clientX,y:e.clientY};capture(view,e.pointerId);
  if(!fly24&&action===useTool){
   touchInput.u=e.clientX/innerWidth*2-1;touchInput.v=1-e.clientY/innerHeight*2;
   touchInput.tool=touchHitsCar()
  }
 });
 view.addEventListener('pointermove',e=>{
  if(e.pointerId===look?.id&&play()){e.preventDefault();
   if(touchInput.tool){touchInput.u=e.clientX/innerWidth*2-1;touchInput.v=1-e.clientY/innerHeight*2}
   else aim(e,look)}
 });
 bindThrowButton(use);
 use.addEventListener('click',()=>{if(play())interact()});
 const hop=$('freeHop')
 hop.addEventListener('pointerdown',e=>{
  if(!isTouch(e))return
  e.preventDefault();jump()
 })
 hop.addEventListener('click',e=>{if(!e.detail||(!isTouch(e)&&performance.now()-lastTouch>650))jump()})
 phone.addEventListener('click',()=>{if(play())openPage('home')});
 function end(e){
  if(e.pointerId===moveId)stopMove();
  if(e.pointerId===look?.id)stopLook();

 }
 for(const el of [stick,view,use])el.addEventListener('lostpointercapture',end);
 window.addEventListener('pointerup',end);
 window.addEventListener('pointercancel',end);
 window.addEventListener('blur',touchInput.reset);
 window.addEventListener('pagehide',touchInput.reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)touchInput.reset()});
 // Touch-generated compatibility mouse events must never request pointer lock.
 view.addEventListener('mousedown',e=>{
  if(e.sourceCapabilities?.firesTouchEvents||
     (touchInput.active&&performance.now()-lastTouch<650&&!e.sourceCapabilities)){
   e.preventDefault();e.stopImmediatePropagation()
  }
 },true);
})();

// Start after both desktop and touch controls exist.
requestAnimationFrame(frame);
function blockGameSelection(e){
 if(!e.target.closest?.('input,textarea,[contenteditable=true]')&&e.cancelable)e.preventDefault()
}
for(const type of ['selectstart','contextmenu','gesturestart','gesturechange'])
 document.addEventListener(type,blockGameSelection,{passive:false});
document.addEventListener('touchmove',e=>{
 if(e.touches.length>1)blockGameSelection(e)
},{passive:false});

if(typeof layout34==='function')layout34();
