'use strict';
// Only new rentals lock the doors. Older saves keep their current progress.
nearWalk27.material=paving27(6)||nearWalk27.material;
farWalk27.material=paving27(3.54)||farWalk27.material;
streetDetails27();oppositeGarages();buildRink36();
s.dialogStyle=testBank?(s.adminStyle??0):0;
let sequence=null;
const fade26=$('fade26'),skip33=$('skip33');
function skipTrip33(){
 if(!sequence||!['ride','board'].includes(sequence.kind))return
 sequence.t=sequence.duration;sequenceFrame(0)
}
skip33.onclick=skipTrip33;
const ease26=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
const workRoom=()=>s.stage===2?0:s.sweep?.room;
const fullBag=()=>s.stage===2?s.clean.length===5:!painting33()&&s.sweep?.left.length===0;
const gates=fronts.map((x,i)=>{
 const shell=group(scene,x,0,2.32),width=i===3?2.19:3.17;
 const tint=[0x576567,0x76504a,0x4a5b64,0x59645b][i];
 for(const j of [-1,1]){
  const trim=i===3?3.88:.84;
  obj(shell,0x695b50,j*(width+trim/2),2.16,0,trim,4.32,.11);
  for(let n=0;n<12;n++)obj(shell,n%3?0x8e7260:0x735a51,j*(width+trim/2),.18+.36*n,.07,trim-.03,.33,.06)
 }
 obj(shell,0x443d39,0,4.37,.02,i===3?12.14:8,.77,.24);
 sign(shell,'ГСК   /   0'+(i+1),0,4.4,.155,2.26,.51,'#343c42','#e2cfad');
 const doors=[-1,1].map(side=>{
  const wing=group(shell,side*width,0,0);
  const mid=-side*width/2;
  obj(wing,tint,mid,2,0,width-.02,4,.13);
  for(const y of [.13,1.98,3.86])obj(wing,0x393834,mid,y,.084,width,.085,.044);
  for(let n=0;n<9;n++){
   const u=(n+.5)/9,h=.13+.63*Math.sin((i+1)*n+side)**2;
   obj(wing,0x433e38,2*mid*u,2,.073,.028,3.96,.02);
   obj(wing,n%2?0x814c32:0x694337,2*mid*u,3.82-h/2,.095,.073,h,.012);
   obj(wing,0x704638,2*mid*u,h*.19,.095,.24,h*.38,.015)
  }
  for(const y of [.68,3.33])cyl(wing,0x373432,0,y,.09,.071,.32);
  obj(wing,0x191f24,mid*1.88,1.65,.145,.065,.37,.11);
  obj(wing,0x967353,mid,1.03,.13,width*.93,.19,.065).rotation.z=side*.19;
  mergeFixed(wing,[],true);
  return wing
 });
 const ad=sign(doors[0],'СДАЁТСЯ',width*.54,2.62,.118,1.52,.47,'#d7cdb5','#793427');ad.rotation.z=.08;
 mergeFixed(shell,doors,true);
 return {shell,doors,ad}
});
function syncGates(){
 gates.forEach(({shell,ad},i)=>{
  shell.visible=!ownsFront(i*2)||s.lockedUnit===i+1;ad.visible=!ownsFront(i*2);
  if(i<3){
   rooms[i].door.visible=false;
   rooms[i].nameplate.visible=!shell.visible&&(!faces27[i].plane.visible);
   if(s.sweep?.room===i)rooms[i].inside.visible=false
  }else clubGate.visible=false
 })
}
function route26(){
 const room=workRoom(),bin=fullBag(),path=$('route26');
 if(room==null){if(path.active){path.setAttribute('d','');path.active=false}return ''}
 const pts=[[s.x,s.z]];
 if(s.z>21.6){if(Math.abs(s.x-12)>6)pts.push([s.x<12?5:19,22.3]);else pts.push([12,24.3]);pts.push([12,22.3])}
 if(Math.abs(s.x)<2.57&&s.z>14.45&&s.z<19)pts.push([0,13]);
 if(s.z>5.65){if(s.z>=12)pts.push([12,12.85]);pts.push([12,4])}
 if(bin){
  if(s.x> -4.5||s.z>2.42){
   if(s.z<2.43&&s.x> -4.5)pts.push([fronts.reduce((a,b)=>Math.abs(a-s.x)<Math.abs(b-s.x)?a:b),3.7]);
   pts.push([-6.45,3.7])
  }
  pts.push([-5.6,-3.15])
 }else{
  if(s.z<2.43&&s.x< -4.5)pts.push([-6.45,3.7]);
  const next=nextWall33()||nearestJunk();
  if(s.z>4||Math.abs(s.x-fronts[room])>3)pts.push([fronts[room],3.8]);
  pts.push(s.lockedUnit||!next?[fronts[room],2.65]:[next.x,next.z])
 }
 const points=pts.map(([x,z])=>[Math.round((x+17)*7.9),Math.max(17,Math.round(57+z*8))]);
 const d='M'+points.join('L');
 if(path.active!==d){path.setAttribute('d',d);path.active=d}
 return 'translate('+points.at(-1).join(' ')+')'
}
function nearestJunk(){
 let best,range=Infinity;
 for(const p of s.stage===2?trash:piles){
  if(!p.a.visible)continue;
  const r=Math.hypot(s.x-p.x,s.z-p.z);
  if(r<range){best=p;range=r}
 }
 return best
}
function cleanupAction(x,z){
 const room=workRoom();if(room==null)return;
 const dx=Math.abs(x-fronts[room]);
 if(s.lockedUnit){
  if(dx<2.85&&z<4.88&&z>2.4)return [words('Бокс №','Unit ')+(room+1),words('Открыть гараж','Open garage'),()=>run26('gate',1.22,{room})];
  if(room===0||dx<4)return [z>11.98?words('Иди к переходу по мини-карте','Follow the map to the crossing'):cleanupText()+' · '+Math.ceil(Math.hypot(dx,z-3))+' м'];
  return
 }
 if(painting33())return dx<(room===3?5.8:3.85)&&z<4.9?paintAction33():null;
 if(fullBag()){
  if(x< -5&&Math.hypot(x+4.7,z+3.68)<2.45)return [words('Пакет заполнен','Full bag'),words('Выбросить мусор','Throw away'),()=>run26('dump',1.33,{room,index:z< -3.7?0:1})];
  return [cleanupText()+' · '+Math.ceil(Math.hypot(x+5.6,z+3.2))+' м']
 }
 if(room!==0&&(dx>3.9||z>4.9))return;
 const p=nearestJunk();if(!p)return [cleanupText()];
 const d=Math.hypot(p.x-x,p.z-z);
 return d<2.4&&z<2.94&&dx<3.52?[p.name+' · '+cleanupText(),words('Собрать мусор','Collect trash'),collectNearest27]:[cleanupText()+' · '+Math.ceil(d)+' м']
}
function cleanPanel(){
 const room=finished26;
 if(painting33())return '<article><strong>'+words('Бокс №','Unit ')+(room+1)+'</strong><p>'+words('Мусор вынесен. Осталось покрасить три стены. Валик и краска уже на месте.','Trash cleared. Paint three walls with the supplied roller and paint.')+'</p><div>'+words('Вернись по мини-карте. Подойди к любой стене с номером и нажми «Покрасить».','Follow the map. Approach a numbered wall and select Paint.')+'</div><footer>'+btn(words('К гаражу','Back to the garage'),closePage,'active')+'</footer></article>'
 const target=room===3?'club':'store';
 const status=room?words('Стены покрашены. Пора за оборудованием!','Walls painted. Time to get equipment!'):words('Мусор вынесен. Можно обустраиваться!','Trash cleared. Time to set up!')
 return '<article><strong>'+words('Бокс №','Unit ')+(room+1)+'</strong><p>'+status+'</p><div>'+[
 words('Для открытия детейлинга понадобится оборудование за 22 000 ₽.','Detailing equipment costs ₽22,000.'),
 words('Пора выбрать маникюрный стол.','Choose a manicure desk.'),
 words('Комплект из семи батутов · ','Set of seven trampolines · ')+rub(gymCost),
 words('Купи первый компьютер в приложении клуба.','Buy your first computer in the club app.')
 ][room]+'</div><footer>'+go(room===3?words('Открыть ПК-клуб','PC Club'):words('Открыть Склад','Open Warehouse'),target,'active')+btn(words('Позже','Later'),closePage,'exit')+'</footer></article>'
}
let finished26=0;
function run26(kind,duration,opts={}){
 if(sequence)return;
 sequence={kind,duration,t:0,yaw:s.yaw,pitch:s.pitch,...opts};
 keys.clear();touchInput.reset?.();drag=false;lastHint='';
 $('hud').hidden=true;fade26.hidden=false;fade26.style.opacity='0';$('notice').hidden=true
}
function sequenceFrame(dt){
 const q=sequence;q.t+=dt;
 const u=Math.min(1,q.t/q.duration);
 if(q.kind==='board')boardFrame(q,dt);
 if(q.kind==='ride')rideFrame(q.t,dt);
 if(q.kind==='gate'){
  const [l,r]=gates[q.room].doors;
  l.rotation.y=ease26(u*1.26)*1.58;r.rotation.y=-ease26((u-.17)*1.21)*1.58;
  aim26(q,fronts[q.room],1.3,1,ease26(u*3));renderer.shadowMap.needsUpdate=true
 }
 if(q.kind==='paint'){
  const p=q.p
  aim26(q,p.wall.position.x,1.48,p.wall.position.z,ease26(u*5))
  p.layer(ease26((u-.1)/.9))
 }
 if(q.kind==='collect')grabFrame(q,u);
 if(q.kind==='dump'){
  const binZ=q.index?-2.96:-4.45,travel=ease26((u-.23)/.44),fall=ease26((u-.65)/.21);
  aim26(q,-4.55,1.24,binZ,ease26(u*3));
  lids26[q.index].rotation.x=-1.52*(ease26(u*3.4)-ease26((u-.79)/.21));
  if(u>.23&&!q.thrown){
   q.thrown=true;sack.visible=false;parcel26.visible=true
  }
  parcel26.position.set(s.x+(-4.55-s.x)*travel,1.37+.35*Math.sin(travel*2.35)-.85*fall,s.z+(binZ-s.z)*travel);
  parcel26.rotation.z=.4*(1-travel);parcel26.visible=u>.23&&fall<.81
 }
 ultra.draw(camera);
 if(u<1)return;
 sequence=null;fade26.hidden=true;$('hud').hidden=false;
 if(q.kind==='ride'||q.kind==='board'){
  skip33.hidden=true;$('veil').inert=false;fade26.style.opacity='0'
 }
 if(q.kind==='board'){
  scene.remove(q.bus);renderer.shadowMap.needsUpdate=true
  enterApartment();return
 }
 if(q.kind==='ride'){scene.remove(q.bus);renderer.shadowMap.needsUpdate=true;
  s.yaw=1.5;s.pitch=-.09;helpSeconds=12}
 if(q.kind==='paint'){
  s.sweep.paint.push(q.p.i)
  s.pitch=-.1
  if(s.sweep.paint.length===3){
   finished26=q.room;s.sweep=null;storeTab='open';openPage('clean')
  }
 }
 if(q.kind==='gate'){renderer.shadowMap.needsUpdate=true;s.lockedUnit=null;s.yaw=0;s.pitch=-.26}
 if(q.kind==='collect'){
  const p=q.item;
  scene.add(p.a);p.a.position.set(p.x,q.base,p.z);p.a.scale.setScalar(1);p.a.rotation.set(0,0,0);p.a.children.at(-1).visible=true;
  if(s.stage===2)s.clean.push(trash.indexOf(p));else s.sweep.left=s.sweep.left.filter(k=>k!==p.k);
  s.pitch=-.35
 }
 if(q.kind==='dump'){
  finished26=q.room;
  if(!q.room)s.stage=3;else s.sweep.paint=[];
  sack.visible=picker.visible=false;openPage('clean')
 }
 sync();updateMap()
}
function aim26(q,x,y,z,t){
 const a=Math.atan2(s.x-x,s.z-z)-q.yaw,b=-Math.atan2(1.62-y,Math.hypot(s.x-x,s.z-z));
 camera.position.set(s.x,1.62,s.z);
 camera.rotation.set(q.pitch+(b-q.pitch)*t,q.yaw+Math.atan2(Math.sin(a),Math.cos(a))*t,0,'YXZ')
}

