'use strict';
// The passage opposite unit 01 opens onto a second courtyard.
const yard=group(scene),pickup=group(yard,0,0,20.15);
obj(yard,0xa0abb1,0,-.076,18,6,.16,7);
obj(pickup,0x535271,0,1.94,.45,6,3.88,1.1);
obj(pickup,0x512999,0,1.4,-.14,5.95,2.77,.16);
obj(pickup,0x293152,0,1.79,-.26,4.36,1.57,.14);
obj(pickup,white,0,1.012,-.39,4.7,.1,.54);
sign(pickup,'05    /    ПВЗ   ЗОНЗОН',0,3.1,-.38,5.6,.79,'#6b46df','#fff').rotation.y=Math.PI;
for(let i=0;i<6;i++){
 const x=(i-2.5)*.622;
 obj(pickup,0xd5a36d,x,1.33,-.43,.57,.53,.42);
 obj(pickup,0x8871e4,x,1.33,-.65,.094,.54,.016)
}
for(const j of [-1,1]){
 obj(pickup,0x746e8f,j*3,1.42,-.8,.24,2.84,2.7);
 obj(pickup,0xffcb70,j*2.52,1.65,-.27,.09,2.41,.054).material.emissive.setHex(0xf4af56)
}
const extraPieces=[group(rooms[0].inside,-2.62,2.29,-5.43),group(nails,0,2.05,-3.76),group(gym,0,3.69,-1.11)];
function syncExtras(){extraPieces.forEach((g,i)=>g.visible=!!s.extras[['tools','mirror','disco'][i]])}
const [rack,mirror,globe]=extraPieces;
obj(rack,dark,0,0,0,1.44,1.18,.12);
for(let n=-2;n<=2;n++){
 const x=n*.252;
 obj(rack,white,x,0,.1,.049,.65,.045);
 obj(rack,red,x,-.217,.1,.088,.32,.073);
 obj(rack,white,x,.323,.106,1,1,1,new T.TorusGeometry(.074,.023,6,16))
}
obj(mirror,0xb7dbee,0,0,0,1.88,.75,.115);
for(let n=-4;n<=4;n++)for(const j of [-1,1])cyl(mirror,0xffe6c1,n*.231,.365*j,.081,.055,.054).rotation.x=Math.PI/2;
cyl(globe,white,0,.359,0,.014,.61);
obj(globe,0xabbffe,0,0,0,.34,.34,.34,new T.IcosahedronGeometry(1,2)).material=new T.MeshStandardMaterial({color:0xafbaff,metalness:.48,roughness:.18,flatShading:true});
for(let i=0;i<7;i++)obj(globe,i%2?pink:0x84f5ed,0,0,0,1,1,1,new T.TorusGeometry(.344,.009,4,36)).rotation.y=i*Math.PI/7;
// One texture per apartment facade instead of a mesh for every window.
const blocks=[];
for(let side of [-1,1])for(let n=0;n<5;n++){
 const h=22+((n+side+6)%3)*4,x=-38+23*n,z=side*(side>0?32:22)-Math.cos(n)*1.5;
 const cv=document.createElement('canvas');const factor=coarsePointer?.5:.8;cv.width=720*factor;cv.height=920*factor;
 cv.getContext('2d').scale(factor,factor);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(22.5,h),new T.MeshBasicMaterial({map}));
 face.position.set(x,h/2,z);face.rotation.y=side>0?Math.PI:0;scene.add(face);
 obj(yard,0x898c95,x,h/2,z+side*3.1,22.48,h,6);
 obj(yard,0xe3eef4,x,h,z+side*3,22.64,.25,6.12);
 const windows=Array.from({length:90},()=>[Math.random(),Math.random(),Math.random()]);
 blocks.push(t=>{
  const c=cv.getContext('2d'),night=t>=0;
  c.fillStyle=night?'#323b54':['#bac2c8','#c6b8ad','#adb8be'][n%3];c.fillRect(0,0,720,920);
  for(let k=0;k<90;k++){
   const x=k%9*80,y=Math.floor(k/9)*92;
   const [threshold,hue,phase]=windows[k],lit=night&&threshold<.51+.16*Math.sin(phase*14+t*.9);
   c.strokeStyle=night?'#242c42':'#939ba4';c.strokeRect(x,y,80,92);
   c.fillStyle=night?'#21283a':'#e5e6e1';c.fillRect(x+12,y+16,56,54);
   c.fillStyle=lit?(hue<.108?'#b57cff':hue<.41?'#fff5c3':'#ffb769'):night?'#152036':'#60738a';
   c.fillRect(x+15,y+19,50,48);
   c.fillStyle='#19294099';c.fillRect(x+43,y+19,3,48);c.fillRect(x+15,y+31,50,2);
   if(k%3===0){c.fillStyle=night?'#495067':'#e2d8ca';c.fillRect(x+3,y+57,74,25);c.fillStyle='#18223455';c.fillRect(x+3,y+82,74,6)}
  }
  map.needsUpdate=true
 })
}
let blockTime=-2;
function cityLights(){
 const hour=s.clock%1440/60,slot=hour<6||hour>=18?Math.floor(hour*2):-1;
 if(blockTime===slot)return;
 blockTime=slot;blocks.forEach(draw=>draw(slot))
}
cityLights();
const winterTree=group(yard,20.57,0,3.01);
const bauble=new T.SphereGeometry(1,10,7);
const bulbs9=[0xffbd36,0xfc526d,0x7bdeee,0xebdcff].map(color=>new T.MeshBasicMaterial({color}));
cyl(winterTree,0x755141,0,.51,0,.16,1.02);
for(let i=0;i<4;i++){
 const w=1.19-.199*i,y=1.38+i*.63;
 obj(winterTree,0x155851,0,y,0,w,1.92,w,new T.ConeGeometry(1,1,16));
 obj(winterTree,0xf2f9fa,0,y+.176,0,w*.9,1.66,w*.9,new T.ConeGeometry(1,1,16));
 for(let k=0;k<11;k++){
  const t=k*.571+i;
  obj(winterTree,white,Math.cos(t)*w*.95,y-.77,Math.sin(t)*w*.95,.075,.09,.075,bauble).material=bulbs9[(k+i)%4]
 }
}
for(let j=0;j<5;j++)obj(winterTree,gold,0,4.3,0,.085,.58,.087).rotation.z=j*Math.PI/5;
for(let i=0;i<3;i++){
 obj(yard,0xeef7ff,8*i,4.57,-2,7.99,.115,7.84);
 for(let k=0;k<=24;k++){
  const y=4.23-Math.sin(k*Math.PI/12)**2*.27;
  obj(yard,white,8*i+(k-12)*.31,y,2.24,.056,.091,.056,bauble).material=bulbs9[(k+i)%4]
 }
}
for(let i=0;i<22;i++){
 const x=i*2.2-15;
 if(Math.abs(x-12)>2.5&&Math.abs(x-3)>5)obj(yard,0xf2f6ff,x,.033,11.86,1.34,.145+rand()*.16,.226,bauble)
}
// Leave the pedestrian crossing and garage driveways clear.
for(const x of [-14,-11,-8,-4,4,20,23,26,29]){
 for(let i=-1;i<=1;i++)obj(yard,0xeaf5ff,x+i*.68,.03,5.51+.08*i,.82,.16+.14*(1-Math.abs(i)),.31,bauble)
}
obj(pickup,0xeaf5ff,0,3.94,.45,6.12,.15,1.22);
for(const o of [winterTree,yard,pickup,...extraPieces]){
 o.traverse(m=>m.castShadow=false)
}
mergeFixed(yard,[]);
// A half-court with a physical ball, rim and backboard.
const court=group(scene,-10,0,-2.54),basket={x:-10,z:-6.31,y:3.05,r:.243};
obj(court,0x255867,0,-.056,0,11.6,.124,10.66);
obj(court,0xb45642,0,.015,-2.58,4.21,.014,4.98);
for(let side of [-1,1]){
 obj(court,white,5.25*side,.026,0,.062,.015,9.95);
 obj(court,white,0,.026,4.94*side,10.5,.015,.062);
 obj(court,white,2.1*side,.026,-2.51,.068,.015,4.92)
}
for(let [z,r] of [[-.055,1.64],[-3.72,4.56]]){
 obj(court,white,0,.035,z,1,1,1,new T.TorusGeometry(r,.034,5,72,z< -1?Math.PI:Math.PI*2)).rotation.x=Math.PI/2
}
obj(court,white,0,.027,-.06,4.26,.014,.068);
obj(court,metal,0,1.87,-4.64,.168,3.75,.168);
obj(court,white,0,3.53,-4.14,1.84,1.14,.097);
for(const j of [-1,1]){
 obj(court,red,.344*j,3.36,-4.076,.042,.472,.022);
 obj(court,red,0,3.36+.227*j,-4.076,.729,.042,.022)
}
obj(court,red,0,3.05,-4.031,.15,.045,.184);
obj(court,0xff5620,0,3.05,-3.77,1,1,1,new T.TorusGeometry(.243,.024,8,36)).rotation.x=Math.PI/2;
const net=group(court,0,3.05,-3.77);
for(let i=0;i<14;i++){
 const a=i*Math.PI/7;
 for(let j of [-1,1]){
  const pts=[0,.5,1].map(t=>new T.Vector3((.239-t*.086)*Math.sin(a+t*j*.93),-.398*t,(.239-t*.086)*Math.cos(a+t*j*.93)));
  obj(net,white,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(pts),5,.006,4))
 }
}
for(let i=-5;i<=5;i++)cyl(court,metal,i,1.62,-5.217,.039,3.24);
for(let k=0;k<10;k++)obj(court,metal,0,k*.34+.13,-5.216,11.5,.02,.02);
sign(court,'BOLT  /  STREETBALL',-3.31,2.23,-5.135,3.22,.55);
mergeFixed(net);mergeFixed(court,[net]);
const ball=group(scene),shot={mode:'idle',time:0,v:new T.Vector3(),score:false,flash:0};
obj(ball,0xdd632b,0,0,0,.121,.121,.121,new T.SphereGeometry(1,24,16));
for(let i of [0,1,2])obj(ball,0x271f23,0,0,0,1,1,1,new T.TorusGeometry(.121,.0038,4,36)).rotation.set(i===1?1.57:0,i===2?1.57:0,0);
ball.traverse(o=>o.castShadow=false);ball.position.set(-10,.155,.86);
function onCourt(x=s.x,z=s.z){return x< -4.55&&x> -15.6&&z<2.6}
function courtAction(x,z){
 if(!onCourt(x,z))return null;
 if(carrying()||s.parcel)return ['Сначала отнеси коробку в гараж'];
 if(shot.mode==='flying')return [shot.score?'Попадание!':'Бросок…'];
 if(shot.mode==='aim')return ['Наведи прицел на кольцо · бросай в зелёной зоне','Бросить',shootBall];
 if(shot.mode==='held')return ['Баскетбол · '+s.baskets+'/'+s.shots,'Прицелиться',()=>{shot.mode='aim';shot.time=0;updatePower()}];
 return ['Баскетбол · '+s.baskets+'/'+s.shots,'Взять мяч',()=>{shot.mode='held'}]
}
function updatePower(){
 shot.power=.5-.5*Math.cos(shot.time*3.36);
 $('power').style.setProperty('--shot',shot.power*100+'%')
}
function shootBall(){
 const dist=Math.max(.65,Math.hypot(s.x-basket.x,s.z-basket.z)),time=.94+.066*dist;
 const speed=dist/time*(1+(shot.power-.5)*.17);
 ball.position.set(s.x,1.7,s.z);
 shot.v.set(-Math.sin(s.yaw)*speed,(basket.y-1.7)/time+4.905*time,-Math.cos(s.yaw)*speed);
 shot.mode='flying';shot.time=0;shot.score=false;s.shots++;save()
}
function courtTick(dt){
 if(!onCourt()&&shot.mode!=='flying'){shot.mode='idle';ball.position.set(-10,.154,.86)}
 $('power').hidden=shot.mode!=='aim';
 if(shot.mode==='aim'){shot.time+=dt;updatePower()}
 const p=ball.position,v=shot.v;
 if(shot.mode==='held'||shot.mode==='aim'){
  const c=Math.cos(s.yaw),d=Math.sin(s.yaw);
  p.set(s.x+.244*c-.51*d,1.396,s.z-.51*c-.244*d)
 }
 shot.flash=Math.max(0,shot.flash-dt);net.scale.y=1+.45*Math.sin(shot.flash*9);
 if(shot.mode!=='flying')return;
 shot.time+=dt;ball.rotation.x-=dt*7;
 while(dt>0){
  const step=Math.min(dt,.006);dt-=step;
  const before=p.y;
  p.x+=v.x*step;p.z+=v.z*step;p.y+=v.y*step-4.905*step*step;v.y-=9.81*step;
  const dx=p.x-basket.x,dz=p.z-basket.z,r=Math.hypot(dx,dz)||.001,dy=p.y-basket.y;
  if(before>=basket.y&&dy<0&&r<.139&&!shot.score){
   shot.score=true;s.baskets++;shot.flash=.34;toast('Попадание!');save()
  }
  if(p.z< -6.507&&v.z<0&&Math.abs(dx)<1.02&&p.y>2.91&&p.y<4.2){p.z=-6.507;v.z*=-.61}
  const gap=r-basket.r,len=Math.hypot(gap,dy)||.001;
  if(len<.145){
   const nx=dx/r*gap/len,ny=dy/len,nz=dz/r*gap/len,k=v.x*nx+v.y*ny+v.z*nz;
   if(k<0){v.x-=1.59*k*nx;v.y-=1.59*k*ny;v.z-=1.59*k*nz}
  }
  if(p.y<.151){p.y=.151;v.y=Math.abs(v.y)*.64;v.x*=.8;v.z*=.8}
  if((p.x< -15.36&&v.x<0)||(p.x> -4.6&&v.x>0))v.x*=-.58;
  if((p.z< -7.52&&v.z<0)||(p.z>2.46&&v.z>0))v.z*=-.58
 }
 if(shot.time>2.45)shot.mode=onCourt()?'held':'idle'
}
function winterTick(dt,now){
 cityLights();courtTick(dt);snowTick(dt,now);
 globe.rotation.y=now*.001;
}
// One point buffer for all flakes. Keep snow outside the roof lines.
const snowGeo=new T.BufferGeometry(),flakes=new T.BufferAttribute(new Float32Array(2300*3),3);
const flurry=new T.Points(snowGeo,new T.PointsMaterial({color:0xffffff,size:.059,transparent:true,opacity:.73,depthWrite:false}));
snowGeo.setAttribute('position',flakes);flurry.frustumCulled=false;scene.add(flurry);
for(let i=0;i<flakes.array?.length;i+=3){
 flakes.array[i]=i%15===0?-14+Math.random()*8:Math.random()*46-16;flakes.array[i+1]=Math.random()*12;
 flakes.array[i+2]=i%15===0?-5+Math.random()*7.4:2.4+Math.random()*14
}
function snowTick(dt,t){
 updateMap();
 if(!flakes.array)return;
 const count=Math.round((s.quality==='low'?340:s.quality==='high'?1150:720)*(1+snowfall));
 snowGeo.setDrawRange(0,count);
 for(let i=0;i<count*3;i+=3){
  flakes.array[i]+=(.55+snowfall)*dt*Math.cos(i+t*.0015);
  flakes.array[i+1]=(flakes.array[i+1]+12-dt*(.86+.5*snowfall+(i%7)*.105))%12
 }
 flakes.needsUpdate=true
}
