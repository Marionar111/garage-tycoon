'use strict';
const version='30.0';
const returningPlayer=!!s.stage&&s.seenUpdate!==version;
const words=(ru,en)=>s.lang==='en'?en:ru;
function welcome(){
 sheet.className='winterStart';
 return '<div class="nightRow"><div></div></div><div class="skySnow">'+Array.from({length:105},(_,i)=>'<i style="left:'+i*97%100+'%;animation-delay:-'+i%17+'s;animation-duration:'+(5+i%9)+'s;opacity:'+(.22+i%5*.13)+'"></i>').join('')+'</div><div class="introBody"><h1>Гаражи и бабки</h1><form><input id="name" maxlength="18" autocomplete="off" placeholder="'+words('Имя персонажа','Character name')+'" aria-label="'+words('Имя персонажа','Character name')+'"><button class="primary">'+words('Начать','Start')+'</button></form></div><div class="introLang">'+langPills()+'</div><footer>'+words('50 000 ₽ на старте. Сними гараж, открой детейлинг и построй свой бизнес.','Start with ₽50,000. Rent a garage, detail cars and grow your business.')+'</footer>'
}
function releasePanel(){
 return '<small>ГАРАЖИ И БАБКИ　/　'+version+'</small><h2>'+words('Что нового','What’s new')+'</h2><ul>'+[
 words('В HouseShop выбирай мебель и обои. Дома нажми H или «Расставить», чтобы открыть план квартиры. На домашнем ПК магазин открывается в браузере Vektor.','Choose furniture and wallpaper in HouseShop. Press H at home or tap Arrange to edit the floor plan. Browse the full-size shop on your home PC.'),
 words('На рабочем экране Duo две страницы. Проведи пальцем вбок или нажми на точки. В «Помощи» появились подсказки с фотографиями.','Duo has two pages. Swipe sideways or tap the dots. Find illustrated tips in Help.'),
 words('Первый заказ можно выбрать кнопками 1 и 2. Заказы оформлены как квитанции, а диалоги и награды — в стиле «Кино».','Choose your first job with 1 or 2. Orders now look like job tickets, with cinematic dialogue and reward panels.'),
 words('На «Ультра» появились облака и блики фонарей на дороге. В лаунже обновился кальян. Каждый прохожий появляется не больше двух раз в день.','Ultra adds clouds and streetlamp reflections. See the new hookah in the lounge. Each passerby appears up to twice a day.')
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
 return '<div class="film19">'+btn(yardCameraIcon+words('Снять фото','Take photo'),()=>startPhoto('free'),'primary')+'<h3>'+words('Галерея','Gallery')+' · '+all.length+'</h3><div>'+all.map(k=>btn('<img alt="'+words('Снимок','Photo')+'" src="'+readPhoto(k)+'">',()=>{previewId=k;openPage('camera')},'thumb')).join('')+'</div>'+(!all.length?'<p>'+words('Снимай всё, что видишь в игре.','Capture anything you see in the game.')+'</p>':'')+'</div>'
}
function saveFreePhoto(url){
 const id='snap'+Date.now();
 try{localStorage.setItem(photoKey(id),url)}catch{return toast(words('Память заполнена','Storage full'))}
 photoCache.set(id,url);s.album.unshift(id);
 
 if(fly24){save();toast(words('Снимок в галерее','Saved to gallery'));return}
 previewId=id;endPhotoMode(false);sync();openPage('camera')
}
