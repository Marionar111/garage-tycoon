const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root=path.join(__dirname,'..');
const src=f=>fs.readFileSync(path.join(root,f),'utf8');

function eventTarget(){
 const listeners=new Map();
 return {addEventListener(t,fn){(listeners.get(t)||listeners.set(t,[]).get(t)).push(fn)}, removeEventListener(){},
 emit(t,e={}){for(const f of listeners.get(t)||[])f.call(this,e);this['on'+t]?.(e)}};
}
let document;
function el(tag='DIV'){
 const cs=new Set(),props={};
 return Object.assign(eventTarget(),{
  toDataURL(){return 'data:image/png;base64,'},tagName:tag.toUpperCase(), style:{setProperty(k,v){props[k]=v},removeProperty(k){delete props[k]},getPropertyValue:k=>props[k]},
  classList:{add(...xs){xs.forEach(x=>cs.add(x))},remove(...xs){xs.forEach(x=>cs.delete(x))},contains:x=>cs.has(x),toggle(x,v){if(v??!cs.has(x))cs.add(x);else cs.delete(x)}},
  dataset:{}, innerHTML:'',textContent:'',hidden:false, children:[], append(...ch){this.children.push(...ch)},appendChild(e){this.children.push(e);return e},
  remove(){}, focus(){}, blur(){}, scrollTo(){}, setAttribute(){},removeAttribute(){},querySelector(){return null},getAttribute(){}, setPointerCapture(){},releasePointerCapture(){},hasPointerCapture(){return false},
  prepend(){},animate(){return {onfinish:null,cancel(){}}},getContext(){return new Proxy({}, {get:(o,k)=>['createImageData','createRadialGradient'].includes(k)?undefined:()=>{}})},
  querySelector(sel){return sel==='form'?el('form'):null}, querySelectorAll(){return []},
  getBoundingClientRect(){return {left:0,top:0,right:100,bottom:100,width:100,height:100}}
 });
}
const nodes=new Map();
const get=id=>nodes.get(id)||nodes.set(id,el(id==='name'?'input':'div')).get(id);
document=Object.assign(eventTarget(),{getElementById:get,createElement:el,body:el('body'),documentElement:el('html'),exitPointerLock(){document.pointerLockElement=null},hidden:false});
class Vector {constructor(x=0,y=0,z=0){this.set(x,y,z)}set(x=0,y=0,z=0){Object.assign(this,{x,y,z});return this}setScalar(v){return this.set(v,v,v)}copy(v){return this.set(v.x,v.y,v.z)} lerp(){return this} clone(){return new Vector(this.x,this.y,this.z)} }
class Object3 {constructor(g,m){this.geometry=g;this.material=m;this.children=[];this.position=new Vector;this.rotation=new Vector;this.scale=new Vector;this.color=new Vector;this.emissive={setHex(){}};this.userData={};this.shadow={camera:{},mapSize:new Vector};this.target={position:new Vector};this.shadowMap={};this.domElement=el('canvas');this.visible=true;}add(...a){this.children.push(...a);return this} clear(){this.children=[]}remove(){} traverse(f){f(this);this.children.forEach(c=>c.traverse?.(f))} clone(){return new Object3}setPixelRatio(){}setSize(){}render(){}setAttribute(){}setIndex(){}computeVertexNormals(){}lookAt(){}updateProjectionMatrix(){}setFromCamera(){}intersectObjects(){return []}intersectObject(){return []}copy(){return this}lerp(){return this}set(){return this}}
const THREE=new Proxy({Sprite:class extends Object3{constructor(m){super(null,m)}},Vector2:Vector,Vector3:Vector,MathUtils:{clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),lerp:(x,y,t)=>x+(y-x)*t}}, {get:(t,p)=>t[p]??Object3});
const keys=['onresize','onkeydown','onkeyup','onblur','onpagehide'];
const one={document,THREE,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},devicePixelRatio:2,innerWidth:1000,innerHeight:760, performance:{now:()=>0},requestAnimationFrame:()=>1,setTimeout:()=>1,clearTimeout(){},confirm:()=>false,location:{reload(){}},console,matchMedia:q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){}}),navigator:{maxTouchPoints:0}};
Object.assign(one,eventTarget(),Object.fromEntries(keys.map(k=>[k,null])));one.window=one;one.globalThis=one;
const sandbox=vm.createContext(one);
const run=(code)=>vm.runInContext(code,sandbox);
const scripts=[...src('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
assert.deepEqual(scripts,['three.min.js','language.js','economy.js','game.js','vehicles.js','street.js','detail.js','class.js','motion.js','district.js','radio.js','orders.js','winter.js','salon.js','audio-ui.js','club.js','district-life.js','courtyard.js','street-photo.js','district-app.js','people.js','entertainment.js','social.js','yard-work.js','update.js','inventory.js','admin.js','park.js','arrival.js','ultra.js','flat.js','house.js','estate.js','phone.js','mobile.js']);
for(const f of scripts.slice(1))vm.runInContext(src(f),sandbox,{filename:f});
assert.match(get('sheet').innerHTML,/Гаражи и бабки/);
run("s.name='Тест';s.stage=1;openPage('ads')");
assert.match(get('sheet').innerHTML,/Артур Геннадьевич/);

assert.equal(run('s.chats.length'),0);
run("openPage(3); handlers[handlers.length-2]()");
assert.match(get('sheet').innerHTML,/Снять за 15 000/);
run("rent()");assert.equal(run('s.stage'),2);assert.equal(run('s.cash'),35000);
run(`
function dumpTest(room){
 if(!fullBag()||s.stage===3||!room&&store().includes('22 000'))throw Error('Early equipment');
 s.x=-5.85;s.z=-3.48;interact();sequenceFrame(.7);sequenceFrame(.7);
 if(page!=='clean'||(room?!painting33():s.sweep)||fullBag())throw Error('Waste not delivered');
 if(!room&&!sheet.innerHTML.includes('Открыть Склад'))throw Error('First warehouse link missing');
 closePage()
}
function testCleanup(room){
 s.x=fronts[room];s.z=3.7;closePage();
 if(valid(s.x,1))throw Error('Unlocked before use');
 interact();sequenceFrame(1.3);
 if(s.lockedUnit||!valid(s.x,1))throw Error('Gate blocked');
 for(const p of (room?piles:trash).filter(p=>p.a.visible)){
  s.x=p.x;s.z=p.z+1;
  if(room===0){
   onkeydown({target:{tagName:'BODY'},code:'KeyE'});onkeyup({code:'KeyE'});
   if(sequence)throw Error('Keyboard collected litter');
   canvas.onmousedown({button:0})
  }else interact();
  if(sequence?.kind!=='collect')throw Error('Collection action missing');
  sequenceFrame(.7);sequenceFrame(.6)
 }
 dumpTest(room)
 if(room){
  if(room===1&&store().includes(steps[5][0])||room===3&&clubPanel().includes('Компьютер №1'))throw Error('Equipment before paint')
  for(const p of walls33[room]){
   s.x=p.x;s.z=p.z
   if(!valid(s.x,s.z))throw Error('Cannot reach wall '+room+' '+p.i)
   interact()
   if(sequence?.kind!=='paint')throw Error('Paint prompt '+room)
   sequenceFrame(2)
  }
  if(page!=='clean'||s.sweep)throw Error('Paint did not finish')
  if(!sheet.innerHTML.includes(room===3?'Открыть ПК-клуб':'Открыть Склад'))throw Error('Missing equipment link')
  closePage()
 }
}
sequenceFrame(8);if(s.x!==24||s.z<12)throw Error('Bus');
testCleanup(0);
if(s.stage!==3)throw Error('Warehouse locked')
`);
for(const id of ['stats','home','bank','guide','settings','store','hh','maps','shop','tax','ads']){
 run("s.stage=7;openPage("+JSON.stringify(id)+")");assert(get('sheet').innerHTML.length>100,id);
 assert.match(get('sheet').innerHTML,/Wi-Fi|Wi‑Fi|5G/);
}
run("s.stage=7;openPage('tax'); foldPhone()");
assert.match(get('sheet').className,/wide/);
assert.match(get('sheet').innerHTML,/Налог/);
run("foldPhone();closePage();s.x=0;s.z=5.5;s.yaw=0;onkeydown({target:{tagName:'BODY'},code:'KeyW'});frame(16)");
assert(run('s.z')<5.5,'desktop W moves player');run("onkeyup({code:'KeyW'});onkeydown({target:{tagName:'BODY'},code:'KeyT'})");
assert.equal(get('veil').hidden,false);assert.match(get('sheet').innerHTML,/homescreen/);
console.log('Integrated smoke tests passed: intro, ads/rent, 11 phone screens, fold, desktop movement/phone.');
const touch=(pointerId,clientX,clientY)=>({pointerType:'touch',pointerId,clientX,clientY,preventDefault(){},stopImmediatePropagation(){}});
run("closePage();s.x=0;s.z=5.5;s.yaw=0");
document.emit('pointerdown',touch(1,50,5));
const stick=get('touchStick');
stick.emit('pointerdown',touch(1,73,4));
assert(run('touchInput.active && touchInput.x>0 && touchInput.z<0'),'mobile joystick tracks diagonal movement');
const cvs=run('canvas');
cvs.emit('pointerdown',touch(2,340,220));
cvs.emit('pointermove',touch(2,376,240));
assert(run('s.yaw<0 && s.pitch<0 && touchInput.z<0'),'second finger looks while first finger moves');
run('frame(32)');assert(run('s.z<6'),'joystick moved player');
one.emit('pointercancel',touch(1,73,4));
assert.equal(run('touchInput.x'),0);assert.equal(run('touchInput.z'),0);
one.emit('pointerup',touch(2,376,240));
run("action=useTool;touchInput.showAction(useTool,'Инструмент')");
const tool=get('touchAct');
assert(tool.hidden,'no tool button on touch');
run("touchHitsCar=()=>true");
cvs.emit('pointerdown',touch(3,350,460));assert(run('touchInput.tool'),'direct tool touch');
cvs.emit('pointermove',touch(3,369,470));assert(run('touchInput.u<0'));
one.emit('pointercancel',touch(3,369,470));assert(!run('touchInput.tool'),'tool releases after cancel');
get('touchPhone').emit('click');assert(!get('veil').hidden,'mobile phone button opens phone');
assert.match(get('sheet').innerHTML,/homescreen/);
console.log('Integrated touch simulation passed: two fingers, joystick, look, tool hold/cancel, phone button.');
run("s.jobs=30;s.stage=4;openPage('store')");assert.doesNotMatch(get('sheet').innerHTML,/19.000/);
run("openPage('ads')");assert.match(get('sheet').innerHTML,/Снять бокс №2/);
run("s.stage=7;openPage('ads')");assert.match(get('sheet').innerHTML,/Снять бокс №3/);
run("s.stage=8;closePage();s.x=16;s.z=.61;let moneyBefore=s.cash;recruit();function advance(n){for(let i=0;i<n;i++){streetTick(.05);tickGuests(.05,50*i)}};advance(850)");
assert(run("lesson.mode==='ready'"));
run("startDance();advance(28);if(!dancers.every(d=>d.hero.visible))throw Error('Missing dance group');for(let n=0;n<16;n++){launch();advance(12);if(n===4&&Math.abs(dancers[0].hero.rotation.x)<3)throw Error('Flip lost');if(n===2&&Math.abs(dancers[0].hero.rotation.y)<3)throw Error('Spin lost');if(!dancers.every(d=>d.hero.position.y>.95))throw Error('Jump pose lost');advance(12)};advance(2)");
assert(run("s.cash-moneyBefore>=3200 && bounce.y===0 && lesson.hits===16"));
run("advance(420)");assert(run("lesson.mode==='break'&&dancers.every(g=>!g.hero.visible)"));
run("arrive(0);advance(2)");assert(run("!guests[0].hero.visible && auto.position.x>0"));
run("advance(420)");
assert(run("guests[0].state==='ready'&&guests[0].hero.visible&&auto.position.z===-.67"));
run("s.sofa=true;advance(80)");assert(run("guests[0].seat&&guests[1].seat"));
run("depart(0);depart(2);advance(50)");
assert(run("guests[2].rest>19&&guests[2].state==='seated'"));
run("advance(370)");
assert(run("guests[2].state==='seated'&&!ticket"));
run("advance(70)");assert(run("guests[2].state!=='seated'"));
console.log('Street tests passed: crossing, trampoline, cooldown, driver, chairs and sofa.');
run("s.workers=0;s.skill=0;s.cash=80000;openPage('hh');handlers.find((h,i)=>sheet.innerHTML.includes('data-n=\"'+i+'\">Нанять мойщика'))()");
assert.equal(run("s.workers"),1);
for(let n=0;n<2;n++)run("handlers.find((h,i)=>sheet.innerHTML.includes('data-n=\"'+i+'\">Обучить'))()");
assert(run('s.skill===2&&s.workers===1'));
run("closePage();s.workers=0;s.orders=0;s.foam=10;arrive(0);advance(420);let prevJobs=s.jobs;targets.forEach((v,i)=>workAt(i,1))");
assert(run("phase==='rinse'&&s.jobs===prevJobs&&targets.length===20"));
run("targets.forEach((v,i)=>workAt(i,1))");
assert(run("s.jobs===prevJobs+1&&s.stats.sales[0]>0&&s.foam===7.6"));
console.log('Detailing, staff upgrades and income tracking passed.');
run("s.clock=1439;s.daily=50000;s.tax=0;s.auto=false;clockTick(.3);clockTick(1)");
assert(run("s.tax===4000&&s.daily===0&&s.lastBill.sales===50000"));
run("s.clock=2879;s.daily=100000;s.auto=true;s.cash=15000;clockTick(.3)");
assert(run("s.tax===0&&s.cash===3000&&s.lastBill.amount===8000"));
run("s.x=2;s.z=4;jump();tickJump(.2)");assert(run("freeJump.y>0"));
run("tickJump(.6)");assert.equal(run("freeJump.y"),0);
run("s.workers=1;s.foam=20;let old=s.jobs;advance(2300)");
assert(run("s.jobs>old"));
console.log('Daily tax, free jump and moving employee passed.');
run("s.stage=8;s.workers=0;closePage();s.cash=10000;s.clock=5000;s.loan=null;issueLoan(15000)");
assert(run("s.cash===25000&&s.loan.left===16800&&untilDue()===4320"));
run('issueLoan(60000);payLoan(5000);closePage()');
assert(run("s.cash===20000&&s.loan.left===11800"));
run("s.clock=s.loan.due-.1;clockTick(.05)");
assert(run("!s.failed&&!s.loan&&s.cash===8200"));
run("s.x=12;s.z=5.56;traffic[0].position.x=22;traffic[1].position.x=-4;auto.visible=false");
assert(run("valid(12,5.75)&&!valid(10,5.75)"));
run("s.z=8;let oldX=traffic[0].position.x;moveTraffic(.08)");
assert(run("traffic[0].position.x<oldX&&traffic[1].position.x>-4"));
run('for(let k=0;k<200;k++)moveTraffic(.05)');
assert(run('traffic[0].position.x>=15.54&&traffic[1].position.x<=8.46'));
run('s.x=4;s.z=12.23;closePage();s.stage=8;let oldFoam=s.foam;s.foamAt=s.clock+4;deliveryTick(.05)');
assert(run('!s.foamRun&&!courier.visible'));
run('s.clock+=4;deliveryTick(.05);let gift=s.foamOffer.litres;if(gift<3||gift>10||s.foamRun)throw Error("Offer");deliveryTick(10);if(s.foamRun)throw Error("Unsolicited delivery");openPage("chat");if(page!=="chat"||!unreadFoam()||!sheet.innerHTML.includes("contact21")||sheet.innerHTML.includes("answer21"))throw Error("Chat list");openPage("sanya");if(unreadFoam()||!sheet.innerHTML.includes("answer21"))throw Error("Read receipt");acceptFoam();acceptFoam();if(page!=="sanya"||sheet.innerHTML.includes("answer21"))throw Error("Reply");closePage();deliveryTick(.05);let parkX=s.foamRun.x;openPage("bank");deliveryTick(.05)');
assert(run('parkX===s.foamRun.x'));
run('closePage();for(let i=0;i<115;i++)deliveryTick(.05)');
assert(run('s.foamRun.delivered&&s.foam===+(oldFoam+gift).toFixed(2)&&s.foamAt>=s.clock+720&&s.foamAt<=s.clock+1440'));
run('let wasAuto=auto.visible;auto.visible=false;for(let i=0;i<230;i++)deliveryTick(.05);auto.visible=wasAuto');
assert(run('!courier.visible&&!s.foamRun&&s.foam===+(oldFoam+gift).toFixed(2)'));
run('s.x=10.4;s.z=.7;let oldCoals=s.coals;interact()');
assert(run('puffTime===5&&s.coals===oldCoals-1'));
run("s.front=s.clock;s.raining=false;districtTick(.05,25);s.lang='en'");
assert(run("s.raining&&snowfall>0&&snowfall<.1&&tr('Подтвердить кредит')==='Confirm loan'"));
run("toast('ЗОНЗОН · ваши заказы прибыли в ПВЗ 05. Доставка доступна в приложении.')");
assert(run("$('noticeBody').textContent.startsWith('Orders ready')&&$('noticeTitle').textContent==='ZonZon'"));
run("s.lang='ru';issueLoan(35000);closePage();s.cash=39199;s.clock=s.loan.due-.05;clockTick(.05);closePage()");
assert(run('s.failed&&!play()&&sheet.innerHTML.includes("Банкротство")'));
console.log("Payments, bankruptcy, crossing priority, foam courier, lounge and snow passed.");
assert(run("lexicon.every(([key,value])=>key&&value)"));
assert(run("s.lang='en';tr('ГАРАЖНЫЙ МАГНАТ')==='GARAGE TYCOON'&&tr('День 3 · налог')==='Day 3 · Tax'"));
assert(run("s.jobs=6;!hasRep(1)&&!hasRep(2)"));
assert(run("s.jobs=7;hasRep(1)&&!hasRep(2)"));
assert(run("s.jobs=30;hasRep(2)"));
run("s.failed=false;s.loan=null;s.stage=4;s.workers=0;s.orders=0;s.foam=10;closePage();arrive(0);advance(440);workAt(0,1);workAt(1,.53);save();restoreJob()");
assert(run("phase==='foam'&&targets[0].left===0&&targets[1].left===.47&&s.foam===9.76"));
console.log("Language catalog, unlock thresholds and unfinished job restoration passed.");
run("s.lang='ru';s.stage=4;s.cash=30000;s.sofa=false;s.x=2.61;s.z=0;shopRoom=0;openPage('shop');handlers.find((h,i)=>sheet.innerHTML.includes('data-n=\"'+i+'\">Заказать'))();closePage()");
assert(run('!s.sofa&&s.cash===26000&&orderFor("sofa")&&!atCounter()'));
run('s.x=0;s.z=18;s.clock+=101;orderTick();interact()');
assert(run('carrying()?.id==="sofa"&&!s.sofa'));
run("s.x=0;s.z=3;interact();s.x=2.61;s.z=0;sync()");
assert(run('s.sofa&&s.cash===26000&&valid(s.x-.1,s.z)&&valid(s.x+.1,s.z)&&valid(s.x,s.z-.1)&&valid(s.x,s.z+.1)'));
run('s.x=2.65;s.z=.2;sync()');
assert(run('valid(s.x,s.z)&&s.x<2.36'));
run("s.x=6.1;s.z=-.37;s.stage=6;sync()");
assert(run('valid(s.x,s.z)'));
run("openPage('bank');let oldBalance=s.cash;testCredit()");
assert(run('s.cash===oldBalance&&!sheet.innerHTML.includes("testMoney")'));
assert(run(`profiles.every((spec,i)=>{
 selectVehicle(i);
 if(auto.userData.wheels.length!==4||lights.length!==2)return false;
 const wheels=auto.userData.wheels;
 wheels.forEach(w=>w.spin.rotation.x=0);
 roll(auto,spec[4]);
 if(!wheels.every(w=>Math.abs(w.spin.rotation.x-1)<1e-8&&w.spin.rotation.y===0&&w.pivot.rotation.y===0))return false;
 roll(auto,-spec[4]);
 if(!wheels.every(w=>Math.abs(w.spin.rotation.x)<1e-8))return false;
 roll(auto,-.1,-.23);
 return wheels.every(w=>w.spin.rotation.x<0&&(w.front?w.pivot.rotation.y<0:w.pivot.rotation.y===0))
})`));
console.log('Sofa purchase and save recovery, normal bank, wheel travel and steering passed.');
run("s.stage=8;s.x=-10;s.z=.86;s.yaw=0;s.pitch=Math.atan2(1.43,rangeToRim());closePage();let beforeScore=s.baskets;interact();chargeShot('key');courtTick(shot.duration);releaseShot('key');for(let n=0;n<150;n++)courtTick(.02)");
assert(run("s.baskets===beforeScore+1&&s.shots===1&&shot.mode==='held'"));
run('s.x=2;s.z=3;s.orders=12;s.foam=20;s.raining=true;s.neon=true;s.workers=0;arrive(0);advance(520);let matizCash=s.cash,priorTips=s.stats.tips383||0;targets.forEach((v,i)=>workAt(i,1));targets.forEach((v,i)=>workAt(i,1))');
assert(run("ticket.special&&s.cash-matizCash===11000&&s.stats.tips383-priorTips===1000"));
run(`s.stats.count[3]=3;s.cash=300000;
 const sample=products.filter(p=>!installed(p)&&!p.id.startsWith('style')).slice(0,2);
 for(const p of sample)orderGoods(p);
 closePage();let paid=s.cash;
 bookCourier();s.clock+=99;orderTick();
 if(sample.some(installed)||atCounter()||s.cash!==paid||deliveryPanel())throw Error('early delivery');
 s.clock++;orderTick();
 if(readyOrders().length!==2||!deliveryPanel()||!s.notes[0].includes('прибыли'))throw Error('arrival');
 s.cash=0;bookCourier();if(!atCounter())throw Error('unpaid');
 s.cash=paid;bookCourier();bookCourier();
 if(s.cash!==paid-3000||atCounter()||deliveryPanel())throw Error('delivery fee');
 closePage();s.clock+=40;orderTick();if(!sample.every(installed))throw Error('delivery');
 const style=goods('style0');orderGoods(style);
 if(!installed(style)||orderFor('style0')||s.decor[0]!==1||page!=='store')throw Error('style');
 closePage();for(const p of products){if(installed(p))continue;orderGoods(p);orderGoods(p);closePage()}`);
assert(run("s.shipments.length===missingGoods()&&!s.won"));
run('s.clock+=101;orderTick();for(let n=0;s.shipments.length&&n<20;n++){if(!carrying()){s.x=0;s.z=18;interact()}if(!carrying())throw Error("Pickup failed");s.x=goods(carrying().id).room*8;s.z=3;interact()}orderTick()');
assert(run('!s.won&&!missingGoods()&&!club.open'));
run(`
function clubClick(label){
 const id=handlers.findIndex((h,i)=>sheet.innerHTML.includes('data-n="'+i+'">'+label));
 if(id<0)throw Error('Missing button '+label);
 handlers[id]()
}
s.cash=700000;openPage('club');if(page!=='ads')throw Error('Locked');
clubClick('Снять бокс №4');
if(page!=='club'||s.cash!==545000||valid(26,1)||valid(23,2.1))throw Error('Rent');
if(s.sweep?.room!==3||sheet.innerHTML.includes('Компьютер №1'))throw Error('Dirty club');
testCleanup(3);openPage('club');
clubClick('Компьютер №1');
if(hasSeat(1)||club.vip||!hasSeat(0))throw Error('Early upgrade');
closePage();s.x=26.25;s.z=1.1;
traffic.forEach(v=>v.visible=false);auto.visible=false;
function runClub(n){for(let j=0;j<n;j++)clubTick(.05,j*50)}
runClub(550);
if(!waitingGuest()||context()[1]!=='Начать сеанс')throw Error('Waiting');
interact();runClub(75);
if(club.sessions[0].phase!=='playing'||!clubGuests[0].seat)throw Error('Manual seating');
let clubBefore=s.cash;
finishSession(0,0);
if(!club.faults[0]||s.cash!==clubBefore+1400||s.stats.sales[4]!==1400)throw Error('Breakdown');
runClub(656);if(club.sessions[0])throw Error('Broken seat filled');
openPage('club');clubClick('Заменить · ');
if(club.faults[0])throw Error('Repair');
for(let i=2;i<=4;i++)clubClick('Компьютер №'+i);
clubClick('VIP · два');clubClick('Зона PS5');clubClick('Автомат с едой');
if(s.won)throw Error('Early victory');
clubClick('Нанять администратора');closePage();orderTick();
`);
assert(run('s.won&&page==="victory"&&!play()&&!missingGoods()'));
run('let winBalance=s.cash;closePage();checkVictory();orderTick()');
assert(run('s.cash===winBalance&&play()&&!s.showWin'));
run(`
club.next=0;runClub(610);
const activeRig=club.sessions.findIndex(a=>a?.phase==='playing');
if(activeRig<0||!clubReady())throw Error('Administrator');
const paidBefore=s.cash;finishSession(activeRig,.99);
if(s.cash!==paidBefore+seats[activeRig].rate+400)throw Error('Vending');
if(groundAt(2,4)!=='paving'||groundAt(5,13)!=='paving'||groundAt(4,5.5)!=='snow')throw Error('Paving');
`);
console.log("Club rental, manual check-in, fault lockout, repair, admin and vending passed.");
console.log("Basket, exclusive Matiz reward, pickup, courier pricing, instant decor and one-time victory passed.");
run(`
s.x=-10;s.z=.86;s.pitch=0;shot.mode='held';
chargeShot('key');courtTick(.4);releaseShot('key',true);
if(shot.mode!=='held')throw Error('Cancelled shot');
for(const [x,z] of [[-13,1],[-7,-1],[-10,-4],[-14,-4]]){
 s.x=x;s.z=z;s.yaw=Math.atan2(x-basket.x,z-basket.z);s.pitch=Math.atan2(1.43,rangeToRim());let prior=s.baskets;
 chargeShot('key');courtTick(shot.duration);releaseShot('key');
 for(let i=0;i<148;i++)courtTick(.02);
 if(s.baskets!==prior+1||shot.mode!=='held')throw Error('Missed green release '+x+' '+z)
}
let prevBaskets=s.baskets;chargeShot(21);courtTick(.18);releaseShot(21);
for(let i=0;i<148;i++)courtTick(.02);
if(s.baskets!==prevBaskets||shot.mode!=='held')throw Error('Short throw');
`);
console.log("Shot cancellation, green releases at four distances and short throw passed.");
run(`
closePage();s.music=35;
const soundLog=[],testCtx={state:'running',sampleRate:44100,
 createBuffer:(n,size)=>{const a=new Float32Array(size);return {getChannelData:()=>a}},
 createBufferSource:()=>({connect(){},playbackRate:{},start(){soundLog.push(this.buffer)}}),
 createGain:()=>({gain:{},connect(){}})};
audioCtx=testCtx;
for(const [x,z] of [[0,4],[12,8],[0,0],[-10,1]]){
 s.x=x;s.z=z;walkSound(0);walkSound(.15);walkSound(.2);walkSound(.4)
}
if(soundLog.length!==4||new Set(soundLog).size!==4)throw Error('Footstep cadence');
for(const sound of soundLog){
 const wave=sound.getChannelData(0);
 if(!wave.every(Number.isFinite)||!wave.some(v=>Math.abs(v)>.04))throw Error('Silent step')
}
freeJump.v=1;walkSound(2);freeJump.v=0;
s.music=0;walkSound(2);s.music=35;openPage('home');walkSound(2);
if(soundLog.length!==4)throw Error('Unexpected step');
`);
console.log('Footstep surfaces, cadence, jump, mute and phone pause passed.');
run(`
let persisted15;
localStorage.setItem=(k,v)=>{if(k===key)persisted15=JSON.parse(v)};
s.clock=480;s.stage=4;s.stats.count[0]=1;sync();sync();
if(persisted15.district.completed.filter(id=>id==='garage').length!==1)throw Error('Sign unlock');
openPage('store');showStore('signs');
applyName('garage');showStore('open');
if(!customFace.plane.visible||persisted15.district.theme!=='garage')throw Error('Sign not saved');
s.firstLamps=true;
if(serviceFor(0)[1]!=='lamps'||serviceFor(1)[1]!=='foam'||serviceFor(6)!==services[0])throw Error('Intro order');
`);
console.log("Warehouse signs, first repair and first service passed.");
run(`
{
 s.stage=7;s.cash=90000;s.shipments=[];s.failed=false;s.raining=false;s.neon=false;s.workers=0;ticket=null;closePage();
 const guest=guests[2];s.loungeQueue=[];let last=-1;
 for(let block=0;block<3;block++){
  const names=new Set();
  for(let i=0;i<8;i++){
   arrive(2);
   if(last===s.lastLounge||persisted15.lastLounge!==s.lastLounge)throw Error('Repeated or unsaved lounge guest');
   last=s.lastLounge;names.add(guest.persona.name)
  }
  if(names.size!==8)throw Error('Incomplete guest rotation')
 }
 if(guest.looks.size!==8)throw Error('Guest models not reused');
 delete s.extras.tv;delete s.extras.loungePad;sync();
 s.stage=6;orderGoods(goods('loungePad'));if(s.shipments.length)throw Error('Lounge is closed');
 s.stage=7;orderGoods(goods('tv'));orderGoods(goods('loungePad'));closePage();
 if(garageTV.unit.visible||gameTV.unit.visible||s.shipments.length!==2)throw Error('Early equipment');
 s.clock+=101;orderTick();s.x=0;s.z=18;interact();s.x=0;s.z=3;interact();
 if(!garageTV.unit.visible||gameTV.unit.visible)throw Error('Pickup installation');
 if(packed().length!==1||atCounter())throw Error('Bulk pickup');s.x=8;s.z=3;interact();
 if(!gameTV.unit.visible||s.shipments.length)throw Error('Second installation');
 guest.party=[];const before=s.cash,day=s.daily,extra=s.stats.equipment||0;earn(3000,'test',0);earn(3250,'test',2);
 if(s.cash-before!==8100||s.daily-day!==8100||s.stats.equipment-extra!==1850)throw Error('Equipment revenue')
}
`);
console.log('Guest rotation, model reuse, TV pickup, console delivery and equipment revenue passed.');
run(`
{
 const g=guests[2],admin=crew[2],initial=s.cash;
 if([.02,.4,.9].map(r=>friends(0,r).length).join()!=='0,1,2')throw Error('Party size');
 s.jobs=80;s.coals=3;s.barStaff=true;s.notes=[];s.stage=7;g.state=null;
 staffTick(.05,0);
 if(!admin.seat)throw Error('Bar desk');
 arrive(2);gather(false,g.party=friends(s.lastLounge,.9));
 g.walk=[];g.hero.position.set(9.9,0,-.34);g.state='ready';requestService(2);
 if(talking.has(g)||talking.has(admin))throw Error('Lounge text');
 for(let i=0;i<360;i++){
  staffTick(.05,i*50);loungeVisit(g,.05,i*50);tickParty(false,g.state,.05,i*50);
  if(i===90&&(admin.seat||admin.mode!=='serve'))throw Error('Bowl duty')
 }
 if(!admin.seat||g.state!=='seated'||s.coals!==2||s.cash-initial!==6850||s.notes.length)throw Error('Staffed party payment or alert');
 s.barStaff=false;requestService(2);
 if(!s.notes.length)throw Error('Missing manual alert');
 club.open=club.admin=club.console=true;
 const a=club.sessions[6]={phase:'playing',index:6,left:40,party:[2,4]};
 restoreClub();
 if(companions.slice(2).some(p=>!p.seat||!p.hero.visible)||partySize(a)!==3)throw Error('PS party restore');
 const oldCash=s.cash;finishSession(6);finishSession(6);
 if(s.cash-oldCash!==2100+(club.snacks?400:0))throw Error('PS party double charge')
}
`);
console.log('Staff dialogue, reception, silent payment, manual alerts and shared PS5 session passed.');
run(`
{
 s.stage=5;club.open=false;beginCleanup(1);sync();
 if(!s.sweep||piles.some(p=>p.a.visible)||store().includes(steps[5][0]))throw Error('Dirty salon');
 testCleanup(1);
 if(!store().includes(steps[5][0]))throw Error('Salon still locked');
 s.drifts=[];s.blizzard=false;s.raining=true;weatherChange(0);if(!s.blizzard)throw Error('No storm');
 s.raining=false;weatherChange();
 if(s.drifts.length!==4||yardWorkAction(0,13))throw Error('Storm footprint');
 if(flow(0)>.57||flow(2)!==1)throw Error('Local flow');
 for(const k of [...s.drifts]){
  s.x=drifts[k].position.x;s.z=4;shovelTick(5);yardWorkAction(s.x,4)[2]();shovelTick(1);
  if(!s.drifts.includes(k))throw Error('Instant cleanup');
  shovelTick(1.2)
 }
 if(s.drifts.length)throw Error('Snow left');
 s.stage=8;beginCleanup(2);sync();installGym();
 if(gym.visible||onMat(16,1))throw Error('Gym too early');
 testCleanup(2);
 if(gym.visible||!store().includes('установить 7'))throw Error('Gym not empty');
 s.cash=gymCost-1;installGym();if(!s.emptyGym||s.cash!==gymCost-1)throw Error('Free mats');
 s.cash=gymCost+123;installGym();installGym();if(s.cash!==123)throw Error('Gym debit');
 if(!gym.visible||!onMat(16,1))throw Error('Gym missing');
 s.x=-10;s.z=.86;s.cash=3000;district.round=null;audioCtx=null;
 for(const [me,them,delta] of [[0,2,-1000],[1,1,0],[3,0,1000]]){
  const before=s.cash;placeRival(0);rival.id=0;rival.state='offer';shot.mode='idle';openPage('courtTalk');answerCourt(false);
  if(rival.state!=='leaving'||s.cash!==before||s.duel)throw Error('Declined match charged');
  placeRival(0);rival.state='offer';openPage('courtTalk');answerCourt(true);acceptMatch();
  if(s.cash!==before-1000)throw Error('Stake');
  for(let i=0;i<3;i++){
   shot.score=i<me;nextTurn();s.duel.aim=i<them?0:.66;
   for(let frame=0;frame<48;frame++)rivalThrow(.05)
  }
  if(s.duel||s.cash!==before+delta)throw Error('Match settlement')
 }
}
`);
console.log('New leases, empty gym, blizzard footprint, stakes, tie and both payouts passed.');
run(`
{
 s.quiet=true;$('notice').hidden=true;note('quiet');
 if(!$('notice').hidden||s.notes[0]!=='quiet')throw Error('DND');
 s.quiet=false;
 s.stage=8;s.x=16;s.z=1.1;s.drifts=[];
 lesson.mode='idle';recruit();
 if(new Set(dancers.map(g=>g.px+','+g.pz)).size!==6)throw Error('Duplicate mats');
 for(const g of dancers)g.arrived=true;
 startDance();lesson.elapsed=0;tickClass(.4);
 if(!lesson.cue?.miss||dancers.some(g=>g.hero.position.y>.34))throw Error('Auto-jump');
 lesson.elapsed=1;launch();tickClass(.5);
 if(lesson.hits!==1||!dancers.every(g=>g.hero.position.y>.91))throw Error('Missing trick');
 if(channels.length!==5||genre(6)<3||genre(1)>2)throw Error('Screen genre');
 s.extras.loungePad=true;gather(false,[1,3],'playing');
 const guest=guests[2];guest.rest=19;loungeGroup(guest,120);
 const first=gamer;guest.rest=12;loungeGroup(guest,250);
 if(!first||!gamer||first===gamer||smoker!==first)throw Error('Shared controller');
 for(let i=1;i<200;i++){
  guest.rest=20-i/10;loungeGroup(guest,i*100);
  if(!Number.isFinite(smoker.limbs[1].rotation.x+smoker.limbs[1].elbow.rotation.x))throw Error('Invalid pose')
 }
 s.consoleQueue=[];const games=new Set();
 for(let i=0;i<6;i++){nextConsoleGame();games.add(s.loungeGame)}
 if(games.size!==6)throw Error('Console repeated a game');
}
`);
console.log('DND, manual dance cues, club channels and lounge turns passed.');
run(`
{
 s.x=0;s.z=0;
 for(const g of neighbours){
  const dir=g.dir,end=dir>0?46.45:-22.45,old=g.look;
  g.hero.position.x=end-dir*5.8;g.hero.position.z=pedestrianLane(g);g.hero.visible=true;
  for(let n=0;n<200&&g.hero.visible;n++){
   streetLife(n%4?.04:.09,n*50);
   if(Math.abs(g.hero.position.z-(g.lane<6?4.8:12.7))>.44||g.dir!==dir)throw Error('Left tunnel lane')
  }
  if(g.hero.visible||g.helloCount)throw Error('Failed to exit');
  g.wait=0;streetLife(.04,1);
  if(!g.hero.visible||g.look===old||g.dir!==dir||Math.abs(g.hero.position.x-8)<29)throw Error('Failed to enter')
 }
 focusDuo.active=true;
 if(!(focusStep(.12)<1&&focusStep(.12)===.5&&focusStep(.24)===0))throw Error('Phone slow motion');
 focusDuo.active=false;
 if(!(focusStep(.195)===.5&&focusStep(.195)===1))throw Error('Phone resume')
}
`);
const manifest=JSON.parse(src('manifest.webmanifest'));
assert.equal(manifest.name,'Гаражи и бабки');
for(const icon of manifest.icons){
 const png=fs.readFileSync(path.join(root,icon.src));
 assert.equal(png.readUInt32BE(16)+'x'+png.readUInt32BE(20),icon.sizes)
}
console.log('Tunnel exits, resident rotation, phone focus and install icons passed.');
const testManifest=JSON.parse(src('test.webmanifest'));
assert.notEqual(testManifest.id,manifest.id);
assert.equal(testManifest.start_url,'./test/');
assert.equal(testManifest.scope,testManifest.start_url);
const testEntry=src('test/index.html');
assert.equal(testEntry,require('./test-page.cjs')(src('index.html')));
assert(testEntry.includes('data-bank="test"')&&testEntry.includes('href="./test.webmanifest?v=2"'));
assert(!src('index.html').includes('data-bank="test"'));
run(`
{
 s.loan=null;s.stage=3;openPage('bank');
 if(sheet.innerHTML.includes('loanAmount'))throw Error('Early loan');
 s.stage=4;openPage('bank');
 if(sheet.innerHTML.includes('testMoney')||(sheet.innerHTML.match(/class="loanAmount"/g)||[]).length!==3)throw Error('Loan choices');
}
`);
console.log('Separate launch URLs and bank actions passed.');
run(`
{
 const g=neighbours.find(p=>!p.persona.child)||neighbours[0];g.persona.child=false;
 s.x=0;s.z=4;g.hero.position.set(1,0,4);g.met=false;g.social=true;
 if(clearOfPeople(.7,4)||!clearOfPeople(-.1,4))throw Error('Player collision');
 if(!yieldToPlayer(g,-1,0,.05,1100))throw Error('Pedestrian failed to stop');
 if(g.sixSeven)throw Error('Adult gesture');
 const previousChild=g.persona.child;g.persona.child=true;
 g.sixSeven=true;yieldToPlayer(g,-1,0,.2,1200);
 if(g.limbs[1].rotation.x===g.limbs[3].rotation.x)throw Error('Missing gesture');g.persona.child=previousChild;
 for(let i=2;i<=3;i++){
  s.x=-2;yieldToPlayer(g,1,0,.05,1300);s.x=0;
  if(yieldToPlayer(g,1,0,.05,1400)!==(i===2)||g.helloCount!==2)throw Error('Repeat encounter')
 }
 const p={x:basket.x,y:basket.y-.1,z:basket.z};
 if(advanceBall(p,{x:0,y:4,z:0},.06))throw Error('Scored going up');
 if(!advanceBall(p,{x:0,y:-4,z:0},.06))throw Error('Failed to score going down');
 p.x+=.55;p.y=basket.y+.1;
 if(advanceBall(p,{x:0,y:-4,z:0},.06))throw Error('Scored outside hoop');
}
`);
console.log('Player separation, greetings and hoop crossing direction passed.');
run(`
{
 s.clock=480;s.stage=7;s.failed=false;s.cash=1500;s.shipments=[];s.x=3;s.z=4.16;
 s.extras={};s.furn={};s.neon=s.raining=false;ticket=null;s.stats.count[0]=0;
 secret.state='waiting';stranger.hero.visible=false;closePage();
 const pass=n=>{for(let i=0;i<n;i++)secretTick(.05,i*50)};
 pass(1);
 if(stranger.hero.visible||freeSlots()!==5)throw Error('Day one');
 s.clock=1441;pass(1);interact();
 if(page!=='stranger')throw Error('Day two dialog');
 chooseHelp(false);pass(500);s.clock+=4320;pass(5);
 if(stranger.hero.visible||s.cash!==1500||persisted15.secret.state!=='declined')throw Error('Refusal');
 secret.state='waiting';pass(1);interact();chooseHelp(true);chooseHelp(true);pass(600);
 if(stranger.hero.visible||s.cash!==0||secret.due!==dayNumber()+2||persisted15.secret.due!==secret.due)throw Error('Old save');
 s.clock+=1440;pass(1);if(stranger.hero.visible)throw Error('Early visitor');
 s.clock=suitTime()-1;pass(1);if(stranger.hero.visible)throw Error('Early evening');s.clock++;pass(250);
 if(stranger.mode!=='approach'||secretAction(s.x,s.z)?.[2]!==receiveCase)throw Error('No visitor');
 s.shipments=['sofa','mirror','furn0','furn1','neon','tv'].map(id=>({id,due:s.clock}));
 s.x=0;s.z=18;collectParcels();collectParcels();
 if(freeSlots()||packed().length!==5||readyOrders().length!==1)throw Error('Capacity');
 receiveCase();if(s.cash||secret.state!=='helped')throw Error('Key overflow');
 s.x=8;s.z=3;shippingAction(8,3)[2]();s.x=3;s.z=4.16;
 receiveCase();receiveCase();
 if(s.cash!==0||page!=='loot'||!lootPanel().includes('Секретный ключ')||secret.state!=='key'||freeSlots()||persisted15.secret.state!=='key')throw Error('Key handoff');endTalk();
 s.x=-5.7;s.z=-.8;shot.mode='idle';interact();openSafe();if(page!=='loot'||!lootPanel().includes('30 000'))throw Error('Missing loot');closePage();pass(25);
 if(!safe.visible||secret.state!=='opened'||s.cash!==30000||!megaFrame.visible||freeSlots()!==1)throw Error('Chest opening');
 s.x=-10;s.yaw=-Math.PI/2;pass(1);
 if(!safe.visible)throw Error('Removed in view');
 s.yaw=0;pass(2);if(safe.visible||persisted15.secret.removing)throw Error('Still visible');
 s.shipments=[];s.firstLamps=true;earn(2500,'QA',0);
 if(!s.misha.lamps||s.cash!==34000||!messenger().includes('Дядя Миша'))throw Error('Misha and sign');
 openPage('misha');if(!s.misha.read||!sheet.innerHTML.includes('Фары'))throw Error('First message');
 closePage();s.furn[0]=true;s.extras.mirror=false;earn(2400,'QA',1);
 if(s.cash!==37200||!pieces[0].visible||basicDesk.visible)throw Error('Lumi upgrade');
 for(const [x,z] of [[8,-1.6],[6.8,-2.7],[9.9,-2.8],[10.45,-.66]])if(!valid(x,z))throw Error('Blocked aisle');
}
`);
console.log('Victor, key, six slots, parcel selection, hidden box, signage, chat and salon passed.');
run(`
{
 s.stage=7;closePage();
 const press=code=>onkeydown({target:{tagName:'BODY'},code});
 press('KeyI');
 if(!play()||!barOpen||(bar.innerHTML.match(/data-slot=/g)||[]).length!==6)throw Error('Live inventory');
 press('KeyI');if(barOpen||!play())throw Error('I toggle');
 $('bag23').onclick();press('Digit1');if(barOpen||page!=='home')throw Error('Phone slot');
 const before=s.cash;
 openPage('admin');adminCash();togglePeople();startFlight();
 if(page!=='home'||s.cash!==before||fly24||admin24.hidePeople||apps.some(a=>a[0]==='admin'))throw Error('Public controls')
}
`);
const adminSandbox=vm.createContext({...one,location:{search:'?test=1'}});
for(const f of scripts.slice(1))vm.runInContext(src(f),adminSandbox,{filename:f});
vm.runInContext(`
{
 if(!testBank||!apps.some(a=>a[0]==='admin'))throw Error('No admin icon');
 s.stage=7;s.name='test';s.x=3;s.z=4;s.cash=0;s.daily=5000;s.clock=1430;
 closePage();openPage('admin');
 $('amount24').value='123 456';adminCash();$('amount24').value='-2';adminCash();
 if(s.cash!==123456)throw Error('Custom payment');
 skipTime(60);
 if(dayNumber()!==2||s.tax!==400||s.clock!==1490)throw Error('Midnight');
 adminWeather('storm');if(!s.blizzard||!s.raining)throw Error('Weather');
 adminWeather('clear');if(flurry.visible||s.blizzard||!s.drifts.length)throw Error('End storm');
 togglePeople();streetLife(.05,1);if(neighbours.some(g=>g.hero.visible))throw Error('Hide');
 togglePeople();if(!neighbours.every(g=>g.hero.visible))throw Error('Restore');
 const start=s.clock,x=s.x,z=s.z;
 startFlight();keys.add('KeyE');frame(100);
 if(!fly24||s.clock!==start||s.x!==x||s.z!==z)throw Error('Camera movement');
 endFlight();if(fly24)throw Error('Camera exit');
 openPage('admin');poseGuest(0);poseTick(.1,15);if(!admin24.actor.hero.visible)throw Error('Pose');poseTick(12,1);
 openPage('admin');callGuest(1,2);if(guests[1].persona.name!==clients[2][0])throw Error('Nail guest');
 openPage('admin');callGuest(2,4);if(s.lastLounge!==4)throw Error('Lounge guest');
 openPage('admin');callGuest(0,regularCars.findIndex(v=>v.special));if(!ticket.special)throw Error('Matiz');
 openPage('admin');summonVictor();if(stranger.mode!=='sitting')throw Error('Visitor');
 openPage('admin');summonRival();if(rival.state!=='offer')throw Error('Rival')
}
`,adminSandbox);
console.log('Live inventory and test-only world, guest, wallet and free camera controls passed.');

run(`
{
 s.stage=8;s.failed=false;club.open=true;s.sweep=null;s.lockedUnit=null;s.loan=null;
 s.cash=300;s.daily=12500;s.tax=0;s.auto=false;resetArrears27();
 closeBusinessDay(1);
 if(s.tax!==1000||s.missedTax)throw Error('Tax grace');
 closeBusinessDay(2);closeBusinessDay(3);
 if(s.tax!==1000||s.missedTax!==2)throw Error('Premature tax penalty');
 closeBusinessDay(4);
 if(s.tax!==1050||!s.taxUnread||!messenger().includes('Налоговая'))throw Error('No tax demand');
 s.clock+=360;demand27();if(s.taxMail.length<2)throw Error('No repeated demand');
 closeBusinessDay(5);if(s.tax!==1103)throw Error('Daily penalty');
 s.cash=1200;closeBusinessDay(6);
 if(s.cash||s.tax||!club.open||s.missedTax)throw Error('Balance collection');
 s.cash=2000;s.tax=500;s.missedTax=4;payTax();
 if(s.cash!==1500||s.missedTax||s.tax)throw Error('Payment resets arrears');
 secret.state='opened';
 for(const i of [0,1,2,3]){
  mount27(i,'mega');sync();
  if(!faces27[i].plane.visible||signBonus27(i)!==1500||[0,1,2,3].filter(signBonus27).length!==1)throw Error('Sign transfer '+i)
 }
 for(const i of [3,2,1,0]){
  s.cash=10;s.tax=1000;s.missedTax=4;s.daily=0;s.x=fronts[i];s.z=0;
  closeBusinessDay(9-i);
  if(s.cash||s.tax||!!s.failed!==(i===0)||i&&ownsFront(i*2))throw Error('Repossession '+i);
  if(i&&!valid(s.x,s.z))throw Error('Locked in garage');
 }
 if(!sheet.innerHTML.includes('Банкротство')||!s.taxLoss)throw Error('Final garage loss')
}
`);
vm.runInContext(`
{
 const g=guests[0];s.x=3;s.z=4;
 for(const n of residents)n.hero.visible=false;
 courier.visible=false;auto.visible=true;auto.position.set(0,0,4);auto.rotation.y=0;g.state='parking';g.speed=2;
 const h=neighbours[0].hero;h.visible=true;h.position.set(0,0,1.9);
 moveClientCar(g,.05);
 if(g.blocked!=='npc'||auto.position.z!==4)throw Error('Car crossed NPC');
 h.position.x=4;s.x=0;s.z=1.9;moveClientCar(g,.05);
 if(g.blocked!=='player'||auto.position.z!==4)throw Error('Car crossed player');
 s.x=3;moveClientCar(g,.05);
 if(g.blocked||auto.position.z>=4)throw Error('Car did not resume');
 const car=traffic[1],before=car.car;
 car.position.x=47;moveTraffic(.1);
 if(before===car.car||car.position.x!==-23)throw Error('Traffic rotation')
}
`,adminSandbox);
console.log('Tax grace, reminders, penalties, seizure, bankruptcy, sign transfer and vehicle safety passed.');
const release28=vm.createContext({...one,location:{search:''}});
for(const f of scripts.slice(1))vm.runInContext(src(f),release28,{filename:f});
vm.runInContext(`
{
 Object.assign(s,{stage:4,x:24,z:13.12,orders:0,firstOffer:true,raining:false,foam:24});
 if(context()[2]!==goHome)throw Error('Missing stop');
 goHome();if(sequence?.kind!=='board')throw Error('Missing boarding');sequenceFrame(6);
 if(!s.atHome||flatAction()[2]!==goToGarages)throw Error('Missing home route');
 const cash=s.cash;
 if(!roomClear(-3.39,-1.3)||roomClear(-3.4,-2)||!roomClear(-4.3,-1.39))throw Error('Bathroom access');
 Object.assign(s.flat,{x:1.55,z:-.95});
 if(flatAction()?.[1]==='Включить ПК')throw Error('PC before purchase');
 s.extras.flatPC=true;flatAction()[2]();
 if(page!=='desktop')throw Error('Missing desktop');
 closePage();Object.assign(s.flat,{x:.65,z:2.17});
 collectAward(awards28[1]);collectAward(awards28[1]);
 if(s.cash!==cash+700)throw Error('Double claim');
 goToGarages();sequenceFrame(8);
 const full=introPrice(false);
 if(s.atHome||s.stage!==4||full<=introPrice(true))throw Error('Trip or pricing');
 openPage('ready');
 if(!sheet.className.includes('order30')||![full,introPrice(true)].every(price=>sheet.innerHTML.includes(rub(price))))throw Error('Missing order prices');
 onkeydown({target:{tagName:'BODY'},code:'Digit2',preventDefault(){}});
 if(s.firstOffer||s.firstLamps||s.firstQuote!==full)throw Error('Order shortcut');
 const finish=()=>{
  guests[0].state='ready';
  for(let n=0;n<4&&s.pending;n++)targets.forEach((v,i)=>workAt(i,1))
 };
 s.raining=true;finish();
 if(s.pending||s.cash!==cash+700+full)throw Error('First quote changed');
 if(nextCarIndex(12)!==12||nextCarIndex(25)!==12||nextCarIndex(45)!==13)throw Error('Rare rotation');
 s.orders=19;arrive(0);restoreJob();
 if(ticket!==regularCars[13])throw Error('Trueno not restored');
 const prev=s.cash;finish();
 if(s.cash-prev!==14000||!district.cars[13])throw Error('Trueno payout '+(s.cash-prev))
}
`,release28);
console.log('Home, achievements, first quote, rare car schedule, saved order and payout passed.');

const studio30=vm.createContext({...one,location:{search:''}});
for(const f of scripts.slice(1))vm.runInContext(src(f),studio30,{filename:f});
vm.runInContext(`{
 Object.assign(s,{stage:4,cash:72000,atHome:true});closePage();
 if(layoutIssue(s.flat.plan))throw Error('Initial furniture layout');
 const set=(id,x,z,r=0)=>({...s.flat.plan,[id]:{x,z,r}});
 for(const [x,z] of [[.65,2.4],[-3,1],[-3,-1.23],[-1.2,-2.36],[3.3,1.3]]){
  if(!layoutIssue(set('flatLight',x,z)))throw Error('Overlap allowed at '+x+' '+z)
 }
 const prev=s.cash;openPage('house');houseBuy(houseBy.cloud);houseBuy(houseBy.cloud);
 if(s.cash!==prev-2900||placed('cloud'))throw Error('Duplicate furniture sale or unexpected placement');
 for(const paper of [2,0,2]){
  beginPlan();decorating.styles[0].paper=paper;finishPlan(true)
 }
 if(s.flat.paper!==2||s.cash!==prev-5000)throw Error('Wallpaper charged twice');
 beginPlan('cloud');decorating.plan.cloud={x:1.55,z:.26,r:0};adjustPlan('rotate');adjustPlan('undo');
 if(decorating.plan.cloud.r)throw Error('Rotation undo');
 adjustPlan('rotate');finishPlan(true);
 if(roomClear(1.55,.26)||placed('cloud')?.r!==1)throw Error('Chair placement');
 beginPlan('cloud');adjustPlan('store');finishPlan(false);
 if(roomClear(1.55,.26))throw Error('Cancelled changes affected collision');
 beginPlan('cloud');adjustPlan('store');finishPlan(true);
 if(!roomClear(1.55,.26)||!s.extras.cloud)throw Error('Stored item lost or still blocking');
 beginPlan('flatBath');if(decorating)throw Error('Bath is fixed');
 s.extras.flatPC=true;beginPlan('flatPC');decorating.plan.flatPC={x:2,z:0,r:1};finishPlan(true);
 Object.assign(s.flat,{x:.92,z:.13});flatAction()[2]();
 if(page!=='desktop')throw Error('Moved desk unusable');
 openPage('browser30');if(!sheet.innerHTML.includes('houseshop.local'))throw Error('Shop not available on PC');
 const g=neighbours[0];
 for(const a of neighbours)a.hero.visible=false;
 for(let i=0;i<42;i++)reserveNeighbour(g);
 const counts=Object.values(s.walks30.counts);
 if(counts.length!==18||counts.some(n=>n!==2)||reserveNeighbour(g))throw Error('Repeat walk limit');
 s.clock+=1440;if(!reserveNeighbour(g)||Object.values(s.walks30.counts).length!==1)throw Error('No new walks on the next day');
 const pages=[0,1].map(n=>{turnHome(n);return sheet.innerHTML});
 if(!apps.every(([k,name])=>pages.some(x=>x.includes(name))))throw Error('Missing app');
 openPage('guide');if(!sheet.innerHTML.includes('guide/2.jpg'))throw Error('Help photos');
}`,studio30)
console.log('HouseShop, planner constraints, undo, wallpaper, moved PC, daily pedestrian quota and Duo pages passed.');


const home31=vm.createContext({...one,location:{search:''}});
for(const f of scripts.slice(1))vm.runInContext(src(f),home31,{filename:f});
vm.runInContext(`{
 Object.assign(s,{cash:800000,atHome:true,stage:4,clock:760});closePage();
 const apt=buildApartment()
 if(apt.ceiling.intensity!==0||apt.bathroom.intensity<=0)throw Error('Day lighting');
 s.clock=1440+90;apt.lighting()
 if(apt.ceiling.intensity<=0||apt.bathroom.intensity<=0)throw Error('Night lighting');
 if(!placed('rug31')?.wall)throw Error('Missing rug');
 beginPlan('rug31');adjustPlan('hang');adjustPlan('rotate');finishPlan(true);
 if(placed('rug31').wall||placed('rug31').r!==1||!roomClear(0,0))throw Error('Rug blocking movement');
 beginPlan('rug31');adjustPlan('store');finishPlan(true);
 if(placed('rug31')||!hasPiece(houseBy.rug31))throw Error('Storage');
 beginPlan('rug31');adjustPlan('hang');finishPlan(true);
 if(!placed('rug31').wall)throw Error('Restore from storage');
 beginPlan('flatPC');const desk=decorating.plan.flatPC={x:3,z:0,r:1}
 snapFurniture('flatPC',desk)
 if(desk.x<2.35||layoutIssue(decorating.plan))throw Error('Desk at the window');
 finishPlan(true);
 if(catalog().includes('Квартира'))throw Error('Old ZonZon tab')
 const cash=s.cash;orderGoods(goods('flatPC'))
 if(s.cash!==cash||orderFor('flatPC'))throw Error('Wrong shop')
 const pack={id:'flatPC',due:0,carried:true};s.shipments.push(pack);install(pack)
 if(!s.extras.flatPC||orderFor('flatPC'))throw Error('Legacy shipment lost')
 openPage('house')
 for(const entry of houseCatalog){
  const before=s.cash;houseBuy(entry);houseBuy(entry)
  if(s.cash!==before-(entry.local39||entry.id==='flatPC'?0:entry.price))throw Error('HouseShop '+entry.id)
 }
 for(let n=0;n<papers.length;n++){
  const before=s.cash
  for(let i=0;i<2;i++){beginPlan();decorating.styles[0].paper=n;finishPlan(true)}
  apt.refresh()
  if(before-s.cash!==papers[n][4]||s.flat.paper!==n)throw Error('Paper '+n)
 }
 Object.assign(s,{stage:0,atHome:false});s.learn31=lessonsStart31()
 for(const [stage,target,id] of [[1,'ads','lease'],[2,'world','yard'],[3,'store','tools'],[4,'world','wash'],[5,'store','salon'],[6,'store','nails'],[7,'store','lounge'],[8,'world','jump'],[8,'club','club'],[8,'world','home']]){
  s.stage=stage;club.open=id==='club';s.atHome=id==='home';s.pending=stage===4?{}:null;s.firstOffer=false
  if(topic31(target)!==id)throw Error('Tutorial trigger '+id)
  startLesson31(id,target)
  if(page!=='learn31'||!sheet.innerHTML.includes('learnArt'))throw Error('Lesson layout')
  finishLesson31()
  if(topic31(target))throw Error('Repeating tip '+id)
 }
 s.learn31.muted=true;s.learn31.done=[]
 if(topic31('world'))throw Error('Tutorial opt-out')
 startLesson31('wash','guide',true);finishLesson31()
 if(page!=='guide'||s.learn31.done.length||!s.learn31.muted)throw Error('Manual replay')
}`,home31);
console.log('Home lighting, rug and window layout, legacy parcels, HouseShop and stage tutorials passed.');

const duo32=vm.createContext({...one,location:{search:''}});
for(const f of scripts.slice(1))vm.runInContext(src(f),duo32,{filename:f});
vm.runInContext(`{
 Object.assign(s,{stage:8,atHome:false});closePage();
 const drift=drifts[1];
 drift.update(1,0);
 if(groundAt(1,4)!=='snow'||groundAt(1,6)!=='road')throw Error('Fresh snow');
 drift.update(1,.4);
 if(groundAt(.5,4)!=='paving'||groundAt(2,4)!=='snow')throw Error('Shovel path');
 drift.update(0,0);
 if(groundAt(1,4)!=='paving')throw Error('Cleared pavement');
 for(wide of [false,true]){
  const dock=home().split('class="bar32"')[1];
  if(!/Чаты.*Камера.*Настройки.*Музыка/s.test(dock))throw Error('Dock order')
 }
 startPhoto('selfie');
 for(let i=0;i<4;i++){if(pose32!==i)throw Error('Selfie pose');nextPose32()}
 switchLens32();if(photoMode!=='free'||pose32!==0)throw Error('Camera switch');
 endPhotoMode(true);if(page!=='camera'||photoMode)throw Error('Gallery')
}`,duo32);
console.log('Snow depth and shovel path, Duo dock, selfie poses and lens switch passed.');

vm.runInContext(`{
 Object.assign(s,{stage:8,cash:80000,x:24,z:13.12,atHome:false});
 closePage();goHome();onkeydown({code:'Space'});
 if(!s.atHome||sequence||!skip33.hidden||$('veil').inert)throw Error('Skip boarding');
 houseTab=4;openPage('house')
 fitSuite33('kitchen',2);fitSuite33('bath',3);fitSuite33('kitchen',0);fitSuite33('kitchen',2);
 if(s.cash!==61900||s.flat.finishes.kitchen!==2||s.flat.finishes.bath!==3)throw Error('Suite ownership');
 for(const id of ['round33','oak330','oak331'])houseBuy(houseBy[id])
 if(s.cash!==58250)throw Error('Dining purchase')
 if(layoutIssue({...s.flat.plan,round33:{x:-1.55,z:.5,r:0},oak330:{x:-1.55,z:-.28,r:0},oak331:{x:-1.55,z:1.28,r:2}}))throw Error('Dining layout')
 closePage();goToGarages();skip33.onclick()
 if(sequence||s.atHome||!skip33.hidden||s.x!==24||s.z!==13.12||!play())throw Error('Skip ride')
 if(new Set(piles.map(p=>p.name)).size!==12)throw Error('Repeated litter')
}`,duo32)
console.log('Route skip, kitchen and bathroom ownership, dining placement and unique salvage passed.')

const features34=vm.createContext({...one,location:{search:''}});
for(const f of scripts.slice(1))vm.runInContext(src(f),features34,{filename:f});
vm.runInContext(`{
 Object.assign(s,{stage:8,atHome:true,clock:1320,quiet:true,learn31:{muted:true,done:[]}});
 s.flat.x=-1;s.flat.z=-1.52;
 if(!bed34()||morning34()!==1860||!night34())throw Error('Bed at 22:00');
 s.clock=1441;if(morning34()!==1860)throw Error('Midnight rollover');
 s.clock=1860;if(night34())throw Error('Cannot sleep during daytime');
 sleeping34={full:0,paid:0};
 if(nightPay34(5)+nightPay34(5)!==5||sleeping34.paid!==5)throw Error('Half income');
 sleeping34=null;
 if(nightPay34(11)!==11)throw Error('Daytime pay');
 if(serviceFor(3)[1]!=='tint'||serviceFor(0)[1]!=='foam')throw Error('Service rotation');
 s.pending={index:3,model:0,phase:'tint',left:[1,.5,0]};
 restoreJob();
 if(phase!=='tint'||targets.length!==3||progress!==50)throw Error('Tint restore');
 s.pending={index:3,model:0,phase:'rinse',left:Array(20).fill(1)};
 restoreJob();
 if(phase!=='rinse'||queue[0]!=='lamps')throw Error('Legacy job restore');
 Object.assign(club,{open:true,pcs:2});
 const base=rigRate34(0);club.gear[0]=[2,1];
 if(rigRate34(0)!==base+1350||rigRate34(1)!==base||rigRate34(6)!==2100)throw Error('Independent rig upgrades');
 restart34(1);const old=arcade34.tiles.join('');
 flip34(arcade34.tiles,4);flip34(arcade34.tiles,4);
 if(old!==arcade34.tiles.join('')||!arcade34.tiles.some(Boolean))throw Error('Switch game');
 restart34(0);
 if(new Set(arcade34.tiles).size!==6)throw Error('Memory cards');
 if(!desktop30(false,4).includes('recordCover')||!desktop30(true).includes('houseshop.local'))throw Error('Desktop apps');
}`,features34);
console.log('Sleep, rounding, saved tint and legacy jobs, PC upgrades and desktop apps passed.')


vm.runInContext(`{
 s.pending={index:3,model:1,phase:'tint',left:[1,1,1]};
 restoreJob();workAt(0,.3,null,-1);workAt(0,.1,null,6);workAt(0,.1,null,6);
 storeJob();restoreJob();
 if(targets[0].left!==.7||targets[0].mesh.userData.cleared!==64)throw Error('Film surface restore');
 const n=s.jobs;
 for(let i=0;i<3;i++){
  workAt(i,.3,null,-1);
  for(let cell=0;cell<8;cell++)workAt(i,.1,null,cell)
 }
 if(s.jobs!==n+1||s.pending)throw Error('Film award');
 if(typeof photoBoard!=='undefined'||typeof pets34!=='undefined'||nozzle.geometry)throw Error('Removed meshes');
}`,features34);
console.log('Tint film, individual bubbles, reload and payout passed.')


vm.runInContext(`{
 const old=s.baskets;
 Object.assign(s,{x:-10,z:.86,yaw:.45,pitch:.2,atHome:false});
 closePage();shot.mode='held';chargeShot('key');courtTick(shot.duration);
 if(s.yaw!==.45||s.pitch!==.2)throw Error('Auto target still active');
 releaseShot('key');for(let i=0;i<148;i++)courtTick(.02);
 if(s.baskets!==old)throw Error('Bad aim scored');
 const rear=tintPrice36(regularCars[0],false);
 if(tintPrice36(regularCars[0],true)<=rear)throw Error('Tint price');
 s.pending={index:10,model:0,phase:'tint',full36:true,left:Array(6).fill(1)};
 restoreJob();if(targets.length!==6)throw Error('Full tint');
 const file=JSON.parse(JSON.stringify(snapshot36()));validate36(file);
 file.state.stage=55;let rejected=false;try{validate36(file)}catch{rejected=true}
 if(!rejected)throw Error('Save validation')
}`,features34)
console.log('Manual aim, two tint prices, six panes and save validation passed.')
vm.runInContext(`{
 Object.assign(s,{x:12,z:13,yaw:0,atHome:false});
 if(valid(12,15)||valid(-4,26)||valid(-14,22.5))throw Error('Closed arch / rail')
 if(!path36(7).endsWith('55 261')||places36.length!==8)throw Error('Rink navigation')
 for(let z=13;z<=21;z+=.1)if(!valid(-6,z))throw Error('Park gate '+z)
 for(let z=21;z<=27;z+=.1)if(!valid(-10,z))throw Error('Ice gate '+z)
 s.x=-10;s.z=26;skate36(-9.95,26,.016)
 if(skate36(-10,26,.016)[0]<=-10)throw Error('No glide')
 s.flat.plan.tv31={x:0,z:0,r:0};Object.assign(s.flat,{channel36:0,x:0,z:1.2})
 for(const ch of [1,2,3,0]){tvAction36()[2]();if(s.flat.channel36!==ch)throw Error('TV cycle')}
 if(!settings().includes('120 FPS'))throw Error('Missing frame rate')
}`,features34)
console.log('Arch, ice, navigation, TV and frame rate controls passed.')
vm.runInContext(`{
 Object.assign(s,{x:-10,z:25,atHome:false});
 closePage();parkFrame37(.3,0);
 if(!player37.hero.visible||!player37.blades.every(b=>b.visible))throw Error('Missing skates');
 if(!inPark37(-6,15.6)||inPark37(-6,15.4)||inPark37(0,17)||!inPark37(-10,26))throw Error('Park audio boundary')
 const seen=parkPeople37.map(()=>new Set())
 for(let n=0;n<2400;n++){
  parkLife37(.05,n*50)
  parkPeople37.forEach((g,i)=>{
   seen[i].add(g.mode)
   const {x,z}=g.hero.position
   if(!g.hero.visible&&g.door&&(z<35||x!==g.door.x))throw Error('Visible endpoint')
   if(g.hero.visible&&z>33&&g.door.owner!==g)throw Error('Shared doorway')
   if(g.hero.visible&&Math.abs(z-34.59)<.24&&g.door.open<.99)throw Error('Crossing a closed door')
   if(g.mode==='skate'&&!ice36(x,z))throw Error('Skater crossed boards')
   if(g.hero.visible&&x> -19&&z<32&&x< -2&&x> -17.9&&g.mode!=='skate'&&!courtyard36(x,z))throw Error('Obstructed park walk '+i+' '+x+','+z)
  })
 }
 if(!seen.every((m,i)=>m.has('away')&&m.has('opening')&&m.has('closing')&&m.has('enter')&&m.has('exit')&&m.has(i<2?'sit':i===4?'walk':'skate')))throw Error('Incomplete park route')
 s.yaw=Math.PI;s.pitch=.57;s.z=22.78;
 const frame=dt=>{camera.position.set(s.x,1.62,s.z);camera.rotation.set(s.pitch,s.yaw,0);parkFrame37(dt,120000)}
 for(let i=0;i<80;i++)frame(1/60)
 if(spin37.blend!==1||camera.position.z<20.12)throw Error('Camera hits cocoa stand')
 s.z=22.65;frame(1/60)
 if(!player37.hero.visible||spin37.blend<.95||spin37.blend>=1)throw Error('Instant exit')
 if(player37.blades.some(b=>b.visible))throw Error('Walking in skates')
 for(let i=0;i<10;i++)frame(1/60)
 const paused=spin37.blend
 s.z=22.74;frame(1/60)
 if(Math.abs(spin37.blend-paused)>.07)throw Error('Camera snap on reversal')
 s.z=21
 for(let i=0;i<80;i++)frame(1/60)
 if(player37.hero.visible||spin37.blend||camera.position.z!==s.z||camera.rotation.x!==s.pitch)throw Error('Stale camera')
 for(const rate of [30,60,120]){
  s.z=23;frame(1/rate)
  if(spin37.blend>.03||Math.abs(camera.rotation.x-s.pitch)>.025)throw Error('Abrupt entry')
  for(let i=1;i<rate/2;i++)frame(1/rate)
  if(Math.abs(spin37.blend-.8743)>.001)throw Error('Frame dependent transition')
  photoMode='selfie';frame(1/rate)
  if(player37.hero.visible||spin37.blend)throw Error('Skater in selfie mode')
  photoMode=''
 }
 s.x=-5.24;s.z=22.94;s.yaw=Math.PI
 for(let i=0;i<80;i++)frame(1/60)
 if(spin37.range<3||!rinkPosts384.some(p=>!p.post.visible))throw Error('Floodlight blocks the player')
 const path=[];parkPath37(path,false)
 if(path[1][0]!==-10||path[1][1]!==20.78)throw Error('Route goes through the boards')
 if(groundAt(-17.36,26)!=='paving'||groundAt(-12,31.43)!=='snow')throw Error('Park footsteps')
 s.x=-11.63;s.z=20.72;s.yaw=0
 for(let i=0;i<80;i++)frame(1/60)
 if(rinkPosts384.some(p=>!p.post.visible))throw Error('Floodlight did not reappear')
 if(valid(-11.63,19.86)||!valid(-13,21.98)||!valid(s.x,s.z))throw Error('Rink path or stall collision')
 const tea=context()
 if(!tea[2]||!tea[1].includes('какао'))throw Error('Cocoa interaction missing')
 tea[2]();frame(.04)
 if(!tea384.stream.visible)throw Error('No cocoa stream')
 for(let n=0;n<30;n++)frame(.05)
 if(tea384.stream.visible||!context()[0].includes('кружке'))throw Error('Mug caption missing')
 s.yaw=Math.PI
 if(cocoa384(s.x,s.z))throw Error('Interaction behind player')
 for(let n=0;n<90;n++)frame(.05)
 if(tea384.remaining)throw Error('Cocoa timer stuck')
}`,features34)
console.log('Park paths, skating, benches, third-person camera and hidden exits passed.')
vm.runInContext(`{
 s.stage=8;club.open=true;s.blizzard=false;s.atHome=false
 for(const room of [0,1,2,3]){
  const left=room*2,right=left+1,L=drifts[left],R=drifts[right]
  for(const first of [left,right]){
   s.drifts=[left,right];L.update(1,0);R.update(1,0)
   s.x=fronts[room]+(first===left?-.03:.03);s.z=4
   yardWorkAction(s.x,s.z)[2]()
   if(dig.i!==first)throw Error('Incorrect side at seam')
   for(let j=0;j<24;j++){
    shovelTick(.09)
    for(const v of [-1.12,-.33,0,.68,1.14]){
     if(Math.abs(L.snowHeight(L.width/2,v)-R.snowHeight(-R.width/2,v))>.00001)throw Error('Snow seam')
    }
   }
   if(dig||s.drifts.length!==1||flow(room)!==.78||spade.visible)throw Error('Shovel completion')
   const other=drifts[first^1]
   if(groundAt(other.position.x,4)!=='snow'||groundAt(drifts[first].position.x,4)!=='paving')throw Error('Snow step mismatch')
   s.x=other.position.x;yardWorkAction(s.x,4)[2]();shovelTick(.7);s.z=5.8;shovelTick(.1)
   if(dig||spade.visible||other.cut!==0)throw Error('Shovel cancellation')
   other.update(0,0)
  }
 }
 s.drifts=[];s.z=25;s.x=-10;heldKey.visible=sack.visible=true;parkFrame37(.3,0)
 if(sack.visible||heldKey.visible)throw Error('First person objects on ice')
 glide36.x=4;s.z=21;parkFrame37(.02,25)
 if(glide36.x||glide36.z||!spin37.blend)throw Error('Momentum carried onto the pavement or camera snapped back')
}`,features34)
console.log('Snow boundaries, both shovel orders, snow footsteps, cancellation and skating reset passed.')
vm.runInContext(`{
 const models=['dune38','nest38','slat38','orb38','shelf38','pouf38']
 const home=buildApartment()
 for(const id of models){
  if(!home.pieces[id]?.children.length||houseBy[id].price<=0)throw Error('Missing furnishing '+id)
 }
 if(papers.length<18)throw Error('Missing swatches')
 if(finches38.length!==2)throw Error('Missing feeder birds')
 for(const [x,z] of [[-17.36,24.51],[-17.36,27.71],[-12.98,30.23],[-7.41,30.23],[-10,31.9]]){
  if(!courtyard36(x,z))throw Error('Blocked path '+x+' '+z)
 }
 if(dialogStyles().length!==3)throw Error('Dialog previews')
}`,features34)
console.log('Winter scenery, HouseShop and dialogue styles passed.')
vm.runInContext(`{
 Object.assign(s,{stage:4,lockedUnit:0,sweep:null,atHome:false,x:4,z:4,emptyGym:false,extras:{},coach381:false})
 club.open=false;nav36=3;updateMap()
 if(nav36!==-1||!mapped381(0)||mapped381(1)||mapped381(2)||mapped381(3)||orderMap().includes('ПК-клуб'))throw Error('Closed garage on map')
 if(!rentals().includes('closed3.jpg'))throw Error('Missing shutter photo')
 apartmentAds381=true;if(!appBody('ads').includes('homes/4-0.jpg'))throw Error('Apartment tab');apartmentAds381=false
 s.stage=8;s.coach381=true;lesson.mode='idle';tickClass(.05);if(lesson.mode!=='joining')throw Error('Coach idle')
 for(const g of dancers){g.outPath=[[16,8]];g.started=g.arrived=g.hero.visible=true}
 const count=s.stats.count[3],recordBefore=district.bestDance
 for(let n=0;n<560;n++)tickClass(.05)
 if(s.stats.count[3]!==count+1||district.bestDance!==recordBefore||!coach381.hero.visible)throw Error('Coach session')
}`,features34)
console.log('Garage visibility, classifieds and coached session passed.')
vm.runInContext(`{
 s.training382={nail:1,bar:2,pc:1,coach:2}
 if(staffPay382('nail',2400)!==2760||staffPay382('bar',3250)!==4225||staffPay382('pc',1000)!==1150||staffPay382('coach',4000)!==5200)throw Error('Training bonus')
 lesson.mode='break';s.furn[2]=true
 for(let n=0;n<65;n++)instructor381(.05)
 if(!coach381.seat||!mobile382.visible)throw Error('Coach rest')
 s.furn[2]=false;instructor381(.05)
 if(coach381.seat)throw Error('Missing bench')
 if(!mapBase().includes('x="387"')||!valid(36,4)||valid(36,1))throw Error('Fifth unit')
 if(papers.length<22||suites33.kitchen.length!==5||samples33('sink').split('<article>').length!==5)throw Error('HouseShop')
}`,features34)
vm.runInContext(`{
 Object.assign(s,{stage:8,atHome:false,cash:650000,failed:false,sweep:null,lockedUnit:null,won:true,coals:2,barStaff:false,lang:'ru'})
 s.learn31={done:[],muted:true}
 closePage()
 // Pre-38.3 keys already paid out 25,000. Re-opening the box cannot pay twice.
 secret.state='key';delete secret.boxCash;safe.visible=true
 openSafe();openSafe()
 if(s.cash!==655000||!lootPanel().includes('+5 000'))throw Error('Legacy reward')
 endTalk()
 const limits={oak330:4,sage330:4,bar382:4,orb38:4,round33:2,flatLight:4,sand382:4}
 for(const [model,limit] of Object.entries(limits)){
  const set=sets383.get(model)
  if(set.length!==limit||new Set(set.map(v=>v.id)).size!==limit)throw Error('Instance ids '+model)
  for(const a of set)delete s.extras[a.id]
  const before=s.cash
  for(const a of set){houseBuy(a);houseBuy(a)}
  if(s.cash!==before-set[0].price*limit||!set.every(hasPiece))throw Error('Instance payment '+model)
 }
 Object.assign(club,{open:true,pcs:2,admin:false,snacks:false})
 club.gear[0]=[0,0];club.gear[1]=[0,0];club.faults.fill(null)
 openPage('club');openRig383(0)
 const click=label=>handlers.find((h,i)=>sheet.innerHTML.includes('data-n="'+i+'">'+label))
 const before=s.cash
 click('Улучшить')()
 const accept=click('Установить на PC 01')
 accept();accept()
 if(club.gear[0][0]!==1||rigRate34(1)!==1400||s.cash!==before-10500)throw Error('GPU purchase')
 closePage()
 s.extras.loungePad=true;syncScreens()
 const g=guests[2]
 g.state='seated';gamer=null;updateEntertainment(10)
 if(gameTV.surface.visible||pad.visible)throw Error('Console running without a player')
 gamer=g;updateEntertainment(200)
 if(!gameTV.surface.visible||!pad.visible)throw Error('No game')
 g.state='ready';gamer=null;updateEntertainment(210)
 if(gameTV.surface.visible||pad.visible||gameTV.bar.visible)throw Error('Standby')
s.extras.loungePad=false;nextLoungeGuest(g);g.tipAge=2;startService(2)
 handlers[service.want]()
 for(const n of [1,1,0,2])place383(service,n)
 if(service.coals!==3||s.coals!==2||!sheet.innerHTML.includes('gauge383'))throw Error('Mix stages')
 service.ready=true;openPage('mix')
 const serve=click('Подать заказ'),tips=s.stats.tips383||0
 serve();serve()
 if(s.coals!==1||s.stats.tips383!==tips+650||g.state!=='toSofa')throw Error('Manual tip')
 g.tipAge=30;g.state='ready';startService(2);finish(2,6500,'Test',true)
 if(s.stats.tips383!==tips+650)throw Error('Late tip')
}`,features34)
console.log('Legacy lockbox, furniture quantities, GPU confirmation, console power, lounge and tip rules passed.')

for(let i=1;i<=4;i++)for(let n=0;n<(i===4?6:4);n++){
 const photo=fs.readFileSync(path.join(root,'homes',i+'-'+n+'.jpg'))
 assert.equal(photo.readUInt16BE(),0xffd8)
 assert.ok(photo.length>8000)
}
const address39=vm.createContext({...one,location:{search:''}})
for(const f of scripts.slice(1))vm.runInContext(src(f),address39,{filename:f})
vm.runInContext(`{
 const ok=(v,why)=>{if(!v)throw Error(why)}
 Object.assign(s,{stage:8,atHome:true,name:'Тест',cash:2800000})
 closePage()
 ok(!buyHome39(1)&&s.cash===2800000,'Home overdraft')
 s.cash=30000000
 for(let id=1;id<=4;id++){
  const before=s.cash
  ok(buyHome39(id)&&!buyHome39(id)&&before-s.cash===homes39[id].price,'Price or duplicate '+id)
  changeHome39(id)
  ok(!layoutIssue(s.flat.plan),'Invalid layout '+id)
  if(id>1)ok(!Object.keys(s.flat.plan).length&&!houseCatalog.some(hasPiece),'New builds should be empty')
  for(const [index,r] of home39().rooms.entries()){
   if(!index)continue
   if(r.closet){
    for(let x=-1.42;x<.66;x+=.04)ok(roomClear(x,4.25),'Blocked closet from foyer')
    ok(!roomClear(-1.42,3.07)&&!roomClear(-.31,5.08),'Old study door or closet side wall')
    Object.assign(s.flat,{x:-1.43,z:4.25})
    beginPlan()
    ok(decorating.room===3&&decorating.styles[3].rail&&!decorating.issue,'Closet selection')
    decorating.styles[3].rail=false;finishPlan(true)
    ok(roomClear(-1.89,6.83),'Fixture cannot be removed')
    beginPlan();decorating.styles[3].rail=true;finishPlan(true)
    ok(!roomClear(-1.89,6.83),'Fixture collision')
    continue
   }
   for(let z=-.49;z<.79;z+=.04)ok(roomClear(r.door,r.threshold+z*r.side),'Blocked door '+id+' '+index)
   ok(!roomClear(r.door+.8,r.threshold),'Walked through a wall')
   Object.assign(s.flat,{x:r.door,z:r.threshold+r.side*.73})
   beginPlan()
   ok(decorating.room===index,'Wrong room')
   finishPlan(false)
  }
 }
 changeHome39(0);openPage('house')
 ok(!houseShop().includes('Обои'),'Wallpaper still in shop')
 houseBuy(houseBy.flatPC);houseBuy(houseBy.studio39);houseBuy(houseBy.jet39)
 beginPlan('flatPC');adjustPlan('store');finishPlan(true)
 beginPlan('flatCouch');adjustPlan('store');finishPlan(true)
 changeHome39(1)
 ok(s.extras.flatPC&&!placed('flatPC')&&placed('wornflatPC'),'Old desk should remain')
 changeHome39(2)
 ok(!placed('flatPC')&&s.extras.flatPC&&s.extras.jet39&&!hasPiece(houseBy.flatCouch),'Transfer')
 const cost=s.cash
 beginPlan('studio39')
 decorating.plan.studio39={x:-.83,z:-3.56,r:0}
 ok(layoutIssue(decorating.plan),'Furniture blocks door')
 finishPlan(false)
 beginPlan('studio39')
 decorating.styles[1]={paper:3,floor:2,door:1}
 decorating.styles[0].paper=3
 const bill=bill39(decorating)
 ok(bill===papers[3][4]+5200+3200,'Double charge')
 finishPlan(false);ok(cost===s.cash&&s.flat.styles[1].paper===-1,'Cancel')
 beginPlan();refreshPlan39(decorating,1,'floor')
 decorating.styles[1]={paper:3,floor:2,door:1}
 decorating.plan.studio39={x:1.55,z:-6.6,r:0}
 finishPlan(true)
 ok(s.cash===cost-bill&&placed('studio39')&&s.flat.paper===-1,'Room commit')
 Object.assign(s.flat,{x:1.55,z:-5.34})
 ok(flatAction()[1]==='Включить ПК','Computer desk interaction')
 changeHome39(4)
 ok(!s.extras.studio39&&s.extras.flatPC&&!placed('flatPC'),'Installed PC moved')
 changeHome39(0)
 ok(!placed('flatCouch')&&hasPiece(houseBy.flatCouch),'Stored worn sofa lost')
 changeHome39(2)
 ok(placed('studio39')&&s.flat.styles[1].floor===2&&s.extras.studio39,'Return home')
 const snap=JSON.parse(JSON.stringify(snapshot36()))
 validate36(snap)
 snap.state.properties[4].styles[1].door=77
 let rejected=false;try{validate36(snap)}catch{rejected=true}
 ok(rejected,'Invalid finish imported')
 s.atHome=false;homeTrip39()
 ok(page==='trip39'&&sheet.innerHTML.split('dest39').length===6,'Bus options')
}`,address39)
console.log('Four listings, empty units, passages, room styles, moving furniture, PC desk, bus and save validation passed.')
vm.runInContext(`{
 const ok=(v,why)=>{if(!v)throw Error(why)}
 closePage();s.atHome=true;changeHome39(4)
 const legacy={home:4,x:-1.6,z:-5,plan:{bed30:{x:-1.5,z:-6,r:2},ink391:{x:1.55,z:0,r:3}}}
 upgrade391(legacy);upgrade391(legacy)
 ok(legacy.z===-6.72&&legacy.plan.bed30.z===-7.72&&legacy.plan.ink391.z===0,'Move old plan just once')
 const previous=newFlat39(4)
 delete previous.closet392
 previous.plan={linen39:{x:-.81,z:4.25,r:1},flatPC:{x:-1.88,z:6.11,r:2}}
 upgrade392(previous)
 ok(!previous.plan.linen39&&previous.plan.flatPC&&!previous.styles[3].rail,'Preserve furniture at former window')
 ok(!planSVG39(home39()).includes('M-319 724')&&planSVG39(home39()).includes('Гардеробная'),'Window on floor plan')
 ok(flatDoor()&&flatAction()[1]==='Поехать к гаражам','Exit at entrance hall')
 for(let j=0;j<93;j++)moveFlat(0,-.05)
 ok(Math.abs(s.flat.z)<.06&&!flatDoor(),'Exit through vestibule')
 for(let j=0;j<47;j++)moveFlat(-.05,0)
 for(let j=0;j<79;j++)moveFlat(0,-.05)
 for(let j=0;j<80;j++)moveFlat(-.05,0)
 for(let j=0;j<46;j++)moveFlat(0,.05)
 ok(Math.abs(s.flat.x+5.7)<.05&&Math.abs(s.flat.z+1.69)<.06,'Cannot walk to new bathroom')
 ok(!roomClear(-3.4,-1.31)&&roomClear(-6.07,-1.44)&&!roomClear(-6.92,-1.44),'Bathroom wall or tub collision')
 ok(!roomClear(1.74,-3.05)&&roomClear(-1.68,-3.05),'Hall entrance')
 Object.assign(s.flat,entry39())
 s.clock=1441
 for(const k of ['mori391','noir391','sand391']){
  s.extras[k]=true
  const p={x:-2.2,z:-7.38,r:3}
  s.flat.plan={[k]:p};solid30=houseBounds(s.flat.plan)
  Object.assign(s.flat,{x:-.66,z:p.z})
  ok(!layoutIssue(s.flat.plan)&&bed34()?.id===k,'Sleep next to '+k)
 }
 const stand=houseBy.ink391,p={x:-1.65,z:-9.85,r:0}
 mount391(stand,p,1)
 ok(p.r!==0&&inside39({...p,w:stand.d,d:stand.w}),'Suspended cabinet on glass')
 ok(sets383.get('ink391').length===2,'Bedside pair')
 for(const n of [5,6])floorPaint39(document.createElement('canvas').getContext('2d'),n)
 for(const i of [4,2,3]){
  changeHome39(i);interior=buildApartment();interior.lighting()
  ok(interior.suite.doors.length===home39().rooms.length-1,'New-build door count')
 }
}`,address39)
console.log('Horizon upgrade, walk to bath, sleep, wall mounts, parquet and three district models passed.')
