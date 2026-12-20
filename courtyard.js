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
  request:'Метлу нашёл, спасибо. Скинь фотку бокса, покажу мужикам, куда теперь ездить за чистыми фарами.',
  reply:'Сосед уже спрашивал, почём аренда. Сказал, что место занято.',
  task:'Обслужи первую машину',goal:1,value:()=>s.stats.count[0],at:[0,3.8]},
 {id:'hoop',name:'Санёк',title:'Три точки',theme:'Овертайм',color:'#ffbe66',base:'#512848',
  request:'Кольцо я подкрутил. Теперь, если промажешь, на него уже не свалишь. Забьёшь со всех трёх меток?',
  reply:'Ладно, мяч твой. А время я запомнил. Реванш завтра?',
  task:'Забей с трёх меток',goal:3,value:()=>district.rounds?3:district.round?.step||0,at:[-10,1]},
 {id:'plant',name:'Соня',title:'Машины района',theme:'Реснички',color:'#ff91c0',base:'#50204d',
  request:'Ищу свою первую машину для выставки у ТЭЦ. Розовую. С ресничками. Смотри номера, таких у нас тринадцать. Машин, не ресничек.',
  reply:'Вот она! На выставку поедем последними, а то все сразу разойдутся.',
  task:'Собери разные модели',goal:regularCars.length,value:()=>Object.keys(district.cars).length,at:[0,3.8]},
 {id:'mural',name:'Лера',title:'Цвет заката',theme:'Сакура',color:'#ffd5be',base:'#902d55',
  request:'Видел горы на стене у ПВЗ? Хочу такие же цвета на ногтях. Образец оставила на столе в салоне.',
  reply:'Мой первый маникюр с видом на горы. И всё это в гаражах!',
  task:'Повтори рисунок на обеих руках',goal:1,value:()=>district.nailMatches,stage:6,at:[6.15,.42]},
 {id:'tree',name:'Зоя Петровна',title:'Ритм сорок плюс',theme:'Диско',color:'#d2ff74',base:'#38305e',
  request:'Тренер, без поблажек. Сначала фото у ёлки, потом покажешь, как попасть в бит хотя бы восемь раз за занятие.',
  reply:'На бис! Я уже позвала половину подъезда. Вторая половина тоже идёт.',
  task:'Попади в ритм за одно занятие',goal:8,value:()=>district.bestDance,stage:8,at:[16,1.05]},
 {id:'stop',name:'Тимур',title:'Последний автобус',theme:'Пиксель',color:'#84deff',base:'#191a5b',
  request:'Парни приехали на двенадцатом и опять пропустили остановку. Сфоткай им вывеску и проведи три сеанса в клубе.',
  reply:'На обратный автобус тоже опоздали. Бронируй ещё три места.',
  task:'Заверши сеансы в ПК-клубе',goal:3,value:()=>s.stats.count[4],stage:9,at:[26.25,1.15]}
];
const storyById=id=>storyCards.find(card=>card.id===id);
const storyOpen=card=>card.stage===9?club.open:s.stage>=(card.stage||4);
const storyDone=card=>district.completed.includes(card.id);
const storyCount=card=>Math.min(card.goal,card.value());
const gotPicture=id=>!!district.photos[id];
const carCount=()=>Object.keys(district.cars).length;
const yardBonus=900;
const yardInbox=[];
function queueYardNews(message){
 if(!yardInbox.includes(message))yardInbox.push(message)
}
const jobOptions={
 car:['Машины',2],nails:['Маникюр',1],lounge:['Гости лаунжа',1],
 pc:['Сеансы в клубе',2],dance:['Занятие в зале',1],job:['Любые заказы',3],
 basket:['Попадания в кольцо',2],far:['Бросок с 6 м',1],picture:['Разные снимки',2],round:['Раунд «Три точки»',1]
};
function todayRequest(){
 if(s.stage<4||s.failed)return;
 const day=dayNumber();
 if(district.today?.day!==day){
  const pool=['car','job'];
  if(s.stage>=6)pool.push('nails');
  if(s.stage>=7)pool.push('lounge');
  if(s.stage>=8&&!s.emptyGym)pool.push('dance');
  if(club.open&&(club.pcs||club.console))pool.push('pc');
  const games=['basket','picture','far','round'];
  district.today={day,options:[pool[(day-1)%pool.length],games[(day-1)%games.length]],tally:{},snaps:[],paid:false}
 }
 return district.today
}
function yardEvent(type,id){
 const today=todayRequest();
 if(!today)return;
 if(type==='car'&&ticket)district.cars[regularCars.indexOf(ticket)]=true;
 if(today.paid)return;
 const point=name=>{today.tally[name]=(today.tally[name]||0)+1};
 if(type==='picture'){
  if(today.snaps.includes(id))return;
  today.snaps.push(id)
 }
 point(type);
 if(['car','nails','lounge','pc','dance'].includes(type))point('job');
 if(today.options.some(name=>today.tally[name]>=jobOptions[name][1])){
  today.paid=true;district.banked+=yardBonus;
  queueYardNews('Двор · Задание дня выполнено. Забери премию в телефоне.')
 }
}
function collectYardBonus(){
 if(s.failed||!district.banked||s.stage<4)return;
 const amount=district.banked;district.banked=0;district.bonus+=amount;
 s.cash+=amount;s.daily+=amount;record('Премии двора',amount);sync();
 for(let i=yardInbox.length-1;i>=0;i--)if(yardInbox[i].includes('Задание дня'))yardInbox.splice(i,1);
 note('Двор · +'+rub(amount)+' · Премии двора');openDistrict('stories')
}
function syncCourtyard(){
 if(s.stage<4||s.failed)return;
 todayRequest();
 for(const card of storyCards){
  if(storyDone(card)||!storyOpen(card)||!gotPicture(card.id)||storyCount(card)<card.goal)continue;
  district.completed.push(card.id);
  if(district.focus===card.id)district.focus='';
  queueYardNews('Двор · '+card.name+' · Открыта вывеска «'+card.theme+'»')
 }
 syncDistrictArt()
}
function yardGoal(){
 if(photoMode==='free')return 'Камера';
 if(photoMode)return 'Двор · '+landmarks[photoMode].title;
 if(district.round&&onCourt())return 'Три точки · '+district.round.step+'/3';
 const card=storyById(district.focus);
 if(!card||!storyOpen(card)||storyDone(card))return '';
 if(!gotPicture(card.id))return 'Двор · '+landmarks[card.id].title;
 return card.task+' '+storyCount(card)+'/'+card.goal
}
function yardPin(){
 if(photoMode==='free')return null;
 if(photoMode)return landmarks[photoMode].spot;
 if(district.round)return roundSpots[district.round.step];
 const card=storyById(district.focus);
 if(!card||!storyOpen(card)||storyDone(card))return null;
 return gotPicture(card.id)?card.at:landmarks[card.id].spot
}
function focusStory(id){
 const card=storyById(id);
 if(!card||!storyOpen(card)||storyDone(card))return;
 district.focus=district.focus===id?'':id;
 if(!district.focus){sync();openDistrict('stories',id);return}
 closePage();note('Двор · Следуй за мятной меткой на карте')
}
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
 if(s.stage<4||s.failed||carrying()||photoMode||lesson.mode==='live'||shot.mode==='flying'||shot.mode==='return')return;
 district.focus='';district.round={step:0,time:0,started:false};
 shot.mode='idle';shot.streak=0;closePage();
 note('Двор · Возьми мяч слева от мойки. Бросай с подсвеченной метки.')
}
function stopRound(){
 district.round=null;sync();openDistrict('stories','hoop')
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
 yardEvent('basket');
 if(shot.distance>=6)yardEvent('far');
 const r=district.round;
 if(!r||shot.mark!==r.step)return;
 r.step++;
 if(r.step===3){
  const best=!district.bestRound||r.time<district.bestRound;
  if(best)district.bestRound=r.time;
  district.round=null;district.rounds++;yardEvent('round');
  note('Двор · '+(best?'Новый рекорд':'Три точки')+' · '+r.time.toFixed(1)+' с');yardChime()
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
 if(busy||coachDelay<(s.stats.count[0]===0?.12:.87)){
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
