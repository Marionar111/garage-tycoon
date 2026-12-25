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
let barOpen=false;
const bar=$('bar24');
const itemArt={
 phone:'<path fill="#132032" d="M5 1h13v2h2v18h-2v2H5z"/><path fill="#c6d9e7" d="M6 2h11v1h2v18h-2v1H6z"/><path fill="#638ef8" d="M7 3h10v1h1v15H7z"/><path d="M7 14h3v-3h4V8h4v11H7z" fill="#9d69df"/><path fill="#26223f" d="M15 4h2v2h-2zM10 20h5v1h-5z"/><path fill="#b3eeff" d="M8 4h4v2h-2v2H8z"/>',
 key:'<path fill="#8f501b" d="M12 1h8v2h2v2h1v7h-3v2h-7v2h-2v3H8v3H1v-6h2v-2h3v-3h3V4h3zm3 4v4h4V5z" fill-rule="evenodd"/><path fill="#ffd759" fill-rule="evenodd" d="M12 2h8v2h2v7h-3v2h-6v-2h-2v3H9v2H7v3H4v2H2v-4h2v-2h3v-3h3V5h2zm2 2v5h5V4z"/><path fill="#fff5ab" d="M12 2h7v1h-7zM11 5h2v4h-2z"/>',
 box:'<path fill="#f3c28c" d="M2 5h20v16H2z"/><path fill="#ffe2b6" d="M2 5h2V3h16v2h2v4H2z"/><path fill="#ae6b43" d="M2 8h20v2H2zm0 12h20v2H2z"/><path fill="#ae6bed" d="M10 3h4v12h-4z"/><path fill="#8845bf" d="M2 11h20v3H2z"/><path fill="#fff6de" d="M4 15h6v4H4z"/>'
};
function slots(){
 return [{kind:'phone',label:'iPhone Duo'},...(secret.state==='key'?[{kind:'key',label:words('Секретный ключ','Secret key')}]:[]),
  ...packed().map(item=>({kind:'box',label:tr(goods(item.id).title),item}))]
}
function toggleBar(on=!barOpen){
 if(on&&(!play()||fly24||photoMode||s.stage<2))return;
 barOpen=on;
 $('hud').classList.toggle('showBar',on);$('bag23').setAttribute('aria-expanded',String(on));
 bar.setAttribute('aria-hidden',String(!on));bar.inert=!on;
 if(on)renderBar()
}
function renderBar(){
 const items=slots();
 bar.innerHTML=Array.from({length:6},(_,i)=>{
  const tile=items[i],n=i+1;
  return '<button class="'+(tile?.kind==='key'&&keyEquipped?'equipped':'')+'" data-slot="'+i+'" '+(tile?'aria-label="'+escapeHTML(tile.label)+'"':'disabled')+'><i>'+n+'</i>'+
   (tile?'<svg viewBox="0 0 24 24" shape-rendering="crispEdges">'+itemArt[tile.kind]+'</svg>'+(tile.item?'<b>'+boxNum(goods(tile.item.id).room)+'</b>':'')+'<span>'+escapeHTML(tile.label)+'</span>':'')+'</button>'
 }).join('')
}
function useSlot(i){
 if(!barOpen||!play())return;
 const tile=slots()[i];if(!tile)return;
 if(tile.kind==='phone'){openPage('home');return}
 if(tile.kind==='key'){
  keyEquipped=!keyEquipped;renderBar();return
 }
 keyEquipped=false;
 const item=tile.item,p=goods(item.id);
 if(s.atHome&&homeBox(item)){install(item);return}
 if(!s.atHome&&!homeBox(item)&&s.z>1.92&&s.z<5.6&&Math.abs(s.x-p.room*8)<3){install(item);return}
 s.shipments.splice(s.shipments.indexOf(item),1);s.shipments.unshift(item);sync();
 toast(tr(p.title)+' → '+parcelTarget(p))
}
bar.onclick=e=>{const b=e.target.closest('button[data-slot]');if(b){b.blur();useSlot(+b.dataset.slot)}};
$('bag23').innerHTML=bagIcon('box');
$('bag23').onclick=()=>{$('bag23').blur();toggleBar()};

