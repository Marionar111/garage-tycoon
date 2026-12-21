'use strict';
// Parcels and the one-use key keep their own saved state. No second list to desync.
s.notes=s.notes.filter(line=>!line.startsWith('Двор ·'));
if(!s.misha&&s.stats.count[0])s.misha={lamps:!!s.firstLamps,read:true};
const secret=s.secret??={state:'waiting'};
const packed=()=>s.shipments.filter(i=>i.carried);
function freeSlots(){return Math.max(0,5-packed().length-Number(secret.state==='key'))}
function collectParcels(){
 const batch=readyOrders().slice(0,freeSlots());
 if(!batch.length)return;
 for(const i of batch)i.carried=true;
 sync();note(words('ЗОНЗОН · получено ','ZonZon · collected ')+batch.length+' · '+words('Инвентарь','Inventory')+' '+(6-freeSlots())+'/6')
}
const bagPaths={
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7V2m9 3h.1M11 19h4',
 key:'M13 8a5 5 0 1 1 3 3L6 21H2v-4h3v-3h3zM18 6h.1',
 box:'M2 7 12 2l10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11M7 5l10 5v4'
};
const bagIcon=k=>'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+bagPaths[k]+'"/></svg>';
function inventoryPanel(){
 const tile=(kind,name,hint,fn)=>btn(bagIcon(kind)+'<b>'+name+'</b><small>'+hint+'</small>',fn,'item23 '+kind);
 let out=tile('phone','iPhone Duo',words('Открыть','Open'),()=>openPage('home'));
 if(secret.state==='key')out+=tile('key',words('Секретный ключ','Secret key'),words('Бокс 01','Unit 01'),()=>toast(words('Осмотри стену со стороны площадки','Look by the basketball court')));
 for(const i of packed()){
  const p=goods(i.id),near=s.z>1.92&&s.z<5.6&&Math.abs(s.x-p.room*8)<3;
  out+=tile('box',tr(p.title),near?words('Установить','Install'):words('Бокс ','Unit ')+boxNum(p.room)+' →',()=>{
   if(near){install(i);openPage('bag');return}
   s.shipments.splice(s.shipments.indexOf(i),1);s.shipments.unshift(i);save();openPage('maps')
  })
 }
 return '<div class="bagInfo">'+words('Занято','Used')+' <b>'+(6-freeSlots())+' / 6</b></div><div class="bag23">'+out+'<div>＋</div>'.repeat(freeSlots())+'</div><p>'+words('Нажми на посылку, чтобы показать маршрут. У ворот её можно установить.','Tap a parcel for directions. Install it at the garage entrance.')+'</p>'
}
$('bag23').innerHTML=bagIcon('box');
$('bag23').onclick=()=>{if(play()&&!photoMode&&s.stage>=2)openPage('bag')};

