'use strict';
const yardCameraIcon='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/></svg>';
function emblem(id){
 return '<svg viewBox="0 0 48 48" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+emblems[id]+'"/></svg>'
}
function portrait(card){
 const i=storyCards.indexOf(card);
 const skin=['#ed9867','#f09463','#fcb78a','#d4805e','#f2bb94','#e29a76'][i];
 const hair=['#614336','#4c281d','#f69f49','#532f37','#ded4da','#1c1936'][i];
 const glasses='<g stroke="#26233c" stroke-width="1.8" fill="none"><circle cx="30" cy="36" r="7"/><circle cx="47" cy="36" r="7"/><path d="M37 35h3"/></g>';
 const style=[
  '<path fill="#50362f" d="M14 31v-9q1-16 21-16t22 19H22l-4 9Z"/><path fill="#ce8246" d="M20 21q16-5 41 1l4 4H26Z"/><path fill="#644035" d="M38 43q7-4 16 6-7 2-16-2-6 5-15 2 7-10 15-6"/>',
  '<path d="M14 28Q12 6 36 6q19 0 22 21" fill="#dc482b"/><path d="M14 22q20-6 46 0v7q-20-4-46 1Z" fill="#ff9546"/><path stroke="white" stroke-width="3" d="M38 24h8"/>',
  '<path d="M14 38Q8 10 34 8q28-2 26 33L49 23Q31 34 20 24l-4 15Z" fill="'+hair+'"/><path d="M17 17Q35-2 55 18L41 9l-7 8Z" fill="#fc598b"/><path d="M21 21h7" stroke="white" stroke-width="3"/>',
  '<circle cx="27" cy="11" r="11" fill="'+hair+'"/><path d="M14 37Q8 16 23 12 50 0 60 33L41 26Q25 23 14 37" fill="'+hair+'"/><circle fill="#ffcf60" cx="19" cy="42" r="4"/>',
  '<path d="M14 41Q2 26 18 18 25 0 42 11 62 8 61 34L44 24Q22 36 21 24Z" fill="'+hair+'"/>'+glasses+'<circle cx="18" cy="41" r="3" fill="white"/>',
  '<path fill="'+hair+'" d="M16 33Q4 8 29 9l-4-6q26 0 31 16l8-5-7 17-11-8-4 6-5-5Z"/><path d="M14 34C11 1 61-1 59 34" stroke="#6162fd" fill="none" stroke-width="6"/><rect x="10" y="28" width="12" height="19" rx="4" fill="#35327c"/><path d="M16 45q0 10 15 9" fill="none" stroke="#303150" stroke-width="2"/>'
 ][i];
 return '<svg class="faceD" viewBox="0 0 72 72" aria-hidden="true"><rect width="72" height="72" fill="'+card.color+'"/><path d="M11 53V28a24 20 0 0 1 48 0v25Z" fill="'+hair+'"/><path fill="'+card.base+'" d="M4 75q0-22 32-22t32 22Z"/><rect x="29" y="44" width="15" height="16" rx="6" fill="'+skin+'"/><circle cx="18" cy="36" r="6" fill="'+skin+'"/><rect x="18" y="15" width="39" height="40" rx="18" fill="'+skin+'"/><path d="M35 44q4 5 9 0" fill="none" stroke="#642e35" stroke-width="2" stroke-linecap="round"/><path d="m39 35 3 6h-5" fill="#b94d39"/><path stroke="#321e26" stroke-width="1.9" d="m26 31 7-1m11 0 6 1"/><path stroke="#221928" stroke-width="3" stroke-linecap="round" d="M30 35v2m17-2v2"/>'+style+'<path d="m22 56 19 14 10-13" fill="none" stroke="'+card.color+'" stroke-width="3"/></svg>'
}

