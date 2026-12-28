'use strict';
// Only a new lease creates a checklist. Existing leases remain furnished.
const fronts=[0,8,16,26.25];
// Do not let stale slots from an old save block new snowstorms.
s.drifts=[...new Set(Array.isArray(s.drifts)?s.drifts:[])].filter(i=>Number.isInteger(i)&&i>=0&&i<fronts.length*2&&ownsFront(i));
s.cover=s.blizzard&&Number.isFinite(s.cover)?T.MathUtils.clamp(s.cover,0,1):0;
// Salvage left by the former tenants. The original slot IDs survive a saved cleanup.
const piles=[]
const finds33=[
 [],
 [['Швейная машинка','Sewing machine'],['Катушки','Spools'],['Обрезки ткани','Fabric scraps'],['Сломанный табурет','Broken stool']],
 [['Лопнувший мяч','Flat ball'],['Старая гантель','Dumbbell'],['Рулон мата','Rolled mat'],['Фишки','Cones']],
 [['Кинескоп','CRT monitor'],['Системник','PC case'],['Клавиатура','Keyboard'],['Бухта кабеля','Cable coil']]
]
for(let room=1;room<=3;room++)for(let k=0;k<4;k++){
 const [u,z]=[[],[[-1.95,.86],[1.18,.45],[-1.17,-2.36],[2.28,-1.37]],
 [[1.52,1.18],[-1.83,-.4],[1.69,-2.72],[-.65,-2.18]],
 [[-.89,.91],[2.34,-2.2],[-2.8,-1.82],[.42,-3.85]]][room][k]
 const x=fronts[room]+u,a=group(scene,x,.03,z),g=group(a)
 const b=(...v)=>obj(g,...v),r=(...v)=>cyl(g,...v),oak=0x8c5338,cream=0xe0cda0
 g.rotation.y=[-.43,.49,-.29,.21][k]
 switch(room*4+k){
  case 4:
   b(oak,0,.048,0,.81,.09,.38);b(dark,.23,.27,0,.172,.4,.18);b(dark,0,.46,0,.63,.142,.19)
   r(metal,-.23,.282,0,.016,.26);r(gold,.35,.459,0,.135,.05).rotation.z=1.57;break
  case 5:
   for(let j=0;j<4;j++){
    const dx=j%2*.29-.14,dz=j<2?.13:-.13
    r([teal,red,gold,white][j],dx,.19,dz,.11,.31)
    for(const y of [.04,.35])r(oak,dx,y,dz,.132,.04)
   }break
  case 6:
   for(let j=0;j<6;j++)b([0x954259,0x296577,cream][j%3],.08*Math.sin(j),.038+.062*j,0,.65,.065,.49).rotation.y=j*.63;break
  case 7:
   b(oak,0,.053,0,.52,.094,.52)
   for(let j=0;j<3;j++)b(oak,j===1?.19:-.19,.28,j===2?.19:-.19,.059,.4,.059).rotation.z=j===1?-.3:.06;break
  case 8:
   soft(g,0xcd551c,0,.152,0,.333,.155,.29)
   for(const v of [-1,0,1])soft(g,dark,v*.15,.15,0,.013,.162,.298-.031*Math.abs(v));break
  case 9:
   r(metal,0,.162,0,.04,.89).rotation.z=1.57
   for(const d of [-1,1])for(let n=0;n<2;n++)r(n?dark:teal,d*(.253+n*.098),.162,0,.164,.094).rotation.z=1.57;break
  case 10:
   r(0x50559a,0,.19,0,.19,1.14).rotation.z=1.57
   r(dark,0,.19,0,.068,1.15).rotation.z=1.57
   for(const d of [-1,1])r(cream,.31*d,.19,0,.198,.064).rotation.z=1.57;break
  case 11:
   for(let n=0;n<3;n++){b(red,0,n*.08+.03,0,.35,.06,.35);r(red,0,n*.08+.13,0,.127,.2)}
   r(white,0,.405,0,.096,.091);r(red,0,.494,0,.062,.1);break
  case 12:
   b(cream,0,.335,0,.73,.604,.59);b(0x233440,0,.36,.299,.62,.44,.038);b(metal,0,.083,0,.43,.15,.37)
   for(let j=0;j<4;j++)b(dark,.102+.052*j,.091,.301,.036,.023,.02);break
  case 13:
   b(metal,0,.359,0,.363,.71,.64);b(cream,0,.36,.324,.351,.69,.04)
   for(let j=0;j<6;j++)b(dark,0,.18+j*.069,.347,.268,.027,.014);break
  case 14:
   b(dark,0,.044,0,.87,.078,.36)
   for(let i=0;i<11;i++)for(let j=0;j<4;j++)if((i+j)%6)b(cream,.073*i-.365,.092,.073*j-.11,.065,.03,.063);break
  case 15:
   for(let j=0;j<5;j++)obj(g,dark,0,.031+j*.053,0,1,1,1,new T.TorusGeometry(.292,.028,5,21)).rotation.x=1.57
   b(gold,.28,.15,.026,.13,.29,.066)
 }
 mergeFixed(g,[],true)
 const title=finds33[room][k]
 sign(a,'✦ '+title[0],0,1.08,0,1.62,.26,'#ffb331','#1e2639')
 piles.push({a,x,z,room,k,get name(){return words(...title)}})
}

