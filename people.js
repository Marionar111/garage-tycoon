'use strict';
// A character is a small articulated rig. Rigid parts are baked once per outfit.
const humanRound=new T.SphereGeometry(1,10,7),smallRound=new T.SphereGeometry(1,7,5);
const detailRound32=new T.SphereGeometry(1,6,4)
function detail32(parent,color,x,y,z,w,h,d){
 return obj(parent,color,x,y,z,w,h,d,detailRound32)
}
const looksRing=new T.TorusGeometry(1,.071,5,20);
function soft(p,c,x,y,z,w,h,d){
 return obj(p,c,x,y,z,w,h,d,w>.095?humanRound:smallRound)
}
// Elliptical sections, bottom to top. Last values offset a section in depth and width.
function tailor(parent,color,rows,n=12){
 const xyz=[],index=[];
 rows.forEach(([y,w,d,z=0,x=0],r)=>{
  for(let i=0;i<n;i++){
   const a=2*Math.PI*i/n;
   xyz.push(x+w*Math.sin(a),y,z+d*Math.cos(a));
   if(!r)continue;
   const j=(r-1)*n+i,k=(r-1)*n+(i+1)%n;
   index.push(j,k,j+n,k,k+n,j+n)
  }
 });
 for(let i=1,b=(rows.length-1)*n;i<n-1;i++)index.push(0,i+1,i,b,b+i,b+i+1);
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setIndex(index);geo.computeVertexNormals();
 return obj(parent,color,0,0,0,1,1,1,geo)
}
// Tapered strips conform to the cheeks and lids. They share the head's vertex colours.
function line38(parent,color,steps,sample){
 const positions=[],indices=[]
 for(let i=0;i<=steps;i++){
  const [x,y,z,half]=sample(i/steps)
  positions.push(x,y-half,z,x,y+half,z)
  const a=i*2
  if(i)indices.push(a-2,a,a-1,a-1,a,a+1)
 }
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 shape.setIndex(indices);shape.computeVertexNormals()
 obj(parent,color,0,0,0,1,1,1,shape)
}
function smile38(parent,lip,grin){
 const curve=(u,bias,width)=>{
  const t=u*2-1,w=1-t*t
  return [t*(grin?.058:.048),-.112+(grin?.016:.009)*t*t+bias*w,.183-(grin?.009:.006)*t*t,width*Math.pow(w,.68)+.00035]
 }
 line38(parent,lip,14,u=>curve(u,-.001,grin?.012:.0066))
 line38(parent,0x552930,14,u=>{const p=curve(u,.001,grin?.009:.0024);p[2]+=.0009;return p})
 if(grin)line38(parent,0xffefdc,14,u=>{const p=curve(u,.003,.0048);p[2]+=.0017;return p})
}
function humanHead(head,eyes,p){
 const {skin,hair,style,female,beard,glasses}=p;
 const jaw=female?.113:beard?.146:.131;
 tailor(head,skin,[[-.183,.057,.069,.083],[-.145,jaw,.134,.042],[-.079,.163,.17,.012],
  [.005,.176,.187,0],[.075,.174,.179,-.006],[.154,.154,.147,-.014],[.211,.092,.093,-.012],[.229,.028,.03]],18);
 const darkInk=0x291e28,lip=female?0x9a3e49:0x874c40;
 for(const j of [-1,1]){
  soft(head,skin,j*.175,-.033,0,.033,.053,.035);
  soft(head,0xb86c59,j*.19,-.034,.021,.013,.028,.015);
  if(female)soft(head,0xf5c363,j*.185,-.081,.013,.014,.017,.014);
  const x=j*.07;
  const eye=group(eyes,x,0,.172);eye.rotation.y=j*.36;
  soft(eye,0xfff7e8,0,0,.001,.035,.021,.011);
  soft(eye,p.iris||0x493534,-j*.003,0,.009,.017,.019,.007);
  soft(eye,0x15141d,-j*.003,.001,.014,.009,.013,.004);
  soft(eye,0xffffff,-.007,.009,.018,.0048,.0048,.003);
  line38(eye,darkInk,12,u=>{
   const t=u*2-1,w=1-t*t
   return [.035*t,.004+.015*w+.002*j*t,.009+.003*w,(female?.0033:.0021)*w+.00062]
  });
  // A single tapered arch follows the forehead profile, from temple to nose.
  line38(head,hair,16,u=>{
   const t=j<0?1-u:u
   const x=j*(.027+.096*t),arch=.011+.004*(p.fit%3)
   const y=.035+arch*Math.sin(t*2.9)-.009*t*t+(p.fit===2?.007*t:0)
   const z=(.187-.114*(y-.005))*Math.sqrt(1-(x/.175)**2)-.086*(y-.005)
   return [x,y,z+.004,(female?.0053:.008)*Math.pow(Math.sin(Math.PI*t),.55)*(1.34-t)+.00032]
  })
  // Lower eyelid, nose, cheeks and a catchlight below the iris.
  detail32(eye,0xffddb5,.004,-.009,.016,.0027,.0025,.0016)
  line38(eye,0xb97156,8,u=>{const t=2*u-1;return [.03*t,-.019+.011*t*t,.007,.0014*(1-t*t)]})
  detail32(head,0x904934,.014*j,-.068,.208,.006,.003,.004)

  if(p.fit===1||p.selfie||female){
   for(let f=0;f<3;f++)detail32(head,0xb7694f,j*(.074+f*.01),-.048+f%2*.008,.161-f*.007,.003,.003,.004)
  }
  if(female)for(let f=0;f<3;f++)line38(eye,darkInk,5,u=>{
   const t=j<0?1-u:u
   return [j*(.017+.0064*f+t*(.005+.003*f)),.016-.0038*f+.009*t*t,.011+.003*t,.0019*(1-t)]
  })
  if(glasses){
   const f=group(head,j*.073,-.015,.201);f.rotation.y=j*.23;
   obj(f,0x202235,0,0,0,.058,.048,.057,looksRing);
   obj(head,0x202235,.156*j,-.006,.095,.009,.009,.191).rotation.y=-j*.24
  }
 }
 if(glasses)obj(head,darkInk,0,-.008,.208,.04,.008,.009);
 tailor(head,skin,[[-.077,.019,.018,.187],[-.062,.028,.023,.192],[-.047,.019,.02,.19],[.013,.009,.011,.176]],9);
 if(!p.portrait)smile38(head,lip,false)
 if(beard){
  tailor(head,hair,[[-.211,.069,.073,.093],[-.188,.117,.112,.06],[-.156,.146,.143,.036],[-.125,.154,.142,.03]],16);
  for(const j of [-1,1]){
   soft(head,hair,j*.14,-.095,.072,.036,.104,.057).rotation.z=-j*.32;
   soft(head,hair,j*.03,-.092,.182,.039,.013,.012).rotation.z=-j*.18
  }
 }
 // Cut the hairline higher over the forehead, lower at the nape.
 soft(head,hair,0,.126,-.035,.199,.135,.199);
 soft(head,hair,0,.045,-.099,.185,.177,.125);
 for(const j of [-1,1])soft(head,hair,j*.153,.076,-.023,.039,.103,.112);
 if(['bob','waves','bun','ponytail'].includes(style)){
  const long=style==='waves',loose=long||style==='bob';
  soft(head,hair,0,loose?-.084:.017,-.151,.201,loose?.224:.153,.093);
  if(loose)for(const j of [-1,1]){
   soft(head,hair,j*.172,-.058,.01,.063,.22,.141).rotation.z=j*.089;
   if(long)soft(head,hair,j*.179,-.231,.043,.075,.198,.114).rotation.z=-j*.06
  }
  if(style==='bun')soft(head,hair,-.026,.218,-.141,.112,.106,.106);
  if(style==='ponytail'){
   soft(head,0xd18c52,0,.112,-.213,.087,.078,.073);
   soft(head,hair,0,-.024,-.272,.1,.231,.083).rotation.x=.26
  }
  soft(head,hair,-.067,.149,.112,.144,.054,.084).rotation.z=.39;
  soft(head,hair,.115,.141,.092,.098,.053,.077).rotation.z=-.52
 }else if(style==='curls'){
  for(let i=0;i<10;i++)soft(head,hair,.142*Math.sin(i*.628),.151+.022*Math.sin(i*7),.136*Math.cos(i*.628),.081,.086,.084)
 }else if(style==='hat'||style==='cap'){
  const c=p.hat||p.shirt;
  soft(head,c,0,.15,-.02,.224,.165,.225);
  tailor(head,c,[[.067,.21,.211,-.014],[.074,.227,.221,-.014],[.146,.223,.223,-.014],[.158,.213,.212,-.014]],16);
  for(let k=-6;k<=6;k++){
   const a=k*.212
   if(Math.abs(k)>0)detail32(head,c,.224*Math.sin(a),.111,-.014+.218*Math.cos(a),.009,.036,.009)
  }
  if(style==='cap')soft(head,c,0,.088,.178,.192,.019,.15);
  else{
   obj(head,0xefe9dc,0,.116,.208,.066,.049,.008);
   obj(head,0x213341,0,.117,.214,.031,.009,.005).rotation.z=.34
   if(p.pom)soft(head,0xffedc4,0,.315,-.027,.058,.059,.058)
  }
 }else{
  for(let i=-1;i<=1;i++)soft(head,hair,i*.069,.171-i*.012,.102,.107,.068,.093).rotation.z=-.36
 }
 if(p.headset){
  obj(head,0x181b27,0,.037,0,.218,.253,.194,new T.TorusGeometry(1,.082,5,18,Math.PI));
  for(const j of [-1,1]){
   soft(head,0x181b27,j*.21,-.019,0,.048,.089,.079);
   soft(head,p.shirt,j*.246,-.018,.001,.018,.065,.059)
  }
 }
}
function buildLook(p){
 const rig=new T.Group(),body=group(rig,0,.96,0),head=group(body,0,.907,.014),eyes=group(head,0,-.018,0);
 const {skin,shirt,female,fit}=p;
 const legs=p.pants||[0x28394d,0x262332,0x3e4555,0x293f4f][fit%4];
 const limbs=[],waist=female?.192:.231,shoulder=female?.215:.257;
 const trim=p.trim||0xe6e6db;
 soft(body,legs,0,.013,0,.246,.149,.163);
 tailor(body,shirt,[[-.022,.244,.157],[.021,.259,.175],[.125,waist+.008,.16],[.208,waist,.148],[.371,shoulder+.015,.181,.005],[.487,shoulder+.019,.171],[.571,shoulder,.14],[.636,.118,.098],[.647,.095,.084]],14);
 tailor(body,skin,[[.566,.089,.086],[.794,.085,.083,.012]]);
 if(fit===1||p.apron){
  for(const j of [-1,1])obj(body,p.apron?0x28324a:trim,j*.084,.52,.155,.037,.217,.022).rotation.z=j*.21;
  if(p.apron){
   tailor(body,0x28324a,[[-.036,.259,.184],[.18,.249,.174],[.395,.261,.191,.009]]);
   obj(body,trim,0,.344,.2,.125,.043,.009)
  }else soft(body,shirt,0,.532,-.112,.244,.155,.137)
 }
 if(p.scarf||fit===2){
  const c=p.scarf||shirt;
  tailor(body,c,[[.537,.162,.151],[.577,.207,.19],[.648,.199,.17],[.689,.144,.135]]);
  if(p.scarf)soft(body,c,-.111,.429,.169,.069,.209,.029).rotation.z=-.14
 }else tailor(body,trim,[[.612,.126,.112],[.655,.101,.091]]);
 if(fit===0||fit===3){
  for(let i=1;i<=5;i++)soft(body,trim,0,.099*i,.15+.04*Math.sin(i*.59-1),.01,.011,.011);
  obj(body,trim,.142,.4,.157,.081,.027,.014).rotation.y=.38
 }
 if(p.pack){
  obj(body,0x213048,0,.293,-.314,.486,.555,.33);
  obj(body,p.pack,0,.298,-.494,.439,.487,.056);
  obj(body,trim,0,.302,-.525,.29,.061,.012)
 }
 // Piping, pockets and layered zip are baked into the torso with the outfit.
 if(!p.apron){
  for(const j of [-1,1]){
   const tab=group(body,j*.16,.18,.116);tab.rotation.y=j*.48
   obj(tab,legs,0,0,.008,.092,.017,.024).rotation.z=j*.78
   obj(tab,trim,0,.007,.022,.082,.005,.006).rotation.z=j*.78
  }
  for(const [y,z,h,a] of [[.094,.165,.172,-.13],[.294,.169,.207,.19],[.454,.181,.116,-.12]]){
   obj(body,legs,0,y,z,.017,h,.012).rotation.x=a
  }
  obj(body,0xe4b472,0,.475,.196,.016,.045,.009)
  if(fit!==1){
   const badge=group(body,-.14,.418,.162);badge.rotation.y=-.43
   obj(badge,trim,0,0,0,.089,.058,.018)
   obj(badge,shirt,0,0,.01,.054,.021,.011)
  }
 }
 humanHead(head,eyes,p);
 for(const j of [-1,1]){
  const thigh=group(rig,j*.126,.955,0),shin=group(thigh,0,-.442,0);
  const arm=group(body,j*(shoulder+.036),.516,0),elbow=group(arm,0,-.343,0);
  thigh.knee=shin;arm.elbow=elbow;limbs.push(thigh,arm);
  tailor(thigh,legs,[[-.479,.085,.089],[-.417,.102,.108],[-.199,.116,.13],[-.036,.122,.145],[.062,.105,.114]],10);
  tailor(shin,legs,[[-.411,.081,.087],[-.336,.08,.094],[-.174,.096,.117,-.019],[-.012,.102,.109],[.045,.084,.085]],10);
  soft(shin,0x151f2c,0,-.419,.057,.096,.083,.167);
  tailor(shin,trim,[[-.514,.088,.153,.065],[-.501,.098,.173,.065],[-.468,.095,.172,.064]],12);
  obj(shin,trim,0,-.373,.137,.096,.016,.044).rotation.x=.36;
  tailor(arm,shirt,[[-.382,.074,.073],[-.304,.086,.091],[-.085,.102,.115],[0,.099,.098],[.059,.063,.069],[.069,.037,.034]],10);
  tailor(elbow,shirt,[[-.279,.059,.064],[-.217,.071,.074],[-.12,.084,.082],[0,.082,.084],[.042,.058,.055]],10);
  tailor(elbow,fit===3?trim:shirt,[[-.304,.061,.062],[-.251,.071,.072]],10);
  if(!((p.portrait||p.handset)&&j===1)){
  soft(elbow,skin,0,-.357,0,.053,.092,.062);
  soft(elbow,skin,-j*.04,-.346,.046,.026,.057,.029).rotation.x=-.25;
  for(let n=0;n<4;n++){
   detail32(elbow,skin,.01*j,-.404+(n===0?.01:0),-.039+n*.025,.035,.057,.015)
  }
  }
  for(let n=0;n<3;n++)obj(shin,trim,0,-.385-.012*n,.147+.018*n,.088,.007,.015).rotation.x=.52
  tailor(elbow,trim,[[-.269,.066,.07],[-.256,.068,.071]],10)
  if(fit===3||fit===1)obj(arm,trim,j*.095,-.164,0,.018,.213,.047)
  arm.rotation.z=j*.097;elbow.rotation.x=-.16;
  mergeFixed(shin,[],true);mergeFixed(thigh,[shin],true);
  mergeFixed(elbow,[],true);mergeFixed(arm,[elbow],true)
 }
 mergeFixed(eyes,[],true);mergeFixed(head,[eyes],true);
 mergeFixed(body,[head,limbs[1],limbs[3]],true);
 rig.traverse(m=>m.castShadow=false);
 return {rig,body,head,eyes,limbs}
}
const loungeRoster=[
 {name:'Руслан',style:'crop',hair:0x241b1e,skin:0xc98661,shirt:0x236866,beard:true,fit:2,wide:1.13,height:.886,want:0},
 {name:'Ася',style:'waves',hair:0xa04d2c,skin:0xf7ba90,shirt:0x804d8c,female:true,fit:3,height:.815,want:2},
 {name:'Кирилл',style:'curls',hair:0x57332b,skin:0xf0af85,shirt:0xc78029,glasses:true,fit:1,height:.9,want:1},
 {name:'Дина',style:'bun',hair:0x291e23,skin:0xc47a52,shirt:0x23618b,glasses:true,female:true,fit:0,height:.846,want:3},
 {name:'Антон',style:'hat',hair:0xb88652,hat:0x962939,skin:0xf0b68a,shirt:0x343d54,beard:true,fit:1,height:.874,want:2},
 {name:'Карина',style:'bob',hair:0xd9a667,skin:0xffc7a2,shirt:0xbd454a,female:true,fit:2,height:.811,want:0},
 {name:'Марат',style:'cap',hair:0x2d1f24,hat:0x172b46,skin:0xbc7352,shirt:0xe9ddd2,trim:0x384d8c,fit:3,height:.855,want:3},
 {name:'Вика',style:'ponytail',hair:0x523739,skin:0xe8a97e,shirt:0x49845a,female:true,fit:1,height:.876,want:1}
];
function dress(g,persona){
 const p={skin:0xecaa7e,hair:0x433027,shirt:g.shirt,style:'crop',fit:0,...persona};
 if(g.rig)g.hero.remove(g.rig);
 // Cache by guest within this role, not by the number of visits.
 if(!g.looks.has(p.name))g.looks.set(p.name,buildLook(p));
 Object.assign(g,g.looks.get(p.name));
 g.persona=p;g.hero.add(g.rig);
 const height=p.height||.85;
 g.hero.scale.set(height*(p.wide||1),height,height);
 g.rig.position.set(0,0,0);g.body.rotation.set(0,0,0);
 g.head.rotation.set(0,0,0);g.seat=false;g.shadow.visible=true;
 g.limbs.forEach((limb,k)=>{
  limb.rotation.set(0,0,k%2?(k===1?-.097:.097):0);
  if(limb.knee){limb.knee.rotation.x=0;limb.knee.scale.y=1}
  else limb.elbow.rotation.x=-.16
 })
}
function nextLoungeGuest(g){
 if(!s.loungeQueue?.length){
  const bag=loungeRoster.map((_,i)=>i);
  for(let k=bag.length-1;k>0;k--){
   const j=Math.floor(Math.random()*(k+1));
   [bag[k],bag[j]]=[bag[j],bag[k]]
  }
  if(bag[0]===s.lastLounge)[bag[0],bag[1]]=[bag[1],bag[0]];
  s.loungeQueue=bag
 }
 g.greeting=0;s.lastLounge=s.loungeQueue.shift();
 dress(g,loungeRoster[s.lastLounge]);save()
}
const drivers=[
 {name:'Андрей',style:'cap',hat:0x21344a,fit:3},
 {name:'Алина',female:true,hair:0x672c20,style:'bob',shirt:0xc55334,fit:1,height:.82},
 {name:'Павел',hair:0x493227,style:'crop',shirt:0x52487b,beard:true,glasses:true,fit:2,wide:1.13},
 {name:'Вера',female:true,style:'bun',shirt:0x375681,scarf:0xffcea5,height:.83},
 {name:'Игорь',style:'hat',hair:0x39211d,shirt:0x915237,hat:0x314252,fit:1}
];
dress(guests[0],drivers[0]);
dress(guests[1],{female:true,style:'bob'});
dress(guests[2],loungeRoster[0]);
dress(crew[0],{style:'cap',hat:0x28364c,apron:true,beard:true});
dress(crew[1],{style:'bun',female:true,trim:0xc6597b,height:.823});
dress(crew[2],{style:'curls',apron:true,trim:0xffba70,skin:0xbe7e60});
dress(clerk,{female:true,style:'bob',hair:0x85482a,fit:3});
dress(host,{style:'crop',headset:true,glasses:true});
dress(rider,{style:'cap',pack:0xfc6921});
rider.limbs[1].rotation.x=rider.limbs[3].rotation.x=-1.24;
clubGuests.forEach((g,i)=>dress(g,{...loungeRoster[(i+2)%8],shirt:g.shirt,hat:null,style:['crop','bun','crop','curls','bob','crop','waves'][i],headset:true}));
// Three distinct winter outfits per route, cached only after their first visit.
const locals=[
 [['hat',0xbc4747,0x252948],['crop',0x316351,0x252833],['cap',0xb48353,0x464154]],
 [['bob',0x367aa0,0x13182d],['hat',0xa55165,0xffdf8d],['waves',0x52654d,0x442724]],
 [['cap',0x2d7166,0x172b45],['hat',0x774455,0xededcf],['curls',0xb57237,0x381e16]],
 [['hat',0xc3894c,0x65484d],['ponytail',0x604481,0x93492b],['bun',0x52658c,0xc0ad9a]],
 [['hat',0x2989be,0xfad741],['cap',0xc34342,0x354977],['hat',0x67a547,0x214669]],
 [['hat',0xce5793,0x9fe0ea],['waves',0x913e64,0x5c3122],['hat',0x8760c1,0xf77a46]]
];
function dressNeighbour(g){
 const i=g.slot,k=g.look,child=i>=4&&(i===4||k!==1);
 const [style,shirt,accent]=locals[i][k];
 dress(g,{name:'street-'+i+'-'+k,style,shirt,hat:accent,hair:accent,child,
  skin:[0xeeb18c,0xc38362,0xf6c29d,0xd79972][(i+k)%4],
  pom:child||i===1,scarf:[0xffcb53,0xc1f2eb,0xe76548][(i+k)%3],
  pack:child?accent:k===0?0x354764:null,beard:i===2||i===0&&k===1,
  glasses:k===2&&!child,fit:child?2:(i+k)%4,female:i%2,
  height:child?.58+k*.035:.81+(i*3+k)%5*.023,wide:child?1.07:1});
 if(child)g.head.scale.setScalar(1.19);
 g.hero.rotation.y=g.dir*Math.PI/2;
 g.pace=child?1.49+k*.06:1.13+(k*3+i)%6*.065
}
// Reserve each walk once. Customers, staff and quest actors use independent routes.
function rollWalks30(){
 const day=dayNumber()
 if(s.walks30?.day===day)return
 const counts={}
 // A walk still in progress at midnight uses one of today's two appearances.
 for(const g of neighbours)if(g.hero.visible&&g.persona)counts[g.slot+'-'+g.look]=1
 s.walks30={day,counts}
}
function reserveNeighbour(g,initial=false){
 rollWalks30()
 const counts=s.walks30.counts
 const candidates=[]
 for(let i=0;i<locals.length;i++)for(let k=0;k<locals[i].length;k++){
  const id=i+'-'+k
  if(counts[id]>=2||neighbours.some(o=>o!==g&&o.hero.visible&&o.slot===i&&o.look===k))continue
  const priority=(initial&&i===g.slot&&k===g.look?-10:0)+(k===g.look&&!initial?3:0)+(counts[id]||0)+(i===g.slot?.1:0)+Math.random()*.5
  candidates.push({id,i,k,priority})
 }
 if(!candidates.length)return false
 const {i,k,id}=candidates.sort((a,b)=>a.priority-b.priority)[0]
 counts[id]=(counts[id]||0)+1;g.slot=i;g.look=k
 dressNeighbour(g)
 return true
}
function startNeighbours(){
 for(const g of neighbours){
  if(g.hero.visible&&!reserveNeighbour(g,true)){g.hero.visible=false;g.wait=4}
 }
}

