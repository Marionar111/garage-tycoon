'use strict';
// Duo's neighbourhood app. The illustrations are inline so the whole app works offline.
icons9.district=['#173f4a','<path fill="#8dfbd6" d="M6 22 28 8l22 14v23H6z"/><path fill="#173f4a" d="M13 25h30v20H13z"/><path stroke="#8dfbd6" stroke-width="2.5" d="M16 30h24m-24 6h24"/><circle cx="42" cy="41" r="10" fill="#ffb951"/><path d="m38 41 3 3 6-7" fill="none" stroke="#1f2c42" stroke-width="2.3"/>'];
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
// A simple, legible street silhouette at widget size, plus a two-tone, numbered sign.
function streetArt(){
 let panes='';
 for(let i=0;i<6;i++)for(let j=0;j<4;j++)panes+='<rect x="'+(111+i*13)+'" y="'+(37+j*14)+'" width="6" height="8" fill="'+(['#ffc76e','#485186','#f5eff9','#21334e'][(j*i+i+j*j)%4])+'"/>';
 return '<svg class="streetArt" viewBox="0 0 210 110" aria-hidden="true"><circle cx="90" cy="42" r="32" fill="#ffc876"/><path d="M1 82 41 36l18 11 13-21 39 42H1" fill="#527e8c"/><path d="M12 82 72 46l21 8 24-19v64H12" fill="#2a535e"/><path d="M106 100V32h39v-9h52v77Z" fill="#353b61"/>'+panes+'<path d="M106 32h39v-9h52M164 23V9m0 7 11-2" stroke="#bceff2" stroke-width="3" fill="none"/><path d="M18 97H210v13H18Z" fill="#b3d9d6"/><path d="M42 100V72l51-20 54 20v28" fill="#101d32"/><path d="m35 73 58-22 59 22" stroke="#e2eceb" stroke-width="5" fill="none"/><path d="M58 100V76h68v24" fill="#408778"/><path d="M61 81h62m-62 7h62m-62 6h62" stroke="#264955" stroke-width="2"/><rect x="79" y="62" width="28" height="6" rx="2" fill="#a0f4be"/><path d="M5 100 23 67l-9 5 12-29 12 29-8-5 18 33m90 3 16-28-6 3 12-32 12 32-9-3 17 28" fill="#1e454d"/><path d="m14 71 12-28 11 28-11-9Zm134 7 12-32 12 32-12-10Z" fill="#c6e8df"/><path d="M178 102V54h25" fill="none" stroke="#17263b" stroke-width="4"/><path d="M185 55h18" stroke="#ffcb7c" stroke-width="5"/><path d="m185 57-22 43h47l-7-43" fill="#ffd585" opacity=".19"/><g fill="#e1fff6"><path d="M44 5 46 13 54 15 46 17 44 25 42 17 34 15 42 13Z"/><circle cx="132" cy="13" r="2"/><circle cx="14" cy="25" r="2"/><circle cx="82" cy="80" r="1.8"/></g></svg>'
}
function firstJobPanel(){
 return '<div class="garagePaper"><span class="paperKicker">01　/　ДЕТЕЙЛИНГ ОТКРЫТ</span><h2>Первый клиент</h2><div class="paperChat">'+portrait(storyCards[0])+'<div><strong>Дядя Миша</strong><p>Фары тряпкой протёр. Теперь у меня два матовых солнца. Спасай!</p></div></div>'+
 '<div class="carSlip"><span>ВАЗ-2106</span><b>А 006 МР　16</b></div>'+
 '<p>'+(touchInput.active?'Проведи по каждой фаре пальцем.':'Кликни в игру для обзора. Наведи прицел на фару и удерживай левую кнопку мыши или E.')+' Подсветка покажет, где ещё поработать.</p>'+
 btn('Отполировать фары <strong>2 716 ₽</strong>',()=>chooseFirstJob(true),'paperStart')+
 btn('Вместо этого помыть всю машину',()=>chooseFirstJob(false),'paperOther')+'</div>'
}
let districtTab='stories',districtDetail='';
function openDistrict(tab='stories',id=''){
 districtTab=tab;districtDetail=id;openPage('district')
}
function districtWidget(){
 if(s.stage<4)return '';
 const lead=storyCards.find(card=>card.id===district.focus)||storyCards.find(c=>storyOpen(c)&&!storyDone(c));
 const label=district.banked?'Забрать '+rub(district.banked):district.round?'Три точки · '+district.round.step+'/3':lead?lead.name+' · '+lead.title:'Истории и фотоальбом';
 return btn('<span><b>Двор</b><small>'+label+'</small></span>'+streetArt(),()=>openDistrict('stories'),'yardWidget')
}
function districtApp(){
 const tabs=[['stories','Соседи'],['album','Альбом'],['sign','Вывеска']];
 const top='<div class="yardTop"><strong>Двор</strong><span>ГСК　/　'+district.completed.length+' из 6</span>'+streetArt()+'</div>';
 const nav='<div class="yardTabs">'+tabs.map(([id,text])=>btn(text,()=>openDistrict(id),id===districtTab?'selected':'')).join('')+'</div>';
 return '<div class="yardApp">'+top+nav+'<div class="yardInside">'+(districtTab==='album'?albumPage():districtTab==='sign'?signPage():storyPage())+'</div></div>'
}
function dailyTicket(){
 const today=todayRequest();
 const tasks=today.options.map(id=>{
  const [name,goal]=jobOptions[id];
  return '<span>'+name+' <b>'+Math.min(goal,today.tally[id]||0)+'/'+goal+'</b></span>'
 });
 return '<section class="dayTicket"><div><strong>Задание дня</strong><b>'+(today.paid?'✓ Выполнено':'+'+rub(yardBonus))+'</b></div>'+
 (today.paid?'<p>Новые задания в полночь по игровым часам.</p>':'<p>'+tasks.join(' <em>или</em> ')+'</p>')+
 (district.banked?btn('Забрать '+rub(district.banked),collectYardBonus,'yardPrimary'):'')+'</section>'
}
function storyPage(){
 const active=storyById(districtDetail);
 if(active)return storyPageDetail(active);
 const sorted=storyCards.slice().sort((a,b)=>rank(a)-rank(b));
 function rank(c){return c.id===district.focus||c.id==='hoop'&&district.round?-1:storyDone(c)?2:storyOpen(c)?0:1}
 const row=c=>{
  const done=storyDone(c),n=Number(gotPicture(c.id))+Number(storyCount(c)===c.goal);
  const end=done?'✓':storyOpen(c)?n+'/2':duoIcon('M6 10V8a6 6 0 1 1 12 0v2M4 10h16v11H4z');
  return btn(portrait(c)+'<span><strong>'+c.name+'</strong><small>'+c.title+'</small></span><i>'+end+'</i>',()=>openDistrict('stories',c.id),'yardRow'+(done?' complete':'')+(c.id===district.focus?' tracking':''))
 };
 return dailyTicket()+'<h3>Просьбы соседей</h3><div class="storyList">'+sorted.map(row).join('')+'</div><p class="yardFoot">Прогресс сохраняется сам. За каждую историю ты получишь новую вывеску.</p>'
}
function giftSign(c){
 return '<div class="miniSign" style="--metal:'+c.base+';--ink:'+c.color+'">'+emblem(c.id)+'<strong>'+c.theme+'</strong><span>01</span></div>'
}
function carCollection(){
 return '<details class="plateBook"><summary>Номера машин · '+carCount()+'/13</summary>'+modelOrder.map(n=>{
  const car=regularCars[n];
  return '<div class="'+(district.cars[n]?'':'unseen')+'"><i style="background:#'+car.color.toString(16).padStart(6,'0')+'"></i>'+car.name+'<b>'+(district.cars[n]?plates[n]:'—')+'</b></div>'
 }).join('')+'</details>'
}
function storyTask(c){
 if(c.id==='hoop')return '<p>По очереди забей с трёх светящихся кругов. Отсчёт начинается с первого броска.</p>'+
  (district.bestRound?'<p>Личный рекорд · '+district.bestRound.toFixed(1)+' с</p>':'')+
  (district.round?btn('Продолжить · '+district.round.step+'/3',closePage,'yardPrimary')+btn('Завершить попытку',stopRound,'yardText'):btn(district.rounds?'Сыграть снова':'Начать «Три точки»',startRound,'yardPrimary'));
 if(!storyOpen(c))return '<p>'+({mural:'Сначала открой маникюр в боксе №2.',tree:'Сначала арендуй зал для джампинга.',stop:'Сначала открой ПК-клуб.'})[c.id]+'</p>';
 const info=c.id==='plant'?carCollection():c.id==='mural'?'<p>Повтори цвета образца слева направо. Номера на лаках подскажут порядок.</p>':c.id==='tree'?'<p>Лучший результат · '+district.bestDance+'/16</p>':'';
 return info
}
function storyPageDetail(c){
 const done=storyDone(c),have=gotPicture(c.id),work=storyCount(c)===c.goal;
 const head=btn('‹　Соседи',()=>openDistrict(),'yardBack')+'<article class="ownerPost"><div>'+portrait(c)+'<span><small>'+c.name+'</small><h3>'+c.title+'</h3></span></div><p>'+(done?c.reply:c.request)+'</p></article>';
 const task=(label,solved,count)=>'<div class="toDo"><i class="'+(solved?'checked':'')+'">'+(solved?'✓':'')+'</i><span>'+label+'</span><b>'+count+'</b></div>';
 return head+'<div class="yardSplit"><div>'+task(c.task,work,storyCount(c)+'/'+c.goal)+storyTask(c)+
 task('Сними «'+landmarks[c.id].title+'»',have,'')+
 (have?btn('Посмотреть фото',()=>openDistrict('album',c.id),'yardText'):btn(yardCameraIcon+' Включить камеру',()=>startPhoto(c.id),'yardPrimary'))+
 (!done&&storyOpen(c)&&c.id!=='hoop'?btn(district.focus===c.id?'Снять метку':'Отметить цель на карте',()=>focusStory(c.id),'yardText'):'')+
 '</div><div><h4>'+(done?'Твоя вывеска':'Награда за историю')+'</h4>'+giftSign(c)+(done?btn('К вывескам',()=>openDistrict('sign'),'yardText'):'')+'</div></div>'
}
function photoThumbnail(c){
 return '<div class="blankPhoto" style="--metal:'+c.base+';--ink:'+c.color+'">'+emblem(c.id)+yardCameraIcon+'</div>'
}
function albumPage(){
 const card=storyById(districtDetail);
 if(!card){
  const count=Object.keys(district.photos).length;
  return '<h3>Открытки района · '+count+'/6</h3><p>Выбери место и дойди до мятной метки. Лучший кадр можно повесить на стену напротив площадки.</p><div class="snapBook">'+storyCards.map(c=>{
   const url=readPhoto(c.id);
   return btn((url?'<img alt="" src="'+url+'">':photoThumbnail(c))+'<span>'+(district.featured===c.id?'★ ':'')+landmarks[c.id].title+'</span>',()=>openDistrict('album',c.id),'photoTile')
  }).join('')+'</div>'
 }
 const id=card.id,frame=landmarks[id],url=readPhoto(id),status=district.photos[id];
 const time=v=>String(v).padStart(2,'0');
 return btn('‹　Альбом',()=>openDistrict('album'),'yardBack')+'<div class="yardSplit"><div class="paperPic">'+(url?'<img src="'+url+'" alt="'+frame.title+'">':photoThumbnail(card))+
 '<strong>'+frame.title+'</strong>'+(status?'<small>День '+status.day+'　/　'+time(Math.floor(status.time/60))+':'+time(status.time%60)+'</small>':'')+'</div><div>'+
 (url?(district.featured===id?'<p>★ На стенде напротив площадки</p>':btn('На стенд во дворе',()=>featurePhoto(id),'yardPrimary'))+btn('Скачать фото',()=>exportPhoto(id),'yardText'):'<p>'+frame.where+'</p>')+
 btn(yardCameraIcon+(url?' Переснять':' Включить камеру'),()=>startPhoto(id),url?'yardText':'yardPrimary')+
 btn((storyDone(card)?'✓ ':'')+card.name+' · '+card.title+' →',()=>openDistrict('stories',id),'yardStoryLink')+
 '<p class="yardFoot">Снимки хранятся только в этом браузере. Повторный кадр заменит предыдущий.</p></div></div>'
}
function signPage(){
 const have=district.completed.length;
 const forms=storyCards.map(c=>btn(giftSign(c)+'<span>'+(district.theme===c.id?'✓ Установлено':storyDone(c)?'Установить':c.name+' →')+'</span>',()=>storyDone(c)?applyName(c.id):openDistrict('stories',c.id),'design'+(storyDone(c)?'':' locked'))).join('');
 return '<h3>Вывеска бокса 01</h3>'+
 (have?'<label class="yardName">Твоё название<input id="signInput" type="text" maxlength="15" autocomplete="off" placeholder="По умолчанию" value="'+escapeHTML(district.sign).replaceAll('"','&quot;')+'"></label><p>Нажми на открытый стиль, чтобы применить название. Пустое поле оставит название стиля.</p>':'<p>Помоги соседям и получи первый стиль. Тогда же сможешь дать боксу своё имя.</p>')+
 '<div class="designs">'+forms+'</div>'+(district.theme?btn('Вернуть заводскую',()=>applyName(''),'yardText'):'')+
 '<p class="yardFoot">'+(have===storyCards.length?'Все истории пройдены! Радужная подсветка включится с любой твоей вывеской.':'Пройди все шесть историй, чтобы включить радужную подсветку гаража.')+'</p>'
}