const gymCost=28000
const painting33=()=>Array.isArray(s.sweep?.paint)
const walls33=fronts.map((x,room)=>{
 if(!room)return []
 const pc=room===3,half=pc?5.76:3.765,back=pc?-8.316:-5.68,h=pc?4.7:4.2
 return [-1,0,1].map((side,i)=>{
  const length=side?1.72-back:2*half,wall=group(scene,x+half*side,0,side?(1.72+back)/2:back)
  wall.rotation.y=-side*Math.PI/2
  // Local +Z points into the room. Keep the two high windows clear.
  const height=!pc&&!side?2.54:h
  const primer=obj(wall,0x8e9295,0,height/2,0,length,height,.03)
  const color=[0,0xce7393,0xde7b36,0x424869][room]
  const coat=obj(wall,color,0,height/2,.02,length,height,.023)
  const band=obj(wall,[0,0x853454,0x92401d,0x282e4c][room],0,.43,.036,length,.86,.011)
  const mark=sign(wall,'0'+(i+1),0,1.55,.064,.63,.47,'#303a42','#ffc859')
  const roller=group(wall)
  cyl(roller,color,0,0,.16,.12,length/6+.04).rotation.z=Math.PI/2
  obj(roller,metal,0,-.17,.23,.038,.44,.045)
  obj(roller,0xd78c2f,0,-.64,.52,.076,1.13,.073).rotation.x=-.69
  const px=x+side*(half-1.42),pz=side?-1:pc?-6.65:-3.24
  function layer(u){
   const f=Math.min(1,Math.max(0,u))
   for(const m of [coat,band]){
    m.visible=f>0;m.scale.x=length*f;m.position.x=-length*(1-f)/2
   }
   roller.visible=f>0&&f<1
   roller.position.set((f-.5)*length,.22+(height-.44)*(.5-.5*Math.cos(f*6*Math.PI)),0)
   mark.visible=painting33()&&f===0
  }
  wall.visible=false
  return {wall,layer,x:px,z:pz,i}
 })
})
function nextWall33(){
 if(!painting33())return
 return walls33[s.sweep.room].filter(p=>!s.sweep.paint.includes(p.i)).sort((a,b)=>Math.hypot(s.x-a.x,s.z-a.z)-Math.hypot(s.x-b.x,s.z-b.z))[0]
}
function syncWalls33(){
 for(let i=1;i<4;i++)for(const p of walls33[i]){
  p.wall.visible=ownsFront(i*2)&&(!s.decor[i]||s.sweep?.room===i)
  if(p.wall.visible)p.layer(s.sweep?.room!==i||s.sweep.paint?.includes(p.i)?1:0)
 }
}
function paintAction33(){
 const p=nextWall33()
 if(!p)return
 const d=Math.hypot(s.x-p.x,s.z-p.z),label=cleanupText()+' · '+words(['левая','дальняя','правая'][p.i],['left','back','right'][p.i])
 if(d>1.8||s.z>1.44)return [label+' · '+Math.ceil(d)+' м']
 return [label,words('Покрасить стену','Paint wall'),()=>run26('paint',1.72,{p,room:s.sweep.room})]
}

