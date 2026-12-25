'use strict';
// The district keeps running while the player uses a separate indoor camera.
s.flat??={x:.65,z:2.17,visited:false};
s.prizes??={};
let interior=null;
const flatDoor=()=>Math.hypot(s.flat.x-.65,s.flat.z-2.94)<1.45;
function goHome(){
 if(sequence||s.atHome||s.failed)return;
 if(s.stage<4&&!s.flat.visited&&s.lockedUnit===1){
  s.notes.unshift(words('Автобус №12 · обратно через входную дверь','Bus 12 · return via the front door'))
 }
 s.atHome=true;
 Object.assign(s.flat,{x:.65,z:2.17,visited:true});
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
 if(s.extras.flatPC&&Math.hypot(s.flat.x-1.95,s.flat.z+2.2)<1.8)
  return [words('Домашний компьютер','Home computer'),words('Открыть отчёты','Open reports'),()=>openPage('stats')];
 if(s.extras.flatLight&&Math.hypot(s.flat.x+2.83,s.flat.z+2.24)<1.45)
  return [words('Торшер','Floor lamp'),s.flat.dark?words('Включить','Switch on'):words('Выключить','Switch off'),()=>{s.flat.dark=!s.flat.dark;sync()}];
 return [words('Квартира · мебель в ZonZon','Apartment · furniture on ZonZon'),words('Для дома','Home catalogue'),()=>{shopRoom=4;openPage('shop')}]
}
function roomClear(x,z){
 if(Math.abs(x)>3.14||Math.abs(z)>2.72)return false;
 if(x< -2.52&&z>-.54||x>2.88&&Math.abs(z)<1.7)return false;
 if(s.extras.flatCouch&&x> -2.64&&x<.37&&z< -1.65)return false;
 if(s.extras.flatPC&&x>.64&&z< -1.95)return false;
 if(s.extras.flatPC&&Math.hypot(x-1.91,z+1.6)<.62)return false;
 if(s.extras.flatPlant&&Math.hypot(x-2.7,z-2.3)<.66)return false;
 if(s.extras.flatShelf&&x<-.76&&z>2.26)return false;
 return !s.extras.flatLight||Math.hypot(x+2.84,z+2.3)>.46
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
 if(!roomClear(s.flat.x,s.flat.z))Object.assign(s.flat,{x:.65,z:2.17});
 if(interior)interior.refresh()
}
function renderFlat(){
 interior??=buildApartment();
 const view=interior.view;
 view.aspect=camera.aspect;view.fov=camera.fov;view.zoom=camera.zoom;
 view.updateProjectionMatrix();
 view.position.set(s.flat.x,1.58+Math.min(.62,freeJump.y)+.024*Math.sin(walking),s.flat.z);
 view.rotation.set(s.pitch,s.yaw,0,'YXZ');
 interior.sky.intensity=.55+skyLight.intensity*.59;
 interior.day.intensity=skyLight.intensity*4.6;
 interior.hands[0].rotation.z=-s.clock*Math.PI/360;
 interior.hands[1].rotation.z=-s.clock*Math.PI/30;
 updateTrack();
 ultra.draw(view,interior.world)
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
 const world=new T.Scene(),view=new T.PerspectiveCamera(72,1,.035,50);
 const shell=group(world),pieces={},wood=0x9b5b39,oak=0xd69a64,ivory=0xffeed3,walnut=0x542f25;
 const b=(...args)=>obj(shell,...args);
 const sky=new T.HemisphereLight(0xfff0dc,0xc28b73,1);
 function light(color,x,y,z,power,range){
  const bulb=new T.PointLight(color,power,range);bulb.position.set(x,y,z);world.add(bulb);return bulb
 }
 world.add(sky);
 const day=light(0x9acfff,2.95,1.94,.04,4,7);
 light(0xffd095,0,2.09,.14,8.5,7);
 const reading=light(0xffab5b,-2.8,1.53,-2.24,0,4);
 b(wood,0,-.076,0,6.94,.14,6.2);
 for(let row=0;row<30;row++)for(let i=-3;i<4;i++){
  const n=(row*17+i*31+95)%5;
  b([0xb87948,0xb87953,0xb17141,0xa26742,0xba8359][n],i*1.28+row%2*.64,0,row*.2-2.9,1.275,.012,.196)
 }
 b(ivory,0,2.73,0,7,.14,6.3);
 for(const side of [-1,1]){
  b(0xcebea2,0,1.34,side*3.07,6.92,2.7,.14);
  b(wood,0,.068,side*2.97,6.8,.136,.054);
  b(ivory,0,2.59,side*2.953,6.8,.096,.088);
  b(wood,side*3.37,.068,0,.062,.136,6);
  b(ivory,side*3.35,2.59,0,.09,.094,6);
  for(let i=-20;i<=20;i++)b(0xc3b091,i*.164,1.35,side*2.995,.014,2.43,.008)
 }
 b(0xd0bea5,-3.47,1.34,0,.14,2.7,6.04);
 const rug=b(0x952936,-1.13,1.73,-2.963,3.32,1.55,.04);
 rug.material=rugPattern();
 for(const x of [-2.8,.54])for(let n=0;n<36;n++)b(0xeece9c,x,1+n*.042,-2.965,.066,.019,.016);
 // The entrance and a narrow tiled kitchenette.
 b(walnut,.65,1.1,2.94,1.17,2.2,.14);
 b(wood,.65,1.06,2.848,1.03,2.12,.068);
 for(const y of [.56,1.59])b(0x855036,.65,y,2.805,.8,.82,.025);
 b(0xdeae57,.99,1,2.75,.22,.043,.081);
 b(0x33231f,.65,.018,2.53,1.19,.022,.54);
 for(let i=0;i<4;i++){
  const z=.14+i*.685;
  b(0x617669,-3.095,.44,z,.61,.87,.681);
  b(0x88a594,-2.78,.44,z,.033,.78,.644);
  b(walnut,-2.75,.74,z,.042,.032,.17);
  for(let n=0;n<3;n++)for(let k=0;k<4;k++)b((i+n+k)%6?ivory:0x9ebfb9,-3.382,1.02+k*.19,z+(n-1)*.228,.024,.185,.223)
 }
 b(ivory,-3.065,.895,1.15,.694,.06,2.83);
 b(0x41494b,-3.04,.93,.34,.52,.021,.72);
 for(const z of [.16,.53])cyl(shell,0x13181b,-3.04,.96,z,.127,.03);
 soft(shell,0xc85336,-3.04,1.107,.54,.162,.148,.16);
 cyl(shell,dark,-3.04,1.24,.54,.086,.036);
 b(0x547168,-3.19,2.07,1.14,.42,.75,2.71);
 for(let i=0;i<4;i++){
  b(0x93aa94,-2.97,2.08,.14+i*.677,.05,.704,.65);
  b(walnut,-2.93,1.86,.36+i*.677,.04,.146,.039)
 }
 // A little enamel sink, a faucet and the old wall clock.
 b(0xa6aba5,-3.04,.935,1.93,.48,.036,.69);
 b(0x535f5b,-3.04,.958,1.93,.397,.022,.59);
 cyl(shell,metal,-3.28,1.08,1.93,.024,.33);
 b(metal,-3.17,1.242,1.93,.26,.043,.046);
 cyl(shell,metal,-3.05,1.2,1.93,.026,.097);
 for(let i=0;i<2;i++)cyl(shell,i?0xf9dcbb:0x5a9073,-2.93,1.019,.94+i*.187,.069,.175);
 cyl(shell,walnut,1.71,2.11,-2.924,.242,.077).rotation.x=Math.PI/2;
 cyl(shell,ivory,1.71,2.11,-2.88,.216,.022).rotation.x=Math.PI/2;
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6;
  b(walnut,1.71+Math.sin(a)*.177,2.11+Math.cos(a)*.177,-2.86,.014,.032,.01).rotation.z=-a
 }
 const hands=[.092,.15].map(length=>{
  const pivot=group(world,1.71,2.11,-2.85);
  obj(pivot,dark,0,length/2,0,.014,length,.01);
  return pivot
 });
 b(0xfff9d1,-.16,1.23,2.961,.156,.162,.063);
 b(0xe5d6bc,-.16,1.236,2.919,.089,.092,.03);
 // Deep window reveals, central heating and linen curtains.
 for(const side of [-1,1])b(0xd0bea5,3.47,1.34,side*2.17,.14,2.7,1.7);
 b(0xd0bea5,3.47,.412,0,.14,.83,2.72);
 b(0xd0bea5,3.47,2.53,0,.14,.32,2.72);
 b(0x465678,7.6,1,0,.12,12,16);
 for(let k=-5;k<=5;k++)for(let j=-2;j<4;j++){
  const pane=b(0x1d3247,7.51,j*1.37,k*1.23,.055,.9,.71);
  if((k*7+j*3+100)%5<2)pane.material=lightBox
 }
 b(ivory,3.22,.84,0,.56,.083,2.84);
 for(const z of [-1.34,-.45,.45,1.34])b(ivory,3.4,1.61,z,.113,1.56,.078);
 for(const y of [.88,2.07,2.36])b(ivory,3.4,y,0,.1,.068,2.71);
 for(let i=-7;i<=7;i++)b(0xf6e3c9,3.17,.43,i*.153,.19,.56,.105);
 for(const side of [-1,1])for(let i=0;i<7;i++)b(i%2?0xa58661:0xc2a780,3.08+i%2*.043,1.36,side*(1.11+.081*i),.08,2.32,.11);
 cyl(shell,walnut,0,2.54,.14,.013,.32);
 b(white,0,2.337,.14,.31,.14,.31,bauble).material=lightBox;
 cyl(shell,0xbc6c37,0,2.38,.14,.282,.112);
 function piece(id,x,z){
  const node=pieces[id]=group(world,x,0,z);
  return (...args)=>obj(node,...args)
 }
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
 desk(white,-.1,1.239,-.03,.957,.533,.02).material=new T.MeshBasicMaterial({color:0x557cd1});
 for(let i=0;i<6;i++)desk(0xb7e6fb,-.49,1.425-i*.067,-.013,.044,.036,.01);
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
 for(const node of [shell,...Object.values(pieces)])mergeFixed(node,[],true);
 const unlit=new T.Color(0x956447),lit=new T.Color(0xffd38c);
 function refresh(){
  for(const [id,node] of Object.entries(pieces))node.visible=!!s.extras[id];
  reading.intensity=s.extras.flatLight&&!s.flat.dark?3.2:0;
  shade.material.color.copy(s.flat.dark?unlit:lit)
 }
 refresh();
 return {world,view,sky,day,hands,refresh}
}

