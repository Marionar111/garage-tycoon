'use strict'
// Geometry, 2D plans, routes and the planner share the same dimensions in metres.
function suite39(x,w,d,door,side=-1,gap=0){
 const threshold=side*(3.07+gap)
 return {x,z:threshold+side*(.07+d/2),w,d,door,side,threshold}
}
const homes39=[
 ['Родной дом','First home',0,2,'Знакомый двор','The old courtyard'],
 ['Соседний дом','Next door',3000000,2,'Соседняя пятиэтажка. Старый ремонт, ещё одна комната и тот же вид во двор.','An extra room in the next block. Worn finishes and the same courtyard view.',suite39(.85,5.1,3.8,.47)],
 ['ЖК «Сосны»','Pine Grove',4500000,5,'У парка. Большая спальня, окна на сосны и кирпичные дома.','A spacious bedroom overlooking pine trees and brick buildings.',suite39(0,6.8,4.6,-.84)],
 ['ЖК «Тихая река»','Riverside',6200000,9,'Две спальни и панорамное окно гостиной с видом на реку и мост.','Two bedrooms and a panoramic living room overlooking the river and bridge.',suite39(-1.83,3.14,3.95,-1.69),suite39(1.64,3.52,4.42,1.56)],
 ['ЖК «Горизонт»','Horizon',8000000,16,'Из прихожей можно сразу зайти в гардеробную или кухню-гостиную. В тихом крыле две спальни и ванная 12 м². Панорамные окна над парком.','The foyer leads to a walk-in closet and an open-plan kitchen and living room. Two bedrooms and a 12 m² bathroom in a private wing. Panoramic park views.',suite39(-1.61,3.58,5.24,-1.68,-1,1.72),suite39(1.86,3.08,5.24,1.74,-1,1.72),{...suite39(-1.89,3.02,4.1,-1.42,1),closet:true}]
].map(([ru,en,price,level,desc,info,...extra],id)=>{
 const rooms=[{x:0,z:0,w:6.8,d:6},...extra]
 return {id,price,level,rooms,area:Math.round(rooms.reduce((v,r)=>v+r.w*r.d,id===4?12+10.2*1.58+2.34*2.4:7.92)),get name(){return words(ru,en)},get desc(){return words(desc,info)}}
})
const home39=()=>homes39[s.flat.home||0]
const topFlat=()=>s.flat.home===4
const entry39=()=>({x:.65,z:topFlat()?4.61:2.17})
const roomName39=i=>topFlat()?[words('Гостиная','Lounge'),words('Спальня','Bedroom'),words('Детская','Second room'),words('Гардеробная','Walk-in closet')][i]:i?words('Комната ','Room ')+i:words('Гостиная','Living room')
const roomIndex39=(x,z)=>Math.max(0,home39().rooms.findIndex(r=>Math.abs(x-r.x)<=r.w/2+.001&&Math.abs(z-r.z)<=r.d/2+.001))
const current39=()=>roomIndex39(s.flat.x,s.flat.z)
const library39={
 floor:[['Паркет','Parquet',0,'#ac7349'],['Светлый дуб','Pale oak',3800,'#dfbe95'],['Орех','Walnut',5200,'#75412d'],['Керамогранит','Stone',6500,'#a4a8ae'],['Графит','Graphite',5900,'#434951'],['Морёный дуб','Smoked oak',7800,'#44352e'],['Ясень · ёлочка','Ash herringbone',8400,'#c7af91']],
 door:[['Открытый проём','Open doorway',0,'#b3bfc5'],['Дуб','Oak',3200,'#a36842'],['Белая эмаль','White enamel',4600,'#faf6e8'],['Дымчатое стекло','Smoked glass',7900,'#36545e']],
 paper:papers.map(([a,b,c,,v])=>[a,b,v,c])
}
const style39=(id,i)=>({paper:id>1?-1:0,floor:id>1?-1:0,door:id===1&&i?1:0})
function init39(f){
 f.home??=0
 f.styles??=homes39[f.home].rooms.map((_,i)=>style39(f.home,i))
 f.styles[0].paper=f.paper
 f.samples??={floor:[0],door:f.home===1?[0,1]:[0]}
 return f
}
init39(s.flat)
s.properties??={}
// Preserve door-relative offsets in saves made before the private wing was added.
function upgrade391(f){
 if(!f||f.home!==4||f.wing)return
 for(const p of [f,...Object.values(f.plan)])if(p.z<=-3.14)p.z-=1.72
 if(f.x< -3.14)Object.assign(f,{x:-5.68,z:-1.84})
 f.wing=true
}
const closetPortal={x:-.31,z:4.25,w:1.72,d:1.28}
function upgrade392(f){
 if(!f||f.home!==4||f.closet392)return
 const style=f.styles[3]
 style.rail=true
 let stored=0
 for(const [id,p] of Object.entries(f.plan)){
  const a=houseBy[id]
  if(!a||p.z<3.14)continue
  const box={x:p.x,z:p.z,w:p.r%2?a.d:a.w,d:p.r%2?a.w:a.d}
  if(houseHits(box,closetPortal,.02)){
   // Removing the placement keeps the purchased item in this home's stock.
   delete f.plan[id];stored++
  }else if(houseHits(box,railBounds392,.25))style.rail=false
 }
 if(f.x<0&&((f.z>2.72&&f.z<3.39)||(style.rail&&f.z>6.36)))Object.assign(f,{x:.65,z:4.61})
 if(stored)s.notes.unshift(words('Гардеробная · вещи у нового входа перенесены в запас.','Closet · items blocking the new door were moved to storage.'))
 f.closet392=true
}
for(const f of [s.flat,s.properties[4]]){upgrade391(f);upgrade392(f)}
solid30=houseBounds(s.flat.plan)
function newFlat39(home){
 const f=init39({home,wing:home===4,x:.65,z:2.17,visited:false,plan:{},rugReady:true,paper:home>1?-1:0,swatches:[0],finishes:{kitchen:0,bath:0,sink:0},purchased:{kitchen:[0],bath:[0],sink:[0]}})
 upgrade392(f)
 if(home===1)f.plan={flatCouch:{x:-1.55,z:-2.42,r:0},flatPC:{x:1.9,z:-6.04,r:0},flatShelf:initialPlace(houseBy.flatShelf),flatLight:{x:-1.14,z:-6.38,r:0},rug31:{x:.83,z:-6.9,r:0,wall:true}}
 return f
}
function owns39(id){return id===s.flat.home||Object.hasOwn(s.properties,id)}
function release39(){
 if(!interior)return
 // Only free private GPU resources. Standard materials, geometry and TV textures are shared.
 const shared=new Set(mats.values())
 interior.world.traverse(o=>{
  if(o.geometry?.type==='BufferGeometry'||o.userData?.outlook391)o.geometry.dispose?.()
  const m=o.material
  if(!m||shared.has(m)||m===paintedBatch||m===lightBox)return
  shared.add(m)
  if(m.map?.isCanvasTexture)m.map.dispose?.()
  m.dispose?.()
 })
 tvScreen36=null;interior=null
}
function changeHome39(id){
 if(!owns39(id)||s.flat.home===id||sequence||decorating)return
 const old=s.flat,carry=s.moving39??={}
 old.stock={}
 for(const a of houseCatalog)if(s.extras[a.id]){
  if(a.fixed||old.plan[a.id])old.stock[a.id]=true
  else{
   const key=a.family383||a.id
   carry[key]=(carry[key]||0)+1
  }
  if(a.basic)(old.retired??={})[a.id]=true
  delete s.extras[a.id]
 }
 s.properties[old.home]=old
 s.flat=s.properties[id];delete s.properties[id]
 for(const a of houseCatalog)if(s.flat.stock?.[a.id])s.extras[a.id]=true
 delete s.flat.stock
 // Empty slots in the new home take purchased items from shared storage.
 // Worn counterparts keep their position and never travel.
 for(const a of houseCatalog){
  const key=a.family383||a.id
  if(!carry[key]||s.extras[a.id]||a.fixed||a.local39)continue
  if(a.basic&&id<2&&!s.flat.retired?.[a.id]){
   (s.flat.worn??={})['worn'+a.id]=true
   if(s.flat.plan[a.id])s.flat.plan['worn'+a.id]=s.flat.plan[a.id]
   delete s.flat.plan[a.id]
  }
  s.extras[a.id]=true
  if(!--carry[key])delete carry[key]
 }
 solid30=houseBounds(s.flat.plan)
 release39()
 Object.assign(s.flat,entry39())
 s.yaw=s.atHome?.12:s.yaw;s.pitch=s.atHome?-.085:s.pitch
 if(s.atHome)s.flat.visited=true
 lastHint='';houseChoice=houseMessage='';sync()
}
function buyHome39(id){
 const h=homes39[id]
 if(!h||owns39(id)||s.stage<2||s.failed||s.cash<h.price+(s.stage<4?22000:0)||sequence)return false
 spend(words('Квартира · ','Apartment · ')+h.name,h.price)
 s.properties[id]=newFlat39(id);save()
 return true
}
let listing39=null,slide39=0,confirm39=false
function show39(id=null,n=0,confirm=false){
 listing39=id;slide39=n;confirm39=confirm
 openPage('ads')
 const el=sheet.querySelector('.duo-content');if(el)el.scrollTop=confirm?el.scrollHeight:0
}
function horizonPlan(){
 const area=words('м²','m²')
 const spaces=[
  [-340,-300,680,600,words('Кухня-гостиная','Living / kitchen'),40.8],
  [-340,-1010,358,524,words('Спальня','Bedroom'),18.8],
  [32,-1010,308,524,words('Детская','Second room'),16.1],
  [-340,314,302,410,words('Гардеробная','Walk-in closet'),12.4],
  [-24,314,234,240,words('Прихожая','Entry'),5.6],
  [-755,-300,400,304,words('Ванная','Bath'),12],
  [-680,-472,1020,158,words('Холл','Hall'),16.1]
 ]
 return `<svg class="layout39 pent391" viewBox="-795 -1050 1180 1820" xmlns="http://www.w3.org/2000/svg"><g stroke="#284352" stroke-width="10">
 ${spaces.map(([x,z,w,h],i)=>`<rect x="${x}" y="${z}" width="${w}" height="${h}" fill="${i===5?'#b8dee9':i===4||i===6?'#ebddbf':'#faf8ef'}"/>`).join('')}
 <path stroke="#fff" stroke-width="38" d="M-228-479h120M114-479h120M-628-307h120M-228-307h120M-31 365v120M5 307h120M5 554h120"/>
 <path stroke="#52bce3" stroke-width="18" d="M-320-1010H-4M53-1010H320M340-279V279"/>
 <path stroke="#95b5a8" stroke-width="60" d="M-302-20v275"/></g>
 <g fill="#203c51" text-anchor="middle" font-family="system-ui" font-weight="700" font-size="41">${spaces.map(([x,z,w,h,name,num])=>`<text x="${x+w/2}" y="${z+h/2-8}">${name}<tspan x="${x+w/2}" dy="49" font-size="35">${num} ${area}</tspan></text>`).join('')}</g></svg>`
}
function planSVG39(h){
 if(h.id===4)return horizonPlan()
 const low=Math.min(...h.rooms.map(r=>r.z-r.d/2)),high=Math.max(...h.rooms.map(r=>r.z+r.d/2))
 return '<svg class="layout39" viewBox="-680 '+(low*100-40)+' 1080 '+((high-low)*100+80)+'" xmlns="http://www.w3.org/2000/svg"><g stroke="#203c51" stroke-width="11" fill="#faf8ef">'+
 '<rect x="-620" y="-300" width="275" height="312" fill="#d0e7eb"/><rect x="-340" y="-300" width="680" height="600"/><path d="M-340-188v111M6 300h118" stroke="white" stroke-width="16"/><path d="M340-137v274" stroke="#52bce3" stroke-width="19"/><path d="M-302-20v275" stroke="#95b5a8" stroke-width="60"/>'+
 h.rooms.slice(1).map(r=>'<rect x="'+(r.x-r.w/2)*100+'" y="'+(r.z-r.d/2)*100+'" width="'+r.w*100+'" height="'+r.d*100+'"/><path d="M'+(r.door*100-57)+' '+(r.side*310)+'h114" stroke="#fff" stroke-width="45"/><path d="M'+(h.id===1?'340 -625v252':(r.x*100-r.w*28)+' '+((r.z+r.side*r.d/2)*100)+'h'+r.w*56)+'" stroke="#52bce3" stroke-width="18"/>').join('')+
 '</g><g fill="#203c51" text-anchor="middle" font-family="system-ui" font-weight="700" font-size="41"><text x="-480" y="-140">'+words('Ванная','Bath')+'</text>'+h.rooms.map((r,i)=>'<text x="'+r.x*100+'" y="'+r.z*100+'">'+(r.w*r.d).toFixed(1)+' м²</text>').join('')+'</g></svg>'
}
function estateAds39(){
 const photo=(id,n)=>'<img src="homes/'+id+'-'+n+'.jpg?v=39.2" alt="">'
 const area=h=>(h.id===4?3:h.rooms.length)+words('-комн.',' rooms')+' · '+h.area+words(' м²',' m²')+' · '+words('этаж ','floor ')+h.level
 const tag=h=>s.flat.home===h.id?words('Мой дом','My home'):owns39(h.id)?words('В собственности','Owned'):rub(h.price)
 if(listing39==null){
  return '<div class="estate39">'+(s.flat.home?btn('← '+words('Моя первая квартира','My first apartment'),()=>show39(0),'return39'):'')+'<div class="homes39">'+homes39.slice(1).map(h=>btn(photo(h.id,0)+'<strong>'+tag(h)+'</strong><b>'+h.name+'</b><small>'+area(h)+'</small>',()=>show39(h.id),'card39')).join('')+'</div></div>'
 }
 const h=homes39[listing39],id=h.id
 const tabs=[words('Дом','Building'),words('Гостиная','Living room'),words('Комната','Room'),words('Вид','View'),...(id===4?[words('Ванная','Bath'),words('Гардероб','Closet')]:[]),words('План','Plan')]
 const buy=owns39(id)?id===s.flat.home?'<p>✓ '+tag(h)+'</p>':btn(s.atHome?words('Переехать сюда','Move here'):words('Сделать основным домом','Set as home'),()=>{changeHome39(id);show39(id)},'pay39'):
 s.stage<2?'<p>'+words('Сначала арендуй гараж','Rent a garage first')+'</p>':s.cash<h.price+(s.stage<4?22000:0)?'<p>'+words('Не хватает ','Short by ')+rub(h.price+(s.stage<4?22000:0)-s.cash)+(s.stage<4?words(' с учётом резерва 22 000 ₽ на мойку',' including the ₽22,000 car wash reserve'):'')+'</p>':
 confirm39?'<p>'+words('Текущая квартира и её мебель останутся у тебя.','You keep your current home and its furniture.')+'</p>'+btn(words('Подтвердить · ','Confirm · ')+rub(h.price),()=>{buyHome39(id);show39(id)},'pay39')+btn(words('Отмена','Cancel'),()=>show39(id,slide39),'return39'):btn(words('Купить за ','Buy for ')+rub(h.price),()=>show39(id,slide39,true),'pay39')
 return '<div class="estate39">'+btn(words('← К списку','← All homes'),()=>show39(),'return39')+
 (id?btn(slide39===tabs.length-1?planSVG39(h):photo(id,slide39),()=>show39(id,(slide39+1)%tabs.length),'hero39')+'<div class="slides39">'+tabs.map((t,i)=>btn(t,()=>show39(id,i),i===slide39?'active':'')).join('')+'</div>':planSVG39(h))+
 '<strong>'+h.name+'</strong><small>'+area(h)+'</small><p>'+h.desc+'</p>'+(id>1?'<p>'+words('Бетонные стены, стяжка, натяжной потолок. Без мебели. Простой санузел и выводы под кухню.','Concrete walls, bare floors, stretch ceilings. Unfurnished. Basic bathroom and kitchen connections.')+'</p>':'')+buy+'</div>'
}