// The two panels share a border. At the join both use the lower of the
// two heights, then ease back to the untouched surface over one shovel width.
const snowMat38=new T.MeshStandardMaterial({color:0xe4efff,roughness:.96})
const drifts=fronts.flatMap((x,i)=>[-1,1].map(side=>{
 const width=i===3?4.7:3.38,a=group(scene,x+side*width/2,0,4)
 const passes=i===3?6:4,cols=passes*6,rows=16,half=width/2
 const mesh=new T.PlaneGeometry(width,3.04,cols,rows)
 const surface=new T.Mesh(mesh,snowMat38)
 a.add(surface);surface.rotation.x=-Math.PI/2;surface.receiveShadow=true
 const pos=mesh.attributes?.position,id=i*2+(side>0?1:0)
 a.depth=s.drifts.includes(id)?1:ownsFront(id)&&s.blizzard?(s.cover||0):0
 a.cut=0;a.passes=passes;a.width=width
 function profile(u,v){
  const world=a.position.x+u
  const edge=T.MathUtils.clamp(Math.min(1.52-Math.abs(v),half-side*u)*2,0,1)
  return edge*edge*(.29+.06*Math.sin(world*2+v)+.05*Math.cos(v*4+world)+.09*v*v+.023*Math.sin(6*world-3*v)*Math.cos(5*v))
 }
 function cover(u,v){
  const lane=T.MathUtils.clamp(Math.floor((u/width+.5)*passes),0,passes-1)
  const stroke=a.cut*passes-lane
  if(stroke<=0)return a.depth
  if(stroke>=1)return 0
  return a.depth*T.MathUtils.clamp((v/3.04+.5-stroke)*7+.45,0,1)
 }
 a.inner=v=>cover(-side*half,v)
 function level(u,v){
  const d=cover(u,v),distance=half+side*u
  if(!d||distance>=.54)return d
  const shared=Math.min(d,drifts[id^1].inner(v)),t=T.MathUtils.clamp(distance/.54,0,1)
  return shared+(d-shared)*t*t*(3-2*t)
 }
 a.snowHeight=(u,v)=>Math.abs(u)>half+.00001||Math.abs(v)>1.52001?0:profile(u,v)*level(u,v)
 const base=pos&&new Float32Array(pos.count)
 if(pos){
  for(let k=0;k<pos.count;k++)base[k]=profile(pos.getX(k),pos.getY(k))
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,0,.26),Math.hypot(half,1.52,.38))
  pos.setUsage(T.DynamicDrawUsage)
 }
 a.refresh=()=>{
  a.visible=a.depth>.002&&a.cut<1
  if(!pos||!a.visible)return
  for(let k=0;k<pos.count;k++)pos.setZ(k,-.014+base[k]*level(pos.getX(k),pos.getY(k)))
  pos.needsUpdate=true;mesh.computeVertexNormals()
 }
 a.update=(depth,cut)=>{
  a.depth=depth;a.cut=cut;a.refresh();drifts[id^1].refresh()
 }
 return a
}))
for(const drift of drifts)drift.refresh()

