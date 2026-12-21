'use strict';
const manicure={active:false,elapsed:0,ink:0,pointer:null};
const polishes=['#c3214f','#81235a','#895ed7','#268b82','#f38576','#f3abbe'];
const clients=[
 ['Лера',0xd88c62,0x522b21,0x489e99],
 ['Оля',0xffc7a2,0xe8c389,0x795ca9],
 ['Алина',0x945139,0x292131,0xff8167],
 ['Маша',0xe8a97e,0x983f28,0x425780],
 ['Соня',0xb87957,0x302926,0xee72a4]
];
const roundDetail=new T.SphereGeometry(1,28,18);
function oval(parent,color,x,y,z,w,h,d){
 const m=obj(parent,color,x,y,z,w,h,d,roundDetail);m.castShadow=false;return m
}
function styleGuest(g){
 const index=s.nextClient??0;
 s.nextClient=(index+1+Math.floor(Math.random()*(clients.length-1)))%clients.length;
 const [name,skin,hair,shirt]=clients[index];
 dress(g,{name,skin,hair,shirt,style:['bob','bun','waves','ponytail','bob'][index],female:true,
  glasses:index===0||index===4,height:.81+.014*index,fit:index%3});
}
// The hand is in world space on the salon desk. View from the technician's chair.
const nailDesk=group(scene,6.13,1.13,-1.59);
nailDesk.visible=false;
const skinParts=[],tips=[],skinBase=0xf3b892;
function flesh(...args){const part=oval(clientHand,skinBase,...args);skinParts.push(part);return part}
obj(nailDesk,0xf5dadb,0,0,-.013,.61,.009,.693);
for(const j of [-1,1])obj(nailDesk,0xc18983,j*.277,.005,0,.002,.001,.63);
const clientHand=group(nailDesk);
const cuff=oval(clientHand,0x489e99,0,.068,.328,.093,.069,.222);
flesh(0,.047,.155,.066,.046,.16);
flesh(0,.045,.02,.096,.045,.124);
flesh(.066,.041,.002,.056,.037,.072);
for(let n=0;n<11;n++){
 const a=n*Math.PI/10;
 oval(clientHand,n%2?0xf9efe1:0xd19a48,.069*Math.cos(a),.048+.048*Math.sin(a),.196,.012,.012,.012)
}
const nailPositions=[[-.099,-.159,.019],[-.049,-.198,.021],[.005,-.218,.022],[.061,-.19,.021],[.146,-.071,.025]];
for(let k=0;k<5;k++){
 const [x,z,r]=nailPositions[k],bx=[-.066,-.032,.006,.048,.077][k],bz=k===4?.04:-.039;
 const angle=Math.atan2(bx-x,bz-z),length=Math.hypot(bx-x,bz-z);
 const finger=flesh((x+bx)/2,.035,(z+bz)/2,r*1.14,.026,length*.5+.022);
 finger.rotation.y=angle;
 const body=flesh(x,.031,z,r*1.08,.025,.039);body.rotation.y=angle;
 const nail=oval(clientHand,0xffdfd5,x,.054,z,r*.846,.006,.027);
 nail.rotation.y=angle;
 const gel=oval(clientHand,0xffffff,x,.055,z,r*.83,.0065,.027);
 gel.rotation.y=angle;gel.material=new T.MeshStandardMaterial({roughness:.18});
 const shine=oval(clientHand,0xffede5,x-r*.37,.061,z,.0015,.0008,.011);
 shine.rotation.y=angle;
 tips.push({x,z,r,nail,gel,shine,angle})
}
const brush=group(nailDesk);
cyl(brush,0x2d2330,0,.026,0,.007,.048);
cyl(brush,0xc69b69,0,.069,0,.007,.055);
cyl(brush,0x291e34,0,.135,0,.016,.105);
brush.rotation.z=-.66;brush.rotation.x=-.3;
const nailCamera=new T.PerspectiveCamera(42,1,.008,100);
function enterDesk(){
 const q=manicure,guest=guests[1];
 if(!guest.persona)styleGuest(guest);
 clientHand.position.set(0,0,0);clientHand.scale.x=1;
 Object.assign(q,{second:false,swap:0,firstMatch:false,active:true,elapsed:0,pointer:null,ink:0,last:null,strokes:[0,0,0,0,0]});
 q.colors=Array(5).fill(-1);
 const shade=(s.stats.count[1]+1)%polishes.length;
 q.wish=[shade,shade,(shade+2)%polishes.length,shade,shade];
 q.origin=camera.position.clone();
 q.hired=crew[1].hero.visible;crew[1].hero.visible=false;
 q.hidden=[];
 for(const a of [...basicDesk.children.filter(m=>m.position.x>0&&m.position.x<1.38),crate,pipe,puff,tool,jet,guests[1].limbs[1],guests[1].limbs[3],...nails.children.filter(o=>o.isInstancedMesh||o.isMesh&&o.position.y>1.17&&o.position.x>.09&&o.position.x<1.38)]){
  if(a.visible){a.visible=false;q.hidden.push(a)}
 }
 for(const p of skinParts)p.material=solid8(guest.persona.skin);
 cuff.material=solid8(guest.persona.shirt);
 nailDesk.visible=true;brush.visible=false;
 for(const t of tips)t.gel.visible=t.shine.visible=false;
 sheet.className='manicure';
 sheet.innerHTML='<div class="nailBar"><b>'+guest.persona.name+' · '+rub(4800+nailBonus())+'</b><span id="nailCount">1/2 · 0/5</span>'+btn('Отойти',closePage,'quit')+'</div>'+
 '<div class="nailWish"><span>'+tr('Образец')+' <b>+600 ₽</b></span>'+q.wish.map((color,i)=>'<i style="background:'+polishes[color]+'" id="wish'+i+'">'+(color+1)+'</i>').join('')+'</div>'+
 '<div class="kit"><p>Веди кистью по ногтю от основания к кончику</p><div>'+polishes.map((color,i)=>btn('<i style="background:'+color+'">'+(i+1)+'</i>',()=>pickPolish(i),'swatch')).join('')+'</div>'+btn('Высушить под УФ-лампой',dryNails,'cure')+'</div><div id="paintArea"></div>';
 sheet.querySelector('.cure').hidden=true;pickPolish(0);
 const area=$('paintArea');
 area.onpointerdown=e=>{
  if(q.pointer!==null||q.swap||q.elapsed<.75)return;
  q.pointer=e.pointerId;area.setPointerCapture?.(q.pointer);paintStroke(e)
 };
 area.onpointermove=e=>{if(q.pointer===e.pointerId)paintStroke(e)};
 area.onpointerup=area.onpointercancel=area.onlostpointercapture=()=>{q.pointer=null;q.last=null;brush.visible=false};
}
function pickPolish(i){
 manicure.ink=i;
 sheet.querySelectorAll('.swatch').forEach((el,k)=>{el.classList.toggle('picked',i===k);el.setAttribute('aria-label',tr('Лак')+' '+(k+1))})
}
function nailFrame(dt){
 const q=manicure;
 q.elapsed+=dt;
 if(q.swap){
  q.swap=Math.max(0,q.swap-dt);
  const reach=1-Math.abs(q.swap*2-1);
  clientHand.position.set((q.second?-1:1)*.08*reach,.058*reach,.67*reach);
  if(!q.second&&q.swap<=.5){
   q.second=true;clientHand.scale.x=-1;
   q.strokes.fill(0);q.colors.fill(-1);
   tips.forEach((v,i)=>{
    v.gel.visible=v.shine.visible=false;
    $('wish'+i).classList.remove('matched');$('wish'+i).textContent=q.wish[i]+1
   });
   $('nailCount').textContent='2/2 · 0/5'
  }
 }
 const move=T.MathUtils.clamp(q.elapsed/.83,0,1),t=move*move*(3-2*move);
 nailCamera.aspect=innerWidth/innerHeight;
 const fov=2*Math.atan(Math.max(.297,.248/nailCamera.aspect)/.625)*180/Math.PI;
 nailCamera.fov=camera.fov*(1-t)+fov*t;nailCamera.updateProjectionMatrix();
 const start=q.origin;
 nailCamera.position.set(start.x+(6.13-start.x)*t,start.y+(1.786-start.y)*t+.45*Math.sin(Math.PI*t),start.z+(-1.925-start.z)*t);
 nailCamera.lookAt(6.145,1.18,-1.715);
 renderer.render(scene,nailCamera)
}
function paintStroke(e){
 e.preventDefault();
 const q=manicure;
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},nailCamera);
 const o=ray.ray.origin,d=ray.ray.direction,k=(1.19-o.y)/d.y;
 const x=o.x+d.x*k-6.13,z=o.z+d.z*k+1.59;
 brush.visible=true;brush.position.set(x,.06,z);
 const px=x*clientHand.scale.x;const last=q.last||{x:px,z};q.last={x:px,z};
 const n=Math.min(80,Math.max(1,Math.ceil(Math.hypot(px-last.x,z-last.z)/.005)));
 for(let j=1;j<=n;j++)paintAt(last.x+(px-last.x)*j/n,last.z+(z-last.z)*j/n)
 const count=q.strokes.filter(v=>v===63).length;
 $('nailCount').textContent=(q.second?'2':'1')+'/2 · '+count+'/5';sheet.querySelector('.cure').hidden=count!==5
}
function paintAt(x,z){
 const q=manicure;
 tips.forEach((v,i)=>{
  const cos=Math.cos(v.angle),sin=Math.sin(v.angle),dx=x-v.x,dz=z-v.z;
  const u=dx*cos-dz*sin,l=dx*sin+dz*cos;
  if(Math.abs(u)>v.r+.004||Math.abs(l)>.036)return;
  const row=T.MathUtils.clamp(Math.floor((.027-l)/.009),0,5);
  if(q.colors[i]!==q.ink){q.strokes[i]=0;q.colors[i]=q.ink}
  q.strokes[i]|=1<<row;
  const matched=q.strokes[i]===63&&q.ink===q.wish[i];
  $('wish'+i).classList.toggle('matched',matched);
  $('wish'+i).textContent=matched?'✓':q.wish[i]+1;
  const fraction=q.strokes[i].toString(2).split('1').length-1;
  const f=fraction/6;
  v.gel.visible=true;v.gel.material.color.set(polishes[q.ink]);v.gel.scale.z=.027*f;
  const offset=(row<3?1:-1)*.024*(1-f);
  v.gel.position.set(v.x+sin*offset,.057,v.z+cos*offset);v.shine.visible=f===1
 })
}
function dryNails(){
 if(!manicure.active||manicure.swap||!s.polish||manicure.strokes.some(x=>x!==63))return;
 const q=manicure;
 if(!q.second){
  q.firstMatch=q.colors.every((v,i)=>v===q.wish[i]);q.swap=1;q.pointer=q.last=null;
  sheet.querySelector('.cure').hidden=true;brush.visible=false;
  $('nailCount').textContent=words('Другая рука','Other hand');return
 }
 const matched=q.firstMatch&&manicure.colors.every((v,i)=>v===manicure.wish[i]);
 if(matched)district.nailMatches++;
 s.polish--;finish(1,matched?5400:4800,matched?'В точку! Как на образце.':'Ногти огонь. Пока сушила, мне ещё и фары протёрли.')
}
function leaveDesk(){
 manicure.active=nailDesk.visible=false;crew[1].hero.visible=manicure.hired;
 for(const m of manicure.hidden)m.visible=true;
 sheet.className='';manicure.pointer=null;lastHint=''
}
