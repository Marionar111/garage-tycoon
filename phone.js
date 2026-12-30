function getListingsData() {
            const pName = '<span data-player>'+escapeHTML(s.name)+'</span>';
            return [
                {
                    id: 1,
                    title: 'Евро-бокс с подъёмником, 60 м²',
                    price: '45 000 ₽/мес',
                    desc: 'Свежий ремонт, отопление, охрана.',
                    owner: 'Артур Геннадьевич',
                    avatar: 'АГ',
                    accepted: false,
                    playerMsg: `Здравствуйте! Меня зовут ${pName}, готов снять ваш бокс 60 м², деньги на руках, хочу открыть детейлинг.`,
                    ownerReply: 'Добрый день. Пацанам без опыта и ИП не сдаю — ушатаете новый ремонт за неделю.'
                },
                {
                    id: 2,
                    title: 'Тёплый гараж на 2 машины, 80 м²',
                    price: '50 000 ₽/мес',
                    desc: 'Вода, 380В, высокие ворота.',
                    owner: 'Виктор',
                    avatar: 'ВС',
                    accepted: false,
                    playerMsg: `Приветствую! Это ${pName}. Гараж ещё свободен? Заеду сегодня, оплачу сразу!`,
                    ownerReply: 'Уже задаток внесли под кузовной сервис. Неактуально.'
                },
                {
                    id: 3,
                    title: 'Капитальный бокс у ТЦ, 70 м²',
                    price: '55 000 ₽/мес',
                    desc: 'Первая линия, высокий трафик.',
                    owner: 'Олег Борисыч',
                    avatar: 'ОБ',
                    accepted: false,
                    playerMsg: `Добрый день! ${pName} беспокоит. Интересует аренда вашего бокса 70 м² под автоуслуги.`,
                    ownerReply: 'Сдаю строго под чистый склад по безналу. Автомойки не интересуют.'
                },
                {
                    id: 4,
                    title: 'Гараж в ГСК «Ржавый Болт», 35 м²',
                    price: '15 000 ₽',
                    desc: 'Разовый платёж. Требует уборки.',
                    owner: 'Дядя Миша',
                    avatar: 'ДМ',
                    accepted: true,
                    rentCost: 15000,
                    playerMsg: `Дядь Миш, привет! Я ${pName}, готов снять ваш гараж за 15 000 ₽. Сам всё отмою и приберу!`,
                    ownerReply: `О, деловой подход, ${pName}! Забирай, если паутины не боишься. Ключи у сторожа!`
                }
            ];
        }

        const sheet=$('sheet'),escapeHTML=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let handlers=[],service={},page;