const spade=group(scene);spade.visible=false;
obj(spade,0x317592,0,.03,0,.57,.07,.53);
obj(spade,metal,0,.06,-.261,.57,.066,.034);
obj(spade,0xb47c48,0,.49,.24,.046,1.02,.046).rotation.x=.46;
obj(spade,dark,0,.95,.48,.26,.049,.048);
let dig=null;
function ownsFront(i){return i<2?s.stage>=2:i<4?s.stage>=5:i<6?s.stage>=8:club.open}
function flow(room){
 return 1-.22*(Number(s.drifts.includes(room*2))+Number(s.drifts.includes(room*2+1)))
}
let snowClock38=0
function shovelTick(dt){
 const next=s.blizzard?Math.min(1,(s.cover||0)+dt/30):0
 if(s.blizzard)s.cover=next
 snowClock38+=dt
 // Accumulation takes 30 seconds. Only the moving shovel needs per-frame updates.
 if(snowClock38>=1/20){
  for(let j=0;j<drifts.length;j+=2){
   let changed=false
   for(let i=j;i<j+2;i++){
    const a=drifts[i],target=s.drifts.includes(i)?1:ownsFront(i)?next:0
    if(a.depth===target)continue
    a.depth+=Math.sign(target-a.depth)*Math.min(Math.abs(target-a.depth),snowClock38*.23)
    changed=true
   }
   if(changed){drifts[j].refresh();drifts[j+1].refresh()}
  }
  snowClock38=0
 }
 if(!dig)return
 const {i}=dig,a=drifts[i],d=Math.hypot(s.x-a.position.x,s.z-4)
 if(s.atHome||s.z<2.43||s.z>5.65||d>3.1||!s.drifts.includes(i)){a.update(a.depth,0);dig=null;spade.visible=false;return}
 dig.time+=dt
 const u=Math.min(1,dig.time/2.1),stroke=u*a.passes,lane=Math.min(a.passes-1,Math.floor(stroke)),f=stroke-lane
 if(u===1){
  a.update(0,0);spade.visible=false;dig=null
  s.drifts=s.drifts.filter(k=>k!==i);sync()
  if(!s.drifts.length)note('Тротуар расчищен')
  return
 }
 a.update(a.depth,u);spade.visible=true
 const span=a.width/a.passes
 spade.scale.x=span/.57
 spade.position.set(a.position.x+(lane+.5-a.passes/2)*span,.048+.19*f*f,5.48-f*2.96)
 spade.rotation.x=-.44*Math.sin(f*Math.PI)
}

function beginCleanup(room){
 s.lockedUnit=room+1;s.sweep={room,left:[0,1,2,3]};
 if(room===2)s.emptyGym=true;
 note('Бокс №'+(room+1)+' · открой ворота')
}
function syncYardWork(){
 for(const p of piles)p.a.visible=!s.lockedUnit&&s.sweep?.room===p.room&&s.sweep.left.includes(p.k);

 syncWalls33();gym.visible=!s.emptyGym
}
function cleanupText(){
 if(s.lockedUnit)return words('Открой бокс №','Open unit ')+s.lockedUnit;
 if(fullBag())return words('Баки слева от бокса №1','Bins left of unit 1');
 if(s.stage===2)return words('В пакете ','Bag ')+s.clean.length+'/5';
 if(painting33())return words('Покраска · бокс №','Paint unit ')+(s.sweep.room+1)+' · '+s.sweep.paint.length+'/3'
 if(s.sweep)return 'Бокс №'+(s.sweep.room+1)+' · уборка '+(4-s.sweep.left.length)+'/4';
 if(s.emptyGym)return words('Склад → 7 батутов · ','Storage → 7 trampolines · ')+rub(gymCost);
 if(s.drifts.length)return 'Сугробы · '+s.drifts.length+' · Бокс №'+(1+Math.floor(s.drifts[0]/2));
 return ''
}
function installGym(){
 if(s.failed||s.stage!==8||!s.emptyGym||s.sweep)return;
 if(s.cash<gymCost)return toast(words('Не хватает ','Short by ')+rub(gymCost-s.cash));
 spend(words('Зал · 7 батутов','Studio · 7 trampolines'),gymCost,3);
 s.emptyGym=false;sync();closePage();note('Зал готов · открой запись на занятие')
}
function yardWorkAction(x,z){
 if(dig)return ['Очистка · '+Math.floor(100*dig.time/2.1)+'%'];

 if(s.emptyGym&&!s.sweep&&Math.abs(x-16)<3.8&&z<3)return [cleanupText(),'Склад',()=>showStore('open')];
 if(z>2.65&&z<5.55){
  let i,nearest=Infinity
  for(const k of s.drifts){
   const a=drifts[k],dist=Math.abs(a.position.x-x)
   if(dist<nearest&&dist<a.width/2+.18){i=k;nearest=dist}
  }

  if(i!=null)return ['Снег · поток −'+Math.round(100*(1-flow(Math.floor(i/2))))+'%','Очистить снег',()=>{
   dig={i,time:0};const dx=s.x-drifts[i].position.x,dz=s.z-4,d=Math.hypot(dx,dz)
   if(d>.15)s.yaw=Math.atan2(dx,dz)
   s.pitch=-Math.min(1.31,Math.atan2(1.48,Math.max(.35,d)))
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