function panelIcon30(path){
 return '<span class="icon30" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg></span>'
}
function orderHead30(kind,stamp,title,icon,request){
 return '<header>'+kind+'<i>'+stamp+'</i></header><h2>'+title+'</h2><div class="request30">'+panelIcon30(icon)+'<p>'+request+'</p></div>'
}
function firstJobPanel(){
 const car='M6 17 10 8h20l4 9 2 4v9H4v-9Zm0 0h28M7 30v4h5v-4m16 0v4h5v-4M9 23h5m12 0h5';
 const choice=(n,label,quick)=>btn('<kbd>'+n+'</kbd>'+label+'<b>'+rub(introPrice(quick))+'</b>',()=>chooseFirstJob(quick),quick?'paperStart primary':'paperStart');
 return orderHead30(words('ДЕТЕЙЛИНГ','DETAILING')+'　/　01',words('ВАЗ–2106','VAZ–2106'),words('Заказ дяди Миши','Uncle Misha’s order'),car,
  words('Фары тряпкой протёр. Теперь у меня два матовых солнца. Спасай!','I wiped the headlights with a rag. Now I’ve got two foggy suns. Help!'))+
  choice(1,words('Полировка фар','Polish headlights'),true)+choice(2,words('Полная мойка','Full car wash'),false)
}
function giftSign(c,i=0){
 return '<div class="miniSign" style="--metal:'+c.base+';--ink:'+c.color+'">'+emblem(c.id)+'<strong>'+tr(c.theme)+'</strong><span>0'+(i+1)+'</span></div>'
}
function signPage(){
 const available=i=>ownsFront(i*2)&&s.sweep?.room!==i;
 if(!available(signRoom))signRoom=0;
 const tabs='<div class="pills">'+[...names,'ПК-клуб'].map((name,i)=>available(i)?btn('0'+(i+1)+' · '+tr(name),()=>{signRoom=i;showStore('signs')},signRoom===i?'chosen':''):'').join('')+'</div>';
 const unlocked=storyDone(megaSign);
 const cards=unlocked?[megaSign,...storyCards]:storyCards;
 const field='<label class="yardName">'+words('Название на обычных вывесках','Custom name on standard signs')+'<input id="signInput" type="text" maxlength="15" autocomplete="off" placeholder="По умолчанию" value="'+escapeHTML(title27(signRoom)||'').replaceAll('"','&quot;')+'"></label>';
 return tabs+field+
 '<div class="signShop">'+cards.map(c=>{
  const active=theme27(signRoom)===c.id,owned=storyDone(c);
  const label=owned?(active?words('✓ Установлено','✓ Installed'):words('Установить','Install')):tr(c.task)+' · '+storyCount(c)+'/'+c.goal;
  const face=giftSign(c,signRoom)+'<span>'+label+'</span>';
  return owned?btn(face,()=>applyName(c.id),active?'fitted':'row'):'<div>'+face+'</div>'
 }).join('')+'</div>'+
 (unlocked?'<p>'+words('«Супер Мега» одна. Перенеси её в нужный бокс для +1 500 ₽ за заказ, занятие или сеанс.','Move the single Super Mega sign for +₽1,500 per job, class or session.')+'</p>':'')+
 (theme27(signRoom)?btn('Вернуть заводскую',()=>applyName('')):'')+
 (district.round?btn('Завершить «Три точки»',stopRound):btn('Начать «Три точки»',startRound))
}
function mishaText(){
 return s.misha.lamps?words('Спасибо! Фары теперь блестят. Буду рекомендовать тебя друзьям!','Thanks! The headlights shine now. I’ll recommend you to my friends!'):
 words('Спасибо! Машина теперь блестит. Буду рекомендовать тебя друзьям!','Thanks! The car shines now. I’ll recommend you to my friends!')
}
const mishaAvatar=()=>'<span class="avatar21 misha23">'+portrait(storyCards[0])+'</span>';
function mishaRow(){
 const m=s.misha;
 if(!m)return '';
 return go(mishaAvatar()+'<span><strong>'+words('Дядя Миша','Uncle Misha')+'</strong><time>'+msgTime(m.at)+'</time><span>'+mishaText()+'</span>'+(m.read?'':'<b>1</b>')+'</span>','misha','contact21'+(m.read?'':' unread'))
}
function mishaThread(){
 if(!s.misha)return messenger();
 s.misha.read=true;save();
 return '<section class="foamChat"><header>'+go('‹','chat','back21')+mishaAvatar()+'<strong>'+words('Дядя Миша','Uncle Misha')+'</strong></header><div class="messages21"><center>'+words('День ','Day ')+(1+Math.floor(s.misha.at/1440))+'</center><div class="msg21">'+mishaText()+'<time>'+msgTime(s.misha.at)+'</time></div></div></section>'
}
