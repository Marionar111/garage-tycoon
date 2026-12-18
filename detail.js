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
   let w=group(auto,j*1.01,.415,k*1.34);w.rotation.z=-j*Math.PI/2;
   tire(w,0,0,0,.417);
   for(let m=0;m<5;m++)obj(w,0xc0c8cc,0,.197,0,.039,.025,.41).rotation.y=m*Math.PI/5;
   cyl(w,dark,0,.22,0,.067,.04)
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
 for(let i=0;i<10;i++){
  let a=group(auto,(i%5-2)*.365,i<5?.742:1.009,i<5?2.191:1.62);
  if(i>=5)a.rotation.x=-1.44;
  for(let k=0;k<10;k++){
   let r=k?.035+rand()*.058:.133;
   obj(a,[0x634936,0x755941,0x866448][k%3],k?rand()*.37-.185:0,k?rand()*.29-.145:0,.001*k,r,r*.76,.003,new T.IcosahedronGeometry(1,1))
  }
  dirt.push(a)
 }
 auto.traverse(o=>o.castShadow=false)
}
buildAuto();
const driverDoor=group(auto,1.04,0,.79);
const doorSkin=obj(driverDoor,white,.014,.705,-.62,.038,.62,1.19);doorSkin.material=paintBody;
obj(driverDoor,metal,.03,1.31,-.62,.045,.58,1.19);
obj(driverDoor,glass,.064,1.31,-.62,.041,.5,1.08);
obj(driverDoor,white,.08,.91,-1,.026,.047,.21);
const chrome=0xc6cbce;
for(let j of [-1,1]){
 obj(auto,dark,j*.41,1.145,.92,.72,.026,.038).rotation.z=j*.075;
 obj(auto,chrome,j*.77,.96,1.91,.039,.025,.4).rotation.x=.12;
 obj(auto,chrome,j*1.042,.7,-.94,.035,.044,1.95);
 obj(auto,dark,j*.7,.49,2.184,.29,.12,.02);
 obj(auto,white,j*.7,.49,2.198,.194,.065,.016);
 for(let k of [-1,1])obj(auto,metal,j*1.042,.99,k*1.32,.08,.05,.8)
}
const trims=regularCars.map((model,i)=>{
 const a=group(auto);
 sign(a,['А 006 МР  16','Н 212 ВА  77','Е 114 КХ  16','В 024 ГА  52'][i],0,.52,2.209,.64,.142,'#fffef3','#142028');
 sign(a,['В А З','НИВА','LADA','Г А З'][i],0,.762,2.194,.34,.087,'#212b35','#faf5db');
 if(i===1){
  obj(a,0x65724a,0,1.35,-1.45,1.8,.66,1.05);
  obj(a,glass,0,1.36,-1.986,1.56,.45,.04);
  for(let j of [-1,1])obj(a,dark,j*.72,1.77,-.85,.07,.15,2.2);
  for(let k=0;k<5;k++)obj(a,metal,0,1.842,-1.82+k*.48,1.78,.05,.085);
  obj(a,dark,0,.85,-2.22,1,1,1,new T.TorusGeometry(.35,.115,7,24))
 }
 if(i===2){
  obj(a,0x2868b8,0,1.39,-1.36,1.72,.59,.79);
  obj(a,dark,0,1.74,-1.62,1.91,.08,.44)
 }
 if(i===0||i===3){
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
let polishing=false,targets=[],aim=-1;
function startDetail(){
 polishing=!!(s.orders++%2);progress=0;
 paintBody.color.set(ticket.color);
 trims.forEach((a,i)=>a.visible=regularCars[i]===ticket);
 driverDoor.rotation.y=0;
 targets=(polishing?lights:dirt).map(mesh=>({mesh,left:1}));
 dirt.forEach(m=>{m.visible=!polishing;m.scale.setScalar(1)});
 lights.forEach(m=>{m.material.color.set(polishing?0x837652:0xfff9dc);m.material.emissive.setHex(polishing?0:0x514b34)});
 save()
}
function workAt(i,amount){
 const target=targets[i];if(!target?.left||guests[0].state!=='ready')return;
 if(!polishing&&target.left===1){
  if(s.foam<.12)return;
  s.foam=+(s.foam-.12).toFixed(2)
 }
 target.left=Math.max(0,target.left-amount);
 if(polishing){
  target.mesh.material.color.set(0x837652).lerp(new T.Color(0xfff9dc),1-target.left);
  if(!target.left)target.mesh.material.emissive.setHex(0x807e6b)
 }else{target.mesh.visible=!!target.left;target.mesh.scale.setScalar(.52+.48*target.left)}
 progress=100*(1-targets.reduce((sum,t)=>sum+t.left,0)/targets.length);
 if(progress>=100){
  depart(0);earn(Math.round((ticket.baseReward+(polishing?800:0))*(.5+s.rating*.2)),ticket.name+(polishing?' — фары светят до соседнего ГСК!':' теперь чище моей квартиры.'))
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
  let d=ray.ray.distanceToPoint(point);
  if(d<distance&&d<(polishing?.27:.22)&&camera.position.z>point.z-.08){aim=i;distance=d}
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
 if(aim>=0)workAt(aim,dt*(polishing?.85:4.7))
}
