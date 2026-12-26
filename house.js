'use strict'
// One footprint for collision, floor plan, light sources and 3D meshes.
const houseCatalog=[
 ['flatCouch','sofa',2.55,1,-1.14,-2.42,'#39816d','Старый диван','Old sofa'],
 ['flatPC','desk',1.94,1.68,1.91,-2.12,'#765647','Письменный стол','Writing desk'],
 ['flatShelf','shelf',1.9,.47,-1.68,2.695,'#be8156','Этажерка','Old shelves'],
 ['flatLight','lamp',.62,.62,-2.84,-2.32,'#f1ae4c','Потёртый торшер','Faded lamp'],
 ['flatPlant','plant',.65,.65,2.62,2.17,'#498e48'],
 ['flatBath','bath',1.1,.55,0,0,'#378071'],
 ['terra','sofa',2.19,.96,0,0,'#c86445','Терракота','Terracotta',7700],
 ['cloud','chair',.99,.91,0,0,'#eebf79','Кресло «Облако»','Cloud chair',2900],
 ['blue','chair',.99,.91,0,0,'#537cb7','Кресло «Волна»','Wave chair',3100],
 ['orbit','table',.94,.94,0,0,'#985f3e','Столик «Орбита»','Orbit table',1850],
 ['radio30','radio',1.28,.51,0,0,'#ac6542','Радиола «Вега»','Vega radiogram',4300],
 ['bed30','bed',1.45,2.12,0,0,'#7c85a8','Кровать «Ночь»','Midnight bed',8900],
 ['birch','chest',1.34,.53,0,0,'#d7ad75','Комод «Берёза»','Birch dresser',3600],
 ['red30','stool',.64,.64,0,0,'#bf3454','Пуф «Вишня»','Cherry pouf',1100],
 ['fern30','plant',.69,.69,0,0,'#1d7665','Пальма «Юг»','Palm',1650]
].map(([id,kind,w,d,x,z,color,ru,en,price])=>({id,kind,w,d,x,z,color,price:price||goods(id).cost,
 basic:!price&&!!ru,fixed:kind==='bath',get title(){return price?words(ru,en):goods(id).title},
 get name(){return this.basic&&!s.extras[id]?words(ru,en):this.title}}))