// A shared opening is reachable from either side. Keep the centre line free for the full travel.
function portals39(){
 return home39().rooms.slice(1).map(r=>r.closet?closetPortal:{x:r.door,z:r.threshold,w:1.28,d:1.72}).concat(topFlat()?[{x:-1.68,z:-3.07,w:1.28,d:1.72}]:[])
}
function pass39(x,z,solids){
 if(!solids.every(b=>Math.abs(x-b.x)>=b.w/2+.19||Math.abs(z-b.z)>=b.d/2+.19))return false
 if(topFlat()){
  if(z>3.32&&z<5.24&&x>-.01&&x<1.86)return true
  if(Math.abs(x-.65)<.39&&Math.abs(z-3.07)<.38)return true
  if(z< -3.34&&z> -4.52&&x> -6.56&&x<3.16)return true
  if(Math.abs(x+1.68)<.39&&Math.abs(z+3.07)<.38)return true
 }
 const rooms=home39().rooms
 for(let i=1;i<rooms.length;i++){
  const r=rooms[i]
  if(r.closet?Math.abs(z-closetPortal.z)<.39&&Math.abs(x-closetPortal.x)<.38:Math.abs(x-r.door)<.39&&Math.abs(z-r.threshold)<.38)return true
  if(Math.abs(x-r.x)<=r.w/2-.23&&Math.abs(z-r.z)<=r.d/2-.23)return true
 }
 return false
}
function routes39(solids,plan){
 // A 10 cm grid covers the widest apartment. Queue each cell once.
 const home=home39(),goals=topFlat()?[[-56,-39,2],[6,46,2]]:[[-30,-13,1.5]]
 const seen=new Uint8Array(128*200),todo=new Uint16Array(seen.length)
 let tail=0
 function queue(n){if(!seen[n]){seen[n]=1;todo[tail++]=n}}
 queue(131*128+86)
 for(const r of home.rooms.slice(1))goals.push(r.closet?[-9,42,1.9]:[r.door*10,r.threshold*10+r.side*5,1.9])
 if(!clearRoom30(.65,2.17,solids))return false
 if(s.flat.x>=-3.14)goals.push([s.flat.x*10,s.flat.z*10,1.6])
 for(const [k,p] of Object.entries(plan))if(['flatPC','studio39','flatLight','tv31'].includes(k)||['bed','bed391'].includes(houseBy[k]?.kind))goals.push([p.x*10,p.z*10,k==='flatLight'?11:15])
 for(const goal of goals)goal.push(roomIndex39(goal[0]/10,goal[1]/10))
 for(let i=0;i<tail;i++){
  const id=todo[i],x=id%128-80,z=Math.floor(id/128)-110
  if(!clearRoom30(x/10,z/10,solids))continue
  for(let j=goals.length-1;j>=0;j--){
   const [u,v,r,room]=goals[j]
   if((x-u)**2+(z-v)**2<r*r&&roomIndex39(x/10,z/10)===room)goals.splice(j,1)
  }
  if(!goals.length)return true
  queue(id+1);queue(id-1);queue(id+128);queue(id-128)
 }
 return false
}
function inside39(b){
 const r=home39().rooms[roomIndex39(b.x,b.z)]
 return Math.abs(b.x-r.x)+b.w/2<=r.w/2-.079&&Math.abs(b.z-r.z)+b.d/2<=r.d/2-.039
}
function concrete39(c){
 c.fillStyle='#a7a5a0';c.fillRect(0,0,256,256)
 let seed=221
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let n=0;n<6300;n++){
  c.fillStyle=n%2?'#55554c12':'#fffffb1c'
  const u=n<120?34:n<1200?4:1
  c.fillRect(rnd()*256,rnd()*256,u*rnd()+1,u*rnd()+1)
 }
 c.fillStyle='#22252624';c.fillRect(0,0,1,256)
 for(const x of [22,234])c.fillRect(x,96,5,5)
}
function floorPaint39(c,i){
 if(i<0){concrete39(c);return}
 if(i===5||i===6)return timber391(c,i)
 const color=library39.floor[i]?.[3]||'#afaead'
 c.fillStyle=color;c.fillRect(0,0,256,256)
 for(let k=0;k<1100;k++){
  c.fillStyle=k%2?'#ffffff10':'#06101a0b'
  c.fillRect(k*79%256,(k*59+Math.floor(k/256)*37)%256,i<0||i>2?2:23,1)
 }
 c.strokeStyle='#34251f59';c.lineWidth=1
 if(i===3||i===4||i<0){for(let x=0;x<256;x+=128)for(let y=0;y<256;y+=128)c.strokeRect(x,y,128,128)}
 else for(let j=0;j<12;j++)for(let n=-1;n<2;n++){
  const x=n*256+(j*107)%256,z=j*256/12
  c.fillStyle=j%3===0?'#57220518':'#ffffff09';c.fillRect(x,z,256,256/12);c.strokeRect(x,z,256,256/12)
 }
}
function roomShell39(world,shell,first,light){
 const home=home39(),newBuild=home.id>1,b=(...v)=>obj(shell,...v)
 const paints=[],doors=[],lamps=[],rail=topFlat()?closetRail392(world):null
 const finish=(r,wall,axis,x,z,len,y=1.33,h=2.66)=>{
  if(len<=.001)return
  const mesh=b(0xc4bfb4,x,y,z,axis?.068:len,h,axis?len:.068)
  wall.wall(mesh,len,h)
 }
 function glazed(r,axis,pos,length,x,z,wide,wall){
  const u=wide?length-.42:Math.min(length-.6,2.52),base=wide?.084:.76,top=wide?2.54:2.33
  function part(c,offset,y,w,h,d){
   return b(c,x+(axis?0:offset),y,z+(axis?offset:0),axis?d:w,h,axis?w:d)
  }
  function slab(u,y,w,h){wall.wall(part(0xd0bea5,u,y,w,h,.115),w,h)}
  for(const a of [-1,1])slab(a*(u+length)/4,1.33,(length-u)/2,2.66)
  slab(0,base/2,u,base);slab(0,(2.66+top)/2,u,2.66-top)
  for(const y of [base,top])part(0x273945,0,y,u+.08,.072,.155)
  const n=wide?Math.ceil(u/1.26):3
  for(let j=0;j<=n;j++)part(0x223342,-u/2+u*j/n,(base+top)/2,.057,top-base,.128)
  if(!wide)part(0xeee9e2,0,base,u+.14,.053,.27)
 }
 for(const [i,r] of home.rooms.entries()){
  const wall=i?roomPaper():first
  const cv=document.createElement('canvas');cv.width=cv.height=256
  const tex=new T.CanvasTexture(cv);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace
  tex.repeat?.set(r.w/2.5,r.d/2.5)
  const floor=obj(world,white,r.x,-.036,r.z,r.w+.01,.084,r.d+.01)
  floor.material=new T.MeshStandardMaterial({map:tex,roughness:.79})
  paints.push({wall,cv,tex})
  if(i){
   b(0xfaf8f1,r.x,2.73,r.z,r.w+.16,.14,r.d+.16)
   const left=r.x-r.w/2,right=r.x+r.w/2
   const rear=r.threshold+.036*r.side,far=r.z+r.side*(r.d/2+.034)
   const frame=group(world)
   if(r.closet){
    // Full-height party walls face the shared landing. The pocket door opens off the foyer.
    finish(r,wall,true,left-.034,r.z,r.d+.136)
    for(const z of [rear,far])finish(r,wall,false,r.x,z,r.w+.006)
    for(const [start,end] of [[3.07,3.65],[4.85,7.308]])finish(r,wall,true,right+.034,(start+end)/2,end-start)
    finish(r,wall,true,right+.034,4.25,1.2,2.43,.46)
    frame.position.set(closetPortal.x,0,closetPortal.z)
    frame.rotation.y=-Math.PI/2
   }else{
    for(const side of [-1,1]){
     if(home.id===1&&side===1)glazed(r,true,0,r.d,right+.05,r.z,false,wall)
     else finish(r,wall,true,r.x+side*(r.w/2+.034),r.z,r.d+.136)
    }
    if(home.id===1)finish(r,wall,false,r.x,far,r.w+.004)
    else glazed(r,false,0,r.w,r.x,far+r.side*.016,home.id>=3,wall)
    for(const [a,end] of [[left,r.door-.6],[r.door+.6,right]])finish(r,wall,false,(a+end)/2,rear,end-a)
    finish(r,wall,false,r.door,rear,1.2,2.43,.46)
    frame.position.set(r.door,0,r.threshold)
   }
   for(const a of [-1,1])obj(frame,0x535453,a*.601,1.1,0,.056,2.2,.195)
   obj(frame,0x535453,0,2.211,0,1.26,.072,.195)
   obj(frame,0x888888,0,.003,0,1.24,.025,.22)
   const leaf=group(frame),panel=obj(leaf,white,0,1.102,0,1.153,2.16,.038)
   panel.material=new T.MeshStandardMaterial({color:0xffffff})
   for(const j of [-1,1]){
    obj(leaf,0x272d32,-.44,1.03,j*.041,.043,.31,.043)
    obj(leaf,0xb5a070,.35,1.1,j*.024,.016,2.12,.007)
   }
   doors.push({leaf,panel,r,shift:0,sign:(r.closet||right-r.door>r.door-left)?1:-1})
   lamps.push(light(0xffe6c6,r.x,2.3,r.z,6,6))
  }
  if(newBuild){
   for(const side of [-1,1]){
    b(0x55585e,r.x,2.635,r.z+side*(r.d/2-.043),r.w,.03,.067)
    b(0x55585e,r.x+side*(r.w/2-.041),2.635,r.z,.069,.03,r.d)
    for(const j of [-1,1])cyl(shell,white,r.x+r.w*.31*side,2.629,r.z+j*r.d*.32,.086,.038).material=lightBox
   }
  }else if(i)cyl(shell,white,r.x,2.5,r.z,.215,.173).material=lightBox
 }
 if(newBuild)glazed(home.rooms[0],true,0,6,3.456,0,home.id>=3,first)
 for(const side of [-1,1]){
  const slots=(topFlat()?side===-1?[{door:-1.68}]:[{door:.65}]:home.rooms.slice(1).filter(r=>r.side===side)).sort((a,b)=>a.door-b.door)
  let start=-3.48
  for(const r of slots){
   const end=r.door-.6
   finish(null,first,false,(start+end)/2,side*3.034,end-start)
   finish(null,first,false,r.door,side*3.034,1.2,2.43,.46)
   start=r.door+.6
  }
  finish(null,first,false,(start+3.48)/2,side*3.034,3.48-start)
 }
 if(topFlat())hall391(shell,first,paints[0],light,lamps)
 let last=performance.now()
 return {
  paint(styles){
   if(rail)rail.visible=!!styles[3].rail
   paints.forEach(({wall,cv,tex},i)=>{
    const a=styles[i]
    wall.update(a.paper)
    if(paints[i].last!==a.floor){
     floorPaint39(cv.getContext('2d'),a.floor);tex.needsUpdate=true;paints[i].last=a.floor
    }
   })
   doors.forEach(({leaf,panel},i)=>{
    const n=styles[i+1].door
    leaf.visible=!!n
    panel.material.color.setHex?.(parseInt(library39.door[n][3].slice(1),16))
    panel.material.transparent=n===3;panel.material.opacity=n===3?.67:1
   })
  },
  tick(){
   const now=performance.now(),dt=Math.min(.09,(now-last)/1000);last=now
   for(const a of doors){
    const open=a.r.closet?Math.abs(s.flat.x-closetPortal.x)<1.56&&Math.abs(s.flat.z-closetPortal.z)<1.17:Math.abs(s.flat.x-a.r.door)<1.17&&Math.abs(s.flat.z-a.r.threshold)<1.56
    a.shift=T.MathUtils.clamp(a.shift+dt*(open?6:-2.7),0,1)
    a.leaf.position.x=a.sign*1.155*a.shift*a.shift*(3-2*a.shift)
   }
   for(const l of lamps)l.intensity=2.9+5.5*(1-homeSun31())
  },doors
 }
}

