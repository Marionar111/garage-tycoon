'use strict';
// Preserve postcard identifiers for photos stored by previous releases.
// The square brackets mark the actual 4:3 crop, independent of screen orientation.
const landmarks={
 garage:{title:'Родные ворота',where:'На тротуаре перед боксом 01',spot:[0,5.08],aim:[0,2.88,1.66]},
 hoop:{title:'Кольцо со двора',where:'На площадке слева от мойки',spot:[-10,-.3],aim:[-10,2.5,-6.45]},
 plant:{title:'Тёплый север',where:'Слева на площадке, у ТЭЦ',spot:[-12.4,1.4],aim:[-22.8,7.9,-3]},
 mural:{title:'Закат у ПВЗ',where:'Через переход, между ПВЗ и аркой',spot:[6,12.77],aim:[6,1.93,17.1]},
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
const finder=$('finder');
// Render a close portrait with its own short lens. Only the game world is photographed.
let studio32=null,pose32=0
function portrait32(){
 const world=new T.Scene(),eye=new T.PerspectiveCamera(54,1,.05,6)
 const fill=new T.HemisphereLight(0xfff5ec,0xb7b5e3,1.66)
 const main=new T.DirectionalLight(0xffeed9,2.1),rim=new T.DirectionalLight(0xa6c8ff,3.8)
 main.position.set(-3,4,4);rim.position.set(1,2,-3);world.add(fill,main,rim)
 const model=buildLook({shirt:0x155565,trim:0xffae35,skin:0xea9d67,hair:0x321f26,fit:0,style:'hat',hat:0xed7032,iris:0x307367,selfie:true})
 world.add(model.rig)
 const {head,limbs}=model
 const shades=group(head,0,-.015,.207)
 for(const j of [-1,1]){
  const lens=group(shades,j*.074,0,0);lens.rotation.y=j*.27
  soft(lens,0x141727,0,0,0,.082,.062,.016)
  soft(lens,0x5babc3,-.024,.018,.016,.009,.031,.003).rotation.z=-.66
  soft(lens,0xd7faff,-.004,.029,.016,.004,.014,.003).rotation.z=-.66
  obj(shades,0x251d31,j*.161,.009,-.092,.014,.017,.19).rotation.y=-j*.24
 }
 obj(shades,0x201e2e,0,.011,0,.056,.013,.012)
 mergeFixed(shades,[],true)
 const surprise=group(head,0,-.107,.184)
 soft(surprise,0x401c29,0,0,.006,.046,.039,.011)
 soft(surprise,0xe37578,0,-.022,.014,.024,.009,.004)
 const palm=limbs[3].elbow,peace=group(palm,0,-.362,0)
 for(const j of [-1,1])soft(peace,0xea9d67,j*.041,-.092,0,.022,.104,.024).rotation.z=j*.273
 const beauty=group(head)
 for(const j of [-1,1]){
  soft(beauty,0x40202a,j*.024,-.106,.186,.035,.01,.006).rotation.z=j*.19
  soft(beauty,white,j*.02,-.105,.191,.023,.005,.003).rotation.z=j*.17
 }
 return {world,eye,fill,model,shades,peace,beauty,surprise,reverse:new T.PerspectiveCamera()}
}
function cameraView32(view,world=scene){
 if(photoMode!=='selfie'){ultra.draw(view,world);return}
 const {eye,fill,model,shades,peace,beauty,surprise,reverse}=studio32??=portrait32()
 reverse.position.copy(view.position)
 reverse.rotation.set(-view.rotation.x,view.rotation.y+Math.PI,0,'YXZ')
 reverse.aspect=view.aspect;reverse.fov=view.fov;reverse.far=view.far;reverse.near=view.near
 reverse.updateProjectionMatrix();ultra.draw(reverse,world)
 const frac=.75*cropSize()/innerHeight
 eye.fov=Math.atan(.56/frac)*360/Math.PI;eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix()
 eye.position.set(0,1.70,1.2)
 const t=sceneTime*.001,lean=Math.sin(t*2)*.012,fun=pose32===3
 model.rig.position.set([-.13,-.145,.096,0][pose32],lean,0)
 model.head.rotation.set(.025,[.12,.13,-.17,0][pose32],[-.11,.16,-.17,.08][pose32]+lean)
 model.eyes.scale.y=fun?1.14:1
 shades.visible=pose32===2;peace.visible=pose32===1;beauty.visible=!fun;surprise.visible=fun
 const left=model.limbs[1],right=model.limbs[3]
 left.rotation.set(fun?-.45:-1.19,0,fun?-.39:-.16);left.elbow.rotation.set(fun?-2.4:-.39,0,fun?.59:.1)
 right.rotation.set(fun?-.45:pose32===1?-.61:-.15,0,fun?.39:pose32===1?.43:.11)
 right.elbow.rotation.set(fun?-2.4:pose32===1?-2.32:-.24,0,fun?-.59:pose32===1?-.25:0)
 fill.intensity=1.2+.49*skyLight.intensity
 const clear=renderer.autoClear
 try{renderer.autoClear=false;renderer.clearDepth();renderer.render(studio32.world,eye)}
 finally{renderer.autoClear=clear}
}
function switchLens32(){
 if(!photoMode||exposing)return
 photoMode=photoMode==='free'?'selfie':'free';lastHint='';photoUI32()
}
function nextPose32(){
 if(photoMode==='selfie'){pose32=(pose32+1)%4;photoUI32()}
}
function photoUI32(){
 const self=photoMode==='selfie',pose=$('pose32')
 $('photoName').textContent=self?words('Селфи','Selfie'):tr('Камера')
 $('lens32').textContent='↻  '+(self?words('Основная','Rear'):words('Селфи','Selfie'))
 pose.hidden=!self
 pose.textContent=words(['Улыбка','Два пальца','На стиле','Вот это да!'][pose32],['Smile','Peace','Cool','Whoa!'][pose32])+'  ›'
}
$('lens32').onclick=switchLens32
$('pose32').onclick=nextPose32
$('snap32').onclick=takePicture


function directionTo(x,z){
 const yaw=Math.atan2(s.x-x,s.z-z);
 const turn=s.yaw-yaw;
 return ['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(turn*4/Math.PI)%8+8)%8]
}
function cropSize(){return Math.floor(Math.min(innerWidth*.9,innerHeight*.884)/4)*4}
function startPhoto(id){
 if(!['free','selfie'].includes(id)||s.failed)return;
 if(puffTime>0||lesson.mode==='live'||shot.mode==='flying'||shot.mode==='return')return toast('Сначала закончи текущее действие');
 closePage();photoMode=id;lastHint='';
 ball.visible=false;
 $('hud').classList.add('takingPhoto');finder.hidden=false;
 photoUI32();photoFrame();
 $('photoBack').textContent=tr('Выйти');
 $('notice').hidden=true;
 hudStatus();updateMap()
}
function endPhotoMode(goBack){
 if(!photoMode)return;
 photoMode='';exposing=false;ball.visible=true;
 $('hud').classList.remove('takingPhoto');finder.hidden=true;lastHint='';
 camera.zoom=1;camera.updateProjectionMatrix();hudStatus();updateMap();
 if(goBack)openPage('camera')
}
$('photoBack').onclick=()=>endPhotoMode(true);
function takePicture(){if(photoMode)exposing=true}
function photoPrompt(){return photoMode?[tr('Камера'),'Снять',takePicture]:null}
function photoFrame(){
 if(!photoMode)return;
 const w=cropSize();
 if(finder.dataset.size!==String(w)){
  finder.dataset.size=String(w);finder.style.setProperty('--shot-width',w+'px')
 }
 finder.classList.add('near','framed')
}
function finishExposure(){
 if(photoMode&&s.atHome)photoFrame()
 if(!exposing)return;
 exposing=false;
 if(!photoMode||!play())return;
 capture25()
}
function capture25(){
 // Read immediately after WebGL draws, before its back buffer is recycled. No DOM or device camera.
 const w=fly24?canvas.width:Math.round(canvas.width*cropSize()/innerWidth),h=fly24?canvas.height:Math.round(w*.75);
 const picture=document.createElement('canvas');const scale=fly24?Math.min(1,1024/Math.max(w,h)):Math.min(1024,Math.max(640,w))/w;picture.width=Math.round(w*scale);picture.height=Math.round(h*scale);
 const ctx=picture.getContext('2d');
 ctx.drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,picture.width,picture.height);
 const url=picture.toDataURL('image/jpeg',.84);
 if(!url.startsWith('data:image/jpeg;base64,'))return toast('Не удалось сохранить снимок');
 saveFreePhoto(url)
}
function exportPhoto(id){
 const data=readPhoto(id);if(!data)return;
 const link=document.createElement('a');
 link.download='bolt-'+id+'.jpg';link.href=data;
 document.body.append(link);link.click();link.remove()
}
function boardPrompt(x,z){
 if(s.stage>=4&&z>=12.02&&Math.abs(x+6)<2.78&&district.featured)return ['Фото со двора · '+landmarks[district.featured].title,'Фотоальбом',()=>{previewId=district.featured;openPage('camera')}]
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
  c.fillText(tr('Гараж').toUpperCase(),694,168,224);
  c.font='700 25px Arial';c.fillText('GSK / 01',702,524);
  c.beginPath();c.arc(810,333,94,0,Math.PI*2);c.fill();
  c.fillStyle='#ffcb6b';c.font='900 139px Arial';c.fillText('✦',751,379);
  map.needsUpdate=true;photoBoard.visible=needsFrame=true
 };
 still.src=url
}
// The sign and its preview share the same six emblems, lettering and colours.
const emblems={
 mega:'M3 11 14 22 24 6 34 22 45 11 40 36H8ZM9 42h30',
 garage:'M30 3 9 28h13l-4 17 21-26H26Z',
 hoop:'M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42M4 24h40M24 3v42M10 9q20 16 0 30M38 9q-20 16 0 30',
 plant:'M4 20q20 24 40 0M6 22l-3 9m11-3-4 10m14-6v10m10-14 4 10m4-16 3 9',
 mural:'M24 4v40M4 24h40M10 10l28 28M10 38l28-28M18 7l6 6 6-6M18 41l6-6 6 6',
 tree:'M17 35V11l23-6v25M17 18l23-6M17 35a7 5 0 1 1-14 0 7 5 0 1 1 14 0M40 30a7 5 0 1 1-14 0 7 5 0 1 1 14 0',
 stop:'M4 11h40v26H4zM10 24h12m-6-6v12m14-9h1m5 7h1'
};
const megaFrame=group(rooms[0].roof,0,4.61,2.184);
obj(megaFrame,0x461e48,0,0,-.045,5.94,1.08,.09);
for(const j of [-1,1]){
 obj(megaFrame,0xd18c45,0,j*.496,.014,5.79,.069,.056);
 for(let k=-13;k<=13;k++)obj(megaFrame,0xffeb9b,k*.212,j*.495,.052,.04,.04,.04,new T.IcosahedronGeometry(1,0));
 for(let k=0;k<3;k++)obj(megaFrame,0xffbd3d,j*(2.89+.14*k),0,.06,.085,.59-k*.12,.063).rotation.z=-j*.33
}
mergeFixed(megaFrame,[],true);megaFrame.visible=false;
const customFace=photoPlane(rooms[0].roof,0,4.61,2.202,5.48,.88,1024);
const signLights=group(rooms[0].a),signMat=new T.MeshBasicMaterial({color:0xffffff});
for(const j of [-1,1]){
 const tube=obj(signLights,white,j*3.59,2.65,2.064,.084,2.79,.075);
 tube.material=signMat;tube.castShadow=false
}
signLights.visible=customFace.plane.visible=false;
const faces27=[customFace, ...[1,2].map(i=>photoPlane(rooms[i].roof,0,4.61,2.202,5.48,.88,1024)),photoPlane(scene,26.25,4.34,2.29,5.52,.89,1024)];
district.mounts??=['','','',''];
district.labels??=['','','',''];
let signRoom=0;
const theme27=i=>i?district.mounts[i]:district.theme;
const title27=i=>i?district.labels[i]:district.sign;
function mount27(room,id){
 if(id==='mega'){
  if(district.theme==='mega')district.theme='';
  district.mounts=district.mounts.map(x=>x==='mega'?'':x)
 }
 if(!room)district.theme=id;else district.mounts[room]=id
}
function signBonus27(room){return theme27(room)==='mega'&&storyDone(megaSign)?1500:0}