startNeighbours()
dancers.forEach((g,i)=>dress(g,{female:true,style:['bun','bob','ponytail'][i%3],
 hair:[0xbab9af,0x863e2e,0xd7d1c5,0x8e8279,0x5c4337,0xc69762][i],
 glasses:i%2===0,fit:3,wide:1.08+i%3*.065,height:.793+i%2*.049}));

dress(coach381,{handset:true,name:'Лера',female:true,style:'ponytail',hair:0x522d24,shirt:0x098575,trim:0xffcb59,pants:0x222934,fit:1,height:.895})
// The relaxed hand and the grip share the same wrist, never the same fingers.
const wrist383=coach381.limbs[3].elbow,skin383=coach381.persona.skin
const hand383=group(wrist383,0,-.357,0)
soft(hand383,skin383,0,0,0,.053,.092,.062)
soft(hand383,skin383,-.04,.01,.046,.026,.057,.029)
const mobile382=group(wrist383,0,-.443,0)
mobile382.rotation.x=2.76
// Local +Z points away from the face. Fingers curl around the back.
obj(mobile382,0x202534,0,0,0,.124,.224,.017)
obj(mobile382,0x9acae9,0,0,-.009,.111,.202,.003)
obj(mobile382,0x344657,0,0,.009,.118,.218,.003)
for(const y of [.062,.032,-.011])obj(mobile382,0xe6f8ff,.008,y,-.012,.076,.015,.002)
for(const x of [-.038,-.012])soft(mobile382,0x111320,x,.084,.013,.012,.012,.006)
soft(mobile382,skin383,.042,-.067,.037,.052,.072,.036)
for(let i=0;i<4;i++)soft(mobile382,skin383,.021,-.085+i*.026,.024,.065-i*.003,.014,.013).rotation.z=-.09
soft(mobile382,skin383,.062,-.026,-.008,.019,.058,.02).rotation.z=.34
soft(mobile382,skin383,.04,.013,-.024,.016,.034,.013).rotation.z=.68
for(const piece of [hand383,mobile382])mergeFixed(piece,[],true)
mobile382.visible=false
const residents=[...guests,...crew,...dancers,...clubGuests,...neighbours,clerk,host,rider,coach381];
function walkPose(g,t,moving,travel){
 const h=g.hero;
 if(moving)g.stride=travel===undefined?t*.011+g.x:g.stride+travel*3.54/h.scale.y;
 const step=moving?Math.sin(g.stride):0;
 for(let k=0;k<4;k+=2){
  const leg=g.limbs[k],arm=g.limbs[k+1],side=k?1:-1;
  const swing=side*step;
  leg.rotation.x=swing*.55-.04;
  leg.knee.rotation.x=.066+(moving?Math.max(0,side*Math.cos(g.stride))*.64:0);
  arm.elbow.rotation.y=0;arm.rotation.y=0;arm.rotation.x=-swing*.36;
  arm.rotation.z=side*.09;arm.elbow.rotation.x=moving?-.26:-.14
 }
 g.moving=moving;
 if(!g.seat){h.rotation.z=step*.024;if(!['boarding','exiting'].includes(g.state))h.position.y=Math.abs(step)*.04}
}
function animatePeople(dt,t){
 const time=t*.001;
 for(let i=0;i<residents.length;i++){
  const g=residents[i],h=g.hero;
  if(!h.visible||g===rider&&!courier.visible)continue;
  const dx=s.x-h.position.x,dz=s.z-h.position.z,d2=dx*dx+dz*dz;
  if(d2>225&&g!==guests[2]&&g!==gamer&&t<(g.nextFace34||0)){g.moving=false;continue}
  g.nextFace34=t+(d2>625?250:105);
  const a=time+i*2.319,near=d2<13&&g!==rider;
  const turn=Math.atan2(dx,dz)-h.rotation.y;
  const watching=near&&Math.cos(turn)>.43&&!g.seat&&!g.moving&&g.state!=='boarding'&&g.state!=='exiting'&&g.px===undefined;
  const look=watching?Math.sin(turn)*.52:Math.sin(a*1.36)*.084;
  g.head.rotation.y+=(look-g.head.rotation.y)*Math.min(1,dt*6);
  g.head.rotation.z=0;g.head.rotation.x=.023*Math.sin(a*2.06)+(g.seat?.093:0);
  g.body.position.y=.96+Math.sin(a*2.35)*.007;
  g.body.rotation.y=g.moving?.084*Math.sin(g.stride):.022*Math.sin(a*1.48);
  g.body.rotation.z=g.seat?0:.016*Math.cos(a*1.4);
  if(g===coach381&&mobile382.visible){g.head.rotation.x=.56+.035*Math.sin(a);g.head.rotation.y=.13}
  if(g===gamer&&pad.visible){
   g.body.rotation.y=.42;
   g.head.rotation.y=.14;g.head.rotation.x=-.19
  }
  const blink=(time+i*1.73)%(3+i%5*.41);
  g.eyes.scale.y=Math.max(.045,Math.min(1,Math.abs(blink-.096)*12));
  if(g===guests[2]&&g.state==='ready'){
   const wave=Math.max(0,1-(g.greeting||0)/2.2);g.greeting=(g.greeting||0)+dt;
   g.limbs[3].rotation.z=.1+wave*1.52;
   g.limbs[3].elbow.rotation.x=-.15-wave*1.08
  }
  g.moving=false
 }
 mimeConversation(t);
 restingHose.visible=!hose.visible;if(smoker)placeHose();
}

