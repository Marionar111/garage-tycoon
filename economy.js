'use strict';
// Amounts and deadlines are in game currency and absolute game minutes.
const dayNumber=()=>1+Math.floor(s.clock/1440);
const amountDue=n=>Math.round(n*1.12);
const prices={rent:[15000,47500,115000],staff:[26500,42000,51000]};
const repGate=[0,7,30];
const hasRep=i=>s.jobs>=repGate[i];
const untilDue=()=>Math.max(0,Math.ceil(s.loan.due-s.clock));
function termText(){
 const m=untilDue();
 return Math.floor(m/1440)+' д '+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
}
const loanAmounts=[15000,35000,60000];
function issueLoan(n){
 if(s.loan||s.failed||s.stage<4||!loanAmounts.includes(n))return;
 s.loan={principal:n,due:s.clock+3*1440,left:amountDue(n),warning:0};
 s.cash+=n;record('Кредит',n);note('Банк · получено '+rub(n));sync();openPage('bank')
}
function payLoan(n){
 if(!s.loan||s.failed||n>s.cash||n<=0||n>s.loan.left)return;
 s.cash-=n;s.loan.left-=n;record('Платёж по кредиту',-n);
 if(!s.loan.left){s.stats.interest=(s.stats.interest||0)+amountDue(s.loan.principal)-s.loan.principal;s.loan=null;note('Кредит погашен')}
 sync();if(!play())openPage('bank')
}
function bankTick(){
 if(!s.loan||s.failed)return;
 const m=untilDue();
 if(!m){
  if(s.cash>=s.loan.left){payLoan(s.loan.left);return}
  s.failed=true;save();openPage('failed');return
 }
 const warning=m<=60?3:m<=360?2:m<=1440?1:0;
 if(warning>s.loan.warning){s.loan.warning=warning;note('Банк · осталось '+termText()+' · '+rub(s.loan.left));save()}
}
// A local testing switch only. There is no shared bank or server account.
const testBank=document.documentElement.dataset?.bank==='test'||/(?:^|[?&])test=1(?:&|$)/.test(location.search||'');
function testCredit(){
 if(!testBank||s.failed||page!=='bank')return;
 s.cash+=100000;record('Тестовое пополнение',100000);
 note('Тестовое пополнение · +100 000 ₽');sync();openPage('bank')
}
function loanPanel(n=0){
 const l=s.loan;
 if(!n||l||s.stage<4){
  const cash=testBank?btn('+100 000 ₽<small>Тестовое пополнение</small>',testCredit,'row testMoney'):'';
  let credit;
  if(l){
   credit='<article class="duo-grant"><small>К погашению</small><h2>'+rub(l.left)+'</h2><progress max="'+amountDue(l.principal)+'" value="'+(amountDue(l.principal)-l.left)+'"></progress><p>До списания · '+termText()+'</p>'+
    (s.cash>=l.left?btn('Погасить полностью',()=>payLoan(l.left),'primary'):'')+
    (l.left>5000&&s.cash>=5000?btn('Внести 5 000 ₽',()=>payLoan(5000)):'')+
    '<p>Новый кредит доступен после погашения текущего.</p><p>В срок банк спишет остаток. Если денег не хватит, бизнес обанкротится и игра закончится.</p></article>'
  }else if(s.stage<4){
   credit='<p>Сначала открой детейлинг.</p>'
  }else{
   credit='<div class="loanChoices">'+loanAmounts.map(v=>btn(rub(v),()=>{loanOffer=v;openPage('offer')},'loanAmount')).join('')+'</div><p>3 игровых дня · переплата 12% за весь срок</p>'
  }
  return accountCard()+cash+'<h3>Кредит на развитие</h3>'+credit+
   '<div class="moneyRows">'+btn('<span>Налог</span><b>'+rub(s.tax)+' ›</b>',()=>openPage('tax'),'cashLine')+'</div>'
 }
 return '<article class="duo-grant"><small>Условия кредита</small><h2>'+rub(n)+'</h2><p>Вернуть '+rub(amountDue(n))+' · 3 игровых дня · переплата 12% за весь срок</p><p>В срок банк спишет остаток. Если денег не хватит, бизнес обанкротится и игра закончится.</p>'+btn('Подтвердить кредит',()=>issueLoan(n),'primary')+go('Отмена','bank')+'</article>'
}
let loanOffer=0;
function goalText(){
 if(s.atHome)return words('Квартира · к двери, чтобы вернуться','Home · go to the door to return');
 if(s.duel)return scoreLine()+' · ← Баскетбол';
 if(s.stage===2||s.sweep||s.emptyGym||s.drifts.length)return cleanupText();
 const priority=yardGoal();if(priority)return priority;
 const msg=shippingGoal();if(msg)return msg;
 if(s.stage===4&&!s.jobs&&s.pending)return 'Бокс №1 · '+phaseNames[phase];
 const goal=['','','Уборка '+s.clean.length+'/5 · подойди к жёлтым меткам','Склад → оборудование · 22 000 ₽',
 s.jobs?'Объявы → бокс №2 · '+Math.min(s.jobs,7)+'/7 · '+rub(prices.rent[1]):'Бокс №1 · прими первую машину у ворот',
 'Склад → маникюрный стол · 21 000 ₽','Склад → кальянная · 32 000 ₽',
 'Объявы → бокс №3 · '+Math.min(s.jobs,30)+'/30 · '+rub(prices.rent[2]),
 !club.open?'Объявы → бокс №4 · ПК-клуб':!s.won?finishGoal34():'Свободная игра · побей рекорд дня'][s.stage];
 return goal
}
function guide(){
 const pages=[
 'Напиши владельцу в Объявах. На первый взнос и оборудование понадобится 37 000 ₽. Ищи бокс до 20 тысяч.',
 words('От остановки иди по мини-карте. Открой ворота и выброси пакет у баков слева от бокса №1 клавишей E. Мусор собирай левой кнопкой мыши. На телефоне нажимай кнопку действия.','Follow the map from the bus stop. Press E for doors and bins left of unit 1. Left-click to collect litter. On mobile tap the action button.'),
 'Купи оборудование на Складе. Принимай машины у ворот первого бокса.',
 'Держи ЛКМ на пятнах или веди пальцем по машине. Обойди кузов. Крыша видна сбоку. На полную мойку нужно 2,4 л пены.',
 'После первого заказа загляни в Чаты. Вывески теперь на Складе. Инвентарь открывается клавишей I или кнопкой с коробкой.',
 'Пока клиент выезжает, запиши следующую машину у ворот. Она приедет без лишнего ожидания.',
 'После трёх заказов можно нанять мойщика. После семи арендуй второй бокс в Объявах. Сначала открой маникюр, затем кальянную.',
 words('После 30 заказов арендуй зал. Убери мусор, покрась стены, купи 7 батутов за 28 000 ₽ на Складе и открой запись.','After 30 jobs rent the studio, clean up, paint three walls, buy seven trampolines for ₽28,000 in Storage and open registration.'),
 'После джампинга арендуй бокс №4 в Объявах. Купи ПК и запускай сеансы в приложении клуба или найми администратора.',
 words('Покупай квартиры в «Объявах». На остановке напротив ПК-клуба нажми E и выбери адрес. Для обратной поездки нажми E у двери квартиры.','Buy apartments in Listings. Press E at the stop opposite the PC club to choose a home. Press E at your front door to return.'),
 'Саня предлагает 3–10 л пены в чатах. Ответь ему, чтобы получить доставку.',
 'ЗОНЗОН · заказы идут 25 секунд игрового времени. Дождись уведомления. Забери коробку в ПВЗ 05 или закажи доставку внизу ЗОНЗОН.',
 'На Складе доступны три набора отделки. Для финала полностью оснасти ПК-клуб, установи все 14 улучшений и проведи три оплаченных занятия. После награды игра продолжается.',
 words('Сначала наведи точку на центр кольца. Зажми ЛКМ, E или кнопку броска. Направление зафиксируется. Отпусти на зелёной отметке. Сила меняется при каждом броске.','Aim the dot at the center of the hoop. Hold click, E or the shoot button to lock aim. Release on green. Power changes each throw.'),
 'В полночь приходит налог 8%. Кредит возвращается автоматически через три игровых дня. Нехватка денег в этот момент означает проигрыш.',
 words('В HouseShop выбери модель и подтверди покупку нажатием на цену. Стулья и лампы можно брать по четыре, столы по два. Новые вещи попадают в запас. Вещи в запасе можно перевезти в другую квартиру, кроме старой мебели.','In HouseShop, tap a price and confirm. Buy up to four of each chair or lamp and two of each table. New pieces go into storage. Stored purchases travel between homes. Worn furniture stays behind.'),
 words('Дома нажми H или «Планировщик» в HouseShop. Выбери комнату, обои, пол и дверь. Перетаскивай мебель, поворачивай на 90° кнопкой или клавишей R. Синяя точка — ты. Ковёр можно убрать в запас или переложить со стены на пол. Оставь путь к двери и ванной.','At home press H or tap Room planner in HouseShop. Choose a room, wallpaper, floor and door. Drag items and rotate using R or the rotate button. The blue dot is you. Store the rug or move it from the wall to the floor. Keep the exit and bathroom accessible.')
 ,words('Для тонировки зажми ЛКМ или палец на стекле, затем проведи по всем пузырькам. Задняя полусфера — три стекла, полная тонировка — шесть. Пена не нужна.','For tinting, smooth the film on both rear side windows and the rear windshield. No foam needed.'),
 words('В приложении клуба нажми «Настроить» у нужного ПК. Два уровня видеокарты и периферии повышают тариф. Апгрейды для финала не обязательны.','Tap Configure on a PC. Two levels of GPU and gear upgrades boost rates. They are optional for completion.'),
 words('С 22:00 до 07:00 подойди к дивану или кровати, чтобы поспать до утра. Сотрудники принесут половину выручки. На домашнем ПК открой браузер, плеер или аркаду.','From 22:00 to 07:00 use a sofa or bed to sleep until morning at half revenue. Try the browser, music or arcade on the home PC.'),
 words('В настройках телефона меняются чувствительность камеры, размер и сторона стика. Там же можно скачать копию прогресса.','Phone settings include camera sensitivity, joystick size and side, and save export.')
 ];
 pages.push(words('Быстрый заказ своими руками приносит около 10% чаевых. В маникюре повтори рисунок за 52 секунды, в кальянной подай нужный вкус за 24. В ПК-клубе запусти сеанс за 5 секунд. В детейлинге время зависит от работ. Отсчёт начинается, когда клиент готов.','Earn about 10% in tips for quick manual service. Match the nail design within 52 seconds or serve the requested blend within 24. Start a PC session within 5 seconds. Car deadlines vary by job. Timing starts when the customer is ready.'))
 const groups=[
  ['ads','Первые шаги','First steps',0,[0,1,2]],
  ['store','Детейлинг','Detailing',2,[3,4,5,17,21]],
  ['hh','Новые гаражи','Expansion',6,[6,7,8,18]],
  ['house','Квартира и мебель','Home and furniture',22,[9,15,16,19]],
  ['shop','Покупки и посылки','Orders and parcels',14,[10,11,12]],
  ['tax','Отдых и счета','Leisure and bills',15,[13,14,20]]
 ]
 const controls=words('Ходить|Действие|Телефон|Инвентарь|Прыжок|Расстановка дома','Move|Interact|Phone|Inventory|Jump|Arrange furniture').split('|')
 const keys=['WASD','E','T','I','Space','H'].map((k,i)=>'<div><kbd>'+k+'</kbd>'+controls[i]+'</div>').join('')
 return '<div class="guide30"><header><small>'+words('Помощь','Help')+'</small><h2>'+words('С чего начать?','Where to start?')+'</h2><strong>'+goalText()+'</strong></header>'+
 reviewLessons31()+'<details><summary>'+duoIcon('M2 5h20v14H2zM5 9h1m3 0h1m3 0h1m3 0h1M7 15h10')+words('Управление','Controls')+'</summary><section>'+keys+'</section><p>'+words('Слева на экране — движение, справа — обзор. Для действий нажимай подсказку. Свайп вбок на главном экране листает приложения.','Move on the left, look around on the right. Tap the prompt to interact. Swipe across the home screen to switch pages.')+'</p></details>'+
 groups.map(([id,ru,en,img,steps])=>'<details name="help30"><summary>'+appIcon([id,words(ru,en)])+'</summary><img loading="lazy" src="guide/'+img+'.jpg" alt=""><ol>'+steps.map(i=>'<li>'+pages[i]+'</li>').join('')+'</ol></details>').join('')+'</div>'
}

