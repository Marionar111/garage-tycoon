'use strict';
// Переход ведёт в проход между домами. Концы дороги скрыты внутри тоннелей.
for(const x of [-23,47]){
 // Both pavements lead into covered passages. Layered shade conceals the exit.
 const side=Math.sign(x);
 for(const z of [4.8,12.7]){
  obj(scene,metal,x,3.21,z,12,1.58,1.9);
  for(const dz of [-.87,.87])obj(scene,metal,x,1.21,z+dz,12,2.42,.16);
  obj(scene,0x101921,x,1.21,z,.24,2.42,1.7);
  for(const offset of [2,4,5.75])obj(scene,0xffdb9c,x-side*offset,2.39,z,.17,.06,1.32);
  for(const [offset,opacity] of [[4.4,.24],[3.1,.42],[1.9,.75],[1.05,1]]){
   const shade=new T.Mesh(new T.PlaneGeometry(1.59,2.42),new T.MeshBasicMaterial({color:0x101921,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));
   shade.rotation.y=Math.PI/2;shade.position.set(x-side*offset,1.21,z);scene.add(shade)
  }
 }
 obj(scene,metal,x,4.2,8.75,12,.8,10);
 obj(scene,0x101921,x+(x<0?-4:4),2,8.75,.4,4,7);
 obj(scene,0x101921,x+(x<0?-1:1),2,8.75,.4,4,7)
}
// The pole ends below the panel. Each side has its own outward-facing decal.
function crosswalkDecal(){
 const paper=document.createElement('canvas');paper.width=paper.height=256;
 const c=paper.getContext('2d');
 c.fillStyle='#ddf349';c.fillRect(0,0,256,256);
 c.fillStyle='#ffffff';c.fillRect(15,15,226,226);
 c.fillStyle='#075cb2';c.fillRect(22,22,212,212);
 c.fillStyle='#ffffff';c.beginPath();c.moveTo(128,33);c.lineTo(224,212);c.lineTo(32,212);c.fill();
 c.fillStyle=c.strokeStyle='#111c29';
 c.beginPath();c.arc(135,91,11,0,Math.PI*2);c.fill();
 c.lineWidth=11;c.lineCap=c.lineJoin='round';
 for(const path of [[[132,111],[119,144],[93,178]],[[119,144],[141,161],[147,183]],[[99,127],[113,110],[133,110],[142,127],[158,134]]]){
  c.beginPath();path.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()
 }
 for(let j=0;j<5;j++)c.fillRect(56+30*j,189,22,12);
 const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshBasicMaterial({map})
}
const trafficSign=crosswalkDecal(),crossingSigns=group(scene);
for(const j of [-1,1]){
 const x=12+j*1.93,z=j<0?5.51:12.06;
 cyl(crossingSigns,0x697a89,x,1.012,z,.041,2.024);
 cyl(crossingSigns,0x344458,x,.137,z,.091,.274);
 const panel=group(crossingSigns,x,2.46,z);
 panel.rotation.y=Math.PI/2+.24;
 obj(panel,0x526372,0,0,0,.881,.881,.062);
 for(const face of [-1,1]){
  const m=new T.Mesh(new T.PlaneGeometry(.869,.869),trafficSign);
  m.position.z=face*.033;m.rotation.y=face<0?Math.PI:0;panel.add(m)
 }
}
mergeFixed(crossingSigns,[],true);
function sit(g,yes,height=.12){
 g.seat=yes;g.hero.position.y=yes?height:0;
 g.rig.position.y=yes?-.233:0;g.shadow.visible=!yes;
 for(const i of [1,3]){
  const arm=g.limbs[i];arm.rotation.set(yes?-.44:0,0,(i===1?-1:1)*.095);
  arm.elbow.rotation.x=yes?-.84:-.16
 }
 for(let i of [0,2]){
  g.limbs[i].rotation.x=yes?-1.49:0;
  g.limbs[i].knee.rotation.x=yes?1.49:0;g.limbs[i].knee.scale.y=yes?1.265:1
 }
}
// The entrance is centred on the zebra crossing. A turn behind the
// east wall hides arrivals and departures from both pavements.
const passage={x:12,front:15.16,back:19.1,turn:20.08,exit:15.8};
function enterStreet(g,x,z,lane){
 const cross=passage.x+lane;
 const offset=lane*.38;
 const path=[
  [passage.exit,passage.turn+offset],
  [passage.x+offset,passage.turn+offset],
  [passage.x+offset,passage.front],
  [cross,12.25],[cross,5.04],[x,4.14],[x,z]
 ];
 g.hero.position.set(path[0][0],0,path[0][1]);
 g.hero.rotation.y=-Math.PI/2;
 g.hero.visible=true;
 g.walk=path.slice(1);
 g.outPath=path.slice(0,-1).reverse()
}
function leaveStreet(g){
 sit(g,false);g.state='out';g.walk=g.outPath.map(p=>p.slice())
}
function walkPath(g,dt,t,speed=2.62){
 if(!g.walk?.length)return true;
 const h=g.hero,[x,z]=g.walk[0],p=h.position;
 let dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz),step=dt*speed;
 if((p.z>=11.68&&z<6||p.z<=5.74&&z>11)&&Math.abs(p.x-12)<1.6){
  const busy=[...traffic,auto].some(v=>v.visible&&Math.abs(v.position.x-12)<3.54&&v.position.z>5.85);
  if(busy){walkPose(g,t,false);return false}
 }
 if(d<1.18&&Math.hypot(s.x-x,s.z-z)<.55&&Math.hypot(s.x-p.x,s.z-p.z)<1.17){
  g.walk.shift();walkPose(g,t,false);return !g.walk.length
 }
 if(laneClosed27(p,p.x+dx,p.z)||yieldToPlayer(g,dx,dz,dt,t))return false;
 const turn=Math.atan2(dx,dz)-h.rotation.y;
 h.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*13);walkPose(g,t,true,speed*dt);
 if(d<=step){
  p.set(x,0,z);g.walk.shift();
  if(!g.walk.length){walkPose(g,t,false);return true}
 }else{p.x+=step*dx/d;p.z+=step*dz/d}
 return false
}
function crossingBlocked(){
 return [...traffic,auto].some(v=>v.visible&&Math.abs(v.position.x-12)<3.54&&v.position.z>5.85)
}
function crossingBusy(){
 return (!s.atHome&&s.z>5.65&&s.z<12.02)||[...guests,...companions,...dancers,...clubGuests].some(({hero:h})=>h.visible&&Math.abs(h.position.x-12)<1.55&&h.position.z>5.09&&h.position.z<12.15)
}
// Positive Z is south. Both westbound vehicles share the north lane.
function approachSpeed(v,target,dt){
 const speed=v.speed||0;
 v.speed=speed+T.MathUtils.clamp(target-speed,-12*dt,4.2*dt);
 return v.speed*dt
}
// Signed rear-axle travel and curvature. Inner and outer wheels trace different arcs.
function roll(v,dist,curvature=0){
 for(const wheel of v.userData.wheels||[]){
  const forward=1-wheel.side*wheel.track*curvature;
  const lateral=wheel.front?wheel.base*curvature:0;
  wheel.spin.rotation.x=(wheel.spin.rotation.x+dist*Math.hypot(forward,lateral)/wheel.radius)%(2*Math.PI);
  wheel.pivot.rotation.y=Math.atan2(lateral,forward)
 }
}
function moveTraffic(dt){
 const busy=crossingBusy();
 traffic.forEach((v,i)=>{
  const p=v.position,dir=i?1:-1,d=(12-p.x)*dir;
  let gap=busy&&d>=3.55?d-3.55:Infinity;
  if(!i&&ticket&&auto.visible){
   const dx=p.x-auto.position.x;
   if(auto.position.z>4&&dx>0)gap=Math.min(gap,dx-5.45);
   if((guests[0].state==='approach'&&dx>0||['turn','parking','driving','merge'].includes(guests[0].state))&&p.x>5)gap=Math.min(gap,p.x-5.1)
  }
  gap=Math.max(0,gap);
  const step=Math.min(gap,approachSpeed(v,Math.min(i?7:6.7,Math.sqrt(16*gap)),dt));
  if(!step)v.speed=0;
  p.x+=dir*step;roll(v,step);
  if(p.x>47){p.x=-23;swapTraffic(v,i)}
  if(p.x< -23&&(!ticket||!auto.visible||auto.position.x<41)){p.x=47;swapTraffic(v,i)}
  else if(p.x< -23)p.x=-23
 })
}
// Check the proposed pose against people in the vehicle's own coordinates.
function occupied27(x,z,yaw){
 const [w,F,R]=currentCar.spec,c=Math.cos(yaw),d=Math.sin(yaw);
 const overlaps=(p,r)=>{
  const dx=p.x-x,dz=p.z-z;
  if(Math.abs(dx)>3.5||Math.abs(dz)>3.5)return false;
  const forward=dx*d+dz*c;
  return Math.abs(dx*c-dz*d)<w+r&&forward> -R-r&&forward<F+r
 };
 if(!s.atHome&&overlaps(s,.42))return 'player';
 for(const g of residents){
  if(g===guests[0])continue;
  const h=g===rider?courier:g.hero;
  if(h.visible&&overlaps(h.position,g===rider?.54:.36))return 'npc'
 }
 return ''
}
function laneClosed27(p,x,z){
 if(!auto.visible||!ticket||Math.abs(x)>1.65||Math.abs(x)>=Math.abs(p.x)||z<2.35||z>5.85)return false;
 if(Math.abs(p.x)<1.65)return false;
 const mode=guests[0].state;
 return ['turn','parking','driving','merge'].includes(mode)&&Math.abs(auto.position.z-z)<2.78
}
function moveClientCar(g,dt){
 g.blocked='';
 const brake=(x,z,a)=>{
  g.blocked=occupied27(x,z,a);
  if(g.blocked)g.speed=0;
  return !!g.blocked
 };
 const p=auto.position,h=traffic[0].position,r=4.34,ax=currentCar.spec[3];
 const state=g.state;
 if(state==='approach'||state==='away'){
  if(!auto.visible){if(h.x>41)return;auto.visible=true}
  let gap=state==='approach'?p.x+r+ax:Infinity;
  if(h.x<p.x)gap=Math.min(gap,p.x-h.x-5.55);
  if(crossingBusy()&&p.x>=15.55)gap=Math.min(gap,p.x-15.55);
  gap=Math.max(0,gap);
  let step=Math.min(gap,approachSpeed(g,Math.min(8.2,Math.sqrt(13*gap)),dt));
  if(!step)g.speed=0;
  p.x-=step;roll(auto,step);
  if(state==='approach'&&p.x<=-r-ax+.001){g.state='turn';p.x=-r-ax;g.angle=0;g.speed=0;g.stop=.37}
  if(p.x<=-23){ticket=null;auto.visible=false;g.state=null;wait=11-s.rating}
 }else if(state==='turn'||state==='merge'){
  if((g.stop-=dt)>0)return;
  const back=state==='turn';
  const prev=g.angle;
  g.angle=T.MathUtils.clamp(g.angle+(back?1:-1)*approachSpeed(g,back?3.15:4.2,dt)/r,0,Math.PI/2);
  const nx=-r+r*Math.sin(g.angle)-ax*Math.cos(g.angle),nz=7.23-r+r*Math.cos(g.angle)+ax*Math.sin(g.angle);
  if(brake(nx,nz,-Math.PI/2+g.angle)){g.angle=prev;return}
  p.x=nx;p.z=nz;
  auto.rotation.y=-Math.PI/2+g.angle;
  roll(auto,(prev-g.angle)*r,-1/r);
  if(g.angle===Math.PI/2)g.state='parking';
  if(!g.angle)g.state='away'
 }else if(state==='parking'||state==='driving'){
  const entering=state==='parking';
  if(!entering&&p.z>=2.4&&h.x<=5&&h.x> -8.7){g.speed=0;return}
  const gap=entering?p.z+.67:7.23-r+ax-p.z;
  const step=Math.min(gap,approachSpeed(g,entering?Math.min(3.1,Math.sqrt(9*gap)):3.4,dt))*(entering?-1:1);
  if(brake(p.x,p.z+step,auto.rotation.y))return;
  p.z+=step;roll(auto,step);
  if(entering&&p.z<=-.669){p.z=-.67;g.state='exiting';g.exit=0;g.speed=0}
  if(!entering&&p.z>=7.23-r+ax-.001){p.z=7.23-r+ax;g.state='merge';g.angle=Math.PI/2}
 }
 if(s.z<5.7&&p.z<8&&Math.abs(s.x-p.x)<3&&Math.abs(s.z-p.z)<3&&!valid(s.x,s.z)){
  // Move out of the driveway once, so a reversing car cannot push the player into the wall.
  const side=s.x<p.x?-1:1;
  if(Math.abs(s.x)<1.5&&valid(side*1.68,s.z))s.x=side*1.68;
  else clearPlayerSpace()
 }
}
function waitForCar(g,dt,t){
 if(g.seat)return;
 if(g.walk.length){walkPath(g,dt,t,1.6);return}
 const p=g.hero.position;
 if(s.sofa){
  if(Math.abs(p.z+.16)>.01||p.x<2.8){g.walk=[[2.24,-.16],[2.99,-.16]];return}
  g.hero.rotation.y=-Math.PI/2;sit(g,true,.14)
 }else{
  g.hero.rotation.y=-Math.PI/2;g.pause-=dt;
  if(g.pause<=0){g.pause=1.4+rand()*1.8;g.walk=[[2.44,p.z>0?-1.38:1.38]]}
 }
}
for(let j of [-1,1]){
 const chair=group(nails,0,0,j*.84);
 cyl(chair,metal,0,.1,0,.31,.11);cyl(chair,metal,0,.31,0,.065,.37);
 obj(chair,0xbe6189,0,.51,0,.83,.15,.71);
 obj(chair,0xbe6189,0,.9,j*.35,.83,.78,.13)
}
function manicurePose(g,customer,working){
 const p=g.hero;
 p.position.set(6.13,.14,customer?-.76:-2.44);
 p.rotation.y=customer?Math.PI:0;
 sit(g,true,.14);
 const stroke=working?Math.sin(performance.now()*.009):0;
 for(let i of [1,3]){
  g.limbs[i].elbow.rotation.x=-.20;
  g.limbs[i].rotation.x=-1.49+(customer?0:.045*stroke);
  g.limbs[i].rotation.z=(i===1?1:-1)*.1
 }
 p.rotation.z=customer?0:.04*stroke
}
// Маршрут вдоль четырёх сторон автомобиля. Мастер выходит на позицию до включения инструмента.
const circuit=[[-1.88,2.03],[1.88,2.03],[1.88,-3.47],[-1.88,-3.47]];
const nozzle=group(scene),gun35=group(nozzle),blade35=group(nozzle);
obj(gun35,dark,0,-.045,0,.058,.17,.073).rotation.x=.22;
obj(gun35,gold,0,.04,.055,.084,.085,.245);
obj(gun35,metal,0,.04,.247,.031,.031,.17);
obj(gun35,dark,0,.04,.332,.053,.054,.06);
obj(blade35,dark,0,0,.04,.05,.06,.19);
obj(blade35,gold,0,.023,.14,.212,.088,.028);
obj(blade35,teal,0,.076,.14,.232,.023,.035);
nozzle.traverse(o=>o.castShadow=false);
const spray=obj(scene,white,0,0,0,.031,.031,1);
nozzle.visible=spray.visible=false;nozzle.castShadow=spray.castShadow=false;
function detailWorker(dt,t){
 const g=crew[0],h=g.hero,p=h.position;
 nozzle.visible=spray.visible=false;
 if(!s.workers)return;
 if(guests[0].state!=='ready'){
  if(!g.idle){
   const side=p.x<0?-1:1;
   g.walk=[[side*1.88,p.z],[side*1.88,.75]];g.target=null;g.idle=true
  }
  if(walkPath(g,dt,t))walkPose(g,t,false);
  return
 }
 g.idle=false;
 const remaining=targets.filter(m=>m.left>0);
 if(!remaining.length)return;
 if(!g.target?.left||!remaining.includes(g.target)){
  const pos=m=>m.mesh.position;
  const near=m=>Math.hypot(pos(m).x-p.x,pos(m).z+auto.position.z-p.z);
  g.target=remaining.sort((a,b)=>near(a)-near(b))[0];
  const q=pos(g.target),z=q.z+auto.position.z;
  const normal=g.target.mesh.userData.normal;
  const side=normal&&(Math.abs(normal.x)>.6||g.target.mesh.userData.area==='крыша');
  const dest=side?[Math.sign(q.x)*1.88,z]:[q.x,z>auto.position.z?2.03:-3.47];
  const pointOnRing=(x,z)=>Math.abs(x)>1.45?(x<0?3:1):(z>0?0:2);
  const a=pointOnRing(p.x,p.z),b=pointOnRing(...dest);
  g.walk=[];
  if(a!==b){
   const clockwise=(b-a+4)%4===1||((b-a+4)%4===2&&Math.hypot(p.x-circuit[(a+1)%4][0],p.z-circuit[(a+1)%4][1])<Math.hypot(p.x-circuit[a][0],p.z-circuit[a][1]));
   for(let k=a;k!==b;k=(k+(clockwise?1:3))%4)g.walk.push(circuit[(k+(clockwise?1:0))%4])
  }
  g.walk.push(dest)
 }
 if(!walkPath(g,dt,t,2.28+.28*s.skill))return;
 let q=g.target.mesh.position,x=q.x,z=q.z+auto.position.z;
 h.rotation.y=Math.atan2(x-p.x,z-p.z);
 let swing=.09*Math.sin(t*.021);
 g.limbs[1].rotation.x=-1.47+swing;
 g.limbs[3].rotation.x=-1.31-swing;
 if(phase==='foam'&&s.foam<.12&&g.target.left===1)return;
 nozzle.visible=true;spray.visible=phase!=='tint';gun35.visible=spray.visible;blade35.visible=!spray.visible;
 const dx=x-p.x,dz=z-p.z;
 nozzle.position.set(p.x+dx*.32,1.12+swing,p.z+dz*.32);
 nozzle.rotation.y=h.rotation.y;
 const start=nozzle.position;
 if(!spray.visible){
  nozzle.position.y=q.y+swing;
  nozzle.position.x+=Math.cos(h.rotation.y)*swing;
  nozzle.position.z-=Math.sin(h.rotation.y)*swing
 }else{
 spray.position.set((x+start.x)/2,(q.y+start.y)/2,(z+start.z)/2);
 spray.scale.z=Math.hypot(x-start.x,q.y-start.y,z-start.z);
 spray.lookAt(x,q.y,z);
 }
 workAt(targets.indexOf(g.target),dt*(s.extras.tools?1.15:1)*(1+.25*s.skill)*(phase==='tint'?.23:polishing?.36:1.9),null,null,true)
}
