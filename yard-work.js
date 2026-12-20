'use strict';
// Only a new lease creates a checklist. Existing leases remain furnished.
const fronts=[0,8,16,26.25];
s.drifts??=[];
const piles=[];
for(let room=1;room<=3;room++){
 const x0=fronts[room];
 for(let k=0;k<4;k++){
  const x=x0+(k%2?1:-1)*(room===3?1.67:1.55),z=k<2?.92:-1.55;
  const a=group(scene,x,.03,z),name=trash[k+1].name;
  if(!k){obj(a,red,0,.32,0,.44,.62,.34);cyl(a,dark,.1,.67,0,.08,.08)}
  if(k===1)for(let i=0;i<4;i++)obj(a,0x96643a,0,.11+i*.19,0,.72,.21,.53).rotation.y=i*.4;
  if(k===2)tire(a,0,.16,0,.48);
  if(k===3)for(let j=-1;j<2;j++)cyl(a,j?metal:red,.23*j,.17,.1*j,.106,.34);
  sign(a,'✦ '+name,0,1.08,0,1.36,.26,'#ffb331','#1e2639');
  piles.push({a,x,z,room,k,name})
 }
}
const drifts=fronts.flatMap((x,i)=>[-1,1].map(side=>{
 const a=group(scene,x+side*(i===3?2.36:1.69),0,3.98);
 for(let j=0;j<6;j++)obj(a,j%2?0xe5f2ff:white,(j%3-1)*(i===3?1.33:.94),.01,Math.floor(j/3)-.47,i===3?1.01:.78,.32+.23*Math.sin(j+1)**2,.78,bauble);
 mergeFixed(a,[],true);return a
}));
function beginCleanup(room){
 s.sweep={room,left:[0,1,2,3]};
 if(room===2)s.emptyGym=true;
 note('Бокс №'+(room+1)+' · убери мусор по жёлтым меткам')
}
function syncYardWork(){
 for(const p of piles)p.a.visible=s.sweep?.room===p.room&&s.sweep.left.includes(p.k);
 drifts.forEach((a,i)=>a.visible=s.drifts.includes(i));
 gym.visible=!s.emptyGym
}
function cleanupText(){
 if(s.sweep)return 'Бокс №'+(s.sweep.room+1)+' · уборка '+(4-s.sweep.left.length)+'/4';
 if(s.emptyGym)return 'Склад → установить батуты';
 if(s.drifts.length)return 'Сугробы · '+s.drifts.length+' · Бокс №'+(1+Math.floor(s.drifts[0]/2));
 return ''
}
function clearPile(p){
 if(!p.a.visible)return;
 s.sweep.left.splice(s.sweep.left.indexOf(p.k),1);
 if(!s.sweep.left.length){
  s.sweep=null;note(p.room===3?'Чисто! Открой ПК-клуб в телефоне':p.room===2?'Чисто! Установи батуты на Складе':'Чисто! Купи стол на Складе')
 }
 sync()
}
function installGym(){
 if(!s.emptyGym||s.sweep)return;
 s.emptyGym=false;sync();closePage();note('Зал готов · открой запись на занятие')
}
function yardWorkAction(x,z){
 if(carrying())return;
 if(s.sweep&&Math.abs(x-fronts[s.sweep.room])<3.86&&z<2.8){
  const dist=p=>Math.hypot(p.x-x,p.z-z);
  const p=piles.filter(p=>p.a.visible).sort((a,b)=>dist(a)-dist(b))[0];
  if(p)return dist(p)<2.25?[p.name+' · '+cleanupText(),'Убрать',()=>clearPile(p)]:[cleanupText()+' · '+Math.ceil(dist(p))+' м']
 }
 if(s.emptyGym&&!s.sweep&&Math.abs(x-16)<3.8&&z<3)return [cleanupText(),'Склад',()=>openPage('store')];
 if(z>2.65&&z<5.55){
  const i=s.drifts.find(k=>Math.abs(drifts[k].position.x-x)<(k>=6?2.55:1.94));
  if(i!=null)return ['Сугробы · '+s.drifts.length,'Очистить снег',()=>{
   s.drifts=s.drifts.filter(k=>k!==i);sync();
   if(!s.drifts.length)note('Тротуар расчищен')
  }]
 }
}
function weatherChange(roll=Math.random()){
 if(s.blizzard){
  s.blizzard=false;
  s.drifts=drifts.map((a,i)=>i).filter(i=>i<2||i<4&&s.stage>=5||i<6&&s.stage>=8||club.open);
  sync();note('Буран стих · очисти тротуар у своих боксов')
 }else if(s.raining&&s.stage>=4&&!s.drifts.length&&roll<.12){
  s.blizzard=true;note('Буран · сильный ветер и снег')
 }else note(s.raining?'Снегопад · +25% за детейлинг':'Лёгкий снег · обычные тарифы')
}
// The stake is held until both players have taken three shots.
const rival=person(-16,0xdf5d38);
rival.hero.visible=false;residents.push(rival);
const challengers=[drivers[0],drivers[1],drivers[3]];
let inviteIn=55+Math.random()*65;
function placeRival(id){
 dress(rival,challengers[id]);rival.hero.visible=true;
 rival.hero.position.set(-12.4,0,-1.7);rival.hero.rotation.y=2.66;
 rival.state='match';rival.walk=[]
}
if(s.duel)placeRival(s.duel.id);
function sendHome(){
 rival.state='leaving';rival.walk=[[-11,3.38],[-22.7,3.38]];
 inviteIn=140+Math.random()*200
}
function acceptMatch(){
 if(rival.state!=='offer'||shot.mode!=='idle'||district.round||s.cash<1000||s.duel)return;
 s.cash-=1000;record('33 · ставка',-1000);
 s.duel={id:rival.id,me:0,them:0,shots:0,turn:0};
 rival.state='match';rival.walk=[[-10.7,3.47],[-12.4,-1.7]];
 shot.mode='idle';sync();note('33 · слева от мойки · по три броска')
}
function scoreLine(){
 const d=s.duel;
 return '33 · '+d.me+' – '+d.them+' · '+Math.min(3,d.shots+1)+'/3'
}
function challengerAction(){
 if(rival.state==='offer'&&!district.round&&shot.mode==='idle'&&Math.hypot(s.x-rival.hero.position.x,s.z-rival.hero.position.z)<2.9&&!carrying())
  return [rival.persona.name+' · по 3 броска · 1 000 ₽',s.cash>=1000?'Играть в 33':'Недостаточно денег',s.cash>=1000?acceptMatch:undefined]
}
function rivalTick(dt,t){
 const d=s.duel;
 if(!rival.hero.visible){
  if(s.stage<4||district.round||shot.mode!=='idle'||s.cash<1000||carrying()||(inviteIn-=dt)>0)return;
  if(!(s.x>=-13&&s.x<3.6&&s.z<5.4&&s.z>2.42||onCourt()))return;
  rival.id=Math.floor(Math.random()*challengers.length);
  dress(rival,challengers[rival.id]);rival.hero.visible=true;
  rival.hero.position.set(-22.7,0,3.53);rival.state='coming';
  rival.walk=onCourt()?[[-10,3.5],[s.x+(s.x<-10?1.14:-1.14),Math.max(-6.34,s.z-2.14)]]:[[s.x-1.42,Math.max(2.75,s.z-1.42)]]
 }
 if(rival.walk?.length){
  if(!walkPath(rival,dt,t,2.88))return;
  if(rival.state==='leaving'){rival.hero.visible=false;return}
  if(d){rival.hero.rotation.y=2.66;return}
  if(district.round||shot.mode!=='idle')return sendHome();
  rival.state='offer';rival.wait=22;say(rival,s.lang==='en'?'Three shots for ₽1,000?':'В 33 на тысячу? По три броска!')
 }
 if(rival.state==='offer'){
  const p=rival.hero.position;rival.hero.rotation.y=Math.atan2(s.x-p.x,s.z-p.z);
  if((rival.wait-=dt)<=0||district.round||shot.mode!=='idle')sendHome()
 }
}
function nextTurn(){
 const d=s.duel;if(!d||d.turn)return;
 d.shots++;if(shot.score)d.me++;
 d.turn=.001;d.hit=Math.random()<.58;shot.mode='idle';save()
}
function rivalThrow(dt){
 const d=s.duel,p=rival.hero.position;
 d.turn+=dt;
 const u=Math.max(0,Math.min(1,(d.turn-.47)/1.21));
 for(const k of [1,3])rival.limbs[k].rotation.x=-1.24-1.46*Math.min(1,d.turn*2.15)*(1-u);
 ball.position.set(p.x+(basket.x-p.x+(d.hit?0:.73))*u,1.52+.56*Math.min(1,d.turn/.47)+.97*u+5.9*u*(1-u),p.z+(basket.z-p.z)*u);
 if(d.turn<1.68)return;
 if(d.hit){d.them++;ballSound(1120);shot.flash=.34}
 say(rival,d.hit?(s.lang==='en'?'Got it!':'Есть!'):(s.lang==='en'?'Missed!':'Мимо!'));
 walkPose(rival,0,false);d.turn=0;
 shot.from={x:ball.position.x,y:ball.position.y,z:ball.position.z};shot.time=0;shot.mode=onCourt()?'return':'idle';
 if(d.shots===3){
  const pay=d.me>d.them?2000:d.me===d.them?1000:0;
  s.cash+=pay;if(pay)record(pay===1000?'33 · возврат':'33 · выигрыш',pay);
  note('33 · '+d.me+' – '+d.them+' · '+(pay===1000?'Ничья · ставка возвращена':pay?'Победа +1 000 ₽':'Поражение −1 000 ₽'));
  s.duel=null;sendHome();sync()
 }else save()
}
