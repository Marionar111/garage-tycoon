'use strict';
s.shipments??=[];
s.styles??={};
s.extras??={};
s.baskets??=0;
s.shots??=0;
const tvBonus=650,padBonus=1200;
const products=[
 ['sofa',0,'Диван',4000,'Меньше жалоб'],
 ['neon',0,'Неон',6000,'+500 ₽ за авто'],
 ...furniture.map(([title,cost,room],i)=>['furn'+i,room,title,cost,['+800 ₽ за маникюр','Три полки','Дуб и сталь','Три секции'][i]]),
 ['tv',0,'Телевизор',11500,'+'+rub(tvBonus)+' за каждое авто'],
 ['loungePad',1,'Приставка с экраном',18900,'Кальянная · +'+rub(padBonus)+' за гостя'],
 ['tools',0,'Стойка инструментов',6800,'Мастер работает на 15% быстрее'],
 ['mirror',1,'Гримёрное зеркало',7500,'+400 ₽ за маникюр'],
 ['disco',2,'Диско-шар',9900,'+800 ₽ за занятие'],
 ...names.map((n,i)=>['style'+i,i,'Оба стиля',3200,decorNames[i].join(' / ')])
].map(([id,room,title,cost,desc])=>({id,room,title,cost,desc}));
const homeItems=[
 ['flatCouch','Диван-книжка','Sofa bed',5800,'Под ковром','Under the rug'],
 ['flatPC','Домашний ПК','Desktop PC',21500,'Стол, кресло и компьютер','Desk, chair and PC'],
 ['flatShelf','Книжный шкаф','Bookcase',3600,'Книги и винил','Books and records'],
 ['flatPlant','Фикус','Ficus',1250,'Керамическое кашпо','Ceramic pot'],
 ['flatBath','Тумба с раковиной','Bathroom vanity',4600,'Зеркало с подсветкой','Lighted mirror'],
 ['flatLight','Торшер','Floor lamp',2400,'Тёплый свет','Warm reading light']
].map(([id,ru,en,cost,desc,descEn])=>({id,cost,room:4,get title(){return words(ru,en)},get desc(){return words(desc,descEn)}}));
const goods=id=>products.find(p=>p.id===id)||homeItems.find(p=>p.id===id);
const homeBox=item=>goods(item.id).room===4;
const parcelTarget=p=>p.room===4?words('Домой · автобус №12','Home · Bus 12'):'Нести в бокс '+boxNum(p.room);
const installed=({id,room})=>id.startsWith('style')?s.styles[room]:id.startsWith('furn')?s.furn[id.slice(4)]:['sofa','neon'].includes(id)?s[id]:s.extras[id];
const orderFor=id=>s.shipments.find(item=>item.id===id);
const carrying=()=>s.shipments.find(item=>item.carried);
const readyForPickup=item=>!item.courier&&item.due<=s.clock&&!item.carried;
const atCounter=()=>s.shipments.find(readyForPickup);
const missingGoods=()=>products.filter(p=>!installed(p)).length;
const boxNum=r=>r===4?'⌂':'0'+(r+1);
const deliveryFee=1500;
// Previously purchased design packs no longer need physical pickup.
for(const parcel of [...s.shipments]){
 const p=goods(parcel.id);
 if(!p?.id.startsWith('style'))continue;
 s.styles[p.room]=true;s.decor[p.room] ||= 1;
 s.shipments.splice(s.shipments.indexOf(parcel),1)
}
function orderGoods(p){
 if(p.room===4)return // previously ordered home parcels remain deliverable
 if(s.sweep?.room===p.room||p.room===2&&s.emptyGym)return;
 if(p.id==='furn0'&&s.stage<6||p.id==='loungePad'&&s.stage<7)return;
 if(s.failed||s.stage<[4,5,8,0,4][p.room]||installed(p)||orderFor(p.id))return;
 if(s.cash<p.cost)return toast('Не хватает '+rub(p.cost-s.cash));
 spend(p.title,p.cost,p.id==='loungePad'?2:[0,1,3,4][p.room]);
 if(p.id.startsWith('style')){
  s.styles[p.room]=true;s.decor[p.room]=1;
  note('Оформление применено · '+names[p.room]);sync();checkVictory();openPage('store');return
 }
 s.shipments.push({id:p.id,due:s.clock+100});
 note('ЗОНЗОН · выдача через 25 с игры');sync();openPage('shop')
}
const readyOrders=()=>s.shipments.filter(readyForPickup);
function bookCourier(){
 const batch=readyOrders(),total=batch.length*deliveryFee;
 if(!batch.length||s.failed)return;
 if(s.cash<total)return toast('Не хватает '+rub(total-s.cash));
 spend('Курьер',total);
 for(const item of batch)Object.assign(item,{courier:true,notified:false,due:s.clock+40});
 note('Курьер · установка через 10 с игры');sync();openPage('shop')
}
function deliveryPanel(){
 const batch=readyOrders();
 if(!batch.length)return '';
 return '<section class="dispatch"><div><strong>ПВЗ 05 · '+batch.length+' × '+rub(deliveryFee)+'</strong><small>С установкой · 10 с</small></div>'+
 btn('Заказать доставку <b>'+rub(batch.length*deliveryFee)+'</b>',bookCourier,'dispatchBtn')+'</section>'
}
function orderButton(p){
 if(p.id==='furn0'&&s.stage<6)return go(words('Сначала открой маникюр','Open the nail salon first'),'store');
 if(p.id==='loungePad'&&s.stage<7)return go('Сначала открой кальянную','store');
 if(installed(p))return '<p>✓ Установлено</p>';
 const item=orderFor(p.id);
 if(!item)return btn('Заказать<small>'+rub(p.cost)+'</small>',()=>orderGoods(p));
 if(item.courier)return '<p>'+courierLabel(item)+'</p>';
 return go(item.carried?parcelTarget(p):item.due>s.clock?'В пути · '+Math.ceil((item.due-s.clock)/4)+' с':'В ПВЗ →','maps')
}
function courierLabel(item){
 return 'Курьер · '+Math.max(0,Math.ceil((item.due-s.clock)/4))+' с'
}
function shippingGoal(){
 const item=carrying();
 if(item&&homeBox(item))return words('Домой · остановка напротив ПК-клуба','Home · bus stop opposite the PC club');
 if(item)return 'ЗОНЗОН · установи у ворот '+boxNum(goods(item.id).room);
 if(atCounter())return 'ПВЗ 05 · самовывоз или доставка в ЗОНЗОН';
 if(club.open){
  if(!club.pcs)return 'ПК-клуб · купи первый компьютер';
  if(club.faults.some(Boolean))return 'ПК-клуб · нужна замена техники';
  if(waitingGuest())return 'ПК-клуб · гость ждёт запуска'
 }
 if(s.stage===8&&!club.open)return 'Объявы → бокс №4 · ПК-клуб';
 if(s.stage===8&&!s.won)return finishGoal34();
 return ''
}
function milestones34(){
 return [
  [words('Гаражи','Garages'),Number(s.stage>=4)+Number(s.stage>=7)+Number(s.stage===8)+Number(club.open),4],
  [words('Джампинг','Jumping'),Math.min(3,s.stats.count[3]),3],
  [words('Оснащение и декор','Equipment & decor'),products.length-missingGoods(),products.length],
  [words('ПК-клуб · 4 ПК, VIP, PS5, администратор и автомат','Club · 4 PCs, VIP, PS5, admin and vending'),club.pcs+[club.vip,club.console,club.admin,club.snacks].filter(Boolean).length,8]
 ]
}
function finishGoal34(){
 const row=milestones34().find(([,v,max])=>v<max);
 if(!row)return words('Готово!','Complete!');
 return (row[2]===8?words('ПК-клуб · оснащение','PC club · equipment'):row[0])+' '+row[1]+'/'+row[2]
}