function btn(text,fn,cls='row'){
 let id=handlers.push(fn)-1;
 return '<button class="'+cls+'" data-n="'+id+'">'+text+'</button>'
}
sheet.onclick=e=>{let b=e.target.closest('button[data-n]');if(b)handlers[b.dataset.n]?.()};
const go=(title,id,cls)=>btn(title,()=>openPage(id),cls);
let pocketMotion=null;
function phoneAnchor(){
 return $(touchInput.active?'touchPhone':'phoneBtn')?.getBoundingClientRect?.()
}
function cancelPocket(){
 pocketMotion?.cancel();pocketMotion=null;
 const veil=$('veil');
 veil.classList.remove('stowing');veil.inert=false
}
function movePhone(anchor,opening){
 const r=sheet.getBoundingClientRect();
 const x=anchor.left+anchor.width*.5-r.left-r.width*.5,y=anchor.top+anchor.height*.5-r.top-r.height*.5;
 const pocket={transform:'translate('+x+'px,'+y+'px) rotate(-10deg) scale(.16)',opacity:0};
 const held={transform:'translate(0,0) rotate(0) scale(1)',opacity:1};
 const lift={transform:'translate('+x*.32+'px,'+y*.34+'px) rotate(-5deg) scale(.72)',opacity:1};
 const frames=opening?[pocket,lift,held]:[held,lift,pocket];
 pocketMotion=sheet.animate(frames,{duration:opening?470:350,easing:opening?'cubic-bezier(.15,.65,.16,1)':'cubic-bezier(.42,0,.7,.5)',fill:'forwards'});
 const motion=pocketMotion;
 motion.onfinish=()=>{
  if(pocketMotion!==motion)return;
  cancelPocket();if(!opening)sheet.innerHTML=''
 }
}
function closePage(){
 if(!play()&&service.open383&&['mix','nail'].includes(page)){
  const g=guests[page==='mix'?2:1]
  g.tipAge=(g.tipAge||0)+(performance.now()-service.open383)/1000
  service.open383=null
 }
 restVote34=false;
 if(page==='release'&&!play())return dismissUpdate();
 if(s.stage<2||s.failed)return;if(manicure.active)leaveDesk();if(page==="victory")s.showWin=false;lastHint="";
 const stow=!s.lightPhone&&focusDuo.active&&!play();
 focusDuo.active=false;canvas.classList.remove('phoneFocus');
 cancelPocket();
 $('veil').hidden=true;$('hud').hidden=false;
 const anchor=stow&&phoneAnchor();
 if(anchor){
  $('veil').classList.add('stowing');$('veil').inert=true;movePhone(anchor,false)
 }else sheet.innerHTML='';
 sheet.removeAttribute('role');sheet.removeAttribute('aria-modal');sheet.removeAttribute('aria-label');keys.clear();syncDanceAudio();sync()
}
function buy(label,cost,apply,app='store'){
 return btn(label+'<small><b>'+rub(cost)+'</b></small>',()=>{
 if(s.failed)return;if(s.cash<cost)return toast('Не хватает '+rub(cost-s.cash));
 spend(label,cost,/№3/.test(label)?3:/маникюр|Лаки|№2/i.test(label)?1:/кальян|угли/i.test(label)?2:0);apply();sync();openPage(app)
 })
}
function rent(){
 if(s.stage!==1||!s.chats.includes(3))return;
 spend('Аренда · Ржавый Болт',15000,0);s.stage=2;startRide()
}
function chooseFirstJob(quick){
 if(s.failed||s.stage!==4||s.orders||ticket||!s.firstOffer)return;
 s.firstQuote=introPrice(quick);s.firstLamps=quick;s.firstOffer=false;
 if(!s.atHome)Object.assign(s,{x:2,z:4.7,yaw:.35,pitch:quick?-.26:-.12});
 closePage();arrive(0)
}
let sortMode=0,shopRoom=0;
let apartmentAds381=false
function propertyTabs381(){
 return '<div class="pills property381">'+[words('Гаражи','Garages'),words('Квартиры','Apartments')].map((label,i)=>btn(label,()=>{apartmentAds381=!!i;openPage('ads')},apartmentAds381===!!i?'chosen':'')).join('')+'</div>'
}
function garagePic(i){
 return '<img src="closed'+[3,1,2,0][i]+'.jpg" alt="'+words('Закрытый гараж','Closed garage')+'">'
}
function listings(active=null){
 const ads=getListingsData();
 const filters=['Все','По цене','До 20 тыс.'].map((t,i)=>btn(t,()=>{sortMode=i;openPage('ads')},i===sortMode?'chosen':'')).join('');
 return propertyTabs381()+'<div class="pills">'+filters+'</div>'+([ [0,1,2,3],[3,0,1,2],[3] ][sortMode]).map(i=>{
 const v=ads[i],done=s.chats.includes(i);
 return btn(garagePic(i)+'<span>'+v.title+'<b>'+v.price+'</b><small>'+v.owner+' · '+(done?i===3?'Свободен':'Отказ':'Написать')+'</small></span>',()=>openPage(i),'row duo-listing'+(active===i?' active':''))
 }).join('')
}
function chat(i){
 let v=getListingsData()[i],done=s.chats.includes(i);
 return '<div class="listing-cover">'+garagePic(i)+'</div><b>'+v.title+'</b><p>'+v.desc+' '+v.price+'</p><div class="bubble mine">'+v.playerMsg+'</div>'+
 (done?'<div class="bubble">'+v.ownerReply+'</div>'+(i===3?btn('Снять за 15 000 ₽',rent,'primary'):go('Отказ · к объявлениям','ads','primary')):
 btn('Отправить сообщение',()=>{s.chats.push(i);save();openPage(i)},'primary'))
}
const apps=[['camera','Камера'],['chat','Чаты'],
 ['awards','Достижения'],['stats','Статистика'],['bank','Банк'],['store','Склад'],['hh','Найм'],['house','HouseShop'],['maps','МКарты'],['shop','ЗОНЗОН'],
 ['club','ПК-клуб'],['music','Музыка'],['tax','Налог'],['guide','Помощь'],['settings','Настройки'],['ads','Объявы']
];
if(testBank)apps.splice(1,0,['admin','Админ']);
const duoIcon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
let showAllNotes=false,homeScreen=0
function turnHome(n){
 homeScreen=Math.max(0,Math.min(1,n));showAllNotes=false;openPage('home')
}
function home(){
 const appTile=a=>a[0]==='club'&&!club.open?btn(appIcon(a),()=>toast('Сначала арендуй бокс №4 в Объявах'),'duo-app clubLocked'):go(appIcon(a),a[0],((a[0]==='chat'&&(unreadFoam()||s.taxUnread||s.misha&&!s.misha.read))||(a[0]==='awards'&&unclaimedAwards())||(a[0]==='shop'&&atCounter())||(a[0]==='club'&&(waitingGuest()||club.faults.some(Boolean))))?'duo-app parcelReady':'duo-app');
 const dock=['chat','camera','settings','music'],favorites=['ads','store','shop','bank','house','tax','hh',testBank?'admin':'maps']
 const more=apps.filter(([k])=>!dock.includes(k)&&!favorites.includes(k))
 const front=favorites.map(k=>apps.find(a=>a[0]===k))
 // Admin replaces Maps on the first compact page. On the unfolded screen it lives beside the clock.
 const grid=wide?[...front,...more].filter(([k])=>k!=='admin'):homeScreen?more:front
 const pages=wide?'':btn('<i></i><i></i><span class="duo-sr">'+words('Другая страница','Other page')+'</span>',()=>turnHome(1-homeScreen),'dots32 p'+homeScreen)
 const t=Math.floor(s.clock)%1440,clock=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
 return '<div class="homescreen home32">'+
 '<div class="top32">'+(wide&&testBank?go(words('Админ','Admin'),'admin','topAdmin'):'')+
 btn(duoIcon('M6 9a6 6 0 0 1 12 0v5l2 3H4l2-3zM10 20q2 2 4 0')+'<span>'+words('Уведомления','Notifications')+'</span>'+(s.notes.length?'<b>'+Math.min(12,s.notes.length)+'</b>':'')+duoIcon('M7 10l5 5 5-5'),openAlerts32,'pull32')+'</div>'+
 '<section class="cards32">'+
 btn('<small>BOLT BANK</small><strong>'+rub(s.cash)+'</strong><span>★ '+s.rating.toFixed(1)+'　·　'+s.jobs+' '+words('заказов','jobs')+'</span>',()=>openPage('bank'),'cash32')+
 btn('<small>'+words('День ','Day ')+dayNumber()+'　·　'+clock+'</small><strong>'+words(s.blizzard?'Буран':s.raining?'Снегопад':'Лёгкий снег',s.blizzard?'Blizzard':s.raining?'Snowfall':'Light snow')+'</strong><span>'+escapeHTML(tr(goalText()))+'</span>',()=>openPage('guide'),'sky32')+'</section>'+
 '<div class="grid32">'+grid.map(appTile).join('')+'</div>'+pages+
 '<div class="bar32">'+dock.map(k=>appTile(apps.find(a=>a[0]===k))).join('')+'</div></div>'
}
function closeAlerts32(){
 const panel=$('alerts32')
 if(!panel||panel.hidden)return false
 if(panel.closing)return true
 showAllNotes=false
 const finish=()=>{
  panel.closing=null;panel.hidden=true
  if(panel===$('alerts32'))sheet.querySelector('.duo-content').inert=false
 }
 if(!panel.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)finish()
 else{
  const start=getComputedStyle(panel).transform
  const exit=panel.animate([{transform:start},{transform:'translateY(-105%)'}],{duration:245,easing:'cubic-bezier(.44,0,.7,.54)'})
  panel.closing=exit
  exit.onfinish=()=>{if(panel.closing===exit)finish()}
 }
 return true
}
function openAlerts32(){
 const panel=$('alerts32')
 if(!panel)return
 if(panel.closing){panel.closing.cancel();panel.closing=null}
 showAllNotes=true;panel.hidden=false;sheet.querySelector('.duo-content').inert=true
 panel.innerHTML='<header><strong>'+words('Уведомления','Notifications')+'</strong><button type="button" aria-label="'+words('Закрыть','Close')+'">×</button></header>'+
 '<button class="mute32">☾　'+words('Не беспокоить','Do Not Disturb')+'<b>'+(s.quiet?words('Вкл','On'):words('Выкл','Off'))+'</b></button><section>'+
 (s.notes.slice(0,12).map(m=>{
  const [id,title]=noticeSource34(m),[bg,svg]=icons9[id]
  const message=tr(m),label=tr(title)
  return '<article><small><svg style="background:'+bg+'" viewBox="0 0 56 56">'+svg+'</svg>'+escapeHTML(label)+'</small>'+escapeHTML(message.startsWith(label+' · ')?message.slice(label.length+3):message)+'</article>'
 }).join('')||'<p>'+words('Нет новых уведомлений','No new notifications')+'</p>')+'</section><button class="up32" aria-label="'+words('Свернуть','Dismiss')+'">⌃</button>'
 panel.querySelector('header button').onclick=panel.querySelector('.up32').onclick=closeAlerts32
 panel.querySelector('.mute32').onclick=()=>{s.quiet=!s.quiet;$('notice').hidden=true;save();openAlerts32()}
}
let swipe30=null,skipTap30=0
sheet.addEventListener('pointerdown',e=>{
 if(play()||!sheet.classList.contains('duo'))return
 const alerts=e.target.closest('#alerts32'),top=e.clientY-sheet.getBoundingClientRect().top<65
 if(alerts&&e.target.closest('section'))return
 swipe30=[e.clientX,e.clientY,alerts?'up':top?'down':page==='home'?'pages':'']
})
sheet.addEventListener('pointerup',e=>{
 if(!swipe30)return
 const dx=e.clientX-swipe30[0],dy=e.clientY-swipe30[1],mode=swipe30[2];swipe30=null
 if(mode==='pages'&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.6&&!wide){
  skipTap30=performance.now()+240;turnHome(homeScreen+(dx<0?1:-1))
 }else if(mode==='down'&&dy>30||mode==='up'&&dy< -24){
  skipTap30=performance.now()+240
  if(mode==='down')openAlerts32();else closeAlerts32()
 }
})
sheet.addEventListener('pointercancel',()=>swipe30=null)
sheet.addEventListener('click',e=>{if(sheet.classList.contains('duo')&&performance.now()<skipTap30)e.stopImmediatePropagation()},true)