function accountCard(){
 return '<section class="account"><div><b>BOLT / BUSINESS</b><span>•• 2040</span></div><small>Доступный баланс</small><strong>'+rub(s.cash)+'</strong><div><span data-player>'+escapeHTML(s.name)+'</span></div></section>'
}
function statement(){
 return '<h3>Последние операции</h3><section class="moneyRows">'+(s.stats.log.map(r=>'<div class="cashLine"><span>'+escapeHTML(r.label)+'<small>День '+r.day+'</small></span><b class="'+(r.value>0?'plus':'')+'">'+(r.value>0?'+':'')+rub(r.value)+'</b></div>').join('')||'<div class="cashLine">Нет операций</div>')+'</section>'
}
function taxPanel(){
 const bill=s.lastBill;
 const line=(k,v)=>'<div class="cashLine"><span>'+k+'</span><b>'+v+'</b></div>';
 return '<section class="taxBalance"><small>Налог • 8%</small><strong>'+rub(s.tax)+'</strong><span>'+(s.tax?'К оплате':'✓ Задолженности нет')+'</span>'+
 (s.tax?btn('Оплатить '+rub(s.tax),()=>{payTax();openPage('tax')},'primary'):'')+'</section>'+
 '<section class="moneyRows">'+btn('<span>Автооплата<small>В полночь · 8% выручки за день</small></span><span class="duo-switch'+(s.auto?' on':'')+'">'+(s.auto?'Вкл.':'Выкл.')+'</span>',()=>{s.auto=!s.auto;save();openPage('tax')},'cashLine duo-autopay')+
 line(words('Пропуски','Missed payments'),(s.missedTax||0)+'/5')+line(words('Пеня за день','Daily fee'),rub(bill?.fee||0))+
 line('Уплачено',rub(s.paid))+'</section><h3>День '+dayNumber()+'</h3><section class="moneyRows">'+line('Сегодня заработано',rub(s.daily))+line('Прогноз',rub(taxEstimate()))+
 '<p>'+words('На оплату есть сутки. С 3-го пропуска пеня 5% в день. На 5-й спишут весь баланс. Если его не хватит, заберут последний арендованный бокс. Потеря единственного бокса завершит игру.','One day to pay. From day 3 overdue, 5% daily. On day 5, your entire balance is seized. A shortfall costs your latest unit. Losing your only unit ends the game.')+'</p>'+
 (bill?line('День '+bill.day+' · начислено',rub(bill.amount)):'')+'</section>'+btn('Банк · '+rub(s.cash)+' ›',()=>openPage('bank'))
}

