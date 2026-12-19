'use strict';
// All positions are in street coordinates. Fourth garage is independent of the old story stage.
const club=s.club??={open:false,pcs:0,vip:false,console:false,admin:false,snacks:false,
 faults:Array(7).fill(null),sessions:Array(7).fill(null),next:4};
s.stats.sales[4]??=0;s.stats.count[4]??=0;
const clubParts=[['Мышь',1600],['Клавиатура',2900],['Монитор',8600]];
const clubRent=155000,pcPrice=26500;
const seats=[
 ...Array.from({length:4},(_,i)=>({x:22.13,z:.22-i*1.47,yaw:-Math.PI/2,label:'PC 0'+(i+1),rate:1400})),
 {x:23.45,z:-6.72,yaw:Math.PI,label:'VIP 01',rate:2600},
 {x:29.05,z:-6.72,yaw:Math.PI,label:'VIP 02',rate:2600},
 {x:29.91,z:-3.39,yaw:Math.PI/2,label:'PS5',rate:2100}
];
const hasSeat=i=>club.open&&(i<4?i<club.pcs:i===6?club.console:club.vip);
const waitingGuest=()=>club.sessions.find(a=>a?.phase==='waiting');
const clubReady=()=>club.open&&club.pcs===4&&club.vip&&club.console&&club.admin&&club.snacks;
const clubGuests=seats.map((p,i)=>{
 const g=person(p.x,[0x21a99c,0xed704a,0x405eac,0xe3b643,0x843cc5,0x963c58,0x386077][i]);
 const h=g.hero;h.visible=false;
 for(const j of [-1,1])obj(h,0x1d1c30,.39*j,1.79,0,.13,.34,.32);
 obj(h,0x252842,0,2.18,0,.83,.08,.14);
 return g
});
function clubRoute(i){
 const {x,z}=seats[i],aisle=i<4?23.58:i===6?27.12:26.25;
 if(i===4||i===5)return [[26.25,-6.12],[x,-6.12],[x,z]];
 return [[aisle,.9],[aisle,z],[x,z]]
}
function setPlaying(i){
 const g=clubGuests[i],p=seats[i];
 g.hero.visible=true;g.hero.position.set(p.x,0,p.z);g.hero.rotation.y=p.yaw;
 sit(g,true,.12);g.limbs[1].rotation.x=g.limbs[3].rotation.x=-1.24;
 club.sessions[i].phase='playing'
}
function startSession(a){
 if(!a||a.phase!=='waiting')return;
 const g=clubGuests[a.index];a.phase='seating';g.walk=clubRoute(a.index);save()
}
function restoreClub(){
 club.sessions.forEach((a,i)=>{
  if(!a)return;
  const g=clubGuests[i];
  enterStreet(g,26.25,1.37,.14*(i-3));
  if(a.phase==='playing')setPlaying(i);
  else if(a.phase==='waiting'||a.phase==='seating'){
   g.walk=[];g.hero.position.set(26.25,0,1.37);g.hero.rotation.y=Math.PI/2;
   if(a.phase==='seating')g.walk=clubRoute(i)
  }else if(a.phase==='leaving'){g.hero.visible=false;club.sessions[i]=null}
 })
}
function admitGuest(){
 const available=seats.map((_,i)=>i).filter(i=>hasSeat(i)&&!club.sessions[i]&&!club.faults[i]);
 if(!available.length||club.sessions.some(a=>a&&(a.phase==='waiting'||(!club.admin&&a.phase==='arriving'))))return;
 const i=available[Math.floor(Math.random()*available.length)];
 club.sessions[i]={phase:'arriving',index:i,left:35+Math.floor(Math.random()*51),patience:55};
 enterStreet(clubGuests[i],26.25,1.37,.14*(i-3))
}
function leaveClub(i){
 const g=clubGuests[i],a=club.sessions[i];
 const route=a.phase==='playing'?clubRoute(i).slice(0,-1).reverse().concat([[26.25,1.37]]):[];
 leaveStreet(g);g.walk=route.concat(g.walk);a.phase='leaving'
}
function finishSession(i,roll=Math.random()){
 const a=club.sessions[i];
 if(a?.phase!=='playing')return;
 const sum=seats[i].rate+(club.snacks?400:0);
 leaveClub(i);
 s.cash+=sum;s.daily+=sum;s.jobs++;s.stats.sales[4]+=sum;s.stats.count[4]++;
 record('ПК-клуб · '+seats[i].label,sum);
 if(i!==6&&roll<.012){
  club.faults[i]=clubParts[Math.floor(Math.random()*3)][0];
  note('ПК-клуб · '+seats[i].label+' · нужна замена · '+club.faults[i])
 }else if(!club.admin)toast(seats[i].label+' · +'+rub(sum));
 sync()
}
function clubTick(dt,t){
 streetLife(dt,t);
 if(!club.open||(!club.pcs&&!club.console))return;
 club.next-=dt;
 if(club.next<=0){admitGuest();club.next=5+Math.random()*12}
 club.sessions.forEach((a,i)=>{
  if(!a)return;
  const g=clubGuests[i];
  if(a.phase==='waiting'){
   if(club.admin)startSession(a);
   else if((a.patience-=dt)<=0){leaveClub(i);sync()}
   return
  }
  if(a.phase==='playing'){
   a.left-=dt;g.limbs[1].rotation.x=-1.24+.055*Math.sin(t*.012+i);
   g.hero.rotation.y=seats[i].yaw+.055*Math.sin(t*.0016+i);
   if(a.left<=0)finishSession(i);
   return
  }
  if(!walkPath(g,dt,t,2.45))return;
  if(a.phase==='arriving'){
   a.phase='waiting';g.hero.rotation.y=Math.PI/2;
   if(club.admin)startSession(a);
   else note('ПК-клуб · гость ждёт запуска');
   sync()
  }else if(a.phase==='seating'){setPlaying(i);syncClub();save()}
  else{g.hero.visible=false;club.sessions[i]=null;syncClub()}
 })
}
function clubWalkable(x,z){
 if(!club.open||x<20.64||x>31.5||z< -8.13)return false;
 if(z>1.67)return Math.abs(x-26.25)<1.86;
 if(z< -4.92){
  if(z> -5.76)return Math.abs(x-26.25)<1.12;
  if(club.vip&&z< -6.03&&Math.abs(x-26.25)>1.38)return false;
  return true
 }
 if(x<22.92&&z<1.17&&seats.slice(0,club.pcs).some(p=>Math.abs(p.z-z)<.83))return false;
 if(x>27.49&&x<30.34&&z> -1.32)return false;
 if(club.snacks&&x>30.28&&z>-.5)return false;
 if(club.console&&x>29.22&&z< -1.78)return false;
 return true
}
function clubAction(x,z){
 if(x<20.25||z>5.6||s.stage<2||carrying()||s.parcel)return null;
 if(!club.open)return ['Бокс №4 · ПК-клуб','Объявы',()=>openPage('ads')];
 const a=waitingGuest();
 if(a&&x>24&&x<28.4&&z>-.85&&z<2.8)return [seats[a.index].label+' · '+rub(seats[a.index].rate),'Начать сеанс',()=>{startSession(a);sync()}];
 if(z< -5&&!club.vip)return ['VIP · пустой зал','ПК-клуб',()=>openPage('club')];
 return ['ПК-клуб · '+club.sessions.filter(a=>a?.phase==='playing').length+'/'+seats.filter((_,i)=>hasSeat(i)).length,'Управление клубом',()=>openPage('club')]
}
// Purchases validate the current state again before debiting, including stale phone actions.
function clubBuy(label,cost,allowed,apply,pageId='club'){
 return btn(label+'<b>'+rub(cost)+'</b>',()=>{
  if(s.failed||!allowed())return;
  if(s.cash<cost)return toast('Не хватает '+rub(cost-s.cash));
  spend(label,cost);apply();sync();checkVictory();openPage(pageId)
 },'clubBuy')
}
function clubListing(){
 const available=s.stage>=8&&!club.open;
 return '<article><div><img src="club.svg" alt="Night Shift"><small>'+(club.open?'Арендовано':available?'Свободно':'Позже')+'</small></div><section><strong>'+rub(clubRent)+'</strong><h3>Бокс №4 · ПК-клуб</h3><p>Два зала · 126 м²</p>'+
 (club.open?go('Управление клубом','club'):available?clubBuy('Снять бокс №4',clubRent,()=>s.stage>=8&&!club.open,()=>{
  club.open=true;note('ПК-клуб открыт · купи первый компьютер')
 }):'<p>Сначала открой джампинг.</p>')+'</section></article>'
}
function adminButton(pageId='club'){
 return clubBuy('Нанять администратора',42000,()=>club.open&&!club.admin,()=>{club.admin=true;startSession(waitingGuest())},pageId)
}
function clubPanel(){
 if(!club.open)return '';
 const n=club.pcs,active=club.sessions.filter(a=>a?.phase==='playing').length;
 const stations=seats.map((p,i)=>{
  if(!hasSeat(i))return '';
  const session=club.sessions[i],fault=club.faults[i],playing=session?.phase==='playing';
  const status=fault?'Нужна замена':!session?'Свободно':playing?Math.ceil(session.left)+' с':({arriving:'Идёт с улицы',waiting:'Ждёт запуска',seating:'Идёт к месту',leaving:'Уходит'})[session.phase];
  let action='';
  if(fault){
   const cost=clubParts.find(part=>part[0]===fault)[1];
   action=clubBuy('Заменить · '+fault,cost,()=>club.faults[i]===fault,()=>club.faults[i]=null)
  }else if(session?.phase==='waiting')action=btn('Начать сеанс',()=>{startSession(session);sync();openPage('club')},'clubStart');
  return '<article class="rig '+(fault?'fault':playing?'busy':'')+'"><div><b>'+p.label+'</b><span>'+status+'</span></div><small>'+rub(p.rate+(club.snacks?400:0))+' / сеанс</small>'+action+'</article>'
 }).join('');
 return '<div class="clubDash"><header><small>NIGHT SHIFT　/　04</small><strong>'+active+' / '+seats.filter((_,i)=>hasSeat(i)).length+'　·　'+rub(s.stats.sales[4])+'</strong><span>В игре · выручка клуба</span></header>'+
 '<p>В телефоне время на паузе. Закрой его, чтобы пришли гости.</p>'+stations+
 '<h3>Оборудование</h3>'+
 (n<4?clubBuy('Компьютер №'+(n+1),pcPrice,()=>club.open&&club.pcs===n,()=>club.pcs++):'')+
 (club.vip?'':n<4?'<p>VIP · купи четыре ПК для открытия зала</p>':clubBuy('VIP · два компьютера',68000,()=>club.pcs===4&&!club.vip,()=>club.vip=true))+
 (club.console?'':clubBuy('Зона PS5',39000,()=>club.open&&!club.console,()=>club.console=true))+
 (club.admin?'<p>✓ Администратор в штате</p>':adminButton()+'<p>Сам запускает каждый сеанс.</p>')+
 (club.snacks?'<p>✓ Автомат · +400 ₽ за сеанс</p>':clubBuy('Автомат с едой',28500,()=>club.open&&!club.snacks,()=>club.snacks=true)+'<p>+400 ₽ за каждый сеанс</p>')+'</div>'
}

