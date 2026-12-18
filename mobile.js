'use strict';

(() => {
 const hud=$('hud'), view=canvas, coarse=matchMedia('(pointer: coarse)');
 const controls=document.createElement('div');
 controls.id='touchControls';
 controls.innerHTML='<div id="touchStick" aria-hidden="true"><div class="touch-stick-tick"></div><div id="touchKnob"></div></div>'+
  '<div class="touch-actions"><button type="button" id="touchPhone" aria-label="Открыть телефон"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2" stroke-linecap="round"/></svg>Телефон</button>'+
  '<button type="button" id="touchAct" hidden></button></div>'+
  '<div id="touchGuide" aria-hidden="true">Слева движение · жест по экрану: обзор</div>';
 hud.append(controls);
 const stick=$('touchStick'), knob=$('touchKnob'), use=$('touchAct'), phone=$('touchPhone'), guide=$('touchGuide');
 let moveId=null,look=null,work=null,lastTouch=-Infinity,ignoreToolClick=false;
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
  if(p)release(view,p.id)
 }
 function stopWork(){
  const p=work;work=null;touchInput.tool=false;use.classList.remove('holding');
  if(p)release(use,p.id)
 }
 touchInput.reset=()=>{stopMove();stopLook();stopWork()};
 touchInput.showAction=(fn,label)=>{
  const tool=fn===useTool;
  if(!tool&&work)stopWork();
  use.hidden=!fn;
  use.classList.toggle('is-tool',tool);
  use.textContent=tool?'Держи инструмент':(label||'Действие');
  use.setAttribute('aria-label',tool?'Удерживай инструмент и веди пальцем для прицеливания':(label||'Действие'));
  if(tool)guide.textContent='Держи инструмент и веди пальцем, чтобы целиться';
  else guide.textContent='Слева движение · жест по экрану: обзор'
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
  const scale=Math.min(.008,Math.max(.0045,2.4/Math.min(innerWidth,innerHeight)));
  s.yaw-=(e.clientX-p.x)*scale;
  s.pitch=Math.max(-1.32,Math.min(1.32,s.pitch-(e.clientY-p.y)*scale));
  p.x=e.clientX;p.y=e.clientY
 }
 // Learn about hybrid touchscreens before the canvas gets the first gesture.
 document.addEventListener('pointerdown',e=>{
  if(isTouch(e)){lastTouch=performance.now();activate()}
 },true);
 stick.addEventListener('pointerdown',e=>{
  if(!isTouch(e)||moveId!==null||!play())return;
  e.preventDefault();moveId=e.pointerId;capture(stick,moveId);updateMove(e);showGuide();dismissGuide()
 });
 stick.addEventListener('pointermove',e=>{
  if(e.pointerId===moveId&&play()){e.preventDefault();updateMove(e)}
 });
 view.addEventListener('pointerdown',e=>{
  if(!isTouch(e)||look||!play())return;
  e.preventDefault();look={id:e.pointerId,x:e.clientX,y:e.clientY};capture(view,e.pointerId)
 });
 view.addEventListener('pointermove',e=>{
  if(e.pointerId===look?.id&&play()){e.preventDefault();aim(e,look)}
 });
 use.addEventListener('pointerdown',e=>{
  if(work){if(isTouch(e))e.preventDefault();return}
  ignoreToolClick=false;
  if(!isTouch(e)||action!==useTool||!play())return;
  e.preventDefault();ignoreToolClick=true;
  work={id:e.pointerId,x:e.clientX,y:e.clientY};capture(use,e.pointerId);
  touchInput.tool=true;use.classList.add('holding');showGuide();dismissGuide()
 });
 use.addEventListener('pointermove',e=>{
  if(e.pointerId===work?.id&&play()){e.preventDefault();aim(e,work)}
 });
 use.addEventListener('click',e=>{
  if(ignoreToolClick&&e.detail!==0){ignoreToolClick=false;return}
  if(play())interact()
 });
 phone.addEventListener('click',()=>{if(play())openPage('home')});
 function end(e){
  if(e.pointerId===moveId)stopMove();
  if(e.pointerId===look?.id)stopLook();
  if(e.pointerId===work?.id)stopWork()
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
