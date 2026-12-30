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
 return [{kind:'phone',label:words('Телефон','Phone')},...(secret.state==='key'?[{kind:'key',label:words('Секретный ключ','Secret key')}]:[]),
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
 secret.state='key';secret.boxCash=30000;secret.pendingLoot=true;
 stranger.case.visible=false;leaveVisitor();sync();
 say(stranger,words('Я же обещал! Ключ от ящика у площадки.','As promised! The key is for the box by the court.'));
 openPage('loot')
}
function openSafe(){
 if(secret.state!=='key'||!safe.visible)return;
 keyEquipped=false;secret.state='opened';secret.removing=true;mount27(0,'mega');secret.pendingLoot=true;
 // Legacy saves already received the 25k from Victor.
 const amount=secret.boxCash===30000?30000:5000;
 s.cash+=amount;district.bonus+=amount;record('Тайник',amount);sync();
 openPage('loot');
 s.notes.length=Math.min(5,s.notes.length);s.notes.unshift('+'+rub(amount)+words(' · Супер Мега установлена · +1 500 ₽ за авто',' · Super Mega installed · +₽1,500 per car'));save()
}
function secretAction(x,z){
 const p=stranger.hero.position;
 if(stranger.hero.visible&&Math.hypot(x-p.x,z-p.z)<1.9){
  if(stranger.mode==='sitting')return [words('Незнакомец','Stranger'),words('Поговорить','Talk'),()=>startTalk(false)];
  if(stranger.mode==='approach'&&!freeSlots()&&carrying())return shippingAction(x,z)||[words('Освободи одно место для ключа','Make space for the key'),'Инвентарь',()=>toggleBar()];
  if(stranger.mode==='approach')return ['Виктор · '+words('Помнишь меня?','Remember me?'),words('Взять ключ','Take key'),receiveCase]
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
 const cash='M6 11h30v19H6zM2 16v18h27M16 20a5 5 0 1 1 10 0 5 5 0 1 1-10 0M10 20h1m20 0h1';
 const crown='M4 13l9 6 7-11 7 11 9-6-4 16H8zM10 34h20';
 const reward=(icon,title,detail)=>'<div class="prize30">'+panelIcon30(icon)+'<div><b>'+title+'</b><span>'+detail+'</span></div></div>';
 if(secret.state==='key')return '<header>'+words('ВИКТОР','VICTOR')+'<i>'+words('ПОЛУЧЕНО','RECEIVED')+'</i></header><h2>'+words('Секретный ключ','Secret key')+'</h2>'+
 reward('M16 23a9 9 0 1 1 6 5L12 38H4v-7zM27 12a2 2 0 1 0 0 4 2 2 0 1 0 0-4',words('В инвентаре','In your inventory'),words('Выбери ключ, чтобы взять его в руку','Select the key to hold it'))+
 '<p>'+words('«Я обещал, что не останусь в долгу. Найди ящик у баков со стороны баскетбольной площадки».','“I said I’d repay you. Look for the box beside the bins by the basketball court.”')+'</p>'+
 btn(words('Понятно','Got it'),endTalk,'primary')
 return '<header>'+words('ТАЙНИК','LOCKBOX')+'　/　01<i>'+words('ОТКРЫТ','OPEN')+'</i></header><h2>'+words('Вот что внутри','What’s inside')+'</h2>'+
 reward(cash,secret.boxCash===30000?'+30 000 ₽':'+5 000 ₽',words('Уже на счёте','Added to your balance'))+
 reward(crown,words('Вывеска «Супер Мега»','Super Mega sign'),'+1 500 ₽ '+words('за каждый заказ','per job'))+
 '<p>'+words('Вывеска уже в детейлинге. Перенести её можно в «Складе» → «Вывески».','Installed at Detailing. Move it in Warehouse → Signs.')+'</p>'+
 btn(words('Забрать','Collect'),endTalk,'primary')
}
// The grip origin is the centre of the shaft. Model folds around it in local space.
function glove38(parent,x,y,z,side=1,size=1,pinch=false){
 const hand=group(parent,x,y,z),shell=0x283641,pad=0x42515a,trim=0xd38c39
 hand.scale.set(side*size,size,size)
 const cuff=group(hand,.048,-.077,.026)
 cuff.rotation.set(-.42,0,.49)
 tailor(cuff,0x165368,[[-.244,.098,.097],[-.149,.088,.088],[-.11,.084,.085],[-.093,.091,.092],[-.056,.08,.08],[-.042,.086,.084],[-.006,.074,.071]],18)
 tailor(cuff,0x122637,[[-.031,.076,.076],[-.022,.08,.078],[.026,.073,.071],[.043,.061,.061]],18)
 cyl(cuff,trim,0,-.013,0,.081,.008)
 for(let n=0;n<16;n++)cyl(cuff,shell,.073*Math.cos(n*.393),.014,.073*Math.sin(n*.393),.003,.026)
 tailor(hand,shell,[[-.083,.049,.043,.018,.046],[-.063,.059,.046,.017,.041],[-.019,.063,.048,.009,.038],[.022,.059,.044,.005,.033],[.043,.049,.036,.004,.031],[.054,.031,.023,.003,.026]],18)
 // Jointed fingertips curl toward the palm, except the index behind a key.
 for(let i=0;i<4;i++){
  const index=pinch&&!i,r=[.0156,.0163,.0154,.013][i]
  const finger=group(hand,.039,.037-i*.029,-.021)
  finger.rotation.z=1.57+i*.056-(index?.23:0)
  const l=index?.054:.058-i*.003
  tailor(finger,shell,[[-.01,r,r],[.012,r*1.08,r],[l,r,r*.96]],12)
  const bend=group(finger,0,l,0);bend.rotation.x=index?.17:1.174
  soft(bend,shell,0,0,0,r,r,r)
  tailor(bend,pad,[[0,r,r],[.017,r,r],[.036,r*.95,r*.935]],12)
  const tip=group(bend,0,.036,0);tip.rotation.x=index?.46:1.12
  tailor(tip,pad,[[-.006,r*.75,r*.8],[.008,r,r],[.024,r*.87,r*.84],[.03,r*.52,r*.52],[.032,.003,.004]],12)
 }
 const thumb=group(hand,.052,-.026,.042)
 thumb.rotation.set(-.15,0,pinch?.831:1.086)
 tailor(thumb,shell,[[-.022,.023,.021],[.005,.028,.023],[.045,.022,.021],[.057,.022,.02]],14)
 const upper=group(thumb,0,.052,0)
 upper.rotation.set(pinch?-.36:-.084,0,pinch?-.23:.32)
 tailor(upper,pad,[[-.008,.019,.018],[.006,.023,.021],[.038,.021,.019],[.049,.016,.014],[.054,.006,.006]],14)
 for(let n=0;n<5;n++)obj(upper,0x89918d,-.012,n*.006+.006,.016,.002,.003,.002)
 obj(upper,trim,.001,.012,.021,.018,.004,.002)
 mergeFixed(hand,[],true)
 hand.traverse(m=>m.castShadow=false)
 return hand
}
for(const part of [washer,buffer]){
 obj(part,0x213341,0,-.123,.059,.047,.154,.052).rotation.x=-.14
 glove38(part,0,-.124,.06,1,.91)
}
glove38(squeegee34,0,-.012,.013,1,1.25).rotation.x=-.58
glove38(pipe,.011,-.014,-.018,1,.81).rotation.x=-.94
for(const side of [-1,1])glove38(crate,.28*side,.067,.144,side,1.16).rotation.z=side*.16
const heldKey=group(camera);
heldKey.visible=false;
{
 const brass=0xffbd47;
 const ring=group(heldKey,-.041,.066,0);
 obj(ring,brass,0,0,0,1,1,1,new T.TorusGeometry(.031,.007,8,28));
 obj(ring,brass,0,.089,0,.017,.127,.013);
 obj(ring,0xffeb9c,-.005,.087,.007,.004,.119,.002);
 for(const [y,w] of [[.113,.023],[.13,.013],[.146,.027]])obj(ring,brass,w/2,y,0,w,.011,.012);
 obj(ring,0xba7222,0,.058,0,.026,.008,.018)
 obj(ring,0xffdb7d,0,.07,0,.024,.004,.016)
 mergeFixed(heldKey,[],true);
 glove38(heldKey,-.004,.003,0,1,1,true)
 heldKey.traverse(o=>o.castShadow=false)
}
function sceneEffects25(now){
 if(!play()&&page==='stranger'&&!talkPreview){
  camera.position.set(2.77,1.32,3.94);camera.rotation.set(-.27,-.44,0,'YXZ')
 }
 if(!play()&&page==='loot'&&secret.state==='opened')door23.rotation.y=-1.68;
 heldKey.visible=keyEquipped&&secret.state==='key'&&play()&&!photoMode&&!tool.visible&&!pipe.visible&&!spade.visible&&shot.mode==='idle';
 if(!heldKey.visible)return;
 const scale=Math.tan(camera.fov*Math.PI/360)*.48;
 heldKey.position.set(Math.min(.35,scale*camera.aspect*.54),-.59*scale+.005*Math.sin(now*.002),-.48);
 heldKey.scale.setScalar(scale/.36);
 heldKey.rotation.set(.05,-.33,.32+.04*Math.sin(now*.002))
}