// Facades use the same palette and window rhythm in the listing and the skyline.
function skyline39(shell,id,panes,listing=false){
 const b=(...a)=>obj(shell,...a),snow=0xe6edf6,steel=0x304355
 const level=homes39[id].level,base=listing?0:-(level-1)*2.89
 const palette=[[0xbeb9ad,0x897a68],[0xbeb9ad,0x897a68],[0xb35b43,0x654340],[0xeee7d9,0x4c7c88],[0x3a475e,0xb08959]][id]
 function tower(x,z,rows,w,angle=0){
  const g=group(shell,x,base,z);g.rotation.y=angle
  const part=(...a)=>obj(g,...a),h=rows*2.9
  part(palette[0],0,h/2,0,w,h,7)
  part(snow,0,h+.1,0,w+.3,.2,7.3)
  part(steel,-w*.16,h+.52,0,w*.26,.91,2.4)
  for(const a of [-1,1])part(palette[1],a*(w/2-.31),h/2,3.54,.63,h,.18)
  const n=Math.floor(w/2.5),bay=(w-1.6)/n
  for(let i=0;i<n;i++){
   const u=bay*(i-(n-1)/2)
   if(i%3===0)part(palette[1],u,h/2,3.56,bay,h,.14)
   for(let j=0;j<rows;j++){
    const y=1.53+2.9*j,wide=id>=3
    part(steel,u,y,3.66,bay-.27,wide?2.54:1.88,.12)
    part(white,u,y,3.744,bay-.46,wide?2.34:1.68,.04).material=panes[(i*17+j*31+j*i+rows)%11<6?0:1+(i+j)%3]
    part(steel,u+.16,y,3.78,.064,wide?2.34:1.69,.06)
    if(i%3===1&&id!==4){
     part(palette[1],u,y-.81,3.934,bay,.85,.58)
     part(snow,u,y-.355,3.942,bay,.063,.63)
    }
   }
  }
  for(const side of [-1,1])for(let j=0;j<rows;j++)for(const dz of [-1.6,1.6])
   part(steel,side*(w/2+.03),1.52+j*2.9,dz,.085,1.72,1.48)
  if(listing){
   part(steel,0,1.53,4.06,5.9,3.1,.75)
   for(const a of [-1,1])part(white,a*1.12,1.28,4.48,1.89,2.55,.09).material=panes[1]
   part(palette[1],0,3.23,4.8,7.1,.34,3.04)
   part(snow,0,3.46,4.8,7.16,.14,3.06)
  }
 }
 if(listing)b(snow,0,base-.17,0,145,.31,145)
 const fir=(x,z,h)=>{
  cyl(shell,0x594636,x,base+h*.18,z,.14,h*.36)
  for(let n=0;n<4;n++)for(const a of [0,1]){
   const w=(.245-.042*n)*h
   b(a?snow:0x244d49,x,base+h*(.337+n*.157)+.19*a,z,w*(1-.12*a),h*.48,w*(1-.12*a),pineCone)
  }
 }
 if(listing){
  tower(0,0,[0,5,8,12,19][id],id===1?32:22)
  tower(-24,-5,id*3+3,19,.32);tower(25,-3,id*3+4,20,-.35)
  b(0xa6a7a5,0,.01,18,4,.03,27)
  for(let i=0;i<8;i++)for(const side of [-1,1]){
   const x=side*(4+i*2.25)
   fir(x,9+2*Math.cos(i),3+i%3)
   if(i%2===0){cyl(shell,steel,x,1.81,13,.092,3.6);b(white,x,3.68,13,.48,.56,.48).material=panes[2]}
  }
  return
 }
 return district391(shell,id,panes,base)
}
function homeTrip39(){
 if(!Object.keys(s.properties).length)return goHome()
 openPage('trip39')
}
function trip39(){
 return '<div class="trip39"><small>'+words('МАРШРУТ 12','ROUTE 12')+'</small><h2>'+words('Куда едем?','Where to?')+'</h2>'+homes39.filter(h=>owns39(h.id)).map(h=>btn('<b>'+h.name+'</b><span>'+h.area+' м²　→</span>',()=>{
  changeHome39(h.id);closePage();goHome()
 },'dest39')).join('')+btn(words('Отмена','Cancel'),closePage,'return39')+'</div>'
}
function photoKey39(a,stock=true){
 if(a.local39)return a.local39.replace('flat','old')
 return stock&&a.basic&&!s.extras[a.id]?a.id.replace('flat','old'):a.id
}