const houseBy=Object.fromEntries(houseCatalog.map(a=>[a.id,a]))
const papers=[
 ['Лён','Linen','#cebea2','#b6a48b',0],
 ['Шалфей','Sage','#759b87','#aac4ac',1300],
 ['Ар-деко','Art Deco','#284457','#d2ab67',2100],
 ['Абрикос','Apricot','#e6ac8b','#f4e3c5',1400],
 ['Черника','Blueberry','#585374','#a2a3c9',1700],
 ['Жемчуг','Pearl','#e6dfd0','#c5b9a2',1100]
]
const hasPiece=a=>!!a&&!a.fixed&&(a.basic||s.extras[a.id])
const initialPlace=a=>({x:a.x,z:a.z,r:0})
s.flat.plan??=Object.fromEntries(houseCatalog.filter(hasPiece).map(a=>[a.id,initialPlace(a)]))
s.flat.paper??=0;s.flat.swatches??=[0]
const placed=id=>s.flat.plan[id]
const houseHits=(a,b,pad=0)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+pad&&Math.abs(a.z-b.z)<(a.d+b.d)/2+pad
const barriers=[
 {x:-3.055,z:1.15,w:.71,d:2.86},
 {x:3.22,z:0,w:.5,d:3.24},
 {x:.65,z:2.48,w:1.5,d:1.04},
 {x:-2.89,z:-1.32,w:1.03,d:1.07}
]
function houseBounds(plan){
 return houseCatalog.filter(a=>hasPiece(a)&&plan[a.id]).map(a=>{
  const {x,z,r}=plan[a.id]
  return {x,z,w:r%2?a.d:a.w,d:r%2?a.w:a.d,id:a.id}
 })
}
let solid30=houseBounds(s.flat.plan)
function clearRoom30(x,z,solids=solid30){
 if(Math.abs(x)>3.14||Math.abs(z)>2.72)return false
 if(x< -2.51&&z>-.5&&z<2.8||x>2.76&&Math.abs(z)<1.76)return false
 return !solids.some(b=>Math.abs(x-b.x)<b.w/2+.19&&Math.abs(z-b.z)<b.d/2+.19)
}
function pieceDistance(id){
 const p=placed(id);return p?Math.hypot(s.flat.x-p.x,s.flat.z-p.z):Infinity
}
function nearPiece(id,range){
 return s.flat.x>=-3.14&&pieceDistance(id)<range
}
// Flood from the entrance through player-sized gaps, only at the end of a drag.
function routeHouse(solids,plan){
 const can=(x,z)=>clearRoom30(x,z,solids)
 if(!can(.65,2.17))return false
 const seen=new Uint8Array(63*55),todo=[49*63+37]
 let bath=false,player=s.flat.x< -3.14,desk=!plan.flatPC,lamp=!plan.flatLight
 for(let k=0;k<todo.length;k++){
  const n=todo[k],i=n%63,j=Math.floor(n/63),x=(i-31)/10,z=(j-27)/10
  if(seen[n]||!can(x,z))continue
  seen[n]=1
  if(x<=-3&&z> -1.6&&z< -1)bath=true
  if(Math.abs(x-s.flat.x)<.11&&Math.abs(z-s.flat.z)<.11)player=true
  if(!desk&&Math.hypot(x-plan.flatPC.x,z-plan.flatPC.z)<1.55)desk=true
  if(!lamp&&Math.hypot(x-plan.flatLight.x,z-plan.flatLight.z)<1.2)lamp=true
  if(player&&bath&&desk&&lamp)return true
  if(i)todo.push(n-1);if(i<62)todo.push(n+1);if(j)todo.push(n-63);if(j<54)todo.push(n+63)
 }
 return false
}
function layoutIssue(plan,full=true){
 const list=houseBounds(plan)
 for(let i=0;i<list.length;i++){
  const a=list[i]
  if(Math.abs(a.x)+a.w/2>3.32||Math.abs(a.z)+a.d/2>2.961)return words('За стеной','Outside the room')
  if(barriers.some(b=>houseHits(a,b)))return words('Оставь проход свободным','Keep the passage clear')
  if(list.slice(i+1).some(b=>houseHits(a,b,.008)))return words('Предметы пересекаются','Objects overlap')
 }
 if(!clearRoom30(s.flat.x,s.flat.z,list)&&s.flat.x>=-3.14)return words('Здесь стоишь ты','You are standing here')
 if(full&&!routeHouse(list,plan))return words('Нужен проход к дверям и мебели','Keep doors and furniture accessible')
 return ''
}
function positionHome(pieces,reading,plan=s.flat.plan){
 for(const [id,node] of Object.entries(pieces)){
  const key=id.startsWith('old')?'flat'+id.slice(3):id,p=plan[key]
  node.visible=(key==='flatBath'||!!p)&&(key!==id?!s.extras[key]:!!s.extras[key])
  if(!node.visible||!p)continue
  const a=p.r*Math.PI/2,offset=key==='flatPC'?-.46:0
  node.position.set(p.x-offset*Math.sin(a),0,p.z+offset*Math.cos(a));node.rotation.y=-a
 }
 const l=plan.flatLight
 if(l)reading.position.set(l.x,1.51,l.z)
 reading.intensity=l&&s.extras.flatLight&&!s.flat.dark?3.2:0
}
function decorateHome(world,pieces){
 for(const a of houseCatalog.filter(i=>!goods(i.id))){
  const p=pieces[a.id]=group(world),c=parseInt(a.color.slice(1),16)
  const b=(...v)=>obj(p,...v),r=(...v)=>cyl(p,...v),plush=(...v)=>soft(p,...v)
  const wood=0x663928,cream=0xffe6bd,brass=0xcd954d,w=a.w-.03
  const feet=(x,z,h)=>{for(const i of [-1,1])for(const j of [-1,1])r(wood,x*i,h/2,z*j,.037,h)}
  switch(a.kind){
   case 'chair':case 'sofa':{
    feet(w/2-.16,.32,.22);b(c,0,.235,0,w,.21,.8)
    b(c,0,.66,-.32,w-.07,.77,.21).rotation.x=-.11
    for(const i of [-1,1]){
     b(c,i*(w/2-.09),.455,.01,.17,.48,.821)
     plush(c,i*(w/2-.09),.684,.01,.092,.057,.414)
    }
    const parts=a.kind==='chair'?1:3
    for(let i=0;i<parts;i++){
     const x=(i-(parts-1)/2)*(w-.37)/parts
     b(c,x,.393,.089,(w-.39)/parts,.18,.685)
     for(const y of [.7,.91])plush(wood,x,y,-.195-(y-.7)*.115,.018,.018,.02)
    }
    b(cream,w/2-.316,.669,-.068,.32,.347,.148).rotation.z=-.2
    break
   }
   case 'stool':
    r(wood,0,.1,0,.27,.12);r(c,0,.286,0,.307,.33);r(cream,0,.38,0,.311,.014)
    plush(c,0,.448,0,.31,.06,.31);break
   case 'table':
    r(wood,0,.047,0,.265,.074);r(brass,0,.245,0,.048,.44)
    r(c,0,.477,0,.46,.046);r(brass,0,.456,0,.463,.012)
    b(0x244a53,-.093,.521,-.046,.224,.036,.275).rotation.y=.34
    r(cream,.161,.557,.071,.061,.113);r(wood,.161,.615,.071,.056,.003);break
   case 'bed':
    feet(.57,.84,.27);b(wood,0,.278,0,1.434,.256,2.066)
    b(wood,0,.62,-.991,1.432,.838,.091);b(cream,0,.463,0,1.38,.22,1.94)
    b(c,0,.562,.246,1.411,.125,1.502)
    for(const d of [-1,1])plush(cream,d*.327,.59,-.709,.324,.123,.192)
    for(let i=0;i<4;i++)b(cream,0,.627,.862-i*.054,1.409,.012,.021)
    break
   case 'chest':case 'radio':{
    feet(w/2-.1,.178,.234);b(c,0,.522,0,w,.592,.46)
    if(a.kind==='chest')for(let i=0;i<3;i++){
     b(0xb98656,0,.34+i*.182,.234,w-.058,.169,.022)
     for(const j of [-1,1])b(brass,.32*j,.34+i*.182,.255,.128,.021,.027)
    }else{
     b(wood,0,.538,.233,w-.067,.48,.018)
     for(let i=-9;i<=9;i++)b(cream,.057*i,.637,.243,.02,.224,.016)
     b(0xfac870,0,.393,.247,.614,.069,.009)
     for(const i of [-1,1])r(brass,.454*i,.396,.248,.055,.022).rotation.x=Math.PI/2
     r(0x221f23,0,.828,0,.204,.014);r(brass,0,.836,0,.059,.006)
    }
    break
   }
   case 'plant':
    r(cream,0,.28,0,.242,.55);r(wood,0,.559,0,.226,.013)
    for(let i=0;i<16;i++){
     const phi=i*2.4,r=i*.011
     plush(i%2?c:0x48884b,r*Math.sin(phi),.78+i*.014,r*Math.cos(phi),.064,.422,.075).rotation.set(.15+r*3,phi,0,'YXZ')
    }
  }
 }
}


