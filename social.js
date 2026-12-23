'use strict';
// Each party shares a booking. Keep two reusable companion rigs per venue.
const companions=Array.from({length:4},()=>{
 const g=person(0,teal);g.hero.visible=false;residents.push(g);return g
});
function partySize(g=guests[2]){return 1+(g.party?.length||0)}
function partyLabel(g=guests[2]){return partySize(g)>1?' +'+(partySize(g)-1):''}
function friends(exclude,roll=Math.random()){
 const pool=loungeRoster.map((_,i)=>i).filter(i=>i!==exclude);
 return Array.from({length:roll<.09?0:roll<.58?1:2},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0])
}
function gather(ps,ids,phase='arriving'){
 const team=companions.slice(ps?2:0,ps?4:2);
 team.forEach((g,j)=>{
  g.hero.visible=false;g.mode=null;
  if(ids[j]==null)return;
  dress(g,loungeRoster[ids[j]]);
  const side=j?1:-1;
  g.spot=ps?[29.91,-3.39+side*.71]:[9.72+side*.81,-3.43];
  const x=ps?26.25+side*.77:9.9-.81*(j+1);
  enterStreet(g,x,ps?1.37:.46,.38+side*.63);
  g.hero.position.x+=.85*(j+1);
  g.mode='arriving';
  if(phase==='playing')seatFriend(g,ps);
  else if(['seating','waiting'].includes(phase)){
   g.hero.position.set(x,0,1.37);g.walk=[]
  }
 })
}
function seatFriend(g,ps){
 const [x,z]=g.spot;
 g.hero.position.set(x,0,z);g.hero.rotation.y=ps?Math.PI/2:(9.72-x)*.28;
 sit(g,true,ps?.12:.23);g.mode='playing';g.moving=false;
 walkPoseSeated(g,ps)
}
function walkPoseSeated(g,ps){
 for(const i of [1,3]){
  g.limbs[i].rotation.x=ps?-.94:-.56;
  g.limbs[i].elbow.rotation.x=ps?-.83:-.71
 }
}
function tickParty(ps,phase,dt,t){
 for(let i=ps?2:0;i<(ps?4:2);i++){
  const g=companions[i];if(!g.mode)continue;
  const [x,z]=g.spot,aisle=ps?27.76:8.36;
  if(!phase||['fromSofa','out','leaving'].includes(phase)){
   if(g.mode!=='out'){
    const fromSeat=g.mode==='playing';
    leaveStreet(g);g.mode='out';
    if(fromSeat)g.walk.unshift(...(ps?[[aisle,z],[aisle,.84]]:[[x,-2.86],[8.95,-2.86],[8.95,-.16]]))
   }
   if(walkPath(g,dt,t,3.05)){g.hero.visible=false;g.mode=null}
   continue
  }
  if(g.mode==='arriving'&&walkPath(g,dt,t,ps?2.45:2.62)){
   g.mode='waiting';g.hero.rotation.y=ps?1.4:-.35
  }
  if(g.mode==='waiting'&&['toSofa','seated','seating','playing'].includes(phase)){
   g.mode='seating';
   g.walk=ps?[[aisle,.84],[aisle,z],[x,z]]:[[x<9?8.86:9.55,-.68],[x<9?8.86:9.55,-2.87],[x,-2.94],[x,z]]
  }
  if(g.mode==='seating'&&walkPath(g,dt,t,2.77))seatFriend(g,ps);
  if(g.mode==='playing'&&(ps||phase!=='seated')){
   g.limbs[1].rotation.x=(ps?-.94:-.56)+.1*Math.sin(t*.005+i);
   g.hero.rotation.y=(ps?1.57:(9.72-x)*.28)+.09*Math.sin(t*.002+i)
  }
 }
}
const reception=group(lounge,1.24,0,2.39);
obj(reception,0x302339,0,.49,0,1.16,.94,.46);
for(let i=-5;i<=5;i++)obj(reception,0x996149,i*.10,.48,.235,.055,.82,.035);
obj(reception,0x231832,0,1,0,1.26,.092,.58);
obj(reception,0xffcb71,0,.93,.256,1.17,.029,.035);
sign(reception,'LOUNGE',0,.61,.27,.87,.23,'#302339','#ffd89b');
obj(reception,metal,.22,1.15,0,.064,.23,.06);
obj(reception,dark,.22,1.31,0,.46,.29,.06);
obj(reception,0xb7e4ff,.22,1.31,-.033,.42,.25,.01);
cyl(reception,metal,0,.29,-.82,.065,.52);
cyl(reception,dark,0,.09,-.82,.31,.06);
obj(reception,violet,0,.56,-.82,.55,.13,.51);
obj(reception,violet,0,.94,-1.06,.55,.68,.11);
mergeFixed(reception,[],true);
function loungeDuty(dt,t){
 const g=crew[2],h=g.hero,active=guests[2].state==='ready'&&s.coals>0;
 if(!g.mode){
  h.position.set(11.14,0,-.03);h.rotation.y=0;sit(g,true,.12);g.mode='desk'
 }
 if(g.mode==='desk'){
  if(!active)return false;
  g.mode='rise';g.blend=0
 }
 if(g.mode==='rise'||g.mode==='lower'){
  const up=g.mode==='rise';
  g.blend=Math.min(1,g.blend+dt*2.7);
  const a=up?1-g.blend:g.blend;
  sit(g,false);h.position.y=.12*a;g.rig.position.y=-.233*a;
  for(const k of [0,2]){
   g.limbs[k].rotation.x=-1.49*a;g.limbs[k].knee.rotation.x=1.49*a;g.limbs[k].knee.scale.y=1+.265*a
  }
  if(g.blend===1){
   if(up){g.walk=[[10.44,-.06],[10.44,-1.39]];g.mode='approach'}
   else{sit(g,true,.12);g.mode='desk'}
  }
  return false
 }
 if(g.mode==='return'){
  if(walkPath(g,dt,t,1.64)){g.mode='lower';g.blend=0;h.rotation.y=0}
  return false
 }
 if(!active){
  g.walk=[[10.44,-.06],[11.14,-.03]];g.mode='return';return false
 }
 if(!walkPath(g,dt,t,1.64))return false;
 g.mode='serve';h.rotation.y=2.65;
 g.limbs[1].rotation.x=-1.67+.19*Math.sin(t*.006);g.limbs[1].elbow.rotation.x=-.63;
 g.limbs[3].rotation.x=-1.1;
 return true
}
// Reuse one texture per speaker. Depth testing hides speech behind walls.
const talking=new Set();
function say(g,text,delay=0){
 if(!g.bubble){
  const cv=document.createElement('canvas');cv.width=640;cv.height=112;
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
  const sprite=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,transparent:true}));
  scene.add(sprite);g.bubble={sprite,map,c:cv.getContext('2d')}
 }
 const b=g.bubble,c=b.c,employee=crew.includes(g)||g===host;
 c.clearRect(0,0,640,112);c.fillStyle=employee?'#b0f8e2':'#fffaf1';
 c.beginPath();if(c.roundRect)c.roundRect(2,2,636,88,30);else c.fillRect(2,2,636,88);
 c.moveTo(300,85);c.lineTo(320,110);c.lineTo(340,85);c.fill();
 c.fillStyle='#192137';c.font='bold 34px Arial';c.textAlign='center';c.fillText(text,320,58,592);
 b.map.needsUpdate=true;b.sprite.visible=false;b.time=-delay;talking.add(g)
}
function speechTick(dt){
 nextGreeting=Math.max(0,nextGreeting-dt);
 for(const g of talking){
  const b=g.bubble,h=g.hero,p=h.position;
  b.time+=dt;
  const d=Math.hypot(s.x-p.x,s.z-p.z);
  b.sprite.visible=h.visible&&b.time>=0&&b.time<3.2&&d<10;
  if(b.time>=3.2||!h.visible){talking.delete(g);continue}
  if(!b.sprite.visible)continue;
  const w=Math.min(3.2,Math.max(1.38,d*.54));
  b.sprite.scale.set(w,w*.175,1);
  b.sprite.position.set(p.x,p.y+(g.seat?1.86:2.08)*h.scale.y+w*.095,p.z);
  b.sprite.material.opacity=Math.min(1,b.time*7,(3.2-b.time)*4)
 }
}
const carRequests=['Помоете машину по кругу?','Отполируете фары?','Почистите диски?','Помоете кузов и отполируете фары?','Стёкла отмоете?','Можно комплексную мойку?'];
function requestService(i){
 const g=guests[i],en=s.lang==='en';
 const hired=[s.workers,s.nailStaff,s.barStaff][i];
 const stocked=[phase!=='foam'||s.foam>0,s.polish,s.coals][i];
 if(i!==2){
  say(g,i===0?(en?tr(job[0])+' please!':carRequests[services.indexOf(job)]||job[0]):
   (en?'Can you match this nail design?':'Сделаете маникюр по фото?'));
  if(hired&&stocked)say(crew[i],(en?['I’ll get started!','Of course, have a seat!']:
   ['Сейчас займусь машиной!','Конечно, присаживайтесь!'])[i],2.65)
 }
 if(i>0&&(!hired||!stocked))note((i===1?'Маникюр · ':'Кальянная · ')+(stocked?g.persona.name:'Пополните запасы'))
}
function clubChat(i,a){
 const en=s.lang==='en',n=(a.party?.length||0)+1;
 say(clubGuests[i],i===6?(en?'PS5 for '+n+', please!':['','Можно на PS5 поиграть?','PS5 на двоих свободна?','Нас трое. PS5 свободна?'][n]):
 (en?'Can I use ':'Можно за ')+seats[i].label+'?');
 if(club.admin)say(host,en?'Ready, go ahead!':'Запускаю, проходите!',2.65)
}
restoreClub();

