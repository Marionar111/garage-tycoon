'use strict'
// One footprint for collision, floor plan, light sources and 3D meshes.
const houseCatalog=[
 ['flatCouch','sofa',2.55,1,-1.14,-2.42,'#39816d','Старый диван','Old sofa'],
 ['flatPC','desk',1.94,1.68,1.91,-2.12,'#765647','Письменный стол','Writing desk'],
 ['flatShelf','shelf',1.9,.47,-1.68,2.695,'#be8156','Этажерка','Old shelves'],
 ['flatLight','lamp',.62,.62,-2.84,-2.32,'#f1ae4c','Потёртый торшер','Faded lamp'],
 ['flatPlant','plant',.65,.65,2.62,2.17,'#498e48'],
 ['flatBath','bath',1.1,.55,0,0,'#378071'],
 ['shell34','shell34',1.14,1.02,0,0,'#be627c','Кресло «Пион»','Peony chair',4800],
 ['arch34','arch34',1.02,.46,0,0,'#be835a','Столик «Грим»','Vanity mirror',5450],
 ['reed34','reed34',1.49,.55,0,0,'#d7ad79','Буфет «Ротанг»','Rattan sideboard',6700],
 ['stone34','stone34',.96,.96,0,0,'#f1deb3','Столик «Травертин»','Travertine table',3150],
 ['vinyl34','vinyl34',1.13,.6,0,0,'#366460','Тумба «Винил»','Vinyl console',5950],
 ['lemon34','lemon34',.84,.84,0,0,'#64914b','Лимонное дерево','Lemon tree',2250],
 ['terra','sofa',2.19,.96,0,0,'#c86445','Терракота','Terracotta',7700],
 ['cloud','chair',.99,.91,0,0,'#eebf79','Кресло «Облако»','Cloud chair',2900],
 ['blue','chair',.99,.91,0,0,'#537cb7','Кресло «Волна»','Wave chair',3100],
 ['orbit','table',.94,.94,0,0,'#985f3e','Столик «Орбита»','Orbit table',1850],
 ['radio30','radio',1.28,.51,0,0,'#ac6542','Радиола «Вега»','Vega radiogram',4300],
 ['mori391','bed391',1.88,2.21,0,0,'#b1b2a1','Кровать «Мори»','Mori bed',12600],
 ['noir391','bed391',2.03,2.21,0,0,'#535961','Кровать «Нуар»','Noir king bed',18500],
 ['sand391','bed391',1.71,2.21,0,0,'#ded4c8','Кровать «Облако»','Cloud bed',14900],
 ['ink391','float391',.54,.46,0,0,'#212223','Подвесная тумба «Тушь»','Ink wall nightstand',2850],
 ['milk391','float391',.54,.46,0,0,'#d9cfc1','Подвесная тумба «Мел»','Chalk wall nightstand',2600],
 ['line391','float391',1.84,.46,0,0,'#84634c','Подвесная консоль «Линия»','Line floating cabinet',7400],
 ['bed30','bed',1.45,2.12,0,0,'#7c85a8','Кровать «Ночь»','Midnight bed',8900],
 ['birch','chest',1.34,.53,0,0,'#d7ad75','Комод «Берёза»','Birch dresser',3600],
 ['red30','stool',.64,.64,0,0,'#bf3454','Пуф «Вишня»','Cherry pouf',1100],
 ['fern30','plant',.69,.69,0,0,'#1d7665','Пальма «Юг»','Palm',1650],
 ['tv31','screen',1.62,.49,0,0,'#a46737','ТВ «Канал 12»','Channel 12 TV',11700],
 ['closet31','wardrobe',1.34,.66,0,0,'#45655d','Шкаф «Тайга»','Taiga wardrobe',6400],
 ['bench31','bench',1.29,.43,0,0,'#d59647','Банкетка «Охра»','Ochre bench',2400],
 ['loft31','shelves',1,.4,0,0,'#916449','Стеллаж «Лофт»','Loft shelving',4100],
 ['frost31','arc',.58,.58,0,0,'#558599','Торшер «Иней»','Frost lamp',1750],
 ['reef31','aquarium',1.09,.5,0,0,'#305662','Аквариум «Риф»','Reef aquarium',7600],
 ['plum31','sofa',1.86,.94,0,0,'#834662','Диван «Слива»','Plum sofa',6800],
 ['moss31','bed',1.45,2.12,0,0,'#759071','Кровать «Мох»','Moss bed',8400],
 ['latte31','stool',.64,.64,0,0,'#ba906a','Пуф «Латте»','Latte pouf',980],
 ['round33','dinner',.84,.84,0,0,'#e1ac70','Стол «Бистро»','Bistro table',2350],
 ['square33','dinner',1.09,.69,0,0,'#815339','Стол «Орех»','Walnut table',2700],
 ['mint33','dinner',.74,.74,0,0,'#85b9a2','Стол «Мята»','Mint table',1890],
 ...Array.from({length:4},(_,i)=>['oak33'+i,'seat',.45,.48,0,0,'#c69560','Стул «Дуб» №'+(i+1),'Oak chair '+(i+1),650]),
 ...Array.from({length:2},(_,i)=>['sage33'+i,'seat',.49,.5,0,0,'#448975','Стул «Хвоя» №'+(i+1),'Pine chair '+(i+1),940]),
 ['rack33','rack',.94,.39,0,0,'#76503b','Обувница «Порог»','Entry shoe rack',1300],
 ['dune38','dune38',2,.9,0,0,'#e1cfb5','Диван «Дюна»','Dune sofa',8200],
 ['nest38','nest38',.98,.76,0,0,'#e8dccb','Парные столики «Орбита»','Orbit nesting tables',2900],
 ['slat38','slat38',1.62,.45,0,0,'#ae805e','Комод «Ритм»','Rhythm sideboard',4700],
 ['orb38','orb38',.54,.37,0,0,'#ffefcd','Торшер «Луна»','Luna floor lamp',2250],
 ['shelf38','shelf38',.94,.37,0,0,'#2d3231','Стеллаж «Линия»','Line bookcase',3500],
 ['pouf38','pouf38',.59,.59,0,0,'#b36345','Пуф «Терра»','Terra pouf',1350],
 ['lounge382','chair',1.05,.89,0,0,'#677c76','Кресло «Мох»','Moss lounge chair',4400],
 ['linen382','sofa',2.13,.91,0,0,'#c7bab0','Диван «Кашемир»','Cashmere sofa',9300],
 ['island382','island',1.31,.64,0,0,'#ede6dc','Остров «Травертин»','Travertine island',6900],
 ['bar382','high',.46,.46,0,0,'#935e45','Барный стул «Корица»','Cinnamon bar stool',1700],
 ['onyx382','dinner',1.31,.75,0,0,'#34393b','Стол «Оникс»','Onyx table',3800],
 ['sand382','seat',.49,.53,0,0,'#cfbca4','Стул «Песок»','Sand chair',1900],
 ['studio39','studio39',1.94,1.68,0,0,'#383c43','Стол с ПК «Контур»','Contour PC desk',29600],
 ['graph39','closet39',2.24,.66,0,0,'#35383d','Шкаф «Графит»','Graphite wardrobe',13900],
 ['linen39','closet39',1.12,.58,0,0,'#ded8cc','Шкаф «Кашемир»','Cashmere wardrobe',7100],
 ['jet39','closet39',1.72,.63,0,0,'#222327','Шкаф «Оникс»','Onyx wardrobe',10600],
 ['slate39','side39',1.72,.47,0,0,'#343638','Комод «Сланец»','Slate sideboard',6700],
 ['soft39','soft39',2.54,1.05,0,0,'#aaa59e','Диван «Дымка»','Mist sofa',9200],
 ['rug31','rug',3.32,1.55,-1.13,-2.96,'#89232e','Бабушкин ковёр','Grandma’s rug',0]
].map(([id,kind,w,d,x,z,color,ru,en,price])=>({id,kind,w,d,x,z,color,price:price??goods(id).cost,
 basic:price==null&&!!ru,included:price===0,fixed:kind==='bath',get title(){return price!=null?words(ru,en):goods(id).title},
 get name(){return this.basic&&!s.extras[id]?words(ru,en):this.title}}))
// Editions share one model and photo, but each purchased piece keeps its own placement.
const limits383={float391:2,seat:4,high:4,stool:4,pouf38:4,lamp:4,arc:4,orb38:4,plant:4,lemon34:4,
 dinner:2,table:2,stone34:2,nest38:2,chair:2,shell34:2,bench:2,rack:2,shelf38:2}
