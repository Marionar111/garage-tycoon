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
 const nearPark=side>0&&n<=2
 const h=nearPark?16:22+((n+side+6)%3)*4,x=-38+23*n,z=nearPark?36:side*(side>0?32:22)-Math.cos(n)*1.5;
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
  if(nearPark)c.scale(1,2);
  for(let k=0;k<(nearPark?45:90);k++){
   const x=k%9*80,y=Math.floor(k/9)*92;
   const [threshold,hue,phase]=windows[k],lit=night&&threshold<.51+.16*Math.sin(phase*14+t*.9);
   c.strokeStyle=night?'#242c42':'#939ba4';c.strokeRect(x,y,80,92);
   c.fillStyle=night?'#21283a':'#e5e6e1';c.fillRect(x+12,y+16,56,54);
   c.fillStyle=lit?(hue<.108?'#b57cff':hue<.41?'#fff5c3':'#ffb769'):night?'#152036':'#60738a';
   c.fillRect(x+15,y+19,50,48);
   c.fillStyle='#19294099';c.fillRect(x+43,y+19,3,48);c.fillRect(x+15,y+31,50,2);
   if(k%3===0){c.fillStyle=night?'#495067':'#e2d8ca';c.fillRect(x+3,y+57,74,25);c.fillStyle='#18223455';c.fillRect(x+3,y+82,74,6)}
  }
  if(nearPark)c.scale(1,.5);map.needsUpdate=true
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
mergeFixed(yard,[]);registerScenery38(yard);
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
obj(court,0x28384a,0,3.53,-4.17,1.92,1.22,.086);
obj(court,0xc0c7ca,0,3.53,-4.14,1.84,1.14,.097);
for(const j of [-1,1]){
 obj(court,red,.344*j,3.36,-4.076,.042,.472,.022);
 obj(court,red,0,3.36+.227*j,-4.076,.729,.042,.022)
}
obj(court,red,0,3.05,-4.031,.15,.045,.184);
obj(court,0xff5620,0,3.05,-3.77,1,1,1,new T.TorusGeometry(.243,.028,8,36)).rotation.x=Math.PI/2;
const net=group(court,0,3.05,-3.77);
for(let i=0;i<14;i++){
 const a=i*Math.PI/7;
 for(let j of [-1,1]){
  const pts=[0,.5,1].map(t=>new T.Vector3((.239-t*.086)*Math.sin(a+t*j*.93),-.398*t,(.239-t*.086)*Math.cos(a+t*j*.93)));
  obj(net,white,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(pts),5,.006,4))
 }
}
for(let i=-6;i<=6;i++)cyl(court,metal,i*.96,1.62,-5.217,.039,3.24);
// A snow-capped service annex closes the exposed corner behind the bins.
const annex=group(scene,-2.14,0,-7.12);
obj(annex,0x385263,1.8,1.81,0,7.48,3.72,2.26);
obj(annex,0x202e39,1.8,3.72,0,7.66,.14,2.44);
obj(annex,0xe6edf7,1.8,3.84,0,7.72,.15,2.48);
for(let k=0;k<12;k++)obj(annex,0x486573,-1.96,1.85,k*.18-.99,.052,3.6,.045);
for(const z of [-.85,.85])cyl(annex,0x192f3e,-2.04,1.82,z,.061,3.68);
obj(annex,0x172b3b,-2.02,2.45,0,.11,.84,1.45);
for(let j=0;j<7;j++)obj(annex,metal,-2.095,2.13+j*.102,0,.056,.05,1.37);
obj(annex,dark,-2.04,3.27,0,.48,.12,.87);
obj(annex,white,-2.15,3.19,0,.26,.06,.65).material=lightBox;
for(let j=0;j<3;j++){
 const z=1.36+j*.34;
 obj(annex,0x273b4d,-1.896,2.13,z,.075,4.26,.15);
 obj(annex,0xffac20,-1.94,1.93,z,.035,.43,.15)
}
mergeFixed(annex,[],true);
for(let k=0;k<10;k++)obj(court,metal,0,k*.34+.13,-5.216,11.5,.02,.02);
sign(court,'BOLT  /  STREETBALL',-3.31,2.23,-5.135,3.22,.55);
mergeFixed(net);mergeFixed(court,[net],true);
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
 const line=s.duel?scoreLine():(touchInput.active&&shot.mode==='held'?words('Наведи на кольцо · ','Aim at rim · '):'')+rangeToRim().toFixed(1)+' м · '+s.baskets+'/'+s.shots+(shot.streak?' · ×'+shot.streak:'');
 if(shot.mode==='aim')return [line,words('Отпусти на зелёном','Release on green'),chargeShot];
 return [line,touchInput.active?words('Зажми для броска','Hold to shoot'):words('Наведи на кольцо · зажми ЛКМ / E','Aim at rim · hold click / E'),chargeShot]
}
function chargeShot(input='button'){
 if(shot.mode!=='held'||courtAction(s.x,s.z)?.[2]!==chargeShot)return;
 shot.mode='aim';shot.time=0;shot.input=input;shot.power=0;
 shot.goal=.28+Math.min(10,rangeToRim())*.034+Math.random()*.23;
 shot.duration=.37+rangeToRim()*.052+Math.random()*.31;
 const zone=(touchInput.active?.068:.049)-Math.min(10,rangeToRim())*.0017;
 shot.zone=zone;
 $('power').style.setProperty('--center',shot.goal*100+'%');
 $('power').style.setProperty('--zone',zone*100+'%');
 shot.startYaw=s.yaw;shot.startPitch=s.pitch
}
function releaseShot(input,cancel=false){
 if(shot.mode!=='aim'||shot.input!==input)return;
 if(cancel||!play()||shot.time<.12){shot.mode='held';return}
 shootBall()
}
function launch36(s,power,jump){
 const yaw=s.yaw,reach=Math.max(1.8,Math.hypot(s.x-basket.x,s.z-basket.z));
 const x=s.x-.52*Math.sin(yaw),z=s.z-.52*Math.cos(yaw);
 const dist=reach-.52,time=.83+.076*dist,height=1.86+jump;
 const speed=dist/time*(1+(power-.5)*.98);
 const rise=Math.tan(Math.max(-1,Math.min(1,s.pitch)))*reach;
 const vertical=(rise-.24-jump)/time+4.905*time;
 return {x,z,height,time,v:[-Math.sin(yaw)*speed,vertical,-Math.cos(yaw)*speed]}
}
function solveShot(){
 const a=launch36({x:s.x,z:s.z,yaw:shot.startYaw,pitch:shot.startPitch},shot.force,freeJump.y);
 shot.v.set(...a.v);return a
}
function updatePower(){
 shot.power=Math.min(1,shot.time*shot.goal/shot.duration);
 const error=shot.power-shot.goal;
 shot.force=Math.max(0,Math.min(1,.5+Math.sign(error)*Math.max(0,Math.abs(error)-shot.zone*.90)));
 $('power').style.setProperty('--shot',shot.power*100+'%');
 s.yaw=shot.startYaw;s.pitch=shot.startPitch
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
  if(!shot.score){shot.streak=0;if(onCourt())toast(Math.abs(shot.force-.5)<.024?words('Мимо · проверь прицел','Miss · check aim'):shot.force<.5?'Недолёт':'Перелёт')}
  shot.from={x:p.x,y:p.y,z:p.z};shot.time=0;shot.mode=onCourt()?'return':'idle'
 }
}
function winterTick(dt,now){
 if(s.atHome){moodTick();return}
 cityLights();rivalTick(dt,now);courtTick(dt);snowTick(dt,now);
 clerk.hero.rotation.y=Math.PI+Math.max(-.55,Math.min(.55,-s.x*.3));
 clerk.limbs[1].rotation.z=atCounter()&&s.z>14?-2.25+.23*Math.sin(now*.006):-.18;
 moodTick()
 globe.rotation.y=now*.001;
}
// One point buffer for all flakes. Keep snow outside the roof lines.
const maxFlakes=3200;
const snowGeo=new T.BufferGeometry(),flakes=new T.BufferAttribute(new Float32Array(maxFlakes*3),3);
const flurry=new T.Points(snowGeo,new T.PointsMaterial({color:0xffffff,size:.059,transparent:true,opacity:.73,depthWrite:false}));
snowGeo.setAttribute('position',flakes);flurry.frustumCulled=false;scene.add(flurry);
// Separate the fixed phase of each flake from the shared wind phase.
const driftPhase=new Float32Array(maxFlakes*2);
for(let i=0;i<flakes.array?.length;i+=3){
 const n=i/3;
 driftPhase[n*2]=Math.cos(i);
 driftPhase[n*2+1]=Math.sin(i);
 flakes.array[i]=i%15===0?-14+Math.random()*8:Math.random()*56-16;flakes.array[i+1]=Math.random()*12;
 if(i%18===3){flakes.array[i]=-19+Math.random()*21;flakes.array[i+2]=20+Math.random()*13;continue}
 flakes.array[i+2]=i%15===0?-5+Math.random()*7.4:2.4+Math.random()*14
}
let gust=0;
function snowTick(dt,t){
 gust+=((s.blizzard?1:0)-gust)*(1-Math.exp(-dt/3));
 flurry.material.size=.059+.042*gust;
 updateMap();
 if(s.atHome||!flakes.array)return;
 const count=Math.round((s.quality==='low'?340:s.quality==='ultra'?1600:s.quality==='high'?1150:720)*(1+snowfall));
 snowGeo.setDrawRange(0,count);
 const phase=t*.0015, breeze=dt*(.55+snowfall);
 const cosWind=breeze*Math.cos(phase),sinWind=breeze*Math.sin(phase);
 const wind=dt*gust*(6+2*Math.sin(t*.003));
 for(let i=0,j=0;i<count*3;i+=3,j+=2){
  flakes.array[i]+=cosWind*driftPhase[j]-sinWind*driftPhase[j+1]+wind;
  if(flakes.array[i+2]>=20){if(flakes.array[i]>2)flakes.array[i]-=21;if(flakes.array[i]<-19)flakes.array[i]+=21}
  else if(flakes.array[i+2]<2.4){
   if(flakes.array[i]>-5.3)flakes.array[i]=-14.9;
   if(flakes.array[i]<-15.1)flakes.array[i]=-5.5
  }else if(flakes.array[i]>42)flakes.array[i]-=61;
  flakes.array[i+1]=(flakes.array[i+1]+12-dt*(.86+.5*snowfall+(i%7)*.105))%12
 }
 flakes.clearUpdateRanges();
 flakes.addUpdateRange(0,count*3);
 flakes.needsUpdate=true
}

