'use strict';
// All positions are in street coordinates. Fourth garage is independent of the old story stage.
const club=s.club??={open:false,pcs:0,vip:false,console:false,admin:false,snacks:false,
 faults:Array(7).fill(null),sessions:Array(7).fill(null),next:4};
s.stats.sales[4]??=0;s.stats.count[4]??=0;
club.gear??=Array.from({length:6},()=>[0,0]);
function rigRate34(i){
 const [gpu,kit]=club.gear[i]||[0,0];
 return seats[i].rate+(club.snacks?400:0)+gpu*550+kit*250
}
let rig383=-1,confirm383=-1
function openRig383(i){
 rig383=i;confirm383=-1;openPage('club')
 const view=sheet.querySelector('.duo-content')
 if(view)view.scrollTop=0
}
function seatPay383(rate){return club.admin?staffPay382('pc',rate):rate}
function gearPanel34(i){
 const g=club.gear[i],price=rigRate34(i),now=seatPay383(price)
 const title=seats[i].label
 const choice=seats.slice(0,6).map((p,n)=>!hasSeat(n)||club.faults[n]?'':btn(p.label,()=>openRig383(n),n===i?'current':'')).join('')
 const parts=g.map((level,k)=>{
  const cost=[[10500,17500],[6400,9600]][k][level],gain=k?250:550
  const label=k?words('Периферия','Peripherals'):words('Видеокарта','Graphics card')
  const icon=k?'<rect x="3" y="12" width="31" height="17" rx="3"/><path d="M7 17h23M7 21h23M12 25h13"/><rect x="37" y="11" width="10" height="17" rx="5"/><path d="M42 12v5"/>':'<rect x="4" y="8" width="40" height="22" rx="3"/><circle cx="15" cy="19" r="7"/><circle cx="33" cy="19" r="7"/><path d="M12 34h17M1 6v27"/>'
  const result=seatPay383(price+gain)
  const risk=level=>((3-level)*.4).toFixed(1)+'%'
  const extra=k?words('Риск поломки ','Breakdown chance ')+risk(level)+(level<2?' → '+risk(level+1):''):words('Мощность ПК','PC power')+' · '+['Core','Pro','Ultra'][level]
  const preview=level===2?'': '<div class="gain383">'+rub(now)+' → <b>'+rub(result)+'</b><span>+'+rub(result-now)+'</span></div>'
  const purchase=level===2?'<small>✓ MAX</small>':confirm383===k?
    clubBuy(words('Установить на ','Install on ')+title,cost,()=>hasSeat(i)&&!club.faults[i]&&club.gear[i][k]===level,()=>{
     club.gear[i][k]++;confirm383=-1;toast(title+' · '+label+' · +'+rub(result-now))
    })+btn(words('Отмена','Cancel'),()=>openRig383(i),'cancel383'):
    btn(words('Улучшить','Upgrade')+'<b>'+rub(cost)+'</b>',()=>{confirm383=k;openPage('club')},'clubBuy')
  return '<section><svg viewBox="0 0 50 40" fill="none" stroke="currentColor" stroke-width="2">'+icon+'</svg><h3>'+label+'</h3><small>'+words('Уровень ','Level ')+(level+1)+' / 3</small><p>'+extra+'</p>'+preview+purchase+'</section>'
 }).join('')
 return '<div class="clubDash">'+btn(words('‹  Все места','‹  All stations'),()=>openRig383(-1),'back383')+clubCover383(i<4?'rig':'vip',title,rub(now)+words(' за сеанс',' per session'))+
 '<nav>'+choice+'</nav><div class="rack383">'+parts+'</div><p>'+words('Цена сеанса учитывает автомат и навыки администратора. Бонус вывески начисляется отдельно.','The rate includes vending and staff skills. Sign bonus is paid separately.')+'</p></div>'
}
function clubCover383(photo,title,sub){
 return '<div class="cover383"><img src="previews/club-'+photo+'.jpg" alt=""><div><small>NIGHT SHIFT　/　04</small><strong>'+title+'</strong>'+sub+'</div></div>'
}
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
 g.hero.visible=false;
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
 a.quick383=!club.admin&&a.patience>=50;
 const g=clubGuests[a.index];a.phase='seating';g.walk=clubRoute(a.index);save()
}
function restoreClub(){
 club.sessions.forEach((a,i)=>{
  if(!a)return;
  if(i===6&&a.phase!=='leaving')gather(true,a.party??=[],a.phase);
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
 club.sessions[i]={game:i===6?(club.psGame=((club.psGame??1)+1)%2):Math.floor(Math.random()*3),phase:'arriving',index:i,left:35+Math.floor(Math.random()*51),patience:55};
 if(i===6)gather(true,club.sessions[i].party=friends(0));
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
 const rate=signBonus27(3)+seatPay383(rigRate34(i)),tip=gratuity383(rate,a.quick383);
 const sum=nightPay34(rate)+tip;
 leaveClub(i);
 s.cash+=sum;s.daily+=sum;s.jobs++;s.stats.sales[4]+=sum;s.stats.count[4]++;
 record('ПК-клуб · '+seats[i].label,sum);
 if(i!==6&&roll<.012-club.gear[i][1]*.004){
  club.faults[i]=clubParts[Math.floor(Math.random()*3)][0];
  note('ПК-клуб · '+seats[i].label+' · нужна замена · '+club.faults[i])
 }else if(!club.admin||tip)toast(seats[i].label+' · +'+rub(sum)+(tip?words(' · чаевые ',' · tip ')+rub(tip):''));
 sync()
}
function clubTick(dt,t){
 streetLife(dt,t);tickParty(true,club.sessions[6]?.phase,dt,t);
 if(!club.open||(!club.pcs&&!club.console))return;
 club.next-=dt*flow(3);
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
   clubChat(i,a);a.phase='waiting';g.hero.rotation.y=Math.PI/2;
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
 if(s.sweep?.room===3)return true;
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
 if(x>32&&z<5.65)return [words("Бокс №5 · СКОРО","Unit 5 · Coming soon")];
 if(x<20.25||z>5.6||s.stage<2)return null;
 if(!club.open)return ['Бокс №4 · ПК-клуб','Объявы',()=>openPage('ads')];
 const a=waitingGuest();
 if(a&&x>24&&x<28.4&&z>-.85&&z<2.8)return [seats[a.index].label+(a.index===6?partyLabel(a):'')+' · '+rub(rigRate34(a.index)),'Начать сеанс',()=>{startSession(a);sync()}];
 if(z< -5&&!club.vip)return ['VIP · пустой зал','ПК-клуб',()=>openPage('club')];
 return ['ПК-клуб · '+club.sessions.filter(a=>a?.phase==='playing').length+'/'+seats.filter((_,i)=>hasSeat(i)).length,'Управление клубом',()=>openPage('club')]
}
// Purchases validate the current state again before debiting, including stale phone actions.
function clubBuy(label,cost,allowed,apply,pageId='club'){
 return btn(label+'<b>'+rub(cost)+'</b>',()=>{
  if(s.failed||s.sweep?.room===3||!allowed())return;
  if(s.cash<cost)return toast('Не хватает '+rub(cost-s.cash));
  spend(label,cost,4);apply();sync();checkVictory();openPage(pageId)
 },'clubBuy')
}
function clubListing(){
 const available=s.stage>=8&&!s.emptyGym&&!club.open;
 return '<article><div><img src="closed3.jpg" alt="04"><small>'+(club.open?'Арендовано':available?'Свободно':'Позже')+'</small></div><section><strong>'+rub(clubRent)+'</strong><h3>Бокс №4 · ПК-клуб</h3><p>Два зала · 126 м²</p>'+
 (club.open?go('Управление клубом','club'):available?clubBuy('Снять бокс №4',clubRent,()=>s.stage>=8&&!s.emptyGym&&!club.open,()=>{
  club.open=true;beginCleanup(3)
 }):'<p>Сначала открой джампинг.</p>')+'</section></article>'
}
function adminButton(pageId='club'){
 return clubBuy('Нанять администратора',42000,()=>club.open&&!club.admin,()=>{club.admin=true;startSession(waitingGuest())},pageId)
}
function clubPanel(){
 if(!club.open)return '';
 if(s.sweep?.room===3&&painting33())return '<h3>'+cleanupText()+'</h3><p>'+words('Покрась стены перед покупкой компьютеров.','Paint the walls before buying PCs.')+'</p>';
 if(s.sweep?.room===3)return '<h3>'+cleanupText()+'</h3><p>Сначала убери весь хлам в гараже.</p>';
 if(rig383>=0&&hasSeat(rig383)&&!club.faults[rig383])return gearPanel34(rig383)
 const n=club.pcs,active=club.sessions.filter(a=>a?.phase==='playing').length
 const stations=seats.map((p,i)=>{
  if(!hasSeat(i))return ''
  const session=club.sessions[i],fault=club.faults[i],playing=session?.phase==='playing'
  const status=fault?'Нужна замена':!session?'Свободно':playing?Math.ceil(session.left)+' с':({arriving:'Идёт с улицы',waiting:'Ждёт запуска',seating:'Идёт к месту',leaving:'Уходит'})[session.phase]
  let action=''
  if(fault){
   const cost=clubParts.find(part=>part[0]===fault)[1]
   action=clubBuy('Заменить · '+fault,cost,()=>club.faults[i]===fault,()=>club.faults[i]=null)
  }else if(session?.phase==='waiting')action=btn('Начать сеанс',()=>{startSession(session);sync();openPage('club')},'clubStart')
  const gear=i===6||fault?'':btn(words('Настроить','Configure')+'　›',()=>openRig383(i),'edit383')
  return '<section class="'+(fault?'alarm383':playing?'live383':'')+'"><div class="seat383"><b>'+p.label+'</b><span>'+status+'</span></div><small>'+rub(seatPay383(rigRate34(i)))+' / '+words('сеанс','session')+'</small>'+action+gear+'</section>'
 }).join('')
 const store=(photo,detail,action)=>'<article><img src="previews/club-'+photo+'.jpg" alt=""><div>'+detail+action+'</div></article>'
 const items=(n<4?store('rig',words('Основной зал','Main hall')+' · '+n+'/4',clubBuy('Компьютер №'+(n+1),pcPrice,()=>club.open&&club.pcs===n,()=>club.pcs++)):'')+
 (club.vip?'':store('vip',words('VIP-зал','VIP room'),n<4?'<p>'+words('Сначала купи четыре ПК','Buy four PCs first')+'</p>':clubBuy('VIP · два компьютера',68000,()=>club.pcs===4&&!club.vip,()=>club.vip=true)))+
 (club.console?'':store('ps',words('Для компаний','Group play'),clubBuy('Зона PS5',39000,()=>club.open&&!club.console,()=>club.console=true)))+
 (club.snacks?'':store('snack',words('+400 ₽ за сеанс','+₽400 per session'),clubBuy('Автомат с едой',28500,()=>club.open&&!club.snacks,()=>club.snacks=true)))+
 (club.admin?'':store('room',words('Автозапуск сеансов','Automatic check-in'),adminButton()))
 return '<div class="clubDash">'+clubCover383('room',words('ПК-клуб','PC Club'),words('В игре ','Playing ')+active+' / '+seats.filter((_,i)=>hasSeat(i)).length+'　·　'+rub(s.stats.sales[4]))+
 (stations?'<h3>'+words('Игровые места','Stations')+'</h3><div class="rack383">'+stations+'</div>':'')+
 (items?'<h3>'+words('Развитие','Expansion')+'</h3>'+items:'')+
 '<p>'+words('В телефоне время на паузе. Закрой его, чтобы пришли гости.','Time pauses here. Close the phone for guests to arrive.')+'</p></div>'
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
// One animated texture for each genre, shared across occupied seats.
const channels=Array.from({length:5},()=>{
 const cv=document.createElement('canvas');cv.width=192;cv.height=108;
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 return {c:cv.getContext('2d'),mat:new T.MeshBasicMaterial({map}),map}
});
const pcScreens=[new T.MeshBasicMaterial({color:0x26374d}),null,new T.MeshBasicMaterial({color:0xe24761})];
function genre(i){
 const a=club.sessions[i];
 return i===6?3+(a?.game||0)%2:(i+(a?.game||0))%3
}
function drawChannel(index,t){
 const {c,map}=channels[index],sin=Math.sin,cos=Math.cos;
 const rect=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const dot=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const line=(color,x,y,X,Y,w=2)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
 const a='#50ecf8',b='#ff505a',w='#fff9db';
 if(index===0){
  rect('#fa7890',0,0,192,108);dot('#ffe7a7',132,27,19);
  for(let i=0;i<20;i++){
   let x=i*11-10,y=17+15*sin(i*7)+12;
   rect('#533366',x,y,12,52);rect('#ffbb7d',x+2,y+5,4,3)
  }
  rect('#272037',0,54,192,58);
  for(const d of [-1,1]){
   line('#fc69ff',96+d*16,54,96+d*94,108,4);
   for(let j=0;j<4;j++){let v=(t*28+j*14)%56;line(w,96+d*(7+v*.49),54+v,96+d*(10+v*.49),60+v)}
  }
  const x=96+sin(t)*25;
  rect(a,x-14,74,28,12);rect('#20749c',x-11,75,22,6);rect('#18c5cf',x-20,82,40,13);
  for(let i of [-16,8])rect(b,x+i,85,9,4);
  dot('#321b47',18,90,13);line(a,12,94,23,84)
 }else if(index===1){
  rect('#8bd6ff',0,0,192,108);rect(w,12+t*6%132,14,30,6);
  for(let j=0;j<14;j++){
   const x=j*16-t*9%16,y=53+Math.floor(sin(j*.7)*1.8)*7;
   rect('#895735',x,y,16,75);rect('#7cbe3f',x,y,16,7);
   for(let k=0;k<4;k++)rect('#a26b41',x+k*4,y+12+(j*k*7)%29,4,5);
   if(j===3||j===10){rect('#553923',x,y-26,9,26);rect('#347642',x-10,y-45,32,24)}
  }
  line(w,91,54,101,54);line(w,96,49,96,59);
  let y=55+14*sin(t*4);line('#523626',180,106,144,y,6);line(a,133,y+9,159,y-9,7);
  for(let j=0;j<9;j++){rect('#343944',43+j*12,93,11,12);rect(j%2?a:'#a0c358',45+j*12,95,7,8)}
 }else if(index===2){
  rect('#204536',0,0,192,108);line('#497ca7',55,0,127,108,20);line('#ad9964',15,90,177,12,15);
  for(let j=0;j<39;j++)dot('#387146',j*37%192,j*31%108,5);
  for(let side of [-1,1])for(let j=0;j<4;j++){
   let x=96+side*(21+j*13+sin(t+j)*8),y=54-side*(13+j*4)+sin(t+j)*9;
   dot(side<0?a:b,x,y,6);rect('#081a25',x-9,y-11,18,3);rect('#aff550',x-9,y-11,10+j,3)
  }
  dot('#ffe392',96+sin(t*5)*22,54,5);rect('#15172b',0,79,31,29);
  for(let i=0;i<6;i++)rect(i%2?a:'#aa73d6',62+i*13,94,11,11)
 }else if(index===3){
  rect('#361844',0,0,192,108);dot('#fc7c49',95,47,37);
  for(let i=0;i<14;i++)rect('#1b1933',i*16,59+12*sin(i),12,48);
  rect('#161323',0,87,192,21);
  for(const d of [-1,1]){
   let x=96+d*(26+8*sin(t*4)),y=58+4*cos(t*5),col=d>0?b:a;
   rect(col,d>0?112:7,9,72,6);dot('#242032',x,y-16,8);line(col,x,y-9,x,y+11,13);
   for(const k of [-1,1])line('#0f1422',x,y+9,x+k*13,88,7);
   line(col,x,y,x-d*(21+11*sin(t*6+d)),y-6,7)
  }
  if(sin(t*4)<-.64)dot(w,96,52,5)
 }else{
  for(let i=0;i<12;i++)rect(i%2?'#409950':'#358947',16*i,0,16,108);
  c.strokeStyle=w;c.lineWidth=1;c.strokeRect(4,5,184,98);line(w,96,5,96,103,1);c.beginPath();c.arc(96,54,17,0,Math.PI*2);c.stroke();
  for(let d of [-1,1]){
   c.strokeRect(d<0?4:163,31,25,46);
   for(let j=0;j<10;j++)dot(d<0?w:b,96+d*(j*17%83)+sin(t+j)*13,16+j*32%76+7*cos(t+j),3.7)
  }
  dot('#111',96+sin(t)*68,54+cos(t*3)*25,3);dot(w,96+sin(t)*68,53+cos(t*3)*25,2)
 }
 map.needsUpdate=true
}
let lastDisplay=-1;
function animateDisplay(t){
 if(t&&!fly24&&(s.atHome||s.x<14||s.z>10))return;
 if(t-lastDisplay<115&&lastDisplay>=0)return;
 lastDisplay=t;
 channels.forEach((_,n)=>{if(!t||club.sessions.some((a,i)=>a?.phase==='playing'&&genre(i)===n))drawChannel(n,t*.001)})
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
 // An illuminated GPU badge and larger mouse mat identify upgraded units in the room.
 const badges=[]
 if(!ps){
  for(const [color,x,y,z,w,h,d] of [
   [pcAqua,.453,.699,.557,.28,.022,.021],[pcLilac,.453,.226,.557,.28,.022,.021],
   [pcAqua,-.425,.908,.704,.21,.012,.16],[pcLilac,0,.916,.835,.558,.011,.014]
  ])badges.push(strip(rig,color,x,y,z,w,h,d))
 }
 mergeFixed(rig,[screen,...badges],true);return {rig,screen,badges}
});
for(const node of [clubHall,clubGate,clubShell,vending])mergeFixed(node,[],true);
const clubGlow=new T.PointLight(0xc5caff,39,12);
clubGlow.position.set(26,3.4,-2.62);scene.add(clubGlow);
function syncClub(){
 clubGate.visible=!club.open;clubHall.visible=club.open&&s.sweep?.room!==3;clubGlow.visible=club.open;
 vending.visible=club.snacks;host.hero.visible=club.admin;
 rigs.forEach(({rig,screen,badges},i)=>{
  badges.forEach((b,k)=>b.visible=club.gear[i][k>>1]>(k%2))
  rig.visible=hasSeat(i);
  screen.material=club.faults[i]?pcScreens[2]:club.sessions[i]?.phase==='playing'?channels[genre(i)].mat:pcScreens[0]
 })
}


// A small bus stop opposite the club and neighbours passing through the district.
const stop13=group(scene,24,0,14.58);
obj(stop13,0x264763,0,1.42,.43,5.63,2.84,.12);
obj(stop13,0xe4f6ff,0,2.93,0,6,.22,2.72);
strip(stop13,0xffcf85,0,2.77,-.94,5.75,.066,.094);
for(let j of [-1,1]){
 obj(stop13,metal,j*2.7,1.42,-.8,.12,2.84,.12);
 obj(stop13,metal,j*1.25,.25,-.17,.109,.5,.5)
}
for(let i=0;i<4;i++)obj(stop13,0xb06f45,0,.53,-.42+i*.151,3.32,.081,.132);
sign(stop13,'12    /    РЖАВЫЙ БОЛТ',0,2.21,.32,4.8,.56,'#12273e','#ffd589').rotation.y=Math.PI;
mergeFixed(stop13,[],true);
// Each slot travels one way. A different resident enters after a gap in the stream.
const neighbours=[[-10,1,3.86],[18,-1,4.81],[4,1,12.44]].map(([x,dir,lane],i)=>{
 const g=person(0,teal);
 g.hero.position.set(x,0,lane);g.dir=dir;g.lane=lane;g.slot=i;g.look=0;g.social=Math.random()<.3;
 return g
});
function pedestrianLane(g){
 const center=g.lane<6?4.8:12.7;
 const u=T.MathUtils.clamp((Math.abs(g.hero.position.x-8)-20)/4.7,0,1);
 return g.lane+(center-g.dir*.34-g.lane)*u*u*(3-2*u)
}
function streetLife(dt,t){
 rollWalks30()
 if(!admin24.hidePeople)for(const [i,g] of neighbours.entries()){
  const h=g.hero,p=h.position;
  if(!h.visible){
   g.wait-=dt;
   if(g.wait>0)continue;
   p.x=g.dir>0?-22.45:46.45;p.z=pedestrianLane(g);
   if(neighbours.some(a=>a!==g&&a.hero.visible&&a.lane===g.lane&&Math.abs(a.hero.position.x-p.x)<4))continue;
   if(!reserveNeighbour(g)){g.wait=6;continue}
   g.social=Math.random()<.3;h.visible=true
  }
  if(yieldToPlayer(g,g.dir,0,dt,t))continue;
  const lane=pedestrianLane(g),dx=g.dir*dt*g.pace;
  const delayed=neighbours.some(a=>a!==g&&a.hero.visible&&a.lane===g.lane&&(a.hero.position.x-p.x)*g.dir>0&&(a.hero.position.x-p.x)*g.dir<1.15);
  if(delayed||laneClosed27(p,p.x+dx,p.z)){walkPose(g,t,false);continue}
  const dz=Math.abs(p.x-s.x)>1.2?(lane-p.z)*Math.min(1,dt*4):0;
  p.x+=dx;p.z+=dz;
  const turn=Math.atan2(dx,dz)-h.rotation.y;
  h.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*9);
  walkPose(g,t+i*630,true,Math.hypot(dx,dz));
  if(g.dir>0?p.x>=46.45:p.x<=-22.45){
   h.visible=false;g.wait=1.5+Math.random()*6;
   g.helloCount=0;g.met=g.sixSeven=false;g.pauseFor=0
  }
 }
 host.hero.rotation.y=-.43+.32*Math.sin(t*.0016);
 if(club.open&&s.x>15&&s.z<8){
  if(club.sessions.some(a=>a?.phase==='playing'))animateDisplay(t)
 }
}