const parcel26=group(scene);
soft(parcel26,0x204640,0,0,0,.29,.317,.27);
soft(parcel26,0x193a32,0,.25,0,.17,.138,.15);
cyl(parcel26,0xe8a341,0,.361,0,.058,.053);
parcel26.visible=false;
const sack=group(camera),picker=group(camera),jaws=group(picker);
const rod=cyl(picker,0xacc2c9,0,0,0,.011,.5);
{
 const bag=group(sack,-.051,0,0);
 sack.openBag=bag;sack.tied=group(sack,-.045,-.11,0);
 soft(sack.tied,0x21483e,0,-.038,0,.135,.156,.124);
 cyl(sack.tied,gold,0,.102,0,.03,.021);soft(sack.tied,0x2d594d,0,.136,0,.047,.03,.046);
 obj(bag,0x143531,0,-.107,0,1,1,1,new T.CylinderGeometry(.123,.167,.244,14,1,true));
 cyl(bag,0x091b1e,0,-.042,0,.126,.012);
 obj(bag,0x34615b,0,0,0,1,1,1,new T.TorusGeometry(.124,.013,6,20)).rotation.x=1.57;
 for(let i=0;i<10;i++){
  const a=i*.628;
  soft(bag,i%2?0x204640:0x29544b,.142*Math.cos(a),-.123,.142*Math.sin(a),.024,.137,.024)
 }
 for(const [parent,j] of [[sack,-1],[picker,1]]){
  soft(parent,0x354763,.089*j,-.133,.06,.065,.158,.074).rotation.z=j*.41;
  soft(parent,0xc17a33,.046*j,-.022,.028,.052,.054,.062);
  for(let n=0;n<4;n++)soft(parent,0xe39c48,.019*j,-n*.017,.05,.031,.013,.024)
 }
 obj(picker,0xf5ab33,0,0,0,.044,.155,.05);
 obj(picker,dark,-.023,.018,0,.016,.07,.031);
 for(const side of [-1,1]){
  const finger=group(jaws,.012*side,0,0);
  obj(finger,0xffaa34,.04*side,0,.048,.024,.035,.149).rotation.y=.63*side;
  obj(finger,dark,.082*side,0,.144,.034,.041,.105)
 }
 for(const g of [sack,picker]){g.visible=false;g.traverse(m=>m.castShadow=false)}
}
function toolPose(){
 sack.tied.visible=!!fullBag();sack.openBag.visible=!sack.tied.visible;
 const half=Math.tan(camera.fov*Math.PI/360)*.53,w=half*Math.min(1.34,camera.aspect);
 sack.position.set(-w*.54,-half*.62,-.53);picker.position.set(w*.62,-half*.69,-.53);
 sack.scale.setScalar(Math.min(1.2,w*2.35))
}
function pointPicker(x,y,z,open){
 const dx=x-picker.position.x,dy=y-picker.position.y,dz=z-picker.position.z;
 const len=Math.hypot(dx,dy,dz),az=Math.atan2(dx,dz),alt=Math.atan2(Math.hypot(dx,dz),dy);
 rod.position.set(dx/2,dy/2,dz/2);rod.scale.y=len*2;
 rod.rotation.set(alt,az,0,'YXZ');
 jaws.position.set(dx,dy,dz);jaws.rotation.set(alt-Math.PI/2,az,0,'YXZ');
 jaws.scale.x=.64+open*.79
}
function carryTools(){
 const room=workRoom();
 const visible=play()&&room!=null&&!painting33()&&!s.lockedUnit&&!photoMode&&!tool.visible&&!pipe.visible&&!spade.visible&&!heldKey.visible&&shot.mode==='idle'&&(fullBag()||Math.abs(s.x-fronts[room])<3.76&&s.z<3.4);
 sack.visible=visible;picker.visible=visible&&!fullBag();
 if(!visible)return;
 toolPose();sack.position.y+=Math.sin(walking)*.012;
 pointPicker(picker.position.x*.67,-.108,-1.07,1)
}
function collectNearest27(){const p=nearestJunk();if(p)collect26(p)}
function collect26(item){
 if(!item.a.visible||sequence)return;
 keyEquipped=false;heldKey.visible=false;
 const height=trash.indexOf(item)===0?1.55:.26;
 run26('collect',1.22,{item,base:item.a.position.y,height,distance:Math.hypot(item.x-s.x,item.z-s.z,1.62-height)});
 sack.visible=picker.visible=true;toolPose()
}
function grabFrame(q,u){
 const {item:p,height,distance}=q;
 aim26(q,p.x,height,p.z,ease26(u*4));
 const reach=ease26((u-.15)/.27),pull=ease26((u-.47)/.41),drop=ease26((u-.85)/.15);
 const x=picker.position.x*.67*(1-reach)+(sack.position.x-.051*sack.scale.x)*pull;
 const y=-.108*(1-reach)+sack.position.y*pull+.19*Math.sin(Math.PI*pull)+.15*pull;
 const z=-1.07+(1.07-distance)*reach+(distance+sack.position.z)*pull;
 pointPicker(x,y,z+.08,1-ease26((u-.4)*12)+drop);
 p.a.children.at(-1).visible=false;
 if(u>=.47){
  if(!q.grabbed){camera.add(p.a);q.grabbed=true}
  const k=(1-.92*pull)*(1-drop);
  p.a.position.set(x,y-height*k-.21*drop,z);p.a.scale.setScalar(k);
  p.a.rotation.y=pull*1.35
 }
}

