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
  tagName:tag.toUpperCase(), style:{setProperty(k,v){props[k]=v},removeProperty(k){delete props[k]},getPropertyValue:k=>props[k]},
  classList:{add(...xs){xs.forEach(x=>cs.add(x))},remove(...xs){xs.forEach(x=>cs.delete(x))},contains:x=>cs.has(x),toggle(x,v){if(v??!cs.has(x))cs.add(x);else cs.delete(x)}},
  dataset:{}, innerHTML:'',textContent:'',hidden:false, children:[], append(...ch){this.children.push(...ch)},appendChild(e){this.children.push(e);return e},
  remove(){}, focus(){}, blur(){}, scrollTo(){}, setAttribute(){},removeAttribute(){},querySelector(){return null},getAttribute(){}, setPointerCapture(){},releasePointerCapture(){},hasPointerCapture(){return false},
  prepend(){},animate(){return {onfinish:null,cancel(){}}},getContext(){return new Proxy({}, {get:()=>()=>{}})},
  querySelector(sel){return sel==='form'?el('form'):null}, querySelectorAll(){return []},
  getBoundingClientRect(){return {left:0,top:0,right:100,bottom:100,width:100,height:100}}
 });
}
const nodes=new Map();
const get=id=>nodes.get(id)||nodes.set(id,el(id==='name'?'input':'div')).get(id);
document=Object.assign(eventTarget(),{getElementById:get,createElement:el,body:el('body'),documentElement:el('html'),exitPointerLock(){document.pointerLockElement=null},hidden:false});
class Vector {constructor(x=0,y=0,z=0){this.set(x,y,z)}set(x=0,y=0,z=0){Object.assign(this,{x,y,z});return this}setScalar(v){return this.set(v,v,v)}copy(v){return this.set(v.x,v.y,v.z)} lerp(){return this} clone(){return new Vector(this.x,this.y,this.z)} }
class Object3 {constructor(g,m){this.geometry=g;this.material=m;this.children=[];this.position=new Vector;this.rotation=new Vector;this.scale=new Vector;this.color=new Vector;this.emissive={setHex(){}};this.userData={};this.shadow={camera:{},mapSize:new Vector};this.target={position:new Vector};this.shadowMap={};this.domElement=el('canvas');this.visible=true;}add(...a){this.children.push(...a);return this} clear(){this.children=[]}remove(){} traverse(f){f(this);this.children.forEach(c=>c.traverse?.(f))} clone(){return new Object3}setPixelRatio(){}setSize(){}render(){}setAttribute(){}setIndex(){}computeVertexNormals(){}lookAt(){}updateProjectionMatrix(){}setFromCamera(){}intersectObjects(){return []}intersectObject(){return []}copy(){return this}lerp(){return this}set(){return this}}
const THREE=new Proxy({Vector2:Vector,Vector3:Vector,MathUtils:{clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),lerp:(x,y,t)=>x+(y-x)*t}}, {get:(t,p)=>t[p]??Object3});
const keys=['onresize','onkeydown','onkeyup','onblur','onpagehide'];
const one={document,THREE,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},devicePixelRatio:2,innerWidth:1000,innerHeight:760, performance:{now:()=>0},requestAnimationFrame:()=>1,setTimeout:()=>1,clearTimeout(){},confirm:()=>false,location:{reload(){}},console,matchMedia:q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){}}),navigator:{maxTouchPoints:0}};
Object.assign(one,eventTarget(),Object.fromEntries(keys.map(k=>[k,null])));one.window=one;one.globalThis=one;
const sandbox=vm.createContext(one);
const run=(code)=>vm.runInContext(code,sandbox);
const scripts=[...src('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
assert.deepEqual(scripts,['three.min.js','game.js','street.js','detail.js','class.js','motion.js','phone.js','mobile.js']);
for(const f of scripts.slice(1))vm.runInContext(src(f),sandbox,{filename:f});
assert.match(get('sheet').innerHTML,/Начать поиск/);
run("s.name='Тест';s.stage=1;openPage('ads')");
assert.match(get('sheet').innerHTML,/Артур Геннадьевич/);

assert.equal(run('s.chats.length'),0);
run("openPage(3); handlers[handlers.length-1]()");
assert.match(get('sheet').innerHTML,/Снять за 15 000/);
run("rent()");assert.equal(run('s.stage'),2);assert.equal(run('s.cash'),35000);
for(const id of ['stats','home','beta','store','hh','maps','shop','tax','ads']){
 run("s.stage=7;openPage("+JSON.stringify(id)+")");assert(get('sheet').innerHTML.length>100,id);
 assert.match(get('sheet').innerHTML,/Wi-Fi|Wi‑Fi|5G/);
}
run("s.stage=7;openPage('tax'); foldPhone()");
assert.match(get('sheet').className,/wide/);
assert.match(get('sheet').innerHTML,/Налог/);
run("foldPhone();closePage();s.x=0;s.z=6;s.yaw=0;onkeydown({target:{tagName:'BODY'},code:'KeyW'});frame(16)");
assert(run('s.z')<6,'desktop W moves player');run("onkeyup({code:'KeyW'});onkeydown({target:{tagName:'BODY'},code:'KeyT'})");
assert.equal(get('veil').hidden,false);assert.match(get('sheet').innerHTML,/Мой гараж/);
console.log('Integrated smoke tests passed: intro, ads/rent, 9 phone screens, fold, desktop movement/phone.');
const touch=(pointerId,clientX,clientY)=>({pointerType:'touch',pointerId,clientX,clientY,preventDefault(){},stopImmediatePropagation(){}});
run("closePage();s.x=0;s.z=6;s.yaw=0");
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
assert.match(get('sheet').innerHTML,/Мой гараж/);
console.log('Integrated touch simulation passed: two fingers, joystick, look, tool hold/cancel, phone button.');
run("s.stage=4;openPage('store')");assert.doesNotMatch(get('sheet').innerHTML,/19.000/);
run("openPage('ads')");assert.match(get('sheet').innerHTML,/Снять бокс №2/);
run("s.stage=7;openPage('ads')");assert.match(get('sheet').innerHTML,/Снять бокс №3/);
run("s.stage=8;closePage();s.x=16;s.z=.61;let moneyBefore=s.cash;recruit();function advance(n){for(let i=0;i<n;i++){streetTick(.05);tickGuests(.05,50*i)}};advance(850)");
assert(run("lesson.mode==='ready'"));
run("startDance();advance(40);if(!dancers.every(d=>d.hero.visible))throw Error('Missing dance group');for(let n=0;n<12;n++){launch();advance(20)};advance(2)");
assert(run("s.cash-moneyBefore>=3200 && bounce.y===0 && lesson.hits>=10"));
run("advance(420)");assert(run("lesson.mode==='break'&&dancers.every(g=>!g.hero.visible)"));
run("arrive(0);advance(2)");assert(run("!guests[0].hero.visible && auto.position.x<0"));
run("advance(200)");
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
run("closePage();s.workers=0;s.orders=0;s.foam=10;arrive(0);advance(200);let prevJobs=s.jobs;targets.forEach((v,i)=>workAt(i,1))");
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