const roomAt39=p=>roomIndex39(p.x,p.z)
const scale39=r=>Math.min(6.8/r.w,6/r.d)
function stock39(ed){
 return houseCatalog.filter(a=>hasPiece(a)&&(!ed.plan[a.id]||roomAt39(ed.plan[a.id])===ed.room))
}
function refreshPlan39(ed,room=ed.room,tab=ed.tab){
 ed.room=room;ed.tab=tab;ed.angle=-1
 openPage('plan30')
}
function planNav39(ed){
 const rooms=home39().rooms
 const options=[['furniture','Мебель','Furniture'],['paper','Обои','Wallpaper'],['floor','Пол','Floor']]
 if(rooms.length>1)options.push(['door','Двери','Doors'])
 return '<div class="rail39"><div>'+rooms.map((r,i)=>btn(roomName39(i)+(current39()===i?' •':''),()=>refreshPlan39(ed,i),i===ed.room?'active':'')).join('')+'</div><div>'+options.map(([k,a,b])=>btn(words(a,b),()=>refreshPlan39(ed,ed.room,k),k===ed.tab?'active':'')).join('')+'</div></div>'
}
function bought39(k){return k==='paper'?s.flat.swatches:s.flat.samples[k]}
function bill39(ed,pay=false){
 const list=[]
 let amount=0
 for(const k of Object.keys(library39)){
  const owned=bought39(k)
  for(const i of new Set(ed.styles.map(a=>a[k]))){
   if(i<0||owned.includes(i))continue
   list.push([owned,i]);amount+=library39[k][i][2]
  }
 }
 if(!pay)return amount
 if(s.failed||amount&&s.cash-amount<(s.stage<4?22000:0))return false
 if(amount)spend(words('Отделка · ','Renovation · ')+home39().name,amount)
 for(const [owned,i] of list)owned.push(i)
 s.flat.styles=ed.styles;s.flat.paper=ed.styles[0].paper
 return true
}
const floorViews39=new Map()
function samples39(ed){
 const k=ed.tab
 if(k==='door'&&!ed.room){
  return home39().rooms.slice(1).map((r,i)=>btn('↗ '+roomName39(i+1)+'<br>'+words(...library39.door[ed.styles[i+1].door].slice(0,2)),()=>refreshPlan39(ed,i+1),'planTile portal39')).join('')
 }
 const chosen=ed.styles[ed.room][k]
 return library39[k].map(([ru,en,cost,tint],i)=>{
  let art=''
  if(k==='paper')art='background-image:url('+paperPreview38(i)+')'
  if(k==='floor'){
   if(!floorViews39.has(i)){
    const cv=document.createElement('canvas');cv.width=cv.height=256
    floorPaint39(cv.getContext('2d'),i);floorViews39.set(i,cv.toDataURL())
   }
   art='background-image:url('+floorViews39.get(i)+')'
  }
  const label=bought39(k).includes(i)?words('В наличии','Owned'):rub(cost)
  return btn('<i class="sw39 '+k+'" style="background-color:'+tint+';'+art+'"></i>'+words(ru,en)+'<small>'+label+'</small>',()=>{
   if(chosen===i)return
   rememberPlan();ed.styles[ed.room][k]=i
   const x=sheet.querySelector('.planStock'),top=x?.scrollTop||0,left=x?.scrollLeft||0
   refreshPlan39(ed)
   sheet.querySelector('.planStock')?.scrollTo(left,top)
  },'planTile'+(chosen===i?' selected':''))
 }).join('')
}
function edge39(ed,r){
 const side=r.side||1
 const wall=(pos,z,n)=>'<path d="M'+(pos*100-57)+' '+z+'h114" stroke="'+(library39.door[ed.styles[n].door][3])+'" stroke-width="15"/>'
 if(!ed.room&&topFlat())return '<path d="M-228 -300h120" stroke="white" stroke-width="13"/><text x="-168" y="-265" fill="#394959">'+words('↑ Холл','↑ Hall')+'</text>'
 if(!ed.room)return home39().rooms.slice(1).map((a,i)=>wall(a.door,a.side*300,i+1)).join('')
 if(r.closet){
  const color=library39.door[ed.styles[ed.room].door][3]
  return '<rect x="-340" y="314" width="302" height="410" fill="url(#grid30)" stroke="#51493e" stroke-width="7"/><path d="M-38 368v114" stroke="'+color+'" stroke-width="15"/><text x="-106" y="393" fill="#263643">'+words('Прихожая →','Foyer →')+'</text>'+
   (ed.styles[3].rail?'<rect x="-321" y="656" width="264" height="68" rx="3" fill="#654e40"/><path stroke="#ceb795" stroke-width="4" d="M-231 656v68m101-68v68M-225 684h89"/><text x="-189" y="712" fill="white">'+words('Секция','Storage')+'</text>':'')
 }
 const line=home39().id===1?'M340 -626v252':'M'+(r.x-r.w*.35)*100+' '+(r.z+side*r.d/2)*100+'h'+r.w*70
 return '<rect x="'+(r.x-r.w/2)*100+'" y="'+(r.z-r.d/2)*100+'" width="'+r.w*100+'" height="'+r.d*100+'" fill="url(#grid30)" stroke="#51493e" stroke-width="7"/><path d="'+line+'" stroke="#8abae1" stroke-width="11"/>'+wall(r.door,(r.threshold+side*.07)*100,ed.room)
}
function details39(ed,p){
 const a=houseBy[ed.id],cost=bill39(ed),short=cost&&s.cash-cost<(s.stage<4?22000:0)
 const title=$('planName'),status=$('planStatus'),save=sheet.querySelector('.planApply')
 if(save){save.disabled=!!ed.issue||!!short;save.textContent=words('Сохранить','Save')+(cost?' · '+rub(cost):'')}
 if(ed.tab!=='furniture'){
  const option=library39[ed.tab][ed.styles[ed.room][ed.tab]]
  title.textContent=ed.tab==='door'&&!ed.room?words('Выбери проход','Select doorway'):option?words(...option.slice(0,2)):words('Бетон','Concrete')
  status.textContent=ed.issue||(ed.tab==='door'?words('Двери открываются при приближении.','Doors open automatically as you approach.'):words('Примерь в 3D. Оплата при сохранении.','Preview in 3D. Pay on save.'))
 }else if(!a&&home39().rooms[ed.room].closet){
  title.textContent=roomName39(3)
  status.textContent=ed.issue||words('Секцию с полками и штангой можно снять или вернуть.','Remove or restore the built-in shelving and rail.')
 }else if(!a){
  title.textContent=words('Здесь пока пусто','Empty room')
  status.textContent=ed.issue||words('Купи мебель в HouseShop или убери вещи в запас в другой комнате.','Shop in HouseShop or store items in another room.')
 }else if(!ed.issue&&a.kind==='float391'){
  status.textContent=words('Потяни к стене. Тумба закрепится автоматически.','Drag to a wall to mount automatically.')
 }else if(!ed.issue&&(a.included||a.local39||a.basic&&!s.extras[a.id])){
  status.textContent=words('Старая мебель остаётся в этой квартире.','Worn furniture stays in this apartment.')
 }else if(!ed.issue&&!p)status.textContent=words('Общий запас · нажми на план, чтобы поставить','Shared storage · tap to place')
 if(short)status.textContent=s.stage<4?words('Оставь 22 000 ₽ на запуск мойки','Reserve ₽22,000 for the car wash'):words('Не хватает денег на отделку','Not enough money for finishes')
 status.classList.toggle('warn',!!ed.issue||!!short)
}
function validateHomes39(v,check){
 const flats=v.properties
 check(flats&&!Array.isArray(flats)&&typeof flats==='object'&&!Object.hasOwn(flats,v.flat.home))
 const validate=(id,f)=>{
  check(f&&String(f.home)===id&&Number.isInteger(f.home)&&homes39[id])
  check(Array.isArray(f.styles)&&f.styles.length===homes39[id].rooms.length&&f.styles[0].paper===f.paper)
  for(const key of Object.keys(library39)){
   const valid=i=>Number.isInteger(i)&&i>=0&&i<library39[key].length
   const owned=key==='paper'?f.swatches:f.samples?.[key]
   check(Array.isArray(owned)&&owned.every(valid))
   check(f.styles.every(st=>st&&(valid(st[key])||key!=='door'&&f.home>=2&&st[key]===-1)))
  }
  check([f.x,f.z].every(Number.isFinite)&&f.plan&&f.purchased&&f.finishes)
  for(const k of ['sink','kitchen','bath'])check(Array.isArray(f.purchased[k])&&Number.isInteger(f.finishes[k])&&suites33[k][f.finishes[k]])
  for(const [k,p] of Object.entries(f.plan))check(Object.hasOwn(houseBy,k)&&p&&[p.x,p.z].every(Number.isFinite)&&[0,1,2,3].includes(p.r))
  for(const k of Object.keys(f.stock||{}))check(Object.hasOwn(houseBy,k))
 }
 validate(String(v.flat.home),v.flat)
 for(const [id,f] of Object.entries(flats))validate(id,f)
 for(const [key,n] of Object.entries(v.moving39||{}))check(Object.hasOwn(houseBy,key)&&Number.isSafeInteger(n)&&n>=0)
}

