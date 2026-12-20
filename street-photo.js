'use strict';
// Each viewpoint is on walkable ground with the subject on the same side of the road.
// The square brackets mark the actual 4:3 crop, independent of screen orientation.
const landmarks={
 garage:{title:'Родные ворота',where:'На тротуаре перед боксом 01',spot:[0,5.08],aim:[0,2.88,1.66]},
 hoop:{title:'Кольцо со двора',where:'На площадке слева от мойки',spot:[-10,-.3],aim:[-10,2.5,-6.45]},
 plant:{title:'Тёплый север',where:'Слева на площадке, у ТЭЦ',spot:[-12.4,1.4],aim:[-22.8,7.9,-3]},
 mural:{title:'Закат у ПВЗ',where:'Через переход, между ПВЗ и знаком «Двор 12»',spot:[6,12.77],aim:[6,1.93,17.1]},
 tree:{title:'Ёлка на районе',where:'Рядом с залом 03, лицом к ёлке',spot:[17.57,5.03],aim:[20.57,2.07,3.01]},
 stop:{title:'Двенадцатый',where:'У входа в ПК-клуб, лицом к остановке',spot:[24,5.05],aim:[24,1.75,14.61]}
};
let photoMode='',exposing=false;
const photoKey=id=>key+'_postcard_'+id;
// Images stay out of the frequently written save. At most one bounded JPEG per landmark.
const photoCache=new Map();
function readPhoto(id){
 if(!s.album?.includes(id)&&!gotPicture(id))return '';
 if(!photoCache.has(id)){
  let url;
  try{url=localStorage.getItem(photoKey(id))}catch{}
  photoCache.set(id,/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url)?url:'')
 }
 return photoCache.get(id)
}
function clearYardPhotos(){
 for(const id of [...Object.keys(landmarks),...(s.album||[])])localStorage.removeItem(photoKey(id));
 photoCache.clear()
}
const finder=$('finder'),spotHalo=new T.Mesh(new T.TorusGeometry(1.09,.027,5,50),new T.MeshBasicMaterial({color:0x7dffdb}));
spotHalo.rotation.x=-Math.PI/2;spotHalo.visible=false;scene.add(spotHalo);
const photoRadius=1.13;
function directionTo(x,z){
 const yaw=Math.atan2(s.x-x,s.z-z);
 const turn=s.yaw-yaw;
 return ['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(turn*4/Math.PI)%8+8)%8]
}
function cropSize(){return Math.floor(Math.min(innerWidth*.9,innerHeight*.884)/4)*4}
function photoNear(){
 if(photoMode==='free')return true;
 const [x,z]=landmarks[photoMode].spot;
 return Math.hypot(s.x-x,s.z-z)<=photoRadius&&(z<6?s.z<=5.65:s.z>=12.02)
}
function photoAimed(){
 if(photoMode==='free')return true;
 const [x,y,z]=landmarks[photoMode].aim,dx=s.x-x,dz=s.z-z;
 return Math.cos(s.yaw-Math.atan2(dx,dz))>.97&&Math.abs(s.pitch-Math.atan2(y-1.62,Math.hypot(dx,dz)))<.205
}
function startPhoto(id){
 if(id!=='free'&&(!storyById(id)||s.stage<4)||s.failed)return;
 if(carrying()||puffTime>0||lesson.mode==='live'||shot.mode==='flying'||shot.mode==='return')return toast('Сначала закончи текущее действие');
 closePage();photoMode=id;lastHint='';
 const [x,z]=landmarks[id]?.spot||[0,0];
 ball.visible=false;spotHalo.position.set(x,.087,z);
 $('hud').classList.add('takingPhoto');finder.hidden=false;
 $('photoName').textContent=tr(landmarks[id]?.title||'Камера');
 $('photoBack').textContent=tr('Выйти');
 $('notice').hidden=true;
 hudStatus();updateMap()
}
function endPhotoMode(goBack){
 if(!photoMode)return;
 photoMode='';exposing=false;spotHalo.visible=false;ball.visible=true;
 $('hud').classList.remove('takingPhoto');finder.hidden=true;lastHint='';
 camera.zoom=1;camera.updateProjectionMatrix();hudStatus();updateMap();
 if(goBack)openPage('camera')
}
$('photoBack').onclick=()=>endPhotoMode(true);
function photoWaypoint(){
 const [x,z]=landmarks[photoMode].spot;
 if(z>12&&s.z<=5.65)return Math.abs(s.x-12)>1?[12,5.1]:[12,12.87];
 if(z<6&&s.z>=12.02)return Math.abs(s.x-12)>1?[12,12.8]:[12,5];
 if(s.z>5.65&&s.z<12.02)return [12,z>12?12.8:5];
 if(s.z>14.45)return [0,13];
 if(s.z<2.43&&(Math.abs(x-s.x)>4||x> -4&&s.x< -4)){
  const gate=s.x< -4?s.x:s.x>20?26.25:Math.round(s.x/8)*8;
  return [gate,3.56]
 }
 return [x,z]
}
function lookAtSpot(){
 if(!photoMode)return;
 const [x,z]=photoWaypoint();
 s.yaw=Math.atan2(s.x-x,s.z-z);s.pitch=-.22
}
function framePicture(){
 if(!photoMode)return;
 const [x,y,z]=landmarks[photoMode].aim;
 s.yaw=Math.atan2(s.x-x,s.z-z);s.pitch=Math.atan2(y-1.62,Math.hypot(s.x-x,s.z-z))
}
function takePicture(){
 if(photoMode&&photoNear()&&photoAimed())exposing=true
}
function photoPrompt(){
 if(!photoMode)return null;
 if(photoMode==='free')return [tr('Камера'),'Снять',takePicture];
 if(!photoNear()){
  const [x,z]=photoWaypoint();
  const turn=directionTo(x,z);
  const target=landmarks[photoMode].spot;
  const hint=x!==target[0]||z!==target[1]?(x===12?'К переходу':'К выходу'):'К метке';
  if(x===12&&((s.z>=12.02&&z<6)||(s.z<=5.65&&z>12))&&crossingBlocked())return ['Подожди, пока проедут машины'];
  return [turn+'  '+hint+' · '+Math.ceil(Math.hypot(s.x-x,s.z-z))+' м','Повернуться к метке',lookAtSpot]
 }
 if(!photoAimed())return ['Ты на месте · поймай объект в кадр','Навести камеру',framePicture];
 return ['В кадре · '+landmarks[photoMode].title,'Снять',takePicture]
}
function photoFrame(){
 if(!photoMode)return;
 const near=photoNear(),w=cropSize(),h=w*.75;
 const zoom=near&&photoMode!=='free'?2*Math.tan(camera.fov*Math.PI/360)*h/(innerHeight*1.52):1;
 if(Math.abs(camera.zoom-zoom)>.0001){camera.zoom=zoom;camera.updateProjectionMatrix()}
 if(finder.dataset.size!==String(w)){
  finder.dataset.size=String(w);finder.style.setProperty('--shot-width',w+'px')
 }
 finder.classList.toggle('near',near);
 finder.classList.toggle('framed',near&&photoAimed());
 spotHalo.visible=!near
}
function finishExposure(){
 if(!exposing)return;
 exposing=false;
 if(!photoMode||!photoNear()||!photoAimed()||!play())return;
 // Read immediately after WebGL draws, before its back buffer is recycled. No DOM or device camera.
 const id=photoMode,w=Math.round(canvas.width*cropSize()/innerWidth),h=Math.round(w*.75);
 const picture=document.createElement('canvas');picture.width=640;picture.height=480;
 const ctx=picture.getContext('2d');
 ctx.drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,640,480);
 const url=picture.toDataURL('image/jpeg',.84);
 if(!url.startsWith('data:image/jpeg;base64,'))return toast('Не удалось сохранить снимок');
 if(id==='free')return saveFreePhoto(url);
 let saved=true;
 try{localStorage.setItem(photoKey(id),url)}catch{saved=false}
 photoCache.set(id,url);
 district.photos[id]={day:dayNumber(),time:Math.floor(s.clock%1440)};
 if(!district.featured)district.featured=id;
 yardEvent('picture',id);
 endPhotoMode(false);sync();openDistrict('album',id);
 if(!saved)toast('Фото доступно до закрытия страницы. Скачай его из альбома.');
 else if(!yardInbox.length)yardChime()
}
function featurePhoto(id){
 if(!readPhoto(id))return;
 district.featured=id;sync();openDistrict('album',id)
}
function exportPhoto(id){
 const data=readPhoto(id);if(!data)return;
 const link=document.createElement('a');
 link.download='bolt-'+id+'.jpg';link.href=data;
 document.body.append(link);link.click();link.remove()
}
function boardPrompt(x,z){
 if(s.stage>=4&&z>=12.02&&Math.abs(x+6)<2.78&&district.featured)return ['Фото со двора · '+landmarks[district.featured].title,'Фотоальбом',()=>openDistrict('album',district.featured)]
}

