'use strict';
const bounce={y:0,v:0};
const lesson={mode:'idle',elapsed:0,hits:0,lastHit:-1};
const gym=group(rooms[2].inside),uniforms=[0xca5975,0x469881,0x6979cb,0xe68b3b,0x8e51a6,0xc85739];
function trampoline(x,z,c,r){
 cyl(gym,c,x,.16,z,r,.28);cyl(gym,dark,x,.306,z,r-.094,.02);
 let rim=obj(gym,white,x,.323,z,1,1,1,new T.TorusGeometry(r*.55,.014,5,32));
 rim.rotation.x=Math.PI/2
}
trampoline(0,1.05,gold,.91);
sign(gym,'ТРЕНЕР',0,.52,-.37,1.3,.28,'#feac2c','#171f24');
obj(gym,0x243241,0,3.18,-5.64,2.25,1.14,.09)
sign(gym,'ДЖАМПИНГ  40+',0,3.18,-5.585,2.15,.39,'#243241','#ffbe55')
obj(gym,0x243241,0,2.02,-5.67,7.56,.84,.11)
sign(gym,'За 1 час мы сжигаем 60 минут',0,2.02,-5.60,5.51,.49,'#243241','#fff5dc')
for(const d of [-1,1])for(let i=0;i<3;i++)obj(gym,gold,d*(2.94+.23*i),2.02,-5.58,.116,.45,.038).rotation.z=-.37
const coach381=person(18.34,0x098575)
coach381.hero.visible=false
Object.assign(coach381,{px:16,pz:1.05})
const gymOpen381=()=>s.stage>=8&&!s.emptyGym&&s.sweep?.room!==2
const auto381=()=>gymOpen381()&&s.coach381&&!s.coachOff381
function instructor381(dt){
 const g=coach381,h=g.hero,p=h.position
 h.visible=!!(gymOpen381()&&s.coach381)
 if(!h.visible)return
 const teaching=lesson.mode==='coached'
 const active=teaching||auto381()&&lesson.mode==='ready'&&(s.atHome||!onMat())
 if(!g.placed){p.set(13.45,0,1.05);g.placed=true}
 g.rest=(g.rest||0)+dt
 const bench=!active&&s.furn[2]
 const x=active?16:bench?12.79:g.rest%14<7?13.45:14.52
 const z=bench?.51:1.05
 const dist=Math.hypot(x-p.x,z-p.z),step=Math.min(dist,dt*1.67)
 const moving=dist>.001
 if(moving)h.rotation.y=Math.atan2(x-p.x,z-p.z)
 else h.rotation.y=active?Math.PI:bench?Math.PI/2:2.55
 h.rotation.x=h.rotation.z=0
 if(dist<=step){p.x=x;p.z=z}else{p.x+=(x-p.x)*step/dist;p.z+=(z-p.z)*step/dist}
 sit(g,bench&&!moving,.09)
 if(!g.seat)walkPose(g,0,moving,step)
 p.y+=.33*Math.max(0,Math.min(1,(1.13-Math.hypot(p.x-16,p.z-1.05))/.39))
 mobile382.visible=!active&&(!moving||!bench)
 hand383.visible=!mobile382.visible
 if(mobile382.visible){
  const arm=g.limbs[3]
  arm.rotation.set(-.75,-.30,-.10);arm.elbow.rotation.x=-1.45+.055*Math.sin(g.rest*2)
 }
 if(teaching&&lesson.elapsed>=0&&lesson.elapsed<jumpCount){
  dancePose(g,6,lesson.elapsed)
  h.rotation.y+=Math.PI
 }
}
function coachControl381(){
 if(!s.coach381)return buy(words('Нанять тренера','Hire coach'),36000,()=>{s.coach381=true;s.coachOff381=false},'hh')
 return btn(s.coachOff381?words('Включить автозанятия','Enable automatic classes'):words('Вести занятия самому','Teach classes myself'),()=>{
  s.coachOff381=!s.coachOff381;save();openPage('hh')
 },'primary')
}
const dancers=uniforms.map((c,i)=>{
 let x=1.93*(i%3-1)+(i<3?.46:-.46),z=i<3?-4.32:-2.19;
 trampoline(x,z,c,.87);
 const g=person(16+x,c);g.hero.visible=false;
 return Object.assign(g,{px:16+x,pz:z})
});
for(let j of [-1,1]){
 obj(gym,dark,j*3.13,.77,-5.06,.87,1.54,.59);
 for(let h of [.46,1.13])obj(gym,metal,j*3.13,h,-4.75,1,1,1,new T.TorusGeometry(.251,.058,7,18))
}
function onMat(x=s.x,z=s.z){return s.stage>=8&&!s.emptyGym&&Math.hypot(x-16,z-1.05)<.9}
let audioCtx;
// AERO has a 600 ms beat. One jump spans two beats after the lead-in.
const jumpTime=1.2,leadIn=1.4,jumpCount=16;
const aero=typeof Audio==='function'?new Audio('aero.mp3'):null;
function syncDanceAudio(){
 if(!aero)return;
 aero.volume=s.music/100;
 if(lesson.mode!=='live'||document.hidden||!play()){aero.pause();return}
 if(!aero.ended&&aero.paused)aero.play().catch(e=>{
  if(e.name!=='AbortError')toast('Звук недоступен · следи за ритмом на экране')
 })
}
document.addEventListener('visibilitychange',syncDanceAudio);
function dancePose(g,i,t){
 const h=g.hero,side=i%2?1:-1;
 const step=Math.floor(t),u=t-step,air=4*u*(1-u),turn=u*u*(3-2*u);
 const move=step<0?-1:step%8;
 const spin=move===2||move===6,flip=move===4||move===7;
 const twist=side*2*Math.PI*turn;
 const tilt=flip?(move===7?-1:1)*twist:0;
 const sway=side*Math.sin(t*Math.PI);
 // Offset the feet so a somersault rotates about the waist.
 const waist=h.scale.y*1.1;
 h.rotation.x=tilt;
 h.rotation.y=spin?twist:flip?0:.32*sway;
 h.rotation.z=flip?0:.14*sway;
 h.position.set(g.px,.33+air*(flip?1.18:.74)+waist*(1-Math.cos(tilt)),g.pz-waist*Math.sin(tilt));
 for(let k=0;k<4;k+=2){
  const leg=g.limbs[k],arm=g.limbs[k+1],dir=k?1:-1;
  const kick=(move===1||move===5)&&dir===(move===1?side:-side);
  leg.rotation.x=-(flip?1.28:kick?1.05:.24)*air;
  leg.knee.rotation.x=(flip?1.85:kick?.38:.5)*air;
  leg.rotation.z=dir*(move===3?.64:.07)*air;
  arm.rotation.z=dir*(.22+air*(flip?.24:spin?1.27:move===3?2.45:1.55+.61*dir*side));
  arm.rotation.x=flip?-1.14*air:-.75*sway*dir
 }
}
function recruit(){
 if(s.emptyGym)return;
 if(lesson.mode!=='idle')return;
 Object.assign(lesson,{mode:'joining',elapsed:0,hits:0});
 let delay=0;
 const spots=dancers.map(g=>[g.px,g.pz]);
 for(let i=spots.length-1;i>0;i--){
  const j=Math.floor(Math.random()*i);[spots[i],spots[j]]=[spots[j],spots[i]]
 }
 dancers.forEach((g,i)=>{[g.px,g.pz]=spots[i]});
 dancers.forEach((g,i)=>{
  delay+=i?1.4+Math.random()*3.2:.3;g.delay=delay/flow(2);g.arrived=g.started=false
 });
 if(!auto381())toast('Открыта запись · ждём шесть участниц')
}
function startDance(){
 Object.assign(lesson,{mode:'live',elapsed:-leadIn/jumpTime,hits:0,lastHit:-1,cue:null,checked:-1});
 if(aero)aero.currentTime=0;
 syncDanceAudio();
 lesson.until=-3;freeJump.y=freeJump.v=0;
 s.x=16;s.z=1.28;s.yaw=0;s.pitch=-.12
}
function launch(){
 if(!onMat()||lesson.mode!=='live'||bounce.y||bounce.v)return;
 const beat=Math.round(lesson.elapsed);
 if(beat>=0&&beat<jumpCount&&Math.abs(lesson.elapsed-beat)<.23&&beat!==lesson.lastHit){
  bounce.v=4.08;lesson.hits++;lesson.lastHit=beat;lesson.flash='В такт!';
  lesson.cue={start:lesson.elapsed,beat};lesson.until=lesson.elapsed+.42
 }else stumble()
}
function stumble(){
 lesson.flash='Мимо';lesson.until=lesson.elapsed+.42;
 lesson.cue={start:lesson.elapsed,miss:true};
 const hud=$('hud');hud.classList.remove('missed19');void hud.offsetWidth;hud.classList.add('missed19')
}
function classPrompt(){
 if(lesson.mode==='coached')return [words('Тренер ведёт занятие','Coach teaching')+' · '+lesson.hits+'/'+jumpCount]
 if(auto381()&&lesson.mode==='ready')return [words('Освободи жёлтый батут для тренера','Leave the yellow trampoline for the coach')]
 if(lesson.mode==='break')return ['Следующая запись через '+Math.ceil(lesson.cool)+' с'];
 if(lesson.mode==='idle')return ['Группа 40+ · 6 мест','Открыть запись',recruit];
 if(lesson.mode==='joining')return ['Сбор группы · '+dancers.filter(d=>d.arrived).length+' из 6'];
 if(lesson.mode==='exit')return ['Группа расходится'];
 if(!onMat())return ['Встань на жёлтый батут тренера у входа'];
 if(lesson.mode==='ready')return ['Все в сборе · AERO · 100 ударов/мин','Включить музыку',startDance];
 return ['В такт '+lesson.hits+'/16 · '+(touchInput.active?'Нажми при совпадении':'Пробел на метке'),'Прыгнуть',launch]
}
function tickClass(dt){
 instructor381(dt)
 if(auto381()){
  if(lesson.mode==='idle')recruit()
  if(lesson.mode==='ready'&&coach381.hero.position.x===16&&coach381.hero.position.z===1.05&&(s.atHome||!onMat())){
   Object.assign(lesson,{mode:'coached',elapsed:-leadIn/jumpTime,hits:0,cue:null})
  }
 }
 if(lesson.mode==='idle')return;
 if(lesson.mode==='break'){
  lesson.cool-=dt*flow(2);s.nextGroup=lesson.cool;
  if(lesson.cool<=0){lesson.mode='idle';if(!auto381())note('Джампинг · можно открыть запись')}
  return
 }
 if(lesson.mode==='live'&&!onMat())return;
 const coached=lesson.mode==='coached'
 if(coached)lesson.elapsed+=dt/jumpTime
 else if(lesson.mode!=='live')lesson.elapsed+=dt;
 else if(aero&&!aero.paused&&!aero.error)lesson.elapsed=(aero.currentTime-leadIn)/jumpTime;
 else lesson.elapsed+=dt/jumpTime;
 let t=lesson.elapsed,live=lesson.mode==='live',exit=lesson.mode==='exit';
 if(coached&&t>=0){
  const beat=Math.min(jumpCount-1,Math.floor(t))
  lesson.hits=beat+1;lesson.cue={start:beat,beat}
 }
 if(live){
  const past=Math.floor(t-.23);
  if(past>=0&&past>lesson.checked&&past<jumpCount){
   lesson.checked=past;if(lesson.lastHit!==past&&(!lesson.cue||lesson.cue.start<past-.25))stumble()
  }
  bounce.y+=bounce.v*dt-6*dt*dt;bounce.v-=12*dt;
  if(bounce.y<=0)bounce.y=bounce.v=0
 }
 dancers.forEach((g,i)=>{
  const h=g.hero;
  if(exit){
   if(g.gone||t<g.delay)return;
   if(!g.leaving){
    g.leaving=true;g.shadow.visible=true;h.rotation.z=0;g.limbs.forEach(l=>l.rotation.z=0);
    h.position.y=0;leaveStreet(g)
   }
   if(walkPath(g,dt,t*1000)){h.visible=false;g.gone=true}
   return
  }
  if(!g.arrived){
   if(t<g.delay)return;
   if(!g.started){enterStreet(g,g.px,g.pz,.13*(i-2));g.started=true}
   if(!walkPath(g,dt,t*1000))return;
   g.arrived=true;g.shadow.visible=false
  }
  walkPose(g,t*1000,false);
  h.position.set(g.px,.33,g.pz);h.rotation.y=0;
  const cue=lesson.cue,u=cue?t-cue.start:1;
  if((live||coached)&&t<jumpCount&&u>=0&&u<1&&!cue.miss)dancePose(g,i,cue.beat+u);
  else if(live&&cue?.miss&&u>=0&&u<.55){
   const f=Math.sin(u/.55*Math.PI),side=i%2?1:-1;
   h.rotation.z=.31*f*side;h.rotation.x=.22*f;h.position.y-=.09*f;
   g.limbs[1].rotation.z=-1.52*f;g.limbs[3].rotation.z=1.13*f
  }
  else{
   h.rotation.x=h.rotation.z=0;
   g.limbs.forEach(l=>l.rotation.z=0)
  }
 });
 if(lesson.mode==='joining'&&dancers.every(g=>g.arrived)){lesson.mode='ready';if(!auto381())note('Все шесть участниц в зале. Пора включать музыку!')}
 if((live||coached)&&t>=jumpCount){
  let hits=Math.min(jumpCount,lesson.hits);
  lesson.mode='exit';syncDanceAudio();lesson.elapsed=0;bounce.y=bounce.v=0;
  dancers.forEach((g,i)=>{g.gone=g.leaving=false;g.delay=(5-i)*.94});
  s.nextGroup=55+Math.floor(Math.random()*51);
  if(coached){
   earn(staffPay382('coach',4000),words('Отличное занятие с тренером!','Great class with the coach!'),3)
   return
  }
  district.bestDance=Math.max(district.bestDance,hits);
  if(hits>=4)earn(3200+Math.min(12,hits)*250,'Группа 40+ · '+hits+' попаданий в ритм. Ещё один трек!',3);
  else toast('В такт '+hits+'/16 · нужно хотя бы 4.')
 }
 if(exit&&dancers.every(g=>g.gone)){lesson.mode='break';lesson.cool=s.nextGroup;save()}
}
if(s.nextGroup>0){lesson.mode='break';lesson.cool=s.nextGroup}
const freeJump={y:0,v:0};
function jump(){
 if(!play())return;
 if(onMat()&&lesson.mode==='live'){launch();return}
 if(!freeJump.y&&!freeJump.v){jumpIce37();freeJump.v=admin24.moon?10.7:4.2}
}
function tickJump(dt){
 if(!freeJump.y&&!freeJump.v)return;
 freeJump.y+=freeJump.v*dt-6*dt*dt;freeJump.v-=12*dt;
 if(freeJump.y<=0)freeJump.y=freeJump.v=0
}
const markers=Array.from({length:jumpCount},(_,i)=>{
 const a=document.createElement('span');a.textContent='↑';$('beatLane').append(a);return a
});
function updateTrack(){
 const active=lesson.mode==='live'&&onMat();
 $('track').hidden=!active;
 $('hud').classList.toggle('rhythm34',active);
 if(!active)return;
 const t=lesson.elapsed;
 const ready=t>-.23&&t<jumpCount-.77&&Math.abs(t-Math.round(t))<.23&&lesson.lastHit!==Math.round(t);
 $('track').classList.toggle('onBeat',ready);
 $('freeHop')?.classList.toggle('onBeat',ready);
 markers.forEach((m,i)=>{
  const delta=i-t;
  m.hidden=delta<-.54||delta>2.42;
  if(!m.hidden){m.style.left=(80-delta*33)+'%';m.className=i===lesson.lastHit?'hit':Math.abs(delta)<.23?'now':''}
 });
 $('grade').textContent=tr(lesson.until>t?lesson.flash:t<-.3?'Готовься':touchInput.active?'Прыжок':'ПРОБЕЛ')+'   ·   '+lesson.hits+'/'+jumpCount
}
const furniture=[
 ['Маникюрный стол Lumi Pro',4600,1],['Стеллаж лаков',2800,1],
 ['Скамья для отдыха',3600,2],['Шкафчики',5100,2]
];
const pieces=furniture.map(([,cost,room],i)=>{
 const a=group(rooms[room].inside);
 if(i===0){
  a.position.set(-1.87,0,-1.6);
  const rose=0xce8f71,ivory=0xfff3ee,berry=0x61324c;
  obj(a,ivory,0,1.065,0,3.08,.12,.92);
  obj(a,rose,0,.988,0,3.06,.04,.89);
  for(const side of [-1,1]){
   const x=side*1.17;
   obj(a,berry,x,.53,0,.64,.9,.79);
   obj(a,rose,x,.08,0,.59,.13,.69);
   for(let j=0;j<4;j++){
    obj(a,0xe9babf,x,.2+.22*j,.4,.6,.204,.04);
    obj(a,rose,x,.24+.22*j,.434,.24,.028,.03)
   }
  }
  // Articulated lamp, UV dryer, bottle rack and a recessed dust extractor.
  cyl(a,rose,-1.35,1.56,-.27,.039,.89);
  obj(a,rose,-.92,2.13,-.27,.96,.057,.058).rotation.z=.34;
  obj(a,berry,-.18,2.26,-.27,.9,.096,.2);
  obj(a,0xffefd7,-.18,2.22,-.27,.86,.036,.21);
  obj(a,rose,-.88,1.26,.08,.56,.27,.54);
  obj(a,berry,-.88,1.24,.354,.46,.18,.018);
  obj(a,0xbfa7ff,-.88,1.31,.37,.45,.028,.02);
  for(let i=0;i<8;i++){
   const x=.52+i%4*.227,z=i<4?.13:-.17;
   cyl(a,uniforms[i%6],x,1.22,z,.074,.19);cyl(a,rose,x,1.38,z,.043,.15)
  }
  for(let j=-5;j<=5;j++)obj(a,rose,j*.042,1.126,.31,.016,.002,.112);
  mergeFixed(a,[],true)
 }
 if(i===1){
  for(let k=0;k<3;k++){
   obj(a,white,-1.92,1.36+k*.44,-5.17,2.22,.09,.38);
   for(let j=0;j<7;j++)cyl(a,uniforms[(j+k)%6],-2.8+j*.29,1.52+k*.44,-5.12,.093,.23)
  }
 }
 if(i===2){
  obj(a,0xcb803e,-3.29,.52,.33,.68,.14,2.3);
  for(let j of [-1,1])obj(a,dark,-3.29,.25,.33+j*.91,.42,.52,.1)
 }
 if(i===3)for(let k=0;k<3;k++){
  obj(a,metal,3.44,1,.83-k*.76,.5,2,.73);
  obj(a,gold,3.17,1.32,.83-k*.76,.05,.22,.08)
 }
 return a
});
function nailBonus(){return (s.furn[0]?800:0)+(s.extras.mirror?400:0)}
function syncFurniture(){basicDesk.visible=!s.furn[0];pieces.forEach((a,i)=>a.visible=!!s.furn[i]&&(i!==0||s.stage>=6))}