// Building and fittings. Static trim is batched separately from purchasable items.
const clubShell=group(scene),clubHall=group(scene),clubGate=group(scene);
const pcInk=0x171c30,pcPanel=0x313650,pcAqua=0x62f9db,pcLilac=0xa790ff;
const strips=new Map();
function strip(parent,color,...args){
 if(!strips.has(color))strips.set(color,new T.MeshBasicMaterial({color}));
 const piece=obj(parent,color,...args);piece.material=strips.get(color);return piece
}
obj(clubShell,pcInk,26.25,-.064,-3.18,12,.16,10.64);
obj(clubShell,pcPanel,26.25,2.4,-8.44,12,4.8,.18);
obj(clubShell,pcPanel,26.25,4.87,-3.18,12.25,.25,10.9);
obj(clubShell,0xeaf3fa,26.25,5.04,-3.18,12.33,.16,11);
for(const side of [-1,1]){
 const x=26.25+side*4.12;
 obj(clubShell,pcPanel,26.25+5.9*side,2.4,-3.18,.19,4.8,10.6);
 obj(clubShell,pcInk,x,2.39,2,3.8,4.78,.26);
 for(let i=0;i<18;i++)obj(clubShell,pcPanel,x+i*.21-1.785,2.36,2.16,.085,4.7,.1);
 for(let i=0;i<3;i++)strip(clubShell,side<0?pcAqua:pcLilac,x+i*.48-.48,2.24,2.25,.18,2.03,.05).rotation.z=-.42;
 strip(clubShell,pcAqua,26.25+side*2.19,1.93,2.15,.064,3.86,.12);
 obj(clubHall,pcPanel,26.25+side*3.68,2.35,-5.3,4.6,4.7,.19);
 strip(clubHall,pcLilac,26.25+side*1.41,1.52,-5.19,.06,3.04,.07);
 strip(clubHall,pcLilac,26.25+side*5.77,2.63,-3.26,.04,.05,10.1);
 for(const z of [-2,-6.76]){
  strip(clubHall,z===-2?pcAqua:pcLilac,26.25+side*3.29,4.66,z,4.15,.044,.116)
 }
}
obj(clubShell,pcInk,26.25,4.26,2,5.32,1.1,.42);
sign(clubShell,'04   /   NIGHT SHIFT',26.25,4.34,2.23,5.23,.87,'#11172d','#79ffdf');
sign(clubShell,'ПК-КЛУБ',30.35,3.91,2.25,2.96,.6,'#161931','#c6bdff');
obj(clubGate,pcPanel,26.25,1.92,1.95,4.5,3.84,.22);
for(let n=0;n<12;n++)obj(clubGate,pcInk,26.25,.15+n*.32,2.09,4.43,.055,.086);
sign(clubGate,'АРЕНДА  •  ОБЪЯВЫ',26.25,1.88,2.15,3.14,.55,'#ac9bff','#16132b');
obj(clubHall,pcInk,26.25,3.98,-5.3,2.9,1.83,.21);
sign(clubHall,'VIP  /  ROOM',26.25,3.49,-5.17,2.63,.65,'#262144','#cfbaff');
sign(clubHall,'PLAY  /  REPEAT',23.24,2.45,-5.09,3,.48,'#292e49','#81ffdf');
for(let i=0;i<7;i++){
 for(const j of [-1,1])strip(clubHall,i>4?pcLilac:pcAqua,26.25+j*1.17,.029,1.46-i*1.31,.04,.018,.92)
}
obj(clubHall,pcPanel,28.76,.49,.5,2.04,.98,.69);
obj(clubHall,pcInk,28.76,1.03,.5,2.19,.09,.83);
strip(clubHall,pcAqua,28.76,.87,.86,2.04,.03,.044);
sign(clubHall,'CHECK IN',28.76,.56,.864,1.54,.29,'#303550','#fcfffa');
obj(clubHall,pcInk,29.3,1.33,.52,.78,.47,.12);
obj(clubHall,pcInk,29.3,1.15,.51,.09,.27,.12);
const host=person(28.34,0x7655f5);
host.hero.position.set(28.34,.04,-.29);
obj(host.hero,white,.14,1.25,.273,.17,.126,.024);
// Ribbed walls, overhead cable trays and an illuminated VIP entrance.
for(let j of [-1,1]){
 for(let n=0;n<11;n++){
  const x=26.25+j*(1.71+n*.37);
  obj(clubHall,pcInk,x,1.31,-5.17,.067,2.52,.092);
  strip(clubHall,pcLilac,x,1.26,-8.314,.038,1.34+.87*Math.cos(n*1.6),.046)
 }
 for(let n=0;n<6;n++){
  obj(clubHall,pcInk,26.25+j*5.73,2.13,-n*.91,.06,3.98,.044);
  strip(clubHall,j<0?pcAqua:pcLilac,26.25+j*5.688,3.38,-n*.91,.054,.78,.142).rotation.x=.66
 }
}
for(let n=0;n<6;n++)obj(clubHall,pcInk,26.25,4.51,1.1-n*1.72,11.67,.17,.1);
sign(clubHall,'NIGHT SHIFT',26.25,2.52,-8.29,4.54,.72,'#211943','#a9fbef');
strip(clubHall,pcLilac,26.25,2.01,-8.28,3.22,.047,.03);
const vending=group(scene,31.25,0,.49);
vending.rotation.y=-Math.PI/2;
obj(vending,0x432570,0,1.21,0,1.5,2.42,.95);
obj(vending,pcInk,-.14,1.39,.51,1.05,1.54,.077);
sign(vending,'SNACKS',0,2.27,.509,1.36,.25,'#4e2295','#f6e980');
for(let row=0;row<4;row++){
 for(let col=0;col<4;col++){
  const color=[0xfc5b47,0xfdbc47,0x2eb88d,0x56b6ff][(row+col)%4];
  obj(vending,color,col*.245-.51,.84+row*.36,.57,.17,.259,.12);
  obj(vending,white,col*.245-.51,.835+row*.36,.64,.12,.064,.03)
 }
 strip(vending,pcLilac,-.14,.676+row*.36,.612,1.02,.022,.043)
}
obj(vending,dark,0,.34,.5,1.06,.22,.07);
strip(vending,pcAqua,.542,1.53,.52,.22,.32,.09);
// All live monitors share one low-resolution animated skyline.
const gameDisplay=document.createElement('canvas');
gameDisplay.width=192;gameDisplay.height=108;
const gameMap=new T.CanvasTexture(gameDisplay);
gameMap.colorSpace=T.SRGBColorSpace;
const pcScreens=[new T.MeshBasicMaterial({color:0x26374d}),new T.MeshBasicMaterial({map:gameMap}),new T.MeshBasicMaterial({color:0xe24761})];
let lastDisplay=-1;
function animateDisplay(t){
 if(t-lastDisplay<110&&lastDisplay>=0)return;
 lastDisplay=t;
 const c=gameDisplay.getContext('2d');
 c.fillStyle='#27185b';c.fillRect(0,0,192,108);
 c.fillStyle='#ff9083';c.beginPath();c.arc(96,44,28,0,Math.PI*2);c.fill();
 for(let i=0;i<26;i++){
  const h=7+(i*29%21);
  c.fillStyle='#101437';c.fillRect(i*8,57-h,8,h+2);
  c.fillStyle=i%2?'#51eceb':'#eb78ff';c.fillRect(i*8,57-h,2,h)
 }
 c.fillStyle='#101432';c.fillRect(0,56,192,52);
 c.strokeStyle='#d646ff';c.lineWidth=1.5;
 c.beginPath();
 for(let j=-6;j<=6;j++){c.moveTo(96+j*3,56);c.lineTo(96+j*37,108)}
 for(let i=0;i<9;i++){
  const y=56+Math.pow(((t*.002+i)%9)/9,2)*52;
  c.moveTo(0,y);c.lineTo(192,y)
 }
 c.stroke();
 const x=87+Math.sin(t*.002)*29;
 c.fillStyle='#fb4687';c.fillRect(x,86,22,10);
 c.fillStyle='#a4fff9';c.fillRect(x+4,82,14,5);
 c.fillStyle='#fff7e2';c.fillRect(x,88,5,3);c.fillRect(x+17,88,5,3);
 gameMap.needsUpdate=true
}
animateDisplay(0);
const rigs=seats.map(({x,z,yaw},i)=>{
 const rig=group(scene,x,0,z),accent=i<4?pcAqua:pcLilac;
 rig.rotation.y=yaw;
 const ps=i===6,w=ps?2.36:i<4?1.39:2.55,d=ps?1.62:1.04;
 obj(rig,pcPanel,0,.43,d,w,.76,.76);
 obj(rig,pcInk,0,.846,d,w+.025,.094,.87);
 strip(rig,accent,0,.831,d-.44,w,.028,.021);
 obj(rig,pcInk,0,1.22,d,.108,.65,.1);
 obj(rig,pcInk,0,1.419,d,ps?1.93:1.055,ps?1.06:.634,.09);
 const screen=obj(rig,white,0,1.419,d-.05,ps?1.84:.973,ps?.986:.555,.021);
 if(!ps){
  obj(rig,0x060c17,0,.918,.729,.57,.046,.2);
  for(let k=0;k<3;k++)strip(rig,accent,0,.943,.661+k*.06,.53,.01,.021);
  obj(rig,white,-.436,.937,.705,.062,.04,.098,bauble);
  obj(rig,pcInk,.453,.446,.66,.324,.57,.19);
  for(let y of [.32,.58])strip(rig,accent,.453,y,.553,1,1,1,new T.TorusGeometry(.098,.014,5,14));
  cyl(rig,metal,0,.28,0,.077,.48);
  for(let j=0;j<4;j++)obj(rig,metal,0,.099,0,.72,.066,.074).rotation.y=j*Math.PI/4
 }else{
  obj(rig,white,-.977,1.156,1.33,.13,.54,.27);
  obj(rig,pcInk,-.977,1.156,1.33,.064,.59,.28);
  sign(rig,'PS5',0,2.4,d,1.28,.36,'#282147','#d9caff').rotation.y=Math.PI
 }
 obj(rig,pcInk,0,.578,0,ps?2.35:.76,.16,.714);
 obj(rig,pcPanel,0,1.01,-.33,ps?2.35:.76,ps?.92:1.29,.16).rotation.x=-.11;
 if(!ps){
  for(const j of [-1,1]){
   obj(rig,pcInk,j*.344,.766,0,.065,.296,.077);
   obj(rig,pcInk,j*.344,.92,0,.094,.069,.365);
   strip(rig,accent,j*.264,1.36,-.46,.027,.325,.025).rotation.z=j*.32
  }
  obj(rig,pcInk,0,1.57,-.36,.52,.256,.218);
  strip(rig,accent,0,1.044,-.452,.33,.026,.026)
 }
 for(const j of [-1,1])obj(rig,i<4?0x179498:0x815bda,j*(ps?1.09:.33),1,-.28,.09,.84,.12);
 mergeFixed(rig,[screen]);return {rig,screen}
});
for(const node of [clubHall,clubGate,clubShell,vending])mergeFixed(node);
const clubGlow=new T.PointLight(0xc5caff,39,12);
clubGlow.position.set(26,3.4,-2.62);scene.add(clubGlow);
function syncClub(){
 clubGate.visible=!club.open;clubHall.visible=clubGlow.visible=club.open;
 vending.visible=club.snacks;host.hero.visible=club.admin;
 rigs.forEach(({rig,screen},i)=>{
  rig.visible=hasSeat(i);
  screen.material=pcScreens[club.faults[i]?2:club.sessions[i]?.phase==='playing'?1:0]
 })
}
restoreClub();