// The grip follows the wrist. The hanging portion follows a sagging curve to the bowl.
// Lathed glass, copper hardware and a small tea service. The hose port
// coincides with the first articulated segment in placeHose().
function finishLounge(){
 const bronze=new T.MeshStandardMaterial({color:0xe6a24f,metalness:.48,roughness:.27})
 const blue=new T.MeshStandardMaterial({color:0x14847e,metalness:.19,roughness:.14})
 const glass30=new T.MeshStandardMaterial({color:0x9dfcf9,transparent:true,opacity:.32,depthWrite:false,roughness:.1})
 const ring=(y,r,m=bronze,h=.022)=>cyl(bowl,white,0,y,0,r,h).material=m
 function turn(points,material){
  const geo=new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),36)
  obj(bowl,white,0,0,0,1,1,1,geo).material=material
 }
 cyl(bowl,0x382a34,0,.597,0,.342,.065);cyl(bowl,0x42343c,0,.84,0,.097,.475)
 ring(.645,.143);ring(1.02,.16)
 cyl(bowl,0x6a3b36,0,1.076,0,.6,.078)
 ring(1.046,.604,bronze,.013)
 cyl(bowl,0x222334,0,1.117,0,.581,.009)
 turn([[0,1.124],[.169,1.124],[.209,1.15],[.217,1.188],[.187,1.293],[.131,1.373],[.101,1.439],[.079,1.526],[0,1.53]],blue)
 turn([[.164,1.124],[.215,1.148],[.223,1.19],[.193,1.305],[.104,1.45],[.086,1.51]],glass30)
 for(const [h,r] of [[1.14,.212],[1.181,.223],[1.332,.178],[1.467,.105],[1.526,.13],[1.562,.122],[1.63,.081],[1.925,.073],[2.012,.107]])ring(h,r,bronze,.014)
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8
  const leaf=soft(bowl,white,.201*Math.sin(a),1.25,.201*Math.cos(a),.019,.063,.008)
  leaf.rotation.set(-.3,a,0,'YXZ');leaf.material=bronze
 }
 turn([[.122,1.502],[.13,1.545],[.081,1.59],[.04,1.676],[.041,2.025],[.155,2.063],[.26,2.088],[.262,2.112],[0,2.08]],bronze)
 for(let i=0;i<5;i++)cyl(bowl,0x292635,0,1.69+i*.043,0,.049,.037)
 for(const d of [-1,1]){
  const port=cyl(bowl,white,d*.13,1.579,0,.042,.154);port.rotation.z=1.28*d;port.material=bronze
  soft(bowl,d<0?0x15141c:0xedb34f,d*.199,1.558,0,.039,.037,.039)
 }
 ring(2.111,.264);ring(2.128,.065)
 turn([[.061,2.114],[.056,2.204],[.115,2.251],[.114,2.287],[0,2.287]],blue)
 ring(2.295,.113,bronze,.021)
 const ember=new T.MeshStandardMaterial({color:0xd43b15,emissive:0xff491b,emissiveIntensity:1.55})
 for(let i=0;i<3;i++){
  const x=.061*Math.cos(i*2.094),z=.061*Math.sin(i*2.094)
  for(const [y,h] of [[2.329,.046],[2.359,.013],[2.376,.019]]){
   const cube=obj(bowl,0x43383b,x,y,z,.073,h,.073);cube.rotation.y=i*2.094
   if(h===.013)cube.material=ember
  }
  for(let n=0;n<3;n++)obj(bowl,0x9f9491,x+.018*(n-1),2.387,z+.014*(n%2),.017,.006,.02)
 }
 for(const i of [-1,1]){
  const x=i*.337,z=.19
  cyl(bowl,white,x,1.13,z,.096,.014)
  cyl(bowl,0x955725,x,1.197,z,.058,.127)
  cyl(bowl,0xffcb74,x,1.26,z,.063,.009)
  cyl(bowl,0x71442b,x,1.266,z,.054,.005)
  obj(bowl,white,x+i*.058,1.201,z,1,1,1,new T.TorusGeometry(.028,.008,6,12))
  obj(bowl,white,-.356+i*.018,1.136,-.159,.013,.012,.27).rotation.y=.11*i
 }
 // A resting hose is hidden while a visitor holds the mouthpiece.
 const rest=group(lounge,.91,-.56,-.49)
 if(T.CatmullRomCurve3&&T.TubeGeometry&&rest.updateMatrix){
  const path=new T.CatmullRomCurve3([[-.194,1.56,0],[-.35,1.51,-.14],[-.56,1.17,-.22],[-.54,1.144,.063],[-.34,1.144,.413],[.039,1.144,.485]].map(v=>new T.Vector3(...v)))
  obj(rest,0x45323e,0,0,0,1,1,1,new T.TubeGeometry(path,34,.016,8,false))
  cyl(rest,0x996543,.158,1.146,.484,.024,.249).rotation.z=1.57
  mergeFixed(rest,[],true)
 }
 mergeFixed(bowl,[],true)
 return rest
}
const restingHose=finishLounge()

