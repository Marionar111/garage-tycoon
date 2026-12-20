'use strict';
const version='19.0';
const returningPlayer=!!s.stage&&s.seenUpdate!==version;
const words=(ru,en)=>s.lang==='en'?en:ru;
function welcome(){
 sheet.className='winterStart';
 return '<div class="nightRow"><div></div></div><div class="skySnow">'+Array.from({length:105},(_,i)=>'<i style="left:'+i*97%100+'%;animation-delay:-'+i%17+'s;animation-duration:'+(5+i%9)+'s;opacity:'+(.22+i%5*.13)+'"></i>').join('')+'</div><div class="introBody"><h1>Гаражи и бабки</h1><form><input id="name" maxlength="18" autocomplete="off" placeholder="'+words('Имя персонажа','Character name')+'" aria-label="'+words('Имя персонажа','Character name')+'"><button class="primary">'+words('Начать','Start')+'</button></form></div><div class="introLang">'+langPills()+'</div><footer>'+words('50 000 ₽ на старте. Сними гараж, открой детейлинг и построй свой бизнес.','Start with ₽50,000. Rent a garage, detail cars and grow your business.')+'</footer>'
}
function releasePanel(){
 return '<small>ГАРАЖИ И БАБКИ　/　'+version+'</small><h2>'+words('Что нового','What’s new')+'</h2><ul>'+[
 words('«Гаражи и бабки» — новое название и иконка с розовым Матизом. Исправлены развороты прохожих.','New name and pink Matiz app icon. Pedestrians now turn smoothly.'),
 words('Камера со свободной съёмкой, галерея и пустой мессенджер.','Free camera, photo gallery and a new messenger.'),
 words('Анимированные баннеры и режим «Не беспокоить».','Animated notifications and Do Not Disturb.'),
 words('Новые игры на экранах, разговоры в кальянной и трюки в такт.','New game screens, lounge conversations and timed tricks.'),
 words('Расчищай снег лопатой. Заваленный вход замедляет поток клиентов.','Shovel the snow. Blocked entrances slow customer arrivals.')
 ].map(line=>'<li>'+line+'</li>').join('')+'</ul>'+btn(words('Понятно','Got it'),dismissUpdate,'primary')
}
function dismissUpdate(){
 s.seenUpdate=version;save();if(resumePage)openPage(resumePage);else{page=null;closePage()}
}
icons9.camera=['#cbd1da','<rect x="6" y="15" width="44" height="31" rx="7" fill="#222730"/><path d="M17 16l4-6h14l4 6" fill="#222730"/><circle cx="28" cy="30" r="11" stroke="#a1acbc" stroke-width="3" fill="#273c59"/><circle cx="41" cy="20" r="2" fill="#ffcc5e"/>'];
icons9.chat=['#11ae70','<path d="M11 45l3-10a18 18 0 1 1 8 8z" fill="white"/><path d="M19 24h18M19 31h12" stroke="#11ae70" stroke-width="4"/>'];
function messenger(){
 return '<div class="chats19"><h2>'+words('Чаты','Chats')+'</h2><div>⌕　'+words('Поиск','Search')+'</div>'+appIcon(['chat',''])+'<h3>'+words('Пока нет сообщений','No messages yet')+'</h3><p>'+words('Здесь появятся твои переписки.','Your conversations will appear here.')+'</p></div>'
}
s.album??=[];
let previewId='';
function album19(){
 const all=s.album.concat(Object.keys(landmarks).filter(readPhoto));
 const id=previewId;previewId='';
 if(id&&all.includes(id))return '<div class="film19"><img src="'+readPhoto(id)+'">'+btn(words('Скачать','Download'),()=>exportPhoto(id),'primary')+(s.album.includes(id)?btn(words('Удалить','Delete'),()=>{if(confirm(words('Удалить снимок?','Delete photo?'))){s.album=s.album.filter(k=>k!==id);localStorage.removeItem(photoKey(id));photoCache.delete(id);save();openPage('camera')}}):'')+go(words('К снимкам','Back to gallery'),'camera')+'</div>';
 return '<div class="film19">'+btn(yardCameraIcon+words('Снять фото','Take photo'),()=>startPhoto('free'),'primary')+'<h3>'+words('Галерея','Gallery')+' · '+all.length+'</h3><div>'+all.map(k=>btn('<img alt="'+words('Снимок','Photo')+'" src="'+readPhoto(k)+'">',()=>{previewId=k;openPage('camera')},'thumb')).join('')+'</div>'+(!all.length?'<p>'+words('Снимай всё, что видишь в игре.','Capture anything you see in the game.')+'</p>':'')+(s.stage>=4?btn(words('Открытки района','Neighborhood postcards'),()=>openDistrict('album')):'')+'</div>'
}
function saveFreePhoto(url){
 const id='snap'+Date.now();
 try{localStorage.setItem(photoKey(id),url)}catch{return toast(words('Память заполнена','Storage full'))}
 photoCache.set(id,url);s.album.unshift(id);
 
 previewId=id;endPhotoMode(false);sync();openPage('camera')
}
