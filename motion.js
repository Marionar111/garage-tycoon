'use strict';
// Переход ведёт в проход между домами. Концы дороги скрыты внутри тоннелей.
for(const x of [-23,39]){
 for(const z of [4.8,12.7])obj(scene,metal,x,2,z,12,4,1.9);
 obj(scene,metal,x,4.2,8.75,12,.8,10);
 obj(scene,0x101921,x+(x<0?-4:4),2,8.75,.4,4,7);
 obj(scene,0x101921,x+(x<0?-1:1),2,8.75,.4,4,7)
}
obj(scene,0x918a7f,12,-.06,17,6,.1,10);
obj(scene,0xbc9986,12,2.1,18,8,4.2,1.2);
obj(scene,0xb78060,13.4,1.9,14.4,3.8,3.8,.7);
sign(scene,'ДВОР  12',13.4,2.38,14.01,2,.48).rotation.y=Math.PI;
for(const x of [10.33,13.67]){
 cyl(scene,metal,x,1.3,11.94,.055,2.6);
 let board=sign(scene,'▲',x,2.47,11.94,.65,.64,'#1662a8');
 board.rotation.y=Math.PI
}
function sit(g,yes,height=.12){
 g.seat=yes;g.hero.position.y=yes?height:0;
 for(let i of [0,2]){
  g.limbs[i].rotation.x=yes?-1.49:0;
  g.limbs[i].knee.rotation.x=yes?1.49:0
 }
}
function enterStreet(g,x,z,lane){
 const cross=12+lane;
 g.hero.position.set(14.55,0,16.05);g.hero.visible=true;
 g.walk=[[10.65,16.05],[10.65,13.1],[cross,12.25],[cross,5.04],[x,4.14],[x,z]];
 g.outPath=[[x,4.14],[cross,5.04],[cross,12.25],[10.65,13.1],[10.65,16.05],[14.55,16.05]]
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
 h.rotation.y=Math.atan2(dx,dz);walkPose(g,t,true);
 if(d<=step){
  p.set(x,0,z);g.walk.shift();
  if(!g.walk.length){walkPose(g,t,false);return true}
 }else{p.x+=step*dx/d;p.z+=step*dz/d}
 return false
}
function crossingBusy(){
 return [...guests,...dancers].some(({hero:h})=>h.visible&&Math.abs(h.position.x-12)<1.55&&h.position.z>5.09&&h.position.z<12.15)
}
function moveTraffic(dt){
 const busy=crossingBusy();
 traffic.forEach((v,i)=>{
  let p=v.position,dir=i?-1:1,d=(12-p.x)*dir;
  if(busy&&d>=3.55&&d<4.4)return;
  if(!i&&ticket){
   const dx=auto.position.x-p.x;
   if(auto.position.z>4&&dx>0&&dx<5.4)return;
   if(['turn','parking','driving','merge'].includes(guests[0].state)&&p.x< -5&&p.x>-6.3)return
  }
  p.x+=dir*dt*(i?7:6.7);
  if(p.x>39)p.x=-23;
  if(p.x< -23)p.x=39
 })
}
function moveClientCar(g,dt){
 const p=auto.position,h=traffic[0].position,r=3.55;
 if(g.state==='approach'||g.state==='away'){
  if(h.x>p.x&&h.x-p.x<5.2)return;
  if(g.state==='away'&&crossingBusy()&&12-p.x>=3.55&&12-p.x<4.55)return;
  p.x+=dt*8.2;
  if(g.state==='approach'&&p.x>=r){g.state='turn';p.x=r;g.angle=0}
  if(p.x>=39){ticket=null;auto.visible=false;g.state=null;wait=7-s.rating}
 }else if(g.state==='turn'||g.state==='merge'){
  const back=g.state==='turn';
  g.angle=Math.max(0,Math.min(Math.PI/2,g.angle+(back?1:-1)*dt*.99));
  p.x=r-r*Math.sin(g.angle);p.z=7.23-r+r*Math.cos(g.angle);
  auto.rotation.y=Math.PI/2-g.angle;
  if(g.angle===Math.PI/2)g.state='parking';
  if(!g.angle)g.state='away'
 }else if(g.state==='parking'||g.state==='driving'){
  const entering=g.state==='parking';
  if(!entering&&p.z>=2.55&&h.x>=-4.9&&h.x<6.2)return;
  p.z+=dt*(entering?-3.2:3.4);
  if(entering&&p.z<=-.67){p.z=-.67;g.state='exiting';g.exit=0}
  if(!entering&&p.z>=7.23-r){p.z=7.23-r;g.state='merge';g.angle=Math.PI/2}
 }
 if(Math.abs(s.x-p.x)<1.51&&Math.abs(s.z-p.z)<2.4)s.x=p.x+(s.x<p.x?-1.57:1.57)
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
  g.limbs[i].rotation.x=-1.42+(customer?0:.1*stroke);
  g.limbs[i].rotation.z=(i===1?1:-1)*.19
 }
 p.rotation.z=customer?0:.04*stroke
}
// Маршрут вдоль четырёх сторон автомобиля. Мастер выходит на позицию до включения инструмента.
const circuit=[[-1.88,2.03],[1.88,2.03],[1.88,-3.47],[-1.88,-3.47]];
const nozzle=obj(scene,gold,0,0,0,.095,.095,.42);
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
  const side=Math.abs(q.x)>.91||g.target.mesh.userData.area==='крыша';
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
 nozzle.visible=spray.visible=true;
 const dx=x-p.x,dz=z-p.z;
 nozzle.position.set(p.x+dx*.32,1.12+swing,p.z+dz*.32);
 nozzle.rotation.y=h.rotation.y;
 const start=nozzle.position;
 spray.position.set((x+start.x)/2,(q.y+start.y)/2,(z+start.z)/2);
 spray.scale.z=Math.hypot(x-start.x,q.y-start.y,z-start.z);
 spray.lookAt(x,q.y,z);
 workAt(targets.indexOf(g.target),dt*(1+.25*s.skill)*(polishing?.36:1.9))
}
