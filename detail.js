'use strict';
const dirt=[],fleet=new Map();
let driverDoor,lights=[],currentCar;
function selectVehicle(index){
 if(currentCar)auto.remove(currentCar.root);
 if(!fleet.has(index))fleet.set(index,makeVehicle(index,regularCars[index].color));
 currentCar=fleet.get(index);
 const {root,door,lamps,spec,wind,nose}=currentCar;
 auto.add(root);auto.userData.wheels=root.userData.wheels;
 if(currentCar.film)currentCar.film.forEach(m=>m.visible=false);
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
 // Bake UVs onto the actual body triangles once per car. No floating cards at panel edges.
 if(root.updateWorldMatrix){
  currentCar.patches??=projectPanels(root);
  dirt.forEach((m,i)=>m.geometry=currentCar.patches[i])
 }
}
function projectPanels(root){
 root.updateWorldMatrix(true,true);
 const panels=dirt.map(m=>{
  m.updateMatrix();
  return {inv:m.matrix.clone().invert(),xyz:[],uv:[],m}
 });
 const invRoot=root.matrixWorld.clone().invert(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 const ab=new T.Vector3(),ac=new T.Vector3(),norm=new T.Vector3();
 root.traverse(o=>{
  if(!o.isMesh||o.material.transparent)return;
  const {position}=o.geometry.attributes,index=o.geometry.index;
  const matrix=invRoot.clone().multiply(o.matrixWorld);
  const pts=Array.from({length:position.count},(_,i)=>new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(matrix));
  for(let i=0;i<(index?.count||pts.length);i+=3){
   const pa=pts[index?index.getX(i):i],pb=pts[index?index.getX(i+1):i+1],pc=pts[index?index.getX(i+2):i+2];
   norm.crossVectors(ab.subVectors(pb,pa),ac.subVectors(pc,pa)).normalize();
   for(const {inv,xyz,uv,m} of panels){
    if(Math.abs(norm.dot(m.userData.normal))<.32)continue;
    a.copy(pa).applyMatrix4(inv);b.copy(pb).applyMatrix4(inv);c.copy(pc).applyMatrix4(inv);
    if(Math.min(a.x,b.x,c.x)>.5||Math.max(a.x,b.x,c.x)<-.5||Math.min(a.y,b.y,c.y)>.5||Math.max(a.y,b.y,c.y)<-.5)continue;
    if(Math.max(a.z,b.z,c.z)<-.26||Math.min(a.z,b.z,c.z)>.1)continue;
    for(const p of [a,b,c]){xyz.push(p.x,p.y,p.z);uv.push(p.x+.5,p.y+.5)}
   }
  }
 });
 return panels.map(({xyz,uv})=>{
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  return g
 })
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
// A continuous tapered sheet of spray and a soft impact plume, both attached to the nozzle.
const fanGeo=new T.BufferGeometry(),fanPos=new T.BufferAttribute(new Float32Array(12),3);
fanGeo.setAttribute('position',fanPos);
fanGeo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,1,1,1],2));
fanGeo.setIndex([0,1,2,2,1,3]);
const sprayUniforms={time:{value:0},foam:{value:0}};
const fan=new T.Mesh(fanGeo,new T.ShaderMaterial({
 uniforms:sprayUniforms,transparent:true,side:T.DoubleSide,depthWrite:false,
 vertexShader:'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v; uniform float time;uniform float foam;
 void main(){
  float x=abs(2.*v.x-1.);
  float grain=fract(sin(dot(floor(vec2(v.x*120.,v.y*56.-time*143.)),vec2(12.99,76.1)))*15246.);
  float ray=.63+.37*sin(215.*v.x+sin(25.*v.y-time*42.));
  float a=(1.-smoothstep(.2,1.,x))*(.32+.51*grain)*ray;
  gl_FragColor=vec4(mix(vec3(.58,.88,1.),vec3(.99,1.,1.),foam),a*(.74+.59*foam));
 }`
}));
fan.frustumCulled=false;jet.add(fan);
const mistPositions=new T.BufferAttribute(new Float32Array(54*3),3),mistGeo=new T.BufferGeometry();
mistGeo.setAttribute('position',mistPositions);
const impact=new T.Points(mistGeo,new T.PointsMaterial({color:0xe6faff,size:.029,transparent:true,opacity:.58,depthWrite:false}));
impact.frustumCulled=false;jet.add(impact);jet.visible=false;
function sprayFan(ndc,slope,now){
 const len=aim<0?3.5:Math.max(.94,-camera.worldToLocal(targets[aim].mesh.getWorldPosition(point)).z);
 const x=ndc.x*slope*camera.aspect*len,y=ndc.y*slope*len;
 const start=tool.position;
 const dx=x-start.x,dy=y-start.y,dz=-len-start.z;
 const norm=Math.hypot(dx,dy,dz);
 washer.quaternion.setFromUnitVectors(along.set(0,0,-1),tip.set(dx,dy,dz).normalize());
 tip.multiplyScalar(.551).add(start);
 const width=Math.min(.257,norm*(phase==='foam'?.145:.084));
 for(let k=0;k<2;k++){
  const sign=k?1:-1;
  fanPos.setXYZ(k,tip.x+sign*.012,tip.y,tip.z);
  fanPos.setXYZ(k+2,x+sign*width,y+sign*.037,-len+.025)
 }
 fanPos.needsUpdate=true;jet.visible=true;
 sprayUniforms.time.value=now*.001;sprayUniforms.foam.value=phase==='foam'?1:0;
 impact.visible=aim>=0;
 if(aim<0)return;
 for(let k=0;k<54;k++){
  const t=(now*.0037+k*.618)%1,theta=k*2.4;
  mistPositions.setXYZ(k,x+Math.cos(theta)*(.035+t*.22),y+.21*t*Math.sin(theta)-.163*t*t,-len+.035+t*.24)
 }
 mistPositions.needsUpdate=true
}
for(let a of [tool,jet])a.traverse(o=>o.castShadow=false);
let polishing=false,targets=[],aim=-1,phase='',job;
const services=[
 ['Круговая мойка','foam','rinse'],['Полировка фар','lamps'],['Чистка дисков','rims'],
 ['Мойка и фары','foam','rinse','lamps'],['Чистка стёкол','windows'],['Комплекс','foam','rinse','rims','lamps']
];
// The introductory headlight job swaps the first two services only.
let legacyJob34=false,restoreFilm36=null,full36=false,tintBill36=0;
function tintName36(full){return full?words('Полная тонировка','Full tint'):words('Задняя полусфера','Rear tint')}
function tintPrice36(car,full){
 const base=car.baseReward+(full?6100:2700);
 return Math.round(Math.round(base*(.55+s.rating*.12)*(s.workers?.72:1))*(s.raining?1.25:1))
}
function serviceFor(index){
 if(index%7===3&&!legacyJob34)return [tintName36(index%14===10),'tint'];
 return services[s.firstLamps&&index<2?1-index:index%services.length]}
function needsFoam(){return serviceFor(s.orders)[1]==='foam'}
// The twentieth booking of each two-cycle block is the rare coupe.
function nextCarIndex(index){
 return index%26===19?13:modelOrder[index%modelOrder.length]
}
function introPrice(quick){
 const base=regularCars[0].baseReward+(quick?0:750);
 const amount=Math.round(base*(.55+s.rating*.12));
 return Math.round(amount*(s.raining?1.25:1))
}
function nextOrderLabel(){
 const next=regularCars[nextCarIndex(s.orders)];
 if(serviceFor(s.orders)[1]==='tint')return next.name+' · '+tintName36(s.orders%14===10)+' · '+rub(tintPrice36(next,s.orders%14===10));
 return next.name+' · '+serviceFor(s.orders)[0]+(next.special?' · ★ '+rub(next.baseReward):'')
}
function bookingPrompt(){
 if(s.booked)return ['Записан · '+nextOrderLabel()];
 if(needsFoam()&&s.foam<2.4)return ['Следом нужна пена · 2,4 л','Открыть Склад',()=>openPage('store')];
 return [nextOrderLabel(),'Записать следующего',()=>{
  if(s.pending||s.booked||s.workers)return;
  s.booked=true;note('Запись принята · машина приедет, как только освободится бокс');sync()
 }]
}
// Each panel has an independent canvas mask. The same progress drives a saved job and staff work.
function grimeTexture(foam,n){
 const cv=document.createElement('canvas');cv.width=cv.height=192;
 const c=cv.getContext('2d');
 let seed=421+n*123+(foam?71:0);
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 if(!c.createImageData)return cv;
 const layer=c.createImageData(192,192),a=layer.data;
 const cells=Array.from({length:4096},rnd);
 function noise(x,y){
  let i=Math.floor(x),k=Math.floor(y),u=x-i,v=y-k;
  u=u*u*(3-2*u);v=v*v*(3-2*v);
  const j=(i+k*64)%4000;
  return (cells[j]*(1-u)+cells[j+1]*u)*(1-v)+(cells[j+64]*(1-u)+cells[j+65]*u)*v
 }
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const u=(x-96)/92,v=(y-96)/92,j=4*(x+y*192);
  const blot=noise(x*.034,y*.04)*.55+noise(x*.085,y*.115)*.27+noise(x*.216,y*.237)*.18;
  const drip=noise(x*.135,y*.014),grain=rnd();
  const edge=1-Math.pow(Math.abs(u),3.7)-Math.pow(Math.abs(v),3.7);
  const cover=Math.min(1,Math.max(0,(edge-.54+blot*.84+drip*.18)*3.1));
  const color=foam?174+blot*65+grain*21:46+blot*61+grain*37;
  a[j]=color;a[j+1]=foam?color+12:color*.725;a[j+2]=foam?color+23:color*.45;
  a[j+3]=cover*(foam?162+96*blot:Math.min(248,Math.max(0,(blot*.67+drip*.22+grain*.19-.27)*610)))
 }
 c.putImageData(layer,0,0);
 for(let i=0;i<330;i++){
  const x=10+rnd()*172,y=12+rnd()*151;
  c.beginPath();c.arc(x,y,.23+rnd()**3*2.7,0,Math.PI*2);
  if(foam){c.strokeStyle='#ffffffae';c.lineWidth=.68;c.stroke()}
  else{c.fillStyle=i%3?'#3e2d2099':'#bb926b99';c.fill()}
  if(i<31){c.fillStyle=foam?'#ffffff65':'#4c341f68';c.fillRect(x,y,1+rnd()*2,rnd()*22)}
 }
 return cv
}
const mudMaps=[],foamMaps=[];
for(let n=0;n<4;n++){mudMaps.push(grimeTexture(false,n));foamMaps.push(grimeTexture(true,n))}
function refreshPanel(mesh,remaining=1,uv=null){
 const {ctx,pattern}=mesh.userData;
 if(!ctx.createRadialGradient||!mesh.material.map)return;
 const x=uv?96+uv.x*192:96,y=uv?96-uv.y*192:96;
 const fresh=remaining===1;
 if(fresh){
  ctx.clearRect(0,0,192,192);
  ctx.drawImage(phase==='rinse'?foamMaps[pattern]:mudMaps[pattern],0,0)
 }else{
  const amt=1-remaining;
  const radius=26+amt*156;
  const mask=ctx.createRadialGradient(x,y,0,x,y,radius);
  mask.addColorStop(0,'#000');mask.addColorStop(.52,'#000b');mask.addColorStop(1,'#0000');
  ctx.globalCompositeOperation='destination-out';ctx.fillStyle=mask;ctx.fillRect(0,0,192,192);
  if(amt>.51){ctx.globalAlpha=(amt-.51)*1.8;ctx.fillStyle='#000';ctx.fillRect(0,0,192,192);ctx.globalAlpha=1}
  ctx.globalCompositeOperation='source-over';
  if(phase==='foam'){
   const {pad}=mesh.userData,pc=pad.getContext('2d');
   pc.clearRect(0,0,192,192);pc.drawImage(foamMaps[pattern],0,0);
   if(remaining>0){
    pc.globalCompositeOperation='destination-in';pc.fillStyle=mask;pc.fillRect(0,0,192,192);pc.globalCompositeOperation='source-over'
   }else ctx.clearRect(0,0,192,192);
   ctx.drawImage(pad,0,0)
  }
 }
 ctx.clearRect(0,0,192,2);ctx.clearRect(0,190,192,2);ctx.clearRect(0,0,2,192);ctx.clearRect(190,0,2,192);
 mesh.material.map.needsUpdate=true
}
function spot(area,x,y,z,width,height,ry=0,rx=0,kind='body'){
 const a=obj(auto,white,x,y,z,width,height,1,new T.PlaneGeometry(1,1));
 a.rotation.set(rx,ry,0,'YXZ');const cv=document.createElement('canvas'),pad=document.createElement('canvas');cv.width=cv.height=pad.width=pad.height=192;
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 a.material=new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.castShadow=false;
 a.userData={ctx:cv.getContext('2d'),pad,pattern:dirt.length%4,area,kind,radius:Math.min(.4,width*.51),normal:new T.Vector3(Math.sin(ry)*Math.cos(rx),-Math.sin(rx),Math.cos(ry)*Math.cos(rx))};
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
 s.pending={index:s.orders-1,tipAge:guests[0].tipAge,manual383:guests[0].manual383,model:regularCars.indexOf(ticket),phase,...(phase==='tint'?{full36,tintBill36}:{}),left:targets.map(m=>m.left),film:phase==='tint'?targets.map(t=>t.mesh.userData.cleared):undefined}
}
function restoreJob(){
 if(!s.pending||s.stage<4||s.failed)return;
 const {index,model,phase:step,left,film,tipAge,manual383}=s.pending;
 restoreFilm36=s.pending;legacyJob34=step!=="tint";s.orders=index;arrive(0,model??modelOrder[index%12]);
 restoreFilm36=null;legacyJob34=false;while(phase!==step&&queue.length)nextPhase();
 auto.visible=true;auto.position.set(0,0,-.67);auto.rotation.y=0;
 const g=guests[0];g.tipAge=tipAge||0;g.manual383=!!manual383;g.state='ready';g.exit=1;g.hero.visible=true;g.hero.position.set(2.18,0,-.81);
 targets.forEach(({mesh},i)=>{
  const v=left[i]??1;targets[i].left=v;
  if(step==="tint")tint34(mesh,v,film?.[i]);else if(!polishing){refreshPanel(mesh,v);if(!v&&phase!=='foam')mesh.visible=false}
  if(polishing)mesh.material.color.set(0x837652).lerp(new T.Color(0xfff9dc),1-v)
 });
 progress=100*(1-targets.reduce((sum,t)=>sum+t.left,0)/targets.length);storeJob();save()
}
function startDetail(){
 job=serviceFor(s.orders++);queue=job.slice(1);
 if(job[1]==='tint'){
  full36=restoreFilm36?!!restoreFilm36.full36:(s.orders-1)%14===10;
  tintBill36=restoreFilm36?.tintBill36??tintPrice36(ticket,full36);
  job=[tintName36(full36),'tint']
 }
 selectVehicle(regularCars.indexOf(ticket));
 driverDoor.rotation.y=0;
 nextPhase();storeJob();hudStatus();if(!s.workers)toast(ticket.name+' · '+(phase==='tint'?job[0]+' · '+rub(tintBill36):ticket.special?'★ '+rub(ticket.baseReward):job[0]));save()
}
function nextPhase(){
 phase=queue.shift();polishing=phase==='lamps';progress=0;aim=-1;
 dirt.forEach(m=>{
  m.visible=phase==='rinse'||phase==='foam'||m.userData.kind===phase;
  if(m.visible)refreshPanel(m)
 });

 lights.forEach((m,i)=>{m.userData.area=i?'правая фара':'левая фара';m.material.color.set(polishing?0x837652:0xfff9dc);m.material.emissive.setHex(polishing?0:0x514b34)});
 targets=(phase==='tint'?panes34():polishing?lights:dirt.filter(m=>m.visible)).map(mesh=>({mesh,left:1}))
}
const phaseNames={tint:'Разгладь плёнку',foam:'Нанеси пену',rinse:'Смой водой',lamps:'Полируй фары',rims:'Очисти диски',windows:'Вымой стёкла'};
function detailPrompt(){
 let left=targets.filter(t=>t.left>0);
 let hint=left.find(t=>t.mesh===targets[aim]?.mesh)||left.find(t=>t.mesh===coachMesh)||left[0];
 if(phase==='tint'&&hint){
  const step=hint.left>.8?words('Удерживай, чтобы наклеить плёнку','Hold to lay the film'):words('Проведи по пузырькам','Swipe the bubbles')+' · '+Math.round(hint.left*10);
  return [job[0]+' '+(targets.length-left.length)+'/'+targets.length+' · '+rub(tintBill36)+' · '+hint.mesh.userData.area,(touchInput.active?'':words('ЛКМ · ','LMB · '))+step,useTool]
 }
 return [ticket.name+' · '+phaseNames[phase]+' '+(targets.length-left.length)+'/'+targets.length+(s.workers?' · мастер работает':''),(touchInput.active?'Пальцем':'Зажми ЛКМ')+' · '+(hint?.mesh.userData.area||'')+(polishing?'':' · обойди авто'),useTool]
}
function workAt(i,amount,uv=null,cell=null,automatic=false){
 const target=targets[i];if(!target?.left||guests[0].state!=='ready')return;
 if(phase==='foam'&&target.left===1){
  if(s.foam<.12)return;
  s.foam=+(s.foam-.12).toFixed(2)
 }
 if(!automatic)guests[0].manual383=true
 if(phase!=='tint')target.left=Math.max(0,target.left-amount);
 if(phase==='tint')smooth35(target,amount,cell);
 else if(polishing){
  target.mesh.material.color.set(0x837652).lerp(new T.Color(0xfff9dc),1-target.left);
  if(!target.left)target.mesh.material.emissive.setHex(0x807e6b)
 }else{
  refreshPanel(target.mesh,target.left,uv);
  if(!target.left&&phase!=='foam')target.mesh.visible=false
 }
 progress=100*(1-targets.reduce((sum,t)=>sum+t.left,0)/targets.length);
 if(progress>=100){
  if(queue.length){nextPhase();hudStatus();if(!s.workers)toast(phaseNames[phase]);return}
  const {tipAge,manual383}=guests[0]
  const limit=job.slice(1).reduce((total,part)=>total+({tint:full36?68:40,lamps:14,foam:24,rinse:23,windows:26,rims:23}[part]||0),0)
  const quick=manual383&&tipAge>0&&tipAge<=limit
  s.pending=null;depart(0);earn(Math.round((ticket.baseReward+750*(job.length-2))*(.55+s.rating*.12)*(s.workers?.72:1)),ticket.name+' · '+job[0]+'. Теперь хоть на выставку!',0,quick)
 }
}
function useTool(){if(phase!=='tint'&&aim>=0)workAt(aim,.04)}
const point=new T.Vector3(),tip=new T.Vector3(),along=new T.Vector3();
function aimTool(dt,now){
 tool.visible=play()&&action===useTool;jet.visible=false;aim=-1;
 $('dot').classList.remove('target');
 if(!tool.visible)return;
 squeegee34.visible=phase==='tint';washer.visible=!polishing&&!squeegee34.visible;buffer.visible=polishing;
 camera.updateMatrixWorld();auto.updateMatrixWorld();
 const ndc=touchInput.tool?{x:touchInput.u,y:touchInput.v}:{x:0,y:0};
 ray.setFromCamera(ndc,camera);
 if(phase==='tint')return aimFilm35(dt,ndc);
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
  sprayFan(ndc,slope,now)
 }
 if(aim>=0){
  const m=targets[aim].mesh;
  let uv=null;
  if(!polishing){
   m.getWorldPosition(point);
   ray.ray.closestPointToPoint(point,tip);uv=m.worldToLocal(tip);
   uv.x=T.MathUtils.clamp(uv.x,-.4,.4);uv.y=T.MathUtils.clamp(uv.y,-.4,.4)
  }
  workAt(aim,dt*(polishing?.85:phase==='foam'?2.36:2.91),uv)
 }
}

const squeegee34=group(tool);
squeegee34.scale.setScalar(.54);
obj(squeegee34,dark,0,0,-.05,.05,.06,.24);
obj(squeegee34,gold,0,.032,-.19,.23,.09,.028);
obj(squeegee34,teal,0,.09,-.19,.245,.034,.031);
squeegee34.rotation.z=-.42;
function panes34(){
 const car=currentCar;
 car.film??=car.root.userData.panes.map(([side,rows,front])=>{
  const mid=rows.flat().reduce((a,p)=>a.map((v,i)=>v+p[i]/rows.flat().length),[0,0,0]);
  const material=new T.MeshBasicMaterial({color:0x071325,side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const m=meshStrip(car.root,material,rows.map(row=>row.map(p=>p.map((x,i)=>x-mid[i]))));
  filmSurface35(m,rows,side);m.userData.front=!!front;
  m.position.set(mid[0]+side*.004,mid[1]+.002,mid[2]+(side?0:front?.004:-.004));
  Object.assign(m.userData,{normal:new T.Vector3(side,.15,side?0:front?1:-1),radius:side?.39:.57,area:front?(side?words(side<0?"левое переднее":"правое переднее",side<0?"front left":"front right"):words("лобовое стекло","windshield")):side?words(side<0?'левое заднее стекло':'правое заднее стекло',side<0?'left rear window':'right rear window'):words('заднее стекло','rear window')});
  return m
 });
 const panes=car.film.filter(m=>full36||!m.userData.front);
 panes.forEach(m=>tint34(m,1));return panes
}

// Texture coordinates follow each model's glazing, including curved rear glass.
const air35=[[.22,.28],[.43,.36],[.62,.24],[.82,.34],[.24,.71],[.41,.76],[.64,.66],[.82,.74]];
function filmSurface35(m,rows,side){
 const texture=document.createElement('canvas');
 texture.width=side?256:512;texture.height=160;
 const uv=[];
 rows.forEach((row,j)=>row.forEach((p,i)=>uv.push(i/(row.length-1),j/(rows.length-1))));
 m.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const map=new T.CanvasTexture(texture);
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 m.material.map=map;m.material.color.set(0xffffff);
 m.userData.paper=texture
}
function tint34(m,left,cleared){
 const d=m.userData;
 d.cleared=cleared??((1<<Math.max(0,Math.round((.8-left)*10)))-1);
 const paper=d.paper,c=paper.getContext('2d'),w=paper.width,h=paper.height;
 const roll=Math.min(1,Math.max(0,5*(1-left)));
 m.visible=true;c.clearRect(0,0,w,h);
 if(!roll){m.material.map.needsUpdate=true;return}
 const shade=c.createLinearGradient(0,0,0,h);
 if(shade){
  shade.addColorStop(0,'#2b4157');shade.addColorStop(.52,'#101e31');shade.addColorStop(1,'#060c16');
  c.fillStyle=shade;c.fillRect(0,0,w,h*roll);
  c.save();c.beginPath();c.rect(0,0,w,h*roll);c.clip();
  c.fillStyle='rgba(186,226,255,.07)';c.transform(1,0,-.52,1,0,0);
  c.fillRect(w*.56,-1,w*.15,h+2);c.fillRect(w*.73,-1,w*.035,h+2);c.restore();
  if(roll>0&&roll<.999){
   c.fillStyle='#13222d';c.fillRect(0,h*roll,w,12);
   c.fillStyle='#b9e8ea';c.fillRect(0,h*roll+2,w,3)
  }else air35.forEach(([u,v],i)=>{
   if(d.cleared&(1<<i))return;
   const x=u*w,y=(1-v)*h,r=11+i%3*1.5;
   const gloss=c.createRadialGradient(x-4,y-5,0,x,y,r);
   gloss.addColorStop(0,'#dafbffd9');gloss.addColorStop(.42,'#71aec479');gloss.addColorStop(.88,'#789dae2b');gloss.addColorStop(1,'#bfe7ffd6');
   c.fillStyle=gloss;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  })
 }
 m.material.map.needsUpdate=true
}
function smooth35(target,amount,cell){
 const m=target.mesh,d=m.userData;
 if(target.left>.8){
  target.left=Math.max(.8,target.left-amount);
 }else{
  if(cell==null){
   target.stroke=(target.stroke||0)+amount;
   if(target.stroke<.1)return;
   target.stroke-=.1;cell=air35.findIndex((_,i)=>!(d.cleared&(1<<i)))
  }
  if(!(cell>=0&&cell<8)||d.cleared&(1<<cell))return;
  d.cleared|=1<<cell;
  target.left=air35.filter((_,i)=>!(d.cleared&(1<<i))).length/10
 }
 tint34(m,target.left,d.cleared)
}
function aimFilm35(dt,ndc){
 const hit=ray.intersectObjects(targets.map(t=>t.mesh),false).find(h=>
  h.uv&&ray.ray.direction.dot(h.object.userData.normal)<-.08&&targets.some(t=>t.left&&t.mesh===h.object));
 squeegee34.rotation.z=-.42;
 if(!hit)return;
 aim=targets.findIndex(t=>t.mesh===hit.object);$('dot').classList.add('target');
 const active=drag||down('KeyE')||touchInput.tool;
 const slope=Math.tan(camera.fov*Math.PI/360);
 tool.position.set(ndc.x*slope*camera.aspect*.513+.017,ndc.y*slope*.513-.082,-.41);
 squeegee34.rotation.z=active?-.16:-.31;
 if(!active)return;
 const {x,y}=hit.uv;
 let cell=-1,best=1;
 air35.forEach(([u,v],i)=>{
  if(hit.object.userData.cleared&(1<<i))return;
  const gap=((x-u)/.171)**2+((y-v)/.265)**2;
  if(gap<best){best=gap;cell=i}
 });
 if(targets[aim].left>.8)workAt(aim,dt*.34,null,-1);
 else if(cell>=0)workAt(aim,.1,null,cell)
}
