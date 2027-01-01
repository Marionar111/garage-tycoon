'use strict'
// Geometry, 2D plans, routes and the planner share the same dimensions in metres.
function suite39(x,w,d,door,side=-1){
 return {x,z:side*(3.14+d/2),w,d,door,side}
}
const homes39=[
 ['Родной дом','First home',0,2,'Знакомый двор','The old courtyard'],
 ['Соседний дом','Next door',3000000,2,'Соседняя пятиэтажка. Старый ремонт, ещё одна комната и тот же вид во двор.','An extra room in the next block. Worn finishes and the same courtyard view.',suite39(.85,5.1,3.8,.47)],
 ['ЖК «Сосны»','Pine Grove',4500000,5,'У парка. Большая спальня, окна на сосны и кирпичные дома.','A spacious bedroom overlooking pine trees and brick buildings.',suite39(0,6.8,4.6,-.84)],
 ['ЖК «Тихая река»','Riverside',6200000,9,'Две спальни и панорамное окно гостиной с видом на реку и мост.','Two bedrooms and a panoramic living room overlooking the river and bridge.',suite39(-1.83,3.14,3.95,-1.69),suite39(1.64,3.52,4.42,1.56)],
 ['ЖК «Горизонт»','Horizon',8000000,16,'Вид на огни города. Три отдельные комнаты и панорамное остекление.','City lights, panoramic glazing and three rooms off the living area.',suite39(-1.61,3.58,5.24,-1.68),suite39(1.86,3.08,4.55,1.74),suite39(-1.89,3.02,4.1,-1.42,1)]
].map(([ru,en,price,level,desc,info,...extra],id)=>{
 const rooms=[{x:0,z:0,w:6.8,d:6},...extra]
 return {id,price,level,rooms,area:Math.round(rooms.reduce((v,r)=>v+r.w*r.d,7.92)),get name(){return words(ru,en)},get desc(){return words(desc,info)}}
})
const home39=()=>homes39[s.flat.home||0]
const roomName39=i=>i?words('Комната ','Room ')+i:words('Гостиная','Living room')
const roomIndex39=(x,z)=>Math.max(0,home39().rooms.findIndex(r=>Math.abs(x-r.x)<=r.w/2+.001&&Math.abs(z-r.z)<=r.d/2+.001))
const current39=()=>roomIndex39(s.flat.x,s.flat.z)
const library39={
 floor:[['Паркет','Parquet',0,'#ac7349'],['Светлый дуб','Pale oak',3800,'#dfbe95'],['Орех','Walnut',5200,'#75412d'],['Керамогранит','Stone',6500,'#a4a8ae'],['Графит','Graphite',5900,'#434951']],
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
function newFlat39(home){
 const f=init39({home,x:.65,z:2.17,visited:false,plan:{},rugReady:true,paper:home>1?-1:0,swatches:[0],finishes:{kitchen:0,bath:0,sink:0},purchased:{kitchen:[0],bath:[0],sink:[0]}})
 if(home===1)f.plan={flatCouch:{x:-1.55,z:-2.42,r:0},flatPC:{x:1.9,z:-6.04,r:0},flatShelf:initialPlace(houseBy.flatShelf),flatLight:{x:-1.14,z:-6.38,r:0},rug31:{x:.83,z:-6.9,r:0,wall:true}}
 return f
}
function owns39(id){return id===s.flat.home||Object.hasOwn(s.properties,id)}
function release39(){
 if(!interior)return
 // Only free private GPU resources. Standard materials, geometry and TV textures are shared.
 const shared=new Set(mats.values())
 interior.world.traverse(o=>{
  if(o.geometry?.type==='BufferGeometry')o.geometry.dispose?.()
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
 Object.assign(s.flat,{x:.65,z:2.17})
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
function planSVG39(h){
 const low=Math.min(...h.rooms.map(r=>r.z-r.d/2)),high=Math.max(...h.rooms.map(r=>r.z+r.d/2))
 return '<svg class="layout39" viewBox="-680 '+(low*100-40)+' 1080 '+((high-low)*100+80)+'" xmlns="http://www.w3.org/2000/svg"><g stroke="#203c51" stroke-width="11" fill="#faf8ef">'+
 '<rect x="-620" y="-300" width="275" height="312" fill="#d0e7eb"/><rect x="-340" y="-300" width="680" height="600"/><path d="M-340-188v111M6 300h118" stroke="white" stroke-width="16"/><path d="M340-137v274" stroke="#52bce3" stroke-width="19"/><path d="M-302-20v275" stroke="#95b5a8" stroke-width="60"/>'+
 h.rooms.slice(1).map(r=>'<rect x="'+(r.x-r.w/2)*100+'" y="'+(r.z-r.d/2)*100+'" width="'+r.w*100+'" height="'+r.d*100+'"/><path d="M'+(r.door*100-57)+' '+(r.side*310)+'h114" stroke="#fff" stroke-width="45"/><path d="M'+(h.id===1?'340 -625v252':(r.x*100-r.w*28)+' '+((r.z+r.side*r.d/2)*100)+'h'+r.w*56)+'" stroke="#52bce3" stroke-width="18"/>').join('')+
 '</g><g fill="#203c51" text-anchor="middle" font-family="system-ui" font-weight="700" font-size="41"><text x="-480" y="-140">'+words('Ванная','Bath')+'</text>'+h.rooms.map((r,i)=>'<text x="'+r.x*100+'" y="'+r.z*100+'">'+(r.w*r.d).toFixed(1)+' м²</text>').join('')+'</g></svg>'
}
function estateAds39(){
 const photo=(id,n)=>'<img src="homes/'+id+'-'+n+'.jpg" alt="">'
 const area=h=>h.rooms.length+words('-комн.',' rooms')+' · '+h.area+words(' м²',' m²')+' · '+words('этаж ','floor ')+h.level
 const tag=h=>s.flat.home===h.id?words('Мой дом','My home'):owns39(h.id)?words('В собственности','Owned'):rub(h.price)
 if(listing39==null){
  return '<div class="estate39">'+(s.flat.home?btn('← '+words('Моя первая квартира','My first apartment'),()=>show39(0),'return39'):'')+'<div class="homes39">'+homes39.slice(1).map(h=>btn(photo(h.id,0)+'<strong>'+tag(h)+'</strong><b>'+h.name+'</b><small>'+area(h)+'</small>',()=>show39(h.id),'card39')).join('')+'</div></div>'
 }
 const h=homes39[listing39],id=h.id
 const tabs=[words('Дом','Building'),words('Гостиная','Living room'),words('Комната','Room'),words('Вид','View'),words('План','Plan')]
 const buy=owns39(id)?id===s.flat.home?'<p>✓ '+tag(h)+'</p>':btn(s.atHome?words('Переехать сюда','Move here'):words('Сделать основным домом','Set as home'),()=>{changeHome39(id);show39(id)},'pay39'):
 s.stage<2?'<p>'+words('Сначала арендуй гараж','Rent a garage first')+'</p>':s.cash<h.price+(s.stage<4?22000:0)?'<p>'+words('Не хватает ','Short by ')+rub(h.price+(s.stage<4?22000:0)-s.cash)+(s.stage<4?words(' с учётом резерва 22 000 ₽ на мойку',' including the ₽22,000 car wash reserve'):'')+'</p>':
 confirm39?'<p>'+words('Текущая квартира и её мебель останутся у тебя.','You keep your current home and its furniture.')+'</p>'+btn(words('Подтвердить · ','Confirm · ')+rub(h.price),()=>{buyHome39(id);show39(id)},'pay39')+btn(words('Отмена','Cancel'),()=>show39(id,slide39),'return39'):btn(words('Купить за ','Buy for ')+rub(h.price),()=>show39(id,slide39,true),'pay39')
 return '<div class="estate39">'+btn(words('← К списку','← All homes'),()=>show39(),'return39')+
 (id?btn(slide39===4?planSVG39(h):photo(id,slide39),()=>show39(id,(slide39+1)%5),'hero39')+'<div class="slides39">'+tabs.map((t,i)=>btn(t,()=>show39(id,i),i===slide39?'active':'')).join('')+'</div>':planSVG39(h))+
 '<strong>'+h.name+'</strong><small>'+area(h)+'</small><p>'+h.desc+'</p>'+(id>1?'<p>'+words('Бетонные стены, стяжка, натяжной потолок. Без мебели. Простой санузел и выводы под кухню.','Concrete walls, bare floors, stretch ceilings. Unfurnished. Basic bathroom and kitchen connections.')+'</p>':'')+buy+'</div>'
}

// A shared opening is reachable from either side. Keep the centre line free for the full travel.
function portals39(){
 return home39().rooms.slice(1).map(r=>({x:r.door,z:r.side*3.07,w:1.28,d:1.72}))
}
function pass39(x,z,solids){
 if(!solids.every(b=>Math.abs(x-b.x)>=b.w/2+.19||Math.abs(z-b.z)>=b.d/2+.19))return false
 const rooms=home39().rooms
 for(let i=1;i<rooms.length;i++){
  const r=rooms[i]
  if(Math.abs(x-r.door)<.39&&Math.abs(z-3.07*r.side)<.38)return true
  if(Math.abs(x-r.x)<=r.w/2-.23&&Math.abs(z-r.z)<=r.d/2-.23)return true
 }
 return false
}
function routes39(solids,plan){
 // A 10 cm grid covers the widest apartment. Queue each cell once.
 const home=home39(),goals=[[-30,-13,1.5]]
 const seen=new Uint8Array(80*180),todo=new Uint16Array(seen.length)
 let tail=0
 function queue(n){if(!seen[n]){seen[n]=1;todo[tail++]=n}}
 queue(111*80+46)
 for(const r of home.rooms.slice(1))goals.push([r.door*10,r.side*36,1.9])
 if(!clearRoom30(.65,2.17,solids))return false
 if(s.flat.x>=-3.14)goals.push([s.flat.x*10,s.flat.z*10,1.6])
 for(const k of ['flatPC','studio39','flatLight','tv31','bed30'])if(plan[k])goals.push([plan[k].x*10,plan[k].z*10,k==='flatLight'?11:15])
 for(const goal of goals)goal.push(roomIndex39(goal[0]/10,goal[1]/10))
 for(let i=0;i<tail;i++){
  const id=todo[i],x=id%80-40,z=Math.floor(id/80)-90
  if(!clearRoom30(x/10,z/10,solids))continue
  for(let j=goals.length-1;j>=0;j--){
   const [u,v,r,room]=goals[j]
   if((x-u)**2+(z-v)**2<r*r&&roomIndex39(x/10,z/10)===room)goals.splice(j,1)
  }
  if(!goals.length)return true
  queue(id+1);queue(id-1);queue(id+80);queue(id-80)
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
 const paints=[],doors=[],lamps=[]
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
   for(const side of [-1,1])if(home.id===1&&side===1)glazed(r,true,0,r.d,r.x+r.w/2+.05,r.z,false,wall);else finish(r,wall,true,r.x+side*(r.w/2+.035),r.z,r.d)
   const far=r.z+r.side*(r.d/2+.05)
   if(home.id===1){
    finish(r,wall,false,r.x,far,r.w)
    // The second room in the panel block has the same courtyard exposure.
   }else glazed(r,false,0,r.w,r.x,far,home.id>=3,wall)
   const rear=3.106*r.side
   const left=r.x-r.w/2,right=r.x+r.w/2
   for(const [a,b] of [[left,r.door-.6],[r.door+.6,right]])finish(r,wall,false,(a+b)/2,rear,b-a)
   finish(r,wall,false,r.door,rear,1.2,2.43,.46)
   const frame=group(world,r.door,0,r.side*3.07)
   for(const a of [-1,1])obj(frame,0x535453,a*.601,1.1,0,.056,2.2,.195)
   obj(frame,0x535453,0,2.211,0,1.26,.072,.195)
   obj(frame,0x888888,0,.003,0,1.24,.025,.22)
   const leaf=group(frame),panel=obj(leaf,white,0,1.102,0,1.153,2.16,.038)
   panel.material=new T.MeshStandardMaterial({color:0xffffff})
   for(const j of [-1,1]){
    obj(leaf,0x272d32,-.44,1.03,j*.041,.043,.31,.043)
    obj(leaf,0xb5a070,.35,1.1,j*.024,.016,2.12,.007)
   }
   doors.push({leaf,panel,r,shift:0,sign:right-r.door>r.door-left?1:-1})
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
  const slots=home.rooms.slice(1).filter(r=>r.side===side).sort((a,b)=>a.door-b.door)
  let start=-3.48
  for(const r of slots){
   const end=r.door-.6
   finish(null,first,false,(start+end)/2,side*3.034,end-start)
   finish(null,first,false,r.door,side*3.034,1.2,2.43,.46)
   start=r.door+.6
  }
  finish(null,first,false,(start+3.48)/2,side*3.034,3.48-start)
 }
 let last=performance.now()
 return {
  paint(styles){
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
    const open=Math.abs(s.flat.x-a.r.door)<1.17&&Math.abs(s.flat.z-a.r.side*3.07)<1.56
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
 b(snow,0,base-.17,0,145,.31,145)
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
 const deep=id===4
 for(let i=-3;i<=3;i++){
  const n=deep?12+((i+4)*7%13):id===3?8+(i+3)%6:6+(i+3)%4
  tower(32+Math.cos(i)*4,i*13,id===3?n-4:n,11,-Math.PI/2)
  if(i<2)tower(i*13,-32,n+1,11)
  if(i<2)tower(i*13,32,n-1,11,Math.PI)
 }
 if(id===3){
  b(0x508ba6,16,base+.02,0,15,.07,110)
  b(0x6a7281,17,base+2.73,-7,26,.42,3.15)
  for(const x of [10,23]){
   for(const j of [-1,1]){
    b(steel,x,base+7.82,-7+j*1.65,.43,15.77,.43)
    for(let i=-5;i<=5;i++)if(i){
     const u=i*1.18
     b(0xecdfd4,x+u/2,base+9,-7+j*1.65,.067,Math.hypot(u,12),.07).rotation.z=Math.atan2(u,12)
    }
   }
   b(steel,x,base+14.2,-7,.41,.42,3.82)
  }
 }
 for(let i=0;i<19;i++)fir(id===3?6.6:10+(i*7%12),i*2.7-24,(id===2?7:4)+(i*13%6))
 if(id===2){
  b(0xa6a7a5,8,base+.02,0,3.8,.05,60)
  b(0xa6a7a5,16,base+.023,1,18,.05,2.4)
  for(const z of [-8,-3,4,9]){
   cyl(shell,steel,9.82,base+2,z,.06,4)
   b(white,9.82,base+4.05,z,.39,.45,.39).material=panes[2]
  }
 }
 if(deep){
  for(const x of [10,18])for(let i=-2;i<=2;i++)tower(x,12*i+(x===10?3:0),x===10?11:14,7,-Math.PI/2)
  for(let i=0;i<12;i++)b(0x46516a,21,-4.7,i*4-23,.18,1,1.6)
 }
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
 if(!ed.room)return home39().rooms.slice(1).map((a,i)=>wall(a.door,a.side*300,i+1)).join('')
 const line=home39().id===1?'M340 -626v252':'M'+(r.x-r.w*.35)*100+' '+(r.z+side*r.d/2)*100+'h'+r.w*70
 return '<rect x="'+(r.x-r.w/2)*100+'" y="'+(r.z-r.d/2)*100+'" width="'+r.w*100+'" height="'+r.d*100+'" fill="url(#grid30)" stroke="#51493e" stroke-width="7"/><path d="'+line+'" stroke="#8abae1" stroke-width="11"/>'+wall(r.door,side*314,ed.room)
}
function details39(ed,p){
 const a=houseBy[ed.id],cost=bill39(ed),short=cost&&s.cash-cost<(s.stage<4?22000:0)
 const title=$('planName'),status=$('planStatus'),save=sheet.querySelector('.planApply')
 if(save){save.disabled=!!ed.issue||!!short;save.textContent=words('Сохранить','Save')+(cost?' · '+rub(cost):'')}
 if(ed.tab!=='furniture'){
  const option=library39[ed.tab][ed.styles[ed.room][ed.tab]]
  title.textContent=ed.tab==='door'&&!ed.room?words('Выбери проход','Select doorway'):option?words(...option.slice(0,2)):words('Бетон','Concrete')
  status.textContent=ed.issue||(ed.tab==='door'?words('Двери открываются при приближении.','Doors open automatically as you approach.'):words('Примерь в 3D. Оплата при сохранении.','Preview in 3D. Pay on save.'))
 }else if(!a){
  title.textContent=words('Здесь пока пусто','Empty room')
  status.textContent=ed.issue||words('Купи мебель в HouseShop или убери вещи в запас в другой комнате.','Shop in HouseShop or store items in another room.')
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
