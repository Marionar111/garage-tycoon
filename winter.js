'use strict';
// The passage opposite unit 01 opens onto a second courtyard.
const yard=group(scene),pickup=group(yard,0,0,20.15);
obj(yard,0xa0abb1,0,-.076,18,6,.16,7);
// Recessed pickup counter, timber fins and a heated waiting area.
const zzviolet=0x613aec,zzplum=0x231e43,zzoak=0xd79c6b;
const lightBox=new T.MeshBasicMaterial({color:0xffe9ba});
obj(pickup,zzplum,0,1.9,1.92,6,3.8,.26);
obj(pickup,zzplum,0,1.95,.91,6,3.9,1.96);
obj(pickup,0xbfb8d0,0,.005,-1.34,6,.035,3.28);
obj(pickup,zzviolet,0,3.37,-.34,6.1,1.06,5.48);
obj(pickup,zzplum,0,2.83,-1.44,6.32,.19,3.2);
obj(pickup,0xe8f5ff,0,2.95,-1.57,6.42,.09,3.06);
obj(pickup,white,0,2.72,-2.87,5.86,.055,.082).material=lightBox;
sign(pickup,'ZonZon',.94,3.44,-3.1,3.38,.83,'#6039ed','#ffffff').rotation.y=Math.PI;
sign(pickup,'ПВЗ  05',-1.92,3.44,-3.1,1.47,.53,'#caff69','#282144').rotation.y=Math.PI;
for(const j of [-1,1]){
 obj(pickup,zzviolet,j*2.83,1.39,-1.22,.37,2.78,2.51);
 for(let k=0;k<8;k++)obj(pickup,zzoak,j*2.62,1.39,-.18-k*.3,.09,2.76,.10);
 obj(pickup,white,j*2.82,1.43,-2.49,.045,2.4,.03).material=lightBox;
 obj(pickup,zzplum,j*2.14,1.32,-.64,.94,2.62,1.08);
 for(let k=0;k<5;k++){
  const y=k*.49+.11;
  obj(pickup,zzoak,j*2.14,y,-1.19,.94,.045,.36);
  for(const n of [-1,1]){
   const x=j*2.14+.217*n,h=.24+.055*((k+n+2)%3);
   obj(pickup,k%3?0xb87a4c:0xedbf8f,x,y+h/2+.03,-1.14,.4,h,.4);
   obj(pickup,white,x,y+.17,-1.35,.17,.1,.015);
   obj(pickup,zzviolet,x+.116,y+h/2+.03,-1.349,.043,h,.013)
  }
 }
}
obj(pickup,0xffd998,0,1.47,-.099,3.34,2.56,.04).material=lightBox;
obj(pickup,zzplum,0,.48,-1.36,3.32,.96,.6);
for(let i=-16;i<=16;i++)obj(pickup,zzoak,i*.098,.52,-1.673,.071,.86,.04);
obj(pickup,white,0,1.03,-1.37,3.42,.12,.87);
obj(pickup,zzviolet,.43,.57,-1.71,1.29,.49,.05);
sign(pickup,'ВЫДАЧА',.43,.57,-1.74,1.26,.46,'#6039ed').rotation.y=Math.PI;
obj(pickup,dark,-.89,1.22,-1.29,.14,.27,.12);
obj(pickup,zzplum,-.89,1.42,-1.31,.66,.42,.07).rotation.x=.14;
obj(pickup,zzoak,.92,1.28,-1.41,.59,.38,.53);
obj(pickup,zzviolet,.92,1.28,-1.41,.11,.39,.54);
const clerk=person(.05,zzviolet);
clerk.hero.position.set(.05,.15,19.5);clerk.hero.rotation.y=Math.PI;

