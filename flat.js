'use strict';
// The district keeps running while the player uses a separate indoor camera.
s.flat??={x:.65,z:2.17,visited:false};
s.prizes??={};
let interior=null;
const flatDoor=()=>!current39()&&Math.hypot(s.flat.x-.65,s.flat.z-(topFlat()?5.46:2.94))<1.45;
function goHome(){
 if(sequence||s.atHome||s.failed)return;
 const from={x:s.x,z:s.z,yaw:s.yaw,pitch:s.pitch}
 toggleBar(false);startRide(true)
 Object.assign(sequence,{kind:'board',from,duration:5.35})
 fade26.style.opacity='0'
}
function enterApartment(){
 if(sequence||s.atHome||s.failed)return;
 if(s.stage<4&&!s.flat.visited&&s.lockedUnit===1){
  s.notes.unshift(words('Автобус №12 · обратно через входную дверь','Bus 12 · return via the front door'))
 }
 s.atHome=true;
 Object.assign(s.flat,{...entry39(),visited:true});
 s.yaw=.12;s.pitch=-.085;
 freeJump.y=freeJump.v=walking=0;
 keys.clear();touchInput.reset?.();toggleBar(false);
 lastHint='';sync()
}
function goToGarages(){
 if(!s.atHome||!flatDoor()||sequence)return;
 toggleBar(false);
 freeJump.y=freeJump.v=walking=0;
 startRide(true)
}
function flatAction(){
 const parcel=packed().find(homeBox);
 if(parcel)return [goods(parcel.id).title,words('Распаковать','Unpack'),()=>install(parcel)];
 if(flatDoor())return [words('У входной двери · маршрут №12','Front door · Route 12'),words('Поехать к гаражам','Return to the garages'),goToGarages];
 const tv=tvAction36();if(tv)return tv;
 const pc=['flatPC','studio39'].filter(id=>s.extras[id]&&nearPiece(id,1.62)).sort((a,b)=>pieceDistance(a)-pieceDistance(b))[0]
 const sleeper=night34()&&bed34();
 if(sleeper&&(!pc||pieceDistance(sleeper.id)<pieceDistance(pc)))
  return [words('Отдых · доход 50%','Rest · 50% income'),words('Спать до 07:00','Sleep until 07:00'),()=>openPage('sleep34')];
 if(pc&&(!s.extras.flatLight||!nearPiece('flatLight',1.26)||pieceDistance(pc)<=pieceDistance('flatLight')))
  return [words('Домашний компьютер','Home computer'),words('Включить ПК','Turn on PC'),()=>openPage('desktop')];

 if(s.flat.x< -3.48&&s.flat.z> -3)return [s.flat.finishes.sink?words(...suites33.sink[s.flat.finishes.sink].slice(0,2)):s.extras.flatBath?words('Новая тумба с подсветкой','New vanity'):s.flat.home>1?words('Ванная','Bathroom'):words('Ванная · старая тумба','Bathroom · worn vanity'),'HouseShop',()=>{houseTab=5;openPage('house')}]
 if(sets383.get('flatLight').some(a=>s.extras[a.id]&&nearPiece(a.id,1.26))&&homeSun31()<.85)
  return [words('Торшер','Floor lamp'),s.flat.dark?words('Включить','Switch on'):words('Выключить','Switch off'),()=>{s.flat.dark=!s.flat.dark;sync()}];
 return [words('Квартира · H для планировки','Home · H to arrange'),words('Планировщик','Room planner'),()=>beginPlan()]
}
function roomClear(x,z){
 if(topFlat()&&x< -3.14&&z>=-3.34){
  if(Math.abs(x+5.68)<.39&&z< -2.72)return true
  return x> -6.21&&x< -3.78&&z> -2.73&&z< -.215&&!(x> -5.21&&z< -2.19)&&!(x> -4.64&&z> -.95)
 }
 if(x< -3.14&&!topFlat()){
  if(x> -3.76)return z> -1.653&&z< -.966
  return x> -5.01&&z> -2.13&&z< -.281&&!(x> -4.62&&z> -.923)
 }
 return clearRoom30(x,z)
}
function moveFlat(dx,dz){
 const p=s.flat,x=p.x,z=p.z;
 if(roomClear(x+dx,z))p.x+=dx;
 if(roomClear(p.x,z+dz))p.z+=dz;
 const moved=Math.hypot(p.x-x,p.z-z);
 walking=moved&&!freeJump.y?walking+moved*7:0;
 walkSound(moved)
}
function syncFlat(){
 if(s.stage>=4&&s.prizeHint===undefined){
  s.prizeHint=true;
  s.notes.unshift(words('Достижения · забирай награды в телефоне','Achievements · claim rewards on your phone'))
 }
 $('miniMap').hidden=!!s.atHome;
 if(!s.atHome)return;
 if(!roomClear(s.flat.x,s.flat.z))Object.assign(s.flat,entry39());
 if(interior)interior.refresh()
}
function homeSun31(){
 const t=(s.clock%1440-780)*Math.PI/720
 return T.MathUtils.clamp((Math.cos(t)+.18)*2,0,1)
}
function renderFlat(){
 interior??=buildApartment();
 const view=interior.view;
 view.aspect=camera.aspect;view.fov=camera.fov;view.zoom=camera.zoom;
 view.updateProjectionMatrix();
 view.position.set(s.flat.x,1.58+Math.min(.62,freeJump.y)+.024*Math.sin(walking),s.flat.z);
 view.rotation.set(s.pitch,s.yaw,0,'YXZ');
 interior.lighting();interior.slideDoor();broadcast36();
 interior.hands[0].rotation.z=-s.clock*Math.PI/360;
 interior.hands[1].rotation.z=-s.clock*Math.PI/30;
 updateTrack();
 cameraView32(view,interior.world)
}
function rugPattern(){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=600;
 const c=cv.getContext('2d');
 if(c.createImageData){
  const cream='#ecc98e',red='#89232e',gold='#d9854b',blue='#193644';
  function diamond(x,y,r,color){
   c.fillStyle=color;c.beginPath();c.moveTo(x-r,y);c.lineTo(x,y-r*.76);c.lineTo(x+r,y);c.lineTo(x,y+r*.76);c.fill()
  }
  function flower(x,y,r){
   for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    diamond(x+r*.75*Math.cos(a),y+r*.75*Math.sin(a),r*.32,j%2?gold:cream)
   }
   diamond(x,y,r*.54,blue);diamond(x,y,r*.23,cream)
  }
  for(const [inset,color] of [[0,cream],[6,blue],[16,gold],[22,red],[34,cream],[39,blue],[86,gold],[91,red],[102,cream],[107,red]]){
   c.fillStyle=color;c.fillRect(inset,inset,1024-2*inset,600-2*inset)
  }
  for(let i=0;i<24;i++)for(const y of [62,538])flower(63+i*39,y,18);
  for(let i=0;i<11;i++)for(const x of [62,962])flower(x,101+i*40,18);
  for(let i=0;i<13;i++)for(let j=0;j<6;j++)flower(133+i*63,142+j*63,12);
  for(const x of [242,512,782]){
   const r=x===512?205:125;
   for(const [f,color] of [[1,cream],[.95,blue],[.84,gold],[.8,red],[.65,cream],[.59,blue]])diamond(x,300,r*f,color);
   flower(x,300,r*.41)
  }
  c.fillStyle='#20061335';
  for(let i=0;i<600;i+=3)c.fillRect(0,i,1024,1)
 }
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 return new T.MeshStandardMaterial({map,roughness:1})
}
function buildApartment(){
 const world=new T.Scene(),view=new T.PerspectiveCamera(72,1,.035,s.flat.home>1?240:50);
 const shell=group(world),pieces={},wood=0x9b5b39,oak=0xd69a64,ivory=0xffeed3,walnut=0x542f25;
 const wallpaper=roomPaper()
 const b=(color,x,y,z,w,h,d,...args)=>{
  const o=obj(shell,color,x,y,z,w,h,d,...args)
  if(color===0xcebea2||color===0xd0bea5)wallpaper.wall(o,Math.max(w,d),h)
  return o
 }
 const sky=new T.HemisphereLight(0xfff0dc,0xc28b73,1);
 function light(color,x,y,z,power,range){
  const bulb=new T.PointLight(color,power,range);bulb.position.set(x,y,z);world.add(bulb);return bulb
 }
 world.add(sky);
 const day=light(0x9acfff,2.95,1.94,.04,4,7);
 const ceiling=light(0xffd095,0,2.09,.14,8.5,7);
 const reading=light(0xffab5b,-2.8,1.53,-2.24,0,4);
 const diffuser=new T.MeshBasicMaterial({color:0xfff9d1})
 const suite=roomShell39(world,shell,wallpaper,light)
 b(home39().id<2?ivory:0xfaf8f1,0,2.73,0,7,.14,6.2)
 const pent=topFlat(),west=pent?-7.61:-6.27,mid=(west-3.49)/2,width=-3.51-west
 if(pent)b(0xd0bea5,-3.47,1.34,0,.14,2.7,6.08)
 else{
  for(const [z,len] of [[-2.45,1.14],[1.13,3.8]])b(0xd0bea5,-3.47,1.34,z,.14,2.7,len)
  b(0xd0bea5,-3.47,2.446,-1.325,.14,.51,1.15)
 }
 b(0xcfdad2,mid,2.72,-1.48,width+.08,.12,3.25)
 b(0x596760,mid,-.06,-1.48,width+.08,.125,3.26)
 b(0x799687,west,1.32,-1.48,.13,2.7,3.24)
 b(0x799687,mid,1.32,.086,width,2.7,.1)
 if(pent){
  for(const [a,end] of [[-7.56,-6.28],[-5.08,-3.51]])b(0x799687,(a+end)/2,1.33,-3.037,end-a,2.66,.074)
  b(0x799687,-5.68,2.435,-3.037,1.2,.45,.074)
 }else b(0x799687,mid,1.32,-3.04,width,2.7,.1)
 const jamb=group(shell,pent?-5.68:-3.45,0,pent?-3.07:-1.325)
 if(pent)jamb.rotation.y=Math.PI/2
 for(const z of [-.555,.555])obj(jamb,pent?0x343338:0x986842,0,1.1,z,.23,2.2,.086)
 obj(jamb,pent?0x343338:wood,0,2.2,0,.23,.093,1.21)
 obj(jamb,pent?0xb7ac94:wood,0,.018,0,.25,.036,1.14)
 const leaf=group(world,pent?-5.68:-3.469,0,pent?-3.07:-1.325)
 if(pent)leaf.rotation.y=Math.PI/2
 const panel=(...args)=>obj(leaf,...args)
 if(pent){
  panel(0x3d4145,0,1.09,0,.058,2.144,1.091)
  for(const sign of [-1,1]){
   panel(0xeee9dd,.034*sign,1.09,0,.018,2.096,1.048)
   panel(0x34383b,.053*sign,1,.397,.024,.266,.046)
  }
 }else{
 panel(wood,0,1.09,0,.062,2.144,1.091)
 for(const side of [-1,1]){
  const face=side*.035
  panel(oak,face,1.073,0,.018,2.06,1.006)
  panel(walnut,face*1.35,1.579,0,.016,.826,.775)
  panel(0xa6c8c0,face*1.56,1.579,0,.016,.763,.712)
  for(let i=-8;i<=8;i++)panel(0xc0dad2,face*1.84,1.579,i*.041,.007,.76,.009)
  for(let i=-6;i<=6;i++)panel(wood,face*1.4,.559,i*.063,.017,.879,.019)
  panel(walnut,face*1.63,1.034,.395,.028,.252,.051)
  panel(0xe4b657,face*1.97,1.037,.395,.017,.218,.019)
 }
 }
 leaf.scale.x=.81;mergeFixed(leaf,[],true)
 let doorTime=performance.now(),slide=0
 const nearDoor=(x,z)=>pent?Math.abs(z+3.07)<1.36&&Math.abs(x+5.68)<.87:Math.abs(x+3.46)<1.36&&Math.abs(z+1.32)<.87
 function slideDoor(){
  const now=performance.now(),dt=Math.min(.1,(now-doorTime)/1000);doorTime=now
  suite.tick()
  const open=nearDoor(s.flat.x,s.flat.z)
  slide=T.MathUtils.clamp(slide+dt*(open?4.7:-2.2),0,1)
  if(pent)leaf.position.x=-5.68-1.11*slide*slide*(3-2*slide)
  else leaf.position.z=-1.325-1.11*slide*slide*(3-2*slide)
 }
 const finishes=finishRoom33(world)
 const bathroom=light(0xfff6de,mid,2.25,-1.62,pent?8:5.1,pent?5.1:3.9)
 for(const x of pent?[-6.78,-5.56,-4.25]:[-4.86])cyl(shell,white,x,2.59,-1.46,pent?.115:.21,.115).material=lightBox
 {
 const tub=group(shell,pent?-1.34:0)
 const b=(...v)=>obj(tub,...v)
 // Enamel tub with raised rim, plug and a hand shower.
 b(ivory,-5.7,.22,-1.77,.86,.43,2.13)
 b(0xadcfc5,-5.7,.45,-1.77,.74,.042,2.04)
 for(const d of [-1,1]){
  b(ivory,-5.7+.4*d,.532,-1.77,.094,.22,2.13)
  b(ivory,-5.7,.532,-1.77+d*1.03,.86,.22,.076)
 }
 cyl(tub,metal,-5.7,.48,-2.56,.055,.018)
 cyl(tub,metal,-5.69,1.41,-2.86,.022,1.21)
 b(metal,-5.69,1.99,-2.74,.043,.045,.276)
 cyl(tub,0x646e6a,-5.69,1.961,-2.59,.138,.05).rotation.x=.34
 b(metal,-5.69,.872,-2.864,.405,.074,.1)
 }
 if(pent){
  // Heated towel rail and a glass splash screen along the tub.
  for(const x of [-5.98,-5.35])b(metal,x,1.32,-.048,.035,1.14,.04)
  for(let j=0;j<10;j++)b(metal,-5.665,.82+j*.11,-.048,.67,.029,.035)
  for(const z of [-2.89,-1.99])b(0x35404a,-6.604,1.4,z,.03,1.51,.03)
  b(0x35404a,-6.604,2.155,-2.44,.03,.03,.93)
  b(white,-6.604,1.4,-2.44,.014,1.49,.89).material=new T.MeshStandardMaterial({transparent:true,opacity:.18,color:0x8ac7d3,depthWrite:false})
 }
 if(home39().id<2)for(let i=0;i<3;i++){
  cyl(shell,[0xe29960,0x3882a6,0xffedb6][i],-5.715+i*.145,.734,-.739,.047,.18)
  cyl(shell,white,-5.715+i*.145,.834,-.739,.033,.03)
 }

 for(let i=0;i<3;i++)b(ivory,-4.767,.042,-2.02+i*.054,.609,.008,.023)
 // Toilet and towel rail on the opposite wall.
 b(ivory,-4.122,.721,-.105,.48,.56,.218)
 soft(shell,ivory,-4.122,.255,-.386,.226,.226,.312)
 soft(shell,0xe3e1cf,-4.122,.436,-.385,.226,.032,.31)
 cyl(shell,metal,-4.122,1.013,-.118,.041,.018)
 if(!pent)b(metal,-4.92,1.696,-.103,.537,.033,.032)

 if(!pent)for(let i=0;i<2;i++)b(ivory,-4.92,1.1+i*.047,-.181,.353,.018,.012)
 function vanity(old){
  const v=piece(old?'oldBath':'flatBath',-4.414,-2.708)
  const c=old&&home39().id>1?0x969da0:old?0x94714a:0x1e635f
  v(c,0,.434,0,1.03,.838,.475)
  for(const d of [-1,1]){
   v(old&&home39().id>1?0xe8e5dd:old?0xb5905f:0x378071,.254*d,.429,.255,.49,.764,.04).rotation.z=old&&home39().id<2?d*.035:0
   v(old?0x534135:gold,d*.095,.665,.287,.097,.03,.046)
  }
  v(old?0xc0ad8b:ivory,0,.86,0,1.096,.074,.552)
  v(old?0xdfd7bd:white,0,.961,.07,.39,.117,.23,bauble)
  v(0x7d958f,0,1.034,.075,.32,.052,.191,bauble)
  v(metal,0,1.057,-.156,.038,.303,.035);v(metal,0,1.208,-.069,.037,.036,.204)
  v(c,0,1.753,-.197,.923,.951,.091)
  v(0xacd0d1,0,1.753,-.14,.79,.836,.034)
  if(old&&home39().id<2){
   for(let i=0;i<17;i++)v(0x745741,-.45+(i*7%17)*.054,.155+(i%6)*.097,.281,.038+.015*(i%4),.012,.013).rotation.z=i*.65
   for(let i=0;i<4;i++)v(0x5d7979,-.31+.048*i,1.481+i*.107,-.119,.009,.14,.007).rotation.z=i%2?.2:-.85
  }else{
   v(white,0,2.232,-.114,.827,.041,.077).material=lightBox
   for(let i=0;i<3;i++)v(0x359b8c,.43,.98+i*.069,.03,.109,.055,.277)
  }
 }

 const carpet=pieces.rug31=group(world)
 const rug=obj(carpet,0x952936,0,0,0,3.32,1.55,.012);
 rug.material=rugPattern();
 for(const x of [-1.67,1.67])for(let n=0;n<36;n++)obj(carpet,0xeece9c,x,-.73+n*.042,0,.066,.019,.008);
 // The entrance and a narrow tiled kitchenette.
 if(!pent){
 b(walnut,.65,1.1,2.94,1.17,2.2,.14);
 b(wood,.65,1.06,2.848,1.03,2.12,.068);
 for(const y of [.56,1.59])b(0x855036,.65,y,2.805,.8,.82,.025);
 b(0xdeae57,.99,1,2.75,.22,.043,.081);
 if(home39().id<2)b(0x33231f,.65,.018,2.53,1.19,.022,.54);
 }
 const appliances=group(world)
 {
 const b=(...v)=>obj(appliances,...v)
 b(0x41494b,-3.04,.93,.34,.52,.021,.72);
 for(const z of [.16,.53])cyl(appliances,0x13181b,-3.04,.96,z,.127,.03);
 soft(appliances,0xc85336,-3.04,1.107,.54,.162,.148,.16);
 cyl(appliances,dark,-3.04,1.24,.54,.086,.036);
 // A little enamel sink, a faucet and the old wall clock.
 b(0xa6aba5,-3.04,.935,1.5,.48,.036,.569);
 b(0x535f5b,-3.04,.958,1.5,.397,.022,.49);
 cyl(appliances,metal,-3.28,1.08,1.5,.024,.33);
 b(metal,-3.17,1.242,1.5,.26,.043,.046);
 cyl(appliances,metal,-3.05,1.2,1.5,.026,.097);
 for(let i=0;i<2;i++)cyl(appliances,i?0xf9dcbb:0x5a9073,-2.93,1.019,.821+i*.18,.069,.175);
 }
 if(home39().id>1){
  for(const [z,color] of [[1.18,0xc94130],[1.37,0x3278b2],[1.56,0x504b43]]){
   const radius=z===1.56?.059:.031
   cyl(shell,metal,-3.335,.49,z,radius,.14).rotation.z=Math.PI/2
   cyl(shell,color,-3.26,.49,z,radius+.008,.026).rotation.z=Math.PI/2
  }
  for(const z of [.23,.37,2.31]){
   b(ivory,-3.384,1.08,z,.042,.126,.126)
   for(const a of [-1,1])b(dark,-3.359,1.08,z+a*.021,.01,.016,.016)
  }
 }
 if(home39().id<2){
 cyl(shell,walnut,1.71,2.11,-2.924,.242,.077).rotation.x=Math.PI/2;
 cyl(shell,ivory,1.71,2.11,-2.88,.216,.022).rotation.x=Math.PI/2;
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6;
  b(walnut,1.71+Math.sin(a)*.177,2.11+Math.cos(a)*.177,-2.86,.014,.032,.01).rotation.z=-a
 }
 }
 const hands=[.092,.15].map(length=>{
  const pivot=group(world,1.71,2.11,-2.85);
  pivot.visible=home39().id<2;obj(pivot,dark,0,length/2,0,.014,length,.01);
  return pivot
 });
 b(0xfff9d1,-.16,1.23,2.961,.156,.162,.063);
 b(0xe5d6bc,-.16,1.236,2.919,.089,.092,.03);
 if(home39().id<2){
 // Deep window reveals, central heating and linen curtains.
 for(const side of [-1,1])b(0xd0bea5,3.47,1.34,side*2.17,.14,2.7,1.7);
 b(0xd0bea5,3.47,.412,0,.14,.83,2.72);
 b(0xd0bea5,3.47,2.53,0,.14,.32,2.72);
 }
 // A courtyard beyond the opening. The outside has its own unlit sky and window materials.
 const blueSky=new T.Color(0x86c9ee),nightSky=new T.Color(0x172753),sunset=new T.Color(0xf19c72)
 world.background=new T.Color(0x86c9ee)
 const panes=[0x243b59,0xffd48d,0xffe6bc,0xc0adff].map(color=>new T.MeshBasicMaterial({color}))
 const glassDay=new T.Color(0x7094ae),paneNight=panes.map((x,i)=>new T.Color([0x243b59,0xffd48d,0xffe6bc,0xc0adff][i]))
 let outside
 if(home39().id>1)outside=skyline39(shell,home39().id,panes)
 else{
 b(0xd5e8ff,16,-4.75,0,120,.26,125)
 // A few roofs and parked cars give the view scale even at a steep angle.
 for(let i=-8;i<=8;i++){
  const h=5+((i*37+77)%5)*1.47
  b(0x677e9b,29,h/2-4,i*4.77,3.8,h,4.7)
  b(0xb8cfe1,29,h-3.98,i*4.77,4,.13,4.77)
 }
 b(0x556279,8.48,-4.61,0,3.28,.034,65)
 for(const x of [6.8,10.15])b(0xf0f6ff,x,-4.56,0,.15,.116,65)
 for(let i=-6;i<=6;i++)b(0xced1c8,8.48,-4.577,3.54*i,.055,.013,1.54)
 for(const [z,color] of [[-5.3,0x813538],[.7,0x344256],[7,0x548399]]){
  b(color,11.44,-4.056,z,1.47,.72,3.38)
  b(0x254058,11.44,-3.49,z,1.31,.538,2.053)
  b(0xe4f2ff,11.44,-3.194,z,1.38,.096,2.092)
  b(0xe4f2ff,11.44,-3.701,z-1.388,1.439,.08,.644)
  for(const d of [-1,1]){
   cyl(shell,dark,10.723,-4.33,z+d*1.127,.29,.137).rotation.z=Math.PI/2
   b(color,11.44+d*.674,-3.492,z,.045,.505,.11)
   b(0xeed3a8,11.44+d*.5,-3.916,z-1.695,.32,.151,.021)
  }
 }
 function block(x,z,rows,cols,paint){
  const high=rows*2.35
  b(paint,x+1,high/2-5,z,2,high,cols*1.72)
  b(0xf4f6ff,x+1,high-4.9,z,2.4,.22,cols*1.72+.25)
  b(0x5d6576,x+.85,high-4.55,z+.32,.42,.9,.57)
  for(let j=0;j<rows;j++){
   const y=-3.65+j*2.35
   b(0x8c99a3,x-.026,y+.965,z,.075,.09,cols*1.72)
   for(let i=0;i<cols;i++){
    const a=z+(i-(cols-1)/2)*1.72,k=(i*17+j*31+j*i+cols)%11
    b(0xd0d5da,x-.048,y,a,.11,1.43,1.14)
    b(0x424e6b,x-.116,y,a,.05,1.24,.963).material=panes[k<5?0:k<8?1:k===9?3:2]
    b(0xe1e2df,x-.15,y,a+.096,.028,1.26,.052)
    if(i%4===1){
     b(0x677986,x-.369,y-.61,a,.758,.624,1.48)
     b(0xf4f7ff,x-.369,y-.285,a,.78,.073,1.52)
    }
   }
  }
 }
 block(14,-7.3,4,7,0xb7af9f);block(17.5,6.1,5,7,0x8293ae);block(24,-.26,3,7,0x9a8d84)
 // Return wings close both sightlines along the street.
 for(const side of [-1,1]){
  block(16,side*21,5,10,side>0?0xc1b59c:0x9dacc1)
  for(let j=0;j<3;j++){
   const x=2+j*8,z=side*(21+j*2);
   b(0xa6a7aa,x,1,z,8,12,3);
   b(0xe4f0ff,x,7,z,8.2,.22,3.2);
   for(let r=0;r<5;r++)for(let k=-2;k<=2;k++){
    const u=x+k*1.52,y=-3.48+2.32*r;
    b(0xecdfd7,u,y,z-side*1.52,1.23,1.45,.11)
    b(white,u,y,z-side*1.6,1.09,1.31,.06).material=panes[(k+r*3+j+6)%7<4?0:1+(r+j)%3]
    b(0xece1cf,u+.15,y,z-side*1.64,.045,1.31,.035)
   }
  }
  for(let i=0;i<7;i++){
   const z=side*(7+i*1.7)
   b(0x4c6471,6.1,-4,z,.073,1.22,.073)
   b(0x627785,6.1,-3.53,z+.85*side,.06,.085,1.74)
  }
 }
 for(const [x,z,h] of [[8,-3.3,6],[9,4.6,5.1],[12,2.4,4.2],[11,-6.76,4.8]]){
  cyl(shell,walnut,x,-3.8,z,.118,1.9)
  for(let j=0;j<3;j++){
   const radius=1.43-j*.34,y=-4+h*(.31+j*.215)
   for(let t=0;t<2;t++)b(t?0xeaf0ff:0x295759,x,y+t*.22,z,1,1,1,new T.CylinderGeometry(.02,radius-t*.035,h*.45,9))
  }
 }
 for(const z of [-8,-3.4,1.25,5.76]){
  cyl(shell,0x424957,10,-2.61,z,.068,4)
  b(0x354153,10,-.557,z,.55,.09,.55)
  b(0xffffff,10,-.719,z,.38,.27,.39).material=panes[1]
 }
 // Recessed sill, radiator and narrow curtains keep the usable floor clear.
 b(ivory,3.368,.84,0,.252,.083,2.84);
 for(const z of [-1.34,-.45,.45,1.34])b(ivory,3.4,1.61,z,.113,1.56,.078);
 for(const y of [.88,2.07,2.36])b(ivory,3.4,y,0,.1,.068,2.71);
 for(let i=-7;i<=7;i++)b(0xf6e3c9,3.314,.43,i*.153,.135,.56,.105);
 for(const side of [-1,1])for(let i=0;i<7;i++)b(i%2?0xa58661:0xc2a780,3.287+i%2*.043,1.36,side*(1.11+.081*i),.08,2.32,.11);
 }
 if(home39().id<2){
 cyl(shell,walnut,0,2.54,.14,.013,.32);

 b(white,0,2.337,.14,.31,.14,.31,bauble).material=diffuser
 cyl(shell,0xbc6c37,0,2.38,.14,.282,.112);
 }
 function piece(id,x,z){
  const node=pieces[id]=group(world,x,0,z);
  return (...args)=>obj(node,...args)
 }
 vanity(true);vanity(false)
 // Three interchangeable vanity assemblies with distinct bowls, mirrors and hardware.
 for(let n=1;n<=3;n++){
  const v=piece('sink36'+n,-4.414,-2.708);
  const [, , ,base,top,accent,trim]=suites33.sink[n];
  v(base,0,.51,0,1.02,.58,.49);
  v(top,0,.825,0,1.11,.056,.57);
  for(let j=0;j<2;j++){
   v(base,0,.37+.29*j,.26,1,.265,.043);
   v(trim,0,.439+.29*j,.295,.33,.019,.027)
  }
  if(n===1)for(let i=-13;i<=13;i++)v(accent,i*.036,.51,.283,.009,.55,.014)
  if(n===2){
   v(accent,0,.865,.045,.78,.024,.37);
   for(const j of [-1,1]){
    v(top,.39*j,.916,.045,.042,.14,.407)
    v(top,0,.916,.045+j*.195,.82,.14,.032)
   }
  }else{
   const w=n===3?.24:.333;
   v(top,0,.924,.051,w,.104,.216,bauble);
   v(accent,0,1.001,.051,w*.84,.034,.176,bauble)
  }
  v(trim,0,1.039,.061,.036,.006,.034,bauble)
  v(trim,0,1.02,-.188,.034,.335,.04);v(trim,0,1.19,-.077,.036,.033,.25)
  v(trim,0,1.165,.046,.039,.068,.04)
  if(n===2){
   v(trim,0,1.775,-.207,1.015,.82,.051);v(0x9dbcce,0,1.775,-.17,.97,.78,.048)
  }else{
   v(trim,0,1.784,-.215,.425,.425,.045,bauble);v(0xb3cfda,0,1.784,-.19,.401,.401,.047,bauble)
  }
  v(white,0,2.266,-.15,.84,.026,.057).material=lightBox
  v(accent,-.45,.951,-.08,.085,.19,.085);v(trim,-.45,1.069,-.08,.035,.063,.034)
 }


 const worn=piece('oldCouch',-1.14,-2.42)
 worn(0x644337,0,.2,0,2.39,.29,.88)
 worn(0x89543e,0,.666,-.317,2.39,.806,.227)
 for(let d of [-1,1]){
  worn(0x633f32,d*1.13,.478,.02,.203,.506,.886)
  worn(d===1?0x9e6643:0x916040,d*.514,.405,.06,1.012,.209,.741).rotation.z=d*.026
 }
 for(let i=-6;i<=6;i++)worn(0x734127,i*.147,.801,-.196,.021,.452,.015)
 for(const [x,y,z] of [[.644,.741,-.181],[-.567,.496,.244]]){
  const patch=worn(0xb18a5d,x,y,z,.237,.148,.029)
  if(z>0)patch.rotation.x=-1.52
  patch.rotation.z=.228
 }
 const oldDesk=piece('oldPC',1.91,-2.58)
 oldDesk(0x9d6941,0,.763,0,1.79,.059,.71)
 for(const d of [-1,1])oldDesk(walnut,d*.774,.367,0,.088,.738,.633)
 for(let i=0;i<10;i++)oldDesk(0x754836,-.67+i*.13,.797,(i%3)*.123-.093,.208,.006,.013).rotation.y=i*.571
 oldDesk(0x96673b,0,.463,.972,.48,.061,.455)
 for(let i of [-1,1])for(let j of [-1,1])oldDesk(walnut,i*.181,.226,.975+j*.17,.054,.46,.046)
 const bookcase=piece('oldShelf',-1.76,2.73)
 for(const d of [-1,1])bookcase(walnut,.776*d,.776,0,.079,1.56,.419)
 for(let i=0;i<5;i++)bookcase(0x885935,0,.081+i*.375,0,1.547,.05,.403).rotation.z=i%2?.031:0
 for(let i=0;i<3;i++)bookcase(0xa28660,.413*i-.493,.232,0,.362,.246,.31)
 const faded=piece('oldLight',-2.84,-2.32)
 faded(0x4c4239,0,.056,0,.362,.102,.362)
 faded(0x635441,0,.792,0,.045,1.48,.042)
 faded(0x9a7850,0,1.52,0,1,1,1,new T.CylinderGeometry(.156,.267,.34,12)).rotation.z=.182
 const couch=piece('flatCouch',-1.14,-2.42);
 couch(walnut,0,.19,0,2.45,.28,.84);
 couch(0x29544f,0,.67,-.346,2.45,.87,.24);
 for(const side of [-1,1]){
  couch(0x417467,side*.54,.423,.07,1.062,.224,.71);
  couch(0x38695f,side*1.16,.52,.025,.225,.566,.93);
  couch(side<0?0xc7773b:0xe9c69a,side*.764,.75,-.023,.455,.442,.165).rotation.z=side*.19
 }
 const desk=piece('flatPC',1.91,-2.58);
 desk(oak,0,.764,0,1.93,.074,.74);
 for(const side of [-1,1])desk(walnut,side*.86,.377,0,.078,.75,.66);
 desk(dark,-.1,.938,0,.077,.29,.086);
 desk(0x161b29,-.1,1.239,-.079,1.015,.59,.083);
 desk(white,-.1,1.239,-.03,.957,.533,.02).material=new T.MeshBasicMaterial({color:0x163c43});
 for(const d of [-1,1])desk(0xfa824a,-.1+d*.062,1.251,-.013,.044,.241,.009).rotation.z=d*.51
 desk(0xffdfac,-.1,1.195,-.013,.112,.029,.009)
 desk(dark,.651,1.08,-.09,.295,.55,.44);
 for(const y of [.962,1.19])desk(0x88eeff,.65,y,.142,.094,.094,.017,bauble);
 desk(dark,-.13,.822,.206,.568,.047,.186);
 for(let i=-5;i<=5;i++)desk(0x637687,i*.047-.13,.85,.218,.039,.017,.103);
 desk(0x243147,0,.5,1.01,.57,.126,.52);
 desk(0x243147,0,.851,1.24,.55,.717,.102);
 desk(metal,0,.238,1.04,.11,.47,.11);
 desk(metal,0,.057,1.04,.594,.085,.44);
 const library=piece('flatShelf',-1.97,2.73);
 for(const side of [-1,1])library(wood,side*.9,1.07,0,.09,2.14,.46);
 library(walnut,0,1.07,.2,1.8,2.14,.07);
 for(let i=0;i<6;i++){
  library(oak,0,.126+i*.39,0,1.8,.056,.442);
  if(i<5)for(let k=0;k<14-i;k++)library([0x9f4f3a,0xe2b775,0x4a7473,0x264857][(k+i)%4],-.77+k*.094,.3+i*.39,-.06,.085,.263+.052*(k%2),.24)
 }
 const plant=piece('flatPlant',2.62,2.17);
 plant(0xaa5e36,0,.235,0,.495,.47,.495);
 plant(wood,0,.86,0,.045,1.14,.045);
 for(let i=0;i<17;i++){
  const a=i*2.4;
  plant(i%2?0x386947:0x51865f,.2*Math.sin(a),.58+i*.052,.2*Math.cos(a),.16,.094,.29,bauble).rotation.set(.4,a,0)
 }
 const lamp=piece('flatLight',-2.84,-2.32);
 lamp(walnut,0,.06,0,.4,.105,.4);
 lamp(wood,0,.83,0,.041,1.65,.041);
 const shade=lamp(0xf3b160,0,1.61,0,1,1,1,new T.CylinderGeometry(.194,.303,.364,20));
 shade.material=new T.MeshBasicMaterial({color:0xffd38c});
 decorateHome(world,pieces)
 for(const node of [shell,...Object.values(pieces)])mergeFixed(node,[],true);
 const luna=light(0xffdfad,0,1.21,0,0,3.2)
 const frost=light(0xffcc88,0,1.47,0,0,3.5)
 const frostShade=pieces.frost31.children.find(o=>o.material?.isMeshBasicMaterial)
 const frostOff=new T.Color(0x558599),frostOn=new T.Color(0xffdc9e)
 const unlit=new T.Color(0x956447),lit=new T.Color(0xffd38c);
 const cool=new T.Color(0xb2cafa),warm=new T.Color(0xfff6da)
 function lighting(plan=s.flat.plan){
  const sun=homeSun31(),twilight=4*sun*(1-sun),night=1-sun
  const bulbs=T.MathUtils.clamp((.85-sun)/.67,0,1)
  world.background.copy(nightSky).lerp(blueSky,sun).lerp(sunset,.64*twilight)
  outside?.update(world,sun,twilight)
  sky.intensity=.56+1.81*sun
  sky.color.copy(cool).lerp(warm,sun)
  day.intensity=1.3+10*sun
  ceiling.intensity=8.5*bulbs
  diffuser.color.copy(cool).lerp(warm,bulbs)
  for(let i=0;i<panes.length;i++)panes[i].color.copy(glassDay).lerp(paneNight[i],night)
  // Three light pools, even when all twelve shades are in use.
  function pool(id,light,height,power){
   let x=0,z=0,n=0
   for(const a of sets383.get(id)){
    const pos=plan[a.id]
    if(!pos||!s.extras[a.id])continue
    x+=pos.x;z+=pos.z;n++
   }
   if(n)light.position.set(x/n,height,z/n)
   light.intensity=n?power*bulbs*Math.sqrt(n):0
   return n?bulbs:0
  }
  const on=pool('flatLight',reading,1.51,s.flat.dark?0:3.2)*(s.flat.dark?0:1)
  pool('orb38',luna,1.21,2.18)
  pool('frost31',frost,1.48,2.45)
  frostShade?.material.color.copy(frostOff).lerp(frostOn,bulbs)
  shade.material.color.copy(unlit).lerp(lit,on)
 }
 function refresh(plan=s.flat.plan,styles=s.flat.styles){
  appliances.visible=!!s.flat.finishes.kitchen||home39().id<2
  finishes();positionHome(pieces,reading,plan);suite.paint(styles);lighting(plan)
 }
 refresh();
 return {world,view,sky,day,ceiling,suite,bathroom,lighting,hands,refresh,pieces,slideDoor}
}