function shippingAction(x,z){
 const held=carrying();
 const parcel=s.shipments.find(i=>i.carried&&!homeBox(i)&&Math.abs(x-goods(i.id).room*8)<3);
 if(parcel&&z>1.92&&z<5.6)return [goods(parcel.id).title,'Установить',()=>install(parcel)];
 if(z>16.5&&Math.abs(x)<2.78){
  const count=readyOrders().length,take=Math.min(freeSlots(),count);
  if(!count)return [held?'Посылки в инвентаре':'ПВЗ · пока нет готовых заказов','ЗОНЗОН',()=>openPage('shop')];
  if(!take)return ['Нет свободных мест','Инвентарь',()=>toggleBar()];
  return ['ПВЗ 05 · '+count,words('Забрать','Collect')+' × '+take,collectParcels]
 }
 if(z>12&&Math.abs(x)<2.8)return ['ПВЗ 05 · пройди во двор'];
 if(z>12&&(atCounter()||held))return [held?'К переходу 12':x>0?'ПВЗ 05 · во двор →':'ПВЗ 05 →','МКарты',()=>openPage('maps')];
 return null
}
function install(item){
 if(!s.shipments.includes(item)||item.due>s.clock||(!item.carried&&!item.courier))return;
 const {id,room,title}=goods(item.id);
 if(id.startsWith('furn'))s.furn[id.slice(4)]=true;
 else if(['neon','sofa'].includes(id))s[id]=true;
 else s.extras[id]=true;
 s.shipments.splice(s.shipments.indexOf(item),1)
 if(room===4&&id==='flatPlant'&&!placed(id)){
  const plan={...s.flat.plan,[id]:initialPlace(houseBy[id])}
  if(!layoutIssue(plan)){s.flat.plan=plan;solid30=houseBounds(plan)}
 }
 note((room===4&&id!=='flatBath'&&!placed(id)?words('В запасе HouseShop · ','In HouseShop storage · '):'Установлено · ')+title);sync();checkVictory()
}
function checkVictory(){
 if(s.failed||s.won||milestones34().some(([,v,max])=>v<max))return;
 s.won=true;s.showWin=true;s.cash+=100000;record('Премия за прохождение',100000);save();sync()
}
function orderTick(){
 let notices=0;
 for(const item of [...s.shipments])if(!item.notified&&item.due<=s.clock){
  if(item.courier){install(item);continue}
  item.notified=true;if(!item.carried)notices++
 }
 if(notices){note('ЗОНЗОН · ваши заказы прибыли в ПВЗ 05. Доставка доступна в приложении.');sync()}
 if(s.showWin&&play())openPage('victory')
}
function winScreen(){
 return '<div class="won"><small>★　 ГСК «РЖАВЫЙ БОЛТ»　 ★</small><h2>Поздравляем, магнат!</h2><p>Все четыре бокса открыты, клуб оснащён, занятия проведены. Теперь можно играть в свободном режиме.</p><strong>+100 000 ₽</strong><dl>'+
 [['День',dayNumber()],['Выполнено заказов',s.jobs],['ВЫРУЧКА',rub(s.stats.sales.reduce((x,y)=>x+y,0))],['Джампинг',s.stats.count[3]],['Улучшения',products.length+'/'+products.length],['Баскетбол',s.baskets+'/'+s.shots]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+btn('Продолжить игру',closePage,'primary')+'</div>'
}
function consignmentList(){
 if(!s.shipments.length)return '';
 return '<h3>Мои заказы</h3>'+s.shipments.map(item=>{
  const p=goods(item.id);
  const label=item.courier?courierLabel(item):item.carried?parcelTarget(p):item.due<=s.clock?'В ПВЗ':'В пути · '+Math.ceil((item.due-s.clock)/4)+' с';
  return '<p class="shipment"><span>'+p.title+'</span><b>'+label+'</b></p>'
 }).join('')
}
const places36=[
 [0,3.3,'Детейлинг','Detailing','#00877f','M-12 5V-1L-8-8H8L12-1V5H-12M-11-1H11M-8 3H-6M6 3H8M-9 6V9M9 6V9'],
 [8,3.3,'Маникюр и лаунж','Nails & lounge','#c63377','M-8 10V-2H5V10ZM-5-2V-11H2V-2M9-9V-3M6-6H12'],
 [16,3.3,'Джампинг','Jumping','#cd610c','M-11 6Q0 11 11 6M-8 8V11M8 8V11M0 2V-10M-5-5L0-10L5-5'],
 [26.25,3.3,'ПК-клуб','PC club','#5153c3','M-11-8H11V6H-11ZM0 6V10M-6 10H6'],
 [0,18,'ПВЗ ЗОНЗОН','ZonZon pickup','#853eb8','M0-12L10-6V6L0 12L-10 6V-6ZM-10-6L0 0L10-6M0 0V12'],
 [24,12.85,'Автобус домой','Bus home','#245cb5','M-9 8V-8Q0-12 9-8V8ZM-8 1H8M-6 4H-5M5 4H6M-7 9V11M7 9V11'],
 [-10,-2,'Баскетбол','Basketball','#ad4e27','M0-11A11 11 0 1 1-.1-11M0-11V11M-11 0H11M-7-8Q0 0-7 8M7-8Q0 0 7 8'],
 [-10,25.5,'Каток · Зимний парк','Rink · Winter park','#0676aa','M-9-10H0L2-3L10 0V4H-9ZM-6 4V9M6 4V9M-11 9H8L11 7']
]
const projected36=(x,z)=>[Math.round((x+17)*7.9),Math.round(57+z*8)]
let nav36=-1
function symbol36(i){
 const p=places36[i]
 return `<circle cy="2" r="20" fill="#26395433"/><circle r="18" stroke="white" stroke-width="2.5" fill="${p[4]}"/><path stroke="white" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round" d="${p[5]}"/>`
}
function mapped381(i){
 if(i>=4)return true
 if(i<0||s.sweep?.room===i||s.lockedUnit===i+1)return false
 return i===3?!!s.club?.open:i===2?s.stage>=8&&!s.emptyGym:s.stage>=(i===1?6:4)
}
function mapBase(full=false){
 const markers=[[134,35],[197,35],[261,35],[342,35],[134,210],[324,176],[55,38],[55,262]]
 const blocks=[[102,8,62,60],[167,8,60,60],[230,8,60,60],[293,8,91,60],[387,8,60,60],[-31,178,42,30],[14,178,46,30],[111,213,46,31],[161,183,43,38],[254,178,44,32],[305,190,43,34],[352,178,45,32],[164,263,112,37],[292,263,100,37]]
 const road=full?'#98aabb':'#c3d6e5',line=full?'#ffffff':'#eaf6ff'
 return `<svg class="localMap" viewBox="-32 0 486 ${full?330:244}" xmlns="http://www.w3.org/2000/svg">
 ${full?'<rect x="-32" width="486" height="330" fill="#dbe7db"/>':''}
 <path d="M-32 72H454V175H-32ZM117 171H151V227H117ZM68 171H104V229H68Z" fill="${full?'#fff9ec':'#97aebb'}" opacity="${full?1:.4}"/>
 <g fill="${full?'#c6ced5':'#82909f'}" stroke="${full?'#9caab5':'#d6e3f7'}" opacity="${full?1:.66}" stroke-width="1.7">
 ${blocks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`).join('')}</g>
 <path d="M-32 103H454V150H-32Z" fill="${road}" fill-opacity=".72"/>
 <path d="M-32 102H454M-32 151H454" stroke="${line}" opacity=".88" stroke-width="3"/>
 <path d="M-32 127H454" stroke="${line}" stroke-dasharray="14 12" stroke-width="2"/>
 <path d="M229 103V153" stroke="${line}" stroke-width="21" stroke-dasharray="4 4"/>
 <rect x="10" y="6" width="84" height="64" rx="4" fill="#559187" stroke="#fff9" stroke-width="2"/>
 <path d="M10 38H94M32 6V23H76V6" fill="none" stroke="#fff"/>
 <rect x="-26" y="216" width="141" height="97" rx="13" fill="#478675" opacity=".7"/>
 <path d="M87 173V222H-4V299H114V222H84M55 222V240" stroke="${line}" opacity=".79" stroke-width="5" fill="none" stroke-linejoin="round"/>
 <rect x="8" y="237" width="94" height="48" rx="7" fill="#69afd5" stroke="#fff" stroke-width="2"/>
 <path d="M55 237V285" stroke="#df8195" stroke-width="2"/>
 ${markers.map(([x,y],i)=>!mapped381(i)?'':`<g transform="translate(${x} ${y})">${symbol36(i)}</g>`).join('')}`
}
function parkPath37(pts,toRink){
 const inside=s.z>14.45&&(s.x< -3||s.z>19)
 if(inside){
  if(toRink&&ice36(s.x,s.z))return
  if(s.z>22){
   if(ice36(s.x,s.z)||Math.abs(s.x+10)<=1&&s.z<22.79)pts.push([-10,23.1],[-10,20.78])
   else{
    const west=s.x< -10,side=west?-17.35:-2.68
    if(s.z>28.5)pts.push([side,30.23])
    pts.push([side,west?20.78:23],...(west?[]:[[-3.55,22.84],[-3.51,22.04],[-3.91,20.78]]))
   }
  }
  if(s.z>19.5&&!toRink)pts.push([-6,20.78])
  if(!toRink)pts.push([-6,13])
 }else if(toRink)pts.push([-6,13])
 if(toRink){if(!inside||s.z<19.56)pts.push([-6,20.78]);pts.push([-10,20.78])}
}
function path36(i){
 const [x,z]=places36[i],pts=[[s.x,s.z]]
 if(i!==7)parkPath37(pts,false)
 if(i!==4&&Math.abs(s.x)<2.57&&s.z>14.45&&s.z<19)pts.push([0,13])
 if(s.z<2.5&&(i!==6||s.x> -4))pts.push([s.x< -4?-7:fronts.reduce((a,b)=>Math.abs(a-s.x)<Math.abs(b-s.x)?a:b),4])
 if(s.z>5.65&&s.z<12&&z<5.65)pts.push([12,4])
 if((z>=12)!==(s.z>=12)){
  if(s.z>=12)pts.push([12,13],[12,4])
  else {if(s.z<=5.65)pts.push([12,4]);pts.push([12,13])}
 }
 if(i===7)parkPath37(pts,true)
 if(i===4&&(s.z<15||s.x< -3||s.z>19))pts.push([0,13])
 if(i===6&&(s.z>2.5||s.x> -4))pts.push([-10,4])
 pts.push([x,z])
 return 'M'+pts.map(([a,b])=>projected36(a,b).join(' ')).join('L')
}
function orderMap(){
 if(!mapped381(nav36))nav36=-1
 const route=nav36>=0?nav36:carrying()?(homeBox(carrying())?5:goods(carrying().id).room):atCounter()?4:-1
 const player=s.atHome?[24,13]:[s.x,s.z]
 const [px,py]=projected36(...player)
 return '<div class="atlas36">'+mapBase(true)+pinDrawing(yardPin())+
 (mapped381(route)&&!s.atHome?`<path d="${path36(route)}" stroke="#126afb" fill="none" stroke-linejoin="round" stroke-width="5"/>`:'')+
 `<circle cx="${px}" cy="${py}" r="8" stroke="white" stroke-width="3" fill="#1559ef"/></svg>`+
 '<strong>'+words('Куда идём?','Where to?')+'</strong>'+
 places36.map(([x,z,ru,en],i)=>!mapped381(i)?'':btn('<svg viewBox="-21 -21 42 44">'+symbol36(i)+'</svg><span>'+words(i===1&&s.stage<7?'Маникюр':ru,i===1&&s.stage<7?'Nails':en)+'</span><small>'+(nav36===i?words('Отменить','Cancel'):Math.round(Math.hypot(player[0]-x,player[1]-z))+words(' м',' m'))+'</small>',()=>{nav36=nav36===i?-1:i;mapX=null;openPage('maps')},nav36===i?'place36 on36':'place36')).join('')+consignmentList()+'</div>'
}

function catalog(){
 if(s.stage<4)return '<p>Сначала открой детейлинг.</p>';
 const tabs='<div class="pills">'+names.map((n,i)=>btn(boxNum(i)+' '+n,()=>{shopRoom=i;openPage('shop')},shopRoom===i?'chosen':'')).join('')+'</div>';
 const ship='<div class="zz-banner"><b>ZonZon</b><span>ПВЗ 05 · 25 с</span></div>'+go(s.shipments.length?'Мои заказы · '+s.shipments.length+'　→':'Самовывоз · маршрут →','maps','pickup');
 if(s.sweep?.room===shopRoom||shopRoom===2&&s.emptyGym)return ship+tabs+'<p>'+cleanupText()+'</p>'+deliveryPanel();
 if(s.stage<[4,5,8][shopRoom])return ship+tabs+'<p>Сначала арендуй этот бокс в «Объявах».</p>'+deliveryPanel();
 const card=p=>'<article class="product">'+(p.id in extraArt?extraArt[p.id]:cardPic(p.id))+'<div><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+orderButton(p)+'</div></article>';
 return ship+tabs+(atCounter()?'':'<p>Доставка доступна после прибытия в ПВЗ.</p>')+'<div class="duo-shop-grid">'+products.filter(p=>p.room===shopRoom&&!p.id.startsWith('style')).map(card).join('')+'</div>'+deliveryPanel()
}
function artwork(bg,body){
 return '<svg class="cardpic" viewBox="0 0 160 108"><path fill="'+bg+'" d="M0 0h160v108H0z"/>'+body+'</svg>'
}
const extraArt={
 furn0:artwork('#f7d8df','<path fill="#71334e" d="M25 51h36v44H25zm73 0h36v44H98z"/><path stroke="#e9b1b8" stroke-width="8" stroke-dasharray="31 45" d="M27 60h107M27 71h107M27 82h107"/><path fill="#fffaf5" d="M12 41h136v11H12z"/><path stroke="#b87747" stroke-width="4" fill="none" d="M26 41V20L61 9h36"/><rect x="53" y="7" width="47" height="9" rx="4" fill="#61324c"/><path fill="#dd97a4" d="M36 41q0-30 30 0"/><path stroke="#a73b79" stroke-width="8" d="M100 40V29m12 11V26m12 14V30"/>'),

 tv:artwork('#bedfe2','<path stroke="#142537" stroke-width="5" d="m51 73-9 19m67-19 9 19"/><rect x="14" y="12" width="132" height="70" rx="4" fill="#141d31"/><path fill="#749de4" d="M19 17h122v60H19z"/><circle fill="#ffe998" cx="98" cy="39" r="15"/><path fill="#293d63" d="m19 66 40-28 25 19 31-10 26 15v15H19"/><path fill="#95debe" d="M19 61h122v16H19z"/><path fill="#34445a" d="M76 61h9l35 16H42"/><path stroke="#fff" stroke-dasharray="4" stroke-width="2" d="M80 61v16"/>'),
 loungePad:artwork('#bdb9ec','<rect x="12" y="13" width="108" height="65" rx="4" fill="#161c33"/><path fill="#3c2a85" d="M17 18h98v55H17z"/><path stroke="#e097ff" stroke-width="2" stroke-dasharray="4" d="M66 18v55"/><path stroke-width="5" stroke="#88fff0" d="M25 35v19m82-27v16"/><circle cx="52" cy="48" r="4" fill="#fff"/><path fill="#18203f" d="M124 17h22v72h-22z"/><path fill="white" d="m117 12 13 4-2 74h-7zm25 5 10-6-3 78h-8z"/><path fill="#fbf8ee" stroke="#38354b" d="M38 85q4-30 20-20h22q17-10 19 22c1 19-16-3-18-4H56c-10 11-22 20-18 2"/><path stroke="#172031" stroke-width="3" d="M45 75h11m-6-6v11"/><circle fill="#e24f91" cx="87" cy="75" r="3"/>'),
 tools:artwork('#d6ede7','<rect x="26" y="12" width="108" height="84" rx="6" fill="#26465d"/>'+[0,1,2,3].map(i=>'<path stroke="#bedbe5" stroke-width="5" d="M'+(48+21*i)+' 34v39"/><circle cx="'+(48+21*i)+'" cy="30" r="7" fill="none" stroke="#bedbe5" stroke-width="4"/><rect x="'+(44+21*i)+'" y="58" width="8" height="23" rx="3" fill="#f3a847"/>').join('')),
 mirror:artwork('#fae3e7','<rect x="37" y="8" width="86" height="90" rx="25" fill="#b5d7e7" stroke="#ca9773" stroke-width="7"/><path stroke="#fff9" stroke-width="7" d="M54 56l35-35M56 77l48-48"/>'+[0,1,2,3].map(i=>'<circle cx="37" cy="'+(24+i*19)+'" r="5" fill="#fffee6"/><circle cx="123" cy="'+(24+i*19)+'" r="5" fill="#fffee6"/>').join('')),
 disco:artwork('#452b6f','<path stroke="white" d="M80 0v19"/><circle cx="80" cy="55" r="37" fill="#8b94f9"/>'+[0,1,2,3].map(i=>'<ellipse cx="80" cy="55" rx="37" ry="'+i*9+'" fill="none" stroke="#fff9"/><ellipse cx="80" cy="55" ry="37" rx="'+i*9+'" fill="none" stroke="#fff9"/>').join('')+'<path fill="white" d="M59 19l4 14 14 4-14 3-4 14-4-14-14-3 14-4z"/>')
};

const pinShape='<path fill="#79ffdc" stroke="#092a39" stroke-width="4" d="M0-19 18 0 0 19-18 0Z"/><circle fill="#06253b" r="6"/>';
function pinDrawing(pin){return pin?'<g transform="'+pinTransform(pin)+'">'+pinShape+'</g>':''}
function pinTransform(pin){return pin?'translate('+((pin[0]+17)*7.9)+' '+Math.max(19,57+pin[1]*8)+')':'translate(-40 0)'}
let mapMask381=-1
function refreshMap381(){
 const mask=+mapped381(0)+2*mapped381(1)+4*mapped381(2)+8*mapped381(3)
 if(mask===mapMask381)return
 mapMask381=mask
 if(!mapped381(nav36))nav36=-1
 mapX=mapTarget=currentPin=fullMap36=undefined
 $('miniMap').innerHTML=mapBase()+'<g id="yardPin" transform="translate(-40 0)">'+pinShape+'</g>'+'<path id="route26" fill="none" stroke="#93ffdc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g id="destination"><circle r="19" fill="#ffb14355"/><circle r="10" fill="#ff9d32" stroke="white" stroke-width="4"/></g><g id="heading"><path d="M0 0L-32 -54Q0 -72 32 -54Z" fill="#b1fff56e"/><circle r="23" fill="#091a32c9"/><path d="M0 -20L15 14L0 8L-15 14Z" stroke="white" stroke-width="4" stroke-linejoin="round" fill="#09bfa8"/></g></svg>';
}
let mapX,mapZ,mapYaw,mapTarget,currentPin,fullMap36;
function updateMap(){
 refreshMap381()
 if(s.atHome)return;
 const pin=yardPin();
 if(currentPin!==pin){currentPin=pin;$('yardPin').setAttribute('transform',pinTransform(pin))}
 if(mapX!==s.x||mapZ!==s.z||mapYaw!==s.yaw){
  mapX=s.x;mapZ=s.z;mapYaw=s.yaw;
  const showAll=s.z>15
  if(fullMap36!==showAll){fullMap36=showAll;$('miniMap').firstElementChild?.setAttribute('viewBox',showAll?'-32 90 486 244':'-32 0 486 244')}
  const x=Math.max(-15,Math.min(375,(s.x+17)*7.9)),y=Math.max(21,57+s.z*8);
  $('heading').setAttribute('transform','translate('+x+' '+y+') rotate('+(-s.yaw*180/Math.PI)+')');
 }
 const held=carrying();
 let target=route26()
 if(!target){
  if(nav36>=0&&Math.hypot(s.x-places36[nav36][0],s.z-places36[nav36][1])<1.6)nav36=-1
  let i=nav36>=0?nav36:held?(homeBox(held)?5:goods(held.id).room):atCounter()?4:-1
  if(!mapped381(i))i=-1
  const line=$('route26'),d=i<0?'':path36(i)
  if(line.nav!==d){line.setAttribute('d',d);line.nav=d}
  target=i<0?'translate(-40 0)':'translate('+projected36(...places36[i]).join(' ')+')'
 }else $('route26').nav=null
 if(mapTarget!==target){mapTarget=target;$('destination').setAttribute('transform',target)}
}