function signLabel(card,i){
 return card.id==='mega'?words('СУПЕР МЕГА','SUPER MEGA'):title27(i)||tr(card.theme).toUpperCase()
}
function repaintName(){
 megaFrame.visible=false;
 faces27.forEach((face,i)=>{
  const card=storyById(theme27(i)),enabled=!!card&&storyDone(card)&&[s.stage>=4,s.stage>=5,s.stage>=8,club.open][i]&&s.sweep?.room!==i;
  face.plane.visible=enabled;
  if(!i){signLights.visible=enabled;if(enabled)signMat.color.set(card.color)}
  if(!enabled)return;
  if(card.id==='mega'){
   if(megaFrame.parent!==scene)scene.add(megaFrame);
   megaFrame.visible=true;megaFrame.position.set(fronts[i],i===3?4.34:4.61,i===3?2.275:2.184)
  }
  const stamp=[card.id,title27(i),s.lang].join(':');
  if(face.stamp===stamp)return;
  face.stamp=stamp;
  const {ctx:c,map}=face;
 c.fillStyle=card.base;c.fillRect(0,0,1024,165);
 c.strokeStyle=card.color;c.lineWidth=7;c.lineJoin=c.lineCap='round';
 c.shadowColor=card.color;c.shadowBlur=15;
 c.strokeRect(12,12,1000,141);
 if(typeof Path2D==='function'){
  c.save();c.translate(43,27);c.scale(2.33,2.33);c.lineWidth=3.4;c.stroke(new Path2D(emblems[card.id]));c.restore()
 }
 c.font='900 84px Arial';c.fillStyle=card.color;c.textAlign='center';c.textBaseline='middle';
 c.fillText(signLabel(card,i),520,87,677);
 c.shadowBlur=0;c.font='900 60px Arial';c.fillText('0'+(i+1),935,86);
 map.needsUpdate=true
 })
}
function syncDistrictArt(){repaintName();refreshPhotoBoard()}
function nightSign(now){
 if(!signLights.visible)return;
 // Available to everyone who finished the whole set. Keep the tubes steady in reduced motion.
 if((district.theme==='mega'||district.completed.length===storyCards.length)&&!reduceYardMotion){
  signMat.color.setHSL?.((now*.000064)%1,.87,.7)
 }
}
const reduceYardMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function applyName(id){
 const card=storyById(id);
 if(id&&(!card||!storyDone(card)))return;
 mount27(signRoom,id);
 const name=$('signInput')?.value;
 if(typeof name==='string'){
  const value=Array.from(name.trim()).slice(0,15).join('');
  if(signRoom)district.labels[signRoom]=value;else district.sign=value
 }
 sync();showStore('signs');toast('Вывеска обновлена')
}