// Route 12 stops on the far (+X) lane, with its doors facing the shelter.
let coach12;
function startRide(returning=false){
 for(const item of [sack,picker,heldKey,crate,puff,pipe,tool,jet,spade])item.visible=false;
 if(!returning)s.lockedUnit=1;
 s.atHome=false;
 s.x=24;s.z=13.12;s.yaw=1.5;s.pitch=-.09;
 run26('ride',7.9,{returning});
 skip33.hidden=false;skip33.textContent=words('Пропустить','Skip')+(touchInput.active?'':'  ·  Space')+'  »'
 $('veil').inert=true;
 if(coach12){
  Object.assign(sequence,coach12);
  scene.add(coach12.bus);
  traffic[1].position.x=-17;traffic[1].speed=0;
  fade26.style.opacity='1';save();renderer.shadowMap.needsUpdate=true;
  return
 }
 const bus=sequence.bus=group(scene,24,0,10.48),paint=0x187883;
 const panels=sequence.panels=[];
 for(const side of [-1,1]){
  const door=group(bus,side*.4,0,1.19);panels.push(door);
  for(const j of [-1,1])obj(door,dark,.36*j,1.58,0,.073,2.38,.074);
  obj(door,paint,0,.74,0,.77,.71,.081);
  obj(door,glass,0,1.84,0,.69,1.52,.045);
  obj(door,gold,-side*.27,1.62,-.075,.034,1.49,.049);
  obj(door,white,0,2.67,0,.78,.26,.08);
  const x=side*2.57;
  obj(bus,paint,x,.93,1.17,3.54,1.07,.15);
  obj(bus,white,x,1.36,1.248,3.54,.12,.018);
  obj(bus,glass,x,2.1,1.17,3.54,1.21,.08);
  obj(bus,white,side*4.29,1.55,0,.124,2.25,2.37);
  for(let n=0;n<3;n++)obj(bus,dark,side*(.83+n*1.71),2.13,1.16,.087,1.3,.16);
  cyl(bus,gold,side*.86,1.63,.88,.034,2.47);
  for(let n=0;n<3;n++){
   const a=side*(1.46+n*1.1);
   obj(bus,0x284465,a,.95,.48,.61,.18,.79);
   obj(bus,0x365679,a-.33,1.34,.48,.126,.87,.79);
  }
  for(const j of [-1,1]){
   const wheel=group(bus,side*2.81,.49,j*1.1);
   cyl(wheel,0x1b2233,0,0,0,.49,.35).rotation.x=1.57;
   cyl(wheel,metal,0,0,j*.19,.28,.05).rotation.x=1.57;
   obj(wheel,white,.16,0,j*.22,.09,.04,.019);
   obj(bus,side>0?white:red,side*4.38,.78,j*.91,.06,.26,.35);
   (sequence.wheels??=[]).push(wheel)
  }
 }
 sign(bus,'12   /   РЖАВЫЙ БОЛТ',0,2.77,.984,1.56,.225,'#1d222b','#ffca62').rotation.y=Math.PI;
 obj(bus,0x333d4b,0,.425,0,8.6,.16,2.36);
 obj(bus,0x305970,0,1.57,-1.19,8.62,2.32,.104);
 const strip=new T.MeshBasicMaterial({color:0xffe6ae});
 for(const i of [-3,-2,-1,0,1,2,3]){
  obj(bus,0x203846,i*1.17,2.06,-1.124,1.13,1.14,.042);
  obj(bus,metal,i*1.17+.54,2.06,-1.091,.033,1.14,.055);
  obj(bus,strip,i*1.17,2.66,-.83,1.02,.04,.16);
  if(i) {
   obj(bus,0x37536c,i*1.17,.958,-.69,.75,.19,.68);
   obj(bus,0x476882,i*1.17-.33,1.31,-.69,.136,.86,.68)
  }
 }
 for(const i of [-1,1]){
  cyl(bus,gold,.82*i,1.58,-.35,.032,2.22);
  obj(bus,strip,2.43*i,2.81,1.25,2.66,.034,.014)
 }
 obj(bus,metal,0,1.59,-1.02,8.48,.065,.09);
 obj(bus,strip,0,2.65,.52,1.41,.055,.23);
 obj(bus,white,0,2.87,0,8.76,.36,2.53);
 obj(bus,gold,0,.444,1.21,1.62,.12,.21);
 sign(bus,'12   ГСК',1.66,2.38,1.234,1.39,.39,'#183632','#ffba4b');
 mergeFixed(bus,[...panels,...sequence.wheels],true);
 coach12={bus,panels,wheels:sequence.wheels};
 traffic[1].position.x=-17;traffic[1].speed=0;
 fade26.style.opacity='0';save();renderer.shadowMap.needsUpdate=true
}
function rideFrame(t,dt){
 const {bus,panels,wheels}=sequence;
 const wake=ease26((t-.48)/1.07),exit=ease26((t-2.27)/1.92),turn=ease26((t-3.82)/1.59);
 const open=ease26((t-1.42)/.76)-ease26((t-4.25)/.72);
 const run=Math.max(0,t-5),travel=run*run*2.65;
 if(t>=.46&&!sequence.unveiled){
  sequence.unveiled=true;closePage();$('hud').hidden=true
 }
 fade26.style.opacity=String(t<.46?(sequence.returning?1:ease26(t/.46)):1-wake);
 panels.forEach((g,i)=>g.position.x=(i?1:-1)*(.4+open*.79));
 const approach=sequence.returning?7*Math.pow(1-Math.min(1,t/1.94),2):0;
 bus.position.x=24+travel-approach;
 wheels.forEach(w=>w.rotation.z=(approach-travel)/.49);
 camera.position.set(24-approach+.04*Math.sin(exit*4*Math.PI),1.79+.31*wake-.48*ease26((exit-.59)/.35)+.054*Math.sin(exit*5*Math.PI),10.18+2.94*exit);
 camera.rotation.set(-.58+.56*wake-.15*Math.sin(Math.PI*exit),Math.PI+turn*2.83-.73*ease26((t-5.42)/1.08)+2.54*ease26((t-6.57)/1.31),-.12*(1-wake),'YXZ');
 snowTick(dt,t*1000)
}

