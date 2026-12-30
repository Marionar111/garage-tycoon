'use strict';
const trophy=sign(scene,'★  60  /  РЖАВЫЙ БОЛТ  ★',0,5.34,2,4.35,.61,'#f9be39','#342414');
const crate=group(camera,0,-.415,-.61);
obj(crate,0xb87e43,0,0,0,.58,.34,.43);
obj(crate,0xe3b775,0,.174,0,.1,.012,.43);
obj(crate,white,.16,.175,0,.145,.013,.105);
crate.visible=false;
for(let x of [-14,-5,21,30]){
 const pole=group(scene,x,0,5.47);
 cyl(pole,metal,0,2.25,0,.078,4.5);
 obj(pole,metal,0,4.53,.61,.12,.1,1.32);
 obj(pole,0xffdb9c,0,4.46,1.33,.42,.12,.64).material.emissive.setHex(0xf9b55b);
 const planter=group(scene,x,0,2.31);
 obj(planter,metal,0,.28,0,1.8,.56,.77);
 for(let i=0;i<5;i++)obj(planter,i%2?0x439969:0x326953,i*.32-.64,.72,0,.34,.62,.63)
}
const puff=group(camera);
const puffMat=new T.MeshBasicMaterial({color:0xd9e8ff,transparent:true,opacity:.23,depthWrite:false});
for(let i=0;i<11;i++)obj(puff,white,0,0,0,1,1,1,new T.IcosahedronGeometry(.1,1)).material=puffMat;
const pipe=group(camera);
obj(pipe,dark,0,0,0,.033,.033,.41);
obj(pipe,gold,0,0,.14,.037,.037,.038);
pipe.rotation.set(-.56,-.44,0);
puff.visible=pipe.visible=false;
let puffTime=0;
function loungePrompt(){
 if(puffTime>0)return ['Перерыв в лаунже'];
 if(!s.coals)return ['Нет миксов','Открыть Склад',()=>openPage('store')];
 return ['Лаунж · личный перерыв · 1 микс','Покурить кальян',()=>{
  s.coals--;puffTime=5;sync()
 }]
}
function districtAction(x,z){
 if(z>19.56){const cocoa=cocoa384(x,z);if(cocoa)return cocoa}
 if(z>14.45&&(x< -3||z>19))return ice36(x,z)?[words('Прыгай на скорости для трюка','Jump at speed to do a trick')]:[words('Зимний парк · каток','Winter park · rink'),'МКарты',()=>openPage('maps')];
 const act=shippingAction(x,z)||courtAction(x,z);if(act)return act;
 if(z>11.98)return ['ПВЗ 05 · переход 12','МКарты',()=>openPage('maps')];
 if(z>5.65)return ['Переход · иди прямо'];
 if(z>4.5&&Math.abs(x-12)<1.36)return [crossingBlocked()?'Подожди, пока проедут машины':'Переход → ПВЗ 05'];
 if(x< -4||x>20)return [x<0?'Боксы и переход →':'← Боксы и переход'];
 return null
}
// Old saves use raining for the high-demand weather front.
let snowfall=s.raining?1:0;
s.front??=s.clock+260;
let saveIn=8;
function districtTick(dt,t){
 deliveryTick(dt);if(!sleeping34&&!s.atHome)districtView(t);
 if(admin24.weather==='auto'&&s.clock>=s.front){
  s.raining=!s.raining;s.front=s.clock+(s.raining?145+rand()*90:340+rand()*480);
  weatherChange();minute=-1;save()
 }
 snowfall+=((s.raining?1:0)-snowfall)*(1-Math.exp(-dt/4));
 puffTime=Math.max(0,puffTime-dt);
 puff.visible=puffTime>0&&puffTime<3.5;pipe.visible=puffTime>2.65;
 if(pipe.visible){
  const w=Math.min(1,(5-puffTime)*2,(puffTime-2.65)*2);
  pipe.position.set(.19-w*.08,-.35+w*.19,-.37)
 }
 if(puff.visible){
  const a=3.5-puffTime;puffMat.opacity=.22*Math.min(1,puffTime);
  puff.children.forEach((v,i)=>{
   const u=Math.max(0,a-i*.11);
   v.position.set(Math.sin(i*8+u)*.06*(1+u),-.1+.17*u,-.24-.38*u);v.scale.setScalar(Math.min(1,u*2)*(.37+.64*u))
  })
 }
 crate.visible=false;
 if((saveIn-=dt)<0){saveIn=8;save()}
}
function applyQuality(){
 ultra.configure();
 renderer.shadowMap.enabled=s.quality!=='low';renderer.shadowMap.needsUpdate=true;resize()
}
// Batch only fixed siblings. Doors, guests, vehicles, props and room visibility remain independent.
function batchStatic(root){
 if(!root.updateMatrix)return;
 const buckets=new Map();
 for(const m of root.children){
  if(!m.isMesh||m.children.length||m.geometry!==cube&&m.geometry!==round&&m.geometry!==pineCone||m===spray||m===nozzle||m.material.transparent)continue;
  const id=m.geometry.uuid+m.material.uuid+(m.geometry===pineCone?Math.floor(m.position.x/21):'');
  if(!buckets.has(id))buckets.set(id,[]);
  buckets.get(id).push(m)
 }
 for(const list of buckets.values()){
  if(list.length<3)continue;
  const m=list[0],batch=new T.InstancedMesh(m.geometry,m.material,list.length);
  batch.castShadow=m.castShadow;batch.receiveShadow=m.receiveShadow;
  list.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);root.remove(o)});
  root.add(batch)
 }
}
// Bake rigid fittings only. Separate animated, purchased and retextured parts.
function fixtures32(root,exclude=[]){
 if(!root.updateMatrix)return
 const skip=root.children.filter(c=>!c.isMesh||c.material.map||c.material.transparent||c.material.emissive?.getHex()||exclude.includes(c))
 mergeFixed(root,skip,true)
 for(const m of root.children)if(m.isMesh&&!skip.includes(m))m.castShadow=true
}
fixtures32(gym);fixtures32(lounge);fixtures32(nails)
for(const room of rooms){
 fixtures32(room.a,[room.floor,...room.lights]);fixtures32(room.roof,[room.nameplate])
 fixtures32(room.inside);fixtures32(room.door)
}
for(const root of [scene,...designs.flat()])batchStatic(root)
