'use strict';
// Foam is a timed gift. Use game time, so the phone pauses both travel and the next delivery.
const courier=group(scene),rider=person(0,0xff7844),wheels14=[];
courier.visible=false;
courier.add(rider.hero);
rider.hero.position.set(0,.146,0);
rider.hero.rotation.x=.075;
obj(courier,pcInk,0,.142,0,.266,.08,1.22);
obj(courier,0xff7331,0,.73,.507,.064,1.13,.061).rotation.x=.075;
obj(courier,pcInk,0,1.25,.553,.82,.078,.078);
strip(courier,0xffe7a5,0,1.12,.562,.124,.086,.04);
for(const j of [-1,1]){
 const wheel=group(courier,0,.164,j*.59);
 cyl(wheel,0x111921,0,0,0,.158,.09).rotation.z=Math.PI/2;
 obj(wheel,0xff8745,0,0,0,.115,.049,.229);wheels14.push(wheel)
}
courier.rotation.y=Math.PI/2;
courier.traverse(o=>o.castShadow=false);
function scheduleFoam(){s.foamAt=s.clock+4*(180+Math.random()*180)}
function acceptFoam(){
 const offer=s.foamOffer;
 if(!offer||offer.state!=='waiting'||s.foamRun||s.failed)return;
 offer.state='travel';s.foamRun={x:-20,stop:0,delivered:false,litres:offer.litres};
 offer.replyAt=s.clock;sync();openPage('sanya')
}
function deliveryTick(dt){
 if(s.stage<4||s.failed||!play())return;
 if(!Number.isFinite(s.foamAt))scheduleFoam();
 if(!s.foamRun&&s.clock>=s.foamAt&&s.foamOffer?.state!=='waiting'){
  const litres=3+Math.floor(Math.random()*8);
  if(s.foamOffer)s.foamHistory=[...(s.foamHistory||[]),s.foamOffer].slice(-5);
  const recent=(s.foamHistory||[]).slice(-3).map(o=>o.variant??0);
  const variants=foamLines.map((_,i)=>i).filter(i=>!recent.includes(i));
  const variant=variants[Math.floor(Math.random()*variants.length)];
  s.foamOffer={litres,variant,state:'waiting',day:dayNumber(),at:s.clock};
  note(friendName()+' · '+foamText(s.foamOffer));save()
 }
 const run=s.foamRun;
 if(!run)return;
 const before=run.x;
 if(run.stop>0)run.stop-=dt;
 else if(!run.delivered){
  run.x=Math.min(-2.28,run.x+dt*Math.min(4.6,1+(-2.28-run.x)*1.4));
  if(run.x>=-2.28){
   const litres=run.litres??5;
   run.delivered=true;run.stop=2.3;s.foam=+(s.foam+litres).toFixed(2);
   if(s.foamOffer){s.foamOffer.state='done';s.foamOffer.doneAt=s.clock}
   scheduleFoam();note(friendName()+' · '+(s.foamOffer?foamStatus(s.foamOffer):words('Пена в боксе','Foam delivered'))+' · '+litres+words(' л',' L'));sync()
  }
 }else{
  const blocked=run.x<0&&auto.visible&&Math.abs(auto.position.x)<2.4&&auto.position.z>1.8&&auto.position.z<6.9;
  if(!blocked)run.x+=dt*4.6
 }
 courier.visible=run.x<36;
 courier.position.set(run.x,0,4.8-1.09*Math.max(0,1-Math.abs(run.x+2.28)/4.2));
 rider.hero.rotation.y=run.stop>0?.55:0;
 for(const wheel of wheels14)wheel.rotation.x+=(run.x-before)/.158;
 if(!courier.visible){delete s.foamRun;save()}
}

mergeFixed(courier,[rider.hero,...wheels14],true);

