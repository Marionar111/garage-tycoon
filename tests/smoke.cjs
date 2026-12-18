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
class Object3 {constructor(g,m){this.geometry=g;this.material=m;this.children=[];this.position=new Vector;this.rotation=new Vector;this.scale=new Vector;this.color=new Vector;this.emissive={setHex(){}};this.userData={};this.shadow={camera:{},mapSize:new Vector};this.target={position:new Vector};this.shadowMap={};this.domElement=el('canvas');this.visible=true;}add(...a){this.children.push(...a);return this} clear(){this.children=[]}remove(){} traverse(f){f(this);this.children.forEach(c=>c.traverse?.(f))} clone(){return new Object3}setPixelRatio(){}setSize(){}render(){}setAttribute(){}setIndex(){}computeVertexNormals(){}updateProjectionMatrix(){}setFromCamera(){}intersectObjects(){return []}intersectObject(){return []}copy(){return this}lerp(){return this}set(){}}
const THREE=new Proxy({Vector2:Vector,Vector3:Vector,MathUtils:{clamp:(v,a,b)=>Math.max(a,Math.min(v,b)),lerp:(x,y,t)=>x+(y-x)*t}}, {get:(t,p)=>t[p]??Object3});
const keys=['onresize','onkeydown','onkeyup','onblur','onpagehide'];
const one={document,THREE,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},devicePixelRatio:2,innerWidth:1000,innerHeight:760, performance:{now:()=>0},requestAnimationFrame:()=>1,setTimeout:()=>1,clearTimeout(){},confirm:()=>false,location:{reload(){}},console,matchMedia:q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){}}),navigator:{maxTouchPoints:0}};
Object.assign(one,eventTarget(),Object.fromEntries(keys.map(k=>[k,null])));one.window=one;one.globalThis=one;
const sandbox=vm.createContext(one);
const run=(code)=>vm.runInContext(code,sandbox);
const scripts=[...src('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
assert.deepEqual(scripts,['three.min.js','game.js','street.js','detail.js','phone.js','mobile.js']);
for(const f of scripts.slice(1))vm.runInContext(src(f),sandbox,{filename:f});
assert.match(get('sheet').innerHTML,/Начать поиск/);
run("s.name='Тест';s.stage=1;openPage('ads')");
assert.match(get('sheet').innerHTML,/Артур Геннадьевич/);
for (let i=0;i<3;i++){run('openPage('+i+'); handlers[handlers.length-1]()');}
assert.equal(run('s.chats.length'),3);
run("openPage(3); handlers[handlers.length-1]()");
assert.match(get('sheet').innerHTML,/Снять за 15 000/);
run("rent()");assert.equal(run('s.stage'),2);assert.equal(run('s.cash'),35000);
for(const id of ['home','beta','store','hh','maps','shop','tax','ads']){
 run("s.stage=7;openPage("+JSON.stringify(id)+")");assert(get('sheet').innerHTML.length>100,id);
 assert.match(get('sheet').innerHTML,/Wi-Fi|Wi‑Fi|5G/);
}
run("s.stage=7;openPage('tax'); foldPhone()");
assert.match(get('sheet').className,/wide/);
assert.match(get('sheet').innerHTML,/Налог/);
run("foldPhone();closePage();s.x=0;s.z=6;s.yaw=0;onkeydown({target:{tagName:'BODY'},code:'KeyW'});frame(16)");
assert(run('s.z')<6,'desktop W moves player');run("onkeyup({code:'KeyW'});onkeydown({target:{tagName:'BODY'},code:'KeyT'})");
assert.equal(get('veil').hidden,false);assert.match(get('sheet').innerHTML,/Мой гараж/);
console.log('Integrated smoke tests passed: intro, ads/rent, 8 phone screens, fold, desktop movement/phone.');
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
run("s.stage=8;closePage();s.x=17.7;s.z=-2;let moneyBefore=s.cash;for(let n=0;n<5;n++){launch();for(let j=0;j<21;j++)streetTick(.05)}");
assert(run("s.cash-moneyBefore>=3200 && bounce.y===0 && !bounce.count"));
run("arrive(0);tickGuests(.1,0)");assert(run("!guests[0].hero.visible && auto.position.z>0"));
run("for(let i=0;i<60;i++)tickGuests(.1,i*100)");
assert(run("guests[0].state==='ready'&&guests[0].hero.visible&&auto.position.z===-1.5"));
run("depart(0);arrive(2);for(let i=0;i<30;i++)tickGuests(.1,i*100);depart(2);while(guests[2].state==='toSofa')tickGuests(.1,0)");
assert(run("guests[2].rest===20&&guests[2].state==='seated'"));
run("for(let i=0;i<199;i++)tickGuests(.1,i*100)");
assert(run("guests[2].state==='seated'&&!ticket"));
run("tickGuests(.15,0)");assert(run("guests[2].state==='fromSofa'"));
console.log('Street tests passed: rentals, trampoline, driver and 20-second lounge visit.');
