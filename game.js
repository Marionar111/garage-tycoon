'use strict';
let sleeping34=null,restVote34=false;
const $=id=>document.getElementById(id), T=THREE, key='garage3d_story2';
// Touch input stays separate from keyboard keys so one input never releases the other.
const touchInput={x:0,z:0,tool:false,active:false,reset:null,showAction:null};
const coarsePointer=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches;
let s={clock:480,orders:0,nailStaff:false,barStaff:false,cash:50000,stage:0,name:'',chats:[],clean:[],jobs:0,x:0,z:6,decor:[0,0,0],yaw:0,pitch:-.08,
 foam:10,polish:12,coals:10,workers:0,sofa:false,neon:false,reviews:[],rating:3.5,tax:0,auto:false,paid:0,notes:[]};
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
s.lang??='ru';
s.quality??=coarsePointer?'low':'medium';
s.music??=35;
s.loan??=null;
// A box already collected at the retired kiosk is still worth five litres.
if(s.parcel)s.foam=+(s.foam+5).toFixed(2);
delete s.parcel;delete s.deliveryDay;
if(s.up)Object.assign(s,{x:16,z:1,yaw:0,pitch:-.3});
delete s.up;
s.daily??=0;
s.lastBill??=null;
delete s.time;
function taxEstimate(){return Math.round(s.daily*.08)}
function closeBusinessDay(day){
 bill27(day);sync()
}
s.skill??=s.workers>1?2:0;
s.workers=Number(!!s.workers);
s.furn??={};
s.stats??={sales:[0,0,0,0],count:[0,0,0,0],spent:0,taxes:0,log:[],prior:s.jobs};
function record(label,value){
 s.stats.log.unshift({label,value,day:1+Math.floor(s.clock/1440)});
 s.stats.log.length=Math.min(12,s.stats.log.length)
}
s.stats.cost34??=[0,0,0,0,0];
s.stats.base34??=Array.from({length:5},(_,i)=>s.stats.sales[i]||0);
s.stats.tax34??=s.stats.taxes;
function spend(label,n,source){
 if(source!=null)s.stats.cost34[source]+=n;s.cash-=n;s.stats.spent+=n;record(label,-n)}
let resetting=false;
function save(){if(sleeping34)return;if(resetting)return;try{if(s.pending&&ticket&&guests[0].state==="ready")storeJob();localStorage.setItem(key,JSON.stringify(s))}catch{if(!s.saveError){s.saveError=true;toast("Сохранение недоступно")}}}
const renderer=new T.WebGLRenderer({antialias:true});
document.body.prepend(renderer.domElement);
renderer.shadowMap.enabled=s.quality!=="low";
renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(72,1,.045,110);
scene.background=new T.Color(0xffdbac);
scene.fog=new T.FogExp2(0xffdeb8,.009);
const sun=new T.DirectionalLight(0xffe1b4,2.25);
sun.position.set(-15,24,12);sun.target.position.set(6,0,0);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-24,right:24,top:21,bottom:-21,near:1,far:65});
sun.shadow.mapSize.set(coarsePointer?1024:2048,coarsePointer?1024:2048);sun.shadow.normalBias=.026;
const skyLight=new T.HemisphereLight(0xfffaff,0xb5b7df,1.65);
scene.add(sun,sun.target,skyLight);
const bulbs=[0,8,16].map(x=>{let l=new T.PointLight(0xffefcf,13,9);l.position.set(x,3,-1);scene.add(l);return l});
const night=new T.Color(0x101731),day=new T.Color(0x98cdee),dusk=new T.Color(0xfba974);
let minute=-1;
function clockTick(dt){
 const before=Math.floor(s.clock/1440);
 s.clock+=dt*4;bankTick();if(s.failed)return;
 if(Math.floor(s.clock/1440)>before)closeBusinessDay(before+1);
 if(s.failed)return;demand27();
 if(minute===Math.floor(s.clock))return;
 minute=Math.floor(s.clock);
 let h=Math.floor(minute/60)%24,light=T.MathUtils.clamp((Math.cos((minute%1440-780)*Math.PI/720)+.18)*2,0,1);
 if(sleeping34)return;
 hudTime();
 scene.background.copy(night).lerp(day,light).lerp(dusk,3*light*(1-light));
 scene.background.lerp(new T.Color(0x8296ae),.42*snowfall);scene.fog.density=.009+.022*snowfall;scene.fog.color.copy(scene.background);sun.intensity=.12+(2.1-1.15*snowfall)*light;skyLight.intensity=.41+.88*light;
 bulbs.forEach(l=>l.intensity=19-10*light);
 updateCourtLights()
}
let needsFrame=true;
let mobileScale34=1;
function resize(){
 needsFrame=true;camera.aspect=innerWidth/innerHeight;camera.fov=Math.max(72,Math.min(110,2*Math.atan(.60/camera.aspect)*180/Math.PI));camera.updateProjectionMatrix();
 if(s.quality==="ultra"){
  renderer.setPixelRatio(ultra.pixelRatio());
  renderer.setSize(innerWidth,innerHeight,false);
  return
 }
 const pixels={low:1100000,medium:2300000,high:4700000}[s.quality]||2300000;
 renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(pixels/Math.max(1,innerWidth*innerHeight)),{low:.84,medium:1.2,high:1.8}[s.quality]||1)*mobileScale34);renderer.setSize(innerWidth,innerHeight,false)
}
onresize=resize;
const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,16),mats=new Map();
function group(p,x=0,y=0,z=0){let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
function obj(p,c,x,y,z,w,h,d,g=cube){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.78}));
 let a=new T.Mesh(g,mats.get(c));a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;p.add(a);return a
}
function cyl(p,c,x,y,z,r,h){return obj(p,c,x,y,z,r,h,r,round)}
const dark=0x203144,metal=0x486076,white=0xf6efda,gold=0xffac20,red=0xe55035,glass=0x26485a,teal=0x098887;
const signs=[];
function sign(p,str,x,y,z,w,h,bg='#152b39',fg='#fff4d8'){
 let cv=document.createElement('canvas');cv.width=768;cv.height=Math.round(768*h/w);
 let ctx=cv.getContext('2d');const draw=()=>{ctx.fillStyle=bg;ctx.fillRect(0,0,768,cv.height);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 '+cv.height*.69+'px Arial';ctx.fillText(tr(str),384,cv.height*.53,724)};draw();
 let map=new T.CanvasTexture(cv);signs.push(()=>{draw();map.needsUpdate=true});map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));a.position.set(x,y,z);p.add(a);return a
}
function tire(p,x,y,z,r=.43){cyl(p,0x1b2532,x,y,z,r,.32);cyl(p,metal,x,y+.015,z,r*.56,.31);cyl(p,dark,x,y+.03,z,r*.36,.3)}
let seed=53;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
obj(scene,0xbac8d3,5,-.35,0,150,.5,110);
const asphalt=obj(scene,0x566270,6,-.15,8.75,100,.28,6);
const nearWalk27=obj(scene,0xa7acb3,5,-.085,2.85,100,.17,6);
const farWalk27=obj(scene,0xa7acb3,5,-.085,13.5,100,.17,3.54);
for(let i=-17;i<38;i+=3)if(Math.abs(i-12)>2)obj(scene,white,i,.002,8.75,1.57,.015,.1);
for(let i=-15;i<35;i+=2){
 if(Math.abs(i)>2&&Math.abs(i-12)>1)obj(scene,0xe3dfcd,i,.03,5.8,1.96,.105,.17);
 obj(scene,0x89857e,i+1,.005,3.98,.02,.008,3.6)
}
for(let j=0;j<9;j++)obj(scene,white,12,.006,6.11+j*.645,2.75,.012,.34);
const pineCone=new T.ConeGeometry(1,1,8);
for(let i=-36;i<46;i+=3){
 for(let j=0;j<2;j++){
 let x=i+rand()*2,z=-9-rand()*7,y=2+rand()*4;
 if(x>19&&x<34)z=Math.min(-10.8,z);
 cyl(scene,0x654942,x,.8,z,.18,2);
 for(let k=0;k<3;k++)obj(scene,[0x275958,0x387360,0x608755][k],x,y*(.45+.23*k),z,1.65-k*.29,y*.63,1.65-k*.29,pineCone)
 }}