// Shared finishes keep the hall continuous with the living room.
function hall391(shell,wall,paint,light,lamps){
 const b=(...args)=>obj(shell,...args)
 function partition(x,z,w,d,y=1.33,h=2.66){
  const piece=b(0xebe4dc,x,y,z,w,h,d)
  wall.wall(piece,Math.max(w,d),h,w>d?z< -4?x:-x:z)
 }
 function slab(x,z,w,d){
  const f=b(white,x,-.036,z,w,.084,d)
  f.material=new T.MeshStandardMaterial({map:paint.tex,roughness:.79})
  b(0xfaf8f1,x,2.73,z,w+.14,.14,d+.14)
 }
 slab(-1.7,-3.93,10.2,1.58);slab(.93,4.34,2.34,2.4)
 b(0x716458,-1.7,-.034,-3.08,10.2,.067,.18)
 b(0x716458,-1.7,-.034,-4.785,10.2,.067,.18)
 b(0x716458,.93,-.034,3.07,2.34,.067,.18)
 // Flush interior faces all the way to both end walls, including the bathroom lintel.
 for(const x of [-6.835,3.435])partition(x,-3.93,.07,1.72)
 for(const [z,left,openings] of [[-3.105,-6.8,[-5.68,-1.68]],[-4.755,-6.8,[-1.68,1.74]]]){
  let cursor=left
  for(const x of openings){
   partition((cursor+x-.6)/2,z,x-.6-cursor,.07)
   partition(x,z,1.2,.07,2.43,.46)
   cursor=x+.6
  }
  partition((cursor+3.4)/2,z,3.4-cursor,.07)
 }
 // The foyer has a matching opening on its own side of the partition.
 for(const [a,end] of [[3.07,3.65],[4.85,5.61]])partition(-.275,(a+end)/2,.07,end-a)
 partition(-.275,4.25,.07,1.2,2.43,.46)
 partition(2.135,4.34,.07,2.54)
 partition(.93,5.575,2.34,.07)
 for(const [a,end] of [[-.24,.05],[1.25,2.1]])partition((a+end)/2,3.105,end-a,.07)
 partition(.65,3.105,1.2,.07,2.43,.46)
 for(const [x,z] of [[-1.68,-3.07],[.65,3.07]]){
  for(const sign of [-1,1])b(0x555453,x+sign*.6,1.1,z,.046,2.2,.184)
  b(0x555453,x,2.2,z,1.24,.058,.184)
  b(0xa6a098,x,.007,z,1.2,.018,.18)
 }
 // Entry door in the vestibule, with a steel casing and a peephole.
 b(0x292d32,.65,1.115,5.505,1.26,2.23,.112)
 b(0x705344,.65,1.09,5.442,1.145,2.18,.045)
 for(let i=0;i<5;i++)b(0x463327,.65,.36+i*.37,5.414,1.14,.009,.012)
 b(0x20232b,1.084,1.05,5.388,.074,.315,.044)
 b(0xdac099,1.006,1.1,5.337,.199,.035,.057)
 cyl(shell,0xdac099,.65,1.567,5.405,.028,.04).rotation.x=Math.PI/2
 for(const x of [-5.68,-3.63,-1.68,0,1.74,.65]){
  const z=x===.65?4.26:-3.93
  cyl(shell,0x353942,x,2.636,z,.102,.049)
  cyl(shell,white,x,2.606,z,.083,.013).material=lightBox
 }
 for(const x of [-4.94,.18,.65])lamps.push(light(0xffe6c6,x,2.37,x===.65?4.26:-3.94,3,4.8))
}
// Long oak boards or short parquet blocks, with grain parallel to each board.
function timber391(c,n){
 let seed=873
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const board=(x,y,w,h,flip)=>{
  const palette=n===5?['#3e2d27','#493730','#43322d','#543d33','#483630']:['#bd9f7f','#d3ba9a','#c8ae8a','#e0c6a5','#c6a884']
  c.fillStyle=palette[Math.floor(rand()*palette.length)]
  c.fillRect(x,y,w,h)
  for(let i=0;i<32;i++){
   c.fillStyle=i%2?'#fff5ce13':'#10090418'
   const a=rand(),b=rand()
   c.fillRect(x+w*a,y+h*b,flip?.6:w*(1-a)*rand(),flip?h*(1-b)*rand():.65)
  }
  c.strokeStyle='#100a044d';c.lineWidth=.85;c.strokeRect(x,y,w,h)
 }
 if(n===5){
  for(let j=0;j<12;j++)for(let k=-1;k<2;k++)board(k*256+j*107%256,j*256/12,256,256/12,false)
 }else for(let j=-4;j<16;j++)for(let i=-1;i<3;i++){
  const x=(i*8-j%8)*16
  board(x,j*16,64,16,false);board(x+64,j*16,16,64,true)
 }
}