// A bill issued at midnight has a full day to be paid before it becomes overdue.
function resetArrears27(){
 s.missedTax=0;s.nextDemand=0;s.taxUnread=false
}
function taxMessage27(text){
 s.taxMail??=[];s.taxMail.push({text,at:s.clock});s.taxMail=s.taxMail.slice(-12);s.taxUnread=true;
 note(words('Налоговая · ','Tax office · ')+text)
}
function demand27(){
 if(!s.tax||s.missedTax<3||s.failed||s.clock<s.nextDemand)return;
 s.nextDemand=s.clock+360;
 taxMessage27(words('Оплатите налог ','Pay your tax bill of ')+rub(s.tax)+words('. Просрочка ','. Overdue ')+s.missedTax+'/5');save()
}
function taxRow27(){
 const m=s.taxMail?.at(-1);if(!m)return '';
 return go('<span class="avatar21">₽</span><span><strong>'+words('Налоговая','Tax office')+'</strong><time>'+msgTime(m.at)+'</time><span>'+escapeHTML(m.text)+'</span>'+(s.taxUnread?'<b>1</b>':'')+'</span>','revenue','contact21'+(s.taxUnread?' unread':''))
}
function taxThread27(){
 s.taxUnread=false;save();
 return '<section class="foamChat"><header>'+go('‹','chat','back21')+'<strong>'+words('Налоговая','Tax office')+'</strong></header><div class="messages21">'+(s.taxMail||[]).map(m=>'<div class="msg21">'+escapeHTML(m.text)+'<time>'+words('День ','Day ')+(1+Math.floor(m.at/1440))+' · '+msgTime(m.at)+'</time></div>').join('')+'</div>'+go(words('К начислениям','Tax details'),'tax','primary')+'</section>'
}
function retire27(g){
 g.hero.visible=false;g.mode=g.state=null;g.walk=[];g.work=0;g.party=[];
 if(talking.delete(g))g.bubble.sprite.visible=false
}
function seize27(){
 const debt=s.tax,cash=s.cash;
 s.cash=0;s.tax=0;s.paid+=cash;s.stats.taxes+=cash;record(words('Взыскание','Collection'),-cash);resetArrears27();
 const message=words('Списано ','Collected ')+rub(cash);
 if(cash>=debt){taxMessage27(message);return}
 const room=club.open?3:s.stage>=8?2:s.stage>=5?1:0;
 if(!room){
  s.failed=s.taxLoss=true;save();openPage('failed');return
 }
 // Leases unlock in order. Removing the latest one preserves the earlier businesses.
 if(room===3){
  Object.assign(club,{open:false,admin:false,pcs:0,snacks:false,vip:false,console:false,next:4});
  club.gear.forEach(g=>g.fill(0));club.sessions.fill(null);club.faults.fill(null);
  [...clubGuests,...companions.slice(2),host].forEach(retire27)
 }else if(room===2){
  s.stage=7;s.coach381=s.coachOff381=coach381.hero.visible=false;s.emptyGym=false;s.nextGroup=0;lesson.mode='idle';lesson.cue=null;
  bounce.v=bounce.y=0;dancers.forEach(retire27);syncDanceAudio()
 }else{
  s.stage=4;s.nailStaff=s.barStaff=false;
  [...guests.slice(1),...crew.slice(1),...companions.slice(0,2)].forEach(retire27);
  service={}
 }
 if(s.sweep?.room===room){s.sweep=null;s.lockedUnit=null}
 s.drifts=s.drifts.filter(i=>Math.floor(i/2)!==room);
 if(dig&&Math.floor(dig.i/2)===room){dig=null;spade.visible=false}
 mount27(room,'');
 if(Math.abs(s.x-fronts[room])<6&&s.z<2.8){s.x=fronts[room];s.z=4;s.yaw=0}
 taxMessage27(message+words('. Изъят бокс №','. Repossessed unit ')+(room+1)+words('. Долг погашен.','. Debt settled.'))
}
function bill27(day){
 const amount=taxEstimate(),old=s.tax;
 s.recordDay=Math.max(s.recordDay||0,s.daily);
 s.lastBill={day,amount,sales:s.daily,fee:0};s.daily=0;s.tax+=amount;
 if(!s.tax)return resetArrears27();
 if(s.auto&&s.cash>=s.tax)return payTax();
 s.missedTax=old?(s.missedTax||0)+1:0;
 if(s.missedTax>=3){
  const fee=Math.round(old*.05);
  s.lastBill.fee=fee;s.tax+=fee;s.nextDemand=0;
  if(s.missedTax>=5)return seize27();
  demand27()
 }else note(words('Налог · ','Tax · ')+rub(s.tax)+(s.missedTax?words(' · пропуски ',' · missed ')+s.missedTax+'/5':''))
}