// A favourite becomes a billboard on the garage opposite the court.
function photoPlane(parent,x,y,z,width,height,resolution){
 const paper=document.createElement('canvas');
 paper.width=resolution;paper.height=Math.round(resolution*height/width);
 const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const plane=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}));
 plane.position.set(x,y,z);parent.add(plane);
 return {ctx:paper.getContext('2d'),plane,map}
}
const photoBoard=group(scene,-6,1.717,14.73);
photoBoard.rotation.y=Math.PI;photoBoard.visible=false;
obj(photoBoard,0x293f51,0,0,-.068,4.87,2.94,.104);
obj(photoBoard,0xddebeb,0,1.525,0,5.08,.12,.34);
strip(photoBoard,0xffd49f,0,1.447,.122,4.68,.041,.067);
const boardPanel=photoPlane(photoBoard,0,0,.002,4.72,2.8,944);
let lastPhoto,lastBoardLang,boardVersion=0;
function refreshPhotoBoard(){
 const id=district.featured,url=id?readPhoto(id):'';
 if(lastPhoto===url&&lastBoardLang===s.lang)return;
 lastPhoto=url;lastBoardLang=s.lang;
 const serial=++boardVersion;
 photoBoard.visible=false;
 if(!url||typeof Image==='undefined')return;
 const still=new Image();
 still.onload=()=>{
  if(serial!==boardVersion)return;
  const {ctx:c,map}=boardPanel;
  c.fillStyle='#ffcb6b';c.fillRect(0,0,944,560);
  c.fillStyle='#102239';c.fillRect(0,0,674,560);
  c.drawImage(still,16,16,642,482);
  c.fillStyle='#fff9e7';c.font='800 30px Arial';c.fillText(tr(landmarks[id].title).toUpperCase(),24,539,461);
  c.font='700 23px Arial';c.fillText(tr('День')+' '+district.photos[id].day,506,538,141);
  c.fillStyle='#182437';
  c.font='900 72px Arial';
  c.fillText(tr('Наш').toUpperCase(),694,97,225);
  c.fillText(tr('Двор').toUpperCase(),694,168,224);
  c.font='700 25px Arial';c.fillText('GSK / 01',702,524);
  c.beginPath();c.arc(810,333,94,0,Math.PI*2);c.fill();
  c.fillStyle='#ffcb6b';c.font='900 139px Arial';c.fillText('✦',751,379);
  map.needsUpdate=true;photoBoard.visible=needsFrame=true
 };
 still.src=url
}
// The sign and its preview share the same six emblems, lettering and colours.
const emblems={
 garage:'M30 3 9 28h13l-4 17 21-26H26Z',
 hoop:'M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42M4 24h40M24 3v42M10 9q20 16 0 30M38 9q-20 16 0 30',
 plant:'M4 20q20 24 40 0M6 22l-3 9m11-3-4 10m14-6v10m10-14 4 10m4-16 3 9',
 mural:'M24 4v40M4 24h40M10 10l28 28M10 38l28-28M18 7l6 6 6-6M18 41l6-6 6 6',
 tree:'M17 35V11l23-6v25M17 18l23-6M17 35a7 5 0 1 1-14 0 7 5 0 1 1 14 0M40 30a7 5 0 1 1-14 0 7 5 0 1 1 14 0',
 stop:'M4 11h40v26H4zM10 24h12m-6-6v12m14-9h1m5 7h1'
};
const customFace=photoPlane(rooms[0].roof,0,4.61,2.202,5.48,.88,1024);
const signLights=group(rooms[0].a),signMat=new T.MeshBasicMaterial({color:0xffffff});
for(const j of [-1,1]){
 const tube=obj(signLights,white,j*3.59,2.65,2.064,.084,2.79,.075);
 tube.material=signMat;tube.castShadow=false
}
signLights.visible=customFace.plane.visible=false;
let lastSign;
function signLabel(card){
 return district.sign||tr(card.theme).toUpperCase()
}
function repaintName(){
 const card=storyById(district.theme);
 const enabled=!!card&&storyDone(card)&&s.stage>=4;
 const stamp=enabled?[card.id,district.sign,s.lang].join(':'):'';
 if(stamp===lastSign)return;
 lastSign=stamp;
 rooms[0].nameplate.visible=!enabled;
 signLights.visible=customFace.plane.visible=enabled;
 if(!enabled)return;
 const {ctx:c,map}=customFace;
 signMat.color.set(card.color);
 c.fillStyle=card.base;c.fillRect(0,0,1024,165);
 c.strokeStyle=card.color;c.lineWidth=7;c.lineJoin=c.lineCap='round';
 c.shadowColor=card.color;c.shadowBlur=15;
 c.strokeRect(12,12,1000,141);
 if(typeof Path2D==='function'){
  c.save();c.translate(43,27);c.scale(2.33,2.33);c.lineWidth=3.4;c.stroke(new Path2D(emblems[card.id]));c.restore()
 }
 c.font='900 84px Arial';c.fillStyle=card.color;c.textAlign='center';c.textBaseline='middle';
 c.fillText(signLabel(card),520,87,677);
 c.shadowBlur=0;c.font='900 60px Arial';c.fillText('01',935,86);
 map.needsUpdate=true
}
function syncDistrictArt(){repaintName();refreshPhotoBoard()}
function nightSign(now){
 if(!signLights.visible)return;
 // Available to everyone who finished the whole set. Keep the tubes steady in reduced motion.
 if(district.completed.length===storyCards.length&&!reduceYardMotion){
  signMat.color.setHSL?.((now*.000064)%1,.87,.7)
 }
}
const reduceYardMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function applyName(id){
 const card=storyById(id);
 if(id&&(!card||!storyDone(card)))return;
 district.theme=id;
 const name=$('signInput')?.value;
 if(typeof name==='string')district.sign=Array.from(name.trim()).slice(0,15).join('');
 sync();openDistrict('sign');toast('Двор · Вывеска обновлена')
}