const hose=group(scene),hoseLinks=[],hoseHand=new T.Vector3(),hoseMouth=new T.Vector3();
for(let i=0;i<10;i++){
 const section=cyl(hose,i===9?0xd4a652:0x222033,0,0,0,i===9?.024:.017,1);
 section.castShadow=false;hoseLinks.push(section)
}
hose.visible=false;
const hoseUp=new T.Vector3(0,1,0),hosePoint=new T.Vector3(),hoseEnd=new T.Vector3(),hoseDelta=new T.Vector3();
function loungePose(g,t,elapsed){
 const phase=(elapsed*(.88+s.lastLounge*.04))%4;
 const lift=Math.min(1,phase*2.35,Math.max(0,(2.21-phase)*1.8));
 const arm=g.limbs[1];
 arm.rotation.set(-.54-lift*.68,.28+lift*.17,-.18+lift*.07);
 arm.elbow.rotation.x=-.83-lift*1.04;
 g.hero.rotation.y=.065*Math.sin(t*.0018);
 return phase
}
function placeHose(){
 const g=smoker;if(!g||!hose.visible||!g.hero.updateMatrixWorld)return;
 g.hero.updateMatrixWorld(true);
 g.limbs[1].elbow.localToWorld(hoseHand.set(0,-.353,.016));
 g.head.localToWorld(hoseMouth.set(0,-.11,.209));
 vapor.position.copy(hoseMouth);
 hoseEnd.copy(hoseMouth).sub(hoseHand).normalize().multiplyScalar(.194).add(hoseHand);
 hosePoint.set(10.61,1,-2.09);
 for(let i=0;i<10;i++){
  const u=(i+1)/9,link=hoseLinks[i];
  const next=hoseDelta.set(10.61+(hoseHand.x-10.61)*u,1+(hoseHand.y-1)*u-.28*Math.sin(u*Math.PI),-2.09+(hoseHand.z+2.09)*u+.27*Math.sin(u*Math.PI));
  if(i===9)next.copy(hoseEnd);
  link.position.copy(hosePoint).lerp(next,.5);
  link.scale.y=hosePoint.distanceTo(next)+.016;
  link.quaternion.setFromUnitVectors(hoseUp,hosePoint.subVectors(next,hosePoint).normalize());
  hosePoint.copy(next)
 }
}
winterDetails30()