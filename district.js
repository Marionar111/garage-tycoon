'use strict';
// The depot and forecourt are reachable via the zebra crossing.
const trophy=sign(scene,'★  60  /  РЖАВЫЙ БОЛТ  ★',0,5.34,2,4.35,.61,'#f9be39','#342414');
const depot=group(scene,4,0,14.88);
obj(depot,0xe37236,0,1.58,.18,4,3.16,.52);
obj(depot,dark,0,1.59,-.13,3.48,1.54,.12);
obj(depot,gold,0,1.01,-.32,3.72,.13,.48);
obj(depot,white,0,2.52,-.32,4.2,.12,1.04);
sign(depot,'04   /   ПЕНА   +5 л',0,2.96,-.13,3.24,.47,'#fcda72','#23273c').rotation.y=Math.PI;
for(let i=0;i<5;i++){
 obj(depot,0xca955d,1.2-.596*i,1.34,-.24,.52,.52,.33);
 obj(depot,white,1.2-.596*i,1.37,-.414,.22,.1,.01)
}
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
for(let x of [28.9]){
 obj(scene,0x6a807f,x,2,-1.47,5.5,4,6.65);
 for(let i=-2;i<3;i++)obj(scene,glass,x+i,1.87,1.9,.86,1.31,.13);
 sign(scene,x<0?'ШИНОМОНТАЖ':'МОТОКЛУБ',x,3.25,1.95,4.2,.57)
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
 const act=shippingAction(x,z)||courtAction(x,z);if(act)return act;
 if(s.parcel&&Math.abs(x)<3&&z>=2&&z<5.7)return ['В коробке 5 л пены для мойки','Принять доставку',()=>{
  s.parcel=false;s.deliveryDay=dayNumber();s.foam=+(s.foam+5).toFixed(2);
  note('Доставка · +5 л пены');sync()
 }];
 if(z>12.1&&Math.abs(x-4)<2)return s.stage<4?['Посылки · сначала открой детейлинг']:s.parcel?['Вернись к воротам 01 и прими доставку']:s.deliveryDay===dayNumber()?['Посылки · приходи завтра']:['Доставка в бокс №1 · +5 л пены','Взять 5 л бесплатно',()=>{s.parcel=true;note('Вернись к воротам 01 и прими доставку');sync()}];
 if(z>11.98)return ['Киоск посылок 04 · переход 12','МКарты',()=>openPage('maps')];
 if(z>5.65)return ['Переход · иди прямо'];
 if(z>4.5&&Math.abs(x-12)<1.36)return [crossingBlocked()?'Подожди, пока проедут машины':'Переход → киоск посылок напротив'];
 if(x< -4||x>20)return [x<0?'Боксы и переход →':'← Боксы и переход'];
 return null
}
// One dynamic line buffer, rain falls only on the street.
const drops=new Float32Array(1050*6),rainGeo=new T.BufferGeometry();
const rainAttr=new T.BufferAttribute(drops,3);
rainGeo.setAttribute('position',rainAttr);
const shower=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xd6e8ff,transparent:true,opacity:.46,depthWrite:false}));
scene.add(shower);shower.frustumCulled=false;shower.visible=false;
for(let i=0;i<drops.length;i+=6){
 drops[i]=-17+Math.random()*50;drops[i+1]=Math.random()*12;drops[i+2]=2.4+Math.random()*10.4
}
s.front??=s.clock+260;
let saveIn=8;
function districtTick(dt,t){
 if(s.clock>=s.front){
  s.raining=!s.raining;s.front=s.clock+(s.raining?145+rand()*90:340+rand()*480);
  note(s.raining?'Дождь · +25% за детейлинг до конца ливня':'Снова ясно · обычные тарифы');minute=-1;save()
 }
 shower.visible=!!s.raining;
 if(shower.visible){
  const count={low:290,medium:690,high:1050}[s.quality]||690;
  rainGeo.setDrawRange?.(0,2*count);
  for(let i=0;i<count*6;i+=6){
   drops[i+1]=(drops[i+1]+12-dt*(11+i%5))%12;
   drops[i+3]=drops[i]+.064;drops[i+4]=drops[i+1]+.34;drops[i+5]=drops[i+2]
  }
  rainAttr.needsUpdate=true
 }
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
 crate.visible=!!(s.parcel||carrying())&&action!==useTool&&!puffTime;
 if((saveIn-=dt)<0){saveIn=8;save()}
}
function applyQuality(){
 renderer.shadowMap.enabled=s.quality!=='low';renderer.shadowMap.needsUpdate=true;resize()
}
// Batch only fixed siblings. Doors, guests, vehicles, props and room visibility remain independent.
function batchStatic(root){
 if(!root.updateMatrix)return;
 const buckets=new Map();
 for(const m of root.children){
  if(!m.isMesh||m.children.length||m.geometry!==cube&&m.geometry!==round||m===spray||m===nozzle||m.material.transparent)continue;
  const id=m.geometry.uuid+m.material.uuid;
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
for(const root of [scene,depot,gym,nails,lounge,...rooms.flatMap(r=>[r.a,r.door,r.roof,r.inside]),...designs.flat()])batchStatic(root)