function reset(){
 if(confirm(tr('Удалить прогресс и начать заново?'))){
  onpagehide=null;onblur=null;resetting=true;clearYardPhotos();localStorage.removeItem(key);location.reload()
 }
}
function language(next){
 s.lang=next;translateControls();document.documentElement.lang=next;document.title=testBank?'Гаражи и бабки · Тест':'Гаражи и бабки';
 minute=-1;lastHint='';signs.forEach(draw=>draw());sync();
 const typed=$('name')?.value;
 openPage(page);if(typed&&$('name'))$('name').value=typed
}
function langPills(){
 return '<div class="pills">'+['ru','en'].map((l,i)=>btn(i?'English':'Русский',()=>language(l),s.lang===l?'chosen':'')).join('')+'</div>'
}
function toggleQuiet(){s.quiet=!s.quiet;$('notice').hidden=true;save();openPage(page)}
function chooseGraphics(value){
 if(value===s.quality)return;
 if(value==='ultra'){
  const warning=words(
   'Включить «Ультра»? Более чёткие тени, мягкое свечение и объёмное затенение требуют мощной видеокарты. На слабых устройствах игра может тормозить, а телефон — нагреваться и быстрее разряжаться.',
   'Enable Ultra? Sharper shadows, bloom and ambient occlusion need a powerful GPU. Slower devices may struggle, and phones may heat up and drain faster.'
  );
  if(!confirm(warning))return;
  if(!renderer.capabilities.isWebGL2){
   toast(words('Для «Ультра» нужен WebGL 2','Ultra requires WebGL 2'));
   return;
  }
 }
 s.quality=value;
 applyQuality()
}
function settings(){
 const options=(labels,values,value,apply)=>'<div class="pills">'+labels.map((n,i)=>btn(n,()=>{apply(values[i]);save();openPage('settings')},value===values[i]?'chosen':'')).join('')+'</div>';
 return '<article class="duo-person">'+btn((s.quiet?'☾ ✓ ':'☾ ')+words('Не беспокоить','Do Not Disturb'),toggleQuiet)+'<h3>Язык / Language</h3>'+langPills()+
 '<h3>Графика</h3>'+options(['Низкая','Средняя','Высокая',words('Ультра','Ultra')],['low','medium','high','ultra'],s.quality,chooseGraphics)+
 '<h3>'+words('Частота кадров','Frame rate')+'</h3>'+options(['60 FPS','120 FPS'],[60,120],s.fpsCap===120?120:60,v=>{s.fpsCap=v;nextDraw36=0})+
 '<p>'+words('До 120 кадров/с на совместимых экранах. Расход батареи увеличится.','Up to 120 fps on compatible displays. Uses more battery.')+'</p>'+
 (testBank?'<h3>'+words('Счётчик FPS','FPS counter')+'</h3>'+options(['Выкл.','Вкл.'],[false,true],s.showFPS!==false,value=>{
  s.showFPS=value;
  fpsMeter.hide()
 }):'')+
 '<h3>'+words('Тени автомобилей','Vehicle shadows')+'</h3>'+options(['Выкл.','Вкл.'],[true,false],!!s.noCarShadow,v=>{s.noCarShadow=v;carShades.forEach(m=>m.visible=!v)})+
 '<h3>'+words('Открытие телефона','Phone animation')+'</h3>'+options([words('Плавное','Smooth'),words('Без анимации','Instant')],[false,true],!!s.lightPhone,v=>s.lightPhone=v)+
 '<h3>Музыка</h3>'+options(['Выкл.','15%','35%','65%'],[0,15,35,65],s.music,setVolume)+
 '<p>Горячая клавиша · M</p>'+controls34(options)+'</article>'+go('Как играть','guide')+btn('Начать заново',reset,'duo-reset')
}
const steps={
 3:['Мойка ВД, пеногенератор и пылесос',22000,'Детейлинг открыт! Принимай первую машину.'],

 5:['Маникюрный стол и УФ-лампа',21000,'Маникюр открыт слева в боксе №2.'],
 6:['Открыть кальянную справа',32000,'Пикми-зал в сборе!'],

};
function rentals(){
 let out='<div class="leaseList">';
 const descriptions=['Детейлинг · 35 м²','Две зоны · под салон и лаунж',words('Пустой зал · 7 батутов отдельно за ','Empty studio · 7 trampolines sold separately for ')+rub(gymCost)];
 for(let i=0;i<3;i++){
  const stage=[1,4,7][i],price=prices.rent[i];
  const status=s.stage>stage?'Арендовано':s.stage===stage&&hasRep(i)?'Свободно':'Позже';
  out+='<article><div><img src="closed'+i+'.jpg" alt="'+names[i]+'"><small>'+status+'</small></div><section><strong>'+rub(price)+'</strong><h3>Бокс №'+(i+1)+' · '+names[i]+'</h3><p>'+descriptions[i]+'</p>';
  if(s.stage===stage&&!hasRep(i))out+='<p>Выполни заказы · '+s.jobs+'/'+repGate[i]+'</p>';
  if(s.stage===stage&&hasRep(i))out+=buy('Снять бокс №'+(i+1)+' · '+names[i],price,()=>{
   s.stage++;beginCleanup(i)
  },'ads');
  if(s.stage<stage)out+='<p>'+(i===1?'Сначала открой детейлинг':'Сначала открой кальянную')+'</p>';
  out+='</section></article>'
 }
 return propertyTabs381()+'<p>'+words('ГСК «Ржавый Болт» · разовый платёж','Rusty Bolt · one-time payment')+'</p>'+out+clubListing()+'</div>'
}
function store(){
 if(s.stage===2)return '<p>'+cleanupText()+'</p>';
 let v=steps[s.stage],out='';
 if(s.sweep?.room===1){v=null;out='<p>'+cleanupText()+'</p>'}
 else if(s.emptyGym)out=s.sweep?'<p>'+cleanupText()+'</p>':btn(words('Купить и установить 7 батутов','Buy and install 7 trampolines')+'<small>'+rub(gymCost)+'</small>',installGym,'primary');
 if(v)out+=cardPic(({3:'wash',5:'nail',6:'bowl'})[s.stage])+buy(v[0],v[1],()=>{s.stage++;if(s.stage===4){s.firstOffer=s.orders===0;if(!s.atHome)Object.assign(s,{x:0,z:4.7,yaw:0,pitch:-.08})}if(s.stage!==4)note(v[2])},s.stage===3?'ready':'store');
 else if(!out)out+=!club.open?go('Аренда гаражей → Объявы','ads'):'<p>Всё открыто!</p>';
 let stock='';
 if(s.stage>=4)stock+=cardPic('foam')+buy('Пена +10 л',1500,()=>s.foam=+(s.foam+10).toFixed(2));
 if(s.stage>=6)stock+=cardPic('lacquer')+buy('Лаки +12',2400,()=>s.polish+=12);
 if(s.stage>=7)stock+=cardPic('coal')+buy('Миксы и угли +10',2600,()=>s.coals+=10);
 const pickup=s.stage>=4?'<p class="supplyNote">'+words('Саня иногда предлагает пену. Ответь ему в чатах.','Sanya sometimes offers spare foam. Reply in Chats.')+'</p>':'';
 const tabs=[['open',words('Развитие','Growth')],['stock',words('Запасы','Stock')],['decor',words('Отделка','Decor')],['signs',words('Вывески','Signs')]];
 const nav='<div class="stockTabs">'+tabs.map(([id,label])=>btn(label,()=>showStore(id),storeTab===id?'active':'')).join('')+'</div>';
 const counts='<div class="duo-stock"><div><strong>'+s.foam+' л</strong><small>Пена</small></div><div><strong>'+s.polish+'</strong><small>Лаки</small></div><div><strong>'+s.coals+'</strong><small>Миксы</small></div></div>';
 if(s.stage<4)return '<div class="duo-table">'+out+'</div>';
 if(storeTab==='signs')return nav+signPage();
 if(storeTab==='decor')return nav+decorShop();
 if(storeTab==='stock')return nav+counts+'<div class="stocklist">'+stock+'</div>'+pickup;
 return nav+'<h3>Расширение</h3><div class="duo-table">'+out+'</div>'+btn(words('Пополнить запасы →','Restock →'),()=>showStore('stock'),'row')+counts
}
let storeTab='open';
function showStore(tab){storeTab=tab;openPage('store');const pane=sheet.querySelector('.duo-content');if(pane)pane.scrollTop=0}
function payTax(){if(!s.tax||s.cash<s.tax)return toast('Недостаточно денег');s.stats.taxes+=s.tax;record('Налог',-s.tax);s.cash-=s.tax;s.paid+=s.tax;s.tax=0;resetArrears27();note('Налог оплачен');sync()}
function training382(role){
 const level=s.training382?.[role]||0
 return '<p>'+words('Уровень ','Level ')+(level+1)+'/3 · '+words('доход','income')+' +'+level*15+'%</p>'+
 (level<2?buy(words('Обучить · +15% к базе','Train · +15% base pay'),[14500,23000][level],()=>{s.training382??={};s.training382[role]=level+1},'hh'):'')
}
function recruitment(){
 if(s.stage<4)return '<div class="duo-person"><h3>Команда гаража</h3><p>Сначала открой детейлинг.</p></div>';
 const card=(n,job,detail,action)=>'<article class="duo-person"><span class="duo-avatar">'+n+'</span><h3>'+job+'</h3><p>'+detail+'</p>'+action+'</article>';
 return '<div class="duo-crew"><small>СОТРУДНИКИ</small><strong>'+(s.workers+Number(s.nailStaff)+Number(s.barStaff)+Number(!!s.coach381)+Number(club.admin))+' в штате</strong></div><div class="duo-people">'+
 card('ИП','Илья · детейлер',s.workers?'Уровень '+(1+s.skill)+'/3 · скорость '+(100+25*s.skill)+'%':'Выполняет все заказы. Доля мастера 28%.',!s.workers?s.jobs<3?'<p>Выполни заказы · '+s.jobs+'/3</p>':buy('Нанять мойщика',prices.staff[0],()=>s.workers=1,'hh'):s.skill<2?buy('Обучить · +25% скорости',14500+8500*s.skill,()=>s.skill++,'hh'):'<p>✓ Высший уровень</p>')+
 (s.stage>=6?card('ИЛ','Ирина · маникюр','За работу мастера ты получаешь '+rub(staffPay382('nail',2400)+nailBonus())+'.',s.nailStaff?training382('nail'):buy('Нанять мастера маникюра',prices.staff[1],()=>s.nailStaff=true,'hh')):'')+
 (s.stage>=7?card('АР','Артур · кальянщик','За работу мастера ты получаешь '+rub(staffPay382('bar',3250))+'.',s.barStaff?training382('bar'):buy('Нанять кальянщика',prices.staff[2],()=>s.barStaff=true,'hh')):'')+
 (gymOpen381()?card('ЛВ',words('Лера · тренер по джампингу','Lera · jumping coach'),words('Сама собирает группу и ведёт занятие. Базовый доход — 4 000 ₽ за группу плюс бонусы. Смена режима после текущего занятия.','Recruits and coaches groups. Earn ₽4,000 plus bonuses per class. Mode changes after the current class.'),coachControl381()+(s.coach381?training382('coach'):'')):'')+
 (club.open?card('АД','Администратор ПК-клуба','Сам запускает каждый сеанс.',club.admin?training382('pc'):adminButton('hh')):'')+
 '</div><p class="duo-note">В телефоне игровое время на паузе.</p>'
}
function garageMap(){
 return '<div class="duo-map-grid">'+orderMap()+'<article class="duo-rating"><small>РЕЙТИНГ</small><strong>'+s.rating.toFixed(1)+' <span>/ 5</span></strong><p>Чем выше рейтинг, тем быстрее приходят гости.</p><hr><h3>Отзывы</h3>'+
 (s.reviews.map(m=>'<p>'+escapeHTML(m)+'</p>').join('')||'<p>Пока отзывов нет.</p>')+'</article></div>'
}
function report(){
 const a=s.stats,total=a.sales.reduce((x,y)=>x+y,0),n=a.count.reduce((x,y)=>x+y,0);
 return '<div class="revenue"><small>ВЫРУЧКА</small><strong>'+rub(total)+'</strong><p>Средний чек '+rub(n?Math.round(total/n):0)+'</p></div>'+
 '<div class="chart">'+['Детейлинг','Маникюр','Кальянная','Джампинг','ПК-клуб'].map((name,i)=>'<div>'+name+' × '+a.count[i]+'<b>'+rub(a.sales[i])+'</b><i style="width:'+100*a.sales[i]/Math.max(...a.sales,1)+'%"></i></div>').join('')+'</div>'+
 '<p>'+words('В том числе чаевые','Tips included')+' <b>'+rub(a.tips383||0)+'</b></p>'+net34()+
 (a.equipment?'<p>Из них за ТВ и приставку <b>'+rub(a.equipment)+'</b></p>':'')+
 (district.bonus?'<p>Премии и подарки <b>'+rub(district.bonus)+'</b></p>':'')+
 '<p>Покупки и аренда <b>'+rub(a.spent)+'</b></p><p>Налоги <b>'+rub(a.taxes)+'</b></p><p>Итого <b>'+rub(total+district.bonus-a.spent-a.taxes-(a.interest||0))+'</b></p>'+
 '<p>Проценты по закрытым кредитам <b>'+rub(a.interest||0)+'</b></p><p>Рекорд дня <b>'+rub(Math.max(s.daily,s.recordDay||0))+'</b></p><small>Без тела кредита'+(a.prior?' · до обновления выполнено заказов: '+a.prior:'')+'</small><h3>Операции</h3>'+
 a.log.map(r=>'<p><b>'+(r.value>0?'+':'')+rub(r.value)+'</b>Д'+r.day+' · '+escapeHTML(r.label)+'</p>').join('')
}
function cardPic(id){return '<img class="cardpic" src="goods/'+id+'.webp" alt="">'}
function appBody(id){
 switch(id){
 case 'home':return home();
 case 'house':return houseShop();
 case 'awards':return awardPanel();
 case 'admin':return testBank?adminPanel():home();
 case 'revenue':return taxThread27();
 case 'misha':return mishaThread();
 case 'club':return clubPanel();
 case 'camera':return album19();
 case 'chat':return messenger();
 case 'sanya':return friendThread();
 case 'stats':return report();
 case 'bank':return loanPanel()+statement();
 case 'offer':return loanPanel(loanOffer);
 case 'settings':return settings();
 case 'guide':return guide();
 case 'ads':if(apartmentAds381)return propertyTabs381()+'<section class="soon381"><svg viewBox="0 0 96 76" aria-hidden="true"><path fill="#d5e5ee" d="M5 72V22h33v50zm52 0V12h34v60z"/><path fill="#4382af" d="M26 72V4h46v68Z"/><path stroke="#fff" stroke-width="8" stroke-dasharray="8 6" d="M31 17h36M31 32h36M31 47h36"/><path fill="#ffc365" d="M43 72V57h12v15z"/></svg><h3>'+words('Квартиры','Apartments')+'</h3><b>'+words('СКОРО...','COMING SOON...')+'</b></section>';return s.stage===1?listings():rentals();
 case 'store':return store();
 case 'maps':return garageMap();
 case 'hh':return recruitment();
 case 'shop':return catalog();
 case 'music':return musicPanel();
 case 'tax':return taxPanel();
 default:return chat(id)
 }
}
function openPage(id){
 const tip=topic31(id)
 if(tip)return startLesson31(tip,id)
 if(id!=='learn31')lessonCard31=null
 if(photoMode)endPhotoMode(false);
 if(id==='store'&&(page!=='store'||play()))storeTab='open';
 if(id==='admin'&&!testBank)id='home';
 if(barOpen)toggleBar(false);
 if(id==='club'&&(page!=='club'||play())){rig383=confirm383=-1}
 if(id==='club'&&!club.open)id='ads';
 if(s.failed)id='failed';
 const pocket=!s.lightPhone&&play()&&sheet.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches?phoneAnchor():null;
 cancelPocket();
 const scroll=id===page&&!play()?sheet.querySelector('.duo-content,.pcWindow .hs')?.scrollTop:0;
 if(id!==page){houseChoice=houseMessage='';showAllNotes=false}
 if(id==='home'&&play())homeScreen=0
 drawPage(id);syncDanceAudio();
 if(s.learn31&&!s.learn31.muted){
  if(s.stage===1&&id==='ads'&&!apartmentAds381){
   const pick=sortMode===2?'.duo-listing':'.pills:not(.property381) button:last-child'
   for(const node of sheet.querySelectorAll(pick))node.classList.add('cue31')
  }else if(s.stage===1&&id===3||id==='store'&&[3,5].includes(s.stage)&&!s.sweep&&storeTab==='open'){
   sheet.querySelector(id===3?'.duo-content button.primary':'.duo-content button.row')?.classList.add('cue31')
  }
 }
 if(s.lightPhone||!sheet.className.includes('duo')){
  focusDuo.active=false;canvas.classList.remove('phoneFocus')
 }else if(pocket){
  focusDuo.active=true;canvas.classList.add('phoneFocus');movePhone(pocket,true)
 }
 if(s.lang==='en')localizeSheet();
 sheet.scrollTop=0;
 const content=sheet.querySelector('.duo-content,.pcWindow .hs');
 if(content&&scroll)content.scrollTop=scroll;
 if(id==='sanya'||id==='revenue'){
  const messages=sheet.querySelector('.messages21');
  if(messages)messages.scrollTop=messages.scrollHeight
 }
}
function drawPage(id){
 if(id!=='sleep34')restVote34=false;
 $('veil').classList.toggle('search26',s.stage===1);
 releaseMouse();if($('veil').hidden)back=false;page=id;keys.clear();drag=false;handlers=[];$('veil').hidden=false;$('hud').hidden=true;sheet.className='';delete sheet.dataset.duo;sheet.removeAttribute('role');sheet.removeAttribute('aria-modal');sheet.removeAttribute('aria-label');
 if(id==='learn31'){
  sheet.className='cinema30 learn31'
  sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true')
  sheet.setAttribute('aria-label',lessonInfo31(lessonCard31.id)[0])
  sheet.innerHTML=lessonPanel31();needsFrame=true;return
 }
 if(id==='sleep34'||id==='morning34'){
  sheet.className='cinema30 rest34';sheet.innerHTML=sleepPage34(id==='morning34');needsFrame=true;return
 }
 if(id==='plan30'){planner();return}
 if(id==='desktop'||id==='browser30'||String(id).startsWith('pcApp')){
  sheet.className='pc30';sheet.innerHTML=desktop30(id==='browser30',Number(String(id).slice(5)))
  if(id==='browser30')loadFurniture()
  return
 }
 if(id==='courtTalk'){sheet.className='scene25 style'+(s.dialogStyle||0);sheet.innerHTML=courtDialog();needsFrame=true;return}
 if(id==='loot'){sheet.className='reward27 cinema30';sheet.innerHTML=lootPanel();needsFrame=true;return}
 if(id==='stranger'){
  sheet.className='scene25 style'+(s.dialogStyle||0);sheet.innerHTML=strangerDialog();
  needsFrame=true;return
 }
 if(['victory','failed','clean','ready'].includes(id))sheet.className='release19 cinema30';
 if(id==='clean'){sheet.className='scene25 style'+s.dialogStyle;sheet.innerHTML=cleanPanel();return}
 if(id==='release'){sheet.className='release19 cinema30';sheet.innerHTML=releasePanel();return}
 if(id==='victory'){sheet.innerHTML=winScreen();return}
 if(id==='failed'){
  if(s.taxLoss){sheet.innerHTML='<small>'+words('Налоговая','Tax office')+'</small><h2>'+words('Банкротство','Bankruptcy')+'</h2><p>'+words('После пяти пропусков оплаты изъят последний гараж.','Five missed payments cost you your last garage.')+'</p>'+btn(words('Начать заново','Restart'),reset,'primary');return}
  sheet.innerHTML='<small>BOLT BANK</small><h2>Банкротство</h2><p>Срок кредита истёк. На счёте '+rub(s.cash)+' · долг '+rub(s.loan.left)+'</p><p>Выполнено заказов · '+s.jobs+'</p>'+btn('Начать заново',reset,'primary');return
 }
 if(id==='intro'){
 sheet.innerHTML=welcome();
 sheet.querySelector('form').onsubmit=e=>{e.preventDefault();s.name=$('name').value.trim()||'Игрок';s.learn31=lessonsStart31();s.stage=1;s.seenUpdate=version;save();openPage('ads')};return
 }
 if(id==='ready'&&s.firstOffer){$('notice').hidden=true;sheet.className='firstJob order30';sheet.innerHTML=firstJobPanel();return}
 if(id==='ready'){
 sheet.innerHTML='<h2>Детейлинг открыт!</h2><p>Прими клиента у ворот. На телефоне проводи пальцем по машине. Обойди кузов, нанеси пену и смой её водой. Крыша видна сбоку. На компьютере используй E и левую кнопку мыши. Esc вернёт курсор.</p>'+btn('В гараж',closePage,'primary');return
 }
 if(id==='nail'){enterDesk();return}
 if(id==='mix'){sheet.className='order30 mix30';sheet.innerHTML=serviceUI();bindCoals383();return}
 renderPhone(id);if(id==='house')loadFurniture()
}
let wide=false,back=false;
const duoMeta={
 awards:['','Прогресс и награды'],
 club:['NIGHT SHIFT','Управление клубом'],
 music:['','Фоновый звук'],
 stats:['ОТЧЁТЫ','Доходы от заказов и расходы'],
 home:['ГСК «РЖАВЫЙ БОЛТ»','Рабочий экран телефона'],
 bank:['ФИНАНСЫ','Кредиты и погашение'],
 settings:['','Игра и устройство'],
 guide:['ГСК','Как играть'],
 ads:['АРЕНДА','Гаражи и переписка'],
 admin:['','Admin'],store:['ГСК　/　01','Каталог оборудования'],
 hh:['КОМАНДА','Сотрудники для твоего гаража'],
 maps:['КАРТА И ОТЗЫВЫ','Выбери место для маршрута'],
 shop:['МАРКЕТПЛЕЙС','Улучшения для бокса'],
 tax:['ИГРОВЫЕ ПЛАТЕЖИ','Начисления за время работы']
};
function animateDuo(){
 if(s.lightPhone||!sheet.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 sheet.animate([{opacity:.85,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:190,easing:'ease-out'})
}
function foldPhone(){
 back=false;wide=!wide;openPage(page);animateDuo();
 sheet.querySelector('.duo-fold')?.focus({preventScroll:true})
}
function flipPhone(){
 back=!back;openPage(page);animateDuo();
 sheet.querySelector('.duo-flip')?.focus({preventScroll:true})
}
function duoControl(label,d,handler,cls=''){
 return btn(duoIcon(d)+'<span class="duo-sr">'+label+'</span>',handler,'duo-nav '+cls).replace('<button','<button title="'+label+'"')
}
function renderPhone(id){
 const app=['misha','sanya','revenue'].includes(id)?'chat':typeof id==='number'?'ads':id==='offer'?'bank':id;
 const title=id==='bank'&&testBank?words('Банк · Тест','Bank · Test'):typeof id==='number'?getListingsData()[id].owner:apps.find(a=>a[0]===app)?.[1]||'Мой гараж';
 const [kicker,sub]=duoMeta[app]||duoMeta.home;
 if(id!=='ads')apartmentAds381=false;
 const split=app==='ads'&&s.stage===1&&!apartmentAds381;
 sheet.className='phone duo duo-'+app+(wide?' wide':'')+(back?' duo-back':'');
 sheet.dataset.duo=wide?'wide':'compact';
 sheet.setAttribute('role','dialog');
 sheet.setAttribute('aria-modal','true');
 sheet.setAttribute('aria-label',title);
 const fold=duoControl(wide?'Сложить':'Развернуть','M3 5h18v14H3zM12 5v14',foldPhone,'duo-fold');
 const flip=!wide?duoControl(back?'К экрану':'Повернуть','M20 7v5h-5M20 12a8 8 0 1 0-2 5',flipPhone,'duo-flip'):'';
 if(back){sheet.innerHTML='<div class="duo-rear"><div class="duo-lenses"><i></i><i></i><i></i></div><div class="duo-rear-tools">'+flip+fold+'</div></div>';return}
 let t=Math.floor(s.clock)%1440;
 const time=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
 const controls='<div class="duo-controls">'+
 (id!=='home'&&s.stage>=2?duoControl(words('Уведомления','Notifications'),'M6 9a6 6 0 0 1 12 0v5l2 3H4l2-3zM10 20q2 2 4 0',openAlerts32,'alertButton32'):'')+
 (id!=='ads'&&s.stage===1?duoControl('К объявлениям','M14 6 8 12l6 6',()=>openPage('ads')):'')+
 (s.stage>=2&&id!=='home'?duoControl('Домой','M4 11l8-6 8 6v9h-5v-6H9v6H4z',()=>openPage('home')):'')+fold+flip+
 (s.stage>=2?duoControl('Убрать телефон','M6 6l12 12M18 6 6 18',closePage):'')+'</div>';
 const head=app==='house'||app==='guide'||app==='admin'||app==='chat'||id==='home'?'':'<header class="duo-head">'+(kicker?'<small>'+kicker+'</small>':'')+'<h2>'+title+'</h2><p>'+sub+'</p></header>';
 const adPanel=split?'<aside class="duo-listings" aria-label="Объявления">'+listings(typeof id==='number'?id:null)+'</aside>':'';
 const mainContent=split&&id==='ads'?'<p class="duo-ad-prompt">Любой вариант доступен сразу. Выбери гараж и напиши владельцу.</p>':appBody(id);
 const swipe=btn('<span class="duo-sr">Домой</span>',()=>s.stage===1?openPage('ads'):id==='home'?closePage():openPage('home'),'swipe');
 const rail='<aside class="duo-rail" aria-label="Статус и управление справа">'+(!wide?'<span class="duo-camera" aria-hidden="true"></span>':'')+
 '<div class="duo-status"><b>'+time+'</b><span>5G</span>'+duoIcon('M4 10a12 12 0 0 1 16 0M7 13a7 7 0 0 1 10 0M10 16a3 3 0 0 1 4 0M12 19h.01')+
 duoIcon('M4 7h15v10H4zM21 10v4M7 10h8v4H7z')+'</div>'+controls+swipe+'</aside>';
 sheet.innerHTML='<div class="duo-screen">'+'<div class="duo-content'+(split?' duo-ad-content':'')+(split&&id==='ads'?' duo-ad-index':'')+'">'+head+
 '<div class="duo-view">'+adPanel+'<main class="duo-main">'+mainContent+'</main></div></div>'+rail+(s.stage>=2?'<aside id="alerts32" hidden></aside>':'')+'</div>';
}
function startService(i){
 service={open383:performance.now(),paint:'#de367c',done:[],want:i===2?guests[2].persona.want:0,coals:0};
 openPage(i===1?'nail':'mix')
}
function finish(i,amount,msg,correct){
 const seconds=(guests[i].tipAge||0)+(performance.now()-(service.open383??performance.now()))/1000
 service.open383=null
 depart(i);earn(amount,msg,i,correct&&seconds<=(i===1?52:24));closePage()
}
const blends383=[
 ['Арбуз и мята','Watermelon & mint','#dd4f59','<path fill="#94c66d" d="M7 22h50a25 25 0 0 1-50 0"/><path fill="#ffd7a3" d="M10 22h44a22 22 0 0 1-44 0"/><path fill="#fc646c" d="M12 22h40a20 20 0 0 1-40 0"/><path stroke="#4d2123" stroke-width="2.6" d="M23 27l1 3m9 2v3m8-8-1 3"/>'],
 ['Манго и маракуйя','Mango & passion fruit','#e59038','<ellipse transform="rotate(32 24 31)" cx="24" cy="31" rx="14" ry="20" fill="#ffb632"/><circle cx="41" cy="37" r="13" fill="#93405f"/><circle cx="41" cy="37" r="10" fill="#ffe175"/><path stroke="#542f20" stroke-width="3" d="M36 35h2m5-3h2m-5 9h2m3-4h2"/>'],
 ['Ягодный пунш','Berry punch','#876dce','<g fill="#7662c7" stroke="#382857" stroke-width="1.4"><circle cx="31" cy="23" r="11"/><circle cx="20" cy="37" r="12"/><circle cx="43" cy="38" r="11"/></g><path fill="#bdaaff" d="M12 32q4-6 10-3l-5 4zm13-12q5-7 11-2l-7 2zm11 15q2-6 9-5l-5 5z"/>'],
 ['Цитрусовый фреш','Citrus fresh','#dfa62a','<circle cx="31" cy="32" r="21" fill="#ffe383"/><circle cx="31" cy="32" r="17" fill="#ff9e1d"/><path d="M13 32h36M31 14v36M18 19l26 26m0-26L18 45" stroke="#fff4ba" stroke-width="2"/>']
]
function coalDish383(q){
 const positions=[[113,51],[167,51],[140,94]]
 return '<div class="dish383"><svg viewBox="0 0 280 150" aria-hidden="true"><defs><radialGradient id="fire383"><stop stop-color="#ffab49"/><stop offset="1" stop-color="#bf3716"/></radialGradient></defs>'+
 '<circle cx="140" cy="73" r="70" fill="#100f13"/><circle cx="140" cy="73" r="66" fill="#483a31" stroke="#cea06f" stroke-width="4"/><circle cx="140" cy="73" r="57" fill="#251e20" stroke="#79604e" stroke-width="2"/>'+
 Array.from({length:24},(_,n)=>'<path transform="rotate('+n*15+' 140 73)" stroke="#af8864" stroke-width="2" d="M140 12v4"/>').join('')+
 positions.map(([x,y],i)=>'<g transform="translate('+x+' '+y+') rotate('+(i-1)*23+')">'+(i<q.coals?
 '<rect class="ember383" x="-17" y="-17" width="34" height="34" rx="5" fill="url(#fire383)"/><path fill="#392c2d" d="M-14-14h28v8L5 1l8-3v16H0l-3-10-2 10h-9V0l7 1-7-6Z"/>':
 '<rect x="-16" y="-16" width="32" height="32" rx="6" fill="none" stroke="#e0b48b" stroke-dasharray="4 3"/>')+'</g>').join('')+
 '</svg>'+(q.ready?'<i></i><i></i><i></i>':'')+'</div>'
}
function serviceUI(){
 const q=service
 const step=q.pick==null?1:q.coals<3?2:3
 const name=i=>words(...blends383[i].slice(0,2))
 const head='<header>'+words('КАЛЬЯННАЯ','LOUNGE')+'<i>0'+step+' / 03</i></header>'
 const request='<h2>'+escapeHTML(guests[2].persona.name)+partyLabel()+'</h2><p>'+words('Заказ','Order')+' · <b>'+name(q.want)+'</b></p>'
 let out=''
 if(step===1)out='<div class="flavors30">'+blends383.map((v,i)=>btn('<svg viewBox="0 0 64 58" aria-hidden="true">'+v[3]+'<path d="M33 17Q35 4 52 7Q48 20 33 17" fill="#81b780"/></svg>'+name(i),()=>{
  q.pick=i;q.coals=0;openPage('mix')
 },'blend383').replace('<button','<button style="--flavor:'+v[2]+'"')).join('')+'</div>'
 else if(step===2)out=coalDish383(q)+'<p>'+words('Перетащи угли на чашу или нажми на каждый','Drag the coals onto the bowl or tap each one')+' · '+q.coals+'/3</p><div class="tray383">'+[0,1,2].map(n=>btn('<span></span>',()=>place383(q,n),q['coal'+n]?'gone383':'coal383').replace('<button','<button aria-label="'+words('Уголь ','Coal ')+(n+1)+'" data-coal="'+n+'"')).join('')+'</div>'
 else if(!q.ready)out=coalDish383(q)+'<div class="gauge383"><i></i><b></b></div><p role="status">'+(q.hint||words('Останови прогрев в зелёной зоне','Stop when the marker reaches green'))+'</p>'+btn(words('Начать прогрев','Start heating'),()=>heat383(q),'primary heat383')
 else out=coalDish383(q)+'<p>'+name(q.pick)+' · '+words('Готово','Ready')+'</p>'+btn(words('Подать заказ','Serve guest'),()=>{
  if(play()||page!=='mix'||service!==q||q.served||!s.coals||guests[2].state!=='ready')return
  const match=q.pick===q.want
  q.served=true;s.coals--;finish(2,match?6500:4200,match?'Микс шикарный. Аромат шин в подарок.':'Вкус перепутали!',match)
 },'primary')
 return head+'<div class="mixBody383"><div>'+request+(step>1?btn(words('Вкус','Blend')+' · '+name(q.pick)+' ↺',()=>{q.pick=null;q.ready=false;q.started=null;q.hint='';q.coal0=q.coal1=q.coal2=false;openPage('mix')},'back30 choose383'):'')+'</div><div>'+out+'</div></div>'+btn('Отойти',closePage,'back30')
}
function place383(q,n){
 if(q!==service||q['coal'+n]||q.coals>=3||q.pick==null||page!=='mix'||play())return
 q['coal'+n]=true;q.coals++;openPage('mix')
}
function bindCoals383(){
 const q=service
 for(const el of sheet.querySelectorAll('.coal383')){
  let point
  el.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   el.setPointerCapture(e.pointerId);point=e
  }
  el.onpointermove=e=>{
   if(point?.pointerId!==e.pointerId)return
   el.style.transform='translate('+(e.clientX-point.clientX)+'px,'+(e.clientY-point.clientY)+'px)'
  }
  el.onpointercancel=()=>{el.style.transform='';point=null}
  el.onpointerup=e=>{
   if(point?.pointerId!==e.pointerId)return
   const moved=Math.hypot(e.clientX-point.clientX,e.clientY-point.clientY)>9
   el.onpointercancel()
   if(!moved)return
   // Prevent the synthetic click from turning a missed drop into a placement.
   el.onclick=ev=>{ev.stopPropagation();el.onclick=null}
   setTimeout(()=>el.onclick=null,400)
   const r=sheet.querySelector('.dish383').getBoundingClientRect()
   if(Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.height*.59)place383(q,Number(el.dataset.coal))
  }
 }
}
function heat383(q){
 if(service!==q||page!=='mix'||play()||q.ready)return
 const marker=sheet.querySelector('.gauge383 b')
 if(!marker)return
 const progress=()=>Math.min(1,(performance.now()-q.started)/2300)
 if(q.started!=null){
  const u=progress();q.started=null;q.ready=u>=.58&&u<=.84
  q.hint=u<.58?words('Рано! Попробуй ещё раз','Too soon! Try again'):words('Перегрев! Попробуй ещё раз','Too hot! Try again')
  openPage('mix');return
 }
 q.started=performance.now()
 sheet.querySelector('.heat383').textContent=words('Остановить','Stop')
 function tick(){
  if(q!==service||q.started==null||page!=='mix'||play()||!marker.isConnected)return
  const u=progress();marker.style.left=100*u+'%'
  if(u>=1){heat383(q);return}
  requestAnimationFrame(tick)
 }
 tick()
}
document.documentElement.lang=s.lang;document.title=testBank?'Гаражи и бабки · Тест':'Гаражи и бабки';restoreJob();sync();checkVictory();
const resumePage=s.failed?'failed':secret.pendingLoot?'loot':!s.atHome&&s.firstOffer&&s.stage===4&&!ticket&&!s.orders?'ready':s.stage===1?'ads':null;
if(returningPlayer)openPage('release');else if(s.failed)openPage("failed");else if(secret.pendingLoot)openPage('loot');else if(!s.atHome&&s.firstOffer&&s.stage===4&&!ticket&&!s.orders)openPage('ready');else if(s.stage<2)openPage(s.stage?'ads':'intro');else closePage();


function net34(){
 const a=s.stats,sales=a.sales.map((v,i)=>v-a.base34[i]),total=sales.reduce((x,y)=>x+y,0);
 let cumulative=0,allocated=0;
 return '<details class="tune34"><summary>'+words('По направлениям · с версии 34','By business · since v34')+'</summary><p>'+words('Выручка минус прямые расходы и уплаченные налоги пропорционально выручке. Общие расходы учтены только в итоге.','Revenue less direct costs and paid taxes allocated by revenue. Shared costs appear in the overall total only.')+'</p>'+
 sales.map((v,i)=>{
  cumulative+=v;const tax=total?Math.round((a.taxes-a.tax34)*cumulative/total)-allocated:0;allocated+=tax;
  return '<p>'+['Детейлинг','Маникюр','Кальянная','Джампинг','ПК-клуб'][i]+' <b>'+rub(v-a.cost34[i]-tax)+'</b><br><small>'+rub(v)+' − '+rub(a.cost34[i])+' − '+rub(tax)+'</small></p>'
 }).join('')+'</details><h3>'+words('Цели района','District goals')+'</h3>'+milestones34().map(([n,v,m])=>'<p>'+(v===m?'✓ ':'')+n+' <b>'+v+'/'+m+'</b></p>').join('')
}

function controls34(options){
 const c=s.controls34??={speed:1,size:1,left:false};
 const choose=(k,labels,values)=>options(labels,values,c[k],v=>{c[k]=v;layout34()});
 return '<h3>'+words('Управление на телефоне','Touch controls')+'</h3><p>'+words('Чувствительность обзора','Look sensitivity')+'</p>'+
 choose('speed',['60%','85%','100%','130%','160%'],[.6,.85,1,1.3,1.6])+
 '<p>'+words('Размер стика и прыжка','Stick and jump size')+'</p>'+choose('size',['85%','100%','120%'],[.85,1,1.2])+
 '<p>'+words('Джойстик','Joystick')+'</p>'+choose('left',[words('Слева','Left'),words('Справа','Right')],[false,true])+
 ((typeof coop==='undefined'||coop.admin)?'<h3>'+words('Сохранение','Save')+'</h3>'+btn(words('Скачать копию','Download backup')+' · JSON',export34)+importButton36():'')
}
function layout34(){
 const c=s.controls34;
 if(!c)return;
 const hud=$('hud');
 hud.classList.toggle('mirror34',!!c.left);
 hud.style.setProperty('--padSize',c.size||1)
}
async function export34(){
 try{
  save();
  const online=typeof coop!=='undefined';
  const data=online?await requestRoom('/export'):{game:'garage-tycoon',version,date:new Date().toISOString(),state:s,photos:{}};
  if(!online)for(const id of new Set([...Object.keys(landmarks),...(s.album||[])])){
   const photo=localStorage.getItem(photoKey(id));if(photo)data.photos[id]=photo
  }
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
  link.download=online?'room.json':'garage-'+new Date().toISOString().slice(0,10)+'-day'+dayNumber()+'.json';
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
 }catch(e){toast(words('Не удалось создать файл','Could not create the file'))}
}


function validate36(data,online=false){
 const v=online?data.world:data.state,check=ok=>{if(!ok)throw Error('format')};
 check(online?data.wallets&&typeof data.wallets==='object':data.game==='garage-tycoon'&&typeof v.name==='string');
 check(Number.isInteger(v.stage)&&v.stage>=0&&v.stage<=8&&Number.isFinite(v.cash)&&Number.isFinite(v.clock)&&v.clock>=0);
 check(['orders','jobs','rating','foam','coals','tax','polish'].every(k=>Number.isFinite(v[k])));
 check(['clean','shipments','notes','reviews','drifts'].every(k=>Array.isArray(v[k]))&&v.shipments.every(item=>goods(item.id)));
 check(v.extras&&v.district&&v.secret&&v.furn&&v.club?.sessions?.length===7&&v.club.faults?.length===7&&v.stats?.sales?.length===5&&v.stats.count?.length===5);
 if(!online)check(v.drifts.every(i=>Number.isInteger(i)&&i>=0&&i<fronts.length*2));
 const flat=online?v.apartment:v.flat;
 check(flat?.plan&&flat.purchased&&flat.finishes&&Object.keys(flat.plan).every(id=>Object.hasOwn(houseBy,id)));
 check(Array.isArray(v.club.gear)&&v.club.gear.length===6&&v.club.gear.every(a=>Array.isArray(a)&&a.length===2&&a.every(n=>[0,1,2].includes(n))));
 check(Array.isArray(v.stats.log)&&Array.isArray(v.stats.cost34)&&Array.isArray(v.stats.base34)&&Array.isArray(v.taxMail||[]));
 check(!v.loan||Number.isFinite(v.loan.left)&&Number.isFinite(v.loan.due));
 if(!online)check([v.x,v.z,v.yaw,v.pitch,flat.x,flat.z].every(Number.isFinite));
 for(const k of ['kitchen','bath'])check(Array.isArray(flat.purchased[k])&&Number.isInteger(flat.finishes[k]));
 for(const [k,i] of Object.entries(flat.finishes))check(Number.isInteger(i)&&suites33[k]?.[i]);
 if(v.pending){
  const j=v.pending;
  check(Number.isInteger(j.index)&&regularCars[j.model]&&Object.hasOwn(phaseNames,j.phase)&&Array.isArray(j.left)&&j.left.length<=20&&j.left.every(n=>Number.isFinite(n)&&n>=0&&n<=1));
 }
 function walk(o,d){
  check(d<22);
  if(o&&typeof o==='object')for(const [k,x] of Object.entries(o)){
   check(!['__proto__','constructor','prototype'].includes(k)&&!/[<>"']/.test(k));walk(x,d+1)
  }else if(typeof o==='string')check(!/[<>]/.test(o));
  else if(typeof o==='number')check(Number.isFinite(o))
 }
 walk(v,0);
 if(!online){
  check(Array.isArray(v.album)&&v.album.every(id=>/^snap\d+$/.test(id)));
  for(const [id,url] of Object.entries(data.photos||{}))check((Object.hasOwn(landmarks,id)||v.album.includes(id))&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url))
 }
 return v
}
function snapshot36(){
 const data={game:'garage-tycoon',version,state:s,photos:{}};
 for(const id of new Set([...Object.keys(landmarks),...(s.album||[])])){
  const url=localStorage.getItem(photoKey(id));if(url)data.photos[id]=url
 }
 return data
}
function apply36(data,previous){
 for(const id of Object.keys(previous.photos||{}))localStorage.removeItem(photoKey(id));
 for(const [id,url] of Object.entries(data.photos||{}))localStorage.setItem(photoKey(id),url);
 localStorage.setItem(key,JSON.stringify(data.state))
}
function restore36(data){
 validate36(data);
 save();
 const old=snapshot36();
 sessionStorage.setItem(key+'_undo',JSON.stringify(old));
 resetting=true;
 try{apply36(data,old)}
 catch(e){resetting=false;apply36(old,data);throw e}
 location.reload()
}
async function load36(file,undo=false){
 const online=typeof coop!=='undefined';
 try{
  if(file?.size>12000000)throw Error();
  const data=JSON.parse(undo?sessionStorage.getItem(key+'_undo'):await file.text());
  const v=validate36(data,online);
  const title=online?words('Общая комната','Shared room'):v.name;
  if(!confirm(title+' · '+words('День ','Day ')+(1+Math.floor(v.clock/1440))+' · '+rub(v.cash)+'\n'+words('Заменить текущий прогресс?','Replace your current progress?')))return;
  if(online){
   const r=await requestRoom('/import',{data});
   if(!r.ok)throw Error();sessionStorage.removeItem('boot');stopped=true;location.replace('/');return
  }
  restore36(data)
 }catch(e){alert(online?words('Проверь room.json. В комнате должен остаться только администратор.','Check room.json. Only the admin can be in the room.'):words('Не удалось загрузить сохранение. Проверь файл и свободное место.','Check your save file and available storage.'))}
}
function importButton36(){
 const online=typeof coop!=='undefined';
 if(online&&!coop.admin)return '';
 const input=btn(online?'Загрузить room.json':words('Загрузить сохранение','Load save'),()=>{
  const picker=document.createElement('input');picker.type='file';picker.accept='.json,application/json';
  picker.onchange=()=>{if(picker.files[0])load36(picker.files[0])};picker.click()
 },'load36');
 let undo=false;
 try{undo=!online&&sessionStorage.getItem(key+'_undo')}catch{}
 return input+(undo?btn(words('Отменить загрузку','Undo import'),()=>load36(null,true),'load36'):'')
}