// A suspended cabinet needs a continuous wall behind its full width.
function mount391(a,p,index,rotate=false){
 const r=home39().rooms[index],half=a.w/2+.088
 const choices=[]
 for(let k=0;k<4;k++){
  if(rotate&&k===p.r)continue
  if(k===1&&(!index||home39().id===1))continue
  if(index&&!r.closet&&home39().id!==1&&k===(r.side<0?0:2))continue
  const side=k%2,dx=side?r.w/2-a.d/2-.081:r.w/2-half,dz=side?r.d/2-half:r.d/2-a.d/2-.041
  if(dx<0||dz<0)continue
  const x=r.x+(side?(k===1?dx:-dx):T.MathUtils.clamp(p.x-r.x,-dx,dx))
  const z=r.z+(side?T.MathUtils.clamp(p.z-r.z,-dz,dz):(k===2?dz:-dz))
  const box={x,z,w:side?a.d:a.w,d:side?a.w:a.d}
  if((topFlat()?barriers.slice(0,3):barriers).concat(portals39()).some(b=>houseHits(box,b)))continue
  choices.push({x,z,r:k,dist:rotate?(k-p.r+4)%4:(p.x-x)**2+(p.z-z)**2})
 }
 const target=choices.sort((a,b)=>a.dist-b.dist)[0]
 if(target)Object.assign(p,{x:target.x,z:target.z,r:target.r})
 else if(rotate)mount391(a,p,index)
 else Object.assign(p,{x:r.x-r.w/2+a.d/2+.081,z:r.z,r:3})
}