icons9.awards=['#5237b6','<path fill="#ffb745" d="M10 10h13l9 23-10 4zm36 0H33l-9 23 10 4z"/><circle cx="28" cy="33" r="16" fill="#ffe588"/><path fill="#9d5017" d="m28 22 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>'];
const awards28=[
 ['wash','С лёгким паром','Fresh start','Обслужи одну машину','Service one car',1,()=>s.stats.count[0],0,5],
 ['ride','Домой на двенадцатом','The 12 home','Доедь до квартиры','Ride home',1,()=>+s.flat.visited,700],
 ['hoop','Точно в кольцо','Nothing but net','Попади в кольцо','Make baskets',3,()=>s.baskets,1200],
 ['nails','До кончиков ногтей','Finishing touches','Заказы в салоне','Salon orders',5,()=>s.stats.count[1],0,6],
 ['smoke','Завсегдатаи','Regulars','Заказы в кальянной','Lounge orders',5,()=>s.stats.count[2],2200],
 ['bounce','Бабки делают бабки','Golden years','Проведи занятия','Run classes',5,()=>s.stats.count[3],3500],
 ['matiz','Реснички','Eyelashes','Обслужи розовый Матиз','Service the pink Matiz',1,()=>+!!district.cars[12],2100],
 ['trueno','Горный серпантин','Mountain pass','Обслужи AE86 Trueno','Service the AE86 Trueno',1,()=>+!!district.cars[13],3200],
 ['flat','Новоселье','Housewarming','Установи вещи дома','Furnish your apartment',3,()=>houseCatalog.filter(a=>!a.included&&s.extras[a.id]&&!!placed(a.id)).length,1800],
 ['pc','Ночная смена','Night shift','Сеансы в ПК-клубе','PC club sessions',10,()=>s.stats.count[4],4200],
 ['million','Первый миллион','First million','Заработай на заказах','Earn from orders',1000000,()=>s.stats.sales.reduce((a,b)=>a+b,0),15000]
];
const unclaimedAwards=()=>awards28.some(a=>!s.prizes[a[0]]&&a[6]()>=a[5]);
function collectAward(a){
 const [id,ru,en,,,target,value,cash,stock]=a;
 if(s.failed||s.prizes[id]||!(value()>=target))return;
 s.prizes[id]=true;
 if(cash){s.cash+=cash;district.bonus+=cash;record(words(ru,en),cash)}
 else if(id==='wash')s.foam=+(s.foam+stock).toFixed(2);
 else s.polish+=stock;
 sync();openPage('awards');toast(words('Получено · ','Claimed · ')+prizeText(a))
}
function prizeText(a){
 return a[7]?rub(a[7]):a[0]==='wash'?words('5 л пены','5 L of foam'):words('6 порций лака','6 polish refills')
}
function awardPanel(){
 const done=awards28.filter(a=>s.prizes[a[0]]).length;
 return '<div class="prizes"><strong>'+words('Получено ','Claimed ')+done+' / '+awards28.length+'</strong>'+
 awards28.map(a=>{
  const [id,ru,en,task,english,target,value]=a;
  const n=Math.min(target,value()),claimed=s.prizes[id];
  return '<article><strong>'+words(ru,en)+'</strong><p>'+words(task,english)+' · '+n.toLocaleString()+' / '+target.toLocaleString()+'</p>'+
    '<progress max="'+target+'" value="'+n+'"></progress>'+
    (n>=target&&!claimed?btn(words('Забрать · ','Claim · ')+prizeText(a),()=>collectAward(a),'primary'):'<p>'+(claimed?'✓ ':'')+prizeText(a)+'</p>')+'</article>'
 }).join('')+'</div>'
}