// Continuous wallpaper repeat on both sides of the window and around the door.
function roomPaper(){
 let current=-1
 const wallMats=new Map(),swatch=document.createElement('canvas')
 swatch.width=swatch.height=256
 function wall(m,length,height){
  const key=length+'/'+height
  if(!wallMats.has(key)){
   const map=new T.CanvasTexture(swatch)
   map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
   map.repeat?.set(length/.82,height/.82)
   map.offset?.set(-length/.82/2,-height/.82/2)
   wallMats.set(key,new T.MeshStandardMaterial({map,roughness:.92}))
  }
  m.material=wallMats.get(key)
 }
 function update(){
  if(s.flat.paper===current)return
  current=s.flat.paper
  const c=swatch.getContext('2d'),[,,base,ink]=papers[current]||papers[0]
  c.fillStyle=base;c.fillRect(0,0,256,256);c.strokeStyle=ink;c.fillStyle=ink;c.lineWidth=2
  if(!current){for(let i=0;i<5;i++)c.fillRect(25+51*i,0,4,256)}
  else if(current===2){
   for(let i=-1;i<4;i++)for(let j=0;j<4;j++)for(const r of [18,34,50,64]){
    c.beginPath();c.arc(i*128+j%2*64,j*128,r,Math.PI,Math.PI*2);c.stroke()
   }
  }else if(current===3){
   for(let i=0;i<=256;i+=64){c.fillRect(i,0,8,256);c.fillRect(i+14,0,2,256)}
  }else if(current===5){
   c.globalAlpha=.35;for(let i=0;i<256;i+=8){c.fillRect(i,0,1,256);c.fillRect(0,i,256,1)}
  }else{
   for(let x=32;x<256;x+=64)for(let y=32;y<256;y+=64){
    c.save();c.translate(x,y)
    if(current===1){
     for(const side of [-1,1]){
      c.beginPath();c.ellipse(side*8,-4,5,14,side*.65,0,Math.PI*2);c.fill()
     }
     c.fillRect(-1,5,2,12)
    }else{
     c.rotate(Math.PI/4);c.strokeRect(-20,-20,40,40);c.fillRect(-3,-3,6,6)
    }
    c.restore()
   }
  }
  c.globalAlpha=.055
  for(let n=0;n<4800;n++)c.fillRect(Math.random()*256,Math.random()*256,2,1)
  c.globalAlpha=1
  for(const mat of wallMats.values())if(mat.map)mat.map.needsUpdate=true
 }
 return {wall,update}
}

