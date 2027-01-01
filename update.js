'use strict';
const version='39.0';
const returningPlayer=!!s.stage&&s.seenUpdate!==version;
const words=(ru,en)=>s.lang==='en'?en:ru;
function welcome(){
 sheet.className='winterStart';
 return '<div class="nightRow"><div></div></div><div class="skySnow">'+Array.from({length:105},(_,i)=>'<i style="left:'+i*97%100+'%;animation-delay:-'+i%17+'s;animation-duration:'+(5+i%9)+'s;opacity:'+(.22+i%5*.13)+'"></i>').join('')+'</div><div class="introBody"><h1>Гаражи и бабки</h1><form><input id="name" maxlength="18" autocomplete="off" placeholder="'+words('Имя персонажа','Character name')+'" aria-label="'+words('Имя персонажа','Character name')+'"><button class="primary">'+words('Начать','Start')+'</button></form>'+importButton36()+'</div><div class="introLang">'+langPills()+'</div><footer>'+words('50 000 ₽ на старте. Сними гараж, открой детейлинг и построй свой бизнес.','Start with ₽50,000. Rent a garage, detail cars and grow your business.')+'</footer>'
}
function releasePanel(){
 return '<small>ГАРАЖИ И БАБКИ　/　'+version+'</small><h2>'+words('Что нового','What’s new')+'</h2><ul>'+[
 words('В «Объявах» четыре квартиры от 3 до 8 млн ₽. На остановке выбирай, куда поехать. Все адреса остаются твоими.','Four apartments in Listings from ₽3M to ₽8M. Keep your homes and choose your destination at the bus stop.'),
 words('Открой планировщик дома клавишей H. Меняй обои, пол и автоматические двери по комнатам. Перед оплатой посмотри результат в 3D.','Press H at home. Pick wallpaper, floors and automatic doors per room. Preview the changes in 3D before paying.'),
 words('Новые шкафы, диван, комод и стол с ПК уже в HouseShop. Убери покупку в запас и поставь в другом доме. Потрёпанную мебель перевезти нельзя.','New wardrobes, sofa, sideboard and computer desk in HouseShop. Store purchases to move them between homes. Worn furniture stays behind.')
 ].map(line=>'<li>'+line+'</li>').join('')+'</ul>'+btn(words('Понятно','Got it'),dismissUpdate,'primary')
}
function dismissUpdate(){
 s.seenUpdate=version;save();if(resumePage)openPage(resumePage);else{page=null;closePage()}
}
icons9.camera=['#cbd1da','<rect x="6" y="15" width="44" height="31" rx="7" fill="#222730"/><path d="M17 16l4-6h14l4 6" fill="#222730"/><circle cx="28" cy="30" r="11" stroke="#a1acbc" stroke-width="3" fill="#273c59"/><circle cx="41" cy="20" r="2" fill="#ffcc5e"/>'];
icons9.chat=['#11ae70','<path d="M11 45l3-10a18 18 0 1 1 8 8z" fill="white"/><path d="M19 24h18M19 31h12" stroke="#11ae70" stroke-width="4"/>'];
const unreadFoam=()=>s.foamOffer?.state==='waiting'&&!s.foamOffer.read;
const friendName=()=>words('Саня','Sanya');
const friendAvatar=()=>'<span class="avatar21" aria-hidden="true">'+words('С','S')+'</span>';
function msgTime(m){
 if(!Number.isFinite(m))return '';
 return [Math.floor(m/60)%24,Math.floor(m)%60].map(n=>String(n).padStart(2,'0')).join(':')
}
// Save the dialogue index with its offer, including in the chat history.
const foamLines=[
 [['Бро, осталось # л пены после продаж. Завезти бесплатно в гараж?','Hey, I’ve got # L of foam left over. Drop it off for free?'],['Да, бро, спасибо, было бы славно!','Yeah, thanks bro, that would be great!'],['Уже еду!','On my way!'],['Всё, пена в первом боксе!','All done, check the first garage!']],
 [['Слушай, клиент забрал всё, кроме пены. Тебе # л пригодятся?','My client left # L of foam behind. Need it?'],['Ещё как! Оставь у мойки, спасибо.','Absolutely! Leave it at the wash, thanks.'],['Закину по пути.','I’ll swing by.'],['У мойки оставил. Не заморозь!','Left it at the wash. Keep it warm!']],
 [['Увидел твою очередь. Подкинуть # л пены за так?','Saw your queue. Want # L of foam on the house?'],['Ты как раз вовремя, завози!','Perfect timing. Bring it over!'],['Тогда стартую.','Heading out now.'],['Готово. Теперь хоть автобус мой.','Done. Enough to wash a bus!']],
 [['Склад разгребаю. Тут # л твоей любимой пены. Заберёшь?','Clearing the shelves. Found # L of your favourite foam. Interested?'],['Да! Можешь до бокса докинуть?','Yes! Can you bring it to the garage?'],['Без проблем, я рядом.','Sure, I’m nearby.'],['Канистра в боксе.','Canister’s in the garage.']],
 [['У меня в багажнике # л пены катаются. Пристроим?','Been driving around with # L of foam in the boot. Want it?'],['Место найдётся. С меня чай!','Got room for it. Tea’s on me!'],['Лови доставку.','Delivery coming up.'],['Оставил внутри. Чай в другой раз!','Left it inside. Rain check on the tea!']],
 [['Пробники приехали, целых # л. Проверишь на своих тачках?','Samples arrived, # L in all. Try them out?'],['Давай, как раз есть на ком проверить.','Sure, I’ve got just the car.'],['Везу, потом расскажешь.','Coming over. Tell me how it goes.'],['Пробники на месте!','Samples delivered!']]
];
function foamLine(a,i){
 const pair=foamLines[a.variant??0][i];
 return words(...pair).replace('#',a.litres)
}
function foamText(a){return foamLine(a,0)}
function foamStatus(a){return foamLine(a,a.state==='done'?3:2)}
function filterChats(unread){
 const rows=[...sheet.querySelectorAll('.contact21')];
 rows.forEach(row=>row.hidden=unread&&!row.classList.contains('unread'));
 sheet.querySelector('.inbox21 p').hidden=rows.some(row=>!row.hidden);
 sheet.querySelectorAll('.inbox21 nav button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===unread)))
}
function messenger(){
 const a=s.foamOffer,unread=unreadFoam();
 const last=!a?words('Друг · продажа автохимии','Friend · car care supplier'):a.state==='waiting'?foamText(a):foamStatus(a);
 const time=a?msgTime(a.doneAt??a.replyAt??a.at)||words('День ','Day ')+a.day:'';
 return '<section class="inbox21"><h2>'+words('Чаты','Chats')+'</h2>'+
 '<nav>'+btn(words('Все','All'),()=>filterChats(false),'all21').replace('<button','<button aria-pressed="true"')+
 btn(words('Непрочитанные','Unread'),()=>filterChats(true),'new21').replace('<button','<button aria-pressed="false"')+'</nav><p hidden>'+words('Нет непрочитанных сообщений','No unread messages')+'</p>'+
 taxRow27()+mishaRow()+go(friendAvatar()+'<span><strong>'+friendName()+'</strong><time>'+time+'</time><span>'+last+'</span>'+(unread?'<b>1</b>':'')+'</span>','sanya','contact21'+(unread?' unread':''))+'</section>'
}
function friendThread(){
 const a=s.foamOffer;
 if(unreadFoam()){a.read=true;save()}
 const reply=a?foamLine(a,1):'';
 const bubble=(text,at,sent=false)=>'<div class="msg21'+(sent?' mine':'')+'">'+text+'<time>'+msgTime(at)+(sent?' ✓✓':'')+'</time></div>';
 let day=0;
 const history=a?[...(s.foamHistory||[]),a].map(o=>{
  const label=day===o.day?'':'<center>'+words('День ','Day ')+o.day+'</center>';day=o.day;
  return label+bubble(foamText(o),o.at)+(o.state==='waiting'?'':bubble(foamLine(o,1),o.replyAt,true)+bubble(foamLine(o,2),o.replyAt))+
   (o.state==='done'?bubble(foamStatus(o),o.doneAt):'')
 }).join(''):'<center>'+words('Саня напишет, когда появится лишняя пена для детейлинга.','Sanya will message you when he has spare foam for detailing.')+'</center>';
 return '<section class="foamChat"><header>'+go('‹<span class="duo-sr">'+words('Чаты','Chats')+'</span>','chat','back21')+friendAvatar()+'<span><strong>'+friendName()+'</strong><small>'+words('Друг · автохимия','Friend · car care')+'</small></span></header><div class="messages21">'+history+'</div>'+
 (a?.state==='waiting'?'<footer>'+btn(reply+'<span>➤</span>',acceptFoam,'answer21')+'</footer>':'')+'</section>'
}
s.album??=[];
let previewId='';
function album19(){
 const all=s.album.concat(Object.keys(landmarks).filter(readPhoto));
 const id=previewId;previewId='';
 if(id&&all.includes(id))return '<div class="film19"><img src="'+readPhoto(id)+'">'+btn(words('Скачать','Download'),()=>exportPhoto(id),'primary')+(s.album.includes(id)?btn(words('Удалить','Delete'),()=>{if(confirm(words('Удалить снимок?','Delete photo?'))){s.album=s.album.filter(k=>k!==id);localStorage.removeItem(photoKey(id));photoCache.delete(id);save();openPage('camera')}}):'')+go(words('К снимкам','Back to gallery'),'camera')+'</div>';
 return '<div class="film19"><section class="lenses32">'+btn(yardCameraIcon+words('Снять фото','Take photo'),()=>startPhoto('free'),'primary')+btn('↻　'+words('Селфи','Selfie'),()=>startPhoto('selfie'),'selfieButton')+'</section><h3>'+words('Галерея','Gallery')+' · '+all.length+'</h3><div>'+all.map(k=>btn('<img alt="'+words('Снимок','Photo')+'" src="'+readPhoto(k)+'">',()=>{previewId=k;openPage('camera')},'thumb')).join('')+'</div>'+(!all.length?'<p>'+words('Снимай всё, что видишь в игре.','Capture anything you see in the game.')+'</p>':'')+'</div>'
}
function saveFreePhoto(url){
 const id='snap'+Date.now();
 try{localStorage.setItem(photoKey(id),url)}catch{return toast(words('Память заполнена','Storage full'))}
 photoCache.set(id,url);s.album.unshift(id);
 
 if(fly24){save();toast(words('Снимок в галерее','Saved to gallery'));return}
 previewId=id;endPhotoMode(false);sync();openPage('camera')
}

// Stage lessons pause gameplay and can be reopened in Help without touching progress.
const topics31=['lease','yard','tools','wash','salon','nails','lounge','jump','club','home']
function lessonsStart31(){
 const done=topics31.slice(0,Math.min(s.stage,8))
 if(s.atHome||s.flat?.visited)done.push('home')
 if(s.club?.open)done.push('club')
 return {done,muted:false}
}
if(s.stage>0)s.learn31??=lessonsStart31()
let lessonCard31=null
function topic31(target){
 const log=s.learn31
 if(!log||log.muted||s.failed||sequence||s.sweep||s.emptyGym||lessonCard31)return
 let topic
 if(target==='ads'&&s.stage===1)topic='lease'
 if(target==='store')topic=({3:'tools',5:'salon',6:'nails',7:'lounge'})[s.stage]
 if(target==='club'&&club.open)topic='club'
 if(target==='world'){
  if(s.atHome)topic='home'
  else if(s.stage===2)topic='yard'
  else if(s.stage===4&&s.pending&&!s.firstOffer)topic='wash'
  else if(s.stage===8&&club.open)topic='club'
  else if(s.stage===8)topic='jump'
  else if(s.stage===6||s.stage===7)topic=s.stage===6?'nails':'lounge'
 }
 return topic&&!log.done.includes(topic)?topic:null
}
function startLesson31(id,backTo,manual=false){
 lessonCard31={id,backTo,manual}
 openPage('learn31')
}
function finishLesson31(mute=false){
 const q=lessonCard31
 if(!q)return
 if(!q.manual){
  if(!s.learn31.done.includes(q.id))s.learn31.done.push(q.id)
  if(mute)s.learn31.muted=true
  save()
 }
 lessonCard31=null
 if(q.backTo==='world')closePage()
 else openPage(q.backTo)
}
function lessonInfo31(id){
 const tap=coarsePointer||touchInput.active
 const messages={
  lease:['Первый гараж','Your first garage',
   'В «Объявах» выбери фильтр «До 20 тыс.».','In Listings, filter for under ₽20,000.',
   'Открой объявление и напиши владельцу.','Open the listing and message the owner.',
   'Аренда стоит 15 000 ₽. Оставь 22 000 ₽ на оборудование.','Rent costs ₽15,000. Keep ₽22,000 for equipment.'],
  yard:['От остановки до бокса','Find your garage',
   'Иди по линии на мини-карте к боксу №1.','Follow the minimap route to garage 1.',
   tap?'Нажми «Открыть» у ворот. Собери мусор кнопкой действия.':'У ворот нажми E. Подойди к мусору и нажми левую кнопку мыши.',tap?'Open the doors and pick up litter with the action button.':'Press E at the doors. Left-click near litter to pick it up.',
   'Отнеси полный пакет к бакам слева от бокса, у площадки.','Take the full bag to the bins on the left by the court.'],
  tools:['Запуск детейлинга','Open for business',
   'В «Складе» купи оборудование за 22 000 ₽.','Buy the ₽22,000 equipment kit in Warehouse.',
   'У дяди Миши два варианта работы. Сравни цены и выбери один.','Compare the two prices and choose one job for Uncle Misha.',
   'Подожди у ворот, пока машина припаркуется.','Wait by the entrance until the car parks.'],
  wash:['Первая машина','First car',
   'Подойди к машине. Пунктир покажет пропущенные участки.','Approach the car. A dashed marker points to missed spots.',
   tap?'Веди пальцем по детали. Обойди машину, чтобы достать до другой стороны.':'Зажми левую кнопку мыши и веди прицелом по детали. Обходи машину.',tap?'Slide your finger over each spot. Walk around to reach the other side.':'Hold the left mouse button and aim at each spot. Walk around the car.',
   s.firstLamps?'Полируй обе фары спереди. Следующий заказ возьми у ворот.':'Покрой весь кузов пеной, затем смой её водой. Крыша доступна сбоку.',s.firstLamps?'Polish both lights from the front. Take the next job at the entrance.':'Foam the whole body, then rinse. Reach the roof from the side.'],
  salon:['Второй бокс','Second garage',
   'Купи в «Складе» стол и УФ-лампу за 21 000 ₽.','Buy the desk and UV lamp for ₽21,000 in Warehouse.',
   'Маникюрный салон откроется слева. Подойди к столику.','The salon opens on the left. Walk to the nail desk.',
   'Правая половина останется под кальянную. Её можно открыть позже.','The right side is reserved for a lounge you can open later.'],
  nails:['Маникюр','Nail salon',
   'Когда клиентка сядет, займи место мастера.','Take your seat when the client sits down.',
   'Выбирай цвета по образцу и веди кисть от основания ногтя к кончику.','Match the sample and brush each nail from base to tip.',
   'Нажми «Высушить» и повтори на второй руке.','Tap Dry and repeat for the other hand.'],
  lounge:['Первый микс','Lounge service',
   'Справа в боксе №2 подойди к гостям и выбери заказанный вкус.','Go to the guests on the right in garage 2. Choose the requested flavor.',
   'Перетащи угли на чашу или нажми по очереди на все три.','Drag all three coals onto the bowl or tap each one.',
   'Останови прогрев в зелёной зоне и подай заказ.','Stop the marker in the green zone and serve the order.'],
  jump:['Группа на батутах','Jump class',
   'В зале открой запись и дождись шести участниц.','Open enrollment at the gym and wait for six attendees.',
   'Встань на жёлтый батут у входа и включи музыку.','Stand on the yellow trampoline by the door and start the music.',
   tap?'Нажимай «Прыгнуть» на метке. Нужно 4 попадания из 16.':'Нажимай пробел на метке. Нужно 4 попадания из 16.',tap?'Tap Jump on the beat. Hit 4 out of 16 cues.':'Press Space on the beat. Hit 4 out of 16 cues.'],
  club:['ПК-клуб','PC Club',
   'В приложении клуба купи первый компьютер.','Buy your first computer in the club app.',
   'Когда придёт клиент, запусти сеанс на свободном месте.','When a customer arrives, start a session at a free station.',
   'Меняй сломанные устройства. Администратор поможет с сеансами.','Replace broken gear. Hire an administrator to handle sessions.'],
  home:['Ты дома','Welcome home',
   'В HouseShop выбирай мебель, кухню и отделку ванной. Нажми H для выбора обоев, пола и дверей.','Buy furniture, kitchens and bathroom finishes in HouseShop. Press H for wallpaper, flooring and doors.',
   tap?'Нажми «Планировщик». Выбери комнату, расставь мебель и сохрани.':'Нажми H. Тащи мебель мышью, R поворачивает её. Сохрани план.',tap?'Tap Room planner, choose a room, arrange items and save.':'Press H, drag furniture and rotate with R. Save the layout.',
   'Ковёр можно снять со стены и положить на пол. К гаражам возвращайся через входную дверь.','Move the rug from wall to floor. Return to the garages via your front door.']
 }
 const m=messages[id]
 return [0,2,4,6].map(i=>words(m[i],m[i+1]))
}
function lessonArt31(id){
 // Three illustrated actions, in the same order as the captions below.
 const paths={
  ad:'M4 3h16v18H4zM7 7h10M7 11h4m-4 4h3m5-2v5m-2-2h4',
  talk:'M3 4h18v13H9l-5 4v-4H3zM7 9h10m-10 4h6',
  key:'M13 8a5 5 0 1 1 4 5l-8 8H4v-5l9-8M17 7h.1M7 14l3 3',
  map:'M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3zM8 2v17m8 3V5M5 10l5 4 6-5 3 1',
  bin:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
  garage:'M2 9l10-6 10 6v12H2zM6 21V10h12v11M6 14h12M6 18h12',
  box:'M3 7l9-4 9 4v11l-9 4-9-4zM3 7l9 4 9-4M12 11v11M8 5l9 4v4',
  car:'M3 12l3-7h12l3 7v7H3zM4 12h16M6 15h2m8 0h2M6 19v2m12-2v2',
  foam:'M8 10a4 4 0 1 0-5 5 4 4 0 0 0 7 4 4 4 0 0 0 7-5 4 4 0 1 0-9-4M19 4a1.5 1.5 0 1 0 0 .1',
  shine:'M10 3Q9 12 2 13q7 1 8 9 1-8 8-9-7-1-8-10M18 2v6m-3-3h6',
  polish:'M8 10h8l2 3v8H6v-8zM10 10V2h4v8M6 15h12',
  seat:'M5 12V6q0-3 3-3h8q3 0 3 3v6M7 15v-3a2 2 0 0 0-4 0v7h18v-7a2 2 0 0 0-4 0v3H7M6 19v2m12-2v2',
  hand:'M7 13V5q2-3 3 0v5-7q2-3 3 0v7-5q2-3 3 0v6-3q3-3 3 1v7q0 6-7 6-4 0-6-4l-3-6q1-3 4 1',
  fire:'M12 2q-1 6-6 9c-7 13 19 15 12-1l-2 2q0-6-4-10M12 13q-6 7 0 8 5-1 0-8',
  bowl:'M7 3h10l-2 4H9zM12 7v7m-4-4h8m-6 4h4l4 7H6zM12 12q6 0 7 4t3-6',
  group:'M9 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0M6 20q0-12 12-4v4H6M3 8h1m16 0h1M2 16q0-4 3-4m14 0q3 0 3 4',
  beat:'M2 12h5l3-8 4 16 3-8h5',
  music:'M9 17V6l10-2v11M9 17a3 2 0 1 1-6 0 3 2 0 1 1 6 0M19 15a3 2 0 1 1-6 0 3 2 0 1 1 6 0',
  pc:'M2 4h20v13H2zM12 17v4M7 21h10M5 14h14',
  house:'M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7'
 }
 const order={lease:'ad talk key',yard:'map garage bin',tools:'box ad car',wash:'car foam shine',salon:'box polish seat',nails:'seat polish hand',lounge:'talk fire bowl',jump:'group music beat',club:'pc group pc',home:'house seat key'}[id]
 return '<div class="learnArt">'+order.split(' ').map((k,i)=>'<div style="--step:'+i+'">'+duoIcon(paths[k])+'<b>0'+(i+1)+'</b></div>').join('')+'</div>'
}
function lessonPanel31(){
 const {id,manual}=lessonCard31,[heading,...list]=lessonInfo31(id)
 const pos=topics31.indexOf(id)
 return '<header>'+words('Обучение','How to play')+'<i>'+String(pos+1).padStart(2,'0')+'</i></header><h2>'+heading+'</h2>'+lessonArt31(id)+'<ol>'+list.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+
 btn(manual?words('В помощь','Back to Help'):words('Понятно','Got it'),()=>finishLesson31(),'primary')+
 (manual?'':btn(words('Отключить обучение','Turn off tutorials'),()=>finishLesson31(true),'skip31'))
}
function reviewLessons31(){
 if(!s.learn31)return ''
 return '<details class="review31"><summary>'+duoIcon('M2 6l10-4 10 4-10 5zM5 8v9l7 4 7-4V8')+words('Повторить обучение','Replay tutorials')+'</summary>'+
 btn(s.learn31.muted?words('Включить подсказки','Enable tutorials'):words('Отключить подсказки','Disable tutorials'),()=>{s.learn31.muted=!s.learn31.muted;save();openPage('guide');sheet.querySelector('.review31').open=true},'toggle31')+
 topics31.map((id,i)=>btn(String(i+1).padStart(2,'0')+'　'+lessonInfo31(id)[0]+'　›',()=>startLesson31(id,'guide',true),'topic31')).join('')+'</details>'
}
