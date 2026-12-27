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
 const width=i===3?4.7:3.38,a=group(scene,x+side*width/2,0,4);
 const mesh=new T.PlaneGeometry(width,3.04,22,12);
 const surface=new T.Mesh(mesh,new T.MeshStandardMaterial({color:0xe4efff,roughness:.96}));
 a.add(surface);surface.rotation.x=-Math.PI/2;surface.receiveShadow=true;
 const pos=mesh.attributes?.position;
 const id=i*2+(side>0?1:0);
 a.depth=s.drifts.includes(id)?1:0;
 surface.frustumCulled=false;
 // One surface for the shovel, rendered snow and footsteps.
 a.snowHeight=(u,v)=>{
  if(Math.abs(u)>width/2||Math.abs(v)>1.52)return 0
  const world=a.position.x+u,edge=Math.max(0,Math.min(1,(1.52-Math.abs(v))*2,(width/2-side*u)*2))
  const lane=T.MathUtils.clamp(Math.floor((u/width+.5)*3),0,2),stroke=a.cut*3-lane
  const path=stroke<=0?1:stroke>=1?0:T.MathUtils.clamp((v/3.04+.5-stroke)*7+.45,0,1)
  const h=.29+.06*Math.sin(world*2+v)+.05*Math.cos(v*4+world)+.09*v*v+.023*Math.sin(6*world-3*v)*Math.cos(5*v)
  return a.depth*edge*edge*h*path
 }
 a.update=(depth,cut)=>{
  a.depth=depth;a.cut=cut;
  a.visible=depth>.002;
  if(!pos||!a.visible)return;
  for(let k=0;k<pos.count;k++){
   pos.setZ(k,-.014+a.snowHeight(pos.getX(k),pos.getY(k)))
  }
   pos.needsUpdate=true;mesh.computeVertexNormals()
 };
 a.update(a.depth,0);return a
}));
const spade=group(scene);spade.visible=false;
obj(spade,0x317592,0,.03,0,.57,.07,.53);
obj(spade,metal,0,.06,-.261,.57,.066,.034);
obj(spade,0xb47c48,0,.49,.24,.046,1.02,.046).rotation.x=.46;
obj(spade,dark,0,.95,.48,.26,.049,.048);
let dig=null;
function ownsFront(i){return [s.stage>=2,s.stage>=5,s.stage>=8,club.open][Math.floor(i/2)]}
function flow(room){
 return 1-.22*(Number(s.drifts.includes(room*2))+Number(s.drifts.includes(room*2+1)))
}
function shovelTick(dt){
 const next=s.blizzard?Math.min(1,(s.cover||0)+dt/30):0;
 if(s.blizzard)s.cover=next;
 drifts.forEach((a,i)=>{
  const target=s.drifts.includes(i)?1:ownsFront(i)?next:0;
  if(a.depth===target)return;
  a.depth+=Math.sign(target-a.depth)*Math.min(Math.abs(target-a.depth),dt*.23);
  a.update(a.depth,0)
 });
 if(!dig)return;
 const {i}=dig,a=drifts[i],d=Math.hypot(s.x-a.position.x,s.z-4);
 if(d>3.1){a.update(a.depth,0);dig=null;spade.visible=false;return}
 dig.time+=dt;
 const u=Math.min(1,dig.time/2.1),f=u*3%1;
 a.update(a.depth,u);spade.visible=true;
 spade.position.set(a.position.x+(Math.floor(u*3)-1)*(i>=6?4.7:3.38)/3,.06+.32*f*f,5.25-f*2.52);
 spade.rotation.x=-.44*Math.sin(f*Math.PI);
 if(u===1){
  a.depth=0;a.visible=spade.visible=false;dig=null;
  s.drifts=s.drifts.filter(k=>k!==i);sync();
  if(!s.drifts.length)note('Тротуар расчищен')
 }
}
function beginCleanup(room){
 s.lockedUnit=room+1;s.sweep={room,left:[0,1,2,3]};
 if(room===2)s.emptyGym=true;
 note('Бокс №'+(room+1)+' · открой ворота')
}
function syncYardWork(){
 for(const p of piles)p.a.visible=!s.lockedUnit&&s.sweep?.room===p.room&&s.sweep.left.includes(p.k);

 gym.visible=!s.emptyGym
}
function cleanupText(){
 if(s.lockedUnit)return words('Открой бокс №','Open unit ')+s.lockedUnit;
 if(fullBag())return words('Баки слева от бокса №1','Bins left of unit 1');
 if(s.stage===2)return words('В пакете ','Bag ')+s.clean.length+'/5';
 if(s.sweep)return 'Бокс №'+(s.sweep.room+1)+' · уборка '+(4-s.sweep.left.length)+'/4';
 if(s.emptyGym)return 'Склад → установить батуты';
 if(s.drifts.length)return 'Сугробы · '+s.drifts.length+' · Бокс №'+(1+Math.floor(s.drifts[0]/2));
 return ''
}
function installGym(){
 if(!s.emptyGym||s.sweep)return;
 s.emptyGym=false;sync();closePage();note('Зал готов · открой запись на занятие')
}
function yardWorkAction(x,z){

 if(s.emptyGym&&!s.sweep&&Math.abs(x-16)<3.8&&z<3)return [cleanupText(),'Склад',()=>openPage('store')];
 if(z>2.65&&z<5.55){
  const i=s.drifts.find(k=>Math.abs(drifts[k].position.x-x)<(k>=6?2.55:1.94));
  if(dig)return ['Очистка · '+Math.floor(100*dig.time/2.1)+'%'];
  if(i!=null)return ['Снег · поток −'+Math.round(100*(1-flow(Math.floor(i/2))))+'%','Очистить снег',()=>{
   dig={i,time:0};s.yaw=Math.atan2(s.x-drifts[i].position.x,s.z-4);s.pitch=-Math.atan2(1.48,Math.max(.35,Math.hypot(s.x-drifts[i].position.x,s.z-4)))
  }]
 }
}
function weatherChange(roll=Math.random()){
 if(s.blizzard){
  s.blizzard=false;s.cover=0;
  s.drifts=drifts.map((a,i)=>i).filter(ownsFront);
  sync();note('Буран стих · очисти тротуар у своих боксов')
 }else if(s.raining&&s.stage>=4&&!s.drifts.length&&roll<.12){
  s.cover=0;s.blizzard=true;note('Буран · сильный ветер и снег')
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
 if(rival.state==='offer'&&!district.round&&shot.mode==='idle'&&Math.hypot(s.x-rival.hero.position.x,s.z-rival.hero.position.z)<2.9)
  return [rival.persona.name+' · 33',words('Поговорить','Talk'),()=>openPage('courtTalk')]
}
function rivalTick(dt,t){
 const d=s.duel;
 if(!rival.hero.visible){
  if(s.stage<4||district.round||shot.mode!=='idle'||s.cash<1000||(inviteIn-=dt)>0)return;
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
  rival.state='offer';rival.wait=22;say(rival,s.lang==='en'?'Got a minute?':'Есть минутка?')
 }
 if(rival.state==='offer'){
  const p=rival.hero.position;rival.hero.rotation.y=Math.atan2(s.x-p.x,s.z-p.z);
  if((rival.wait-=dt)<=0||district.round||shot.mode!=='idle')sendHome()
 }
}
function nextTurn(){
 const d=s.duel;if(!d||d.turn)return;
 d.shots++;if(shot.score)d.me++;
 d.turn=.001;d.aim=(Math.random()-.5)*.49;d.flight=null;shot.mode='idle';save()
}
function rivalThrow(dt){
 const d=s.duel,p=rival.hero.position;
 if(d.aim==null){d.aim=d.hit?0:.32;d.turn=.001;delete d.hit}
 const prev=d.turn;
 d.turn+=dt;
 const u=Math.min(1,d.turn/.47);
 for(const k of [1,3])rival.limbs[k].rotation.x=-1.24-1.46*u*Math.max(0,1-(d.turn-.47)*1.6);
 const x=p.x+.18,z=p.z-.34;
 if(d.turn<.47){
  if(u<.55&&shot.from){
   const v=u/.55,from=shot.from;
   ball.position.set(from.x+(x-from.x)*v,from.y+(1.6-from.y)*v+2*v*(1-v),from.z+(z-from.z)*v)
  }else ball.position.set(x,1.6+.48*Math.max(0,(u-.55)/.45),z);
  return
 }
 if(!d.flight){
  const time=1.27;
  d.flight={pos:{x,y:2.08,z},v:{x:(basket.x+d.aim-x)/time,y:(basket.y-2.08)/time+4.905*time,z:(basket.z-z)/time},made:false}
 }
 const f=d.flight;
 if(advanceBall(f.pos,f.v,d.turn-Math.max(.47,prev))&&!f.made){
  f.made=true;ballSound(1120);shot.flash=.34
 }
 ball.position.copy(f.pos);
 shot.flash=Math.max(0,shot.flash-dt);net.scale.y=1+.45*Math.sin(shot.flash*9);
 if(d.turn<2.39)return;
 if(f.made)d.them++;
 say(rival,f.made?(s.lang==='en'?'Got it!':'Есть!'):(s.lang==='en'?'Missed!':'Мимо!'));
 walkPose(rival,0,false);d.turn=0;d.flight=null;
 shot.from={...f.pos};shot.time=0;shot.score=false;shot.mode=onCourt()?'return':'idle';
 if(d.shots===3){
  const pay=d.me>d.them?2000:d.me===d.them?1000:0;
  s.cash+=pay;if(pay)record(pay===1000?'33 · возврат':'33 · выигрыш',pay);
  note('33 · '+d.me+' – '+d.them+' · '+(pay===1000?'Ничья · ставка возвращена':pay?'Победа +1 000 ₽':'Поражение −1 000 ₽'));
  s.duel=null;sendHome();sync()
 }else save()
}

function courtDialog(){
 const yes=btn(words('1   Играем · 1 000 ₽','1   Play · ₽1,000'),()=>answerCourt(true),'active');
 return '<article><strong>'+escapeHTML(rival.persona.name)+' · 33</strong><p>'+
 words('Сыграем на тысячу? У каждого по три броска. Кто больше забьёт, тот и забирает банк.','A thousand each? Three shots apiece. Most baskets wins the pot.')+
 '</p><footer>'+(s.cash>=1000?yes:'<span>'+words('Для ставки нужна 1 000 ₽','You need ₽1,000 to play')+'</span>')+
 btn(words('2   Нет, в другой раз','2   Maybe later'),()=>answerCourt(false),'decline')+'</footer></article>'
}
function answerCourt(yes){
 if(page!=='courtTalk'||play())return;
 if(rival.state!=='offer')return closePage();
 if(yes&&s.cash<1000)return;
 closePage();
 if(yes)acceptMatch();
 else{sendHome();say(rival,words('Ладно, до встречи!','Okay, see you!'))}
}
