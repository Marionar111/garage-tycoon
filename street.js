'use strict';
// Старые сохранения могли оставлять игрока посреди проезжей части.
s.z=Math.min(s.z,4.8);
const bounce={y:0,v:0,count:0,combo:0,idle:0};
function onMat(x=s.x,z=s.z){
 return s.stage>=8&&Math.hypot(x-17.7,z+2)<1.25
}
function launch(){
 if(!onMat()||bounce.y>0||bounce.v>0)return;
 bounce.combo=bounce.count&&bounce.idle<.48?bounce.combo+1:0;
 bounce.v=4.5+.25*bounce.combo;bounce.idle=0
}
function streetTick(dt){
 traffic.forEach((v,i)=>{
  let x=v.position.x,dir=i?-1:1;
  let crossing=ticket&&Math.abs(v.position.z-auto.position.z)<3.6;
  if(crossing&&dir*x<0&&Math.abs(x)<4.4)return;
  v.position.x+=dir*dt*(i?7:5.7);
  if(dir*(v.position.x-8)>40)v.position.x=8-dir*40
 });
 if(!onMat()){Object.assign(bounce,{count:0,combo:0,idle:0,v:0,y:0});return}
 if(bounce.v||bounce.y){
  bounce.y+=bounce.v*dt-6*dt*dt;bounce.v-=12*dt;
  if(bounce.y<=0){
   bounce.v=bounce.y=0;
   if(++bounce.count===5){
    let bonus=bounce.combo*250;
    bounce.count=bounce.combo=0;
    earn(3200+bonus,bonus?'Попали в ритм! Сторож тоже прыгал.':'После батута чувствую себя на 39!')
   }
  }
 }else bounce.idle+=dt
}
sign(rooms[2].inside,'СТАРТ ↓',1.7,1.33,-5.58,2,.52,'#d85821');
const pathLights=group(rooms[2].inside);
for(let k=0;k<5;k++){
 obj(pathLights,0x263346,1.7,.035,1.5-k*.4,.65,.02,.18);
 obj(pathLights,gold,1.7,.052,1.5-k*.4,.45,.02,.08)
}
function walkPose(g,t,moving){
 g.limbs.forEach((l,k)=>l.rotation.x=moving?Math.sin(t*.013)*[.56,-.52,-.56,.52][k]:0)
}
function driveClient(g,dt,t){
 if(!ticket)return;
 const h=g.hero,carPos=auto.position;
 if(g.state==='parking'||g.state==='driving'){
  const entering=g.state==='parking';
  h.visible=false;
  carPos.z+=dt*(entering?-3.4:3.6);
  if(Math.abs(s.x)<1.48&&Math.abs(s.z-carPos.z)<2.47)s.x=s.x<0?-1.57:1.57;
  if(entering&&carPos.z<=-1.5){
   carPos.z=-1.5;g.state='exiting';g.exit=0
  }else if(!entering&&carPos.z>10){
   ticket=null;auto.visible=false;g.state=null;wait=7-s.rating
  }
  return
 }
 if(g.state!=='boarding'&&g.state!=='exiting')return;
 const leaving=g.state==='boarding';
 g.exit=Math.min(1,Math.max(0,g.exit+dt*(leaving?-.72:.72)));
 let f=g.exit;
 driverDoor.rotation.y=-1.13*Math.min(1,f*5,(1-f)*5);
 h.visible=f>.19;h.position.set(.66+Math.min(1,f*1.35)*1.48,0,-1.62+f*.23);
 h.rotation.y=leaving?-1.57:1.57;walkPose(g,t,true);
 if(f===0){g.state='driving';h.visible=false}
 if(f===1){
  g.state='ready';h.rotation.y=0;walkPose(g,t,false);
  if(!s.workers&&Math.abs(s.x)<3&&s.z>0&&s.z<5)Object.assign(s,{x:0,z:2.55,yaw:0,pitch:-.39})
 }
}
// Гость проходит по проходу между столами и возвращается тем же путём.
crew[2].hero.position.set(11.25,0,-2.61);
const vapor=group(scene,9.78,1.61,-3.04);
const mist=new T.MeshBasicMaterial({color:0xe9e6ff,transparent:true,opacity:.23,depthWrite:false});
for(let i=0;i<6;i++)obj(vapor,white,0,0,0,1,1,1,new T.IcosahedronGeometry(.1,1)).material=mist;
vapor.visible=false;
const hose=obj(scene,dark,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3([
 new T.Vector3(10.81,1.06,-2.09),new T.Vector3(10.39,.72,-2.39),
 new T.Vector3(10.08,1.12,-2.75),new T.Vector3(9.78,1.54,-3.12)
]),18,.028,5));
hose.visible=false;
function loungeVisit(g,dt,t){
 const h=g.hero;
 if(g.state==='seated'){
  g.rest=Math.max(0,g.rest-dt);
  const phase=(20-g.rest)%4;
  g.limbs[1].rotation.x=-.55-Math.min(1,phase*2,4-phase)*1.48;
  h.rotation.y=.07*Math.sin(t*.0018);
  vapor.visible=phase>1.3;
  vapor.children.forEach((m,i)=>{
   let r=(phase-1.3)*.36+i*.035;
   m.position.set(Math.sin(i*3+r)*.16,r*.75,.25+r*.37);
   m.scale.setScalar(Math.max(.01,Math.sin(r*3.1))*1.23)
  });
  if(!g.rest){
   vapor.visible=hose.visible=false;h.position.y=0;walkPose(g,t,false);
   g.state='fromSofa';g.route=[[8.33,-3.15],[8.33,-.32],[9.9,.26]]
  }
  return true
 }
 if(!['toSofa','fromSofa'].includes(g.state))return false;
 let [x,z]=g.route[0],dx=x-h.position.x,dz=z-h.position.z,d=Math.hypot(dx,dz),step=dt*2.7;
 h.rotation.y=Math.atan2(dx,dz);walkPose(g,t,true);
 if(d<=step){
  h.position.set(x,0,z);g.route.shift();
  if(!g.route.length){
   h.rotation.y=0;walkPose(g,t,false);
   if(g.state==='toSofa'){
    g.state='seated';g.rest=20;h.position.y=.23;
    g.limbs[0].rotation.x=g.limbs[2].rotation.x=-1.42;
    hose.visible=true
   }else g.state='out'
  }
 }else{h.position.x+=dx*step/d;h.position.z+=dz*step/d}
 return true
}
const decorNames=[['Клетчатый финиш','Гоночный красный'],['Сакура','Северное сияние'],['Солнечный зал','Клубная ночь']];
const themes=[[0x11a5a1,0xc6412d],[0xf57bad,0x725ae5],[0xff9525,0x3861cb]];
const designs=rooms.map(({inside},i)=>themes[i].map((c,k)=>{
 const a=group(inside);
 for(let j of [-1,1]){
  obj(a,c,j*3.79,1.5,-1.92,.05,2.95,7.56);
  obj(a,white,j*3.74,2.96,-1.92,.08,.08,7.54);
  obj(a,c,j*3.12,2.03,2.12,.13,4,.09);
  for(let n=0;n<6;n++){
   if(!i)for(let l=0;l<2;l++)obj(a,(l+n)%2?dark:white,j*3.73,1.43+l*.56,n*.56-3,.04,.56,.56);
   if(i===1)obj(a,n%2?white:c,j*3.68,1.77+Math.sin(n)*.42,n*.91-4,.08,.48,.48,new T.IcosahedronGeometry(1,1));
   if(i===2)obj(a,white,j*3.71,1.6,n*.93-4,.07,2.6,.24).rotation.x=.4
  }
 }
 for(let n=0;n<5;n++)obj(a,c,0,4.12,-4.5+n*1.45,6.6,.06,.12);
 sign(a,decorNames[i][k].toUpperCase(),0,3.8,-5.52,4.4,.51,k?'#202337':'#135456');
 a.visible=false;return a
}));
function applyDecor(){designs.forEach((pair,i)=>pair.forEach((g,k)=>g.visible=s.decor[i]===k+1))}
function decorShop(){
 return names.map((name,i)=>{
  let text='<h3>0'+(i+1)+' · '+name+'</h3>';
  if(s.stage<[4,5,8][i])return text+'<p>Сначала арендуй бокс в «Объявах».</p>';
  const apply=k=>{s.decor[i]=k;sync();openPage('shop')};
  if(!s.styles?.[i])return text+'<p>'+decorNames[i].join(' или ')+'</p>'+buy('Оба стиля',3200,()=>{s.styles??={};s.styles[i]=true;s.decor[i]=1},'shop');
  return text+'<div class="duo-table">'+['Без отделки',...decorNames[i]].map((label,k)=>btn((s.decor[i]===k?'✓ ':'')+label,()=>apply(k))).join('')+'</div>'
 }).join('')
}