// The ends of the street share the apartment textures and day/night cycle.
const flues=[],steam14=group(scene);
steam14.visible=false;
for(const side of [-1,1]){
 const edge=side<0?-17:33;
 const row=group(scene,edge,0,-4);
 row.rotation.y=-side*Math.PI/2;
 for(let i=0;i<3;i++){
  const h=[19,24,17][i],z=-10+20*i;
  const face=new T.Mesh(new T.PlaneGeometry(20.3,h),facadeMaterials[i+(side<0?2:6)]);
  face.position.set(edge+side*(17+i%2),h/2,z);
  face.rotation.y=row.rotation.y;scene.add(face)
 }
 // Boiler house at one end, rail freight depot at the other.
 const wall=side<0?0x9a5945:0x42637b;
 obj(row,wall,0,3,-8,16,6.2,9);
 obj(row,0xd3e4ef,0,6.17,-8,16.5,.24,9.5);
 for(let i=-3;i<=3;i++){
  obj(row,0x263344,i*2,3.8,-3.44,1.81,2.77,.16);
  for(let k=0;k<4;k++)strip(row,(i+2*k)%3?0xffba70:0x4c6882,i*2+(k%2-.5)*.84,3.21+Math.floor(k/2)*1.24,-3.33,.75,1.12,.04);
  obj(row,wall,i*2+1,3,-3.3,.24,6,.47)
 }
 if(side<0){
  for(const x of [-4,1]){
   const h=x<0?17:14;
   for(let j=0;j<7;j++)cyl(row,j%2?0xf8e8d2:0xc55240,x,6+(j+.5)*h/7,-8,1.1-.075*j,h/7);
   cyl(row,dark,x,6+h,-8,.81,.38);
   strip(row,0xff4639,x,h+6.32,-7.5,.18,.27,.15);
   flues.push([edge-8,h+6,-4-x])
  }
 }else{
  for(const x of [-4,0,4]){
   cyl(row,0x9ca5b5,x,8.5,-8,1.72,6);
   obj(row,0xe6edf7,x,12,-8,1.84,1,1.84,pineCone);
   cyl(row,0xcf633b,x,10,-8,1.75,.65)
  }
  obj(row,metal,0,12.9,-8,11,.36,.6);
  for(const x of [-4,0,4])cyl(row,metal,x,12.4,-8,.21,1)
 }
 // Snow-capped fence and district heating pipes beside the tunnels.
 const shift=-side;
 for(let i=-4;i<=4;i++){
  if(i===side*4)continue;
  obj(row,i%2?0x435b6c:0x526879,i*2,1,-.38,1.96,2.16,.22);
  for(let j=-2;j<=2;j++)obj(row,0x344961,i*2+j*.39,1,-.24,.037,2,.08)
 }
 obj(row,0xe6f4ff,shift,2.1,-.34,16,.116,.42);
 for(let i=0;i<2;i++){
  cyl(row,i?0xc5794e:0x788798,shift,2.7+.42*i,-1,.18,16).rotation.z=Math.PI/2;
  for(let x=shift-7;x<=shift+7;x+=3.5)cyl(row,dark,x,2.7+.42*i,-1,.21,.21).rotation.z=Math.PI/2
 }
 for(let x=shift-7;x<=shift+7;x+=3.5)obj(row,metal,x,1.69,-1.23,.15,3.52,.23);
 obj(row,0xb6c8dd,shift,.03,.13,16,.51,.73);
 sign(row,side<0?'ТЭЦ   /   07':'ДЕПО   /   04',0,1.28,-.145,3.2,.69,'#1c3143','#ffcf80');
 mergeFixed(row,[],true)
}
const steamMat=new T.MeshBasicMaterial({color:0xe5edff,opacity:.18,transparent:true,depthWrite:false});
for(let i=0;i<12;i++)obj(steam14,white,0,0,0,1,1,1,bauble).material=steamMat;
function districtView(t){
 steam14.visible=s.x<10&&s.quality!=='low';
 if(!steam14.visible)return;
 steam14.children.forEach((v,i)=>{
  const [x,y,z]=flues[i%2],u=(t*.00016+i*.081)%1;
  v.position.set(x+u*u*5,y+u*6,z+u*1.6);
  v.scale.setScalar((.54+u*1.4)*Math.min(1,u*10,(1-u)*5))
 })
}

// Painted sunset and a bench in the recess beside the pickup point.
function winterMural(){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=480;
 const c=canvas.getContext('2d');
 c.fillStyle='#192e52';c.fillRect(0,0,768,480);
 const disc=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 for(let i=0;i<77;i++)disc(i*113%768,i*i*7%236,1+i%3,'#bdecfc');
 disc(450,201,156,'#ffa47a');
 for(let i=0;i<7;i++){c.fillStyle='#192e52';c.fillRect(285,204+17*i,330,3+i)}
 for(const [color,y,peaks] of [['#8a7dbc',272,[0,160,40,89,6,134,30]],['#426597',320,[70,19,4,50,109,0,93]],['#193454',361,[32,84,7,0,60,8,105]]]){
  c.beginPath();c.moveTo(0,480);peaks.forEach((h,i)=>c.lineTo(i*128,y-h));c.lineTo(768,480);c.fillStyle=color;c.fill()
 }
 for(let i=0;i<30;i++){
  const x=i*27,h=38+(i*53)%77+Math.abs(x-380)*.29;
  c.fillStyle='#0f2239';
  for(let j=0;j<3;j++){c.beginPath();c.moveTo(x,391-h+j*h*.23);c.lineTo(x-25-j*5,388-h*.52+j*h*.29);c.lineTo(x+25+j*5,388-h*.52+j*h*.29);c.fill()}
  c.fillRect(x-4,350,8,130)
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(4.96,3.1),new T.MeshBasicMaterial({map}))
}
const nook=group(scene,6,0,16.02);nook.rotation.y=Math.PI;
const painting=winterMural();painting.position.set(0,1.71,-1.3);nook.add(painting);
for(const j of [-1,1]){
 obj(nook,metal,j*1.16,.27,0,.13,.54,.69);
 obj(nook,metal,j*1.16,.72,-.34,.12,.87,.084);
 obj(nook,dark,j*2.35,.27,0,1.12,.58,1.04);
 obj(nook,0xecf4ff,j*2.35,.59,0,1.15,.12,1.07);
 for(let i=0;i<3;i++){
  const r=.81-i*.17;
  obj(nook,0x1c6356,j*2.35,1.1+i*.54,0,r,1.49,r,pineCone);
  obj(nook,0xf1f6fc,j*2.35,1.26+i*.54,0,r*.91,1.33,r*.91,pineCone)
 }
}
for(let i=0;i<4;i++){
 obj(nook,0xbe7953,0,.53,.27-.18*i,3.27,.09,.16);
 obj(nook,0xb36a48,0,.66+i*.157,-.29,3.27,.129,.072)
}
for(let i=-9;i<=9;i++){
 const y=3.12+i*i*.008;
 cyl(nook,dark,i*.3,(4+y)/2,-1,.011,4-y);
 strip(nook,i%2?0xffc56c:0xfff0bc,i*.3,y,-1,.077,.11,.077,bauble)
}
mergeFixed(nook,[painting],true);
