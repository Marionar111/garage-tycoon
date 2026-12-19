'use strict';
// The depot and forecourt are reachable via the zebra crossing.
const trophy=sign(scene,'★  60  /  РЖАВЫЙ БОЛТ  ★',0,5.34,2,4.35,.61,'#f9be39','#342414');
// Bottle refill bar, facing the crossing.
const depot=group(scene,4,0,15.38);
const foamBlue=0x13586b,foamMint=0x83ead7,foamWood=0xb06f45;
obj(depot,foamBlue,0,1.71,.56,4.12,3.42,.39);
obj(depot,0x307e83,0,.51,-.85,4.12,1.02,.68);
for(let n=0;n<28;n++)obj(depot,foamWood,-1.96+n*.145,.51,-1.22,.109,.92,.07);
obj(depot,0xefcf9f,0,1.057,-.86,4.36,.127,1.04);
obj(depot,foamBlue,0,3,-.47,4.54,.75,2.4);
obj(depot,0xeef9ff,0,3.46,-.47,4.66,.19,2.56);
sign(depot,'ПЕНА  /  5 Л',0,3,-1.68,3.72,.62,'#115569','#a0ffe7').rotation.y=Math.PI;
sign(depot,'БЕСПЛАТНО',0,.604,-1.272,2.21,.443,'#f8cb58','#153847').rotation.y=Math.PI;
const foamLight=new T.MeshBasicMaterial({color:0xffe6bd});
for(let i=0;i<15;i++){
 obj(depot,i%2?foamMint:white,(i-7)*.30,2.6,-1.46,.304,.083,1.1).rotation.x=-.26;
 obj(depot,i%2?foamMint:white,(i-7)*.30,2.39,-1.99,.304,.22,.07)
}
for(const j of [-1,1]){
 obj(depot,foamBlue,j*1.98,1.87,-.33,.16,1.6,1.55);
 obj(depot,white,j*1.86,1.88,-1.022,.045,1.57,.049).material=foamLight;
 for(let h of [1.25,1.9]){
  obj(depot,foamWood,j*1.23,h,.154,1.22,.06,.36);
  for(let n=0;n<4;n++){
   const x=j*(.79+n*.287);
   cyl(depot,n%2?foamMint:white,x,h+.236,.126,.112,.41);
   cyl(depot,foamBlue,x,h+.486,.126,.073,.102);
   cyl(depot,n%2?foamBlue:gold,x,h+.24,.126,.114,.137)
  }
 }
}
for(let j of [-1,1]){
 obj(depot,white,j*1.334,1.404,-.914,.526,.56,.31);
 obj(depot,foamBlue,j*1.334,1.417,-1.079,.46,.274,.021);
 cyl(depot,gold,j*1.46,1.725,-.914,.082,.09);
 obj(depot,white,j*1.245,1.749,-.914,.181,.085,.081)
}
const foamSeller=person(4,foamBlue);
foamSeller.hero.position.set(4,.13,15);foamSeller.hero.rotation.y=Math.PI;
obj(foamSeller.hero,gold,0,2.139,0,.83,.192,.73);
obj(foamSeller.hero,gold,0,2.048,.41,.83,.074,.29);
mergeFixed(depot);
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
 const act=shippingAction(x,z)||courtAction(x,z);if(act)return act;
 if(s.parcel&&Math.abs(x)<3&&z>=2&&z<5.7)return ['В коробке 5 л пены для мойки','Принять доставку',()=>{
  s.parcel=false;s.deliveryDay=dayNumber();s.foam=+(s.foam+5).toFixed(2);
  note('Доставка · +5 л пены');sync()
 }];
 if(z>12.1&&Math.abs(x-4)<2)return s.stage<4?['Посылки · сначала открой детейлинг']:s.parcel?['Вернись к воротам 01 и прими доставку']:s.deliveryDay===dayNumber()?['Посылки · приходи завтра']:['Доставка в бокс №1 · +5 л пены','Взять 5 л бесплатно',()=>{s.parcel=true;note('Вернись к воротам 01 и прими доставку');sync()}];
 if(z>11.98)return ['Киоск пены · переход 12','МКарты',()=>openPage('maps')];
 if(z>5.65)return ['Переход · иди прямо'];
 if(z>4.5&&Math.abs(x-12)<1.36)return [crossingBlocked()?'Подожди, пока проедут машины':'Переход → киоск пены напротив'];
 if(x< -4||x>20)return [x<0?'Боксы и переход →':'← Боксы и переход'];
 return null
}
// Old saves use raining for the high-demand weather front.
let snowfall=s.raining?1:0;
s.front??=s.clock+260;
let saveIn=8;
function districtTick(dt,t){
 if(s.clock>=s.front){
  s.raining=!s.raining;s.front=s.clock+(s.raining?145+rand()*90:340+rand()*480);
  note(s.raining?'Снегопад · +25% за детейлинг':'Лёгкий снег · обычные тарифы');minute=-1;save()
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
