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
 $('veil').hidden=true;$('hud').hidden=false;sheet.innerHTML='';keys.clear();sync()
}
function buy(label,cost,apply,app='store'){
 return btn(label+'<small><b>'+rub(cost)+'</b></small>',()=>{
 if(s.cash<cost)return toast('Не хватает '+rub(cost-s.cash));
 s.cash-=cost;apply();sync();openPage(app)
 })
}
function rent(){
 s.cash-=15000;s.stage=2;closePage();note('Дядя Миша · Метлу верни сторожу.')
}
function listings(){
 return '<p>Гаражи в аренду · 4 объявления</p>'+getListingsData().map((v,i)=>{
 let done=s.chats.includes(i),lock=i===3&&s.chats.length<3;
 return btn(v.title+'<br><b>'+v.price+'</b><small>'+v.owner+' · '+(done?i===3?'Ключи готовы':'Отказ':lock?'Пока вне сети':'Написать →')+'</small>',()=>lock?toast('Сначала напиши трём другим владельцам'):openPage(i))
 }).join('')+'<small>Дядя Миша появится в сети после трёх отказов.</small>'
}
function chat(i){
 let v=getListingsData()[i],done=s.chats.includes(i);
 return '<b>'+v.title+'</b><p>'+v.desc+' '+v.price+'</p><div class="bubble mine">'+v.playerMsg+'</div>'+
 (done?'<div class="bubble">'+v.ownerReply+'</div>'+(i===3?btn('Снять за 15 000 ₽',rent,'primary'):go('Отказ · к объявлениям','ads','primary')):
 btn('Отправить сообщение',()=>{s.chats.push(i);save();openPage(i)},'primary'))
}
const apps=[['beta','Бета-банк','+','#ca6734'],['store','Склад','▦','#167dc6'],['hh','Найм','hh','#e54b44'],['maps','МКарты','М','#239d83'],['shop','ЗОНЗОН','Z','#6556e7'],['tax','Налог','₽','#b67422'],['ads','Объявы','⌂','#c14982']];
function home(){
 return '<b>'+escapeHTML(s.name)+'</b> · '+s.jobs+' заказов'+(wide?'':'<div class="grid">'+apps.map(([id,n,icon,c])=>go('<span style="background:'+c+'">'+icon+'</span>'+n,id,'')).join('')+'</div>')+'<small>УВЕДОМЛЕНИЯ</small>'+
 (s.notes.map(m=>'<div class="row">'+m+'</div>').join('')||'<p>Пока тихо</p>')+btn('Начать заново',reset)
}
function reset(){if(confirm('Начать демо заново?')){localStorage.removeItem(key);onpagehide=null;onblur=null;location.reload()}}
const steps={
 3:['Мойка ВД, пеногенератор и пылесос',22000,'Детейлинг открыт! Принимай первую машину.'],
 4:['Выкупить соседний бокс №2',19000,'Теперь купи стол в разделе «Склад».'],
 5:['Маникюрный стол и УФ-лампа',5500,'Маникюр открыт слева в боксе №2.'],
 6:['Открыть кальянную справа',8500,'Пикми-зал в сборе!'],
 7:['Надстроить этаж · Джампинг 40+',12000,'Лифт слева у входа в детейлинг.']
};
function store(){
 if(s.stage===2)return '<p>Сначала убери весь хлам в гараже.</p>';
 let v=steps[s.stage],out='<small>РАСШИРЕНИЕ</small>';
 if(v)out+=buy(v[0],v[1],()=>{s.stage++;if(s.stage===4)Object.assign(s,{x:0,z:4.7,yaw:0,pitch:-.08});note(v[2])},s.stage===3?'ready':'store');
 else out+='<p>Всё открыто!</p>';
 if(s.stage>=4)out+='<small>РАСХОДНИКИ</small>'+buy('Пена +10 л · осталось '+s.foam+' л',1500,()=>s.foam=+(s.foam+10).toFixed(2));
 if(s.stage>=6)out+=buy('Лаки +12 · осталось '+s.polish,2400,()=>s.polish+=12);
 if(s.stage>=7)out+=buy('Миксы и угли +10 · осталось '+s.coals,2000,()=>s.coals+=10);
 return out
}
function payTax(){if(!s.tax||s.cash<s.tax)return toast('Недостаточно денег');s.cash-=s.tax;s.paid+=s.tax;s.tax=0;note('Налог оплачен');sync()}
function appBody(id){
 switch(id){
 case 'home':return home();
 case 'beta':return '<small>ТОЛЬКО В БЕТЕ</small><h2>'+rub(s.cash)+'</h2><p>Дядя Миша одобрил беспроцентный грант. Сколько раз нажмёшь, столько раз и получишь.</p>'+btn('+ 100 000 ₽',()=>{s.cash+=100000;note('Бета-банк · +100 000 ₽');sync();openPage('beta')},'primary');
 case 'ads':return s.stage===1?listings():'<p>Арендовано · ГСК «Ржавый Болт», 35 м²</p><div class="bubble">Дядя Миша · Ключи у сторожа. Пауки теперь твои.</div>';
 case 'store':return store();
 case 'maps':return '<b>★ '+s.rating.toFixed(1)+' / 5</b><p>Чем выше рейтинг, тем быстрее приходят гости.</p>'+s.reviews.map(m=>'<div class="row">'+m+'</div>').join('');
 case 'hh':return s.stage<4?'Сначала открой детейлинг.':'<p>Мойщиков '+s.workers+' из 2. Сами принимают клиентов и тратят пену. В телефоне время на паузе.</p>'+(s.workers<2?buy('Нанять мойщика',8000+4000*s.workers,()=>s.workers++,'hh'):'Полный штат')+(s.stage>=6?(s.nailStaff?'<p>✓ Мастер маникюра</p>':buy('Нанять мастера маникюра',14500,()=>s.nailStaff=true,'hh')):'')+(s.stage>=7?(s.barStaff?'<p>✓ Кальянщик</p>':buy('Нанять кальянщика',16000,()=>s.barStaff=true,'hh')):'');
 case 'shop':return s.stage<4?'Сначала открой детейлинг.':(s.sofa?'✓ Диван установлен':buy('Диван · больше никаких жалоб',4000,()=>s.sofa=true,'shop'))+(s.neon?'<p>✓ Неон установлен</p>':buy('Неон · +500 ₽ за заказ',6000,()=>s.neon=true,'shop'));
 case 'tax':return '<p>К оплате '+rub(s.tax)+'<br>Уплачено '+rub(s.paid)+'<br>Следующие 1 500 ₽ через '+Math.ceil(s.time)+' с работы</p>'+btn('Автооплата '+(s.auto?'✓':'выкл.'),()=>{s.auto=!s.auto;save();openPage(id)})+(s.tax?btn('Оплатить',()=>{payTax();openPage(id)},'primary'):'');
 default:return chat(id)
 }
}
function openPage(id){
 releaseMouse();page=id;keys.clear();drag=false;handlers=[];$('veil').hidden=false;$('hud').hidden=true;sheet.className='';
 if(id==='intro'){
 sheet.innerHTML='<small>ГСК «РЖАВЫЙ БОЛТ»　/　3D ДЕМО</small><h1>ГАРАЖНЫЙ<br><b>МАГНАТ</b></h1><p>Полгода на складе. В кармане 50 000 ₽. Хватит таскать чужие коробки. Сниму гараж и открою детейлинг.</p><form>Как тебя зовут?<input id="name" maxlength="18" autocomplete="off" placeholder="Введите имя"><button class="primary">Начать поиск помещения →</button></form>';
 $('name').focus();sheet.querySelector('form').onsubmit=e=>{e.preventDefault();s.name=$('name').value.trim()||'Игрок';s.stage=1;save();openPage('ads')};return
 }
 if(id==='clean'||id==='ready'){
 sheet.innerHTML=id==='clean'?'<small>УБОРКА · 5 ИЗ 5</small><h2>Открыть детейлинг?</h2><p>Осталось купить оборудование через приложение «Склад».</p>'+go('Открыть Склад · 22 000 ₽','store','primary'):'<h2>Детейлинг открыт!</h2><p>Нажми E, чтобы принять клиента. Кликни в игру для обзора. Зажми левую кнопку и веди прицел по пятнам или фарам. Esc вернёт курсор. Телефон всегда под рукой — клавиша T.</p>'+btn('В гараж',closePage,'primary');return
 }
 if(['nail','mix','jump'].includes(id)){sheet.innerHTML=serviceUI(id);return}
 renderPhone(id)
}
let wide=false,back=false;
function foldPhone(){
 back=false;wide=!wide;openPage(page);
 let leaf=document.createElement('div');
 leaf.className='leaf';sheet.appendChild(leaf);
 let frames=[{transform:'perspective(900px) rotateY(176deg)'},{transform:'perspective(900px) rotateY(0deg)'}];
 leaf.animate(wide?frames:frames.reverse(),{duration:400,easing:'ease-in-out'}).onfinish=()=>leaf.remove()
}
function flipPhone(){
 back=!back;openPage(page);
 sheet.animate([{transform:'perspective(1000px) rotateY(88deg)'},{transform:'none'}],{duration:360})
}
function renderPhone(id){
 sheet.className='phone'+(wide?' wide':'')+(back?' back':'');
 let title=typeof id==='number'?getListingsData()[id].owner:apps.find(a=>a[0]===id)?.[1]||'Мой гараж';
 let buttons=btn(wide?'Сложить':'Развернуть',foldPhone,'')+(!wide?btn(back?'Экран':'Повернуть',flipPhone,''):'');
 if(back){sheet.innerHTML='<div class="camera"><i></i><i></i><em></em></div><strong>DUO</strong><nav>'+buttons+'</nav>';return}
 let split=wide&&innerWidth>620;
 let side=split?'<aside>'+(s.stage===1?listings():'<small>ПРИЛОЖЕНИЯ</small>'+apps.map(([app,n,icon,c])=>go('<span style="background:'+c+'">'+icon+'</span>'+n,app,app===id?'active':'')).join(''))+'</aside>':'';
 let content=split&&id==='ads'&&s.stage===1?'<h2>Ищем первый гараж</h2><p>Выбери объявление слева и отправь сообщение владельцу.</p>':appBody(id);
 let time=Math.floor(s.clock)%1440;
 sheet.innerHTML='<div class="bar">'+Math.floor(time/60)+':'+String(time%60).padStart(2,'0')+'　5G<i></i><span>'+rub(s.cash)+'</span></div><section>'+side+'<main><h2>'+title+'</h2>'+content+'</main></section><nav>'+buttons+(s.stage===1?(id!=='ads'?go('Назад','ads',''):''):go('Домой','home','')+btn('Убрать',closePage,''))+'</nav>'
}
function startService(i){
 service={paint:'#de367c',done:[],want:Math.floor(Math.random()*4),heat:0,smoke:0};
 openPage(i===1?'nail':'mix')
}
function finish(i,amount,msg){depart(i);earn(amount,msg);closePage()}
function serviceUI(id){
 let q=service,out='';
 if(id==='jump')return '<h2>Джампинг 40+</h2><p>«Тренер, сосед снизу уже прыгает вместе с нами!»</p>'+btn('Прыжок в такт · '+(q.jumps||0)+'/5',()=>{
 if((q.jumps=(q.jumps||0)+1)>=5){q.jumps=0;earn(3200,'Чувствую себя на 39!');closePage()}else openPage(id)
 },'primary')+btn('Выйти',closePage);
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
