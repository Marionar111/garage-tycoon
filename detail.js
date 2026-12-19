'use strict';
const dirt=[],fleet=new Map();
let driverDoor,lights=[],currentCar;
function selectVehicle(index){
 if(currentCar)auto.remove(currentCar.root);
 if(!fleet.has(index))fleet.set(index,makeVehicle(index,regularCars[index].color));
 currentCar=fleet.get(index);
 const {root,door,lamps,spec,wind,nose}=currentCar;
 auto.add(root);auto.userData.wheels=root.userData.wheels;
 driverDoor=door;lights=lamps;
 const [w,F,R,ax,r,b,h,fore,aft]=spec;
 const tilt=Math.atan2(h-b-.045,wind-fore);
 for(let j of [-1,1]){
  const offset=j<0?0:10;
  function fit(n,x,y,z,ry=0,rx=0){
   const m=dirt[offset+n];
   m.position.set(j*x,y,z);m.rotation.set(rx,ry,0,'YXZ');
   m.userData.normal.set(Math.sin(ry)*Math.cos(rx),-Math.sin(rx),Math.cos(ry)*Math.cos(rx))
  }
  for(let k of [-1,1])fit(k<0?0:1,w+.063,r+.014,k*ax,j*Math.PI/2);
  for(let k of [2,3])fit(k,w+.029,b-.285,k===2?-.488:.354,j*Math.PI/2);
  fit(4,w*.884+.035,(h+b)/2,-.351,j*Math.PI/2,-.196);
  fit(5,w*.449,(b+nose)*.5+.109,(wind+F)/2,0,-Math.PI/2+Math.atan2(b-nose,F-wind));
  fit(6,w*.405,(b+h)/2+.049,(wind+fore)/2+.067,0,tilt-Math.PI/2);
  fit(7,w*.417,h+.062,(fore+aft)*.5,0,-Math.PI/2);
  fit(8,index===1&&j>0?.267:w*.47,.656,-R-(index===1&&j>0?.24:.111),Math.PI);
  fit(9,w*.462,.634,F+.125)
 }
}
function touchHitsCar(){
 camera.updateMatrixWorld();auto.updateMatrixWorld();
 ray.setFromCamera({x:touchInput.u,y:touchInput.v},camera);
 return ray.intersectObject(auto,true).length>0
}
const tool=group(camera,.24,-.24,-.42),jet=group(camera),washer=group(tool),buffer=group(tool);
scene.add(camera);
obj(washer,dark,0,0,0,.105,.14,.43);
obj(washer,gold,0,.018,-.012,.11,.08,.32);
obj(washer,metal,0,0,-.339,.042,.042,.36);
obj(washer,gold,0,0,-.519,.063,.065,.09);
obj(buffer,teal,0,0,0,.16,.135,.44);
let disc=cyl(buffer,white,0,0,-.27,.152,.08);disc.rotation.x=Math.PI/2;
obj(disc,dark,.084,.049,0,.065,.021,.063);
for(let i=0;i<8;i++){
 let drop=obj(jet,0x9eeaff,0,0,0,.007,.007,.1);
 drop.material=new T.MeshBasicMaterial({color:0xbfeeff,transparent:true,opacity:.6})
}
for(let a of [tool,jet])a.traverse(o=>o.castShadow=false);
let polishing=false,targets=[],aim=-1,phase='',job;
const services=[
 ['Круговая мойка','foam','rinse'],['Полировка фар','lamps'],['Чистка дисков','rims'],
 ['Мойка и фары','foam','rinse','lamps'],['Чистка стёкол','windows'],['Комплекс','foam','rinse','rims','lamps']
];
function needsFoam(){return services[s.orders%services.length][1]==='foam'}
function stainTexture(foam){
 const cv=document.createElement('canvas');cv.width=cv.height=128;
 let c=cv.getContext('2d');
 for(let k=0;k<160;k++){
  let a=rand()*6.28,r=rand()*58;
  c.fillStyle=(foam?['#ecfbff','#addef0','#ffffff']:['#79543a','#553926','#997454'])[k%3];
  c.beginPath();c.arc(64+r*Math.cos(a),64+r*Math.sin(a),1+rand()*(58-r)*.36,0,7);c.fill()
 }
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,alphaTest:.25})
}
const muddy=stainTexture(false),soapy=stainTexture(true);
function spot(area,x,y,z,width,height,ry=0,rx=0,kind='body'){
 const a=obj(auto,white,x,y,z,width,height,1,new T.PlaneGeometry(1,1));
 a.rotation.set(rx,ry,0,'YXZ');a.material=muddy;a.castShadow=false;
 a.userData={area,kind,radius:Math.min(.4,width*.51),normal:new T.Vector3(Math.sin(ry)*Math.cos(rx),-Math.sin(rx),Math.cos(ry)*Math.cos(rx))};
 dirt.push(a)
}
for(let j of [-1,1]){
 const side=j<0?'левый борт':'правый борт';
 for(let z of [-1.35,1.35])spot(side+' · колесо',1.24*j,.44,z,.62,.62,j*Math.PI/2,0,'rims');
 for(let z of [-.61,.37])spot(side,1.09*j,.75,z,1.01,.59,j*Math.PI/2);
 spot(side+' · окно',.962*j,1.323,-.3,1.1,.48,j*Math.PI/2,-.26,'windows');
 spot('капот',j*.445,1.039,1.56,1.08,.88,0,-1.45);
 spot('лобовое стекло',j*.39,1.409,.59,.9,.72,0,-.968,'windows');
 spot('крыша',j*.42,1.72,-.44,.95,1.17,0,-Math.PI/2);
 spot('багажник',j*.46,.705,-2.195,.94,.52,Math.PI);
 spot('бампер',j*.472,.714,2.22,1,.48)
}
let queue=[];
function storeJob(){
 s.pending={index:s.orders-1,phase,left:targets.map(m=>m.left)}
}
function restoreJob(){
 if(!s.pending||s.stage<4||s.failed)return;
 const {index,phase:step,left}=s.pending;
 s.orders=index;arrive(0);
 while(phase!==step&&queue.length)nextPhase();
 auto.visible=true;auto.position.set(0,0,-.67);auto.rotation.y=0;
 const g=guests[0];g.state='ready';g.exit=1;g.hero.visible=true;g.hero.position.set(2.18,0,-.81);
 targets.forEach(({mesh},i)=>{
  const v=left[i]??1;targets[i].left=v;
  if(!v){if(phase==='foam')mesh.material=soapy;else if(!polishing)mesh.visible=false}
  if(polishing)mesh.material.color.set(0x837652).lerp(new T.Color(0xfff9dc),1-v)
 });
 storeJob();save()
}
function startDetail(){
 job=services[s.orders++%services.length];queue=job.slice(1);
 selectVehicle(regularCars.indexOf(ticket));
 driverDoor.rotation.y=0;
 nextPhase();storeJob();toast(ticket.name+' · '+job[0]);save()
}
function nextPhase(){
 phase=queue.shift();polishing=phase==='lamps';progress=0;
 dirt.forEach(m=>{
  m.visible=phase==='rinse'||phase==='foam'||m.userData.kind===phase;
  m.material=phase==='rinse'?soapy:muddy
 });
 jet.children.forEach(o=>o.material.color.set(phase==='foam'?0xffffff:0x76ceff));
 lights.forEach((m,i)=>{m.userData.area=i?'правая фара':'левая фара';m.material.color.set(polishing?0x837652:0xfff9dc);m.material.emissive.setHex(polishing?0:0x514b34)});
 targets=(polishing?lights:dirt.filter(m=>m.visible)).map(mesh=>({mesh,left:1}))
}
const phaseNames={foam:'Нанеси пену',rinse:'Смой водой',lamps:'Полируй фары',rims:'Очисти диски',windows:'Вымой стёкла'};
function detailPrompt(){
 let left=targets.filter(t=>t.left>0);
 let hint=left.find(t=>t.mesh===targets[aim]?.mesh)||left[0];
 return [ticket.name+' · '+phaseNames[phase]+' '+(targets.length-left.length)+'/'+targets.length+(s.workers?' · мастер работает':''),(touchInput.active?'Пальцем':'ЛКМ')+' · '+(hint?.mesh.userData.area||'')+' · обойди авто',useTool]
}
function workAt(i,amount){
 const target=targets[i];if(!target?.left||guests[0].state!=='ready')return;
 if(phase==='foam'&&target.left===1){
  if(s.foam<.12)return;
  s.foam=+(s.foam-.12).toFixed(2)
 }
 target.left=Math.max(0,target.left-amount);
 if(polishing){
  target.mesh.material.color.set(0x837652).lerp(new T.Color(0xfff9dc),1-target.left);
  if(!target.left)target.mesh.material.emissive.setHex(0x807e6b)
 }else if(!target.left){
  if(phase==='foam')target.mesh.material=soapy;
  else target.mesh.visible=false
 }
 progress=100*(1-targets.reduce((sum,t)=>sum+t.left,0)/targets.length);
 if(progress>=100){
  if(queue.length){nextPhase();toast(phaseNames[phase]);return}
  s.pending=null;depart(0);earn(Math.round((ticket.baseReward+750*(job.length-2))*(.55+s.rating*.12)*(s.workers?.72:1)),ticket.name+' · '+job[0]+'. Теперь хоть на выставку!')
 }
}
function useTool(){if(aim>=0)workAt(aim,.04)}
const point=new T.Vector3(),tip=new T.Vector3(),along=new T.Vector3();
function aimTool(dt,now){
 tool.visible=play()&&action===useTool;jet.visible=false;aim=-1;
 $('dot').classList.remove('target');
 if(!tool.visible)return;
 washer.visible=!polishing;buffer.visible=polishing;
 camera.updateMatrixWorld();auto.updateMatrixWorld();
 const ndc=touchInput.tool?{x:touchInput.u,y:touchInput.v}:{x:0,y:0};
 ray.setFromCamera(ndc,camera);
 const slope=Math.tan(camera.fov*Math.PI/360);
 tool.position.set(.24+ndc.x*slope*camera.aspect*.56,-.24+ndc.y*slope*.56,-.42);
 let distance=Infinity;
 targets.forEach(({mesh,left},i)=>{
  if(!left)return;
  mesh.getWorldPosition(point);
  let normal=mesh.userData.normal;
  if(normal&&ray.ray.direction.dot(normal)>-.035)return;
  let d=ray.ray.distanceToPoint(point);
  if(d<distance&&d<(mesh.userData.radius||.29)&&(!polishing||camera.position.z>point.z-.08)){aim=i;distance=d}
 });
 if(aim>=0)$('dot').classList.add('target');
 if(!(drag||down('KeyE')||touchInput.tool))return;
 if(polishing){disc.rotation.y=now*.03;
 if(touchInput.tool)tool.position.set(ndc.x*slope*camera.aspect*.69,ndc.y*slope*.69,-.42)}
 else{
  jet.visible=true;tip.set(tool.position.x,tool.position.y,-.56);
  let len=aim<0?3:camera.position.distanceTo(targets[aim].mesh.getWorldPosition(point));
  jet.children.forEach((m,i)=>{
   along.set(ndc.x*slope*camera.aspect*len+(rand()-.5)*.11,ndc.y*slope*len+(rand()-.5)*.11,-len);
   m.position.lerpVectors(tip,along,.5);
   m.scale.z=tip.distanceTo(along);
   m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),along.sub(tip).normalize())
  })
 }
 if(aim>=0)workAt(aim,dt*(polishing?.85:5.7))
}