// The court is west of the workshop. Local +X points right along its wall.
const alley=group(scene,-4.01,0,-.8);
alley.rotation.y=-Math.PI/2;
const lids26=[];
for(const x of [-3.65,-2.16]){
 const bin=group(alley,x,0,.54);
 obj(bin,0x245654,0,.64,0,1.31,1,.92);
 for(let i=-2;i<=2;i++)obj(bin,0x36726c,i*.235,.62,.48,.054,.78,.045);
 for(const j of [-1,1]){
  cyl(bin,0x202933,j*.49,.14,.29,.135,.093).rotation.x=Math.PI/2;
  obj(bin,0xe6a051,j*.51,1.03,.492,.18,.11,.016)
 }
 obj(bin,0x0d292a,0,1.145,0,1.22,.014,.86);
 const lid=group(alley,x,1.16,.06);lids26.push(lid);
 obj(lid,0x193937,0,0,.48,1.41,.15,1.02);
 obj(lid,0xe2eff3,0,.1,.44,1.39,.075,.94);
 obj(lid,0xa9bbc0,0,-.03,1.01,.42,.06,.09)
}
mergeFixed(alley,lids26,true);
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
  g.hero.position.set(3.44,0,2.52);g.hero.rotation.y=-.44;sit(g,true,-.05);
  g.body.rotation.x=.12;for(const k of [0,2])g.limbs[k].knee.scale.y=1.19;
  g.mode='sitting';stool.visible=true
 }
}
function leaveVisitor(){
 const g=stranger;g.mode='leaving';g.body.rotation.x=0;sit(g,false);g.pauseFor=0;g.met=true;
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
// Keep old day-based saves. Victor returns at 20:00 the evening before.
const suitTime=()=> (secret.due-1)*1440-240;
function receiveCase(){
 if(secret.state!=='helped'||s.clock<suitTime()||stranger.mode!=='approach')return;
 if(!freeSlots())return toast(words('Освободи одно место для ключа','Make space for the key'));
 secret.state='key';s.cash+=25000;district.bonus+=25000;record('Чемодан Виктора',25000);
 stranger.case.visible=false;leaveVisitor();sync();
 say(stranger,words('Я же обещал! Ключ от ящика у площадки.','As promised! The key is for the box by the court.'));
 note(words('+25 000 ₽ и ключ · стена у баскетбольной площадки','+₽25,000 and a key · wall by the basketball court'))
}
function openSafe(){
 if(secret.state!=='key'||!safe.visible)return;
 keyEquipped=false;secret.state='opened';secret.removing=true;mount27(0,'mega');secret.pendingLoot=true;
 s.cash+=5000;district.bonus+=5000;record('Тайник',5000);sync();
 openPage('loot');
 s.notes.length=Math.min(5,s.notes.length);s.notes.unshift(words('+5 000 ₽ · Супер Мега установлена · +1 500 ₽ за авто','+₽5,000 · Super Mega installed · +₽1,500 per car'));save()
}
function secretAction(x,z){
 const p=stranger.hero.position;
 if(stranger.hero.visible&&Math.hypot(x-p.x,z-p.z)<1.9){
  if(stranger.mode==='sitting')return [words('Незнакомец','Stranger'),words('Поговорить','Talk'),()=>startTalk(false)];
  if(stranger.mode==='approach'&&!freeSlots()&&carrying())return shippingAction(x,z)||[words('Освободи одно место для ключа','Make space for the key'),'Инвентарь',()=>toggleBar()];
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
  else if(secret.state==='helped'&&s.clock>=suitTime())setVisitor(true);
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

let keyEquipped=false,talkStep=0,talkPreview=false;
const dialogStyles=()=>[words('Кино','Cinema'),words('Неон','Neon'),words('Ретро','Retro')];
function startTalk(preview){
 talkPreview=preview;talkStep=preview?1:0;openPage('stranger')
}
function endTalk(){
 if(page==='loot'){delete secret.pendingLoot;save()}
 if(talkPreview){talkPreview=false;openPage('admin')}else closePage()
}
function advanceTalk(){
 if(page==='loot')return endTalk();
 if(!talkStep){talkStep=1;openPage('stranger')}
}
function answerTalk(yes){
 if(talkPreview)return endTalk();
 chooseHelp(yes)
}
function strangerDialog(){
 const demo=talkPreview?'<nav>'+dialogStyles().map((name,i)=>btn(name,()=>{s.adminStyle=s.dialogStyle=i;save();openPage('stranger')},i===(s.dialogStyle||0)?'active':'')).join('')+'</nav>':'';
 const line=talkStep?words('До знакомых бы добраться. Выручишь на дорогу? Полторы тысячи нужно.','I could stay with friends. Can you spare ₽1,500 for the trip?'):
 words('Слушай, меня Витя зовут. Жена из дома выгнала, всё забрала до гроша…','Hey, I’m Victor. My wife kicked me out. I haven’t got a penny left…');
 const actions=talkStep?btn('1　'+(!talkPreview&&s.cash<1500?words('Не хватает денег','Not enough money'):words('Дать 1 500 ₽','Give ₽1,500')),()=>answerTalk(true),'active')+btn('2　'+words('Послать куда подальше','Tell him to get lost'),()=>answerTalk(false),''):
 btn(words('Дальше　›','Next　›'),advanceTalk,'active');
 return demo+'<article><strong>'+words('Виктор','Victor')+'</strong><p>'+line+'</p><footer>'+actions+btn(talkPreview?words('В админку','Admin'):words('Уйти','Leave'),endTalk,'exit')+'</footer></article>'
}
function lootPanel(){
 return '<header><small>'+words('ТАЙНИК　/　01','LOCKBOX　/　01')+'</small><h2>'+words('Награда получена','Rewards collected')+'</h2></header>'+
 '<section><div class="cash27"><svg viewBox="0 0 96 60" fill="none" stroke="#90eed1" stroke-width="2"><path d="M5 17v38h75M10 12v38h76"/><rect x="15" y="5" width="76" height="40" rx="5" fill="#215748"/><circle cx="53" cy="25" r="15"/><path d="M22 25h8m46 0h8M49 35V15h6a6 6 0 010 12H45m0 4h12"/></svg><div><b>+5 000 ₽</b><span>'+words('Зачислено на счёт','Added to balance')+'</span></div></div>'+
 giftSign(megaSign)+'<b>+1 500 ₽ '+words('за каждый заказ','per job')+'</b><span>'+words('Вывеска установлена в детейлинге. Перенести её можно в приложении «Склад» → «Вывески».','Installed at Detailing. Move it in Warehouse → Signs.')+'</span></section>'+
 btn(words('Забрал','Done'),endTalk,'primary')
}
const heldKey=group(camera);
heldKey.visible=false;
{
 const brass=0xffbd47;
 const ring=group(heldKey,-.041,.066,0);
 obj(ring,brass,0,0,0,1,1,1,new T.TorusGeometry(.031,.007,8,28));
 obj(ring,brass,0,.089,0,.017,.127,.013);
 obj(ring,0xffeb9c,-.005,.087,.007,.004,.119,.002);
 for(const [y,w] of [[.113,.023],[.13,.013],[.146,.027]])obj(ring,brass,w/2,y,0,w,.011,.012);
 // A padded winter glove pinches the bow of the key between thumb and index finger.
 const cuff=group(heldKey,.07,-.126,.04);
 cuff.rotation.z=.53;
 for(const [y,r,h,color] of [[-.084,.081,.205,0x304660],[.023,.074,.044,0x142334],[.05,.069,.018,0xa66837]]){
  const band=cyl(cuff,color,0,y,0,r,h);band.scale.z*=.83
 }
 const leather=0xa86536,hide=0xd39452;
 soft(heldKey,leather,.021,-.021,0,.063,.078,.04);
 soft(heldKey,0x75412b,.046,-.032,.012,.046,.066,.032).rotation.z=.22;
 for(let i=0;i<4;i++){
  const joint=group(heldKey,.016+i*.003,.043-i*.029,-.009);
  joint.rotation.z=.1+i*.13;
  soft(joint,leather,-.019,0,-.013,.044-i*.003,.017,.019);
  soft(joint,hide,-.053+i*.006,-.003,-.002,.021,.016,.02);
  if(i)soft(joint,0x864525,-.038+i*.005,-.01,.013,.024,.014,.017)
 }
 const thumb=group(heldKey,.016,-.016,.031);thumb.rotation.z=.95;
 soft(thumb,leather,0,.018,0,.025,.048,.021);
 soft(thumb,hide,.008,.057,0,.021,.035,.02).rotation.z=-.37;
 soft(thumb,0xe5ad72,.01,.067,.016,.013,.017,.004).rotation.z=-.32;
 mergeFixed(heldKey,[],true);
 heldKey.traverse(o=>o.castShadow=false)
}
function sceneEffects25(now){
 if(!play()&&page==='stranger'&&!talkPreview){
  camera.position.set(2.77,1.32,3.94);camera.rotation.set(-.27,-.44,0,'YXZ')
 }
 if(!play()&&page==='loot')door23.rotation.y=-1.68;
 heldKey.visible=keyEquipped&&secret.state==='key'&&play()&&!photoMode&&!tool.visible&&!pipe.visible&&!spade.visible&&shot.mode==='idle';
 if(!heldKey.visible)return;
 const scale=Math.tan(camera.fov*Math.PI/360)*.48;
 heldKey.position.set(Math.min(.35,scale*camera.aspect*.54),-.59*scale+.005*Math.sin(now*.002),-.48);
 heldKey.scale.setScalar(scale/.36);
 heldKey.rotation.set(.05,-.33,.32+.04*Math.sin(now*.002))
}