// Route 12, outbound. The entrance and wheels share the return trip's rig.
function boardFrame(q,dt){
 const {t,from,bus,wheels,panels}=q;
 const face=ease26(t/1.26),walk=ease26((t-2.04)/1.6),turn=ease26((t-3.23)/1.27);
 const open=ease26((t-1.29)/.71)-ease26((t-3.82)/.62);
 const dx=-8*Math.max(0,1-t/1.48)**2+2.7*Math.max(0,t-4.49)**2;
 bus.position.x=24+dx;
 wheels.forEach(w=>w.rotation.z=-dx/.49);
 panels.forEach((g,i)=>g.position.x=(i?1:-1)*(.4+.79*open));
 const heading=Math.atan2(Math.sin(from.yaw),Math.cos(from.yaw));
 camera.position.set(from.x+(24-from.x)*face+dx*turn,1.62+.49*ease26((walk-.34)/.44)+.038*Math.sin(walk*6*Math.PI),from.z+(13.17-from.z)*face-2.81*walk);
 camera.rotation.set(from.pitch*(1-face)-.12*face-.18*Math.sin(Math.PI*walk),heading*(1-face)-Math.PI*turn,0,'YXZ');
 fade26.style.opacity=String(ease26((t-4.64)/.71));
 snowTick(dt,t*1000)
}