const sets383=new Map()
for(const item of houseCatalog){
 if(!limits383[item.kind])continue
 const id=item.id.replace(/^(oak33|sage33)\d$/,(_,model)=>model+'0')
 if(!sets383.has(id))sets383.set(id,[])
 sets383.get(id).push(item)
}
for(const [id,set] of sets383){
 const base=set[0]
 while(set.length<limits383[base.kind]){
  const n=set.length+1
  const copy={...base,id:id+'_'+n,basic:false,source383:id,
   get title(){return base.title.replace(/(?: №| )1$/,'')+' №'+n},
   get name(){return this.title}}
  set.push(copy);houseCatalog.push(copy)
 }
 for(const item of set)item.family383=id
}
for(const a of houseCatalog.filter(a=>a.basic)){
 const label=()=>({flatPC:words("Письменный стол","Writing desk"),flatLight:words("Потёртый торшер","Faded lamp"),flatShelf:words("Этажерка","Old shelves"),flatCouch:words("Старый диван","Old sofa")})[a.id]
 houseCatalog.push({...a,id:'worn'+a.id,local39:a.id,basic:false,family383:null,get name(){return label()},get title(){return label()}})
}
const houseBy=Object.fromEntries(houseCatalog.map(a=>[a.id,a]))
const papers=[
 ['Лён','Linen','#cebea2','#b6a48b',0],
 ['Шалфей','Sage','#759b87','#aac4ac',1300],
 ['Ар-деко','Art Deco','#284457','#d2ab67',2100],
 ['Абрикос','Apricot','#e6ac8b','#f4e3c5',1400],
 ['Черника','Blueberry','#585374','#a2a3c9',1700],
 ['Жемчуг','Pearl','#e6dfd0','#c5b9a2',1100],
 ['Север','Nordic','#f1e2c6','#628596',1550],
 ['Терраццо','Terrazzo','#f0d7c6','#984b40',2100],
 ['Атлас','Satin','#661e3d','#d5aa73',2600],
 ['Песчаник','Sandstone','#c5a180','#e9d9b6',1200],
 ['Морской бриз','Sea breeze','#244854','#68aeab',1800],
 ['Мята','Mint','#c4dcca','#7baa90',1550],
 ['Тёплый бетон','Warm concrete','#c5bcb1','#968a7e',1350],
 ['Шпон','Veneer','#cda781','#947253',1900],
 ['Контур','Contour','#eeeae2','#a1876c',1800],
 ['Туман','Mist','#84959b','#c0cbcc',1550],
 ['Графит','Graphite','#353b42','#61676a',1750],
 ['Олива','Olive','#9ca28d','#717960',1500],
 ['Арки','Arches','#eddfcc','#b09679',2050],
 ['Микроцемент','Microcement','#b9b6b0','#777572',1850],
 ['Полосы индиго','Indigo stripe','#27384b','#556479',2300],
 ['Латте','Latte','#d1bba7','#b39b85',1800]
]
const hasPiece=a=>!!a&&!a.fixed&&(a.local39?!!s.flat.worn?.[a.id]:(s.flat.home||0)<2&&(a.included||a.basic&&!s.flat.retired?.[a.id])||!!s.extras[a.id])
const initialPlace=a=>({x:a.x,z:a.z,r:0,...(a.included?{wall:true}:{})})
s.flat.plan??=Object.fromEntries(houseCatalog.filter(hasPiece).map(a=>[a.id,initialPlace(a)]))
if(!s.flat.rugReady){
 s.flat.plan.rug31=initialPlace(houseBy.rug31)
 s.flat.rugReady=true
}
s.flat.paper??=0;s.flat.swatches??=[0]
const placed=id=>s.flat.plan[id]
const houseHits=(a,b,pad=0)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+pad&&Math.abs(a.z-b.z)<(a.d+b.d)/2+pad
const barriers=[
 {x:-3.055,z:1.15,w:.71,d:2.86},
 {x:3.37,z:0,w:.29,d:3.25},
 {x:.65,z:2.48,w:1.5,d:1.04},
 {x:-2.89,z:-1.32,w:1.03,d:1.07}
]
const railBounds392={id:'closetRail',x:-1.89,z:6.90,w:2.64,d:.68}
function houseBounds(plan,rail=s.flat.styles?.[3]?.rail){
 const bounds=houseCatalog.filter(a=>hasPiece(a)&&!a.included&&plan[a.id]).map(a=>{
  const {x,z,r}=plan[a.id]
  return {x,z,w:r%2?a.d:a.w,d:r%2?a.w:a.d,id:a.id}
 })
 if(s.flat.home===4&&rail)bounds.push(railBounds392)
 return bounds
}
let solid30=houseBounds(s.flat.plan)
function clearRoom30(x,z,solids=solid30){
 if(Math.abs(z)>2.72)return pass39(x,z,solids)
 if(Math.abs(x)>3.14||Math.abs(z)>2.72)return false
 if(x< -2.51&&z>-.5&&z<2.8||x>3.01&&Math.abs(z)<1.76)return false
 return !solids.some(b=>Math.abs(x-b.x)<b.w/2+.19&&Math.abs(z-b.z)<b.d/2+.19)
}
function pieceDistance(id){
 const p=placed(id);return p?Math.hypot(s.flat.x-p.x,s.flat.z-p.z):Infinity
}
function nearPiece(id,range){
 const p=placed(id);return !!p&&current39()===roomIndex39(p.x,p.z)&&s.flat.x>=-3.14&&pieceDistance(id)<range
}
// Flood from the entrance through player-sized gaps, only at the end of a drag.
function routeHouse(solids,plan){
 if(home39().id||plan.studio39)return routes39(solids,plan)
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
 const list=houseBounds(plan,decorating?.plan===plan?decorating.styles[3]?.rail:s.flat.styles?.[3]?.rail),rug=plan.rug31,blocked=(topFlat()?barriers.slice(0,3):barriers).concat(portals39())
 if(rug?.wall&&portals39().some(b=>houseHits({...rug,w:3.32,d:.1},b)))return words("Ковёр закрывает дверь","Rug blocks the door")
 if(rug&&!rug.wall){
  const w=rug.r%2?1.55:3.32,d=rug.r%2?3.32:1.55
  if(!inside39({...rug,w,d})||blocked.some(b=>houseHits({...rug,w,d},b)))return words('Сдвинь ковёр подальше от стен и дверей','Move the rug away from the walls and doors')
 }
 for(let i=0;i<list.length;i++){
  const a=list[i]
  if(a.id==='closetRail')continue
  if(!inside39(a))return words('За стеной','Outside the room')
  if(blocked.some(b=>houseHits(a,b)))return words('Оставь проход свободным','Keep the passage clear')
  if(list.slice(i+1).some(b=>houseHits(a,b,.008)))return words('Предметы пересекаются','Objects overlap')
 }
 if(!clearRoom30(s.flat.x,s.flat.z,list)&&s.flat.x>=-3.14)return words('Здесь стоишь ты','You are standing here')
 if(full&&!routeHouse(list,plan))return words('Нужен проход к дверям и мебели','Keep doors and furniture accessible')
 return ''
}
function positionHome(pieces,reading,plan=s.flat.plan){
 // Lazy clones keep the source geometry and materials, including the night shades.
 for(const id in plan){
  const source=houseBy[id]?.source383
  if(!source||pieces[id]||!s.extras[id])continue
  const original=pieces[source]
  pieces[id]=original.clone();original.parent.add(pieces[id])
 }
 for(const [id,node] of Object.entries(pieces)){
  const key=id.startsWith('old')?'flat'+id.slice(3):id,local=key!==id&&plan['worn'+key],p=local||plan[key]
  if(id.startsWith('sink36')){node.visible=id==='sink36'+s.flat.finishes.sink;continue}
  if(key==='flatBath'&&s.flat.finishes.sink){node.visible=false;continue}
  if(key==='rug31'){
   node.visible=!!p
   if(p){
    node.position.set(p.x,p.wall?1.73:.016,p.z)
    node.rotation.set(p.wall?0:-Math.PI/2,-p.r*Math.PI/2,0,'YXZ')
   }
   continue
  }
  node.visible=(key==='flatBath'||!!p)&&(key!==id?!!local||!s.extras[key]:!!s.extras[key])
  if(!node.visible||!p)continue
  const a=p.r*Math.PI/2,offset=key==='flatPC'?-.46:0
  node.position.set(p.x-offset*Math.sin(a),0,p.z+offset*Math.cos(a));node.rotation.y=-a
 }
 const l=plan.flatLight
 if(l)reading.position.set(l.x,1.51,l.z)

}
function decorateHome(world,pieces){
 for(const a of houseCatalog.filter(i=>!i.local39&&!i.source383&&!goods(i.id)&&!i.included)){
  const p=pieces[a.id]=group(world),c=parseInt(a.color.slice(1),16)
  const b=(...v)=>obj(p,...v),r=(...v)=>cyl(p,...v),plush=(...v)=>soft(p,...v)
  const wood=0x663928,cream=0xffe6bd,brass=0xcd954d,w=a.w-.03
  const feet=(x,z,h)=>{for(const i of [-1,1])for(const j of [-1,1])r(wood,x*i,h/2,z*j,.037,h)}
  switch(a.kind){
   case 'studio39':{
    const ink=0x202126,alloy=0x454954
    b(c,0,.758,-.37,w,.054,.78)
    for(const i of [-1,1]){
     b(ink,i*.79,.39,-.37,.056,.72,.061)
     b(ink,i*.79,.032,-.37,.074,.064,.697)
     b(ink,i*.79,.703,-.37,.072,.062,.64)
    }
    b(ink,0,.906,-.634,.05,.29,.05);b(ink,0,.799,-.65,.32,.022,.17)
    b(ink,0,1.19,-.6,1.12,.5,.055)
    b(0x415976,0,1.19,-.568,1.09,.472,.018)
    b(0x192331,0,1.19,-.556,.78,.39,.01)
    for(let i=0;i<9;i++)b([0xadc4df,0x93d9ce,0xc1acff][i%3],-.2+.022*(i%3),1.335-i*.036,-.546,.24+.054*(i%3),.011,.006)
    b(ink,0,.792,-.182,1.05,.014,.335)
    b(alloy,-.084,.811,-.16,.452,.024,.15)
    for(let i=-6;i<=6;i++)for(let j=0;j<4;j++)b(0x92969c,-.084+i*.032,.828,-.2+j*.031,.028,.009,.027)
    plush(0xc0beba,.328,.822,-.16,.037,.023,.067)
    for(const i of [-1,1]){
     b(ink,.699*i,.905,-.52,.146,.24,.135)
     r(0x6a6b6f,.699*i,.891,-.447,.05,.012).rotation.x=Math.PI/2
     b(alloy,i*.266,.453,.41,.035,.267,.05)
     b(ink,i*.266,.57,.41,.055,.036,.245)
    }
    r(ink,0,.207,.396,.052,.341)
    b(ink,0,.404,.405,.479,.106,.461)
    b(c,0,.708,.609,.45,.54,.092).rotation.x=.12
    b(ink,0,1.001,.657,.32,.14,.075)
    for(let i=0;i<5;i++){
     const a=i*Math.PI*.4
     b(ink,.148*Math.sin(a),.067,.396+.148*Math.cos(a),.047,.042,.31).rotation.y=a
     r(alloy,.272*Math.sin(a),.032,.396+.272*Math.cos(a),.035,.059)
    }
    break
   }
   case 'closet39':{
    const black=0x202127,oak=0xba9372,deep=a.d/2,h=a.id==='linen39'?2.17:2.43
    b(black,0,h/2,0,w,h-.04,a.d-.11)
    const n=a.id==='graph39'?4:a.id==='linen39'?2:3
    for(let i=0;i<n;i++){
     const x=w*((i+.5)/n-.5)
     b(c,x,h/2+.033,deep-.049,w/n-.013,h-.091,.06)
     if(n===4){
      if(i===2){
       b(0x65727a,x,1.28,deep-.01,w/n-.046,h-.24,.015)
       for(let j=0;j<5;j++)b(oak,x,.42+j*.42,deep,.476,.017,.024)
      }else b(black,x+(i%2?-.199:.199),1.1,deep-.004,.017,.727,.031)
     }else if(n===3&&i===1){
      for(let j=-7;j<=7;j++)b(oak,x+j*.035,1.25,deep,.023,2.32,.035)
     }else b(n===2?oak:black,x+(i===0?1:-1)*(w/n/2-.052),1.13,deep,.022,n===2?.475:1.9,.031)
    }
    break
   }
   case 'side39':{
    b(0x27272a,0,.138,0,w-.113,.239,.36)
    b(c,0,.403,0,w,.49,.427)
    for(let i=-1;i<=1;i++)b(0x4a4b4c,i*w/3,.397,.219,w/3-.013,.466,.024)
    b(0xb9b4a9,0,.661,0,w+.006,.03,.441)
    for(let i=0;i<3;i++)b([0xada695,0xeae6dd,0x151619][i],-.465,.705+i*.055,0,.386,.052,.23).rotation.y=i*.083
    r(0x171719,.5,.782,0,.11,.22);r(0x171719,.5,.93,0,.065,.09)
    break
   }
   case 'soft39':{
    b(0x202124,0,.089,0,w-.14,.13,.8)
    for(const i of [-1,1]){
     b(c,i*.53,.312,.032,1.044,.355,.828)
     b(c,i*.53,.618,-.362,1.044,.894,.228).rotation.x=-.117
     b(c,i*1.155,.43,0,.172,.563,.94)
     b(i>0?0xc1bcb5:0x36393e,i*.78,.681,-.066,.408,.407,.132).rotation.z=i*.19
    }
    break
   }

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
   case 'island':
    b(wood,0,.446,0,1.14,.873,.49)
    for(let i=-14;i<=14;i++)for(const j of [-1,1])b(0x926548,i*.038,.46,j*.252,.028,.804,.025)
    b(c,0,.91,0,w,.073,.64)
    for(const j of [-1,1])b(c,j*.609,.441,0,.056,.88,.64)
    break
   case 'high':
    r(0x292929,0,.028,0,.204,.048);r(0x292929,0,.35,0,.034,.66)
    r(brass,0,.246,0,.155,.018);r(c,0,.675,0,.211,.116)
    plush(c,0,.81,-.152,.206,.142,.054);break
   case 'dinner':
    if(a.id==='round33'){
     r(wood,0,.065,0,.287,.083);r(brass,0,.39,0,.052,.655);r(c,0,.741,0,.412,.06)
    }else{
     feet(w/2-.078,a.d/2-.082,.714);b(c,0,.743,0,w,.064,a.d-.02)
     b(wood,0,.664,0,w-.11,.084,a.d-.117)
    }
    r(cream,.11,.786,-.08,.129,.024);r(0xa04531,.11,.851,-.08,.064,.115)
    r(wood,.11,.91,-.08,.052,.008);break
   case 'seat':
    feet(.162,.16,.439);b(wood,0,.428,0,w,.044,.41)
    for(const i of [-1,1])b(wood,i*.162,.684,-.2,.048,.522,.046).rotation.x=-.052
    if(a.id.startsWith('oak')){
     b(c,0,.461,0,w,.047,.415)
     for(let i=-1;i<2;i++)b(c,0,.753+i*.083,-.207,w,.064,.048)
    }else{
     plush(c,0,.482,0,.229,.068,.211)
     plush(c,0,.814,-.174,.226,.173,.062)
    }
    break
   case 'rack':
    feet(.418,.14,.64)
    for(let i=0;i<3;i++){
     b(c,0,.096+i*.26,0,w,.046,.362)
     if(i!==2)for(let k=-2;k<2;k++)plush(i?cream:dark,.172*k+.08,.192+i*.26,0,.073,.065,.16)
    }
    break
   case 'stool':
    r(wood,0,.1,0,.27,.12);r(c,0,.286,0,.307,.33);r(cream,0,.38,0,.311,.014)
    plush(c,0,.448,0,.31,.06,.31);break
   case 'table':
    r(wood,0,.047,0,.265,.074);r(brass,0,.245,0,.048,.44)
    r(c,0,.477,0,.46,.046);r(brass,0,.456,0,.463,.012)
    b(0x244a53,-.093,.521,-.046,.224,.036,.275).rotation.y=.34
    r(cream,.161,.557,.071,.061,.113);r(wood,.161,.615,.071,.056,.003);break
   case 'float391':{
    const long=w>1,night=a.id==='ink391',height=long?.55:.45
    b(0x333333,0,height,-.27,w*.86,.206,.091)
    b(c,0,height,-.046,w,.298,.442)
    const n=long?3:1
    for(let i=0;i<n;i++){
     const x=w*((i+.5)/n-.5)
     b(0x28252a,x,height,.168,w/n-.011,.283,.024)
     b(c,x,height-.018,.191,w/n-.012,.244,.034)
     if(night||i===1)for(let j=-7;j<=7;j++)b(night?0x383735:0xbda288,x+j*w/n/16,height-.014,.213,.012,.22,.012)
    }
    b(night?0x736e67:0xe9dbce,0,height+.16,-.023,w+.013,.026,.478)
    if(long){
     r(0x3c3935,.51,height+.333,-.026,.111,.32)
     r(0x3c3935,.51,height+.533,-.026,.063,.082)
     for(let i=0;i<3;i++)b([0x5d5547,0xc0ad98,0xf5ebd6][i],-.61,height+.195+i*.041,-.021,.33,.041,.21).rotation.y=i*.1
    }else{
     b(0x5a4940,-.055,.648,0,.224,.046,.16).rotation.y=-.15
     b(0xdcd1bc,-.055,.688,0,.22,.032,.16).rotation.y=.15
    }
    break
   }
   case 'bed391':{
    const oak=a.id==='mori391',coal=a.id==='noir391',frame=oak?0xa57452:coal?0x363534:0xc2b29f,linen=0xefe9dc
    b(0x29282a,0,.134,0,w-.32,.247,1.81)
    b(frame,0,.299,0,w,.19,2.14)
    b(linen,0,.454,.047,w-.082,.182,1.94)
    if(oak){
     b(frame,0,.624,-1.021,w,.875,.097)
     for(let i=-13;i<=13;i++)b(0xc49365,i*.066,.751,-.959,.046,.58,.045)
    }else{
     const panels=coal?3:9
     for(let i=0;i<panels;i++){
      const x=w*((i+.5)/panels-.5)
      b(frame,x,.72,-1.003,w/panels-.009,.94,.18)
      plush(frame,x,1.177,-1.004,w/(panels*2),.069,.093)
     }
    }
    for(const d of [-1,1]){
     plush(linen,d*w*.23,.664,-.711,w*.228,.152,.227).rotation.x=.19
     plush(coal?0xa5aaa7:0xd9cbb9,d*w*.208,.65,-.505,w*.207,.11,.162).rotation.x=.29
     b(c,d*(w/2-.054),.501,.31,.06,.298,1.359)
    }
    b(c,0,.595,.299,w-.057,.122,1.403)
    b(oak?0xc0b196:linen,0,.677,-.288,w-.047,.063,.188)
    const plaid=coal?0x746e64:oak?0x455b52:0xb48461
    b(plaid,0,.686,.574,w-.034,.058,.425)
    for(const d of [-1,1]){
     b(plaid,d*(w/2-.016),.497,.574,.029,.417,.425)
     for(let j=0;j<3;j++)b(0xead8b9,0,.719,.574+d*(.147+j*.021),w-.033,.009,.009)
    }
    break
   }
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
   case 'screen':{
    feet(.65,.176,.143);b(c,0,.316,0,w,.35,.431)
    for(const i of [-1,1]){
     b(wood,i*.53,.31,.22,.46,.274,.021)
     b(cream,i*.31,.555,0,.066,.132,.24)
    }
    b(0x1d232c,0,.318,.22,.54,.162,.024);b(0x89ecdb,.188,.32,.239,.062,.013,.008)
    b(0x151d27,0,.977,0,1.4,.801,.073)
    const panel=document.createElement("canvas");panel.width=640;panel.height=360
    const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace
    tvScreen36={ctx:panel.getContext("2d"),map,stamp:""}
    b(0x203345,0,.977,.04,1.35,.75,.009).material=new T.MeshBasicMaterial({map})
    break
   }
   case 'wardrobe':
    feet(.52,.21,.122);b(wood,0,1.13,0,w,2.067,.555)
    for(const d of [-1,1]){
     b(c,d*.322,1.13,.281,.631,2.01,.04)
     b(brass,d*.054,1.14,.32,.021,.394,.033)
     for(const y of [.634,1.616]){
      b(wood,.35*d,y,.304,.479,.827,.012)
      b(c,.35*d,y,.312,.45,.8,.008)
     }
    }
    b(c,0,2.17,0,w,.066,.636);break
   case 'bench':
    feet(.55,.131,.36);b(wood,0,.232,0,w,.065,.37)
    b(c,0,.418,0,w,.148,.401)
    for(const i of [-1,1])for(const s of [-1,1])plush(i>0?0x2f323f:0x9d522c,i*.259+.065*s,.097,0,.06,.062,.152)
    for(let i=-3;i<=3;i++)plush(brass,i*.158,.49,0,.015,.013,.015)
    break
   case 'shelves':
    for(const d of [-1,1])for(const j of [-1,1])b(0x32353a,d*.444,.86,j*.152,.035,1.72,.035)
    for(let j=0;j<5;j++){
     const y=.11+.395*j
     b(c,0,y,0,w,.038,.368)
     if(j===0||j===2)for(const d of [-1,1]){
      b(0xcfaf88,d*.207,y+.154,0,.373,.267,.26)
      b(wood,d*.207,y+.184,.132,.103,.025,.009)
     }
     if(j===1||j===3)for(let k=0;k<6;k++){
      const h=.204+k%3*.033
      b([cream,0xb44935,0x597c73][k%3],-.288+.071*k,y+h/2+.021,.015,.065,h,.2)
     }
    }
    r(0x536d61,.11,1.821,0,.109,.232);r(0x536d61,.11,1.984,0,.054,.14);break
   case 'arc':
    r(wood,0,.063,0,.266,.113);r(brass,0,.749,0,.025,1.44)
    r(c,0,1.544,0,.262,.312).material=new T.MeshBasicMaterial({color:c});r(cream,0,1.701,0,.265,.017);r(cream,0,1.388,0,.265,.017)
    for(let i=0;i<20;i++)r(cream,.26*Math.cos(i*.314),1.545,.26*Math.sin(i*.314),.008,.3)
    break
   case 'aquarium':{
    b(c,0,.397,0,w,.774,.438)
    b(wood,0,.394,.224,.016,.742,.017)
    for(const i of [-1,1])b(brass,i*.051,.641,.231,.031,.072,.019)
    b(0x206177,0,1.083,-.173,w,.572,.044)
    b(0x31818c,0,.82,0,w,.071,.397);b(0x212933,0,1.393,0,w,.075,.431)
    for(const i of [-1,1])b(0x28373a,i*(w/2-.016),1.116,.189,.026,.55,.031)
    for(let i=0;i<11;i++){
     const x=.443*Math.cos(i*2.39)
     plush(0xe4c49c,x,.86,.12*Math.sin(i),.097,.04,.055)
     if(i%3===0)plush(0x58ab75,x,.981,-.102,.045,.157,.037).rotation.z=i*.069
    }
    for(const [x,y,z,dir] of [[-.19,1.19,.01,1],[.204,1.042,.067,-1],[.273,1.259,-.071,-1]]){
     plush(0xff923e,x,y,z,.105,.052,.04);plush(0xfac459,x-dir*.11,y,z,.027,.059,.022)
     plush(0x1f2929,x+dir*.062,y+.014,z+.036,.01,.01,.009)
    }
    b(0x76ece9,0,1.337,0,w-.048,.014,.366).material=lightBox
    const glass=b(0x7adacb,0,1.11,0,w,.52,.396)
    glass.material=new T.MeshBasicMaterial({color:0x6cdeff,transparent:true,opacity:.18})
    break
   }
   case 'shell34':{
    r(brass,0,.048,0,.35,.066);r(wood,0,.19,0,.11,.26)
    plush(c,0,.347,0,.49,.155,.455)
    for(let i=-5;i<=5;i++){
     const a=i*.303,h=.376-.032*Math.abs(i)
     plush(c,Math.sin(a)*.42,.482+h*.62,-Math.cos(a)*.37,.124,h,.126).rotation.z=-a*.105
    }
    plush(0xffd5a5,0,.49,-.13,.263,.173,.11).rotation.x=-.28
    break
   }
   case 'arch34':{
    feet(.425,.146,.74)
    b(wood,0,.76,0,w,.093,.423)
    b(c,0,.65,0,w-.08,.15,.37)
    for(const i of [-1,1])r(brass,.206*i,.656,.205,.026,.045).rotation.x=1.57
    for(const [color,z,rad] of [[brass,-.161,.427],[0xa4becc,-.143,.399]]){
     b(color,0,1.08,z,rad*2,.55,.031)
     r(color,0,1.354,z,rad,.031).rotation.x=Math.PI/2
    }
    for(const i of [-1,1])for(let j=0;j<4;j++)plush(cream,i*.409,.91+.19*j,-.124,.043,.043,.041).material=lightBox
    for(let i=0;i<3;i++){r([c,0xa34f50,0x538588][i],i*.084-.35,.86,.044,.035,.109);r(brass,i*.084-.35,.944,.044,.028,.05)}
    break
   }
   case 'reed34':{
    feet(.626,.139,.256)
    b(wood,0,.486,0,w,.586,.42)
    for(let i=-1;i<=1;i++){
     b(c,i*.47,.49,.217,.453,.52,.025)
     for(let j=-9;j<=9;j++)b(0x98603f,i*.47+j*.021,.49,.233,.009,.477,.014)
     r(brass,i*.47+.15,.565,.257,.027,.039).rotation.x=1.57
    }
    for(let i=0;i<3;i++)b([0x795859,cream,0x4c766d][i],.38,.808+i*.044,0,.357,.043,.243).rotation.y=i*.139
    plush(0x47756d,-.42,.917,0,.127,.17,.127);r(0x47756d,-.42,1.079,0,.053,.132)
    for(let i=-2;i<=2;i++){r(wood,-.42+i*.043,1.236,0,.006,.265).rotation.z=-i*.335;plush(cream,-.42+i*.086,1.353-Math.abs(i)*.033,0,.031,.088,.035).rotation.z=-i*.335}
    break
   }
   case 'stone34':{
    for(let i=0;i<3;i++){
     const phi=i*2.094
     r(0x965839,.232*Math.cos(phi),.171,.232*Math.sin(phi),.118,.34)
    }
    r(brass,0,.342,0,.434,.02);r(c,0,.391,0,.47,.08)
    r(0x613326,.1,.461,0,.207,.045)
    for(let i=-1;i<=1;i++)plush(i?0xee8b3c:0xd54d38,.1+i*.11,.536,.038*i*i,.066,.059,.067)
    break
   }
   case 'vinyl34':{
    feet(.427,.174,.159);b(wood,0,.376,0,w,.509,.422)
    b(0x34282b,0,.371,.211,w-.068,.411,.022)
    for(let i=0;i<9;i++)b([c,cream,0xd66a31,0xc0a06a][i%4],i*.034-.14,.363,.24,.028,.351,.049)
    for(const i of [-1,1]){
     b(c,i*.362,.385,.24,.303,.444,.049)
     for(const [h,rad] of [[.33,.115],[.511,.046]]){
      r(0x201c22,i*.362,h,.271,rad,.033).rotation.x=1.57
      r(brass,i*.362,h,.296,rad*.41,.022).rotation.x=1.57
     }
    }
    b(c,0,.665,0,.604,.086,.402);r(0x151623,-.053,.725,0,.185,.022)
    for(let n=0;n<5;n++)r(n%2?0x202126:0x16171c,-.053,.737+n*.001,0,.16-.02*n,.003)
    r(0xf38751,-.053,.743,0,.06,.008)
    r(brass,.22,.741,-.109,.04,.063);b(cream,.176,.78,0,.015,.022,.242).rotation.y=-.34
    break
   }
   case 'lemon34':{
    r(0xc76946,0,.179,0,.219,.354);r(0xf1ad78,0,.35,0,.239,.062);r(wood,0,.383,0,.206,.014)
    r(0x653a21,0,.785,0,.033,.82)
    for(let i=0;i<49;i++){
     const a=i*2.4,y=(i%17)/17,radius=.323*Math.sin(.28+2.7*y)
     plush(i%2?c:0x427b37,radius*Math.sin(a),.84+y*.798,radius*Math.cos(a),.077,.166,.062).rotation.set(.6,a,i*.34)
     if(i%5===1)plush(0xffc42a,radius*1.13*Math.sin(a),.797+y*.798,radius*1.13*Math.cos(a),.067,.084,.067)
    }
    break
   }
   case 'dune38':{
    b(0x503f35,0,.098,0,w-.17,.13,.69)
    for(const j of [-1,1]){
     const x=j*(w-.29)/4
     b(c,x,.262,.015,(w-.32)/2,.264,.839)
     plush(c,x,.382,.018,(w-.23)/4,.078,.405)
     b(c,x,.566,-.309,(w-.31)/2,.463,.224).rotation.x=-.14
     plush(c,x,.788,-.337,(w-.24)/4,.073,.124)
     b(c,j*(w-.158)/2,.35,0,.158,.428,.858)
     plush(c,j*(w-.158)/2,.563,0,.079,.059,.424)
     b(j<0?0xc47850:0x84917f,x*1.41,.577,-.126,.31,.324,.156).rotation.set(-.31,0,j*.18)
    }
    break
   }
   case 'nest38':{
    for(const j of [-1,1]){
     const x=j*.195,z=j*.07,h=j>0?.358:.472,R=j>0?.249:.303
     r(j>0?0x9c7658:c,x,h,z,R,.046)
     r(0x2d3031,x,h/2,z,.046,h)
     r(0x2d3031,x,.026,z,.172,.042)
    }
    break
   }
   case 'slat38':{
    const ink=0x342e2c
    b(ink,0,.08,0,w-.16,.16,.29);b(ink,0,.35,0,w-.03,.41,.38)
    b(c,0,.566,0,w,.039,.41)
    for(let i=0;i<32;i++)b(c,(i-15.5)*(w-.046)/32,.345,.197,.035,.393,.041)
    for(let j=0;j<3;j++)b([cream,0x646e60,0xe39c67][j],.41,.605+j*.042,0,.344,.039,.226).rotation.y=-j*.13
    tailor(p,0xf2eee6,[[.58,.075,.075,0,-.47],[.68,.125,.125,0,-.47],[.756,.11,.11,0,-.47],[.818,.044,.044,0,-.47],[.91,.039,.039,0,-.47]],18)
    break
   }
   case 'orb38':{
    const glass=new T.MeshBasicMaterial({color:c})
    r(0x39413d,0,.032,0,.17,.052);r(brass,0,.677,0,.017,1.31)
    for(let i=0;i<2;i++){
     const j=i?1:-1,y=1.03+.25*i
     b(brass,.055*j,y,0,.127,.019,.019)
     plush(c,.133*j,y,0,.123,.123,.123).material=glass
    }
    break
   }
   case 'shelf38':{
    for(const j of [-1,1])for(const k of [-1,1])r(c,j*.415,.767,k*.147,.016,1.53)
    for(let i=0;i<5;i++)b(0xd0a47b,0,.103+i*.348,0,.905,.036,.334)
    for(let j=0;j<6;j++)b([0x4f706b,0xb5664f,cream][j%3],-.337+j*.052,.946,0,.044,.244,.202)
    for(let i=0;i<2;i++)b(0x99978c,i*.39-.19,.222,0,.34,.201,.266)
    r(0xad644e,.235,1.236,0,.092,.138)
    for(let i=-1;i<=1;i++)plush(0x577959,.235+i*.054,1.343,0,.039,.098,.053).rotation.z=-i*.53
    break
   }
   case 'pouf38':{
    r(0x553f38,0,.062,0,.224,.117);r(c,0,.242,0,.284,.299)
    plush(c,0,.395,0,.285,.063,.286);r(0xbe805e,0,.36,0,.287,.012)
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
const paperViews38=new Map()
function paperPreview38(i){
 if(!paperViews38.has(i)){
  const cv=document.createElement('canvas')
  cv.width=cv.height=256
  drawPaper38(cv,i)
  paperViews38.set(i,cv.toDataURL('image/png'))
 }
 return paperViews38.get(i)
}
function drawPaper38(swatch,current){
  const c=swatch.getContext('2d'),[,,base,ink]=papers[current]||papers[0]
  c.fillStyle=base;c.fillRect(0,0,256,256);c.strokeStyle=ink;c.fillStyle=ink;c.lineWidth=2
  if(current===18){
   for(let x=64;x<256;x+=128)for(let y=64;y<256;y+=128)for(let r=18;r<=54;r+=12){
    c.beginPath();c.moveTo(x-r,y+64);c.arc(x,y,r,Math.PI,2*Math.PI);c.lineTo(x+r,y+64);c.stroke()
   }
  }else if(current===12||current===15||current===19||current===21){
   c.globalAlpha=.065
   for(let i=0;i<800;i++)c.fillRect((157*i)%256,(i*i*31+17*i)%256,current===12?4:26,current===12?5:1)
  }else if(current===13||current===20){
   for(let i=0;i<256;i+=32){c.fillRect(i,0,3,256);c.globalAlpha=.42;c.fillRect(i+6,0,1,256);c.globalAlpha=1}
  }else if(current===14){
   for(let x=0;x<=256;x+=128)for(let y=0;y<=256;y+=128)for(let i=0;i<4;i++){
    c.beginPath();c.arc(x,y,34+i*7,0,Math.PI*2);c.stroke()
   }
  }else if(current===16){
   for(let y=-256;y<512;y+=128){c.beginPath();c.moveTo(0,y);c.lineTo(256,y+256);c.stroke()}
  }else if(current===17){
   for(let x=0;x<256;x+=128)for(let i=0;i<3;i++){
    c.beginPath()
    for(let y=0;y<=256;y+=2)c.lineTo(x+42+21*i+34*Math.sin(y*Math.PI/128),y)
    c.stroke()
   }
  }else if(!current){for(let i=0;i<5;i++)c.fillRect(25+51*i,0,4,256)}
  else if(current===2){
   for(let i=-1;i<4;i++)for(let j=0;j<4;j++)for(const r of [18,34,50,64]){
    c.beginPath();c.arc(i*128+j%2*64,j*128,r,Math.PI,Math.PI*2);c.stroke()
   }
  }else if(current===3){
   for(let i=0;i<=256;i+=64){c.fillRect(i,0,8,256);c.fillRect(i+14,0,2,256)}
  }else if(current===6){
   for(let x=-32;x<320;x+=64)for(let y=-32;y<320;y+=64){
    c.beginPath();c.moveTo(x-32,y+12);c.lineTo(x,y-12);c.lineTo(x+32,y+12);c.stroke()
   }
  }else if(current===7){
   for(let i=0;i<100;i++){
    c.fillStyle=[ink,'#64978a','#d1905e','#ffefd3'][i%4]
    const x=(i*173)%243+6,y=(i*i*73+17*i)%243+6
    c.beginPath();c.moveTo(x,y-4);c.lineTo(x+i%6+1,y+4);c.lineTo(x-4,y);c.fill()
   }
  }else if(current===8){
   for(let x=0;x<=256;x+=64)for(let y=0;y<=256;y+=64){
    c.beginPath();c.moveTo(x,y-32);c.quadraticCurveTo(x,y,x+32,y);c.quadraticCurveTo(x,y,x,y+32);c.quadraticCurveTo(x,y,x-32,y);c.quadraticCurveTo(x,y,x,y-32);c.fill()
   }
  }else if(current===9){
   for(let j=0;j<8;j++)for(let i=-1;i<4;i++)c.strokeRect(i*64+j%2*32,j*32,64,32)
  }else if(current===10){
   for(let y=0;y<320;y+=32){
    c.beginPath()
    for(let x=0;x<=256;x+=2)c.lineTo(x,y+9*Math.sin(x*Math.PI/32))
    c.stroke()
   }
  }else if(current===11){
   for(let i=0;i<256;i+=64){c.fillRect(0,i,256,2);c.fillRect(i,0,2,256);c.fillRect(i+6,0,1,256);c.fillRect(0,i+6,256,1)}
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
  let seed=2381+current
  const grain=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24)
  for(let n=0;n<4800;n++)c.fillRect(grain(),grain(),2,1)
  c.globalAlpha=1
}
function roomPaper(){
 let current=null
 const wallMats=new Map(),swatch=document.createElement('canvas')
 swatch.width=swatch.height=256
 function wall(m,length,height,origin){
  const u=(origin??(Math.abs(m.position.x)>3?Math.sign(m.position.x)*m.position.z:0))-length/2
  const v=m.position.y-height/2
  const key=[length,height,u,v].join('/')
  if(!wallMats.has(key)){
   const map=new T.CanvasTexture(swatch)
   map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace
   map.repeat?.set(length/.82,height/.82)
   map.userData={dimensions:[length,height,u,v]}
   map.offset?.set(u/.82,v/.82)
   wallMats.set(key,new T.MeshStandardMaterial({map,roughness:.92}))
  }
  m.material=wallMats.get(key)
 }
 function update(value=s.flat.paper){
  if(current===value)return
  current=value
  if(current<0)concrete39(swatch.getContext('2d'))
  else drawPaper38(swatch,current)
  for(const mat of wallMats.values())if(mat.map){
   const [length,height,u,v]=mat.map.userData.dimensions,scale=value<0?2.7:.82
   mat.map.repeat?.set(length/scale,height/scale);mat.map.offset?.set(u/scale,v/scale)
   mat.map.needsUpdate=true
  }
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
const hsPhoto=key=>{const id=houseBy[key]?.family383||key;return '<img alt="" data-furniture="'+id+'"'+(homePhotos.has(id)?' src="'+homePhotos.get(id)+'"':'')+'>'}
const houseLogo='<svg viewBox="0 0 42 42" aria-hidden="true"><path fill="#f37140" d="M2 17 21 3l19 14v20H2z"/><path fill="#fff3db" d="M10 19h6v6h10v-6h6v14h-6v-4H16v4h-6z"/></svg>'
icons9.house=['#f96f3c','<path fill="#fff7df" d="M9 24 28 9l19 15v20H9z"/><path fill="#ec6229" d="M17 25h6v5h10v-5h6v14h-6v-5H23v5h-6z"/>']
// Fixed installations are separate from movable floor-plan objects.
const suites33={
 sink:[
  ['Базовая','Standard',0,0x378071,0xf6f5eb,0x8ca6ac,0xe6b45e],
  ['Рейка · дуб','Oak fluting',3900,0x946035,0xf8f2e7,0xc09871,0x373c42],
  ['Графит · камень','Graphite stone',6100,0x343741,0x535960,0x282e36,0xcbb27c],
  ['Лагуна · фарфор','Lagoon porcelain',8200,0x276780,0xfcf5ed,0x85bcb7,0xf5c584]
 ],
 kitchen:[
  ['Родная','Original',0,0x88a594,0x93aa94,0xfeeacf,0x603825],
  ['Берёза','Birch',8600,0xc89055,0xffedcb,0xe3e9de,0x50342b],
  ['Полночь','Midnight',12500,0x243849,0x2d4556,0xc5c9ca,0xe5b369],
  ['Фисташка','Pistachio',10400,0x52775e,0xb7c99b,0xf6d8b8,0xb4703c],
  ['Кашемир · орех','Cashmere & walnut',15400,0x76513f,0xe1d6c8,0xf6f0e5,0x332f2c]
 ],
 bath:[
  ['Малахит','Malachite',0,0x85bbaf,0xe1e6d5,0x277973,0xa9bfbb],
  ['Ривьера','Riviera',3500,0xaccfe4,0xebf4f4,0x225788,0x6495b7],
  ['Терракота','Clay',4200,0xc07050,0xffdfbe,0x833831,0xf5c38b],
  ['Графит','Graphite',5600,0x393e47,0x777e84,0xd7ae68,0x232832]
 ]
}
s.flat.finishes??={kitchen:0,bath:0}
s.flat.purchased??={kitchen:[0],bath:[0]}
s.flat.finishes.sink??=0;s.flat.purchased.sink??=[0]
function fitSuite33(key,i){
 const item=suites33[key]?.[i]
 if(!item||s.failed||s.stage<2||key==='kitchen'&&s.flat.home>1&&i===0)return
 const owned=s.flat.purchased[key]
 if(!owned.includes(i)){
  if(!canSpendAtHome(item[2]))return
  spend('HouseShop · '+words(item[0],item[1]),item[2]);owned.push(i)
 }
 s.flat.finishes[key]=i;houseChoice='';houseMessage=words('Установлено · ','Installed · ')+words(item[0],item[1])
 sync();houseRerender()
}
function samples33(key){
 const color=n=>'#'+n.toString(16).padStart(6,'0')
 return suites33[key].map(([ru,en,cost,a,b,c,d],i)=>{
  if(key==='kitchen'&&s.flat.home>1&&!i)return ''
  const vanity=key==='sink'&&i===0
  if(vanity){ru='Тумба с раковиной';en='Vanity with sink';cost=houseBy.flatBath.price}
  const chosen=s.flat.finishes[key]===i
  const scene=key==='sink'?`<rect width="160" height="110" fill="#dddcd6"/><rect x="29" y="65" width="102" height="38" fill="${color(a)}"/><rect x="25" y="62" width="110" height="5" fill="${color(b)}"/><path d="M66 74h28m-28 18h28" stroke="${color(d)}" stroke-width="3"/><rect x="47" y="6" width="66" height="40" rx="${i===2?1:20}" fill="#b9d1da" stroke="${color(d)}" stroke-width="3"/><path d="M80 56V39h10" stroke="${color(d)}" stroke-width="4" fill="none"/><rect x="45" y="51" width="70" height="13" rx="${i===2?1:7}" fill="${color(b)}"/>`:key==='kitchen'?
   `<rect x="8" y="13" width="144" height="34" fill="${color(b)}"/><rect x="8" y="69" width="144" height="32" fill="${color(a)}"/><path d="M44 13v34m36 0V13m36 0v34M44 70v31m36 0V70m36 0v31M8 67h144" stroke="${color(d)}"/><path d="M15 75h14m22 0h14m22 0h14m22 0h14M16 41h12m23 0h12m24 0h12m24 0h12" stroke="${color(d)}" stroke-width="2"/><path d="M112 66v-8q0-9 7-5" fill="none" stroke="#647177" stroke-width="3"/><rect x="7" y="11" width="38" height="90" rx="3" fill="${color(b)}"/><path d="M7 72h38M45 11v90M38 43v14m0 21v11" stroke="${color(d)}" stroke-width="2"/><rect x="17" y="29" width="12" height="15" fill="#fff3cd"/><circle cx="23" cy="29" r="3" fill="#cc5442"/>`:
   `<rect width="160" height="70" fill="${color(b)}"/><rect y="56" width="160" height="43" fill="${color(a)}"/><path d="M0 56h160" stroke="${color(c)}" stroke-width="8"/><path d="M0 100h160" stroke="${color(d)}" stroke-width="21"/><path d="M31 73V29q0-14 16-9l7 6" fill="none" stroke="#4d5966" stroke-width="3"/><path d="M18 68h124l-10 26H28z" fill="#fffdf3"/><rect x="15" y="65" width="130" height="7" rx="3" fill="#d9e7ea"/>`
  return `<article><svg viewBox="0 0 160 110" style="border-radius:9px;background:${color(c)}">${scene}</svg><b>${words(ru,en)}</b>${shopAction(key+i,cost,vanity?!!s.extras.flatBath:s.flat.purchased[key].includes(i),()=>vanity&&!s.extras.flatBath?houseBuy(houseBy.flatBath):fitSuite33(key,i),chosen?words('✓ Установлено','✓ Installed'):words('Установить','Install'))}</article>`
 }).join('')
}
function finishRoom33(world){
 const current={},cache={}
 function build(key,n){
  const g=group(world),b=(...v)=>obj(g,...v),[,,,base,top,accent,trim]=suites33[key][n]
  if(key==='bath'&&topFlat()){
   const west=-7.528,east=-3.554,north=-2.982,south=.023
   const tile=(i,j)=>!n?(j<4?0xb7bdc0:0xe0e2e1):j===4?accent:j>4?top:base
   for(let i=0;i<10;i++){
    const dx=(east-west)/10,dz=(south-north)/8,x=west+dx*i
    for(let j=0;j<10;j++){
     const y=.134+j*.266,t=tile(i,j)
     b(t,x+dx/2,y,south,dx-.004,.262,.025)
     for(const [a,end] of [[x,Math.min(x+dx,-6.28)],[Math.max(x,-5.08),x+dx]]){
      if(end-a>.01)b(t,(a+end)/2,y,north,end-a-.004,.262,.025)
     }
     if(i<8)for(const u of [west,east])b(t,u,y,north+dz*(i+.5),.025,.262,dz-.004)
    }
    for(let j=0;j<8;j++)b(n?trim:0x9ca5a8,x+dx/2,.006,north+dz*(j+.5),dx-.004,.012,dz-.004)
   }
   b(n?top:0xe0e2e1,-5.68,2.446,north,1.2,.414,.025)
   if(n){b(base,-6.605,.23,-1.77,.018,.4,2.1);b(accent,-5.07,.028,-1.38,1.03,.024,.72)}
  }else if(key==='bath'){
   for(let i=0;i<11;i++)for(let j=0;j<10;j++){
    const tile=!n&&s.flat.home>1?0xd4d8da:[
     j===6||j===1?accent:j>6?top:(i+j)%3?base:0x9dc6b6,
     j>4?top:j===4||i%4===0&&j%2?accent:base,
     j===5?accent:j>5?top:i%3===0?trim:base,
     j===6?accent:j>6||i%4===1?top:base
    ][n]
    // Cut each course to the jambs and the underside of the lintel.
    const z0=-2.99+i*.275, z1=z0+.27
    const facing=(start,end,low,high)=>{
     if(end>start&&high>low)b(tile,-3.554,(low+high)/2,(start+end)/2,.025,high-low,end-start)
    }
    const low=.004+j*.266,high=low+.26
    facing(z0,Math.min(z1,-1.88),low,high)
    facing(Math.max(z0,-.77),z1,low,high)
    facing(Math.max(z0,-1.88),Math.min(z1,-.77),Math.max(low,2.24),high)
    b(tile,-6.193,.134+j*.266,-2.855+i*.275,.024,.26,.27)
    if(i<10)for(const z of [-2.982,.023])b(tile,-6.068+i*.267,.134+j*.266,z,.26,.26,.025)
    b((i+j)%2?trim:top,-6.071+j*.267,.006,-2.857+i*.275,.26,.01,.27)
   }
   if(n||s.flat.home<2)b(accent,-4.767,.025,-1.53,.61,.028,1.15)
   if(n||s.flat.home<2)b(n?accent:0xc57948,-4.92,1.366,-.148,.357,.663,.058)
   if(n){
    b(base,-5.265,.23,-1.77,.018,.4,2.1)
    b(accent,-5.25,.39,-1.77,.014,.025,2.09)
    b(trim,-6.096,1.34,-1.67,.22,.038,1.09)
    for(let i=0;i<3;i++)cyl(g,[top,base,accent][i],-6.064,1.464,-1.97+i*.21,.066,.213)
   }
  }else{
   b(accent,-3.065,.895,.807,.694,.06,2.14)
   b(base,-3.19,2.07,.797,.42,.75,2.025)
   for(let i=0;i<3;i++){
    const z=.14+i*.685
    b(n?base:0x617669,-3.095,.44,z,.61,.87,.681)
    const drawers=n&&i===1?3:1
    for(let j=0;j<drawers;j++){
     const y=.44+(j-(drawers-1)/2)*.266
     b(base,-2.78,y,z,.033,.78/drawers,.644)
     b(trim,-2.75,y+.285/drawers,z,.042,.032,n===2?.44:.17)
     if(n===4)for(let k=-8;k<=8;k++)b(0x56372c,-2.759,y,z+k*.036,.01,.73/drawers,.009)
     if(n===1&&drawers===1)for(let k=-4;k<=4;k++)b(0x9e6d41,-2.761,y,z+k*.067,.009,.74,.012)
    }
    for(let row=0;row<4;row++)for(let k=-1;k<=1;k++)b((i+k+row)%5?accent:top,-3.382,1.02+row*.19,z+k*.228,.024,.185,.223)
    if((n===1||n===4)&&i===2){
     b(trim,-2.97,2.07,z,.05,.044,.66)
     for(let j=-1;j<=1;j++)cyl(g,j?white:base,-3.071,2.18,z+j*.175,.071,.18)
    }else{
     b(top,-2.97,2.08,z,.05,.704,.65)
     if(n===3){
      b(base,-2.941,2.08,z,.018,.61,.56);b(top,-2.93,2.08,z,.015,.57,.53)
     }
     b(trim,-2.91,1.86,z+.22,.04,.146,.039)
    }
   }
   // Fridge stays inside the old cabinet footprint, including the handles.
   const enamel=[0xf1dbb6,0xe8ecdc,0x405665,0x96bea8][n]
   b(0x302d28,-3.07,1.02,2.214,.57,2.014,.66)
   for(const [y,h] of [[.366,.64],[1.365,1.323]]){
    b(enamel,-3.071,y,2.214,.598,h,.674)
    b(enamel,-2.759,y,2.214,.055,h-.02,.646)
    b(trim,-2.712,y-.14,1.976,.037,.295,.035)
   }
   for(const [z,y,color] of [[2.28,1.64,0xf4c541],[2.143,1.58,0xdf5037],[2.39,1.22,0x5495ba]]){
    b(color,-2.721,y,z,.021,.081,.099).rotation.x=.26
   }
   b(0xfff0cc,-2.725,1.458,2.298,.012,.293,.191).rotation.x=.13
   for(let j=0;j<4;j++)b(0x935337,-2.717,1.51-j*.043,2.298,.008,.009,.112).rotation.x=.13
   b(trim,-2.721,1.907,2.417,.014,.035,.126)
   b(top,-3.07,2.251,2.214,.61,.397,.669)
   b(trim,-2.753,2.15,2.214,.031,.023,.196)
   if(n)b(0xffe6ba,-3.024,1.693,.797,.045,.02,2.023).material=lightBox
  }
  mergeFixed(g,[],true)
  return g
 }
 return ()=>{
  for(const key of ['kitchen','bath']){
   const i=s.flat.finishes[key]
   if(key==='kitchen'&&s.flat.home>1&&!i)continue
   if(current[key])current[key].visible=false
   current[key]=cache[key+i]??=build(key,i)
   current[key].visible=true
  }
 }
}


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
 if(a.local39||a.included||s.failed||s.stage<2||orderFor(a.id)||s.extras[a.id])return
 if(!canSpendAtHome(a.price))return
 if(a.id==='flatBath')s.flat.finishes.sink=0;
 spend('HouseShop · '+a.title,a.price);s.extras[a.id]=true
 houseChoice='';houseMessage=a.family383?a.title+' · '+words('Куплено ','Owned ')+sets383.get(a.family383).filter(v=>s.extras[v.id]).length+'/'+sets383.get(a.family383).length:a.fixed||placed(a.id)?words('Мебель заменена','Furniture updated'):words('Вещь в запасе. Открой расстановку дома.','In storage. Arrange it at home.')
 sync();houseRerender()
}
function shopAction(id,price,owned,fn,label,add=false){
 if(owned)return btn(label,fn,'hsOwned')
 const confirm=houseChoice===id
 return btn((confirm?words('Купить за ','Buy for '):add?'+1 · ':'')+rub(price),()=>{if(confirm)return fn();houseChoice=id;houseMessage='';houseRerender()},confirm?'hsPay':'hsPrice')
}
function houseShop(){
 const titles=[words('Мебель','Furniture'),words('Декор','Decor'),null,words('Мои вещи','My items'),words('Кухня','Kitchen'),words('Ванная','Bath')]
 const sections=[
  [[words('Диваны и кресла','Sofas & armchairs'),'soft39 dune38 pouf38 shell34 sofa chair stool bench'],[words('Кровати','Beds'),'bed391 bed'],[words('Подвесные тумбы','Wall-mounted cabinets'),'float391'],[words('Столы и рабочее место','Desks & tables'),'nest38 stone34 table desk studio39 arch34'],[words('Хранение','Storage'),'slat38 shelf38 reed34 chest wardrobe closet39 side39 shelf shelves rack']],
  [[words('Музыка и видео','Music & video'),'vinyl34 radio screen'],[words('Освещение','Lights'),'orb38 arc lamp'],[words('Растения и аквариумы','Plants & aquariums'),'lemon34 plant aquarium']],
  [],
  [[words('В запасе','In storage'),'stored'],[words('В квартире','In the apartment'),'placed']],
  [[words('Гарнитуры с холодильником','Kitchens with fridge'),'kitchen'],[words('Обеденные столы','Dining tables'),'dinner island'],[words('Стулья','Chairs'),'seat high']],
  [[words('Отделка','Finishes'),'bath'],[words('Раковины','Sinks'),'sink']]
 ]
 const paths=['M3 12V8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4M3 12h3v3h12v-3h3v6H3zM5 18v2m14-2v2','M12 20V9M12 13Q3 14 3 5q9 0 9 8Zm0 3q0-9 9-9 0 9-9 9ZM7 20h10','M5 19V5a3 3 0 1 1 6 0v14a3 3 0 1 1-3-3h3M10 3h10v15h-9','M3 7l9-4 9 4-9 5zM3 7v10l9 5 9-5V7m-9 5v10','M5 3h14v18H5zM5 10h14M8 6v1m0 6v3','M2 12h20m-18 0v1a6 6 0 0 0 6 6h4a6 6 0 0 0 6-6v-1M6 11V5a2 2 0 0 1 4 0M8 19v2m8-2v2']
 if(houseTab===2)houseTab=0
 const tabbar=[0,4,5,1,3].map(i=>btn(duoIcon(paths[i])+titles[i],()=>{
  houseTab=i;houseChoice=houseMessage='';houseRerender();sheet.querySelector('.duo-content,.pcWindow .hs')?.scrollTo(0,0)
 },i===houseTab?'hsCurrent':'hsOther')).join('')
 function card(a){
  if(houseTab!==3&&a.family383){
   const set=sets383.get(a.family383)
   if(set[0]!==a)return ''
   const owned=set.filter(item=>s.extras[item.id]),available=set.find(item=>!s.extras[item.id]&&!orderFor(item.id))
   const pick=owned.find(item=>!placed(item.id))||owned.at(-1)
   const title=a.title.replace(/(?: №| )1$/,'')
   const order=available?shopAction(available.id,a.price,false,()=>houseBuy(available),null,owned.length>0):'<span class="hsStatus">'+words('Комплект собран','Full set')+'</span>'
   const arrange=pick&&s.atHome?btn(placed(pick.id)?words('Расставить','Arrange'):words('Разместить','Place'),()=>beginPlan(pick.id),'hsOwned'):''
   return `<article><div class="hsPhoto">${hsPhoto(a.id)}</div><b>${title}</b><small>${Math.round(a.w*100)} × ${Math.round(a.d*100)} ${words('см','cm')} · ${owned.length}/${set.length}</small>${order}${arrange}</article>`
  }
  const owned=a.included||!!s.extras[a.id],stock=houseTab===3
  const active=a.fixed||placed(a.id),order=orderFor(a.id)
  const status=active?words('На месте','Placed'):words('В запасе','Stored')
  const action=stock||owned?s.atHome&&!a.fixed?btn(active?words('Переместить','Move'):words('Разместить','Place'),()=>beginPlan(a.id),'hsOwned'):'<span class="hsStatus">✓ '+status+'</span>':
    order?'<small>'+words('Уже в пути','On order')+'</small>':shopAction(a.id,a.price,false,()=>houseBuy(a))
  return `<article><div class="hsPhoto">${hsPhoto(photoKey39(a,stock))}</div><b>${stock?a.name:a.title}</b><small>${Math.round(a.w*100)} × ${Math.round(a.d*100)} ${words('см','cm')}</small>${action}</article>`
 }
 function groupCards(key){
  if(key==='sink')return samples33(key)
  if(key==='kitchen'||key==='bath')return samples33(key)
  if(houseTab===3)return houseCatalog.filter(a=>(hasPiece(a)||a.fixed&&s.extras[a.id])&&!!(a.fixed||placed(a.id))===(key==='placed')).map(card).join('')
  return key.split(' ').map(kind=>houseCatalog.filter(a=>!a.local39&&a.kind===kind).map(card).join('')).join('')
 }
 const body=sections[houseTab].map(([heading,key])=>{
  const cards=groupCards(key)
  return cards?'<div class="hsSection"><h3>'+heading+'</h3><div class="hsGrid">'+cards+'</div></div>':''
 }).join('')
 return `<div class="hs"><header>${houseLogo}<strong>HouseShop</strong><span>${rub(s.cash)}</span></header>
 <nav>${tabbar}</nav>
 ${Object.keys(s.properties).length?'<div class="hsAddress39">'+home39().name+' · '+words('Установка по этому адресу','Current installation address')+'</div>':''}
 ${s.atHome?btn(words('Планировщик　↗','Room planner　↗'),()=>beginPlan(),'hsPlan'):''}
 ${houseMessage?'<p role="status">'+houseMessage+'</p>':''}${body}</div>`
}

const pcApps31=[
 ['Браузер','Browser','#116d9b','M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3q-8 9 0 18 8-9 0-18'],
 ['Файлы','Files','#eba343','M3 7V5h7l2 3h9v12H3zM4 10h16'],
 ['Почта','Mail','#5676ce','M3 5h18v14H3zM3 6l9 7 9-7'],
 ['Блокнот','Notes','#308472','M5 4h14v17H5zM8 3v3m8-3v3M8 11h8m-8 4h5'],
 ['Плеер','Player','#e06266','M9 17V6l10-2v11M9 9l10-2M9 17a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M19 15a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0'],
 ['Аркада','Arcade','#8667bf','M7 6h10q3 0 4 9t-6 1H9q-7 8-6-1T7 6M6 11h4m-2-2v4m7-1h.1m2-2h.1']
]
function pcLaunchers31(i){
 const icon=a=>'<i style="--pc:'+a[2]+'">'+duoIcon(a[3])+'</i>'
 if(pcApps31[i]){
  const a=pcApps31[i]
  return '<article class="pcSoon">'+icon(a)+'<h2>'+words(a[0],a[1])+'</h2><p>'+words('Скоро в Vektor','Coming soon to Vektor')+'</p>'+go(words('На рабочий стол','Back to desktop'),'desktop','pcBack')+'</article>'
 }
 return '<div class="pcDock">'+pcApps31.map((a,j)=>go(icon(a)+'<span>'+words(a[0],a[1])+'</span>',j?'pcApp'+j:'browser30','pcTile')).join('')+'</div>'
}

function desktop30(browser,stub){
 const off=btn('⏻ &nbsp;'+words('Завершить','Shut down'),closePage,'pcPower')
 const logo='<svg viewBox="0 0 48 48"><path d="M6 38 22 8h6l14 30-19-9z" fill="#fd8645"/><path d="M14 37 25 15l-1 14z" fill="#fff6d8"/></svg>'
 return `<div class="pcShell"><header>${logo}<b>Vektor</b><time>${msgTime(s.clock)}</time>${off}</header>${browser||[4,5,6,7].includes(stub)?pcView34(browser?0:stub):
 '<div class="pcDesk"><div class="pcArt"></div>'+(!stub?'<h2>Vektor</h2>':'')+pcLaunchers31(stub)+'</div>'}</div>`
}

let decorating=null
const copyPlan=o=>JSON.parse(JSON.stringify(o))
function beginPlan(id='flatCouch'){
 if(!s.atHome||!houseBy[id]||houseBy[id].fixed)return
 decorating={id,room:current39(),styles:copyPlan(s.flat.styles),tab:"furniture",undo:[],plan:copyPlan(s.flat.plan),source:play()?null:page}
 openPage('plan30')
}
function planArt(a,p){
 const w=a.w*100,d=p.wall?19:a.d*100,k=a.kind,tint=a.basic&&!s.extras[a.id]?'#946849':a.color
 const circ=(a.source383||a.id)==='round33'||['lamp','arc','plant','stool','table','shell34','stone34','lemon34','pouf38'].includes(k)
 let art=circ?`<circle r="${w/2}" fill="${tint}"/>`:`<rect x="${-w/2}" y="${-d/2}" width="${w}" height="${d}" rx="7" fill="${tint}"/>`
 if(k==='seat')art+='<path d="M-19 -18h38" stroke="#382920" stroke-width="6"/>'
 if(k==='soft39'||k==='sofa'||k==='dune38'||k==='chair')art+=`<path d="M${12-w/2} 31v-59h${w-24}v59" fill="none" stroke="#18181c55" stroke-width="16"/>`
 if(k==='desk'||k==='studio39')art=`<rect x="-96" y="-84" width="192" height="74" rx="4" fill="${tint}"/><rect x="-32" y="-1" width="64" height="64" rx="12" fill="#404956"/>`
 if(k==='plant'||k==='lamp'||k==='table')art+='<circle r="16" fill="#fffae5" opacity=".34"/>'
 if(k==='rug'){
  art=`<rect x="-166" y="${-d/2}" width="332" height="${d}" rx="4" fill="${tint}" stroke="#e1ae6e" stroke-width="4"/>`
  if(!p.wall)art+='<path d="M-145 0L-85 -44L-33 0L0 -47L33 0L85 -44L145 0L85 44L33 0L0 47L-33 0L-85 44Z" fill="#192c40" stroke="#f8ce90" stroke-width="5"/>'
 }
 if(k==='bed'||k==='bed391')art+='<rect x="-65" y="-98" width="130" height="47" rx="7" fill="#fff6de"/>'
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
 const ed=decorating,{id}=ed,r=home39().rooms[ed.room]
 const plan=Object.fromEntries(Object.entries(ed.plan).filter(([,p])=>roomAt39(p)===ed.room)),p=plan[id]
 ed.issue=layoutIssue(ed.plan,full)
 const a=houseBy[id],svg=$('planMap')
 svg.innerHTML=`<defs><pattern id="grid30" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="${library39.floor[ed.styles[ed.room].floor]?.[3]||'#bfc1c0'}" stroke="#ffffff40" stroke-width="1"/></pattern></defs>
 <g transform="scale(${scale39(r)}) translate(${-r.x*100} ${-r.z*100})">
 ${ed.room?'':`<rect x="-340" y="-300" width="680" height="600" fill="url(#grid30)" stroke="#51493e" stroke-width="8"/>
 <path d="${topFlat()?'':'M-340-188v111'}M6 300h118" stroke="#fdf1dd" stroke-width="12"/>
 <rect x="-340" y="-28" width="70" height="286" rx="4" fill="#5f8276"/>
 <path d="M-334 36h58m-58 72h58m-58 72h58" stroke="#3b564f" stroke-width="3"/>
 <rect x="323" y="-158" width="13" height="316" rx="3" fill="#a2c2d0"/>
 <text transform="translate(-299 105) rotate(-90)" fill="white">${words('Кухня','Kitchen')}</text>
 <text x="-283" y="-125" fill="#596969">${topFlat()?'':words('← Ванная','← Bath')}</text>
 <text x="65" y="280" fill="#645341">${topFlat()?words('Прихожая ↓','Hall ↓'):words('Вход ↓','Exit ↓')}</text>`}
 ${edge39(ed,r)}
 ${plan.rug31?planArt(houseBy.rug31,plan.rug31):''}
 ${Object.keys(plan).filter(k=>k!==id&&k!=='rug31'&&hasPiece(houseBy[k])).map(k=>planArt(houseBy[k],plan[k])).join('')}
 ${p&&id!=='rug31'?planArt(a,p):''}
 ${current39()!==ed.room?'':`<circle cx="${s.flat.x*100}" cy="${s.flat.z*100}" r="15" stroke="#fff" stroke-width="4" fill="#266bfa" pointer-events="none"/>`} </g>`
 $('planStatus').textContent=ed.issue||(p?words('Перетащи или нажми на свободное место','Drag or tap an empty spot'):words('В запасе. Нажми на план, чтобы поставить','Stored. Tap the floor to place'))
 $('planStatus').classList.toggle('warn',!!ed.issue)
 if(a?.included&&p?.wall&&!ed.issue)$('planStatus').textContent=words('Тяни вдоль стены или перенеси на пол','Slide along the wall or move to the floor')
 $('planName').textContent=a?.name||''
 const rugButton=sheet.querySelector('.rugSwitch')
 if(rugButton){
  rugButton.hidden=!a?.included
  rugButton.textContent=p?.wall?words('На пол','Floor'):words('На стену','Wall')
  sheet.querySelector('.turn30').hidden=!!p?.wall
 }
 sheet.querySelectorAll('[data-stock]').forEach(n=>{
  n.classList.toggle('selected',n.dataset.stock===id)
  n.classList.toggle('placed',!!plan[n.dataset.stock])
 })
 details39(ed,p)
 const look=$('lookPlan');if(look)look.disabled=!!ed.issue
}
function rememberPlan(){
 const ed=decorating
 ed.undo.push([ed.id,copyPlan(ed.plan),copyPlan(ed.styles),ed.room,ed.tab]);if(ed.undo.length>40)ed.undo.shift()
}
function adjustPlan(what){
 const ed=decorating,{id,plan}=ed
 if(what==='undo'){
  if(!ed.undo.length)return
  ;[ed.id,ed.plan,ed.styles,ed.room,ed.tab]=ed.undo.pop();refreshPlan39(ed);return
 }else if(what==='hang'&&id==='rug31'){
  const r=home39().rooms[ed.room]
  rememberPlan();plan[id]=plan[id]?.wall?{x:r.x,z:r.z+.24,r:0}:initialPlace(houseBy[id])
  snapFurniture(id,plan[id])
 }else if(what==='rotate'&&plan[id]&&!plan[id].wall){rememberPlan();if(houseBy[id].kind==='float391')mount391(houseBy[id],plan[id],ed.room,true);else plan[id].r=(plan[id].r+1)%4}
 else if(what==='store'&&plan[id]){rememberPlan();delete plan[id]}
 else if(what==='reset'){
  rememberPlan()
  for(const [k,p] of Object.entries(plan))if(roomAt39(p)===ed.room)delete plan[k]
 }
 drawPlan()
}
function finishPlan(commit){
 const ed=decorating
 if(!ed)return
 if(commit){
  drawPlan();if(ed.issue||!bill39(ed,true))return
  s.flat.plan=ed.plan;solid30=houseBounds(ed.plan);sync()
 }
 decorating=null
 if(!commit&&ed.source)openPage(ed.source)
 else closePage()
}
function snapFurniture(id,p){
 const room=decorating?.room||0,R=home39().rooms[room]
 if(houseBy[id].kind==='float391')return mount391(houseBy[id],p,room)
 if(room){
  if(p.wall){p.z=R.z-R.d/2+.04;p.x=R.x;return}
  const a=houseBy[id],w=p.r%2?a.d:a.w,d=p.r%2?a.w:a.d
  const dx=Math.max(0,(R.w-w)/2-.085),dz=Math.max(0,(R.d-d)/2-.045)
  p.x=T.MathUtils.clamp(p.x,R.x-dx,R.x+dx)
  p.z=T.MathUtils.clamp(p.z,R.z-dz,R.z+dz)
  return
 }
 if(p.wall){
  p.z=-2.96;p.x=T.MathUtils.clamp(p.x,-1.65,-.26);return
 }
 const a=houseBy[id],w=p.r%2?a.d:a.w,d=p.r%2?a.w:a.d
 p.z=T.MathUtils.clamp(p.z,d/2-2.96,2.96-d/2)
 const edge=Math.abs(p.z)<1.625+d/2?3.22:3.32
 p.x=Math.min(p.x,edge-w/2)
}
function planKeyboard(e){
 if(e.code==='Escape')return decorating.angle>=0?stopInspect():finishPlan(false)
 if((decorating.tab!=='furniture'||!decorating.id)&&e.code!=='KeyZ')return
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
 snapFurniture(decorating.id,p);drawPlan()
}
function planner(){
 const ed=decorating,items=stock39(ed),mode=ed.tab==='furniture'
 if(!items.some(a=>a.id===ed.id))ed.id=items[0]?.id||null
 const stock=!mode?samples39(ed):items.map(a=>
  btn(hsPhoto(photoKey39(a))+'<span>'+a.name+'</span>',()=>{
   ed.id=a.id;drawPlan()
  },'planTile').replace('<button','<button data-stock="'+a.id+'"')).join('')
 sheet.className='planner30'
 sheet.innerHTML=`<header><b>${home39().name}</b>
 ${btn(words('Отмена','Cancel'),()=>finishPlan(false),'planCancel')}${btn(words('Сохранить','Save'),()=>finishPlan(true),'planApply')}</header>
 ${planNav39(ed)}
 <section><div class="planCanvas"><img id="planImage" alt=""><svg id="planMap" viewBox="-350 -310 700 620" xmlns="http://www.w3.org/2000/svg"></svg><div class="lookControls">${btn(words('Вид в 3D','3D view'),inspectLayout,'lookPlan').replace('<button','<button id="lookPlan"')}${btn(words('К плану','Floor plan'),stopInspect,'backPlan')}</div></div>
 <aside><div><strong id="planName"></strong><p id="planStatus"></p></div>
 <nav>${!mode||!items.length?'':` ${btn('',()=>adjustPlan('hang'),'rugSwitch')}${btn('↻ 90°',()=>adjustPlan('rotate'),'turn30')}${btn(words('В запас','Store'),()=>adjustPlan('store'),'store30')}`}${btn('↶ '+words('Назад','Undo'),()=>adjustPlan('undo'),'undo30')}</nav>
 <div class="planStock">${mode&&home39().rooms[ed.room].closet?btn(ed.styles[3].rail?words('Снять секцию','Remove built-in'):words('Вернуть секцию','Restore built-in'),()=>{rememberPlan();ed.styles[3].rail=!ed.styles[3].rail;refreshPlan39(ed)},'planTile portal39'):''}${stock}</div>
 ${mode&&items.length?btn(words('Убрать всё в запас','Store all in this room'),()=>adjustPlan('reset'),'planReset'):''}</aside></section>`
 const map=$('planMap')
 let drag=null
 function point(e){
  const r=map.getBoundingClientRect()
  const R=home39().rooms[ed.room],k=scale39(R)
  return {x:R.x+((e.clientX-r.left)/r.width*7-3.5)/k,z:R.z+((e.clientY-r.top)/r.height*6.2-3.1)/k}
 }
 function move(e){
  if(e.pointerId!==drag?.pointer)return
  const p=point(e),q=ed.plan[ed.id]
  q.x=Math.round((p.x-drag.dx)*20)/20;q.z=Math.round((p.z-drag.dz)*20)/20
  snapFurniture(ed.id,q);drawPlan(false)
 }
 map.onpointerdown=e=>{
  if(!mode||!ed.id||drag||e.button!==0)return
  let id=e.target.closest('[data-piece]')?.dataset.piece
  if(id==='rug31'&&!ed.plan.rug31.wall&&!ed.plan[ed.id])id=null
  if(id)ed.id=id
  const p=point(e),q=ed.plan[ed.id]
  rememberPlan()
  drag={pointer:e.pointerId,dx:id?p.x-q.x:0,dz:id?p.z-q.z:0}
  map.setPointerCapture(e.pointerId)
  if(!q)ed.plan[ed.id]=ed.id==='rug31'?{r:0}:initialPlace(houseBy[ed.id])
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
 const R=home39().rooms[ed.room],u=R.w/2-.25,v=R.d/2-.27
 const closetViews=[[-.69,1.58,3.54,-1.89,1.16,6.51],[-3.13,2.1,3.39,-1.68,1.1,6.38],[-2.81,2.12,6.23,-1.62,1.06,4.14]]
 const [x,y,z,tx,ty,tz]=R.closet?closetViews[ed.angle]:ed.room?[R.x+[-u,u,u][ed.angle],2.08,R.z+[v,v,-v][ed.angle],R.x,.97,R.z]:views[ed.angle]
 interior??=buildApartment()
 const eye=new T.PerspectiveCamera(82,16/10,.035,s.flat.home>1?240:50)
 eye.position.set(x,y,z);eye.lookAt(tx,ty,tz)
 const sceneSize=new T.Vector2()
 renderer.getSize(sceneSize)
 const ratio=renderer.getPixelRatio()
 let img
 try{
  interior.refresh(ed.plan,ed.styles)
  interior.lighting(ed.plan)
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

let arcade34;
function restart34(mode){
 const tiles=mode?Array(9).fill(0):['🚙','🪩','🛞','🧤','🛠️','🐈'];
 if(mode){
  for(let i=0;i<9;i++)if(Math.random()<.5)flip34(tiles,i);
  if(!tiles.some(Boolean))flip34(tiles,4)
 }else{
  tiles.push(...tiles);
  for(let i=11;i>0;i--){const j=Math.floor(Math.random()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]]}
 }
 arcade34={mode,tiles,open:[],moves:0,won:false}
}
function flip34(board,i){
 for(let j=0;j<9;j++)if(Math.abs(j%3-i%3)+Math.abs(Math.floor(j/3)-Math.floor(i/3))<=1)board[j]^=1
}
function arcadeMove34(i){
 const a=arcade34;
 if(a.won)return;
 if(a.mode){flip34(a.tiles,i);a.moves++}
 else{
  if(!a.tiles[i])return;
  if(a.open.length===2)a.open=[];
  if(a.open.includes(i))return;
  a.open.push(i);
  if(a.open.length===2){
   a.moves++;
   if(a.tiles[i]===a.tiles[a.open[0]]){a.tiles[i]=a.tiles[a.open[0]]=0;a.open=[]}
  }
 }
 if(!a.tiles.some(Boolean)){
  a.won=true;s.best34??=[];s.best34[a.mode]=Math.min(a.moves,s.best34[a.mode]||Infinity);save()
 }
 openPage('pcApp5')
}
function puzzle34(){
 if(!arcade34)restart34(0);
 const a=arcade34;
 return '<div class="game34"><nav>'+[words('Пары','Pairs'),words('Ночная смена','Night shift')].map((n,i)=>btn(n,()=>{restart34(i);openPage('pcApp5')},i===a.mode?'current':'')).join('')+btn('↻',()=>{restart34(a.mode);openPage('pcApp5')},'again')+'</nav><p>'+
 (a.won?words('Получилось!','You did it!'):a.mode?words('Погаси все окна. Кнопка меняет и соседей по вертикали и горизонтали.','Switch off all windows. Each tap also toggles adjacent windows except diagonals.'):words('Найди шесть пар за минимум ходов.','Match six pairs in as few turns as possible.'))+'</p><div class="tiles34" style="--cols:'+(a.mode?3:4)+'">'+
 a.tiles.map((val,i)=>btn(a.mode?(val?'☀':'·'):!val?'✓':a.open.includes(i)?val:'?',()=>arcadeMove34(i),a.mode?(val?'lit':'unlit'):!val?'found':a.open.includes(i)?'lit':'unlit')).join('')+
 '</div><p>'+words('Ходы','Moves')+'　'+a.moves+'　·　'+words('Рекорд','Best')+'　'+(s.best34?.[a.mode]||'—')+'</p></div>'
}
function pcView34(id){
 const browser=id===0||id===6||id===7;
 const nav=go('‹ '+words('Рабочий стол','Desktop'),'desktop','pcBack')+(browser?
 [[0,'HouseShop'],[6,words('Бизнес','Business')],[7,words('Район','District')]].map(([i,n])=>go(n,i?'pcApp'+i:'browser30',id===i?'current':'pcTab')).join('')+'<span>⌂　'+({0:'houseshop',6:'finance',7:'district'})[id]+'.local</span>':
 '<span>'+words(...pcApps31[id].slice(0,2))+'</span>');
 const body=id===0?houseShop():id===4?musicPanel():id===5?puzzle34():id===6?report():districtPage34();
 return '<div class="pcWindow"><nav>'+nav+'</nav>'+(id?'<div class="pcScroll34"><div class="pcContent34 view'+id+'">'+body+'</div></div>':body)+'</div>'
}
function districtPage34(){
 return '<h2>'+words('Район сегодня','Around the block')+'</h2><p>'+words('День ','Day ')+dayNumber()+' · '+msgTime(s.clock)+' · '+(s.raining?words('Метель','Snowstorm'):words('Без осадков','Clear'))+'</p>'+
 '<h3>'+words('В планах','To do')+'</h3><p>'+escapeHTML(goalText())+'</p><h3>'+words('Отзывы','Reviews')+'</h3>'+s.reviews.map(v=>'<p>'+escapeHTML(v)+'</p>').join('')
}


let tvScreen36
function tvAction36(){
 if(!nearPiece('tv31',1.85))return
 const p=placed('tv31'),dx=p.x-s.flat.x,dz=p.z-s.flat.z
 if(-dx*Math.sin(s.yaw)-dz*Math.cos(s.yaw)<.58*pieceDistance('tv31'))return
 const channels=[words('ТВ · Канал 12','TV · Channel 12'),words('12 · Местные новости','12 · Local news'),words('Север · Погода','North · Weather'),words('Пит-стоп · Гонки','Pit Stop · Racing')]
 const ch=s.flat.channel36||0
 return [channels[ch],ch===3?words('Выключить ТВ','Turn TV off'):ch?channels[ch+1]:words('Включить ТВ','Turn TV on'),()=>{
  s.flat.channel36=(ch+1)%4;save();broadcast36()
 }]
}
function broadcast36(){
 if(!tvScreen36||!placed('tv31'))return
 const ch=s.flat.channel36||0,t=s.clock/4,stamp=ch+'-'+s.lang+'-'+(ch?Math.floor(t*(ch===1?2:10)):0)
 if(stamp===tvScreen36.stamp)return
 tvScreen36.stamp=stamp
 const {ctx:c,map}=tvScreen36
 const rect=(color,...args)=>{c.fillStyle=color;c.fillRect(...args)}
 const disc=(color,x,y,r)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const text=(line,x,y,size,color='#fff')=>{c.fillStyle=color;c.font='800 '+size+'px system-ui';c.fillText(line,x,y,612-x)}
 const time=[Math.floor(s.clock/60)%24,Math.floor(s.clock)%60].map(n=>String(n).padStart(2,'0')).join(':')
 rect('#101824',0,0,640,360)
 if(ch===1||ch===2){
  const dark=night34()
  rect(dark?'#182855':'#549fcc',0,0,640,360)
  disc('#ffe9a8',527,94,49)
  if(dark)disc('#182855',511,83,44)
  for(let i=0;i<9;i++){
   const h=103+i*43%110
   rect(i%2?'#324577':'#475681',i*76,310-h,75,h)
   for(let j=0;j<12;j++)rect(dark&&(i+j)%3?'#ffc579':'#8395ac',i*76+9+j%3*21,323-h+Math.floor(j/3)*22,11,14)
  }
  for(let k=0;k<(s.raining?110:22);k++)disc('#fff',k*91%640,(67*k+t*(25+k%30))%346,2+k%3)
  rect('#101a39',0,228,640,132)
  if(ch===1){
   const list=[words('Каток в парке справа от ПВЗ','New rink beside ZonZon'),words('ГСК • выполнено заказов: ','Local jobs completed: ')+s.jobs,words('Рейтинг гаражей: ','Garage rating: ')+s.rating.toFixed(1)+' / 5',words('ЗОНЗОН • к выдаче: ','ZonZon • ready for pickup: ')+readyOrders().length]
   rect('#dd4239',25,198,231,53);text(words('НОВОСТИ 12','NEWS 12'),42,235,29)
   text(list[Math.floor(t/6)%list.length],27,303,36)
  }else{
   text(s.raining?words('Сильный снег','Heavy snow'):words('Слабый снег','Light snow'),30,297,44)
   text(words('СЕВЕР','NORTH'),28,53,30)
   text(dark?words('Ночь','Night'):words('День','Day'),28,118,46)
  }
  text(words('День ','Day ')+dayNumber()+'   /   '+time,29,341,23,'#9cc8ff')
 }else if(ch===3){
  rect('#273657',0,71,640,290)
  for(let i=0;i<12;i++)rect('#91a9d8',i*68-(t*320)%68,217,40,6)
  for(let i=0;i<2;i++){
   const x=224+Math.sin(t*(i+1))*146,y=133+148*i,hue=i?'#ffa72b':'#00e7ba'
   rect(hue,x,y,149,36);rect(hue,x+32,y-23,72,29);rect('#0b2649',x+38,y-17,58,14)
   for(const j of [27,117]){disc('#10131b',x+j,y+35,18);disc('#ccc',x+j,y+35,8)}
  }
  text(words('ПИТ-СТОП   /   Спринт','PIT STOP   /   Sprint'),25,49,32)
 }
 map.needsUpdate=true
}