const regularCars=[
 {name:'ВАЗ-2106 «Шестёрка»',color:0x992d21,baseReward:2800},
 {name:'Лада Нива 4×4',color:0x65724a,baseReward:3400},
 {name:'ВАЗ-2114 «Четырка»',color:0x2868b8,baseReward:3000},
 {name:'ГАЗ-24 «Волга»',color:0x23252e,baseReward:5200},
 {name:'Лада Ларгус',color:0xbfc6cd,baseReward:3800},
 {name:'Москвич-412',color:0xd59034,baseReward:4200},
 {name:'ВАЗ-2109 «Девятка»',color:0x257777,baseReward:3000},
 {name:'ВАЗ-2104 «Четвёрка»',color:0x496392,baseReward:3600},
 {name:'Toyota Camry',color:0x31405b,baseReward:5200},
 {name:'BMW 330i',color:0x166d97,baseReward:6100},
 {name:'Volkswagen Golf GTI',color:0xe9e9df,baseReward:4600},
 {name:'Subaru Forester',color:0x30675c,baseReward:5600},
 {name:'Daewoo Matiz ♡',color:0xff68ac,baseReward:10000,special:true},
 {name:'Toyota Sprinter Trueno AE86',color:0xf9f4e8,baseReward:14000,special:true}
];
        const hookahFlavors = [
            { id: 'watermelon', name: '🍉 Ледяной Арбуз + Мята', req: '«Хочу что-то свежее: Ледяной Арбуз + Мята!»' },
            { id: 'mango', name: '🥭 Манго-Маракуйя', req: '«Сделайте тропический микс: Манго-Маракуйя!»' },
            { id: 'berry', name: '🫐 Ягодный Пунш с холодком', req: '«Хотим густой Ягодный Пунш с холодком!»' },
            { id: 'citrus', name: '🍋 Цитрусовый Фреш', req: '«Забейте бодрящий Цитрусовый Фреш!»' }
        ];

        const names=['Детейлинг','Пикми-зал','Джампинг 40+'],colors=[teal,0xca5581,0xd9752f],rooms=[];