// One block mesh for the entire district. Street fronts, windows and lit rooms
// are resolved in the shader instead of creating thousands of tiny objects.
function district391(shell,id,panes,base){
 const snow=0xdce9f1,pave=0xb3c2c9,steel=0x465465,tar=0x495260
 const river=id===3,high=id===4
 const b=(...args)=>obj(shell,...args)
 const uniforms={daylight:{value:1},dusk:{value:0},time391:{value:0},mist391:{value:new T.Color(0xc8d7e3)}}
 const header=`
 uniform float daylight,dusk,time391;
 uniform vec3 mist391;
 varying vec3 pos391;
 float rnd(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float noise391(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);
 }`
 function draw(geometry,code,extra='',interpolate=''){
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
   vertexShader:'varying vec3 pos391;'+extra+' void main(){pos391=(modelMatrix*vec4(position,1.)).xyz;'+interpolate+'gl_Position=projectionMatrix*viewMatrix*vec4(pos391,1.);}',
   fragmentShader:header+code+'\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'})
  const m=new T.Mesh(geometry,material)
  m.userData.outlook391=true;shell.add(m);return m
 }
 const sky=draw(new T.BoxGeometry(285,280,285),`
 void main(){
  vec3 d=normalize(pos391-cameraPosition);
  float h=max(0.,d.y);
  vec3 zenith=mix(vec3(.004,.009,.043),vec3(.074,.302,.67),daylight);
  vec3 sky=mix(mist391,zenith,smoothstep(.0,.71,h));
  vec2 uv=d.xz/(h+.08)*vec2(2.,6.);
  float veil=noise391(uv)+.46*noise391(uv*2.7)+.21*noise391(uv*5.);
  sky=mix(sky,vec3(.98,.89,.83),smoothstep(.74,1.27,veil)*smoothstep(.0,.19,h)*(.032+.44*daylight));
  vec3 sun=normalize(vec3(.94,.1+.32*daylight,-.32));
  float sunD=length(d-sun);
  sky+=vec3(1.,.68,.37)*(pow(max(0.,1.-sunD),5.)*.46+.9*(1.-smoothstep(.026,.029,sunD)))*(daylight+dusk);
  vec2 p=d.xz/(h+.32)*149.;
  float star=smoothstep(.994,1.,rnd(floor(p)))*(1.-smoothstep(.02,.16,length(fract(p)-.5)));
  sky+=vec3(.85,.92,1.)*star*smoothstep(.06,.42,h)*(1.-daylight);
  gl_FragColor=vec4(sky,1.);`)
 sky.renderOrder=10
 const blocks=[],groves=[],xyz=[],coords=[]
 function block(x,z,w,d,n,style){
  blocks.push([x,z,w,d])
  const y=base+n*3.04
  const face=(x1,z1,x2,z2,k)=>{
   const count=Math.max(2,Math.round(Math.hypot(x1-x2,z1-z2)/2.54))
   for(const [u,v] of [[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){
    xyz.push(u?x2:x1,v?y:base,u?z2:z1)
    coords.push(u*count,v*n,style,k)
   }
  }
  face(x-w/2,z-d/2,x-w/2,z+d/2,.84)
  face(x+w/2,z+d/2,x+w/2,z-d/2,.64)
  face(x-w/2,z+d/2,x+w/2,z+d/2,1.07)
  face(x+w/2,z-d/2,x-w/2,z-d/2,.68)
  b(0xa6b8c5,x,y,z,w+.18,.26,d+.18)
  b(0x546378,x-w*.17,y+.685,z,w*.34,1.18,d*.42)
  b(0x93a2af,x-w*.17,y+1.32,z,w*.35,.12,d*.44)
  if(n>14){
   b(0x566776,x,y+1.37,z,.17,2.7,.17)
   b(white,x,y+2.78,z,.18,.18,.18).material=panes[1]
  }
 }
 // The entire river strip stays free, including the distant rows seen from the bedrooms.
 const rows=river?[-106,-82,-59,-36,-13,6,79,101]:[-106,-84,-62,-40,-18,6,28,50,73,96]
 for(const x of rows)for(const z of [-108,-86,-64,-42,-20,2,24,46,68,90,112]){
  const seed=Math.abs(x*13+z*19),style=seed%5
  if(x===6&&Math.abs(z)<84||high&&x===50||!high&&!river&&x===28||Math.abs(x)<40&&Math.abs(z)<40||seed%7<2)continue
  if(high&&(Math.abs(z)<53&&x>0&&x<70||Math.abs(z)<40&&x===73))continue
  if(river&&Math.abs(z+12)<10)continue
  if(!river&&x===-40&&z===-20)continue
  const n=high?(Math.abs(z)<60&&x>0?7+seed%9:9+seed%16):river?5+seed%9:4+seed%6
  block(x,z,11+seed%5,11+seed%6,n,style)
 }
 if(high){
  block(72,-30,10,13,22,4);block(74,-12,12,12,19,3)
  block(73,24,12,12,13,4)
  // Television mast above the green belt.
  cyl(shell,0x596573,76,base+2,6,4.4,4)
  for(const [y,h,r,color] of [[12,24,1.42,0x646e81],[40,36,.87,0xadb4bd],[59,3,3.8,0x455373],[62,3,2.8,0x8797a8],[67,8,.64,0xabb7c4],[77,12,.24,0xd4e0ea]]){
   cyl(shell,color,76,base+y*.84,6,r,h*.84)
  }
  for(const [y,r] of [[57.7,3.88],[60.1,3.88],[63.2,2.86],[71,.72],[83,.34]])cyl(shell,white,76,base+y*.84,6,r,.38).material=panes[2]
 }
 for(const side of [-1,1]){
  if(!river){
   for(const x of [-7,9]){
    for(const z of [-1.4,1.4])b(0xeee7db,x,base+.88,23*side+z,.085,1.76,.085)
    b(0xeee7db,x,base+1.79,23*side,.091,.092,2.88)
    for(let i=0;i<8;i++)b(0x9ca8af,x,base+.24+i*.2,23*side,.022,.021,2.7)
   }
   for(const x of [-7,9])for(const z of [-3.88,3.88]){
    b(steel,x,base+.659,23*side+z,.092,1.317,.092)
   }
   for(const x of [-7,9])b(steel,x,base+1.313,23*side,.079,.077,7.88)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('facade',new T.Float32BufferAttribute(coords,4))
 draw(geo,`
 varying vec4 building;
 void main(){
  vec2 q=fract(building.xy);
  vec2 key=floor(building.xy)+floor(pos391.xz*.012)*21.;
  float style=building.z;
  vec3 wall=style<.5?vec3(.58,.47,.39):style<1.5?vec3(.56,.59,.63):style<2.5?vec3(.39,.17,.12):style<3.5?vec3(.17,.225,.29):vec3(.13,.185,.23);
  float bay=mod(floor(building.x),4.);
  vec3 color=wall*(bay<1.? .72:1.)*(.105+.88*daylight)*building.w;
  vec2 size=style>3.5?vec2(.457,.437):vec2(.35,.29);
  vec2 p=abs(q-.5);
  if(p.x<size.x&&p.y<size.y){
   float room=rnd(key+floor(pos391.y/3.04));
   vec3 tint=mix(vec3(.022,.048,.095),vec3(.21,.37,.53),daylight)*(.5+room*.44);
   vec3 warm=mix(vec3(1.,.49,.156),vec3(1.,.81,.53),fract(room*13.));
   if(room<.075)warm=vec3(.37,.58,.96);
   if(room<.39)tint=mix(tint,warm*(.64+.35*fract(room*6.)),1.-daylight);
   if(p.x<.014||p.y>size.y-.019||p.x>size.x-.019)tint*=.31;
   color=tint;
  }else if(q.y<.024)color*=.73;
  if(style<3.&&bay==2.&&q.y<.362)color=wall*building.w*(.14+daylight)*.73;
  float haze=smoothstep(21.,168.,length(pos391-cameraPosition));
  gl_FragColor=vec4(mix(color,mist391,haze*.94),1.);`,
 'attribute vec4 facade;varying vec4 building;','building=facade;')

 const strip=(color,x,z,w,d,h=.025)=>b(color,x,base+h,z,w,.032,d)
 if(river){
  strip(snow,-60,0,156,280,-.016);strip(snow,99,0,82,280,-.016)
  for(const x of [18,58]){
   const sign=x===18?-1:1
   b(0x66757c,x,base-.68,0,.4,1.5,280)
   strip(pave,x+sign*1.65,0,3.38,260)
   strip(tar,x+sign*7.7,0,6.26,260)
   for(let z=-67;z<68;z+=4)strip(snow,x+sign*7.7,z,.14,2,.055)
   for(let z=-74;z<76;z+=2.6)b(steel,x,base+.5,z,.078,1,.078)
   b(steel,x,base+1,0,.099,.085,156)
  }
  const water=draw(new T.PlaneGeometry(40,280),`
  void main(){
   vec2 p=pos391.xz;
   vec3 d=normalize(pos391-cameraPosition);
   float rip=noise391(vec2(p.x*7.+time391*.23,p.y*.82))+.37*noise391(p*vec2(13.,2.));
   vec3 sea=mix(vec3(.008,.04,.092),vec3(.06,.24,.31),daylight);
   float farBank=1.-smoothstep(41.,58.,p.x+rip*2.);
   sea=mix(sea,mist391,(.23+.46*farBank)*(1.-abs(d.y)*.71));
   sea*=.74+.28*rip;
   float light=pow(abs(sin((p.y+.8*rip)*.78)),22.);
   sea+=vec3(1.,.51,.19)*light*(1.-daylight)*(1.-farBank)*rip*.82;
   if(abs(p.y+12.)<3.4)sea*=.61;
   if(p.x<18.32+rip*.66||p.x>57.37-rip*.51)sea+=vec3(.35,.39,.45)*(.2+daylight*.8);
   gl_FragColor=vec4(mix(sea,mist391,smoothstep(72.,132.,abs(p.y))),1.);`)
  water.rotation.x=-Math.PI/2;water.position.set(38,base-1.09,0)
  strip(tar,33,-12,88,6.4,.09)
  for(let i=-10;i<77;i+=4)strip(snow,i,-12,1.98,.14,.121)
  b(steel,38,base-.18,-12,43,.48,6.61)
  for(const side of [-1,1]){
   const z=-12+side*3.22
   b(0xe4ddca,38,base+.22,z,44,.33,.23)
   b(white,38,base+.57,z,44,.086,.14).material=panes[1]
   for(const x of [26,50]){
    b(steel,x,base+7.86,z,.625,19.1,.625)
    for(let i=-5;i<=5;i++)if(i){
     const u=i*2.16,height=12.1+Math.abs(i)*.97
     b(0xffe6c4,x+u/2,base+.31+height/2,z,.085,Math.hypot(u,height),.085).rotation.z=Math.atan2(u,height)
    }
    b(white,x,base+17.54,z,.55,.32,.55).material=panes[1]
   }
  }
  for(const x of [26,50])b(steel,x,base+16.06,-12,.66,.68,7.12)
 }else{
  strip(snow,0,0,280,280,-.016)
  const avenue=high?53:28
  strip(tar,avenue,0,high?9:6,230)
  for(let j=-88;j<=88;j+=4){
   strip(snow,avenue,j,.16,2.1,.064)
   if(high)for(const side of [-1,1])strip(snow,avenue+side*2.42,j,.11,1.86,.064)
  }
  strip(pave,10,0,3,82,.035)
  for(const side of [-1,1]){
   strip(pave,avenue/2,side*33,avenue+4,2.2)
   strip(pave,0,side*18,23,2.21)
  }
  strip(pave,avenue/2+1,0,avenue-4,2.34,.028)
  if(high){
   // A circular garden and four spokes under the panorama.
   for(const [r,h,c] of [[11,.075,pave],[8.6,.105,snow],[5.3,.14,0x839fa9],[4.92,.17,0xb6d5e0]]){
    cyl(shell,c,31,base+h,0,r,.051)
   }
   strip(pave,31,0,2.5,70,.033)
   for(let j=0;j<20;j++){
    const a=j*Math.PI/10,x=31+9.83*Math.sin(a),z=9.83*Math.cos(a)
    cyl(shell,steel,x,base+.44,z,.086,.68)
    cyl(shell,white,x,base+.87,z,.145,.22).material=panes[1]
   }
  }else{
   strip(pave,18,0,2.47,66)
   for(let j=-2;j<3;j++){
    const z=j*8+3.46
    b(0x735b48,12.58,base+.39,z,.62,.206,1.87)
    b(0x705543,12.83,base+.731,z,.129,.45,1.852)
   }
  }
 }
 function fir(x,z,h){
  groves.push([x,z,h])
  cyl(shell,0x635749,x,base+.14*h,z,.112,.28*h)
  for(let i=0;i<4;i++){
   const r=h*(.223-.037*i),y=base+h*(.337+i*.155)
   b(0x214942,x,y,z,r,.434*h,r,pineCone)
   b(0xe2eff3,x,y+.049*h,z,r*.884,.38*h,r*.884,pineCone)
  }
 }
 for(const sign of [-1,1]){
  for(let j=0;j<11;j++)for(let k=0;k<(river?1:high?5:3);k++){
   const z=sign*(4.3+j*5.41+Math.sin(k*17+j*11+sign)*1.7)
   const x=river?5.7:high?14+k*7.08+Math.cos(j*11+k)*1.39:6.5+k*8.01+Math.sin(j*3+k*7)*1.36
   if(high&&(Math.hypot(x-31,z)<12||Math.abs(x-31)<2)||Math.abs(z-sign*33)<1.9||river&&Math.abs(z+12)<5)continue
   if(Math.abs(Math.abs(z)-24)<1.93&&!river||!high&&!river&&k===1&&Math.abs(z)<5)continue
   fir(x,z,(river?4:6)+(k*7+j*3)%5)
  }
  for(let i=-6;i<=4;i++)for(let j=0;j<2;j++){
   const x=i*4.3
   if(x>4&&river||x>9&&!river||j===1&&x>=-8||river&&sign===-1&&j===0||x< -12&&river)continue
   fir(x,(11.5+j*11+Math.cos(i)*1.72)*sign,4+(i*i+3*j)%7)
  }
 }
 if(river){
  for(const sign of [-1,1]){
   for(let j=0;j<24;j++){
    const z=sign*(2+j*4.44)
    if(Math.abs(z+12)<5)continue
    fir(61.72,z,3.8+j%4)
   }
   if(sign>0)for(let j=-9;j<=8;j++)if(Math.abs(j*4+12)>4)fir(-4.6,j*4,4.6+Math.cos(j*11)*2.1)
  }
 }
 const road=river?10.3:high?53:28
 for(let j=-7;j<=7;j++){
  const z=j*8+2
  if(river&&Math.abs(z+12)<4)continue
  for(const x of river?[16.8,59.2]:[road-4.9,8.48]){
   cyl(shell,steel,x,base+1.84,z,.063,3.68)
   cyl(shell,white,x,base+3.75,z,.205,.41).material=panes[2]
   cyl(shell,steel,x,base+3.99,z,.255,.101)
  }
 }
 // Bake contact shadows, secondary roads and courtyards once per address.
 const ground=document.createElement('canvas')
 ground.width=ground.height=1536
 const ctx=ground.getContext('2d')
 ctx.setTransform(6,0,0,6,768,768)
 function patch(c,x,z,w,d){
  ctx.fillStyle=c;ctx.fillRect(x-w/2,z-d/2,w,d)
 }
 function disc(c,x,z,r,d=r){
  ctx.beginPath();ctx.ellipse(x,z,r,d,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
 }
 const ash='#d6e0e9',stone='#a6b0bd',roadbed='#647283'
 patch(ash,0,0,256,256)
 for(let i=0;i<8900;i++)patch(i%2?'#ffffff35':'#6a7f9b1a',i*73%255-127,i*101%257-128,.17+i%8*.08,.1+i%3*.08)
 function avenue(x,z,len,across=false){
  const piece=(c,w,a=0,l=len)=>patch(c,x+(across?a:0),z+(across?0:a),across?l:w,across?w:l)
  piece(stone,6.6);piece(roadbed,4.4)
  for(let i=-len/2;i<len/2;i+=5)piece('#ccd3d9',.18,i,1.94)
 }
 for(const sign of [-1,1]){
  for(const z of [35,57,79,101]){
   if(river){
    avenue(-56,z*sign+(sign===1?0:4),140,true)
    avenue(94,z*sign+(sign===1?0:4),64,true)
   }else avenue(0,z*sign+(sign===1?0:4),248,true)
  }
 }
 if(river)avenue(90,0,226)
 else{avenue(-29,0,242);avenue(84,0,234)}
 if(river){
  avenue(96,-12,64,true)
  avenue(-63,-12,108,true)
  avenue(-25,0,240)
  for(const x of [3,67]){
   patch(stone,x,0,3.8,218)
   for(let j=-13;j<=13;j++){
    const z=j*8+2
    if(Math.abs(z+12)<5)continue
    for(let i=0;i<3;i++)disc(['#b2c5cf','#8199a8','#60888c'][i],x,z,1.71-.38*i,2.4-.41*i)
   }
  }
 }else{
  const cross=high?53:28
  for(const j of [-1,1]){
   patch(stone,(cross-8)/2,j*24,9+cross,2.64)
   patch('#91a6b5',1,j*23,17,8.35)
   patch('#779b9d',1,j*23,16.3,7.63)
   patch('#eaf3f8',1,j*23,.11,7.66)
   for(const side of [-1,1]){
    patch('#eaf3f8',1,j*23+side*3.61,15.59,.094)
    patch('#eaf3f8',1+7.82*side,j*23,.094,7.32)
   }
   ctx.lineWidth=.11;ctx.strokeStyle='#eaf3f8';ctx.beginPath();ctx.arc(1,j*23,1.72,0,Math.PI*2);ctx.stroke()
   for(let k=0;k<8;k++)disc('#576d7f44',22+k*3,j*27,1.4)
  }
  if(high){
   for(let j=1;j<=6;j++){
    disc('#a9bac855',31,0,17-j*.82)
    disc(ash,31,0,16.68-j*.82)
   }
  }
 }
 for(const [x,z,w,d] of blocks){
  for(let i=7;i>=0;i--)patch('#1e34561a',x-i*.24,z+i*.25,w+1+i*.36,d+1+i*.47)
  patch('#7f909d',x,z,w+1,d+1)
  for(let j=-1;j<2;j++)patch('#a6b1c1',x+j*2.35,z+d/2+1.6,1.67,2.9)
 }
 for(const [x,z,h] of groves){
  for(let i=0;i<5;i++)disc('#27405b28',x-i*.18,z+i*.17,h*(.235-.026*i),h*(.225-.024*i))
 }
 for(const x of river?[0,68,-24,-48]:[-24,-47,high?61:34]){
  for(let i=-15;i<=15;i++){
   const z=i*3.1+1.41
   if(Math.abs(z)<12||Math.abs(z+12)<4||Math.abs(z-35)<3||Math.abs(z+31)<3)continue
   patch(roadbed,x,z,5.6,3.11)
   patch('#cbd6da',x,z-1.42,5.49,.088)
   if(i%4){
    patch(['#b9b8b1','#364766','#663c35','#354650','#d8ddd9'][Math.abs(i)%5],x,z,4.18,1.8)
    patch('#283b54',x,z,2.55,1.63)
    patch('#a2acb3',x,z,1.51,1.43)
   }
  }
 }
 if(river)ctx.clearRect(18,-128,40,256)
 const map=new T.CanvasTexture(ground);map.colorSpace=T.SRGBColorSpace
 const land=new T.Mesh(new T.PlaneGeometry(256,256),new T.MeshBasicMaterial({map,alphaTest:.55}))
 land.userData.outlook391=true;land.rotation.x=-Math.PI/2;land.position.y=base+.012;shell.add(land)
 const darkGround=new T.Color(0x424e6b),brightGround=new T.Color(0xf5f6ff)
 const cars=[]
 for(let i=0;i<7;i++){
  const sign=i%2?1:-1
  const car=group(shell.parent||shell,road+sign*1.6,base+.05,0)
  obj(car,[0xe6dbca,0x395c78,0x763531,0x444854][i%4],0,.594,0,1.78,.803,4.08)
  obj(car,0x304252,0,1.128,.06,1.614,.61,2.34)
  obj(car,snow,0,1.459,.056,1.597,.065,2.25)
  for(const a of [-1,1]){
   obj(car,white,a*.527,.65,sign*2.06,.453,.213,.047).material=panes[2]
   obj(car,0xa02315,a*.527,.65,-sign*2.06,.453,.213,.047)
  }
  cars.push(car)
 }
 const hazeDay=new T.Color(0xc8e2f2),hazeNight=new T.Color(0x354570),hazePink=new T.Color(0xffae88)
 return {update(world,day,twilight){
  uniforms.daylight.value=day;uniforms.dusk.value=twilight
  const t=performance.now()/1000
  uniforms.time391.value=t
  const fog=uniforms.mist391.value.copy(hazeNight).lerp(hazeDay,day).lerp(hazePink,twilight*.72)
  land.material.color.copy(darkGround).lerp(brightGround,day)
  world.fog??=new T.Fog(0xabcdef,32,129)
  world.fog.color.copy(fog)
  cars.forEach((car,i)=>car.position.z=(i%2?1:-1)*((t*(i%2?7:8.5)+i*21)%145-72))
 }}
}

// A removable, apartment-specific fixture. Stock and purchased furniture stay separate.
function closetRail392(world){
 const rack=group(world,railBounds392.x,0,railBounds392.z)
 const b=(...v)=>obj(rack,...v)
 const oak=0xae805a,edge=0xd4ad80,black=0x343338,linen=0xd3c9b9
 b(0x664a38,0,1.18,.304,2.63,2.36,.052)
 b(black,0,.06,.02,2.54,.12,.554)
 for(const x of [-1.29,-.606,.606,1.29])b(oak,x,1.24,0,.051,2.33,.607)
 for(const y of [.14,1.992,2.39]){
  b(oak,0,y,0,2.64,.05,.62)
  b(edge,0,y,-.316,2.64,.037,.016)
 }
 for(const x of [-.949,.949]){
  for(const y of [.513,.882,1.258,1.634])b(oak,x,y,0,.64,.035,.568)
  for(const y of [.331,.707]){
   b(linen,x,y,-.055,.622,.332,.472)
   b(black,x,y+.089,-.301,.195,.017,.024)
  }
  for(const y of [1.971,1.612,1.237])b(0xffe6bd,x,y,-.26,.621,.009,.023).material=lightBox
 }
 for(const x of [-.88,0,.88]){
  b(x?linen:0x85837f,x,2.159,.006,.614,.272,.404)
  b(0x605854,x,2.18,-.204,.119,.047,.015)
 }
 cyl(rack,black,0,1.853,0,.018,1.18).rotation.z=Math.PI/2
 b(0xffebd0,0,1.962,-.246,1.14,.015,.022).material=lightBox
 for(const x of [-.415,-.302,-.194,.189,.305,.421]){
  b(black,x,1.805,0,.012,.102,.016)
  for(const side of [-1,1])b(edge,x,1.699,side*.114,.033,.031,.253).rotation.x=.424*side
  b(oak,x,1.649,0,.033,.023,.45)
 }
 b(oak,0,.419,0,1.15,.036,.565)
 mergeFixed(rack,[],true)
 return rack
}