// Resolve actors separately from buildings. A player already overlapping a seat can always step away.
function clearOfPeople(x,z){
 for(const g of residents){
  if(g===rider?!courier.visible:!g.hero.visible)continue;
  const p=g===rider?courier.position:g.hero.position;
  const dx=x-p.x,dz=z-p.z;
  if(Math.abs(dx)>.68||Math.abs(dz)>.68)continue;
  // The salon has narrow aisles. Leave room to slide past a seated customer.
  const inside=x>4&&x<12&&z<2.5;
  const r=inside?(g.seat?.25:.31):g===rider?.67:g.seat?.42:neighbours.includes(g)?.35:.51;
  const d=dx*dx+dz*dz;
  if(d<r*r&&d<(s.x-p.x)**2+(s.z-p.z)**2)return false
 }
 return true
}
const greetings=[
 ['Что-то случилось?','Everything okay?'],['Слушаю тебя!','I’m listening.'],
 ['Ты ко мне?','Looking for me?'],['Привет, сосед!','Hey, neighbor!'],
 ['Подсказать дорогу?','Need directions?'],['Как сам?','How’s it going?'],
 ['О, кого я вижу!','Look who it is!'],['Ты по делу?','Need something?'],
 ['Здорово! Как бизнес?','Hey! How’s business?'],['Здесь скользко, осторожно!','Careful, it’s icy!']
];
const returnLines=[
 [['Опять ты! Всё в порядке?','You again! All good?'],['Так и знал, что вернёшься.','Knew you’d be back.']],
 [['Ещё что-то подсказать?','Anything else?'],['Я уже опаздываю!','I’m already late!']],
 [['Снова здороваться будем?','Saying hi again?'],['Ну, что на этот раз?','What is it this time?']],
 [['Сосед, ты забыл что-то?','Forgot something, neighbor?'],['Опять встретились!','We meet again!']]
];
function sixSeven(g){
 if(!g.persona?.child)return;
 const u=1-g.pauseFor/1.95,weight=Math.min(1,u*7,(1-u)*7);
 for(const side of [-1,1]){
  const arm=g.limbs[side+2],beat=side*Math.sin(u*Math.PI*6);
  arm.rotation.x=-weight*(.4+.22*beat);
  arm.rotation.z=side*(.09+.29*weight);
  arm.elbow.rotation.x=-.14-weight*(1.16+.42*beat);
  arm.elbow.rotation.y=side*weight*1.42
 }
}
let nextGreeting=0;
function yieldToPlayer(g,dx,dz,dt,t){
 const p=g.hero.position,x=s.x-p.x,z=s.z-p.z,dist=Math.hypot(x,z);
 if(dist>1.85){
  if(g.met&&neighbours.includes(g)&&talking.delete(g))g.bubble.sprite.visible=false;
  g.met=false;g.pauseFor=0;return false}
 if(dist<1.46&&!g.met){
  g.met=true;
  const index=neighbours.indexOf(g),casual=index>=0,count=g.helloCount||0;
  g.pauseFor=casual?(g.social&&count<2?1.95:0):.2;
  g.sixSeven=false;
  if(casual&&g.social&&count<2){
   g.helloCount=count+1;
   g.sixSeven=!!g.persona.child&&!count&&Math.random()<.04;
   const id=(index+g.look)%4;
   const lines=g.persona.child?(count?[['А я тебя уже видел!','I just saw you!'],['Догоняй!','Catch me!']]:[['Будешь в снежки?','Snowball fight?'],['А у тебя есть санки?','Do you have a sled?']]):
    count?returnLines[id]:[greetings[id],greetings[id+4]];
   const line=g.sixSeven?['Смотри, как умею!','Watch this!']:lines[Math.floor(Math.random()*lines.length)];
   if(lesson.mode!=='live')say(g,words(...line))
  }else if(!casual&&Math.random()<.12&&g!==guests[2]&&g!==companions[0]&&g!==companions[1]&&!nextGreeting&&!talking.has(g)&&!g.seat&&lesson.mode!=='live'&&
    (g.state==='in'||g.mode==='arriving')&&p.z>=2.45&&!(p.z>5.6&&p.z<12)){
   say(g,words(...greetings[4+Math.floor(Math.random()*6)]));nextGreeting=3.6
  }
 }
 if(g.pauseFor>0){
  g.pauseFor=Math.max(0,g.pauseFor-dt);walkPose(g,t,false);
  if(g.sixSeven)sixSeven(g);
  const a=Math.atan2(x,z)-g.hero.rotation.y;
  g.hero.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*9);
  return true
 }
 const length=Math.hypot(dx,dz);
 if(length<.001||dist>1.04||dx*x+dz*z<=0)return false;
 const ux=dx/length,uz=dz/length,side=x*uz-z*ux;
 if(Math.abs(side)>.59)return false;
 const offset=(side>0?1:-1)*Math.min(.12,dt*1.56);
 if(Math.abs(uz)>.7||p.z<2.5||p.z>5.55&&p.z<12.1)p.x-=offset*uz;
 else p.z+=offset*ux;
 walkPose(g,t,true,Math.abs(offset));return true
}
