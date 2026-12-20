'use strict';
const version='20.0';
const returningPlayer=!!s.stage&&s.seenUpdate!==version;
const words=(ru,en)=>s.lang==='en'?en:ru;
function welcome(){
 sheet.className='winterStart';
 return '<div class="nightRow"><div></div></div><div class="skySnow">'+Array.from({length:105},(_,i)=>'<i style="left:'+i*97%100+'%;animation-delay:-'+i%17+'s;animation-duration:'+(5+i%9)+'s;opacity:'+(.22+i%5*.13)+'"></i>').join('')+'</div><div class="introBody"><h1>Гаражи и бабки</h1><form><input id="name" maxlength="18" autocomplete="off" placeholder="'+words('Имя персонажа','Character name')+'" aria-label="'+words('Имя персонажа','Character name')+'"><button class="primary">'+words('Начать','Start')+'</button></form></div><div class="introLang">'+langPills()+'</div><footer>'+words('50 000 ₽ на старте. Сними гараж, открой детейлинг и построй свой бизнес.','Start with ₽50,000. Rent a garage, detail cars and grow your business.')+'</footer>'
}
function releasePanel(){
 return '<small>ГАРАЖИ И БАБКИ　/　'+version+'</small><h2>'+words('Что нового','What’s new')+'</h2><ul>'+[
 words('Саня предлагает в чатах от 3 до 10 л пены. Ответь, чтобы он её привёз.','Reply to Sanya in Chats for 3–10 L of foam.'),
 words('Маникюр обеих рук и жесты вместо реплик за столиком.','Paint both hands. Lounge guests chat with gestures.'),
 words('В «33» у соперника та же физика броска, что и у тебя.','Your rival now uses the same basketball physics.'),
 words('Прохожие замечают тебя. Обновили звёздное небо и управление на телефоне.','Pedestrians notice you. Updated night sky and mobile controls.')
 ].map(line=>'<li>'+line+'</li>').join('')+'</ul>'+btn(words('Понятно','Got it'),dismissUpdate,'primary')
}
function dismissUpdate(){
 s.seenUpdate=version;save();if(resumePage)openPage(resumePage);else{page=null;closePage()}
}
icons9.camera=['#cbd1da','<rect x="6" y="15" width="44" height="31" rx="7" fill="#222730"/><path d="M17 16l4-6h14l4 6" fill="#222730"/><circle cx="28" cy="30" r="11" stroke="#a1acbc" stroke-width="3" fill="#273c59"/><circle cx="41" cy="20" r="2" fill="#ffcc5e"/>'];
icons9.chat=['#11ae70','<path d="M11 45l3-10a18 18 0 1 1 8 8z" fill="white"/><path d="M19 24h18M19 31h12" stroke="#11ae70" stroke-width="4"/>'];
function messenger(){
 const a=s.foamOffer;
 if(a){
  const reply=words('Да, бро, спасибо, было бы славно!','Yeah, thanks bro, that would be great!');
  return '<div class="foamChat"><header><b>'+words('Саня','Sanya')+'</b><small>'+words('Друг · продажа автохимии','Friend · car care supplier')+'</small></header><center>'+words('День ','Day ')+a.day+'</center><div>'+
   words('Бро, у меня после продаж осталось '+a.litres+' л пены. Давай бесплатно завезу в гараж?','Hey, I’ve got '+a.litres+' L of foam left over. Drop it off for free?')+'</div>'+
   (a.state==='waiting'?btn(reply,acceptFoam,'primary'):'<div class="sent">'+reply+' ✓✓</div><div>'+(a.state==='done'?words('Всё, пена в первом боксе!','All done, check the first garage!'):words('Уже еду!','On my way!'))+'</div>')+'</div>'
 }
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