function homeArt(id){
 const art={
  flatCouch:'<rect x="22" y="23" width="116" height="58" rx="10" fill="#24504c"/><rect x="10" y="50" width="140" height="38" rx="9" fill="#44857b"/><path stroke="#bce3ba" stroke-width="2" d="M25 67h110M80 49v18"/>',
  flatPC:'<path fill="#33384c" d="M16 17h92v57H16zM116 22h28v68h-28zM54 68h14v19H54zM29 86h70v5H29z"/><path fill="#5a87cf" d="M21 22h82v47H21z"/><circle fill="#8affdd" cx="130" cy="38" r="7"/>',
  flatShelf:'<path fill="#84533b" d="M32 9h96v92H32z"/><path stroke="#ffca86" stroke-width="17" stroke-dasharray="6 4" d="M41 25h78M41 53h65M41 81h70"/>',
  flatPlant:'<path fill="#36735e" d="M82 70Q20 5 78 35Q95-25 91 40Q155 8 82 70"/><path fill="#b26446" d="M58 62h44l-7 34H65z"/>',
  flatLight:'<path stroke="#58361d" stroke-width="6" d="M80 23v70m-19 0h38"/><path fill="#eb9c41" d="M59 13h42l13 42H46z"/>'
 };
 return artwork('#efe3d2',art[id])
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
 ['flat','Новоселье','Housewarming','Установи вещи дома','Furnish your apartment',3,()=>homeItems.filter(installed).length,1800],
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