function room(i){
 let x=i*8,a=group(scene,x,0,0),c=colors[i],inside=group(a),door=group(a),roof=group(a);
 const floor=obj(a,0xb8b6a9,0,-.08,-2,8,.18,8);
 const lights=[];
 rooms.push({a,inside,door,roof,floor,lights});
 obj(a,0xcac5af,0,2.2,-5.9,7.64,4.4,.2);
 obj(a,c,0,.71,-5.76,7.64,1.42,.09);
 for(let j of [-1,1]){
 obj(a,metal,j*3.91,2.2,-2,.18,4.4,8);
 obj(a,c,j*3.57,2.15,1.88,.84,4.3,.32);
 obj(a,dark,j*3.57,.5,2.07,.6,1,.1);
 for(let k=0;k<3;k++)obj(a,gold,j*3.57,.21+k*.29,2.14,.55,.13,.04).rotation.z=.28;
 obj(a,0xa8e5ee,j*2.35,3.18,-5.73,2.22,1.15,.1);
 obj(a,metal,j*2.35,3.18,-5.62,.08,1.18,.1);
 if(!i)obj(a,gold,j*1.56,.022,-1.7,.07,.02,6.6);
 }
 obj(roof,metal,0,4.36,-2,8,.22,8.1);
 for(let j=-3.8;j<4;j+=.55)obj(roof,0x607786,j,4.49,-2,.07,.08,8);
 obj(roof,dark,0,4.42,2,8,.38,.28);
 obj(roof,c,0,4.28,2.15,7.94,.12,.05);
 rooms[i].nameplate=sign(roof,'0'+(i+1)+'   /   '+names[i].toUpperCase(),0,4.61,2.19,5.45,.87);
 obj(door,0x657785,0,2,1.81,6.4,4,.21);
 for(let j=0;j<14;j++)obj(door,metal,0,.1+j*.29,1.94,6.32,.055,.06);
 sign(door,i?'АРЕНДА  •  ОБЪЯВЫ':'СДАЮ  •  ДЯДЯ МИША',0,2.18,1.99,3.8,.66,'#ffb337','#17293c');
 for(let k of [-2,2])lights.push(obj(a,0xfff8d3,k,4.18,-2,.27,.11,4));
 if(i)return;
 obj(inside,metal,0,.5,-5,6.4,1,.94);obj(inside,0xd99050,0,1.07,-5,6.6,.15,1.1);
 for(let j=0;j<8;j++){
 obj(inside,c,j*.8-2.8,.53,-4.51,.74,.85,.05);
 cyl(inside,[gold,white,red,teal][j%4],j*.69-2.6,1.39,-5,.16,.51)
 }
 sign(inside,names[i].toUpperCase(),0,2.48,-5.52,3.65,.62);
 for(let j=0;j<5;j++)tire(inside,2.95,.18+j*.32,-3);
 obj(inside,red,-2.93,.65,-3,.96,1.26,1.1);
 for(let j=0;j<4;j++)obj(inside,dark,-2.93,.28+j*.27,-2.43,.8,.05,.06);
}
for(let i=0;i<3;i++)room(i);
// Keep the route and world transform when changing clothes or switching customers.
function person(x,shirt){
 const hero=group(scene,x,0,9);
 const shadow=new T.Mesh(new T.CircleGeometry(.37,20),new T.MeshBasicMaterial({color:0x101828,transparent:true,opacity:.27,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.036;shadow.scale.y=.74;hero.add(shadow);
 return {hero,x,shirt,shadow,looks:new Map(),stride:0}
}
const trash=['Старая паутина','Канистра масла','Куча хлама','Лысая покрышка','Ржавые банки'].map((name,i)=>{
 let [x,z]=[[-2.65,-4.7],[-2,.55],[0,-1.7],[2.25,-3.6],[2,.75]][i],a=group(scene,x,.02,z);
 if(!i){for(let j=0;j<6;j++)obj(a,white,0,1.55,0,.022,2,.022).rotation.z=j*Math.PI/6;
 for(let j=1;j<=3;j++)obj(a,white,0,1.55,0,1,1,1,new T.TorusGeometry(j*.31,.012,4,6))}
 if(i===1){obj(a,red,0,.39,0,.59,.78,.4);cyl(a,dark,.15,.82,0,.09,.13);obj(a,white,0,.4,.21,.4,.23,.02)}
 if(i===2)for(let k=0;k<6;k++)obj(a,k%2?0x905738:0xba8450,rand()-.5,.14+k*.11,0,.64,.34,.7).rotation.y=k;
 if(i===3)tire(a,0,.18,0,.57);
 if(i===4)for(let k=-1;k<=1;k++)cyl(a,k?0xa64c23:metal,k*.31,.22,k*.18,.15,.44);
 sign(a,'✦  '+name,0,i?1.23:2.73,.12,1.65,.32,'#ffb331','#1e2639');
 return {a,x,z,name}
});
const salon=rooms[1].inside,nails=group(salon,-1.87,0,-1.6),lounge=group(salon,1.9,0,-1.6);
const basicDesk=group(nails);
const pink=0xf786af,violet=0x71358a;
for(let [p,c,title] of [[nails,pink,'МАНИКЮР'],[lounge,violet,'КАЛЬЯННАЯ']]){
 obj(p,c,0,1.95,-4,3.77,3.9,.12);sign(p,title,0,2.68,-3.9,3.35,.55,'#231530','#ffe6f4');
 obj(p,c,0,.02,0,3.56,.025,5.7);
 for(let j of [-1,1]){if(p===nails)obj(basicDesk,white,1.46*j,.5,0,.12,1,.75);obj(p,0xffddbe,j*1.52,2,-3.88,.07,3,.06)}
 if(p===nails)obj(basicDesk,white,0,1.05,0,3.1,.15,.9);
 obj(p,c,0,.42,-2.36,3.2,.73,1);obj(p,c,0,1,-2.8,3.2,.74,.28)
}
obj(basicDesk,white,-.89,1.43,0,.76,.62,.56);obj(basicDesk,violet,-.89,1.31,.29,.61,.32,.04);
for(let j=0;j<5;j++){cyl(basicDesk,[red,teal,gold,pink,violet][j],.12+j*.23,1.24,0,.09,.22);cyl(basicDesk,dark,.12+j*.23,1.4,0,.05,.13)}
const bowl=group(lounge,.91,-.56,-.49);
let sofa=group(scene,3.12,0,-.16),neon=group(scene);
obj(sofa,teal,0,.25,0,.95,.45,2.26);obj(sofa,teal,.39,.8,0,.2,.91,2.26);
for(let side of [-1,1]){
 obj(sofa,0x43b5a8,-.08,.525,side*.493,.73,.11,.95);
 obj(sofa,teal,-.04,.58,side*1.08,.9,.42,.18)
}
for(let j of [-1,1])obj(neon,0x33ffee,3.17*j,2.25,2.1,.072,3.8,.08).material.emissive.setHex(0x13cabc);
const guests=[person(2.04,teal),person(6.1,pink),person(9.9,0x9463fc)];
const auto=group(scene,0,0,-1.5);
// Светильники и отделка зала
for(let j of [-1,1]){
 let p=group(salon,j*3.23,0,-3.15);
 cyl(p,white,0,.4,0,.34,.8);
 for(let k=-2;k<=2;k++)obj(p,k%2?0x2d945b:0x50ac72,k*.115,1.22,0,.19,1.18,.19).rotation.z=-k*.22;
 for(let k=0;k<3;k++){
 let x=j*(.93+k*.86);
 cyl(salon,dark,x,3.8,-1.7,.022,.78);
 cyl(salon,0xffdb96,x,3.38,-1.7,.2,.17).material.emissive.setHex(0xf5a83b)
 }
}
guests.forEach(g=>g.hero.visible=false);auto.visible=false;
let ticket=null,progress=0,wait=0,robot=0,toastId,walking=0,drag=false,action=null;
let keys=new Set(),rub=n=>n.toLocaleString('ru-RU')+' ₽';
function hudTime(){
 const m=Math.floor(s.clock),hour=Math.floor(m/60)%24;
 $('watchValue').textContent=String(hour).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 $('dayValue').textContent=tr('День')+' '+(1+Math.floor(m/1440));
 $('loanValue').textContent=s.loan?tr('Кредит · '+termText()):'';
 $('weatherIcon').setAttribute('d',s.raining?'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3':hour>=18||hour<6?
 'M21 14a9.5 9.5 0 0 1-11-11 9.6 9.6 0 1 0 11 11ZM17 2v6m-3-3h6':
 'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4')
}
function hudStatus(){
 $('dueValue').textContent=tr('Налог')+' '+rub(s.tax);
 $('balanceValue').textContent=s.cash.toLocaleString('ru-RU');
 $('starsValue').textContent=s.rating.toFixed(1).replace('.',s.lang==='ru'?',':'.');
 const goal=tr(goalText()),parts=goal.split(' · '),meter=$('missionMeter');
 const last=parts.findLast?.(v=>/\d+\/\d+/.test(v))||goal;
 const count=last.match(/(\d+)\/(\d+)/);
 const text=$('missionText');
 text.textContent='';
 for(const part of goal.split(/(\d+\/\d+)/)){
  if(!part)continue;
  if(/^\d+\/\d+$/.test(part)){
   const value=document.createElement('b');value.textContent=part;text.append(value)
  }else text.append(part)
 }
 meter.hidden=!count;
 if(count){
  const n=Math.min(12,+count[2]);
  meter.innerHTML=Array.from({length:n},(_,i)=>'<i'+(i<Math.round(n*count[1]/count[2])?' class="done"':'')+'></i>').join('')
 }
 hudTime()
}
function noticeSource34(msg){
 return /^(Саня|Sanya|Дядя Миша|Uncle Misha) · /.test(msg)?['chat',words('Чаты','Chats')]:
 /ЗОНЗОН|ПВЗ|Установлено|Курьер · установка/.test(msg)?['shop','ZonZon']:
 /ПК-клуб|VIP|^PC |PS5/.test(msg)?['club','Night Shift']:
 /пен[уаы]|доставк|Склад/i.test(msg)?['store','Склад']:
 /налог/i.test(msg)?['tax','Налог']:/₽|банк|кредит/i.test(msg)?['bank','Банк']:
 /Объявы|аренд/i.test(msg)?['ads','Объявы']:['guide','Гаражи и бабки'];
}
function toast(msg){if(sleeping34)return;
 if(s.quiet)return;
 const el=$('notice');
 const [id,title]=noticeSource34(msg);
 const [bg,svg]=icons9[id];
 $('noticeIcon').style.backgroundColor=bg;
 $('noticeIcon').innerHTML='<svg viewBox="0 0 56 56">'+svg+'</svg>';
 $('noticeTitle').textContent=tr(title);
 $('noticeWhen').textContent=s.lang==='en'?'now':'сейчас';
 const body=tr(msg).replace(/^(ЗОНЗОН|ПК-клуб|Объявы|Склад|Yard|ZonZon|PC club|Listings|Supplies) · /i,'');
 $('noticeBody').textContent=body.charAt(0).toUpperCase()+body.slice(1);
 const motion=el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.getAnimations?.().forEach(a=>a.cancel());el.hidden=false;
 if(motion)el.animate([{opacity:0,transform:'translateY(-120%) scale(.91)'},{opacity:1,transform:'translateY(4px)',offset:.74},{transform:'none'}],{duration:420,easing:'cubic-bezier(.18,.75,.22,1)'});
 clearTimeout(toastId);toastId=setTimeout(()=>{
  if(!motion){el.hidden=true;return}
  const out=el.animate([{transform:'none'},{transform:'translateY(-115%) scale(.94)',opacity:0}],{duration:285,easing:'ease-in'});
  out.onfinish=()=>el.hidden=true
 },msg.length>50?4150:2950)
}
function note(msg){s.notes.unshift(msg);s.notes.length=Math.min(6,s.notes.length);toast(msg)}
// A new obstacle can overlap a stationary player, including in an older save.
function clearPlayerSpace(){
 if(valid(s.x,s.z))return;
 for(let ring=1;ring<=20;ring++){
  for(let n=0;n<16;n++){
   const angle=n*Math.PI/8, x=s.x-ring*.15*Math.cos(angle),z=s.z+ring*.15*Math.sin(angle);
   if(valid(x,z)&&valid(x-.055,z)&&valid(x+.055,z)&&valid(x,z-.055)&&valid(x,z+.055)){
    s.x=x;s.z=z;return
   }
  }
 }
 if(!onMat()){s.x=2;s.z=3.9}
}
let shadowState;
function sync(){
 syncFlat();
 clearPlayerSpace();
 rooms.forEach(({door,inside},i)=>{door.visible=s.stage<[2,5,8][i];inside.visible=s.stage>=[4,5,8][i]});
 nails.visible=s.stage>=6;lounge.visible=s.stage>=7;sofa.visible=s.sofa;neon.visible=s.neon;
 if(barOpen)renderBar();
 syncYardWork();syncCourtyard();syncClub();syncExtras();syncScreens();trophy.visible=s.jobs>=60;syncFurniture();
 applyDecor();syncGates();
 trash.forEach(({a},i)=>a.visible=s.stage===2&&!s.lockedUnit&&!s.clean.includes(i));
 hudStatus();
 $('hud').classList.toggle('hasParcel',!!atCounter());
 $('phoneBtn').innerHTML='<kbd>T</kbd><span>'+tr('Достать телефон')+(s.tax?' •':'')+'</span>';
 needsFrame=true;
 const layout=JSON.stringify([s.stage,s.clean,s.sweep,s.drifts,s.emptyGym,s.sofa,s.neon,s.decor,s.furn,s.extras,s.jobs>=60,
  club.open,club.pcs,club.vip,club.console,club.snacks,club.admin]);
 if(layout!==shadowState){renderer.shadowMap.needsUpdate=true;shadowState=layout}
 save()
}
function earn(sum,review,source=0){
 if(source===1)sum+=nailBonus();
 if(source===3&&s.extras.disco)sum+=800;
 const exclusive=source===0&&ticket?.special;
 if(exclusive)sum=ticket.baseReward;
 if(!exclusive&&source===0&&s.raining)sum=Math.round(sum*1.25);
 // Equipment pays once with the completed service, including staff jobs.
 const bonus=source===0&&s.extras.tv?tvBonus:source===2&&s.extras.loungePad?padBonus*partySize():0;
 if(bonus)s.stats.equipment=(s.stats.equipment||0)+(sleeping34?Math.round(bonus/2):bonus);
 sum+=(signBonus27([0,1,1,2][source]))+bonus+(s.neon&&source===0&&!exclusive?500:0);
 if(source===0&&s.firstQuote){
  if(!exclusive&&s.orders===1)sum=s.firstQuote;
  delete s.firstQuote
 }
 sum=nightPay34(sum);s.cash+=sum;s.daily+=sum;s.jobs++;
 s.stats.count[source]++;s.stats.sales[source]+=sum;record(['Детейлинг','Маникюр','Кальянная','Джампинг'][source],sum);
 let stars=source===0&&s.sofa?5:3+s.jobs%3;
 s.rating=Math.round((s.rating*3+stars)*2.5)/10;
 s.reviews.unshift('★ '+stars+' · '+review+(!source&&stars<5&&!s.sofa?' А диван где?':''));s.reviews.length=Math.min(6,s.reviews.length);
 if(source===0&&ticket)district.cars[regularCars.indexOf(ticket)]=true;
 if(source===0&&s.stats.count[0]===1){
  s.misha={lamps:!!s.firstLamps,at:s.clock,read:false};
  note(words('Дядя Миша','Uncle Misha')+' · '+mishaText())
 }else if(![s.workers,s.nailStaff,s.barStaff][source])note('+'+rub(sum)+(bonus?' · '+(source===0?'ТВ':'Приставка')+' +'+rub(bonus)+' включено':' · Новый отзыв в МКартах'));
 if(s.jobs===3)note('Найм · теперь доступен детейлер');
 if(s.jobs===7&&s.stage===4)note('Объявы · открыт доступ к боксу №2');
 if(s.jobs===30&&s.stage===7)note('Объявы · открыт доступ к боксу №3');
 if(s.jobs===60)note('60 заказов · золотая вывеска!');
 sync();if(source===3)checkVictory()
}
function arrive(i,model){
 let g=guests[i];g.work=0;g.state='in';
 if(i===1)styleGuest(g);
 if(i===2){nextLoungeGuest(g);g.party=friends(s.lastLounge);gather(false,g.party)}
 if(i){enterStreet(g,i===1?6.1:9.9,i===1?-.77:-.34,i===1?-.47:.46);return}
 if(!i){
  dress(g,drivers[s.orders%drivers.length]);
  g.hero.visible=false;g.state='approach';g.blocked='';auto.position.set(39,0,7.23);auto.rotation.y=-Math.PI/2;auto.visible=false;g.speed=0;
  g.walk=[];g.seat=false;g.pause=0;
  s.booked=false;s.firstOffer=false;
  ticket=regularCars[model??nextCarIndex(s.orders)];progress=0;
  startDetail()
 }
}
function depart(i){
 let g=guests[i];g.hero.rotation.y=0;
 if(i===2){g.state='toSofa';g.route=[[8.33,-.32],[8.33,-3.15],[9.72,-3.43]];return}
 if(i===1){leaveStreet(g);return}
 sit(g,false);g.state='returning';g.walk=[[2.18,-.81]]
}
const crew=[person(-1.85,0xf5b629),person(6.1,0xf0f0ea),person(9.9,0x353547)];
crew.forEach(({hero},i)=>{
 hero.visible=false;hero.position.z=i?-2.55:-.7;
 hero.rotation.y=i?0:1.55;
});
guests[2].cool=18;
function staffTick(dt,t){
 let atBowl=false;
 crew.forEach(({hero,limbs},i)=>{
 hero.visible=!![s.workers,s.nailStaff,s.barStaff][i];
 if(i===0)return;
  if(i===1){manicurePose(crew[1],false,guests[i].state==='ready');return}
  if(hero.visible)atBowl=loungeDuty(dt,t)
 });
 for(let i of [1,2]){
  let g=guests[i],stock=i===1?'polish':'coals';
  if(!s[i===1?'nailStaff':'barStaff']||g.state!=='ready'||!s[stock])continue;
  if(i===2&&!atBowl)continue;
  g.work=(g.work||0)+dt;
  if(g.work>=13){g.work=0;s[stock]--;depart(i);earn(i===1?2400:3250,i===1?'Мастер сделал отличный маникюр.':'Микс приготовили вовремя!',i)}
 }
}
function tickGuests(dt,t){
 guests.forEach((g,i)=>{
 let h=g.hero;
 if(i===0){driveClient(g,dt,t);return}
 if(i===2&&loungeVisit(g,dt,t))return;
 if(!g.state){h.visible=false;if(s.stage>=i+5&&(g.cool=(g.cool||0)-dt*flow(1))<=0)arrive(i);return}
 if(g.state==='in'||g.state==='out'){
  if(walkPath(g,dt,t)){
   if(g.state==='in'){
    g.state='ready';h.rotation.y=0;
    requestService(i)
   }else{g.state=null;g.cool=i===2?45+rand()*36:18-s.rating;h.visible=false}
  }
 }
 if(i===1&&g.state==='ready')manicurePose(g,true,true);
 });
  tickParty(false,guests[2].state,dt,t);speechTick(dt);
  wait-=dt*flow(0);staffTick(dt,t);detailWorker(dt,t);
 if(s.stage>=4&&!ticket&&(s.booked||(s.workers&&wait<=0))&&(!needsFoam()||s.foam>=2.4))arrive(0);
}
function context(){
 if(s.atHome)return photoPrompt()||flatAction();
 if(!photoMode&&s.stage>=2&&Math.abs(s.x-24)<2.57&&s.z>=12.08){
  if(shot.mode!=='idle'||s.duel||lesson.mode==='live'||dig||puffTime>0)return [words('Сначала закончи занятие','Finish your activity first')];
  return [words('Остановка · автобус №12','Bus stop · Route 12'),words('Поехать домой','Go home'),goHome]
 }
 let x=s.x,z=s.z,dist=(a,b)=>Math.hypot(x-a,z-b);
 if(ticket&&guests[0].blocked==='player')return [words('Отойди в сторону, чтобы машина проехала','Step aside to let the car pass')];
 const extra=photoPrompt()||cleanupAction(x,z)||secretAction(x,z)||yardWorkAction(x,z)||challengerAction()||boardPrompt(x,z)||clubAction(x,z)||districtAction(x,z);if(extra)return extra;
 if(s.stage>=4&&x>12.3&&x<20&&z<6){
  if(s.stage<8)return ['Бокс №3 · Джампинг 40+','Объявы',()=>openPage('ads')];
  if(s.emptyGym)return [cleanupText()];return classPrompt();
 }
 if(s.stage===2)return [cleanupText()];
 if(s.stage===3)return ['В гараже чисто','Открыть детейлинг',()=>openPage('store')];
 if(Math.abs(x)<3.65&&z<6.9){
 if(!ticket&&!s.firstOffer&&needsFoam()&&s.foam<2.4&&s.cash>=1500)return ['Для мойки нужно 2,4 л пены','Заказать на Складе',()=>openPage('store')];
 if(!ticket&&!s.firstOffer&&needsFoam()&&s.foam<2.4&&s.cash<1500)return ['Дядя Миша делится остатками','Забрать 3 л пены',()=>{s.foam=+(s.foam+3).toFixed(2);sync()}];
 if(!ticket&&s.firstOffer)return ['Дядя Миша · первый заказ','Выбрать работу',()=>openPage('ready')];
 if(!ticket&&wait>0&&!s.workers)return bookingPrompt();
 if(!ticket)return wait>0?['Следующий клиент через '+Math.ceil(wait)+' с']:[nextOrderLabel(),'Принять клиента',()=>arrive(0)];
 if(!s.workers&&!s.pending&&['returning','boarding','driving','merge','away'].includes(guests[0].state))return bookingPrompt();
 if(guests[0].state!=='ready')return [({approach:'Клиент едет по улице…',turn:'Клиент паркуется…',returning:'Водитель идёт к машине…',merge:'Выезд на дорогу…',away:'Клиент уезжает…',parking:'Машина заезжает…',exiting:'Водитель выходит…',boarding:'Водитель садится…',driving:'Клиент уезжает…'})[guests[0].state]];
 if(phase==='foam'&&s.foam<.12&&targets.some(t=>t.left===1)&&s.cash<1500)return ['Дядя Миша делится остатками','Забрать 2 л пены',()=>{s.foam=+(s.foam+2).toFixed(2);sync()}];
 if(phase==='foam'&&s.foam<.12&&targets.some(t=>t.left===1))return ['Нет пены','Заказать на Складе',()=>openPage('store')];
 return detailPrompt()
 }
 if(x>4.25&&x<11.75&&z<5.9){
 let i=x<8?1:2;
 if(s.stage<5)return ['Бокс №2 · Пикми-зал','Объявы',()=>openPage('ads')];
 if(i===2&&s.stage>=7&&x>=10.08&&z<1.6)return loungePrompt();
 if(i===2&&guests[2].state==='seated')return [guests[2].persona.name+partyLabel()+' · '+Math.ceil(guests[2].rest)+' с'];
 if(i===2&&guests[2].state==='toSofa')return ['Гость идёт к дивану'];
 if(s.stage<i+5)return [i===1?'Маникюр':'Кальянная','Открыть Склад',()=>openPage('store')];
 if(z>2.4)return ['Зайди в зал · маникюр слева, кальянная справа'];
 if(i===2&&guests[i].state!=='ready'&&x>=9.3&&z<1.6)return ['Личный перерыв · подойди к правой стене'];
 if(guests[i].state!=='ready')return [i===2&&guests[i].cool>0?'Кальянная · бронь через '+Math.ceil(guests[i].cool)+' с':'Ждём гостя…'];
 return [i===1?'Маникюрный стол · '+(guests[1].persona?.name||''):guests[2].persona.name+partyLabel()+' · '+hookahFlavors[guests[2].persona.want].name,i===1?'Сесть за стол':'Обслужить гостя',()=>{
 if(!s[i===1?'polish':'coals']){toast('Пополните запасы');return openPage('store')}
 startService(i)}]
 }
 return [x<8?'← Детейлинг　 •　Пикми-зал →':'← Пикми-зал　 •　Джампинг →','Телефон',()=>openPage('home')]
}
function valid(x,z){
 if(s.lockedUnit&&z<2.48&&Math.abs(x-fronts[s.lockedUnit-1])<3.9)return false;
 if(lesson.mode==='live'&&onMat()&&!onMat(x,z))return false;
 if(z>14.45)return Math.abs(x)<2.57&&z<18.98;
 if(x< -15.75||x>31.5)return false;
 if(x< -4.55&&x> -15.6&&z<=2.43)return !(x> -5.34&&z> -5.36&&z< -2.01)&&z> -7.43&&Math.hypot(x+10,z+7)>.42&&Math.hypot(x+14,z-2.31)>1&&Math.hypot(x+5,z-2.31)>1;
 if(x>20&&z<=2.43)return clubWalkable(x,z);
 if(z< -4)return false;
 if(z>5.65&&z<12.02){
  if(Math.abs(x-12)>1.21||(crossingBlocked()&&(s.z<=5.65||s.z>=12.02)))return false
 }
 if(Math.abs(Math.abs(x-12)-1.93)<.235&&(Math.abs(z-5.51)<.235||Math.abs(z-12.06)<.235))return false;
 if(z>13.36&&Math.abs(x-24)<3.05)return false;
 if(z>11.98&&(x< -15.5||x>31))return false;
 if(z<2.96&&[-14,-5,21,30].some(a=>Math.abs(x-a)<1.08))return false;
 if(z<2.43&&(x< -3.8||x>19.8))return false;
 if(ticket&&auto.visible){
  const [,front,rear]=currentCar.spec;
  const dx=x-auto.position.x,dz=z-auto.position.z,yaw=auto.rotation.y;
  const side=dx*Math.cos(yaw)-dz*Math.sin(yaw);
  const forward=dz*Math.cos(yaw)+dx*Math.sin(yaw);
  if(Math.abs(side)<1.32&&forward<front+.22&&forward> -rear-.22)return false
 }
 if(x>10.62&&x<11.98&&z>.42&&z<1.15&&s.stage>=7)return false;
 if(s.sofa&&x>2.36&&x<3.65&&z<1.17&&z> -1.5)return false;
 if(s.stage>=6&&Math.abs(x-6.13)<1.57&&Math.abs(z+1.6)<.47)return false;
 if(s.stage>=7&&Math.hypot(x-10.81,z+2.09)<.46)return false;
 if(z>2.43&&z<2.8){
  for(const x0 of [-3.61,4.29,11.51,12.29,19.51,20.7,31.56]){
   if(Math.abs(x-x0)<.42)return false
  }
 }
 if(z>2.43)return true;
 if(Math.abs(x)<2.78)return s.stage<4||z> -1.99||Math.abs(x)<2.05;
 if(s.stage>=8&&Math.abs(x-16)<2.78)return z>(s.emptyGym?-3.8:-1.05);
 return s.stage>=5&&Math.abs(x-8)<(z<1.46?3.5:2.87)&&z> -3.4
}
const play=()=>$('veil').hidden&&!s.failed;
function interact(){if(!sequence&&play()&&!fly24){const fn=context()[2];if(fn!==chargeShot)fn?.()}}
$('use').onclick=interact;$('phoneBtn').onclick=()=>openPage('home');
onkeydown=e=>{
 if(sequence){
  if(!e.repeat&&['Escape','Space'].includes(e.code)&&['ride','board'].includes(sequence.kind)){
   e.preventDefault?.();skipTrip33()
  }
  return
 }
 if(!play()&&e.code==='Escape'&&closeAlerts32())return
 if(page==='learn31'&&!play()){
  if(!e.repeat&&['Escape','Enter','Space'].includes(e.code)){e.preventDefault();finishLesson31()}
  return
 }
 if(page==='release'){if(['Escape','Enter'].includes(e.code))dismissUpdate();return}
 if(s.failed||e.target.tagName==='INPUT'||e.repeat)return;
 if(!play()&&page==='ready'&&s.firstOffer&&/^(Digit|Numpad)[12]$/.test(e.code)){
  e.preventDefault();chooseFirstJob(e.code.endsWith('1'));return
 }
 if(play()&&photoMode){
  if(e.code==='KeyF')return switchLens32()
  if(e.code==='KeyV')return nextPose32()
  if(e.code==='KeyE')return takePicture()
  if(e.code==='Escape'&&(softLook||document.pointerLockElement)){releaseMouse();return}
 }
 if(play()&&photoMode&&['KeyT','Escape'].includes(e.code)){endPhotoMode(e.code==='KeyT');return}
 if(!play()&&page==='courtTalk'){
  if(e.code==='Escape'||e.code==='Digit2')answerCourt(false);
  else if(e.code==='Digit1')answerCourt(true);
  return
 }
 if(!play()&&page==='plan30')return planKeyboard(e)
 if(play()&&s.atHome&&e.code==='KeyH')return beginPlan()
 if(!play()&&(page==='browser30'||String(page).startsWith('pcApp'))&&e.code==='Escape')return openPage('desktop')
 if(!play()&&(page==='desktop'||page==='browser30'||String(page).startsWith('pcApp'))){
  if(['Escape','KeyE','KeyT'].includes(e.code))closePage();
  return
 }
 if(!play()&&['stranger','loot'].includes(page)){
  if(e.code==='Escape')endTalk();
  else if(['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();advanceTalk()}
  else if(page==='stranger'&&talkStep===1&&['Digit1','Digit2'].includes(e.code))answerTalk(e.code==='Digit1');
  return
 }
 if(fly24){
  if(e.code==='KeyP'){fly24.shot=true;return}
  if(['Escape','KeyT','KeyF'].includes(e.code)){endFlight();return}
  if(e.code==='Space')e.preventDefault();
  keys.add(e.code);return
 }
 if(e.code==='KeyI'&&s.stage>=2&&!manicure.active){if(play())toggleBar();return}
 if(play()&&barOpen){
  if(e.code==='Escape'){toggleBar(false);return}
  if(/^Digit[1-6]$/.test(e.code)){useSlot(Number(e.code.slice(-1))-1);return}
 }
 if(['KeyT','Escape'].includes(e.code)){if(play()){if(e.code==='Escape')releaseMouse();if(e.code==='KeyT')openPage('home')}else if(s.stage>=2)closePage();return}
 if(!play())return;
 if(e.code==='Space'){e.preventDefault();jump();return}
 if(e.code==='KeyM'){toggleMusic();return}
 keys.add(e.code);if(e.code==='KeyE'){if(context()[2]===chargeShot)chargeShot('key');else if(context()[2]!==collectNearest27)interact()}
};
onkeyup=e=>{keys.delete(e.code);if(e.code==='KeyE')releaseShot('key')};onblur=()=>{keys.clear();releaseMouse();save()};onpagehide=save;
const ray=new T.Raycaster();
const canvas=renderer.domElement;
let softLook=false;
const mouseHelp='WASD · Ходить   ЛКМ · Инструмент   E · Действие   T · Телефон   Esc · Курсор   M · Музыка';
const keyHelp='Клик · Обзор   WASD · Ходить   Пробел · Прыжок   E · Действие   T · Телефон   I · Инвентарь';
function softMode(){
 if(!play())return;
 softLook=true;canvas.style.cursor='none';
 $('help').textContent=tr(mouseHelp)
}
function releaseMouse(){if(shot.mode==='aim')releaseShot(shot.input,true);touchInput.reset?.();softLook=false;canvas.style.cursor='';$('help').textContent=tr(keyHelp);drag=false;if(document.pointerLockElement)document.exitPointerLock()}
document.addEventListener('pointerlockchange',()=>{drag=false;keys.clear();$('help').textContent=tr(document.pointerLockElement?mouseHelp:keyHelp)});
canvas.onmousedown=e=>{
 if(sequence||!play()||e.button!==0||e.sourceCapabilities?.firesTouchEvents)return;
 if(photoMode&&(softLook||document.pointerLockElement===canvas)){takePicture();return}
 if(!fly24&&context()[2]===collectNearest27){collectNearest27();return}
 if(!softLook&&document.pointerLockElement!==canvas){
  if(!canvas.requestPointerLock)softMode();
  else canvas.requestPointerLock()?.catch(softMode);
  return
 }
 if(fly24)return;
 if(context()[2]===chargeShot){chargeShot('mouse');return}
 drag=true
};
document.onmouseup=()=>{drag=false;releaseShot('mouse')};
function bindThrowButton(el){
 el.addEventListener('pointerdown',e=>{
  if(!play()||context()[2]!==chargeShot)return;
  el.setPointerCapture?.(e.pointerId);chargeShot(e.pointerId)
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(type,e=>releaseShot(e.pointerId,type!=='pointerup'))
}
bindThrowButton($('use'));
document.onpointerlockerror=softMode;
document.onmousemove=e=>{
 if(sequence||(!softLook&&document.pointerLockElement!==canvas)||!play())return;
 const view=fly24||s;view.yaw-=e.movementX*.0026;view.pitch-=e.movementY*.0026
};
const down=k=>Number(keys.has(k));
let cameraHeight=1.62,prev=performance.now(),lastHint='';
let helpSeconds=9,sceneTime=0;
const focusDuo={active:false,amount:0};
function focusStep(seconds){
 const old=focusDuo.amount;
 focusDuo.amount=T.MathUtils.clamp(old+(focusDuo.active?seconds/.48:-seconds/.39),0,1);
 const u=focusDuo.amount;
 return 1-u*u*(3-2*u)
}
function frame(now){
 let dt=Math.min(.09,(now-prev)/1000);prev=now;
 requestAnimationFrame(frame);
 if(document.hidden)return;
 if(sequence){sequenceFrame(dt);return}
 if(fly24){flightFrame(dt);return}
 if(manicure.active){nailFrame(dt);return}
 if(!play()&&!needsFrame&&(!focusDuo.active||focusDuo.amount===1))return;
 needsFrame=false;
 const speed=focusStep(dt);
 dt*=speed;sceneTime+=dt*1000;now=sceneTime;
 // Let only the street coast to rest. No timers, sales or penalties while browsing.
 if(!play()&&focusDuo.active&&dt>0){
  moveTraffic(dt);streetLife(dt,now);snowTick(dt,now)
 }
 if(play()){
 const tip=topic31('world')
 if(tip){startLesson31(tip,'world');return}
 if(helpSeconds>0){
  helpSeconds-=dt;
  if(helpSeconds<=0)$('help').classList.add('faded')
 }
 s.yaw+=(down('ArrowLeft')-down('ArrowRight'))*dt*2.15;
 s.pitch+=(down('ArrowUp')-down('ArrowDown'))*dt*1.48;
 let a=down('KeyD')-down('KeyA')+touchInput.x,b=down('KeyS')-down('KeyW')+touchInput.z,v=4.2*dt/Math.max(1,Math.hypot(a,b)),c=Math.cos(s.yaw),d=Math.sin(s.yaw);
 let x=s.x+(a*c+b*d)*v,z=s.z+(b*c-a*d)*v;
 const oldX=s.x,oldZ=s.z;
 if(s.atHome){
  moveFlat(x-oldX,z-oldZ)
 }else{
 if(shot.mode!=='aim'){if(valid(x,s.z)&&clearOfPeople(x,s.z))s.x=x;if(valid(s.x,z)&&clearOfPeople(s.x,z))s.z=z;}
 const moved=Math.hypot(s.x-oldX,s.z-oldZ);
 walkSound(moved);
 walking=moved&&!freeJump.y&&!bounce.y?walking+moved*Math.PI/1.32:0;
 }
 clockTick(dt);if(s.failed)return;
 if(admin24.actor?.hero.visible)poseTick(dt,now);
 secretTick(dt,now);shovelTick(dt);streetTick(dt);tickGuests(dt,now);tickJump(dt);districtTick(dt,now);winterTick(dt,now);clubTick(dt,now);orderTick();if(!play())return;
 let [hint,label,fn]=context();action=fn;
 $('task').classList.toggle('washing',fn===useTool);if(fn===useTool)$('task').style.setProperty('--clean',progress+'%');
 if(hint+label!==lastHint){$('hint').textContent=tr(hint);$('use').hidden=!fn;$('use').textContent=tr(fn===useTool||fn===chargeShot?label:fn===collectNearest27&&!touchInput.active?words('ЛКМ','LMB')+'   /   '+label:'E   /   '+label);$('use').disabled=fn===useTool;touchInput.showAction?.(fn,label);lastHint=hint+label}
 }
 s.pitch=Math.max(-1.32,Math.min(1.32,s.pitch));
 if(s.atHome){renderFlat();finishExposure();return}
 const stepUp=action===useTool&&Math.abs(s.x)>1.34&&Math.abs(s.z-auto.position.z)<1.9;
 cameraHeight+=((stepUp?2.16:1.62)-cameraHeight)*Math.min(1,dt*7);
 camera.position.set(s.x,(onMat()?.34:0)+bounce.y+freeJump.y+cameraHeight+Math.sin(walking)*.036,s.z);
 updateTrack();
 camera.rotation.set(s.pitch,s.yaw,lesson.mode==='live'&&onMat()?.042*Math.sin(lesson.elapsed*Math.PI):0,'YXZ');

 yardAnimals34(now);updateEntertainment(now);animatePeople(dt,now);aimTool(dt,now);yardFrame(dt,now);sceneEffects25(now);carryTools();cameraView32(camera);finishExposure()
}

// Two small, shared routes parallel to the pavement, away from moving cars.
let pets34,animalTime34=-1;
function animal34(dog){
 const a=group(scene),body=group(a),head=group(body,0,.395,.27),tail=group(body,0,.31,-.27);
 const fur=dog?0x935942:0xe69639,cream=0xffead1,ink=0x291e22;
 const ball=(p,c,x,y,z,w,h,d)=>obj(p,c,x,y,z,w,h,d,bauble);
 ball(body,fur,0,.278,0,.153,.151,.338);
 ball(body,cream,0,.245,.21,.128,.139,.129);
 ball(head,fur,0,0,0,.17,.148,.156);
 ball(head,cream,0,-.041,.124,.11,.08,dog?.132:.061);
 ball(head,ink,0,-.004,dog?.248:.18,.035,.026,.02);
 for(const j of [-1,1]){
  const ear=dog?ball(head,ink,j*.145,-.013,-.012,.05,.134,.075):obj(head,fur,j*.102,.148,-.032,.073,.12,.083,new T.ConeGeometry(1,1,5));
  ear.rotation.z=j*(dog?.24:-.27);
  ball(head,ink,j*.073,.031,.13,.021,.027,.02);
  ball(head,white,j*.07,.04,.148,.007,.008,.006)
 }
 cyl(head,dog?red:teal,0,-.112,0,.136,.045);
 ball(head,gold,0,-.14,.135,.026,.027,.015);
 ball(tail,fur,0,.115,-.074,.039,.174,.039).rotation.x=-.58;
 ball(tail,cream,0,.269,-.146,.041,.086,.041).rotation.x=-.18;
 const legs=[];
 for(const x of [-.086,.086])for(const z of [-.19,.19]){
  const p=group(a,x,.23,z);legs.push(p);
  ball(p,fur,0,-.078,0,.043,.124,.049);ball(p,cream,0,-.186,.01,.049,.043,.072);mergeFixed(p,[],true)
 }
 mergeFixed(head,[],true);mergeFixed(tail,[],true);mergeFixed(body,[head,tail],true);
 a.traverse(o=>o.castShadow=false);a.scale.setScalar(dog?1.18:.82);
 return {a,head,tail,legs,body}
}
function yardAnimals34(t){
 if(t-animalTime34<(touchInput.active?48:30)&&animalTime34<=t)return;
 animalTime34=t;
 pets34??=[animal34(false),animal34(true)];
 pets34.forEach(({a,head,tail,legs,body},i)=>{
  const n=s.clock*.041+i*1.7,x=(i?18:2.4)+Math.sin(n)*(i?5.2:3.85),z=(i?4.7:3.97)+.23*Math.cos(n);
  a.visible=(s.x-x)**2+(s.z-z)**2<324;
  if(!a.visible)return;
  a.position.set(x,.03,z);a.rotation.y=Math.atan2(Math.cos(n),-.1*Math.sin(n));
  const stride=Math.cos(n)*Math.sin(35*Math.sin(n));
  legs.forEach((p,k)=>p.rotation.x=(k===0||k===3?1:-1)*stride*.57);
  body.position.y=Math.abs(stride)*.024;tail.rotation.z=.51*Math.sin(n*(i?58:19));
  head.rotation.x=.14+.46*Math.sin(n*6)**6;head.rotation.y=.27*Math.sin(n*8)
 })
}