// A small bus stop opposite the club and neighbours passing through the district.
const stop13=group(scene,24,0,14.58);
obj(stop13,0x264763,0,1.42,.43,5.63,2.84,.12);
obj(stop13,0xe4f6ff,0,2.93,0,6,.22,2.72);
strip(stop13,0xffcf85,0,2.77,-.94,5.75,.066,.094);
for(let j of [-1,1]){
 obj(stop13,metal,j*2.7,1.42,-.8,.12,2.84,.12);
 obj(stop13,metal,j*1.25,.25,-.17,.109,.5,.5)
}
for(let i=0;i<4;i++)obj(stop13,foamWood,0,.53,-.42+i*.151,3.32,.081,.132);
sign(stop13,'12    /    РЖАВЫЙ БОЛТ',0,2.21,.32,4.8,.56,'#12273e','#ffd589').rotation.y=Math.PI;
mergeFixed(stop13);
const neighbours=[0xbc4747,0x367aa0,0x2d7166,0xc3894c].map((c,i)=>{
 const g=person(0,c),z=[3.86,4.78,12.73,13.12][i];
 g.hero.position.set([-10,18,4,26][i],0,z);g.dir=i%2?-1:1;
 obj(g.hero,c,0,2.16,0,.824,.205,.74);
 obj(g.hero,white,0,2.37,0,.106,.106,.106,bauble);
 obj(g.hero,i%2?0xffbc47:0xe9eff5,0,1.431,0,.765,.15,.63);
 obj(g.hero,0x243450,0,1,-.324,.56,.61,.41);
 return g
});
function streetLife(dt,t){
 for(const [i,g] of neighbours.entries()){
  const h=g.hero;
  h.position.x+=g.dir*dt*(1.16+i*.121);
  if(h.position.x>31.37||h.position.x< -15.6)g.dir*=-1;
  h.rotation.y=g.dir*Math.PI/2;walkPose(g,t+i*630,true)
 }
 foamSeller.limbs[1].rotation.z=.15+.11*Math.cos(t*.003);
 foamSeller.hero.rotation.y=Math.PI+.28*Math.sin(t*.001);
 host.hero.rotation.y=-.43+.32*Math.sin(t*.0016);
 if(club.open&&s.x>15&&s.z<8){
  if(club.sessions.some(a=>a?.phase==='playing'))animateDisplay(t)
 }
}