// The court is west of the workshop. Local +X points right along its wall.
const alley=group(scene,-4.01,0,-.8);
alley.rotation.y=-Math.PI/2;
for(const x of [-3.65,-2.16]){
 const bin=group(alley,x,0,.54);
 obj(bin,0x245654,0,.64,0,1.31,1,.92);
 for(let i=-2;i<=2;i++)obj(bin,0x36726c,i*.235,.62,.48,.054,.78,.045);
 for(const j of [-1,1]){
  cyl(bin,0x202933,j*.49,.14,.29,.135,.093).rotation.x=Math.PI/2;
  obj(bin,0xe6a051,j*.51,1.03,.492,.18,.11,.016)
 }
 obj(bin,0x193937,0,1.16,0,1.41,.15,1.02);
 obj(bin,0xe2eff3,0,1.26,-.04,1.39,.075,.94);
 obj(bin,0xa9bbc0,0,1.13,.53,.42,.06,.09)
}
mergeFixed(alley,[],true);
const safe=group(alley,0,1.38,.05),door23=group(safe,-.411,0,.17);
obj(safe,0x273440,0,0,0,.94,.75,.29);
obj(safe,0x111823,0,0,.15,.82,.63,.03);
obj(door23,0x576676,.41,0,0,.81,.62,.055);
obj(door23,0xe0ac55,.41,.23,.033,.78,.045,.02);
cyl(door23,0xecc366,.64,0,.053,.088,.05).rotation.x=Math.PI/2;
obj(door23,0x282027,.64,-.009,.081,.039,.096,.008);
sign(door23,'01',.17,0,.036,.21,.17,'#243647','#faf4d5');
mergeFixed(door23,[],true);mergeFixed(safe,[door23],true);
safe.visible=secret.state!=='opened'||!!secret.removing;
door23.rotation.y=secret.state==='opened'?-1.68:0;
const stranger=person(0,0x735640);
stranger.hero.visible=false;residents.push(stranger);
const stool=group(scene,3.44,0,2.52);
obj(stool,0x825c43,0,.25,0,.61,.5,.5);
for(const y of [.08,.44])obj(stool,0x453731,0,y,0,.64,.06,.53);
stool.visible=false;
function setVisitor(suited){
 const g=stranger;
 dress(g,suited?{name:'Виктор · костюм',shirt:0x151821,pants:0x10121a,trim:0xeff4fa,fit:0,style:'crop',hair:0x33262b,height:.89}:
 {name:'Виктор',shirt:0x77604a,pants:0x44434a,fit:2,style:'hat',hat:0x4c4941,beard:true,scarf:0x68504b,height:.89});
 g.hero.visible=true;g.met=false;g.pauseFor=0;
 if(suited){
  obj(g.body,white,0,.48,.179,.155,.21,.028);
  obj(g.body,0x8a2738,0,.41,.201,.058,.31,.022);
  const bag=g.case=group(g.limbs[3].elbow,.07,-.63,.02);
  obj(bag,0x352825,0,0,0,.17,.41,.59);
  for(const z of [-.18,.18])obj(bag,gold,0,0,z,.18,.42,.025);
  obj(bag,gold,0,.25,0,.039,.033,.19);
  for(const z of [-.092,.092])obj(bag,gold,0,.23,z,.04,.064,.033);
  g.hero.position.set(-22.45,0,4.52);g.hero.rotation.y=Math.PI/2;
  g.mode='approach';g.walk=[];g.called=false;note(words('У гаражей тебя ищет мужчина с чемоданом','A man with a briefcase is looking for you by the garages'))
 }else{
  g.hero.position.set(3.44,0,2.52);g.hero.rotation.y=-.44;sit(g,true,.12);
  g.mode='sitting';stool.visible=true
 }
}
function leaveVisitor(){
 const g=stranger;g.mode='leaving';sit(g,false);g.pauseFor=0;g.met=true;
 g.walk=[[g.hero.position.x,4.5],[-22.45,4.5]]
}
function chooseHelp(yes){
 if(secret.state!=='waiting'||stranger.mode!=='sitting')return;
 if(yes&&s.cash<1500)return toast(words('Не хватает денег','Not enough money'));
 if(yes){spend('Помощь Виктору',1500);secret.due=dayNumber()+2}
 secret.state=yes?'helped':'declined';
 leaveVisitor();closePage();
 say(stranger,yes?words('Большое спасибо! В долгу не останусь.','Thanks! I’ll return the favor.'):words('Извини, уже ухожу.','Sorry, I’m leaving.'))
}
function strangerDialog(){
 return '<small>'+words('У детейлинга','Outside detailing')+'</small><h2>'+words('Виктор','Victor')+'</h2><p>'+words('Жена выгнала из дома, забрала всё до гроша. Знакомые готовы приютить, только мне до них не добраться. Выручишь? На дорогу нужно 1 500 ₽.','My wife kicked me out and took every last penny. Friends offered me a place to stay. Could you spare ₽1,500 for the trip?')+'</p>'+
 btn(words('Дать 1 500 ₽','Give ₽1,500'),()=>chooseHelp(true),'primary')+btn(words('Послать куда подальше','Tell him to get lost'),()=>chooseHelp(false))+btn(words('Решить позже','Decide later'),closePage)
}
function receiveCase(){
 if(secret.state!=='helped'||dayNumber()<secret.due||stranger.mode!=='approach')return;
 if(!freeSlots())return toast(words('Освободи одно место для ключа','Make space for the key'));
 secret.state='key';s.cash+=25000;district.bonus+=25000;record('Чемодан Виктора',25000);
 stranger.case.visible=false;leaveVisitor();sync();
 say(stranger,words('Я же обещал! Ключ от ящика у площадки.','As promised! The key is for the box by the court.'));
 note(words('+25 000 ₽ и ключ · стена у баскетбольной площадки','+₽25,000 and a key · wall by the basketball court'))
}
function openSafe(){
 if(secret.state!=='key'||!safe.visible)return;
 secret.state='opened';secret.removing=true;district.theme='mega';
 s.cash+=5000;district.bonus+=5000;record('Тайник',5000);sync();
 note(words('+5 000 ₽ · Супер Мега установлена · +1 500 ₽ за авто','+₽5,000 · Super Mega installed · +₽1,500 per car'))
}
function secretAction(x,z){
 const p=stranger.hero.position;
 if(stranger.hero.visible&&Math.hypot(x-p.x,z-p.z)<1.9){
  if(stranger.mode==='sitting')return [words('Незнакомец','Stranger'),words('Поговорить','Talk'),()=>openPage('stranger')];
  if(stranger.mode==='approach'&&!freeSlots()&&carrying())return shippingAction(x,z)||[words('Освободи одно место для ключа','Make space for the key'),'Инвентарь',()=>openPage('bag')];
  if(stranger.mode==='approach')return ['Виктор · '+words('Помнишь меня?','Remember me?'),words('Взять чемодан','Take briefcase'),receiveCase]
 }
 if(safe.visible&&secret.state!=='opened'&&x< -4.4&&Math.hypot(x+4,z+.8)<2&&!s.duel&&!district.round&&(shot.mode==='idle'||shot.mode==='held'&&secret.state==='key')){
  return secret.state==='key'?[words('Тайник','Lockbox'),words('Открыть ключом','Unlock'),openSafe]:[words('Заперто · нужен секретный ключ','Locked · secret key needed')]
 }
}
function secretTick(dt,t){
 if(secret.removing){
  door23.rotation.y=Math.max(-1.68,door23.rotation.y-dt*3);
  const dx=-4.1-s.x,dz=-.8-s.z,d=Math.hypot(dx,dz);
  const half=Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect);
  if(d>3&&((s.x> -3.2&&s.z<2)||(-dx*Math.sin(s.yaw)-dz*Math.cos(s.yaw))/d<Math.cos(half+.35))){
   safe.visible=false;delete secret.removing;save()
  }
 }
 const g=stranger,p=g.hero.position;
 if(!g.hero.visible){
  if(s.stage>=2&&dayNumber()>=2&&secret.state==='waiting')setVisitor(false);
  else if(secret.state==='helped'&&dayNumber()>=secret.due)setVisitor(true);
  return
 }
 if(g.mode==='leaving'){
  if(g.walk.length>1&&p.z>3.32)g.walk.shift();
  if(g.walk.length>1&&Math.hypot(s.x-p.x,s.z-p.z)<1.17){
   g.walk[0]=[p.x+(s.x<p.x?1:-1)*.84,3.8]
  }
  if(walkPath(g,dt,t,2.25))g.hero.visible=false;
  if(p.z>3.7)stool.visible=false;
 }else if(g.mode==='approach'){
  const target=T.MathUtils.clamp(s.x,-15.5,31);
  const lane=Math.abs(p.x-target)>4?4.52:T.MathUtils.clamp(s.z,3.18,5.08);
  const d=Math.hypot(p.x-s.x,p.z-s.z);
  if(d<1.6||Math.hypot(p.x-target,p.z-lane)<.2){
   walkPose(g,t,false);g.hero.rotation.y=Math.atan2(s.x-p.x,s.z-p.z);
   if(!g.called&&d<4){say(g,words('Эй! У меня кое-что для тебя!','Hey! I have something for you!'));g.called=true}
  }else{
   g.walk[0]=[target,lane];walkPath(g,dt,t,2.85)
  }
 }
}
