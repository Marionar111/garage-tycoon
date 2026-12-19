function getListingsData() {
            const pName = escapeHTML(s.name);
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
                    price: '15 000 ₽/мес',
                    desc: 'Есть смотровая яма, требует уборки.',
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
function closePage(){
 if(s.stage<2)return;
 $('veil').hidden=true;$('hud').hidden=false;sheet.innerHTML='';sheet.removeAttribute('role');sheet.removeAttribute('aria-modal');sheet.removeAttribute('aria-label');keys.clear();sync()
}
function buy(label,cost,apply,app='store'){
 return btn(label+'<small><b>'+rub(cost)+'</b></small>',()=>{
 if(s.cash<cost)return toast('Не хватает '+rub(cost-s.cash));
 spend(label,cost);apply();sync();openPage(app)
 })
}
function rent(){
 spend('Аренда · Ржавый Болт',15000);s.stage=2;closePage();note('Дядя Миша · Метлу верни сторожу.')
}
let sortMode=0,shopRoom=0;
function garagePic(i){
 let c=['#366692','#476953','#5b6270','#9e4f2a'][i];
 return '<svg viewBox="0 0 120 94" aria-hidden="true"><rect width="120" height="94" fill="#b9daef"/><path fill="#aaa59c" d="M0 56h120v38H0z"/><path fill="#e1c49b" d="M6 31L61 9l54 15v52H6z"/><path stroke="#344051" stroke-width="5" fill="none" d="M0 31L61 9l59 16"/><rect x="17" y="33" width="86" height="43" fill="'+c+'"/><path stroke="#1119" d="'+(i===3?'M60 33v43M18 34l40 40m44-40L62 74':'M17 40h86m-86 7h86m-86 7h86m-86 7h86m-86 7h86')+'"/><text x="60" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#342719">0'+(i+1)+'</text></svg>'
}
function listings(active=null){
 const ads=getListingsData();
 const filters=['Все','По цене','До 20 тыс.'].map((t,i)=>btn(t,()=>{sortMode=i;openPage('ads')},i===sortMode?'chosen':'')).join('');
 return '<div class="pills">'+filters+'</div>'+([ [0,1,2,3],[3,0,1,2],[3] ][sortMode]).map(i=>{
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
const apps=[
 ['stats','Статистика','#062e51','#13aaac','M4 20V9M10 20V4M16 20V12M22 20H2'],
 ['beta','Бета-банк','#a53b20','#ff9d67','M5 8h14a2 2 0 0 1 2 2v8H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13M16 13h2'],
 ['store','Склад','#006ac9','#54bdff','M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9M8 6l8 4'],
 ['hh','Найм','#bc3049','#ff7a91','M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5 20v-1a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1M18 7a2.5 2.5 0 0 1 0 5'],
 ['maps','МКарты','#007b71','#62cfad','M12 21s6-5.3 6-10a6 6 0 0 0-12 0c0 4.7 6 10 6 10zM12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
 ['shop','ЗОНЗОН','#5642c8','#a78bff','M5 9h14l1 12H4L5 9zM9 10V7a3 3 0 0 1 6 0v3'],
 ['tax','Налог','#8e5c00','#dfad42','M6 4h12v17l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3'],
 ['ads','Объявы','#ad3266','#ff81ad','M4 11l8-6 8 6v9h-5v-6H9v6H4z']
];
const duoIcon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
function appIcon([,name,dark,light,path]){
 return '<span class="duo-icon" style="--dark:'+dark+';--light:'+light+'">'+duoIcon(path)+'</span><span>'+name+'</span>'
}
let showAllNotes=false;
function home(){
 return '<div class="duo-home-grid"><div><div class="duo-wallet"><small>БАЛАНС ИГРОКА</small><strong>'+rub(s.cash)+'</strong><p>'+s.jobs+' заказов · '+escapeHTML(s.name)+'</p></div><div class="duo-notes"><h3>Уведомления</h3>'+
 (s.notes.slice(0,showAllNotes?6:2).map(m=>'<p>'+escapeHTML(m)+'</p>').join('')||'<p>Пока тихо.</p>')+(s.notes.length>2?btn(showAllNotes?'Свернуть':'Все уведомления · '+s.notes.length,()=>{showAllNotes=!showAllNotes;openPage('home')},'moreNotes'):'')+'</div></div>'+
 '<div class="duo-launcher" aria-label="Приложения">'+apps.map(a=>go(appIcon(a),a[0],'duo-app')).join('')+'</div></div>'+btn('Начать заново',reset,'duo-reset')
}
function reset(){if(confirm('Начать демо заново?')){localStorage.removeItem(key);onpagehide=null;onblur=null;location.reload()}}
const steps={
 3:['Мойка ВД, пеногенератор и пылесос',22000,'Детейлинг открыт! Принимай первую машину.'],

 5:['Маникюрный стол и УФ-лампа',5500,'Маникюр открыт слева в боксе №2.'],
 6:['Открыть кальянную справа',8500,'Пикми-зал в сборе!'],

};
function rentals(){
 let out='<div class="leaseList">';
 const descriptions=['Детейлинг · 35 м²','Две зоны · под салон и лаунж','Спортивный зал · 7 батутов'];
 for(let i=0;i<3;i++){
  const stage=[1,4,7][i],price=[15000,19000,12000][i];
  const status=s.stage>stage?'Арендовано':s.stage===stage?'Свободно':'Позже';
  out+='<article><div><img src="box'+i+'.jpg" alt="'+names[i]+' · пример обстановки"><small>'+status+'</small></div><section><strong>'+rub(price)+'</strong><h3>Бокс №'+(i+1)+' · '+names[i]+'</h3><p>'+descriptions[i]+'</p>';
  if(s.stage===stage)out+=buy('Снять бокс №'+(i+1)+' · '+names[i],price,()=>{
   s.stage++;note(i===1?'Бокс №2 твой! Купи стол на Складе.':'Бокс №3 открыт! Набери группу на джампинг.')
  },'ads');
  if(s.stage<stage)out+='<p>'+(i===1?'Сначала открой детейлинг':'Сначала открой кальянную')+'</p>';
  out+='</section></article>'
 }
 return '<p>ГСК «Ржавый Болт» · разовый платёж. На фото пример обстановки.</p>'+out+'</div>'
}
function store(){
 if(s.stage===2)return '<p>Сначала убери весь хлам в гараже.</p>';
 let v=steps[s.stage],out='';
 if(v)out+=buy(v[0],v[1],()=>{s.stage++;if(s.stage===4)Object.assign(s,{x:0,z:4.7,yaw:0,pitch:-.08});note(v[2])},s.stage===3?'ready':'store');
 else out+=s.stage<8?go('Аренда гаражей → Объявы','ads'):'<p>Всё открыто!</p>';
 let stock='';
 if(s.stage>=4)stock+=buy('Пена +10 л',1500,()=>s.foam=+(s.foam+10).toFixed(2));
 if(s.stage>=6)stock+=buy('Лаки +12',2400,()=>s.polish+=12);
 if(s.stage>=7)stock+=buy('Миксы и угли +10',2600,()=>s.coals+=10);
 return '<div class="duo-stock"><div><strong>'+s.foam+' л</strong><small>Пена</small></div><div><strong>'+s.polish+'</strong><small>Лаки</small></div><div><strong>'+s.coals+'</strong><small>Миксы</small></div></div><h3>Расширение</h3><div class="duo-table">'+out+'</div>'+
 (stock?'<h3>Расходники</h3><div class="duo-table">'+stock+'</div>':'')
}
function payTax(){if(!s.tax||s.cash<s.tax)return toast('Недостаточно денег');s.stats.taxes+=s.tax;record('Налог',-s.tax);s.cash-=s.tax;s.paid+=s.tax;s.tax=0;note('Налог оплачен');sync()}
function recruitment(){
 if(s.stage<4)return '<div class="duo-person"><h3>Команда гаража</h3><p>Сначала открой детейлинг.</p></div>';
 const card=(n,job,detail,action)=>'<article class="duo-person"><span class="duo-avatar">'+n+'</span><h3>'+job+'</h3><p>'+detail+'</p>'+action+'</article>';
 return '<div class="duo-crew"><small>СОТРУДНИКИ</small><strong>'+(s.workers+Number(s.nailStaff)+Number(s.barStaff))+' в штате</strong></div><div class="duo-people">'+
 card('ИП','Илья · детейлер',s.workers?'Уровень '+(1+s.skill)+'/3 · скорость '+(100+25*s.skill)+'%':'Сам принимает машины и выполняет все виды работ.',!s.workers?buy('Нанять мойщика',8000,()=>s.workers=1,'hh'):s.skill<2?buy('Обучить · +25% скорости',6000+3000*s.skill,()=>s.skill++,'hh'):'<p>✓ Высший уровень</p>')+
 (s.stage>=6?card('ИЛ','Ирина · маникюр','Работает за маникюрным столом.',s.nailStaff?'<p>✓ В штате</p>':buy('Нанять мастера маникюра',14500,()=>s.nailStaff=true,'hh')):'')+
 (s.stage>=7?card('АР','Артур · кальянщик','Принимает заказы в кальянной.',s.barStaff?'<p>✓ В штате</p>':buy('Нанять кальянщика',16000,()=>s.barStaff=true,'hh')):'')+
 '</div><p class="duo-note">В телефоне игровое время на паузе.</p>'
}
function garageMap(){
 const map='<svg viewBox="0 0 380 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#dbe9d8" d="M0 0h380v280H0z"/><path d="M235 -20C182 53 239 100 252 135S251 220 301 300" fill="none" stroke="#90cbd5" stroke-width="29"/><path d="M0 50L170 79 211 148 401 196M-10 159L106 145 179 224 220 300M42 -20L73 93 47 200 65 300M-20 240L100 218 192 155 390 67M315 -10L327 72 298 221 341 289" fill="none" stroke="#fcfcf2" stroke-width="9"/><path d="M103 28h45v25h-45zM97 171h22v18H97zM127 96h33v26h-33zM148 239h31v22h-31zM309 101h31v35h-31zM326 216h25v28h-25z" fill="#bdcebd"/></svg>';
 return '<div class="duo-map-grid"><div class="duo-map">'+map+'<b>● Ржавый Болт</b></div><article class="duo-rating"><small>РЕЙТИНГ</small><strong>'+s.rating.toFixed(1)+' <span>/ 5</span></strong><p>Чем выше рейтинг, тем быстрее приходят гости.</p><hr><h3>Отзывы</h3>'+
 (s.reviews.map(m=>'<p>'+escapeHTML(m)+'</p>').join('')||'<p>Пока отзывов нет.</p>')+'</article></div>'
}
function report(){
 const a=s.stats,total=a.sales.reduce((x,y)=>x+y,0),n=a.count.reduce((x,y)=>x+y,0);
 return '<div class="revenue"><small>ВЫРУЧКА</small><strong>'+rub(total)+'</strong><p>Средний чек '+rub(n?Math.round(total/n):0)+'</p></div>'+
 '<div class="chart">'+['Детейлинг','Маникюр','Кальянная','Джампинг'].map((name,i)=>'<div>'+name+' × '+a.count[i]+'<b>'+rub(a.sales[i])+'</b><i style="width:'+100*a.sales[i]/Math.max(...a.sales,1)+'%"></i></div>').join('')+'</div>'+
 '<p>Покупки и аренда <b>'+rub(a.spent)+'</b></p><p>Налоги <b>'+rub(a.taxes)+'</b></p><p>Итого <b>'+rub(total-a.spent-a.taxes)+'</b></p>'+
 '<small>Без пополнений из Бета-банка'+(a.prior?' · до обновления выполнено заказов: '+a.prior:'')+'</small><h3>Операции</h3>'+
 a.log.map(r=>'<p><b>'+(r.value>0?'+':'')+rub(r.value)+'</b>Д'+r.day+' · '+escapeHTML(r.label)+'</p>').join('')
}
function storefront(){
 if(s.stage<4)return '<div class="duo-person"><h3>Товары для гаража</h3><p>Сначала открой детейлинг.</p></div>';
 const sofa='<svg viewBox="0 0 160 94" aria-hidden="true"><ellipse cx="80" cy="79" rx="66" ry="9" fill="#3c2954" opacity=".27"/><rect x="28" y="19" width="104" height="44" rx="13" fill="#514166"/><rect x="19" y="45" width="122" height="25" rx="8" fill="#776389"/><rect x="21" y="37" width="15" height="32" rx="7" fill="#9d86b1"/><rect x="125" y="37" width="15" height="32" rx="7" fill="#9d86b1"/><path d="M32 68v9m96-9v9" stroke="#3d314a" stroke-width="5"/><path d="M79 22v23" stroke="#8c7c9d" stroke-width="2"/></svg>';
 const neon='<svg viewBox="0 0 160 94" aria-hidden="true"><path d="M96 14 52 52h30l-11 30 43-41H85z" fill="none" stroke="#ad89fa" opacity=".3" stroke-width="15" stroke-linejoin="round"/><path d="M96 14 52 52h30l-11 30 43-41H85z" fill="none" stroke="#f4dcff" stroke-width="4" stroke-linejoin="round"/></svg>';
 const product=(id,art,n,sub,action)=>'<article class="duo-product"><div class="duo-art '+id+'">'+art+'</div><div><h3>'+n+'</h3><p>'+sub+'</p>'+action+'</div></article>';
 const tabs='<div class="pills">'+names.map((n,i)=>btn('0'+(i+1)+' '+n,()=>{shopRoom=i;openPage('shop')},shopRoom===i?'chosen':'')).join('')+'</div>';
 if(s.stage<[4,5,8][shopRoom])return tabs+'<p>Сначала арендуй этот бокс в «Объявах».</p>';
 const front=tabs+'<h3>Мебель и свет</h3><div class="duo-shop-grid">';
 const end='</div><h3>Отделка</h3>'+decorShop(shopRoom);
 if(shopRoom)return front+furniture.map(([title,cost,room],i)=>{
  let art='<svg viewBox="0 0 120 90"><g fill="#e8e2ff" stroke="#613677" stroke-width="3">'+['<rect x="25" y="9" width="70" height="51" rx="8"/><rect x="18" y="44" width="84" height="32" rx="8"/>','<path d="M18 12h84v66H18zM18 34h84M18 54h84M39 12v22M65 34v20"/>','<path d="M8 33h104v14H8zM21 47v30m78-30v30"/>','<path d="M13 8h94v74H13zM44 8v74M76 8v74M34 32v13m31-13v13m32-13v13"/>'][i]+'</g></svg>';
  return room!==shopRoom?'':product('furn',art,title,'Бокс 0'+(room+1),s.furn[i]?'<p>✓ Установлено</p>':buy('Купить · '+title,cost,()=>s.furn[i]=true,'shop'))
 }).join('')+end;
 return front+product('sofa',sofa,'Диван','Меньше жалоб',s.sofa?'<p>✓ Установлен</p>':buy('Купить диван',4000,()=>s.sofa=true,'shop'))+
 product('neon',neon,'Неон','+500 ₽ за заказ',s.neon?'<p>✓ Установлен</p>':buy('Купить неон',6000,()=>s.neon=true,'shop'))+end
}
function appBody(id){
 switch(id){
 case 'home':return home();
 case 'stats':return report();
 case 'beta':return '<div class="duo-bank-grid"><div class="duo-bank"><small>БЕТА-БАНК / DUO</small><strong>'+rub(s.cash)+'</strong><p>Доступный баланс</p></div><div class="duo-grant"><small>ТОЛЬКО В БЕТЕ</small><h3>Пополнить счёт</h3><p>Дядя Миша одобрил беспроцентный грант. Сколько раз нажмёшь, столько раз и получишь.</p>'+btn('+ 100 000 ₽',()=>{s.cash+=100000;record('Бета-банк',100000);note('Бета-банк · +100 000 ₽');sync();openPage('beta')},'primary')+'</div></div>';
 case 'ads':return s.stage===1?listings():rentals();
 case 'store':return store();
 case 'maps':return garageMap();
 case 'hh':return recruitment();
 case 'shop':return storefront();
 case 'tax':return '<article class="duo-receipt"><small>СЧЁТ · ГСК «РЖАВЫЙ БОЛТ»</small><hr><p>К оплате</p><strong>'+rub(s.tax)+'</strong><p>Уплачено '+rub(s.paid)+'</p><p>Сегодня заработано '+rub(s.daily)+'</p><p>В полночь · 8% выручки за день</p><p>Прогноз '+rub(taxEstimate())+'</p>'+(s.lastBill?'<p>День '+s.lastBill.day+' · начислено '+rub(s.lastBill.amount)+'</p>':'')+'<hr>'+
 btn('<span>Автооплата</span><span class="duo-switch'+(s.auto?' on':'')+'">'+(s.auto?'Вкл.':'Выкл.')+'</span>',()=>{s.auto=!s.auto;save();openPage(id)},'row duo-autopay')+
 (s.tax?btn('Оплатить',()=>{payTax();openPage(id)},'primary'):'')+'</article>';
 default:return chat(id)
 }
}
function openPage(id){
 releaseMouse();if($('veil').hidden)back=false;page=id;keys.clear();drag=false;handlers=[];$('veil').hidden=false;$('hud').hidden=true;sheet.className='';delete sheet.dataset.duo;sheet.removeAttribute('role');sheet.removeAttribute('aria-modal');sheet.removeAttribute('aria-label');
 if(id==='intro'){
 sheet.innerHTML='<small>ГСК «РЖАВЫЙ БОЛТ»　/　3D ДЕМО</small><h1>ГАРАЖНЫЙ<br><b>МАГНАТ</b></h1><p>Полгода на складе. В кармане 50 000 ₽. Хватит таскать чужие коробки. Сниму гараж и открою детейлинг.</p><form>Как тебя зовут?<input id="name" maxlength="18" autocomplete="off" placeholder="Введите имя"><button class="primary">Начать поиск помещения →</button></form>';
 $('name').focus();sheet.querySelector('form').onsubmit=e=>{e.preventDefault();s.name=$('name').value.trim()||'Игрок';s.stage=1;save();openPage('ads')};return
 }
 if(id==='clean'||id==='ready'){
 sheet.innerHTML=id==='clean'?'<small>УБОРКА · 5 ИЗ 5</small><h2>Открыть детейлинг?</h2><p>Осталось купить оборудование через приложение «Склад».</p>'+go('Открыть Склад · 22 000 ₽','store','primary'):'<h2>Детейлинг открыт!</h2><p>Прими клиента у ворот. На телефоне проводи пальцем по машине. Обойди кузов, нанеси пену и смой её водой. Крыша видна сбоку. На компьютере используй E и левую кнопку мыши. Esc вернёт курсор.</p>'+btn('В гараж',closePage,'primary');return
 }
 if(['nail','mix'].includes(id)){sheet.innerHTML=serviceUI(id);return}
 renderPhone(id)
}
let wide=false,back=false;
const duoMeta={
 stats:['ОТЧЁТЫ','Доходы от заказов и расходы'],
 home:['ГСК «РЖАВЫЙ БОЛТ»','Рабочий экран телефона'],
 beta:['ФИНАНСЫ','Тестовый счёт гаража'],
 ads:['АРЕНДА','Гаражи и переписка'],
 store:['ИНВЕНТАРЬ','Оборудование и расходники'],
 hh:['КОМАНДА','Сотрудники для твоего гаража'],
 maps:['КАРТА И ОТЗЫВЫ','Как гости оценивают твой гараж'],
 shop:['МАРКЕТПЛЕЙС','Улучшения для бокса'],
 tax:['ИГРОВЫЕ ПЛАТЕЖИ','Начисления за время работы']
};
function animateDuo(){
 if(!sheet.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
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
 const app=typeof id==='number'?'ads':id;
 const title=typeof id==='number'?getListingsData()[id].owner:apps.find(a=>a[0]===id)?.[1]||'Мой гараж';
 const [kicker,sub]=duoMeta[app]||duoMeta.home;
 const split=app==='ads'&&s.stage===1;
 sheet.className='phone duo duo-'+app+(wide?' wide':'')+(back?' duo-back':'');
 sheet.dataset.duo=wide?'wide':'compact';
 sheet.setAttribute('role','dialog');
 sheet.setAttribute('aria-modal','true');
 sheet.setAttribute('aria-label',title);
 const fold=duoControl(wide?'Сложить':'Развернуть','M3 5h18v14H3zM12 5v14',foldPhone,'duo-fold');
 const flip=!wide?duoControl(back?'К экрану':'Повернуть','M20 7v5h-5M20 12a8 8 0 1 0-2 5',flipPhone,'duo-flip'):'';
 if(back){sheet.innerHTML='<div class="duo-rear"><div class="duo-lenses"><i></i><i></i><i></i></div><b>DUO</b><div class="duo-rear-tools">'+flip+fold+'</div></div>';return}
 let t=Math.floor(s.clock)%1440;
 const time=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
 const controls='<div class="duo-controls">'+
 (id!=='ads'&&s.stage===1?duoControl('К объявлениям','M14 6 8 12l6 6',()=>openPage('ads')):'')+
 (s.stage>=2&&id!=='home'?duoControl('Домой','M4 11l8-6 8 6v9h-5v-6H9v6H4z',()=>openPage('home')):'')+fold+flip+
 (s.stage>=2?duoControl('Убрать телефон','M6 6l12 12M18 6 6 18',closePage):'')+'</div>';
 const rail='<aside class="duo-rail" aria-label="Статус и управление справа">'+(!wide?'<span class="duo-camera" aria-hidden="true"></span>':'')+
 '<div class="duo-status"><b>'+time+'</b><span>5G</span>'+duoIcon('M4 10a12 12 0 0 1 16 0M7 13a7 7 0 0 1 10 0M10 16a3 3 0 0 1 4 0M12 19h.01')+
 duoIcon('M4 7h15v10H4zM21 10v4M7 10h8v4H7z')+'</div>'+controls+'<span class="duo-gesture" aria-hidden="true"></span></aside>';
 const head='<header class="duo-head"><small>'+kicker+'</small><h2>'+title+'</h2><p>'+sub+'</p></header>';
 const adPanel=split?'<aside class="duo-listings" aria-label="Объявления">'+listings(typeof id==='number'?id:null)+'</aside>':'';
 const mainContent=split&&id==='ads'?'<p class="duo-ad-prompt">Любой вариант доступен сразу. Выбери гараж и напиши владельцу.</p>':appBody(id);
 sheet.innerHTML='<div class="duo-screen"><div class="duo-content'+(split?' duo-ad-content':'')+(split&&id==='ads'?' duo-ad-index':'')+'">'+head+
 '<div class="duo-view">'+adPanel+'<main class="duo-main">'+mainContent+'</main></div></div>'+rail+'</div>';
}
function startService(i){
 service={paint:'#de367c',done:[],want:Math.floor(Math.random()*4),heat:0,smoke:0};
 openPage(i===1?'nail':'mix')
}
function finish(i,amount,msg){depart(i);earn(amount,msg,i);closePage()}
function serviceUI(id){
 let q=service,out='';
 if(id==='nail'){
 out='<h2>Маникюр · 4 800 ₽</h2><p>«Хочу как у начальницы, только дороже». Выбери лак и покрась все пять ногтей.</p><div id="fingers">'+[85,128,150,134,106].map((h,i)=>btn('<span class="nail" style="background:'+ (q.done[i]||'#fff3ef')+'"></span><style>#fingers button:nth-child('+(i+1)+'){height:'+h+'px}</style>',()=>{
 q.done[i]=q.paint;
 openPage(id)
 },'')).join('')+'</div><div class="palette">'+['#de367c','#8d59ee','#00af9c','#ff795d','#323241'].map(c=>btn('<span style="display:block;width:19px;height:19px;background:'+c+';border-radius:50%;outline:'+(q.paint===c?'3px solid white':'none')+'"></span>',()=>{q.paint=c;openPage(id)},'')).join('')+'</div>'
 if(q.done.filter(Boolean).length===5)out+=btn('Высушить под УФ-лампой',()=>{s.polish--;finish(1,4800,'Ногти огонь. Пока сушила, мне ещё и фары протёрли.')},'primary')
 }else{
 out='<h2>Кальянная</h2><p>'+hookahFlavors[q.want].req+'</p>';
 if(q.pick==null)out+=hookahFlavors.map((v,i)=>btn(v.name,()=>{q.pick=i;openPage(id)})).join('');
 else if(!(q.coals>=3))out+='<p>Переложи три уголька щипцами на чашу.</p>'+[1,2,3].map(n=>btn(q['coal'+n]?'✓ На чаше':'◈  Уголь '+n,()=>{if(!q['coal'+n]){q['coal'+n]=true;q.coals=(q.coals||0)+1;openPage(id)}})).join('')
 else out+='<b>'+hookahFlavors[q.pick].name+'</b><p>Прогрев · цель 65–95%</p><progress max="100" value="'+q.heat+'"></progress>'+btn('Раздуть угли · '+q.heat+'%',()=>{q.heat+=18;if(q.heat>95){q.heat=25;toast('Перегрев! Сброс до 25%')}openPage(id)})+(q.smoke===100?btn('Подать гостю',()=>{s.coals--;finish(2,q.pick===q.want?6500:4200,q.pick===q.want?'Микс шикарный. Аромат шин в подарок.':'Вкус перепутали!')},'primary'):q.heat>=65?btn('Раскурить · '+q.smoke+'%',()=>{
 q.smoke+=35;if(q.smoke>=100)q.smoke=100;openPage(id)
 },'primary'):'')
 }
 return out+btn('Отойти',closePage)
}
sync();if(s.stage<2)openPage(s.stage?'ads':'intro');else closePage();
requestAnimationFrame(frame);
