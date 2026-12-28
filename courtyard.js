'use strict';
// All clocks and rewards live in the player's save. No real-time streaks.
const district=s.district??={
 photos:{},featured:'',theme:'',sign:'',cars:{},bestDance:0,nailMatches:0,
 round:null,bestRound:0,rounds:0,banked:0,bonus:0,completed:[],focus:''
};
// For returning players the old queue was a fixed cycle. Exclude an unfinished car.
if(!district.imported){
 const oldCount=Math.min(modelOrder.length,s.stats.count[0],s.orders-(s.pending?1:0));
 for(let n=0;n<oldCount;n++)district.cars[modelOrder[n]]=true;
 district.imported=true
}
const roundSpots=[[-12.98,-2.16],[-6.85,-1.28],[-10,1.12]];
const storyCards=[
 {id:'garage',name:'Дядя Миша',title:'Первая реклама',theme:'Турбо',color:'#88ffdf',base:'#103f4a',
  task:'Обслужи первую машину',goal:1,value:()=>s.stats.count[0],at:[0,3.8]},
 {id:'hoop',name:'Санёк',title:'Три точки',theme:'Овертайм',color:'#ffbe66',base:'#512848',
  task:'Забей с трёх меток',goal:3,value:()=>district.rounds?3:district.round?.step||0,at:[-10,1]},
 {id:'plant',name:'Соня',title:'Машины района',theme:'Реснички',color:'#ff91c0',base:'#50204d',
  task:'Собери разные модели',goal:regularCars.length,value:()=>Object.keys(district.cars).length,at:[0,3.8]},
 {id:'mural',name:'Лера',title:'Цвет заката',theme:'Сакура',color:'#ffd5be',base:'#902d55',
  task:'Повтори рисунок на обеих руках',goal:1,value:()=>district.nailMatches,stage:6,at:[6.15,.42]},
 {id:'tree',name:'Зоя Петровна',title:'Ритм сорок плюс',theme:'Диско',color:'#d2ff74',base:'#38305e',
  task:'Попади в ритм за одно занятие',goal:8,value:()=>district.bestDance,stage:8,at:[16,1.05]},
 {id:'stop',name:'Тимур',title:'Последний автобус',theme:'Пиксель',color:'#84deff',base:'#191a5b',
  task:'Заверши сеансы в ПК-клубе',goal:3,value:()=>s.stats.count[4],stage:9,at:[26.25,1.15]}
];
const storyById=id=>id==='mega'?megaSign:storyCards.find(card=>card.id===id);
const storyOpen=card=>card.stage===9?club.open:s.stage>=(card.stage||4);
const storyDone=card=>card.id==='mega'?s.secret?.state==='opened':district.completed.includes(card.id);
const storyCount=card=>Math.min(card.goal,card.value());
const gotPicture=id=>!!district.photos[id];
const megaSign={id:'mega',theme:'Супер Мега',color:'#ffe278',base:'#381751'};
const yardInbox=[];
// Honour unclaimed awards once when migrating old saves.
if(district.banked){
 s.cash+=district.banked;district.bonus+=district.banked;record('Премия',district.banked);district.banked=0
}
delete district.today;delete district.focus;
function syncCourtyard(){
 if(s.stage<4||s.failed)return;
 for(const card of storyCards){
  if(storyDone(card)||!storyOpen(card)||storyCount(card)<card.goal)continue;
  district.completed.push(card.id);
  if(card.id!=='garage')yardInbox.push('Склад · Открыта вывеска «'+card.theme+'»')
 }
 syncDistrictArt()
}
function yardGoal(){
 if(photoMode)return 'Камера';
 if(district.round&&onCourt())return 'Три точки · '+district.round.step+'/3';
 return ''
}
function yardPin(){return district.round?roundSpots[district.round.step]:null}
function yardChime(){
 if(s.quiet)return;
 if(!s.music||!audioCtx?.createOscillator||audioCtx.state!=='running'||lesson.mode==='live')return;
 const t=audioCtx.currentTime;
 [587,740,880].forEach((hz,i)=>{
  const at=t+.078*i,o=audioCtx.createOscillator(),v=audioCtx.createGain();
  o.frequency.value=hz;v.gain.setValueAtTime(.0001,at);
  v.gain.exponentialRampToValueAtTime(.0012*s.music,at+.013);
  v.gain.exponentialRampToValueAtTime(.0001,at+.35);
  o.connect(v);v.connect(audioCtx.destination);o.start(at);o.stop(at+.36)
 })
}
function yardFrame(dt,now){
 if(play()&&yardInbox.length&&$('notice').hidden&&lesson.mode!=='live'&&!photoMode){
  note(yardInbox.shift());yardChime()
 }
 roundFrame(dt);photoFrame();coachFrame(dt);nightSign(now)
}