// A single dome shades the horizon. Light pools share one small falloff texture.
const skyUniforms={ultraSky:{value:0},horizon:{value:scene.background},daylight:{value:1},haze:{value:0}};
const dome=new T.Mesh(new T.SphereGeometry(76,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:skyUniforms,
 vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 uniform vec3 horizon;uniform float daylight,haze,ultraSky;varying vec3 ray;
 float hash30(vec2 p){return fract(sin(dot(mod(p,127.),vec2(27.5,53.1)))*17413.);}
 float layer30(vec2 p){
  vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
  return mix(mix(hash30(i),hash30(i+vec2(1,0)),a.x),mix(hash30(i+vec2(0,1)),hash30(i+1.),a.x),a.y);
 }
 void main(){
  vec3 d=normalize(ray);
  float altitude=max(0.,d.y);
  vec3 top=mix(vec3(.006,.009,.045),vec3(.076,.29,.62),daylight);
  vec3 c=mix(horizon,top,smoothstep(.0,.68,altitude)*(1.-.6*haze));
  vec3 sunDir=normalize(vec3(-.69,.13+.38*daylight,.72));
  float glow=max(0.,dot(d,sunDir));
  c+=vec3(1.,.72,.41)*daylight*(1.-haze)*(.38*pow(glow,12.)+1.6*pow(glow,480.));
  if(ultraSky>.5){
   vec2 v=d.xz/(altitude+.1)*vec2(1.7,3.8);
   float cover=smoothstep(.48,.78,layer30(v)*.6+layer30(v*2.7)*.29+layer30(v*6.8)*.11);
   float sunset=4.*daylight*(1.-daylight);
   float veil=smoothstep(.02,.29,altitude)*(1.-haze*.7);
   c=mix(c,c*vec3(.66,.8,1.17),veil);
   c+=vec3(.79,.24,.13)*sunset*exp(-altitude*4.)*(.25+.75*glow);
   vec3 tint=mix(vec3(.055,.078,.152),vec3(.95,.86,.75),daylight);
   c=mix(c,tint,cover*veil*(.38+.34*glow));
   float moon=max(0.,dot(d,normalize(vec3(.53,.46,-.72))));
   c+=vec3(.78,.87,1.)*(1.-daylight)*(1.-haze)*(.17*pow(moon,80.)+.9*smoothstep(.99942,.99959,moon));
  }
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
  for(const j of [-1,1])pool(x+j*3.54,2.17,2,1.82,shade,.032)
 }
 for(const x of [-17,-3])for(const z of [22,29])pool(x,z,9,7,nightPool,.038);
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
// Fixed fixtures are batched. One shadowless fill light covers the ball,
// the backboard and moving players on all graphics presets.
function makeCourtLights(){
 const towers=group(scene);
 const steel=0x41586b;
 const off=new T.Color(0x899aa6),whiteLight=new T.Color(0xf4fcff);
 const lenses=new T.MeshBasicMaterial({color:off});
 const lights=[];
 for(const side of [-1,1]){
  const mast=group(towers,-10+4.83*side,0,-8.04);
  obj(mast,0x263646,0,.32,0,.36,.78,.36);
  cyl(mast,steel,0,3.27,0,.085,6.65);
  for(const height of [.74,4.76,6.23])cyl(mast,dark,0,height,0,.106,.12);
  const gantry=group(mast,0,6.3,0);
  gantry.rotation.y=-side*.76;
  obj(gantry,steel,0,0,0,1.98,.11,.14);
  for(const x of [-.68,0,.68]){
   const head=group(gantry,x,.03,.17);
   head.rotation.x=.71;
   obj(head,0x192837,0,0,0,.62,.75,.19);
   for(const y of [-.17,.17]){
    obj(head,white,0,y,.102,.53,.299,.022).material=lenses
   }
   obj(head,steel,0,.38,.055,.635,.048,.29);
   obj(head,0xe2ebf5,0,.422,.038,.62,.039,.24)
  }
  lights.push(mast.position.x)
 }
 mergeFixed(towers,[],true);
 const fill=new T.PointLight(0xe4f3ff,0,12.4);
 fill.position.set(-10,6.6,-2.36);
 fill.visible=false;
 scene.add(fill);
 const bloom=new T.SpriteMaterial({map:nightPool.map,color:0xc2e6ff,transparent:true,
  blending:T.AdditiveBlending,depthWrite:false,opacity:0});
 for(const x of lights){
  const halo=new T.Sprite(bloom);
  halo.position.set(x+Math.sign(-10-x)*.35,6.16,-7.62);
  halo.scale.set(3.35,1.84,1);
  towers.add(halo)
 }
 let previous=-1;
 return function update(){
  const dusk=T.MathUtils.clamp((1.14-skyLight.intensity)/.73,0,1);
  bloom.visible=s.quality!=='ultra';
  if(previous===dusk)return;
  previous=dusk;
  const power=dusk*dusk*(3-2*dusk);
  fill.visible=power>.001;
  fill.intensity=power*86;
  lenses.color.copy(off).lerp(whiteLight,power);
  bloom.opacity=power*.46
 }
}
const updateCourtLights=makeCourtLights();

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
 nightPool.visible=s.quality!=='ultra';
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
  const z=2.53;
  // Fixed pilasters support the pipe and box even after the rental facade comes off.
  const px=i===3?31.56:i===0?-3.51:x+3.51;
  for(const anchor of [x-a,px]){
   const width=anchor===px?.64:.29;
   obj(props,0x374854,anchor,2.1,2.19,width,4.2,.51);
   obj(props,0x1d303f,anchor,.15,2.21,width+.05,.3,.53);
   obj(props,metal,anchor,4.11,2.2,width+.045,.14,.56)
  }
  cyl(props,0x697683,x-a,h/2,z,.074,h);
  for(const y of [.42,1.81,3.54])cyl(props,0x344354,x-a,y,z,.091,.072);
  obj(props,0x27363f,px,1.8,2.435,.58,.82,.08);
  obj(props,0x394751,px,1.81,z,.54,.75,.19);
  obj(props,0x949997,px,1.81,z+.101,.46,.66,.022);
  for(let j=0;j<4;j++)obj(props,0x343e45,px,1.98+.03*j,z+.12,.29,.012,.02);
  obj(props,gold,px,1.8,z+.12,.18,.15,.02);
  obj(props,dark,px,1.8,z+.133,.032,.119,.01).rotation.z=-.42;
  obj(props,snow,px,2.2,z,.58,.055,.23);
  for(const j of [-1,1])cyl(props,0x48484b,px+j*.1,.81,z-.036,.022,1.32);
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
 props.traverse(mesh=>mesh.castShadow=false);registerScenery38(props)
}

// The co-op across the road. Keep the two passages and the recessed mural intact.
function oppositeGarages(){
 const row=group(scene),iron=0x333b43,snow=0xe7eff8;
 let seed28=813;
 const noise=()=>((seed28=seed28*16807%2147483647)/2147483647);
 function finish(color,brick){
  const cv=document.createElement('canvas');cv.width=512;cv.height=384;
  const c=cv.getContext('2d');
  c.fillStyle=brick?'#918173':color;c.fillRect(0,0,512,384);
  if(brick){
   for(let j=0;j<24;j++)for(let i=-1;i<13;i++){
    const x=i*40+j%2*20,y=j*16;
    c.fillStyle=color;c.fillRect(x,y,39,15);
    c.fillStyle=noise()<.5?'#ffcd9050':'#38252242';
    c.globalAlpha=noise();c.fillRect(x,y,39,15);c.globalAlpha=1;
    c.fillStyle='#39282255';c.fillRect(x,y+13,39,2)
   }
  }else{
   for(let n=0;n<150;n++){
    const x=noise()*512,y=noise()>.5?0:384;
    c.fillStyle='#542f2080';c.fillRect(x,y,1+noise()*6,(y?-1:1)*noise()**3*83)
   }
   for(let i=0;i<512;i+=32){
    c.fillStyle='#14202b44';c.fillRect(i,0,3,384);
    c.fillStyle='#eeeeef26';c.fillRect(i+3,0,2,384)
   }
  }
  for(let i=0;i<14000;i++){
   c.fillStyle=noise()>.5?'#21171825':'#ffedde20';c.fillRect(noise()*512,noise()*384,noise()*4,1.6)
  }
  for(let y=0;y<86;y++){
   c.fillStyle='rgba(16,19,29,'+(.66*(1-y/86)**2)+')';
   c.fillRect(0,y,512,1);c.fillRect(0,383-y,512,1)
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return new T.MeshStandardMaterial({map,roughness:.86})
 }
 const bricks=['#975842','#b39172','#855344'].map(c=>finish(c,true));
 const paints=['#456974','#8e493c','#497369','#636376','#416087'].map(c=>finish(c,false));
 const lamp=new T.MeshBasicMaterial({color:0xffdd94});
 function surface(a,m,x,y,z,w,h,angle=0,u=0,v=0,du=1,dv=1){
  const geo=new T.PlaneGeometry(w,h),uv=geo.attributes?.uv;
  if(uv)for(let k=0;k<uv.count;k++)uv.setXY(k,u+du*uv.getX(k),v+dv*uv.getY(k));
  const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);mesh.rotation.y=angle;mesh.receiveShadow=true;a.add(mesh)
 }
 // Covered pedestrian passage. The eastern pier ends before the turn.
 const tunnel=group(row,passage.x,0,passage.front);
 const depth=passage.back-passage.front;
 const arch=(...args)=>obj(tunnel,...args);
 const width=1.56;
 for(const side of [-1,1]){
  const mid=side*(3+width)/2;
  arch(0x714939,mid,1.88,depth/2,3-width,3.76,depth);
  surface(tunnel,bricks[0],mid,1.88,-.012,3-width,3.76,Math.PI,0,0,.24);
  surface(tunnel,bricks[2],side*(width-.012),1.45,depth/2,depth,2.9,-side*Math.PI/2,0,0,.65,.76);
  arch(iron,side*width,1.41,-.061,.12,2.82,.14);
  arch(0x354956,side*(width-.065),.22,depth/2,.11,.44,depth);
  for(const z of [.58,2.94]){
   arch(iron,side*1.46,2.22,z,.17,.48,.25);
   arch(white,side*1.36,2.22,z,.054,.36,.19).material=lamp
  }
  soft(tunnel,snow,side*2.35,.025,-.18,.59,.22,.47)
 }
 arch(0x634436,0,3.33,depth/2,3.12,.92,depth);
 surface(tunnel,bricks[0],0,3.33,-.012,3.12,.92,Math.PI,0,0,.52,.24);
 arch(iron,0,2.84,-.06,3.34,.16,.22);
 arch(iron,0,3.84,depth/2-.16,6,.16,depth+.72);
 arch(snow,0,4,depth/2-.16,6,.17,depth+.75);
 arch(0x707781,0,-.076,3.19,6,.16,7.19);
 for(const z of [.34,1.98,3.62]){
  arch(iron,0,2.82,z,3.12,.095,.15);
  arch(white,0,2.75,z,1.28,.05,.12).material=lamp
 }
 // The short return masks the end of the NPC route from oblique views.
 arch(0x5d453d,1.29,1.45,depth-.14,.59,2.9,.28);
 arch(iron,.995,1.45,depth-.14,.065,2.9,.31);
 // Snow-capped return wall and a rail leading around the corner.
 arch(0x574e49,0,1.66,6.83,6,3.52,.25);
 surface(tunnel,bricks[1],0,1.68,6.69,6,3.42,Math.PI);
 arch(snow,0,3.51,6.83,6,.18,.38);
 for(let i=0;i<6;i++)cyl(tunnel,iron,i-2.5,.51,6.33,.038,1.02);
 arch(iron,0,1.02,6.33,5.12,.07,.07);
 arch(snow,0,1.08,6.33,5.12,.055,.08);
 arch(0x704737,-2.87,1.66,5.29,.26,3.48,2.82);
 // The return continues behind the workshop, wide enough for a group.
 arch(0x707781,4.65,-.076,5.33,3.3,.16,2.91);
 arch(0x574e49,4.65,1.66,6.83,3.3,3.52,.25);
 arch(snow,4.65,3.51,6.83,3.3,.18,.38);
 arch(0x433b35,6.2,1.66,5.29,.2,3.48,2.82);
 sign(tunnel,'ДВОР  12',0,1.86,6.655,2.43,.57,'#244553','#f9e8be').rotation.y=Math.PI;
 for(let j=-4;j<8;j++){
  if(j===0||j===2||j===-1)continue;
  const n=j+21,open=j===3,back=j===1||j===4;
  const a=group(row,j*6,0,back?17.5:15);a.rotation.y=Math.PI;
  const h=back?4.1:open?4.28:3.74+.12*(n%3),top=back?3.32:open?3.33:3.04;
  const brick=bricks[n%3],paint=paints[n%5];
  const box=(...args)=>obj(a,...args);
  box(0x563e34,0,h/2,-3.93,6,h,.14);
  box(0x805642,0,(h+top)/2,-.18,6,h-top,.36);
  surface(a,brick,0,(h+top)/2,.003,6,h-top,0,0,top/h,1,1-top/h);
  box(iron,0,top,-.01,4.92,.17,.22);
  for(const d of [-1,1]){
   box(0x815b48,d*2.7,h/2,-2,.6,h,4);
   surface(a,brick,d*2.7,h/2,.006,.6,h,0,d<0?0:.9,0,.1,1);
   if(back||[3,5,-2].includes(j))surface(a,brick,d*3.008,h/2,-2,4,h,d*Math.PI/2,0,0,.68);
   box(iron,2.38*d,top/2,0,.12,top,.16);
   box(0x57534f,d*2.7,.19,.015,.59,.38,.07);
   if(!back){
    cyl(a,0x535b63,d*2.39,1.51,.104,.049,2.92);
    for(const y of [.35,1.45,2.7])box(0x292f33,d*2.35,y,.11,.21,.128,.09);
    soft(a,snow,d*2.68,.04,.05,.48,.19,.32)
   }
   if(!open){
    surface(a,paint,d*1.18,top/2,-.091,2.36,top,0,d<0?0:.5,0,.5);
    for(const y of [.13,top-.17,1.47])box(iron,1.17*d,y,-.066,2.32,.068,.064);
    if(n%2&&j!==-1)box(iron,d*1.18,.81,-.058,2.53,.072,.064).rotation.z=d*.51;
    box(iron,d*.053,top/2,-.048,.09,top,.075);
    box(0x151b21,d*.18,1.36,.017,.05,.31,.09)
   }
  }
  if(!open){
   box(0x21242a,0,1.21,.029,.55,.09,.08);
   box(0xc89349,.04,1.14,.095,.135,.158,.085);
   if(j!==1&&j!==-1){
    sign(a,String(n),-1.65,2.42,-.065,.76,.44,'#29383f','#fff2c8');
    if(n%2===0){
     box(iron,1.25,1.13,-.032,1.15,2.21,.082);
     box(0x586165,1.25,1.13,.02,1.02,2.08,.04);
     box(iron,1.58,1.16,.09,.16,.047,.085)
    }
   }
  }else{
   for(const d of [-1,1])surface(a,brick,d*2.39,1.75,-1.98,3.96,3.5,-d*Math.PI/2,0,0,.66);
   fitWorkshop28(a,lamp,iron)
  }
  if(j!==1){
   const label=open?'24   /   ШИНОМОНТАЖ':'ГСК   •   '+n;
   sign(a,label,0,top+.34,.04,open?3.96:1.55,open?.52:.34,open?'#942e21':'#263544','#fff2cd')
  }
  // Alternate raised ridges with flat tar roofs.
  const rise=n%2||open?.43:.055;
  for(const d of [-1,1]){
   const half=group(a,d*1.51,h+rise*.5,-1.92);
   half.rotation.z=-d*Math.atan(rise/3);
   obj(half,0x3e454f,0,0,0,3.11,.16,4.65);
   obj(half,snow,0,.145,0,3.12,.154,4.66);
   for(let k=0;k<8;k++){
    const x=k*.39-1.36;
    obj(half,snow,x,.136,2.32,.43,.09+noise()*.135,.074);
    if(noise()>.48)obj(half,0xc3d7ef,x,-.105,2.31,.03,.19+noise()*.37,.03,pineCone).rotation.z=Math.PI
   }
   if(rise>.1)for(let k=0;k<12;k++)box(0x754b3a,d*(k+.5)*.25,h,-.14,.255,rise*(1-k/12)*2,.29)
  }
  if(n%3!==1){
   const x=n%2?1.87:-1.67;
   cyl(a,iron,x,h+.5,-1.2,.142,1.36);
   cyl(a,metal,x,h+1.12,-1.2,.19,.084);
   obj(a,snow,x,h+1.24,-1.2,.246,.19,.246,pineCone)
  }
  if(!back){
   box(iron,0,h-.065,.19,.66,.09,.29);
   box(white,0,h-.125,.2,.44,.079,.157).material=lamp
  }
 }
 mergeFixed(row,[],true);registerScenery38(row)
}
function fitWorkshop28(a,lamp,iron){
 const box=(...args)=>obj(a,...args);
 box(0x58433b,0,.02,-1.92,4.8,.07,4);
 box(0x4c3730,0,1.8,-3.68,4.78,3.6,.15);
 box(0x744532,-.35,1.75,-3.44,2.39,1.09,.1);
 for(let k=0;k<8;k++){
  const x=k*.26-1.29;
  box(0xb9ae95,x,1.85,-3.34,.052,.56-(k%3)*.07,.08);
  cyl(a,0xada191,x,2.09,-3.32,.079,.057).rotation.x=Math.PI/2
 }
 box(0xb87845,-.54,1.03,-3.02,3.25,.134,.88);
 for(let n=0;n<5;n++)box(0xb74029,-1.48,.16+n*.174,-2.84,1.04,.147,.48);
 for(let i=0;i<5;i++)tire(a,1.62,.21+i*.33,-2.32,.58);
 for(let i=0;i<3;i++)tire(a,-1.6,.21+i*.33,-.52,.535);
 for(const d of [-1,1]){
  const rack=group(a,2.29*d,1.42,-1.8);
  rack.rotation.y=-d*Math.PI/2;
  for(const y of [0,.62]){
   obj(rack,iron,0,y,.16,2.02,.067,.41);
   for(let k=0;k<5;k++){
    const x=k*.36-.74;
    obj(rack,[0xb53423,0xba8c39,0x465269][k%3],x,y+.224,.16,.24,.373,.21);
    cyl(rack,dark,x+.05,y+.439,.16,.05,.058);
    obj(rack,white,x,y+.23,.274,.18,.11,.015)
   }
  }
 }
 for(const x of [-1.19,.42])box(iron,x,.55,-2.62,.08,.96,.08);
 for(let k=0;k<5;k++)box(0xc69573,-1.48,.17+k*.174,-2.584,.58,.035,.04);
 box(0xc13822,.03,.15,-1.29,1.33,.16,.26);
 box(0xc13822,.61,.64,-1.29,.083,1.04,.076).rotation.z=-.29;
 for(const x of [-.49,.47])cyl(a,dark,x,.114,-1.29,.112,.3).rotation.x=1.57;
 for(const x of [-1.62,1.62])cyl(a,0x393435,x,3.16,-1.74,.026,1.57);
 box(0x383432,0,2.44,-1.74,3.52,.14,.31);
 box(white,0,2.36,-1.74,3.36,.072,.28).material=lamp;
 const glow=new T.PointLight(0xffad59,15,5.6);glow.position.set(0,2.26,-1.84);a.add(glow)
}

// Small street props stay out of both walking routes and out of swinging gates.
function winterDetails30(){
 const yard30=group(scene),steel=0x323d49,red=0xc75138,wood30=0x9d6948,snow=0xeaf3ff
 function line(p,c,x1,y1,x2,y2,z,r=.018){
  const m=cyl(p,c,(x1+x2)/2,(y1+y2)/2,z,r,Math.hypot(x1-x2,y1-y2))
  m.rotation.z=Math.atan2(x1-x2,y2-y1)
 }
 const bike=group(yard30,-10.51,0,14.68);bike.rotation.x=.114
 for(const x of [-.54,.54]){
  obj(bike,0x1d2128,x,.348,0,1,1,1,new T.TorusGeometry(.322,.029,7,32))
  obj(bike,0x969da4,x,.348,0,1,1,1,new T.TorusGeometry(.292,.012,6,32))
  for(let i=0;i<9;i++){
   const a=i*Math.PI/9
   line(bike,metal,x-.29*Math.cos(a),.348-.29*Math.sin(a),x+.29*Math.cos(a),.348+.29*Math.sin(a),0,.0055)
  }
  cyl(bike,steel,x,.348,0,.048,.138).rotation.x=1.57
 }
 for(const [a,b,c,d] of [[-.54,.35,-.19,.816],[-.54,.35,-.053,.327],[-.053,.327,-.21,.911],[-.053,.327,.377,.786],[-.19,.793,.35,.793],[.54,.35,.285,1.027]])line(bike,red,a,b,c,d,-.052,.024)
 cyl(bike,steel,-.053,.327,-.086,.096,.028).rotation.x=1.57
 line(bike,steel,-.059,.337,.064,.209,-.111)
 obj(bike,steel,.067,.2,-.18,.096,.034,.18)
 obj(bike,steel,.296,1.026,0,.061,.053,.51)
 soft(bike,0x492c1d,-.198,.927,0,.163,.043,.115)
 soft(bike,snow,-.206,.96,0,.149,.032,.112)
 for(const x of [-12.18,-1.7,6.45,17.4,26.52]){
  for(const z of [5.66,11.86]){
   obj(yard30,steel,x,.006,z,.74,.012,.241)
   for(let i=0;i<12;i++)obj(yard30,0x69717d,x-.33+i*.06,.014,z,.023,.009,.222)
  }
 }
 for(const x of [-14,-5,21,30]){
  for(let i=0;i<4;i++){
   const note=group(yard30,x,.96+i*.171,5.47);note.rotation.y=i*1.787+.22*x
   obj(note,i===2?0xf9cf71:0xe9e5d7,0,0,.076,.133,.16,.008)
   for(let k=0;k<4;k++)obj(note,k?steel:red,0,.047-.026*k,.082,.107,k?.006:.025,.004)
  }
 }
 const stop=group(yard30,24,0,14.58)
 for(let i=0;i<3;i++){
  const x=i*1.42-1.42
  obj(stop,0x162634,x,1.36,.337,1.24,.879,.052)
  obj(stop,0xe4ddca,x,1.36,.303,1.188,.828,.022)
  sign(stop,['ОБЪЯВЛЕНИЯ','МАРШРУТ  12','РАСПИСАНИЕ'][i],x,1.64,.286,1.078,.164,'#253847','#ffdea0').rotation.y=Math.PI
  for(let k=0;k<6;k++){
   const u=x-.451+k*.18
   if(i===1){
    obj(stop,red,u,1.29,.284,.182,.025,.01)
    cyl(stop,0x12625d,u,1.29,.263,.052,.041).rotation.x=1.57
    obj(stop,steel,u,1.116+.336*(k%2),.283,.017,.127,.01)
   }else for(let j=0;j<4;j++)obj(stop,(k+j)%5?metal:red,u,1.45-j*.117,.28,.126,.024,.01)
  }
 }
 cyl(stop,red,-1.38,.675,-.12,.061,.197)
 cyl(stop,white,-1.38,.775,-.12,.071,.027)
 cyl(stop,white,-1.38,.696,-.12,.065,.063)
 const bench=group(rooms[0].inside)
 for(const side of [-1,1]){
  const rack=group(bench,side*2.675,1.94,-5.56)
  obj(rack,0x292f39,0,0,0,1.31,1.03,.095)
  for(let n=0;n<6;n++){
   const x=n*.197-.492
   obj(rack,0x85939b,x,.108,.086,.038,.47,.045)
   cyl(rack,n%2?gold:red,x,-.18,.086,.052,.19)
   obj(rack,0xa7adb3,x,.35,.085,.081,.064,.027)
  }
  obj(rack,wood30,0,-.477,.116,1.43,.068,.333)
 }
 mergeFixed(bench,[],true);mergeFixed(yard30,[],true);registerScenery38(bench);registerScenery38(yard30)
}


// Park entrance on the right when facing ZonZon.
const rink36=group(scene,-10,0,25.5)
function buildRink36(){
 const ice=0x9dcada,red=0xb84b42,steel=0x335064,snow=0xf0f6ff
 const box=(...args)=>obj(rink36,...args)
 box(snow,-1,-.101,1,29,.17,19)
 const surface=box(ice,0,-.038,0,12,.1,6)
 const cv=document.createElement('canvas'),ctx=cv.getContext('2d')
 if(ctx.createRadialGradient){
  cv.width=1024;cv.height=512
  const frost=ctx.createRadialGradient(512,256,32,512,256,565)
  frost.addColorStop(0,'#c7e9f1');frost.addColorStop(.64,'#afd5e5');frost.addColorStop(1,'#84b0ca')
  ctx.fillStyle=frost;ctx.fillRect(0,0,1024,512)
  // Paint lies under the skate marks. Keep the centre snow crystal free of text.
  ctx.strokeStyle='#397592';ctx.lineWidth=4
  for(const x of [342,682])ctx.strokeRect(x,0,1,512)
  ctx.strokeStyle='#bc5460'
  for(const y of [0,351])ctx.strokeRect(512,y,1,161)
  function circle(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
  circle(512,256,96);ctx.lineWidth=2;circle(512,256,88)
  for(const x of [189,835])for(const y of [134,378]){
   circle(x,y,62);ctx.fillStyle='#be5961';ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill()
   for(const side of [-1,1])ctx.fillRect(x+side*72,y-2,9,4)
  }
  ctx.save();ctx.translate(512,256);ctx.lineCap='round'
  ctx.strokeStyle='#548ba7';ctx.lineWidth=6
  for(let i=0;i<6;i++){
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,69)
   for(const d of [-1,1]){
    ctx.moveTo(0,38);ctx.lineTo(d*21,55);ctx.moveTo(0,18);ctx.lineTo(d*11,25)
   }
   ctx.stroke();ctx.rotate(Math.PI/3)
  }
  ctx.restore()
  let seed=137
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let k=0;k<930;k++){
   const x=rand()*1024,y=rand()*512,r=20+rand()*362,a=rand()*6.28
   ctx.beginPath();ctx.lineWidth=.4+rand()*.92;ctx.strokeStyle=k%3?'#ffffff56':'#5686a32d'
   ctx.arc(x,y,r,a,a+.18+rand()*.98);ctx.stroke()
  }
  for(let i=0;i<24;i++){
   ctx.strokeStyle='#ffffff22';ctx.lineWidth=1.6
   ctx.beginPath();ctx.ellipse(512,256,291+rand()*170,110+rand()*93,(rand()-.5)*.084,0,Math.PI*2);ctx.stroke()
  }
  for(let i=0;i<4500;i++){
   const x=rand()*1024,y=rand()**3*23,l=rand()*2.9
   ctx.fillStyle='#ffffff9a';ctx.fillRect(x,i%2?y:512-y,l,l)
   ctx.fillRect(i%2?y:1024-y,x/2,l,l)
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  surface.material=new T.MeshStandardMaterial({map,roughness:.29})
 }
 for(const j of [-1,1]){
  const end=j*6
  box(steel,end,.42,0,.12,.83,6.1)
  box(snow,end,.42,0,.124,.652,6.1)
  box(red,end,.816,0,.15,.074,6.1)
  for(let i=-2;i<=2;i++)box(steel,end,.411,i*1.21,.138,.794,.049)
  for(const z of [-3,3]){
   const len=z===3?6:4.7,x=j*(6-len/2)
   box(steel,x,.421,z,len,.83,.11)
   box(snow,x,.42,z,len,.652,.124)
   box(red,x,.816,z,len,.074,.15)
   for(let i=0;i<5;i++)box(steel,x+(i-2)*len/5,.411,z,.049,.794,.138)
   box(0xe4b459,x,.106,z,len,.076,.143)
  }
  box(steel,j*1.31,.45,-3,.125,.9,.155)
  box(snow,j*1.31,.92,-3,.144,.048,.173)
  for(const axis of [-1,1]){
   const x=j*4.28,z=3*axis
   for(let i=0;i<3;i++)box(0x437c89,x,.45,z,.036,.43,.134).rotation.z=i*Math.PI/3
  }
 }
 mergeFixed(rink36,[],true);registerScenery38(rink36)
 buildPark37()
}
