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
 if(s.duel)return scoreLine()+' · ← Баскетбол';
 if(s.stage===2||s.sweep||s.emptyGym||s.drifts.length)return cleanupText();
 const priority=yardGoal();if(priority)return priority;
 const msg=shippingGoal();if(msg)return msg;
 if(s.stage===4&&!s.jobs&&s.pending)return 'Бокс №1 · '+phaseNames[phase];
 const goal=['','','Уборка '+s.clean.length+'/5 · подойди к жёлтым меткам','Склад → оборудование · 22 000 ₽',
 s.jobs?'Объявы → бокс №2 · '+Math.min(s.jobs,7)+'/7 · '+rub(prices.rent[1]):'Бокс №1 · прими первую машину у ворот',
 'Склад → маникюрный стол · 21 000 ₽','Склад → кальянная · 32 000 ₽',
 'Объявы → бокс №3 · '+Math.min(s.jobs,30)+'/30 · '+rub(prices.rent[2]),
 !club.open?'Объявы → бокс №4 · ПК-клуб':s.jobs<60?'Цель района · '+s.jobs+'/60 заказов':'Все боксы открыты · побей рекорд дня'][s.stage];
 return goal
}
function guide(){
 const pages=[
 'Напиши владельцу в Объявах. На первый взнос и оборудование понадобится 37 000 ₽. Ищи бокс до 20 тысяч.',
 words('От остановки иди по мини-карте. Нажми E или кнопку действия, чтобы открыть ворота, собрать мусор и выбросить пакет в баки слева от бокса №1.','Follow the map from the bus stop. Press E or tap the action button to open the doors, bag each item and throw the bag in the bins left of unit 1.'),
 'Купи оборудование на Складе. Принимай машины у ворот первого бокса.',
 'Держи ЛКМ на пятнах или веди пальцем по машине. Обойди кузов. Крыша видна сбоку. На полную мойку нужно 2,4 л пены.',
 'После первого заказа загляни в Чаты. Вывески теперь на Складе. Инвентарь открывается клавишей I или кнопкой с коробкой.',
 'Пока клиент выезжает, запиши следующую машину у ворот. Она приедет без лишнего ожидания.',
 'После трёх заказов можно нанять мойщика. После семи арендуй второй бокс в Объявах. Сначала открой маникюр, затем кальянную.',
 'После 30 заказов арендуй зал и открой запись. На жёлтом батуте прыгай в такт. Нужно 4 попадания из 16.',
 'После джампинга арендуй бокс №4 в Объявах. Купи ПК и запускай сеансы в приложении клуба или найми администратора.',
 'Саня предлагает 3–10 л пены в чатах. Ответь ему, чтобы получить доставку.',
 'ЗОНЗОН · заказы идут 25 секунд игрового времени. Дождись уведомления. Забери коробку в ПВЗ 05 или закажи доставку внизу ЗОНЗОН.',
 'На Складе доступны три набора отделки. Для финала полностью оснасти ПК-клуб, установи все 14 улучшений и проведи три оплаченных занятия. После награды игра продолжается.',
 'Баскетбол слева от мойки. Возьми мяч, зажми E или кнопку броска и отпусти в зелёной зоне.',
 'В полночь приходит налог 8%. Кредит возвращается автоматически через три игровых дня. Нехватка денег в этот момент означает проигрыш.'
 ];
 return '<article class="duo-person"><small>Текущая цель</small><h3>'+goalText()+'</h3><p>WASD · ходить · E · действие · T · телефон · Esc · курсор · Пробел · прыжок</p><p>На телефоне веди пальцем слева для движения, справа для обзора.</p></article><ol class="guide">'+pages.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
}
function accountCard(){
 return '<section class="account"><div><b>BOLT / BUSINESS</b><span>•• 2040</span></div><small>Доступный баланс</small><strong>'+rub(s.cash)+'</strong><div><span data-player>'+escapeHTML(s.name)+'</span><b>DUO</b></div></section>'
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
 line('Уплачено',rub(s.paid))+'</section><h3>День '+dayNumber()+'</h3><section class="moneyRows">'+line('Сегодня заработано',rub(s.daily))+line('Прогноз',rub(taxEstimate()))+
 (bill?line('День '+bill.day+' · начислено',rub(bill.amount)):'')+'</section>'+btn('Банк · '+rub(s.cash)+' ›',()=>openPage('bank'))
}