// A second way to play on the half-court. Only the release point counts.
const courtMarks=roundSpots.map(([x,z],i)=>{
 const ring=group(scene,x,.064,z);
 const mat=new T.MeshBasicMaterial({color:0x73ffda});
 const line=new T.Mesh(new T.TorusGeometry(.87,.037,5,50),mat);
 line.rotation.x=Math.PI/2;ring.add(line);
 const tag=sign(ring,'0'+(i+1),0,.014,0,.62,.41,'#133940','#a8ffe1');
 tag.rotation.x=-Math.PI/2;
 ring.visible=false;
 return {ring,mat}
});
function startRound(){
 if(s.duel)return toast('Сначала закончи матч 33');
 if(s.stage<4||s.failed||photoMode||lesson.mode==='live'||shot.mode==='flying'||shot.mode==='return')return;
 district.round={step:0,time:0,started:false};
 shot.mode='idle';shot.streak=0;closePage();
 note('Возьми мяч слева от мойки. Бросай с подсвеченной метки.')
}
function stopRound(){
 district.round=null;sync();openPage('store')
}
function roundFrame(dt){
 const playRound=district.round;
 if(playRound&&playRound.started&&play())playRound.time+=dt;
 for(let i=0;i<3;i++){
  const mark=courtMarks[i].ring;
  mark.visible=!!playRound&&i===playRound.step&&!photoMode;
 }
}
function atShotSpot(){
 if(!district.round)return false;
 const [x,z]=roundSpots[district.round.step];
 return Math.hypot(s.x-x,s.z-z)<=.93
}
function roundPrompt(){
 const r=district.round;
 if(!r)return;
 const [x,z]=roundSpots[r.step];
 if(shot.mode==='idle')return ['Три точки · со всех меток по порядку','Взять мяч',()=>{shot.mode='held';shot.streak=0}];
 if(shot.mode==='held'&&!atShotSpot())return [directionTo(x,z)+' · Метка '+(r.step+1)+'/3 · '+Math.hypot(s.x-x,s.z-z).toFixed(1)+' м'];
 if(shot.mode==='held')return ['Метка '+(r.step+1)+'/3 · '+(r.started?r.time.toFixed(1)+' с':'Старт с первого броска'),touchInput.active?'Удерживай для броска':'Удерживай E',chargeShot]
}
function markShot(){
 shot.distance=rangeToRim();shot.mark=-1;
 if(atShotSpot()){shot.mark=district.round.step;district.round.started=true}
}
function basketLanded(){

 const r=district.round;
 if(!r||shot.mark!==r.step)return;
 r.step++;
 if(r.step===3){
  const best=!district.bestRound||r.time<district.bestRound;
  if(best)district.bestRound=r.time;
  district.round=null;district.rounds++;
  note((best?'Новый рекорд':'Три точки')+' · '+r.time.toFixed(1)+' с');yardChime()
 }else toast('Попадание! · '+r.step+'/3');
 sync()
}

// The dot follows one accessible unfinished patch. Reuse vectors and hide the guide
// while spraying so the player sees the surface rather than a second crosshair.
const coachPoint=new T.Vector3(),coachDir=new T.Vector3();
let coachMesh,coachDelay=0;
function coachFrame(dt){
 const dot=$('coachDot');
 if(!play()||action!==useTool||!tool.visible||!coachPoint.project){
  if(!dot.hidden)dot.hidden=true;
  coachMesh=null;coachDelay=0;return
 }
 const busy=aim>=0&&(drag||touchInput.tool||down('KeyE'));
 coachDelay=busy?0:coachDelay+dt;
 if(busy||phase==='tint'&&aim>=0||coachDelay<(s.stats.count[0]===0?.12:.87)){
  if(!dot.hidden)dot.hidden=true;
  return
 }
 let cost=Infinity,u=0,v=0,target=null;
 for(const {mesh,left} of targets){
  if(!left)continue;
  mesh.getWorldPosition(coachPoint);
  coachDir.copy(coachPoint).sub(camera.position);
  if(mesh.userData.normal&&coachDir.dot(mesh.userData.normal)>-.045)continue;
  if(polishing&&coachDir.z>.05)continue;
  coachPoint.project(camera);
  if(coachPoint.z>1||coachPoint.z<0||Math.abs(coachPoint.x)>.92||Math.abs(coachPoint.y)>.79)continue;
  const d=coachPoint.x**2+coachPoint.y**2-(mesh===coachMesh?.13:0);
  if(d<cost){u=coachPoint.x;v=coachPoint.y;cost=d;target=mesh}
 }
 coachMesh=target;dot.hidden=!target;
 if(!dot.hidden)dot.style.transform='translate3d('+Math.round((1+u)*innerWidth/2)+'px,'+Math.round((1-v)*innerHeight/2)+'px,0)'
}