// Render the actual product mesh, one thumbnail per frame. Never resize the game canvas.
const homePhotos=new Map()
let photoStudio=null,photoQueue=0
function furniturePhoto(id){
 if(!photoStudio){
  const width=336,height=224,world=new T.Scene(),eye=new T.OrthographicCamera(-1.5,1.5,1,-1,.01,35)
  const key=new T.DirectionalLight(0xffeddb,2.1);key.position.set(3,6,4)
  world.add(key,new T.HemisphereLight(0xfffaff,0xffded8,2))
  const target=new T.WebGLRenderTarget(width,height,{samples:2})
  target.texture.colorSpace=T.SRGBColorSpace
  const buffer=new Uint8Array(width*height*4),cv=document.createElement('canvas')
  cv.width=width;cv.height=height
  const ctx=cv.getContext('2d'),pixels=ctx.createImageData(width,height)
  photoStudio={world,eye,target,width,height,buffer,cv,ctx,pixels}
 }
 interior??=buildApartment()
 const {world,eye,target,width,height,buffer,cv,ctx,pixels}=photoStudio
 const prop=interior.pieces[id].clone()
 prop.visible=true;prop.rotation.set(0,id==='flatShelf'||id==='oldShelf'?Math.PI:0,0);prop.position.set(0,0,0)
 const box=new T.Box3().setFromObject(prop),center=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
 prop.position.sub(center);world.add(prop)
 eye.position.set(3.2,2.88,6);eye.lookAt(0,0,0)
 eye.zoom=1.58/Math.max(size.y*.85+size.z*.4+size.x*.19,(size.x*.92+size.z*.5)/1.44,.52);eye.updateProjectionMatrix()
 const shadows=renderer.shadowMap.needsUpdate,old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),fog=renderer.getClearColor(new T.Color())
 try{
  renderer.setClearColor(0,0);renderer.setRenderTarget(target);renderer.render(world,eye)
  renderer.readRenderTargetPixels(target,0,0,width,height,buffer)
 }finally{
  renderer.shadowMap.needsUpdate=shadows;renderer.setRenderTarget(old);renderer.setClearColor(fog,alpha);world.remove(prop)
 }
 for(let y=0;y<height;y++)pixels.data.set(buffer.subarray(y*width*4,(y+1)*width*4),(height-y-1)*width*4)
 ctx.putImageData(pixels,0,0)
 return cv.toDataURL('image/png')
}
function loadFurniture(){
 const token=++photoQueue
 function step(){
  if(token!==photoQueue||play())return
  const img=sheet.querySelector('img[data-furniture]:not([src])')
  if(!img)return
  const id=img.dataset.furniture
  if(!homePhotos.has(id))homePhotos.set(id,furniturePhoto(id))
  img.src=homePhotos.get(id)
  requestAnimationFrame(step)
 }
 if(renderer.readRenderTargetPixels)requestAnimationFrame(step)
}
const hsPhoto=id=>'<img alt="" data-furniture="'+id+'"'+(homePhotos.has(id)?' src="'+homePhotos.get(id)+'"':'')+'>'
const houseLogo='<svg viewBox="0 0 42 42" aria-hidden="true"><path fill="#f37140" d="M2 17 21 3l19 14v20H2z"/><path fill="#fff3db" d="M10 19h6v6h10v-6h6v14h-6v-4H16v4h-6z"/></svg>'
icons9.house=['#f96f3c','<path fill="#fff7df" d="M9 24 28 9l19 15v20H9z"/><path fill="#ec6229" d="M17 25h6v5h10v-5h6v14h-6v-5H23v5h-6z"/>']
let houseTab=0,houseChoice='',houseMessage=''
function houseRerender(){
 openPage(page)
}
function canSpendAtHome(price){
 const reserve=s.stage<4?22000:0
 if(s.cash-price>=reserve)return true
 houseMessage=reserve?words('Оставь 22 000 ₽ на запуск мойки.','Keep ₽22,000 to start your business.'):words('Не хватает ','Short by ')+rub(price-s.cash)
 houseRerender();return false
}
function houseBuy(a){
 if(s.failed||s.stage<2||orderFor(a.id)||s.extras[a.id])return
 if(!canSpendAtHome(a.price))return
 spend('HouseShop · '+a.title,a.price);s.extras[a.id]=true
 houseChoice='';houseMessage=a.fixed||placed(a.id)?words('Мебель заменена','Furniture updated'):words('Вещь в запасе. Открой расстановку дома.','In storage. Arrange it at home.')
 sync();houseRerender()
}
function applyPaper(i){
 if(!papers[i]||s.failed||s.stage<2)return
 const p=papers[i]
 if(!s.flat.swatches.includes(i)){
  if(!canSpendAtHome(p[4]))return
  spend('HouseShop · '+words(p[0],p[1]),p[4]);s.flat.swatches.push(i)
 }
 s.flat.paper=i;houseChoice='';houseMessage=words('Обои заменены','Wallpaper changed')
 sync();houseRerender()
}
function shopAction(id,price,owned,fn,label){
 if(owned)return btn(label,fn,'hsOwned')
 const confirm=houseChoice===id
 return btn((confirm?words('Купить за ','Buy for '):'')+rub(price),()=>{if(confirm)return fn();houseChoice=id;houseMessage='';houseRerender()},confirm?'hsPay':'hsPrice')
}
function houseShop(){
 const titles=[words('Гостиная','Living'),words('Для дома','Home'),words('Обои','Walls'),words('Мои вещи','Owned')]
 const tabbar=titles.map((n,i)=>btn(n,()=>{houseTab=i;houseChoice=houseMessage='';houseRerender();sheet.querySelector('.duo-content,.pcWindow .hs')?.scrollTo(0,0)},i===houseTab?'hsCurrent':'hsOther')).join('')
 let body=''
 if(houseTab===2){
  body=papers.map(([ru,en,c,ink,cost],i)=>{
   const chosen=i===s.flat.paper
   return `<article><div class="hsPaper paper${i}" style="--base:${c};--ink:${ink}"></div><b>${words(ru,en)}</b>${shopAction('paper'+i,cost,s.flat.swatches.includes(i),()=>applyPaper(i),chosen?words('✓ На стенах','✓ Applied'):words('Выбрать','Apply'))}</article>`
  }).join('')
 }else for(const a of houseCatalog){
  const owned=!!s.extras[a.id],stock=houseTab===3
  if(stock?!(owned||a.basic):houseTab!==+!['chair','sofa','bed','table','stool'].includes(a.kind))continue
  const active=a.fixed||placed(a.id),order=orderFor(a.id)
  const action=stock&&!owned||owned?btn(active?words('✓ На месте','✓ Placed'):words('В запасе','Stored'),()=>s.atHome&&!a.fixed?beginPlan(a.id):null,'hsOwned'):
    order?'<small>'+words('Уже в пути','On order')+'</small>':shopAction(a.id,a.price,false,()=>houseBuy(a))
  body+=`<article><div class="hsPhoto">${hsPhoto(stock&&!owned?a.id.replace('flat','old'):a.id)}</div><b>${stock?a.name:a.title}</b><small>${Math.round(a.w*100)} × ${Math.round(a.d*100)} ${words('см','cm')}</small>${action}</article>`
 }
 return `<div class="hs"><header>${houseLogo}<strong>HouseShop</strong><span>${rub(s.cash)}</span></header>
 <section class="hsIntro"><div><small>${words('КВАРТИРА  /  01','FLAT  /  01')}</small><h2>${words('Всё по местам','Make it yours')}</h2></div>
 ${s.atHome?btn(words('Расставить','Arrange')+' ↗',()=>beginPlan(),'hsPlan'):'<span>'+words('Расстановка дома','Arrange at home')+'</span>'}</section>
 <nav>${tabbar}</nav><p>${houseMessage||(houseTab===2?words('Обои меняются сразу. Купленные можно клеить повторно бесплатно.','Switch between purchased wallpapers at no cost.'):words('Базовые вещи заменяют старые. Новые модели ждут в запасе.','Upgrades replace old pieces. New models go into storage.'))}</p>
 <div class="hsGrid">${body}</div></div>`
}
function desktop30(browser){
 const off=btn('⏻ &nbsp;'+words('Завершить','Shut down'),closePage,'pcPower')
 const logo='<svg viewBox="0 0 48 48"><path d="M6 38 22 8h6l14 30-19-9z" fill="#fd8645"/><path d="M14 37 25 15l-1 14z" fill="#fff6d8"/></svg>'
 return `<div class="pcShell"><header>${logo}<b>Vektor</b><time>${msgTime(s.clock)}</time>${off}</header>${browser?
 '<div class="pcWindow"><nav>'+btn('‹ '+words('Рабочий стол','Desktop'),()=>openPage('desktop'),'pcBack')+'<span>⌂　houseshop.local</span><strong>●</strong></nav>'+houseShop()+'</div>':
 '<div class="pcDesk"><div class="pcArt"></div><h2>'+words('Вечер дома','Home time')+'</h2>'+btn(logo+'<span>'+words('Браузер','Browser')+'<small>HouseShop ↗</small></span>',()=>openPage('browser30'),'pcOpen')+'</div>'}</div>`
}

