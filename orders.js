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
function orderMap(){
 const held=carrying(),r=held?goods(held.id).room:0;
 const px=(s.x+17)*7.9,py=57+s.z*8,route=s.shipments.some(i=>!i.courier);
 const tx=r===4?324:held?134+r*63:134,ty=r===4?161:held?84:211;
 const path=r===4?'M134 211V161H324':'M'+(134+r*63)+' 84H229 V162H134V211';
 const text=held?parcelTarget(goods(held.id)):route?'От перехода иди направо во двор 05. Забери коробку и установи у ворот своего бокса.':'ПВЗ 05 · пункт выдачи ЗОНЗОН';
 return '<div>'+mapBase()+pinDrawing(yardPin())+
 (route?'<path d="'+path+'" stroke="#ffd690" stroke-width="3" stroke-dasharray="5 4" fill="none"/><circle cx="'+tx+'" cy="'+ty+'" r="6" fill="#ff9139" stroke="white" stroke-width="2"/>':'')+'<circle cx="'+px+'" cy="'+py+'" r="7" stroke="white" stroke-width="3" fill="#1559ef"/></svg><p>Синяя точка · ты здесь</p><p class="route">'+text+'</p><p>01 Детейлинг · 02 Пикми-зал · 03 Джампинг · 04 ПК-клуб · 05 ПВЗ</p>'+consignmentList()+'</div>'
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

function mapBase(){
 const tiles=[[134,47,'01','#5ee6cf'],[197,47,'02','#ff91bb'],[260,47,'03','#ffc364'],[335,47,'04','#99a6ff'],[134,221,'05','#bbabff']];
 const path='<path fill="none" stroke="#293e54" stroke-width="9" d="M0 68H380M0 170H390M17 0V250M320 0V250M134 165V222"/>';
 return '<svg class="localMap" viewBox="0 0 390 244"><rect width="390" height="244" fill="#101e30"/>'+path+
 '<path fill="#21374b" d="M0 78h390v84H0zM292 12h80v45h-80zM207 182h101v50H207zM27 180h62v50H27z"/>'+
 '<path fill="#435773" d="M0 100h390v50H0z"/><path d="M0 125h390" stroke="#b3c5db" stroke-dasharray="14 12" stroke-width="3"/><path stroke="#e4edff" stroke-width="21" stroke-dasharray="4 5" d="M229 101v48"/>'+
 '<g stroke="#ffac6d" stroke-width="3" fill="none"><rect x="30" y="12" width="62" height="59" rx="8"/><circle cx="61" cy="41" r="20" fill="#fb9951" stroke="none"/><path stroke="#482923" d="M42 41h38M61 21v40M47 27q15 14 0 28M75 27q-15 14 0 28"/></g>'+
 '<path d="M339 220l10-25 10 25-10-6z" fill="#d0dfef"/>'+
 tiles.map(([x,y,t,c])=>'<g transform="translate('+x+' '+y+')"><rect x="-27" y="-22" width="54" height="44" rx="10" fill="'+c+'"/><text text-anchor="middle" y="9" font-family="system-ui" font-size="27" font-weight="850" fill="#101d2e">'+t+'</text></g>').join('')
}
const pinShape='<path fill="#79ffdc" stroke="#092a39" stroke-width="4" d="M0-19 18 0 0 19-18 0Z"/><circle fill="#06253b" r="6"/>';
function pinDrawing(pin){return pin?'<g transform="'+pinTransform(pin)+'">'+pinShape+'</g>':''}
function pinTransform(pin){return pin?'translate('+((pin[0]+17)*7.9)+' '+Math.max(19,57+pin[1]*8)+')':'translate(-40 0)'}
$('miniMap').innerHTML=mapBase()+'<g id="yardPin" transform="translate(-40 0)">'+pinShape+'</g>'+'<path id="route26" fill="none" stroke="#ffd277" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 10"/><g id="destination"><circle r="19" fill="#ffb14355"/><circle r="10" fill="#ff9d32" stroke="white" stroke-width="4"/></g><g id="heading"><path d="M0 0L-32 -54Q0 -72 32 -54Z" fill="#95eeff44"/><circle r="23" fill="#091a32c9"/><path d="M0 -20L15 14L0 8L-15 14Z" stroke="white" stroke-width="4" stroke-linejoin="round" fill="#1e9eff"/></g></svg>';
let mapX,mapZ,mapYaw,mapTarget,currentPin;
function updateMap(){
 if(s.atHome)return;
 const pin=yardPin();
 if(currentPin!==pin){currentPin=pin;$('yardPin').setAttribute('transform',pinTransform(pin))}
 if(mapX!==s.x||mapZ!==s.z||mapYaw!==s.yaw){
  mapX=s.x;mapZ=s.z;mapYaw=s.yaw;
  const x=Math.max(15,Math.min(375,(s.x+17)*7.9)),y=Math.max(21,57+s.z*8);
  $('heading').setAttribute('transform','translate('+x+' '+y+') rotate('+(-s.yaw*180/Math.PI)+')');
 }
 const held=carrying();
 const target=route26()||(held&&homeBox(held)?'translate(324 161)':held?'translate('+(134+63*goods(held.id).room)+' 85)':atCounter()?'translate(104 203)':'translate(-40 0)');
 if(mapTarget!==target){mapTarget=target;$('destination').setAttribute('transform',target)}
}
