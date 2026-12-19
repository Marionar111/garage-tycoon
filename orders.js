'use strict';
s.shipments??=[];
s.styles??={};
s.extras??={};
s.baskets??=0;
s.shots??=0;
const products=[
 ['sofa',0,'Диван',4000,'Меньше жалоб'],
 ['neon',0,'Неон',6000,'+500 ₽ за авто'],
 ...furniture.map(([title,cost,room],i)=>['furn'+i,room,title,cost,['Мягкая обивка','Три полки','Дуб и сталь','Три секции'][i]]),
 ['tools',0,'Стойка инструментов',6800,'Мастер работает на 15% быстрее'],
 ['mirror',1,'Гримёрное зеркало',7500,'+400 ₽ за маникюр'],
 ['disco',2,'Диско-шар',9900,'+800 ₽ за занятие'],
 ...names.map((n,i)=>['style'+i,i,'Оба стиля',3200,decorNames[i].join(' / ')])
].map(([id,room,title,cost,desc])=>({id,room,title,cost,desc}));
const goods=id=>products.find(p=>p.id===id);
const installed=({id,room})=>id.startsWith('style')?s.styles[room]:id.startsWith('furn')?s.furn[id.slice(4)]:['sofa','neon'].includes(id)?s[id]:s.extras[id];
const orderFor=id=>s.shipments.find(item=>item.id===id);
const carrying=()=>s.shipments.find(item=>item.carried);
const atCounter=()=>s.shipments.find(item=>!item.courier&&item.due<=s.clock&&!item.carried);
const missingGoods=()=>products.filter(p=>!installed(p)).length;
const boxNum=r=>'0'+(r+1);
const deliveryFee=1500;
let courier=false;
function orderGoods(p,deliver=courier){
 if(s.failed||s.stage<[4,5,8][p.room]||installed(p)||orderFor(p.id))return;
 const total=p.cost+(deliver?deliveryFee:0);
 if(s.cash<total)return toast('Не хватает '+rub(total-s.cash));
 spend(p.title,total);
 s.shipments.push({id:p.id,courier:deliver,due:s.clock+100});
 note(deliver?'Курьер · установка через 25 с игры':'ЗОНЗОН · выдача через 25 с игры');sync();openPage('shop')
}
function orderButton(p){
 if(installed(p))return '<p>✓ Установлено</p>';
 const item=orderFor(p.id);
 if(!item)return btn('Заказать<small>'+rub(p.cost+(courier?deliveryFee:0))+'</small>',()=>orderGoods(p));
 if(item.courier)return '<p>'+courierLabel(item)+'</p>';
 return go(item.carried?'Нести в бокс '+boxNum(p.room):item.due>s.clock?'В пути · '+Math.ceil((item.due-s.clock)/4)+' с':'В ПВЗ →','maps')
}
function courierLabel(item){
 return 'Курьер · '+Math.max(0,Math.ceil((item.due-s.clock)/4))+' с'
}
function shippingGoal(){
 const item=carrying();
 if(s.parcel)return '';
 if(item)return 'ЗОНЗОН · установи у ворот '+boxNum(goods(item.id).room);
 if(atCounter())return 'ЗОНЗОН · ПВЗ во дворе 05 за переходом';
 if(s.stage===8&&!s.won)return 'Джампинг '+Math.min(3,s.stats.count[3])+'/3 · ЗОНЗОН '+(products.length-missingGoods())+'/'+products.length;
 return ''
}
function shippingAction(x,z){
 const held=carrying();
 if(held){
  const p=goods(held.id);
  if(z>1.92&&z<5.6&&Math.abs(x-p.room*8)<3)return [p.title+' · '+names[p.room],'Установить',()=>install(held)];
  if(z<5.65)return ['Нести в бокс '+boxNum(p.room),'МКарты',()=>openPage('maps')]
 }
 if(z>16.5&&Math.abs(x)<2.78){
  if(held||s.parcel)return ['Сначала отнеси коробку в гараж'];
  let next=atCounter();
  const pickup=s.shipments.find(i=>!i.courier);
  if(!next)return [pickup?'В пути · '+Math.ceil((pickup.due-s.clock)/4)+' с':'ПВЗ · пока нет заказов','ЗОНЗОН',()=>openPage('shop')];
  let p=goods(next.id);
  return [p.title+' · '+names[p.room],'Забрать заказ',()=>{
   next.carried=true;note('Нести в бокс '+boxNum(p.room));sync()
  }]
 }
 if(z>12&&Math.abs(x)<2.8)return ['ПВЗ 05 · пройди во двор'];
 if(z>12&&(atCounter()||held)&&!s.parcel)return [held?'К переходу 12':x>0?'ПВЗ 05 · за киоском пены →':'ПВЗ 05 →','МКарты',()=>openPage('maps')];
 return null
}
function install(item){
 if(!s.shipments.includes(item)||item.due>s.clock||(!item.carried&&!item.courier))return;
 const {id,room,title}=goods(item.id);
 if(id.startsWith('style')){s.styles[room]=true;s.decor[room]=1}
 else if(id.startsWith('furn'))s.furn[id.slice(4)]=true;
 else if(['neon','sofa'].includes(id))s[id]=true;
 else s.extras[id]=true;
 s.shipments.splice(s.shipments.indexOf(item),1);note('Установлено · '+title);sync();checkVictory()
}
function checkVictory(){
 if(s.failed||s.won||s.stage!==8||s.stats.count[3]<3||missingGoods())return;
 s.won=true;s.showWin=true;s.cash+=100000;record('Премия за прохождение',100000);save();sync()
}
function orderTick(){
 let notices=0;
 for(const item of [...s.shipments])if(!item.notified&&item.due<=s.clock){
  if(item.courier){install(item);continue}
  item.notified=true;if(!item.carried)notices++
 }
 if(notices){note('ЗОНЗОН · забери заказ в ПВЗ 05');sync()}
 if(s.showWin&&play())openPage('victory')
}
function winScreen(){
 return '<div class="won"><small>★　 ГСК «РЖАВЫЙ БОЛТ»　 ★</small><h2>Поздравляем, магнат!</h2><p>Все три бокса открыты, обстановка собрана, занятия проведены. Теперь можно играть в свободном режиме.</p><strong>+100 000 ₽</strong><dl>'+
 [['День',dayNumber()],['Выполнено заказов',s.jobs],['ВЫРУЧКА',rub(s.stats.sales.reduce((x,y)=>x+y,0))],['Джампинг',s.stats.count[3]],['ЗОНЗОН',products.length+'/'+products.length],['Баскетбол',s.baskets+'/'+s.shots]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>'+btn('Продолжить игру',closePage,'primary')+'</div>'
}
function consignmentList(){
 if(!s.shipments.length)return '';
 return '<h3>Мои заказы</h3>'+s.shipments.map(item=>{
  const p=goods(item.id);
  const label=item.courier?courierLabel(item):item.carried?'Нести в бокс '+boxNum(p.room):item.due<=s.clock?'В ПВЗ':'В пути · '+Math.ceil((item.due-s.clock)/4)+' с';
  return '<p class="shipment"><span>'+p.title+'</span><b>'+label+'</b></p>'
 }).join('')
}
function orderMap(){
 const held=carrying(),r=held?goods(held.id).room:0;
 const px=(s.x+17)*7.9,py=57+s.z*8,route=s.shipments.some(i=>!i.courier)&&!s.parcel;
 const tx=held?134+r*63:route?134:166,ty=held?84:route?211:171;
 const path=route?'M'+(134+r*63)+' 84H229 V162H134V211':'M134 84H229V162H166V171';
 const text=held?'Нести в бокс '+boxNum(r):route?'От перехода иди направо мимо киоска 04, затем во двор 05. Забери коробку и установи у ворот своего бокса.':s.parcel?'Отнеси 5 л пены к воротам 01 и нажми «Принять доставку».':s.deliveryDay===dayNumber()?'Пена из киоска получена · ещё завтра':'Раз в день в киоске 04 дают 5 л пены. Перейди по зебре, поверни направо и забери коробку. Вернись к воротам 01.';
 return '<div>'+mapBase()+
 '<path d="'+path+'" stroke="#b65527" stroke-width="3" stroke-dasharray="5 4" fill="none"/><circle cx="'+tx+'" cy="'+ty+'" r="6" fill="#ff9139" stroke="white" stroke-width="2"/><circle cx="'+px+'" cy="'+py+'" r="7" stroke="white" stroke-width="3" fill="#1559ef"/></svg><p>Синяя точка · ты здесь</p><p class="route">'+text+'</p><p>01 Детейлинг · 02 Пикми-зал · 03 Джампинг · 04 Пена · 05 ПВЗ</p>'+consignmentList()+'</div>'
}
function catalog(){
 if(s.stage<4)return '<p>Сначала открой детейлинг.</p>';
 const tabs='<div class="pills">'+names.map((n,i)=>btn(boxNum(i)+' '+n,()=>{shopRoom=i;openPage('shop')},shopRoom===i?'chosen':'')).join('')+'</div>';
 const ship=go(s.shipments.length?'Мои заказы · '+s.shipments.length+'　→':'МКарты · доставка за 25 с игры →','maps','pickup');
 if(s.stage<[4,5,8][shopRoom])return ship+tabs+'<p>Сначала арендуй этот бокс в «Объявах».</p>';
 const card=p=>'<article class="product">'+(p.id.startsWith('style')?'<img class="cardpic" src="box'+shopRoom+'.jpg" alt="">':p.id in extraArt?extraArt[p.id]:cardPic(p.id))+'<div><h3>'+p.title+'</h3><p>'+p.desc+'</p>'+orderButton(p)+'</div></article>';
 const methods='<div class="pills">'+[false,true].map(v=>btn(v?'Курьер +'+rub(deliveryFee):'ПВЗ · бесплатно',()=>{courier=v;openPage('shop')},courier===v?'chosen':'')).join('')+'</div>';
 return ship+tabs+methods+'<p>'+(courier?'Установка через 25 с игры. Доставка включена в цену.':'Забери в ПВЗ и установи у ворот.')+'</p><div class="duo-shop-grid">'+products.filter(p=>p.room===shopRoom).map(card).join('')+'</div>'+(s.styles[shopRoom]?decorShop(shopRoom):'')
}
function artwork(bg,body){
 return '<svg class="cardpic" viewBox="0 0 160 108"><path fill="'+bg+'" d="M0 0h160v108H0z"/>'+body+'</svg>'
}
const extraArt={
 tools:artwork('#d6ede7','<rect x="26" y="12" width="108" height="84" rx="6" fill="#26465d"/>'+[0,1,2,3].map(i=>'<path stroke="#bedbe5" stroke-width="5" d="M'+(48+21*i)+' 34v39"/><circle cx="'+(48+21*i)+'" cy="30" r="7" fill="none" stroke="#bedbe5" stroke-width="4"/><rect x="'+(44+21*i)+'" y="58" width="8" height="23" rx="3" fill="#f3a847"/>').join('')),
 mirror:artwork('#fae3e7','<rect x="37" y="8" width="86" height="90" rx="25" fill="#b5d7e7" stroke="#ca9773" stroke-width="7"/><path stroke="#fff9" stroke-width="7" d="M54 56l35-35M56 77l48-48"/>'+[0,1,2,3].map(i=>'<circle cx="37" cy="'+(24+i*19)+'" r="5" fill="#fffee6"/><circle cx="123" cy="'+(24+i*19)+'" r="5" fill="#fffee6"/>').join('')),
 disco:artwork('#452b6f','<path stroke="white" d="M80 0v19"/><circle cx="80" cy="55" r="37" fill="#8b94f9"/>'+[0,1,2,3].map(i=>'<ellipse cx="80" cy="55" rx="37" ry="'+i*9+'" fill="none" stroke="#fff9"/><ellipse cx="80" cy="55" ry="37" rx="'+i*9+'" fill="none" stroke="#fff9"/>').join('')+'<path fill="white" d="M59 19l4 14 14 4-14 3-4 14-4-14-14-3 14-4z"/>')
};

function mapBase(){
 return '<svg class="localMap" viewBox="0 0 390 244"><rect width="390" height="244" fill="#dfe8de"/><rect y="76" width="390" height="96" fill="#fff6e9"/><rect y="103" width="390" height="46" fill="#8597a6"/><path stroke="white" stroke-width="16" stroke-dasharray="4 4" d="M229 103v46"/>'+
 [[28,18,68,58,'🏀','#457480'],[105,18,58,58,'01','#057b7a'],[168,18,58,58,'02','#c64b74'],[231,18,58,58,'03','#b35419'],[152,177,38,27,'04','#d47929'],[107,213,54,30,'05','#6950cb']].map(([x,y,w,h,t,c])=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+c+'"/><text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle" fill="white">'+t+'</text>').join('')
}
$('miniMap').innerHTML=mapBase()+'<circle id="destination" r="13" fill="#ff852b" stroke="white" stroke-width="5"/><path id="heading" d="M0 -23L16 15L0 8L-16 15Z" stroke="white" stroke-width="5" stroke-linejoin="round" fill="#1452dc"/></svg>';
function updateMap(){
 const x=Math.max(15,Math.min(375,(s.x+17)*7.9)),y=Math.max(21,57+s.z*8);
 $('heading').setAttribute('transform','translate('+x+' '+y+') rotate('+(-s.yaw*180/Math.PI)+')');
 const held=carrying();
 $('destination').setAttribute('transform',held?'translate('+(134+63*goods(held.id).room)+' 85)':s.parcel?'translate(134 85)':atCounter()?'translate(134 207)':'translate(-40 0)')
}