let decorating=null
const copyPlan=o=>JSON.parse(JSON.stringify(o))
function beginPlan(id='flatCouch'){
 if(!s.atHome||!houseBy[id]||!hasPiece(houseBy[id]))return
 decorating={id,undo:[],plan:copyPlan(s.flat.plan),source:play()?null:page}
 openPage('plan30')
}
function planArt(a,p){
 const w=a.w*100,d=a.d*100,k=a.kind,tint=a.basic&&!s.extras[a.id]?'#946849':a.color
 const circ=['lamp','plant','stool','table'].includes(k)
 let art=circ?`<circle r="${w/2}" fill="${tint}"/>`:`<rect x="${-w/2}" y="${-d/2}" width="${w}" height="${d}" rx="7" fill="${tint}"/>`
 if(k==='sofa'||k==='chair')art+=`<path d="M${12-w/2} 31v-59h${w-24}v59" fill="none" stroke="#18181c55" stroke-width="16"/>`
 if(k==='desk')art=`<rect x="-96" y="-84" width="192" height="74" rx="4" fill="${tint}"/><rect x="-32" y="-1" width="64" height="64" rx="12" fill="#404956"/>`
 if(k==='plant'||k==='lamp'||k==='table')art+='<circle r="16" fill="#fffae5" opacity=".34"/>'
 if(k==='bed')art+='<rect x="-65" y="-98" width="130" height="47" rx="7" fill="#fff6de"/>'
 const picked=a.id===decorating.id
 const color=picked?(decorating.issue?'#ed5445':'#00e7ac'):'#fff7ed'
 const label=(w>85?a.name.split(' «')[0]:'')
 return `<g data-piece="${a.id}" transform="translate(${p.x*100} ${p.z*100}) rotate(${90*p.r})">
 <rect x="${-w/2-2}" y="${-d/2-2}" width="${w+4}" height="${d+4}" rx="7" fill="${picked?color+'45':'transparent'}" stroke="${color}" stroke-width="${picked?6:1.6}"/>${art}
 <path d="M-9 ${d/2-10}l9 7 9-7" fill="none" stroke="#fff9ee" stroke-width="3"/>
 <text y="${k==='desk'?-34:5}" fill="white" style="paint-order:stroke;stroke:#271a1680;stroke-width:3px" transform="rotate(${p.r>=2?180:0} 0 ${k==='desk'?-40:0})">${label}</text></g>`
}
function drawPlan(full=true){
 if(decorating.angle>=0)stopInspect()
 const ed=decorating,{id,plan}=ed,p=plan[id]
 ed.issue=layoutIssue(plan,full)
 const a=houseBy[id],svg=$('planMap')
 svg.innerHTML=`<defs><pattern id="grid30" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="#e6d6c1" stroke="#d4c2ab" stroke-width="1"/></pattern></defs>
 <rect x="-340" y="-300" width="680" height="600" fill="url(#grid30)" stroke="#51493e" stroke-width="8"/>
 <path d="M-340-188v111M6 300h118" stroke="#fdf1dd" stroke-width="12"/>
 <rect x="-340" y="-28" width="70" height="286" rx="4" fill="#5f8276"/>
 <path d="M-334 36h58m-58 72h58m-58 72h58" stroke="#3b564f" stroke-width="3"/>
 <rect x="300" y="-158" width="34" height="316" rx="3" fill="#a2c2d0"/>
 <text transform="translate(-299 105) rotate(-90)" fill="white">${words('Кухня','Kitchen')}</text>
 <text x="-283" y="-125" fill="#596969">${words('← Ванная','← Bath')}</text>
 <text x="65" y="280" fill="#645341">${words('Вход ↓','Exit ↓')}</text>
 ${Object.keys(plan).filter(k=>k!==id&&hasPiece(houseBy[k])).map(k=>planArt(houseBy[k],plan[k])).join('')}
 ${p?planArt(a,p):''}
 <circle cx="${s.flat.x*100}" cy="${s.flat.z*100}" r="15" stroke="#fff" stroke-width="4" fill="#266bfa" pointer-events="none"/>`
 $('planStatus').textContent=ed.issue||(p?words('Перетащи или нажми на свободное место','Drag or tap an empty spot'):words('В запасе. Нажми на план, чтобы поставить','Stored. Tap the floor to place'))
 $('planStatus').classList.toggle('warn',!!ed.issue)
 $('planName').textContent=a.name
 sheet.querySelectorAll('[data-stock]').forEach(n=>{
  n.classList.toggle('selected',n.dataset.stock===id)
  n.classList.toggle('placed',!!plan[n.dataset.stock])
 })
 const save=sheet.querySelector('.planApply');if(save)save.disabled=!!ed.issue
 const look=$('lookPlan');if(look)look.disabled=!!ed.issue
}
function rememberPlan(){
 const ed=decorating
 ed.undo.push([ed.id,copyPlan(ed.plan)]);if(ed.undo.length>40)ed.undo.shift()
}
function adjustPlan(what){
 const ed=decorating,{id,plan}=ed
 if(what==='undo'){
  if(!ed.undo.length)return
  ;[ed.id,ed.plan]=ed.undo.pop()
 }else if(what==='rotate'&&plan[id]){rememberPlan();plan[id].r=(plan[id].r+1)%4}
 else if(what==='store'&&plan[id]){rememberPlan();delete plan[id]}
 else if(what==='reset'){
  rememberPlan();ed.plan=Object.fromEntries(houseCatalog.filter(a=>hasPiece(a)&&goods(a.id)).map(a=>[a.id,initialPlace(a)]))
 }
 drawPlan()
}
function finishPlan(commit){
 const ed=decorating
 if(!ed)return
 if(commit){
  drawPlan();if(ed.issue)return
  s.flat.plan=ed.plan;solid30=houseBounds(ed.plan);sync()
 }
 decorating=null
 if(!commit&&ed.source)openPage(ed.source)
 else closePage()
}
function planKeyboard(e){
 if(e.code==='Escape')return decorating.angle>=0?stopInspect():finishPlan(false)
 if(e.code==='KeyR')return adjustPlan('rotate')
 if(e.code==='KeyZ')return adjustPlan('undo')
 if(e.code==='Delete'||e.code==='Backspace')return adjustPlan('store')
 if(!e.code.startsWith('Arrow'))return
 e.preventDefault()
 const p=decorating.plan[decorating.id]
 if(!p)return
 rememberPlan()
 p.x=Math.round((p.x+.05*((e.code==='ArrowRight')-(e.code==='ArrowLeft')))*20)/20
 p.z=Math.round((p.z+.05*((e.code==='ArrowDown')-(e.code==='ArrowUp')))*20)/20
 drawPlan()
}
function planner(){
 const ed=decorating,stock=houseCatalog.filter(hasPiece).map(a=>
  btn(hsPhoto(a.basic&&!s.extras[a.id]?a.id.replace('flat','old'):a.id)+'<span>'+a.name+'</span>',()=>{
   ed.id=a.id;drawPlan()
  },'planTile').replace('<button','<button data-stock="'+a.id+'"')).join('')
 sheet.className='planner30'
 sheet.innerHTML=`<header><b>HouseShop　/　${words('Расстановка','Layout')}</b>
 ${btn(words('Отмена','Cancel'),()=>finishPlan(false),'planCancel')}${btn(words('Сохранить','Save'),()=>finishPlan(true),'planApply')}</header>
 <section><div class="planCanvas"><img id="planImage" alt=""><svg id="planMap" viewBox="-350 -310 700 620" xmlns="http://www.w3.org/2000/svg"></svg><div class="lookControls">${btn(words('Вид в 3D','3D view'),inspectLayout,'lookPlan').replace('<button','<button id="lookPlan"')}${btn(words('К плану','Floor plan'),stopInspect,'backPlan')}</div></div>
 <aside><div><strong id="planName"></strong><p id="planStatus"></p></div>
 <nav>${btn('↻ 90°',()=>adjustPlan('rotate'),'turn30')}${btn(words('В запас','Store'),()=>adjustPlan('store'),'store30')}${btn('↶ '+words('Назад','Undo'),()=>adjustPlan('undo'),'undo30')}</nav>
 <div class="planStock">${stock}</div>
 ${btn(words('Вернуть исходную расстановку','Restore original layout'),()=>adjustPlan('reset'),'planReset')}</aside></section>`
 const map=$('planMap')
 let drag=null
 function point(e){
  const r=map.getBoundingClientRect()
  return {x:(e.clientX-r.left)/r.width*7-3.5,z:(e.clientY-r.top)/r.height*6.2-3.1}
 }
 function move(e){
  if(e.pointerId!==drag?.pointer)return
  const p=point(e),q=ed.plan[ed.id]
  q.x=Math.round((p.x-drag.dx)*20)/20;q.z=Math.round((p.z-drag.dz)*20)/20
  drawPlan(false)
 }
 map.onpointerdown=e=>{
  if(drag||e.button!==0)return
  const id=e.target.closest('[data-piece]')?.dataset.piece
  if(id)ed.id=id
  const p=point(e),q=ed.plan[ed.id]
  rememberPlan()
  drag={pointer:e.pointerId,dx:id?p.x-q.x:0,dz:id?p.z-q.z:0}
  map.setPointerCapture(e.pointerId)
  if(!q)ed.plan[ed.id]=initialPlace(houseBy[ed.id])
  if(!id)move(e);else drawPlan(false)
 }
 map.onpointermove=move
 map.onpointerup=map.onlostpointercapture=e=>{
  if(e.pointerId===drag?.pointer){
   const last=ed.undo.at(-1)
   if(last&&JSON.stringify(ed.plan)===JSON.stringify(last[1]))ed.undo.pop()
   drag=null;drawPlan()
  }
 }
 drawPlan();loadFurniture()
}
// An unsaved furniture layout can be inspected with the apartment's own lights.
function inspectLayout(){
 if(!decorating||layoutIssue(decorating.plan))return
 const ed=decorating
 ed.angle=((ed.angle??-1)+1)%3
 const views=[[.64,2.25,2.62,0,1.04,-.3], [2.77,2.28,-.04,-.2,.89,0],[-3.14,2.06,-1.34,.4,.96,.6]]
 const [x,y,z,tx,ty,tz]=views[ed.angle]
 interior??=buildApartment()
 const eye=new T.PerspectiveCamera(82,16/10,.035,50)
 eye.position.set(x,y,z);eye.lookAt(tx,ty,tz)
 const sceneSize=new T.Vector2()
 renderer.getSize(sceneSize)
 const ratio=renderer.getPixelRatio()
 let img
 try{
  interior.refresh(ed.plan)
  interior.sky.intensity=.55+skyLight.intensity*.59
  interior.day.intensity=skyLight.intensity*4.6
  renderer.setPixelRatio(1)
  renderer.setSize(1152,720,false)
  ultra.draw(eye,interior.world)
  img=canvas.toDataURL('image/jpeg',.91)
 }finally{
  renderer.setPixelRatio(ratio)
  renderer.setSize(sceneSize.x,sceneSize.y,false)
  interior.refresh();needsFrame=true
 }
 const box=$('planMap').parentElement
 box.classList.add('inspecting')
 const preview=$('planImage')
 preview.src=img
 $('lookPlan').textContent=words('Другой ракурс','Next view')+' '+(ed.angle+1)+'/3'
}
function stopInspect(){
 const view=$('planImage')
 if(view)view.removeAttribute('src')
 $('planMap').parentElement?.classList.remove('inspecting')
 const b=$('lookPlan')
 if(b)b.textContent=words('Вид в 3D','3D view')
 if(decorating)decorating.angle=-1
}
