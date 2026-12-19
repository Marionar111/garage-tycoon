'use strict';
// Кузов из поперечных сечений. Координаты в системе машины.
const paintBody=new T.MeshStandardMaterial({roughness:.27,metalness:.18});
const lights=[],dirt=[];
function bodyStrip(rows,material){
 const vertices=[],faces=[];
 rows.forEach(([z,r,y,h],i)=>{
  let n=i*8;
  vertices.push(-r,y,z,r,y,z,r,h-.06,z,r-.07,h,z,-r+.07,h,z,-r,h-.06,z,-r,y,z,r,y,z);
  if(i)for(let k=0;k<6;k++){let a=n+k;faces.push(a-8,a-7,a,a,a-7,a+1)}
  if(!i||i===rows.length-1)for(let k=1;k<5;k++)faces.push(n,n+k,n+k+1)
 });
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(faces);geo.computeVertexNormals();
 material.side=T.DoubleSide;auto.add(new T.Mesh(geo,material))
}
function buildAuto(){
 auto.clear();
 bodyStrip([[-2.15,.88,.4,.92],[-1.85,1.02,.35,1.1],[.9,1.04,.35,1.07],[1.92,1,.36,.95],[2.12,.91,.39,.87]],paintBody);
 bodyStrip([[-1.77,.89,1.05,1.12],[-1.08,.82,1.04,1.63],[.18,.82,1.04,1.63],[.96,.94,1.03,1.11]],new T.MeshStandardMaterial({color:0x264252,roughness:.2}));
 const panel=(...args)=>{let o=obj(auto,white,...args);o.material=paintBody;return o};
 panel(0,1.63,-.45,1.58,.075,1.35);
 for(let j of [-1,1]){
  panel(j*.87,1.34,.57,.086,.093,.99).rotation.x=.59;
  obj(auto,dark,j*.87,1.34,-.6,.1,.59,.1);
  panel(j*1.1,1.17,.77,.34,.14,.21);
  obj(auto,metal,j*1.05,.38,0,.05,.12,1.91);
  for(let k of [-1,1]){
   obj(auto,dark,j*1.04,.94,k*.64-.31,.045,.045,.23);
   addWheel(auto,j,k);
   const arch=obj(auto,dark,j*1.048,.418,k*1.34,1,1,1,new T.TorusGeometry(.447,.032,5,20,Math.PI));
   arch.rotation.y=Math.PI/2
  }
  obj(auto,red,j*.66,.79,-2.16,.41,.13,.06);
  obj(auto,dark,j*.68,.778,2.117,.51,.217,.074);
  let lamp=obj(auto,white,j*.68,.785,2.163,.445,.151,.025);
  lamp.material=lamp.material.clone();lights.push(lamp);
  obj(auto,0xffac20,j*.893,.78,2.175,.04,.13,.026);
  obj(auto,dark,j*.69,.49,2.134,.31,.096,.06)
 }
 obj(auto,dark,0,.69,2.135,.85,.39,.05);
 for(let m=0;m<5;m++)obj(auto,metal,0,.55+m*.067,2.167,.83,.019,.014);
 obj(auto,dark,0,.37,2.12,1.82,.08,.08);
 sign(auto,'М 404 ИШ  77',0,.52,2.19,.62,.135,'#faf9ed','#15202a');
 auto.traverse(o=>o.castShadow=false)
}
buildAuto();
// Поворот относительно передней стойки. Окно сужается к крыше.
const driverDoor=group(auto,1.036,0,.65);
function doorPart(points,mat){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
 g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
 mat.side=T.DoubleSide;driverDoor.add(new T.Mesh(g,mat))
}
doorPart([[0,.44,0],[0,.44,-.94],[.009,1.04,-.94],[.009,1.04,0]],paintBody);
doorPart([[.009,1.04,0],[.009,1.04,-.94],[-.2,1.60,-.94],[-.2,1.60,-.49]],new T.MeshStandardMaterial({color:0x344c58,roughness:.22}));
obj(driverDoor,dark,.018,1.031,-.47,.026,.046,.94);
obj(driverDoor,white,.032,.91,-.79,.035,.038,.16);
obj(driverDoor,dark,.014,.735,-.94,.014,.58,.014);
obj(driverDoor,dark,-.089,1.32,-.94,.033,.596,.039).rotation.z=.356;
const chrome=0xc6cbce;
for(let j of [-1,1]){
 obj(auto,dark,j*.41,1.145,.92,.72,.026,.038).rotation.z=j*.075;
 obj(auto,chrome,j*.77,.96,1.91,.039,.025,.4).rotation.x=.12;
 obj(auto,chrome,j*1.042,.7,-.94,.035,.044,1.95);
 obj(auto,dark,j*.7,.49,2.184,.29,.12,.02);
 obj(auto,white,j*.7,.49,2.198,.194,.065,.016);
 for(let k of [-1,1])obj(auto,metal,j*1.042,.99,k*1.32,.08,.05,.8)
}
const modelOrder=[0,8,2,9,1,3,10,5,11,7,4,6];
const trims=regularCars.map((model,i)=>{
 const a=group(auto);
 sign(a,['А 006 МР  16','Н 212 ВА  77','Е 114 КХ  16','В 024 ГА  52','К 171 АМ  16','Т 412 АВ  77','Е 009 РТ  63','О 004 КУ  52','Е 070 ВК  77','В 330 ХТ  16','Т 007 СМ  78','О 444 ВР  54'][i],0,.52,2.209,.64,.142,'#fffef3','#142028');
 sign(a,['В А З','НИВА','LADA','Г А З','LARGUS','АЗЛК','ВАЗ','ЖИГУЛИ','TOYOTA','BMW','GTI','SUBARU'][i],0,.762,2.194,.34,.087,'#212b35','#faf5db');
 if([1,4,7,11].includes(i)){
  obj(a,model.color,0,1.35,-1.45,1.8,.66,1.05);
  obj(a,glass,0,1.36,-1.986,1.56,.45,.04);
  for(let j of [-1,1])obj(a,dark,j*.72,1.77,-.85,.07,.15,2.2);
  for(let k=0;k<5;k++)obj(a,metal,0,1.842,-1.82+k*.48,1.78,.05,.085);
  if(i===1)obj(a,dark,0,.85,-2.22,1,1,1,new T.TorusGeometry(.35,.115,7,24))
 }
 if(i===2||i===6||i===10){
  obj(a,model.color,0,1.39,-1.36,1.72,.59,.79);
  obj(a,dark,0,1.74,-1.62,1.91,.08,.44)
 }
 if([0,3,5,7].includes(i)){
  obj(a,chrome,0,.37,2.173,1.94,.12,.057);
  obj(a,chrome,0,.9,2.145,1.77,.029,.035);
  for(let j of [-1,1]){
   obj(a,chrome,j*.93,1.07,-.15,.048,.045,2.41);
   for(let k of (i===0?[-1,1]:[0])){
    obj(a,chrome,j*.68+k*.114,.785,2.187,1,1,1,new T.TorusGeometry(i?.102:.092,.014,5,20))
   }
  }
  if(i===3)for(let k=-6;k<=6;k++)obj(a,chrome,k*.062,.692,2.18,.018,.34,.018)
 }
 if(i>=8){
  for(const side of [-1,1]){
   obj(a,white,side*.682,.854,2.188,.455,.027,.02).rotation.z=side*.09;
   obj(a,chrome,side*.92,1.083,-.35,.04,.027,2.17);
   obj(a,red,side*.53,.85,-2.16,.68,.054,.05);
   obj(a,metal,side*.7,.366,-2.12,1,1,1,new T.TorusGeometry(.064,.021,6,16));
   if(i===9){
    for(let n=0;n<5;n++)obj(a,chrome,side*(.06+n*.067),.747,2.182,.022,.23,.015);
    obj(a,chrome,side*.185,.9,2.18,.337,.036,.03)
   }
  }
  if(i===8)for(let k=0;k<4;k++)obj(a,chrome,0,.448+k*.045,2.19,1.23-k*.14,.019,.018);
  if(i===10)obj(a,red,0,.88,2.18,1.6,.02,.025);
  if(i===11)obj(a,model.color,0,1.09,1.38,.73,.11,.34)
 }
 if(i===5)for(let j of [-1,1])obj(a,model.color,j*.79,1.07,-1.8,.12,.19,.63);
 if(i===4)for(let j of [-1,1])obj(a,dark,j*.9,1.37,-1.58,.04,.45,.6);
 if(i===6)for(let j of [-1,1])obj(a,dark,j*1.065,.628,-.26,.04,.091,2.1);
 if(i===7)obj(a,chrome,0,1.97,-1.31,1.48,.21,.76);
 a.traverse(o=>o.castShadow=false);
 return a
});
driverDoor.traverse(o=>o.castShadow=false);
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
 paintBody.color.set(ticket.color);
 trims.forEach((a,i)=>a.visible=regularCars[i]===ticket);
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