function nightPay34(sum){
 if(!sleeping34)return sum;
 const old=sleeping34.paid;
 sleeping34.full+=sum;sleeping34.paid=Math.round(sleeping34.full/2);
 return sleeping34.paid-old
}
function bed34(){
 if(!s.atHome||s.flat.x< -3.14)return;
 return solid30.filter(b=>roomIndex39(b.x,b.z)===current39()&&['sofa','bed','bed391','dune38','soft39'].includes(houseBy[b.id]?.kind)).find(b=>
  Math.hypot(Math.max(0,Math.abs(b.x-s.flat.x)-b.w/2),Math.max(0,Math.abs(b.z-s.flat.z)-b.d/2))<.96)
}
function night34(){return s.clock%1440>=1320||s.clock%1440<420}
function morning34(){return (Math.floor(s.clock/1440)+(s.clock%1440>=1320?1:0))*1440+420}
function sleepPage34(done){
 const online=typeof coop!=='undefined';
 const r=s.lastSleep34;
 const info=done?'<div class="nightRows">'+[
  [words('Доход за ночь','Overnight earnings'),r.paid],
  [words('Без сна за эти заказы','Awake for the same orders'),r.full],
  [words('Баланс','Balance'),s.cash]
 ].map(([label,n])=>'<div>'+label+'<b>'+rub(n)+'</b></div>').join('')+'</div>':
 words('Пока ты спишь, сотрудники приносят 50% дохода. Налог, платежи по кредиту и расход материалов сохраняются.','Staff earn 50% while you sleep. Taxes, loan payments and supplies still apply.')+
 (s.loan&&s.loan.due<=morning34()?'<br>⚠ '+words('Ночью платёж по кредиту','Loan due overnight')+' · '+rub(s.loan.left):'')+
 (online?'<br>'+words('Все игроки должны лечь спать дома.','Everyone must go to bed at home.'):'');
 return '<section><small>'+msgTime(s.clock)+'　/　'+(done?words('Итоги ночи','Night report'):words('Квартира','Apartment'))+'</small><h2>'+ (done?words('Доброе утро!','Good morning!'):restVote34?words('Ждём друзей…','Waiting for friends…'):words('Спать до 07:00?','Sleep until 07:00?'))+'</h2>'+(done?info:'<p>'+info+'</p>')+
 (!done&&!restVote34?btn(words('Лечь спать','Go to sleep'),()=>{
 if(!night34()||!bed34())return closePage();
 if(online){restVote34=true;openPage('sleep34')}else sleep34()
 },'primary'):'')+btn(done?words('Встать','Wake up'):words('Отмена','Cancel'),closePage,done?'primary':'')+'</section>'
}
function sleep34(){
 restVote34=false;
 if(sleeping34||s.failed||!night34()||!bed34())return;
 const target=morning34(),r={until:target,full:0,paid:0};
 sunrise36();sleeping34=r;
 try{
  // Use the ordinary customer and payroll systems, without drawing skipped frames.
  while(s.clock<target-1e-6&&!s.failed){
   const dt=Math.min(.09,(target-s.clock)/4);
   sceneTime+=dt*1000;clockTick(dt);if(s.failed)break;
   shovelTick(dt);streetTick(dt);tickGuests(dt,sceneTime);districtTick(dt,sceneTime);clubTick(dt,sceneTime);orderTick()
  }
  if(!s.failed){s.clock=target;s.lastSleep34=r}
 }finally{
  sleeping34=null;minute=-1;prev=performance.now();needsFrame=true;sync();save()
 }
 if(!s.failed){clockTick(0);openPage('morning34')}
}


// Decorative transition only. The simulation and loan deadlines stay authoritative.
function sunrise36(){
 if(!document.body.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const layer=document.createElement('div');
 layer.className='sunrise36';
 layer.innerHTML='<div><b>☾</b><i>☀</i></div><strong></strong>';
 document.body.appendChild(layer);
 const time=layer.querySelector('strong'),start=s.clock,end=morning34(),now=performance.now();
 function frame(t){
  const u=Math.min(1,(t-now)/1950);
  time.textContent=msgTime(start+(end-start)*u);
  if(u<1)requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame);
 const finish=()=>layer.remove();
 layer.onclick=finish;setTimeout(finish,2600)
}