const counterLamp=new T.PointLight(0xffdfb1,4.2,4.6);
counterLamp.position.set(0,2.38,17.92);scene.add(counterLamp);
obj(pickup,zzplum,0,.031,-2.46,3.38,.014,1.17);
for(let i=-7;i<=7;i++)obj(pickup,0x524e70,0,.043,-2.46+i*.069,3.28,.01,.024);
for(const j of [-1,1]){
 const x=j*3.48;
 obj(yard,zzplum,x,.28,17.92,.82,.56,.82);
 for(let k=0;k<3;k++){
  const r=.62-k*.116;
  obj(yard,0x1b5b54,x,1.02+k*.39,17.92,r,1.19,r,new T.ConeGeometry(1,1,12));
  obj(yard,0xf5faff,x,1.14+k*.39,17.92,r*.9,1.1,r*.9,new T.ConeGeometry(1,1,12))
 }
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
const blocks=[],facadeMaterials=[];
for(let side of [-1,1])for(let n=0;n<5;n++){
 const h=22+((n+side+6)%3)*4,x=-38+23*n,z=side*(side>0?32:22)-Math.cos(n)*1.5;
 const cv=document.createElement('canvas');const factor=coarsePointer?.5:.8;cv.width=720*factor;cv.height=920*factor;
 cv.getContext('2d').scale(factor,factor);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 const face=new T.Mesh(new T.PlaneGeometry(22.5,h),new T.MeshBasicMaterial({map}));
 face.position.set(x,h/2,z);face.rotation.y=side>0?Math.PI:0;scene.add(face);facadeMaterials.push(face.material);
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
let blockTime=-2,nextBlock=0;
function cityLights(){
 const hour=s.clock%1440/60,slot=hour<6||hour>=18?Math.floor(hour*2):-1;
 if(blockTime!==slot){blockTime=slot;nextBlock=0}
 if(nextBlock<blocks.length)blocks[nextBlock++](slot)
}
for(let i=0;i<blocks.length;i++)cityLights();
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
obj(pickup,0xeaf5ff,0,3.94,-.34,6.16,.15,5.65);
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
const aimMaterial=new T.MeshBasicMaterial({color:0x79ffd8});
const arc=Array.from({length:13},()=>{
 const dot=obj(scene,white,0,0,0,.049,.049,.049,bauble);
 dot.material=aimMaterial;dot.visible=dot.castShadow=dot.receiveShadow=false;
 return dot
});
function rangeToRim(){return Math.hypot(s.x-basket.x,s.z-basket.z)}
function courtAction(x,z){
 if(!onCourt(x,z))return null;

 if(shot.mode==='flying'||shot.mode==='return')return [shot.score?'Попадание!':'Бросок…'];
 if(s.duel?.turn||s.duel&&rival.walk.length)return [scoreLine()+' · '+rival.persona.name];
 const playing=roundPrompt();if(playing)return playing;
 if(!s.duel&&!district.round&&shot.mode==='idle'&&x> -7)return null;
 if(shot.mode==='idle')return [s.duel?scoreLine():'Баскетбол · '+s.baskets+'/'+s.shots,'Взять мяч',()=>{shot.mode='held';shot.streak=0}];
 if(z<basket.z+.9||rangeToRim()<1.8)return ['Отойди от кольца'];
 const line=s.duel?scoreLine():rangeToRim().toFixed(1)+' м · '+s.baskets+'/'+s.shots+(shot.streak?' · ×'+shot.streak:'');
 if(shot.mode==='aim')return [line,'Отпусти в зелёной зоне',chargeShot];
 return [line,touchInput.active?'Удерживай для броска':'Удерживай E',chargeShot]
}
function chargeShot(input='button'){
 if(shot.mode!=='held'||courtAction(s.x,s.z)?.[2]!==chargeShot)return;
 shot.mode='aim';shot.time=0;shot.input=input;shot.power=0;
 shot.duration=.55+rangeToRim()*.036;
 shot.startYaw=s.yaw;shot.startPitch=s.pitch
}
function releaseShot(input,cancel=false){
 if(shot.mode!=='aim'||shot.input!==input)return;
 if(cancel||!play()||shot.time<.12){shot.mode='held';return}
 shootBall()
}
function solveShot(){
 // Release above the right hand, with the same origin for the guide and the ball.
 const yaw=Math.atan2(s.x-basket.x,s.z-basket.z);
 const x=s.x+.31*Math.cos(yaw)-.52*Math.sin(yaw);
 const z=s.z-.31*Math.sin(yaw)-.52*Math.cos(yaw);
 const dist=Math.hypot(x-basket.x,z-basket.z),time=.83+.076*dist;
 const error=shot.power-.5,miss=Math.sign(error)*Math.max(0,Math.abs(error)-.09);
 const height=1.86+freeJump.y,factor=(1+miss*.9)/time;
 shot.v.set((basket.x-x)*factor,(basket.y-height)/time+4.905*time,(basket.z-z)*factor);
 return {x,z,time,height}
}
function updatePower(){
 shot.power=Math.min(1,shot.time/(2*shot.duration));
 $('power').style.setProperty('--shot',shot.power*100+'%');
 const aim=Math.atan2(s.x-basket.x,s.z-basket.z),diff=aim-shot.startYaw;
 const w=Math.min(1,shot.time/.32),smooth=w*w*(3-2*w);
 s.yaw=shot.startYaw+Math.atan2(Math.sin(diff),Math.cos(diff))*smooth;
 s.pitch=shot.startPitch+(Math.atan2(2.74,rangeToRim())-shot.startPitch)*smooth;
 const {x,z,time,height}=solveShot(),v=shot.v;
 arc.forEach((dot,i)=>{
  const t=(i+1)*time/arc.length;
  dot.position.set(x+v.x*t,height+v.y*t-4.905*t*t,z+v.z*t);
  dot.visible=true
 })
}
function shootBall(){
 const {x,z,height}=solveShot();
 markShot();ball.position.set(x,height,z);
 shot.mode='flying';shot.time=0;shot.score=false;s.shots++;save()
}
function ballSound(hz){
 if(!s.music||!audioCtx||audioCtx.state!=='running')return;
 const o=audioCtx.createOscillator(),gain=audioCtx.createGain(),t=audioCtx.currentTime;
 o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*.36,t+.12);
 gain.gain.setValueAtTime(s.music*.002,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.16);
 o.connect(gain);gain.connect(audioCtx.destination);o.start();o.stop(t+.17)
}
function advanceBall(p,v,dt){
 let made=false;ball.rotation.x-=dt*7;
 while(dt>0){
  const step=Math.min(dt,.006);dt-=step;
  const before=p.y;
  p.x+=v.x*step;p.z+=v.z*step;p.y+=v.y*step-4.905*step*step;v.y-=9.81*step;
  const dx=p.x-basket.x,dz=p.z-basket.z,r=Math.hypot(dx,dz)||.001,dy=p.y-basket.y;
  if(before>=basket.y&&dy<0){
   const f=(before-basket.y)/(before-p.y);
   const crossX=dx-v.x*step*(1-f),crossZ=dz-v.z*step*(1-f);
   if(Math.hypot(crossX,crossZ)<.139)made=true
  }
  if(p.z< -6.507&&v.z<0&&Math.abs(dx)<1.02&&p.y>2.91&&p.y<4.2){p.z=-6.507;v.z*=-.61}
  const gap=r-basket.r,len=Math.hypot(gap,dy)||.001;
  if(len<.145){
   const nx=dx/r*gap/len,ny=dy/len,nz=dz/r*gap/len,k=v.x*nx+v.y*ny+v.z*nz;
   if(k<0){v.x-=1.59*k*nx;v.y-=1.59*k*ny;v.z-=1.59*k*nz}
  }
  if(p.y<.151){if(v.y< -1.5)ballSound(155);p.y=.151;v.y=Math.abs(v.y)*.64;v.x*=.8;v.z*=.8}
  if((p.x< -15.36&&v.x<0)||(p.x> -4.6&&v.x>0))v.x*=-.58;
  if((p.z< -7.52&&v.z<0)||(p.z>2.46&&v.z>0))v.z*=-.58
 }
 return made
}
function courtTick(dt){
 if(s.duel?.turn){rivalThrow(dt);return}
 if(!onCourt()&&shot.mode!=='flying'){shot.mode='idle';ball.position.set(-10,.154,.86)}
 if(shot.mode!=='aim'&&arc[0].visible)arc.forEach(dot=>dot.visible=false);
 $('power').hidden=shot.mode!=='aim';
 if(shot.mode==='aim'){shot.time+=dt;updatePower()}
 const p=ball.position,v=shot.v;
 if(shot.mode==='held'||shot.mode==='aim'){
  const c=Math.cos(s.yaw),d=Math.sin(s.yaw);
  const lift=shot.mode==='aim'?Math.min(1,shot.time/.3):0;
  p.set(s.x+(.244+.066*lift)*c-.51*d,1.396+lift*.35+freeJump.y,s.z-.51*c-(.244+.066*lift)*d)
 }
 shot.flash=Math.max(0,shot.flash-dt);net.scale.y=1+.45*Math.sin(shot.flash*9);
 if(shot.mode==='return'){
  shot.time+=dt;
  const u=Math.min(1,shot.time/.5),a=shot.from,c=Math.cos(s.yaw),d=Math.sin(s.yaw);
  p.set(a.x*(1-u)+(s.x+.244*c-.51*d)*u,a.y*(1-u)+1.396*u+2*u*(1-u),a.z*(1-u)+(s.z-.51*c-.244*d)*u);
  if(u>=1)shot.mode='held';
  return
 }
 if(shot.mode!=='flying')return;
 shot.time+=dt;if(advanceBall(p,v,dt)&&!shot.score){
  shot.score=true;s.baskets++;shot.streak++;ballSound(1120);shot.flash=.34;toast('Попадание!');basketLanded();save()
 }
 if(shot.time>2.25){
  if(s.duel){shot.from={x:p.x,y:p.y,z:p.z};nextTurn();return}
  if(!shot.score){shot.streak=0;if(onCourt())toast(shot.power<.5?'Недолёт':'Перелёт')}
  shot.from={x:p.x,y:p.y,z:p.z};shot.time=0;shot.mode=onCourt()?'return':'idle'
 }
}
function winterTick(dt,now){
 cityLights();rivalTick(dt,now);courtTick(dt);snowTick(dt,now);
 clerk.hero.rotation.y=Math.PI+Math.max(-.55,Math.min(.55,-s.x*.3));
 clerk.limbs[1].rotation.z=atCounter()&&s.z>14?-2.25+.23*Math.sin(now*.006):-.18;
 moodTick()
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
let gust=0;
function snowTick(dt,t){
 gust+=((s.blizzard?1:0)-gust)*(1-Math.exp(-dt/3));
 flurry.material.size=.059+.042*gust;
 updateMap();
 if(!flakes.array)return;
 const count=Math.round((s.quality==='low'?340:s.quality==='high'?1150:720)*(1+snowfall));
 snowGeo.setDrawRange(0,count);
 for(let i=0;i<count*3;i+=3){
  flakes.array[i]+=dt*((.55+snowfall)*Math.cos(i+t*.0015)+gust*(6+2*Math.sin(t*.003)));
  if(flakes.array[i+2]<2.4){
   if(flakes.array[i]>-5.3)flakes.array[i]=-14.9;
   if(flakes.array[i]<-15.1)flakes.array[i]=-5.5
  }else if(flakes.array[i]>36)flakes.array[i]-=55;
  flakes.array[i+1]=(flakes.array[i+1]+12-dt*(.86+.5*snowfall+(i%7)*.105))%12
 }
 flakes.needsUpdate=true
}

// A single dome shades the horizon. Light pools share one small falloff texture.
const skyUniforms={horizon:{value:scene.background},daylight:{value:1},haze:{value:0}};
const dome=new T.Mesh(new T.SphereGeometry(76,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 uniform vec3 horizon;uniform float daylight,haze;varying vec3 ray;
 void main(){
  vec3 d=normalize(ray);
  float altitude=max(0.,d.y);
  vec3 top=mix(vec3(.006,.009,.045),vec3(.076,.29,.62),daylight);
  vec3 c=mix(horizon,top,smoothstep(.0,.68,altitude)*(1.-.6*haze));
  vec3 sunDir=normalize(vec3(-.69,.13+.38*daylight,.72));
  float glow=max(0.,dot(d,sunDir));
  c+=vec3(1.,.72,.41)*daylight*(1.-haze)*(.38*pow(glow,12.)+1.6*pow(glow,480.));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
}));
dome.renderOrder=-10;scene.add(dome);
const nightPool=new T.MeshBasicMaterial({color:0xffb965,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
function streetSurfaces(){
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
 if(!ctx.createRadialGradient)return;
 cv.width=cv.height=128;
 const grad=ctx.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,'#fff');grad.addColorStop(.4,'#ffffff90');grad.addColorStop(1,'#ffffff00');
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const falloff=new T.CanvasTexture(cv);
 nightPool.map=falloff;
 flurry.material.map=falloff;
 flurry.material.size=.084;
 flurry.material.opacity=.94;
 const shade=new T.MeshBasicMaterial({map:falloff,color:0x10182c,transparent:true,opacity:.58,depthWrite:false});
 function pool(x,z,w,d,mat,y=.017){
  const spot=new T.Mesh(new T.PlaneGeometry(w,d),mat);
  spot.rotation.x=-Math.PI/2;spot.position.set(x,y,z);scene.add(spot)
 }
 for(const x of [-14,-5,21,30])pool(x,6.81,5.4,6.1,nightPool);
 for(const x of [0,8,16]){
  pool(x,2.32,7.4,4.7,nightPool,.043);
  for(const j of [-1,1])pool(x+j*3.54,2.17,2,1.82,shade,.032)
 }
 pool(0,17.7,6.8,5.4,nightPool,.064);

 const road=document.createElement('canvas');road.width=512;road.height=256;
 const c=road.getContext('2d');
 c.fillStyle='#414957';c.fillRect(0,0,512,256);
 for(const y of [0,255]){
  for(let n=0;n<27;n++){
   c.fillStyle='rgba(195,212,222,'+(.065+Math.random()*.09)+')';
   c.fillRect(0,y===0?n:y-n,512,1)
  }
 }
 for(const y of [33,95,161,223]){
  c.fillStyle='#17203326';c.fillRect(0,y-6,512,12)
 }
 for(let i=0;i<22000;i++){
  c.fillStyle=i%3?'#d7eaff14':'#121b3033';
  c.fillRect(Math.random()*512,Math.random()*256,1+Math.random()*2,1)
 }
 const map=new T.CanvasTexture(road);map.wrapS=T.RepeatWrapping;map.repeat.x=9;map.colorSpace=T.SRGBColorSpace;
 asphalt.material=new T.MeshStandardMaterial({map,roughness:.72})
}
streetSurfaces();
// Fixed sky directions, irregular brightness and colour. A single batch follows the camera.
function winterStars(){
 const xyz=[],light=[];
 let state=18367;
 function noise(){state=state*16807%2147483647;return state/2147483647}
 for(let i=0;i<1950;i++){
  const y=noise(),a=noise()*Math.PI*2,r=Math.sqrt(1-y*y);
  xyz.push(72*r*Math.cos(a),72*y,72*r*Math.sin(a));
  light.push(.065+.87*noise()**5,noise(),a)
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.BufferAttribute(new Float32Array(xyz),3));
 geo.setAttribute('glow',new T.BufferAttribute(new Float32Array(light),3));
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{...skyUniforms,seconds:{value:0},pixelScale:{value:1}},
  vertexShader:`
   attribute vec3 glow;
   uniform float daylight,haze,seconds,pixelScale;
   varying vec3 tint;
   void main(){
    float fade=smoothstep(.08,.51,position.y/72.)*(1.-smoothstep(.0,.48,daylight))*(1.-.98*haze);
    float pulse=.93+.07*sin(seconds*(1.1+glow.y)+glow.z*61.);
    tint=mix(vec3(.64,.79,1.),vec3(1.,.86,.68),glow.y)*fade*pulse*glow.x;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_PointSize=(2.7+glow.x*4.8)*pixelScale;
   }`,
  fragmentShader:`
   varying vec3 tint;
   void main(){
    vec2 p=gl_PointCoord-vec2(.5);float r=dot(p,p);
    gl_FragColor=vec4(tint,exp(-r*72.)+.12*exp(-r*15.));
    #include <colorspace_fragment>
   }`
 });
 const stars=new T.Points(geo,mat);stars.frustumCulled=false;scene.add(stars);
 return stars
}
const starField=winterStars();
function moodTick(){
 dome.position.copy(camera.position);
 const light=T.MathUtils.clamp((skyLight.intensity-.41)/.88,0,1);
 starField.visible=light<.48&&snowfall<.99;
 if(starField.visible){
  starField.position.copy(camera.position);
  starField.material.uniforms.seconds.value=performance.now()*.001;
  starField.material.uniforms.pixelScale.value=Math.max(.82,Math.min(1.7,canvas.height/850))
 }
 skyUniforms.daylight.value=light;skyUniforms.haze.value=snowfall;
 nightPool.opacity=.08+.49*(1-light);
}

// Surface wear is drawn once. Both sidewalks use the same paving pattern.
function paving27(slab){
 const cv=document.createElement('canvas');cv.width=cv.height=512;
 const c=cv.getContext('2d');if(!c.createImageData)return;
 c.fillStyle='#777b80';c.fillRect(0,0,512,512);
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const n=155+Math.floor(Math.random()*11);
  c.fillStyle='rgb('+n+','+(n+5)+','+(n+12)+')';c.fillRect(i*128+1,j*128+1,126,126);
  c.fillStyle='#f6ffff55';c.fillRect(i*128+1,j*128+1,126,1)
 }
 for(let n=0;n<34000;n++){
  c.fillStyle=n%2?'#ffffff23':'#1f263524';
  c.fillRect(Math.random()*512,Math.random()*512,Math.random()*3,1+Math.random())
 }
 for(let k=0;k<8;k++){
  c.beginPath();let x=Math.random()*512,y=128*(1+k%3);
  c.moveTo(x,y);
  for(let n=0;n<7;n++)c.lineTo(x+=Math.random()*13-5,y+=Math.random()*9);
  c.strokeStyle='#31374266';c.stroke()
 }
 const map=new T.CanvasTexture(cv);map.wrapS=map.wrapT=T.RepeatWrapping;
 map.repeat.set(25,slab===6?1.5:.885);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshStandardMaterial({map,roughness:.89})
}
function streetDetails27(){
 const props=group(scene),snow=0xe6f0fb;
 // Metal vents, fuse boxes, drainpipes and icicles on the service side.
 for(let i=0;i<4;i++){
  const x=i===3?26.25:i*8,h=i===3?5.12:4.62,a=i===3?5.55:3.71;
  const z=i===3?2.45:2.55;
  cyl(props,0x697683,x-a,h/2,z,.074,h);
  for(const y of [.42,1.81,3.54])cyl(props,0x344354,x-a,y,z,.091,.072);
  const px=i?x+a-.24:-3.24;
  obj(props,0x394751,px,1.81,z,.54,.75,.19);
  obj(props,0x949997,px,1.81,z+.101,.46,.66,.022);
  for(let j=0;j<4;j++)obj(props,0x343e45,px,1.98+.03*j,z+.12,.29,.012,.02);
  obj(props,gold,px,1.8,z+.12,.18,.15,.02);
  obj(props,dark,px,1.8,z+.133,.032,.119,.01).rotation.z=-.42;
  obj(props,snow,px,2.2,z,.58,.055,.23);
  for(const j of [-1,1])cyl(props,0x48484b,px+j*.1,.85,z,.022,1.28);
  const vent=x-2.27;
  cyl(props,metal,vent,h+.36,.26,.17,1.13);
  cyl(props,dark,vent,h+.86,.26,.21,.073);
  obj(props,snow,vent,h+1,.26,.31,.19,.31,pineCone);
  for(let n=0;n<22;n++){
   const u=n/22,b=2*a+.41;
   if(Math.abs(u-.5)<.32)continue;
   const len=.09+.26*Math.cos(n*4+i)**4;
   obj(props,0xcddeee,x+b*(u-.5),h-.05-len/2,2.3,.04,len,.04,pineCone).rotation.z=Math.PI
  }
  for(const j of [-1,1])soft(props,snow,x+j*(a-.35),.026,2.33,.53,.146,.41)
 }
 // Branches against the skyline, with snow on the windward side.
 for(const [x,z,height] of [[-11,14.86,5.6],[-3.4,15.2,6.6],[8.46,15.27,5],[19.1,14.84,6.8],[29,14.84,5.3],[-7,-6.8,7.8],[5,-7.2,8.1],[17,-7,7.4]]){
  const tree=group(props,x,0,z);tree.scale.setScalar(height/6);
  cyl(tree,0xb7af9f,0,2.45,0,.111,4.9);
  for(let n=0;n<14;n++){
   const limb=group(tree,0,1.74+.215*n,0);
   limb.rotation.y=n*2.39;limb.rotation.z=.92-.027*n;
   const length=2.14-n*.057;
   obj(limb,0x594e48,0,length/2,0,.066,length,.062);
   obj(limb,snow,-.043,length/2,0,.027,length*.82,.065);
   for(const j of [-1,1]){
    const twig=group(limb,0,length*.75,0);twig.rotation.z=j*.57;
    obj(twig,0x403832,0,.39,0,.032,.81,.032)
   }
   cyl(tree,0x554843,0,.2+n*.28,0,.115,.042)
  }
  soft(tree,snow,0,.06,0,.81,.22,.59)
 }
 // Utility lines sag between poles above the roofs, away from pedestrian paths.
 for(const x of [-14,3,20,37]){
  cyl(props,0x605551,x,3.37,14.77,.093,6.74);
  obj(props,metal,x,6.42,14.77,.11,.11,1.54);
  for(const j of [-1,1]){
   const z=14.77+j*.62;
   cyl(props,0xb8cdda,x,6.54,z,.065,.25);
   if(x===37)continue;
   for(let k=0;k<12;k++){
    const y=n=>6.61-(.64+.1*j)*Math.sin(n*Math.PI/12),dy=y(k+1)-y(k);
    obj(props,0x242738,x+(k+.5)*17/12,(y(k)+y(k+1))/2,z,Math.hypot(17/12,dy)+.01,.026,.026).rotation.z=Math.atan2(dy,17/12)
   }
  }
 }
 mergeFixed(props,[],true);
 props.traverse(mesh=>mesh.castShadow=false)
}
