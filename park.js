'use strict'
// World space. The street is at z=13, the kiosk and the ice have separate entrances.
const park37=group(scene),parkPeople37=[],obstacles37=[],parkDoors37=[],finches38=[]
const glide36={x:0,z:0,brake:0,phase:0},spin37={active:false,theta:0,blend:0}
let player37,parkGlow37,parkDelta38=0
function ice36(x,z){return Math.abs(x+10)<5.76&&Math.abs(z-25.5)<2.79}
function courtyard36(x,z){
 if(z<19.56)return x> -8.37&&x< -4.25
 if(x< -19.45||x>1.82||z>32.2||x> -3.36&&z<22.6)return false
 const dx=Math.abs(x+10),dz=Math.abs(z-25.5)
 if(Math.abs(dx-6)<.32&&dz<3.32||dx<6.32&&Math.abs(dz-3)<.32&&(dx>1||z>25.5))return false
 return !obstacles37.some(([cx,cz,w,d])=>Math.abs(x-cx)<w&&Math.abs(z-cz)<d)
}
function buildPark37(){
 const steel=0x284152,oak=0xab6742,snow=0xf8fbff
 const box=(...a)=>obj(park37,...a),pole=(...a)=>cyl(park37,...a)
 const shrub=(c,x,y,z,w,h,d)=>obj(park37,c,x,y,z,w,h,d,smallRound)
 const lit=new T.MeshBasicMaterial({color:0xffe6a3})
 const edge=(x,z,w,d)=>obstacles37.push([x,z,w/2+.24,d/2+.24])
 box(0xc9d2d6,-6.28,-.057,17.8,5.42,.118,5.75)
 for(const [x,z,w,d] of [[-10,20.78,16.3,1.67],[-10,30.23,16.3,1.69],[-17.36,25.5,1.53,10],[-2.65,26.46,1.52,8.52],[-3.9,21.81,1.02,2.3],[-10,21.82,2.4,1.42]]){
  box(0xb7c4c9,x,-.055,z,w,.114,d)
  const across=w>d
  for(let n=1;n<Math.max(w,d);n++)box(0x9eaeb7,across?x-w/2+n:x,.003,across?z:z-d/2+n,across?.019:w,.002,across?d:.019)
 }
 // Timber gate and bilingual wayfinding pictogram
 for(const x of [-8.7,-3.93])box(steel,x,1.77,15.46,.17,3.54,.18)
 box(oak,-6.315,3.21,15.46,5.11,.7,.21);box(snow,-6.315,3.61,15.46,5.29,.135,.36)
 sign(park37,'ПАРК   /   КАТОК',-6.315,3.21,15.342,3.61,.56,'#244345','#fff2c3').rotation.y=Math.PI
 sign(park37,'ДО ВСТРЕЧИ!',-6.315,3.21,15.58,3.61,.55,'#244345','#fff2c3')
 // Back of the arch, copper trim and two small illuminated snowflakes.
 for(const x of [-8.41,-4.22]){
  for(const z of [15.32,15.60])for(let n=0;n<3;n++){
   box(n===1?0xe4b572:white,x,3.21,z,.049,.46,.03).rotation.z=n*Math.PI/3
  }
 }
 for(const x of [-8.7,-3.93]){
  box(steel,x,.32,15.46,.344,.64,.36)
  box(0xe1a765,x,.66,15.46,.364,.062,.38)
  for(const y of [2.35,2.77])box(steel,x,y,15.46,.356,.072,.44)
  box(white,x,2.56,15.46,.273,.36,.33).material=lit
  for(const j of [-1,1])box(steel,x+j*.131,2.56,15.46,.045,.36,.365)
 }
 // Board at the side of the rink, and slatted bins beside the benches.
 for(const x of [-18.54,-1.47]){
  const z=x< -10?23.34:27.63
  edge(x,z,.51,.51)
  pole(steel,x,.422,z,.261,.844)
  pole(0x18272e,x,.855,z,.211,.024)
  for(let n=0;n<12;n++){
   const a=n*Math.PI/6
   box(oak,x+.258*Math.sin(a),.432,z+.258*Math.cos(a),.107,.694,.036).rotation.y=a
  }
 }
 for(const x of [-14.04,-12.15]){
  edge(x,21.98,.14,.21);box(steel,x,1.022,21.98,.104,2.044,.13)
 }
 box(oak,-13.095,1.468,21.98,2.2,1.235,.137)
 box(snow,-13.095,2.127,21.98,2.27,.116,.242)
 sign(park37,'КАТОК',-13.095,1.711,21.899,2.016,.521,'#245450','#ffdf9a').rotation.y=Math.PI
 sign(park37,'Вход свободный',-13.095,1.233,21.899,2.016,.44,'#245450','#fff4d8').rotation.y=Math.PI
 for(let n=0;n<4;n++)box(0xeadcc0,-13.095,1.464,22.066,.054,.821,.034).rotation.z=n*Math.PI/4
 for(const x of [-18.48,-1.49]){
  const dir=x< -10?1:-1
  edge(x,25.5,.51,3.1)
  for(let j=0;j<4;j++)box(oak,x+dir*(j*.12-.17),.47,25.5,.105,.093,3.09)
  for(let j=0;j<3;j++)box(oak,x-dir*.27,.657+j*.141,25.5,.076,.124,3.09)
  for(const z of [24.32,26.68]){box(steel,x,.212,z,.404,.46,.085);box(steel,x-dir*.239,.58,z,.07,.921,.077)}
 }
 for(const x of [-16.4,-5.24])for(const z of [21.72,29.3]){
  edge(x,z,.29,.29);pole(steel,x,2.09,z,.069,4.18);pole(steel,x,.32,z,.153,.65)
  box(steel,x,4.16,z,.33,.41,1.23)
  for(let n=-1;n<=1;n++)box(0xffffff,x+(x< -10?.174:-.174),4.12,z+n*.361,.045,.346,.308).material=lit
  box(snow,x,4.4,z,.39,.09,1.32)
 }
 for(let n=0;n<29;n++){
  const x=-16.4+n*.3986,y=4.24-.81*Math.sin(n*Math.PI/28)
  box(steel,x,y,21.72,.47,.026,.026).rotation.z=-.194*Math.cos(n*Math.PI/28)
  if(n%2===0)soft(park37,white,x,y-.086,21.72,.062,.105,.062).material=lit
 }
 // The west screen ends before the path to the apartment steps.
 box(steel,-20,1.06,25.32,.13,2.13,11.88)
 box(snow,-20,2.141,25.32,.26,.1,11.88)
 for(const [x,z,w,d] of [[-10,32.23,1.874,3.74],[-17.36,31.42,1.72,2.5],[-18.7,32.52,4.52,1.72],[-20,33.441,1.98,1.12]]){
  box(0xa6b2b7,x,-.045,z,w,.094,d)
  const across=w>d
  for(let k=1;k<Math.max(w,d);k++)box(0x86979c,across?x-w/2+k:x,.003,across?z:z-d/2+k,across?.018:w,.001,across?d:.018)
 }
 for(const [x,z,h] of [[-19.04,21.46,4.9],[-14.28,19.7,3.1],[-.43,23.41,3.8],[.66,27.87,5.21],[-.72,31.28,4.5],[-5,32.35,3.35],[-13.65,32.54,4.32],[-19.1,29,3.56],[-22,23,6]]){
  edge(x,z,.99,.99)
  pole(0x60443c,x,.73,z,.131,1.45)
  for(let k=0;k<5;k++){
   const rad=h*(.239-.03*k),y=h*(.305+k*.132)
   obj(park37,0x23514b,x,y,z,rad,h*.348,rad,pineCone)
   obj(park37,snow,x,y+.136,z,rad*.932,h*.335,rad*.932,pineCone)
  }
  soft(park37,snow,x,.04,z,.994,.276,.913)
 }
 for(const z of [31.82,33.13]){
  for(let i=4;i<25;i++){
   const x=-19+i*.825
   if(Math.abs(x+10)<1.53||z===31.82&&(Math.abs(x+12.6)<1.38||Math.abs(x+7.41)<1.37))continue
   if(z===31.82)edge(x,z,.95,.73)
   shrub(0x345750,x,.28,z,.62,.48,.483)
   shrub(snow,x,.54,z,.64,.317,.52)
  }
 }
 // Winter birches, hedge edge and a timber screen beside the seating.
 for(let k=0;k<31;k++){
  const z=19.43+.388*k
  box(k%2?0x7d5340:0x986952,-19.88,1.04,z,.104,2.1,.35)
 }
 for(let k=0;k<24;k++){
  const z=22.52+.47*k
  shrub(0x354e45,2.41,.7,z,.68,.94,.52)
  shrub(snow,2.41,1.31,z,.67,.42,.55)
 }
 for(const x of [-18.95,-.75]){
  for(const z of [23.38,27.61]){
   if(x> -1&&z<24)continue
   edge(x,z,.38,.38)
   pole(0xe0d4c2,x,2.18,z,.104,4.36)
   for(let k=0;k<9;k++){
    const a=group(park37,x,1.74+.274*k,z)
    a.rotation.y=k*2.4+x
    obj(a,steel,.086,0,0,.052,.082,.132)
    const limb=group(a,0,.061,0);limb.rotation.z=.62+k*.031
    const l=2.1-k*.095
    cyl(limb,0x645249,0,l/2,0,.049,l)
    cyl(limb,snow,-.034,l/2,0,.027,l)
    for(const j of [-1,1])cyl(limb,0x504449,j*.163,l*.848,0,.024,.95).rotation.z=-j*.42
   }
  }
 }
 // A continuous courtyard perimeter behind the hedge and both working entrances.
 // The return at the pickup building hides the rear corner from oblique views.
 for(const x of [-26.5,-3.5]){
  box(0x858891,x,7.99,36.153,.64,16,.47)
  box(0x565f69,x,.49,35.81,.61,.985,.32)
 }
 for(const [x,z,len] of [[-22.68,27.23,17.64],[2.99,28.96,14.18]]){
  box(0x695343,x,1.51,z,.19,3.04,len)
  box(snow,x,3.06,z,.27,.112,len+.08)
  for(let n=0;n<len;n+=1.55){
   box(steel,x,1.544,z-len/2+n,.24,3.115,.091)
   shrub(snow,x,.23,z-len/2+n,.93,.436,1.15)
  }
  for(const h of [.46,2.52])box(0x9b7758,x,h,z,.226,.103,len)
 }
 box(0x685044,-21.24,1.46,19.36,2.79,2.94,.27)
 box(snow,-21.24,2.96,19.36,2.85,.137,.35)
 // Little firs on the snow banks, set back from the walked routes.
 function fir38(x,z,h){
  pole(0x633f31,x,.22,z,.068,.44)
  for(let i=0;i<4;i++){
   const r=h*(.258-.04*i),y=h*(.37+i*.154)
   obj(park37,i%2?0x205245:0x1c493f,x,y,z,r,h*.468,r,pineCone)
   obj(park37,snow,x,y+.095,z,r*.895,h*.431,r*.895,pineCone)
   for(let j=0;j<5;j++){
    const a=1.257*j+i*1.52
    shrub(white,x+.802*r*Math.cos(a),y-h*.157,z+.802*r*Math.sin(a),.046,.059,.046).material=bulbs9[(i+j)%4]
   }
  }
  soft(park37,snow,x,.036,z,h*.29,.16,h*.29)
 }
 for(const v of [[-21,30.75,2.67],[-21.45,29.3,1.62],[-15.46,32.52,2.04],[-6.65,32.41,1.57],[1.24,25.39,2.49],[.35,24.21,1.64],[-15.71,19.58,1.52]]){
  fir38(...v);edge(v[0],v[1],v[2]*.38,v[2]*.38)
 }
 function snowman38(x,z,h,a,color){
  const g=group(park37,x,0,z)
  g.rotation.y=a;g.scale.set(h,h,h)
  edge(x,z,h*.92,h*.92)
  const coal=0x202c38
  soft(g,snow,0,.331,0,.43,.423,.433)
  soft(g,snow,0,.875,0,.339,.335,.329)
  soft(g,snow,0,1.317,0,.257,.258,.253)
  for(let i=0;i<3;i++)soft(g,coal,0,.714+.135*i,i===0?.285:.32,.032,.032,.024)
  for(const j of [-1,1]){
   soft(g,coal,j*.086,1.362,.231,.024,.028,.021)
   cyl(g,0x71412b,j*.473,.998,0,.022,.536).rotation.z=-j*.983
   cyl(g,0x71412b,j*.601,1.146,0,.014,.196).rotation.z=-j*.18
   soft(g,color,j*.688,1.141,0,.086,.099,.063).rotation.z=-j*.84
  }
  obj(g,0xf57d24,0,1.292,.339,.046,.255,.046,pineCone).rotation.x=1.65
  for(let i=-2;i<=2;i++)soft(g,coal,.041*i,1.21+.008*i*i,.233,.011,.011,.012)
  cyl(g,color,0,1.117,0,.256,.108)
  obj(g,color,-.136,1.002,.269,.123,.316,.052).rotation.z=-.242
  cyl(g,color,0,1.532,0,.246,.118)
  soft(g,color,0,1.589,0,.215,.152,.213)
  soft(g,white,0,1.746,0,.071,.068,.071)
  cyl(g,white,0,1.54,0,.248,.021)
 }
 snowman38(-12.98,31.68,.94,2.77,0xbe3532)
 snowman38(-12,31.78,.65,3.59,0x31718d)
 snowman38(-18.78,27.71,.73,1.86,0xe38a21)
 // A child's sled with curved runners, coloured slats and a pull rope.
 const sled=group(park37,-7.41,.054,31.82);sled.rotation.y=.37;edge(-7.41,31.82,1.2,.65)
 for(const j of [-1,1]){
  const z=j*.213
  boxSled(0xb33330,0,.035,z,1.14,.045,.045)
  boxSled(0xb33330,.615,.12,z,.22,.043,.045).rotation.z=.922
  for(const dx of [-.38,.38])boxSled(0xb33330,dx,.154,z,.043,.251,.04)
  boxSled(0x946846,.924,.157,z*.5,.92,.013,.014).rotation.set(0,j*.235,-.267)
 }
 function boxSled(...args){return obj(sled,...args)}
 for(let i=-2;i<=2;i++)boxSled([oak,0x2d9895,0xf0b14f,0x2d9895,oak][i+2],0,.286,i*.103,1.06,.044,.095)
 // A fir wreath on the bare rear wall and a rail of pennants over the far boards.
 for(let i=0;i<24;i++){
  const t=i*Math.PI/12
  shrub(i%2?0x286056:0x275347,-11.8+.77*Math.cos(t),2.27+.77*Math.sin(t),19.43,.197,.191,.176)
  if(i%3===0)shrub(i%2?0xffbe5b:0xc73635,-11.8+.77*Math.cos(t),2.27+.77*Math.sin(t),19.59,.094,.091,.092)
 }
 for(let i=0;i<=36;i++){
  const x=-16.4+.31*i,h=4.21-.78*Math.sin(i*Math.PI/36)
  box(steel,x,h,29.3,.332,.026,.026).rotation.z=-.217*Math.cos(i*Math.PI/36)
  if(i%2===0)shrub(white,x,h-.074,29.3,.053,.085,.053).material=lit
  else{
   const c=[0xb9423d,0x367a75,0xe4aa51][i%3]
   for(let j=0;j<5;j++)box(c,x,h-.062-j*.067,29.3,.276-j*.054,.073,.018)
  }
 }
 // A covered feeder. Only the two bullfinches move, the stand is baked with the park.
 const feeder=group(park37,-18.68,0,24.51)
 edge(-18.68,24.51,.7,.54)
 cyl(feeder,oak,0,.671,0,.061,1.34)
 obj(feeder,oak,0,1.31,0,.548,.051,.77)
 for(const j of [-1,1]){
  obj(feeder,oak,0,1.527,.327*j,.036,.438,.046)
  obj(feeder,0x964938,.17*j,1.811,0,.434,.062,.901).rotation.z=-j*.49
  obj(feeder,snow,.17*j,1.866,0,.45,.07,.921).rotation.z=-j*.49
 }
 for(let i=0;i<14;i++)shrub(0xc69b60,-18.59+.09*Math.sin(i),1.343,24.5+.19*Math.cos(i*5),.016,.009,.012)
 for(const j of [-1,1]){
  const bird=group(scene,-18.51,1.346,24.5+j*.201)
  bird.rotation.y=j<0?.45:2.41
  soft(bird,0xc3402a,0,.079,0,.064,.071,.11)
  soft(bird,0x202835,0,.129,.072,.062,.059,.067)
  for(const k of [-1,1]){
   soft(bird,0x45566c,k*.051,.089,-.025,.024,.048,.095)
   soft(bird,white,k*.045,.134,.109,.009,.008,.008)
  }
  obj(bird,0x303542,0,.119,.14,.025,.02,.046)
  obj(bird,0x263344,0,.085,-.124,.049,.021,.131).rotation.x=.162
  mergeFixed(bird,[],true);finches38.push(bird)
 }
 // Tiled vestibule. Leave the opening clear all the way to the back wall.
 function porch(x,number){
  const active=x===-20||x===-10,paint=number%2?0x31615d:0x405775
  const part=(c,dx,y,z,w,h,d)=>box(c,x+dx,y,z,w,h,d)
  part(0xf1c885,0,1.56,35.67,2.1,2.46,.08)
  part(paint,0,.79,35.61,2.1,.94,.06)
  for(const j of [-1,1]){
   part(0xb2a490,j*1.35,1.51,35.2,1.01,2.55,1.18)
   part(0x606874,j*1.35,.27,35.2,1.02,.54,1.22)
   part(steel,j*.842,1.52,34.59,.086,2.48,.15)
   for(let i=0;i<8;i++)part(0x948d81,j*1.36,.62+i*.268,34.598,.92,.012,.02)
  }
  part(steel,0,2.704,34.59,1.74,.117,.15)
  part(0x5c6872,0,2.875,34.71,4.15,.22,2.52)
  part(snow,0,3.051,34.71,4.21,.154,2.6)
  part(white,0,2.711,34.055,.83,.088,.273).material=lit
  for(let i=0;i<3;i++){
   const front=33.52+i*.31
   part(0x777e84,0,.055+i*.11,(front+35.82)/2,3.44,.11,35.82-front)
   part(0xbdc3bd,0,.093+i*.11,front,3.46,.034,.048)
  }
  for(const j of [-1,1]){
   part(steel,j*1.55,.59,33.63,.045,.96,.045)
   part(steel,j*1.55,.74,34.53,.045,.96,.045)
   part(steel,j*1.55,1.151,34.08,.067,.067,1.14).rotation.x=-.19
   soft(park37,snow,x+j*1.858,.066,33.98,.464,.249,.78)
  }
  sign(park37,String(number),x+1.345,2.056,34.562,.55,.457,'#1a3959').rotation.y=Math.PI
  // Intercom keypad, notices, mail slots inside.
  part(steel,1.28,1.386,34.54,.268,.46,.085)
  part(0x70e69c,1.28,1.501,34.487,.18,.044,.024)
  for(let n=0;n<9;n++)part(0xbec5ba,1.22+n%3*.06,1.396-Math.floor(n/3)*.07,34.485,.039,.037,.023)
  part(0x524439,-1.34,1.72,34.55,.741,.94,.096)
  for(let n=0;n<6;n++)part([0xf6edd0,0xacc7c3,0xecc087][n%3],-1.51+n%2*.34,1.43+Math.floor(n/2)*.283,34.49,.282,.237,.03).rotation.z=Math.sin(n+number)*.12
  if(active)for(let n=0;n<6;n++){
   const dx=(n%3-1)*.368,y=1.48+Math.floor(n/3)*.273
   part(0x607582,dx,y,35.548,.351,.257,.142)
   part(steel,dx,y+.048,35.472,.258,.025,.02)
  }
  const hinge=group(active?scene:park37,x-.8,0,34.59)
  obj(hinge,paint,.8,1.494,0,1.61,2.33,.102)
  for(const y of [.786,1.921]){
   obj(hinge,steel,.8,y,-.066,1.373,.74,.052)
   obj(hinge,y<1?paint:0x739595,.8,y,-.096,1.28,.65,.023)
  }
  for(let n=1;n<5;n++)obj(hinge,steel,.16+.256*n,1.921,-.114,.029,.66,.028)
  obj(hinge,0xdac6a0,1.391,1.347,-.135,.059,.386,.088)
  if(active){
   mergeFixed(hinge,[],true)
   parkDoors37.push({x,hinge,open:0,owner:null})
  }
 }
 // Residential plinths, stacked balconies, entrance canopies and lit doorways.
 for(const cx of [-38,-15,8]){
  box(0x67696a,cx,.432,35.88,22.68,.874,.24)
  for(let col=0;col<9;col++){
   const x=cx+(col-4)*2.5
   box(steel,x,.497,35.731,.97,.346,.059)
   box(snow,x,.715,35.692,1.13,.089,.161)
   if(col%3===0)for(let k=1;k<5;k++){
    const y=k*3.2+.22
    box(0x687987,x,y,35.53,2.22,.14,1.08)
    box(0x97a4ad,x,y+.523,35.046,2.16,.94,.096)
    for(const j of [-1,1])box(0x94a2ab,x+j*1.043,y+.514,35.51,.092,.936,.962)
    for(let i=-4;i<=4;i++)box(0x718493,x+i*.23,y+.52,34.99,.031,.87,.038)
    box(snow,x,y+1.04,35,2.23,.109,.177)
   }
  }
  for(const off of [-5,5])porch(cx+off,(cx+38)/23*2+(off<0?2:1))
  for(const off of [-10.91,1.18,10.91])pole(0x747d81,cx+off,8,35.805,.091,16)
 }
 mergeFixed(park37,[],true);registerScenery38(park37)
 parkGlow37=new T.PointLight(0xffefd7,0,13);parkGlow37.position.set(-10,6,25.5);scene.add(parkGlow37)
 if(!s.atHome&&s.z>14.45&&!valid(s.x,s.z)){s.x=12;s.z=13}
}

function winterVisitor37(i){
 const g=person(0,[0xa8464c,0x4a6197,0xf08532,0x418572,0x893f82,0x155565][i])
 dress(g,{style:['bun','crop','hat','curls','bob','hat'][i],hat:[0xb94832,0x2d3f51,0x324766,0xd5a737,0xaa3b52,0xed7032][i],female:i===0||i===4,hair:i===0?0xc1b8ae:0x321f26,fit:i===5?0:i%4,trim:i===5?0xffae35:0xf9e2b8,height:i===0?.78:.85,selfie:i===5})
 g.hero.visible=false;g.blades=[];g.index=i;g.cooldown=i*2.7
 if(i>=2&&i!==4)for(const leg of [g.limbs[0],g.limbs[2]]){
  const boot=group(leg.knee)
  obj(boot,0x182338,0,-.409,.049,.202,.16,.297)
  for(const z of [-.046,.164])obj(boot,0x465167,0,-.531,z,.058,.093,.042)
  obj(boot,0xd8f2fe,0,-.578,.052,.026,.032,.388)
  obj(boot,0xd8f2fe,0,-.553,.257,.027,.03,.067).rotation.x=-.69
  for(let n=0;n<3;n++)obj(boot,white,0,-.393+n*.022,.204,.167,.011,.02)
  mergeFixed(boot,[],true);g.blades.push(boot);boot.visible=false
 }
 return g
}
function skatePose37(g,angle,phase,speed,lean,jump=0,turn=0){
 const h=g.hero,k=Math.min(1,speed/3.3),wave=Math.sin(phase),tuck=Math.min(1,jump*1.55)
 h.rotation.set(0,angle,0);h.position.y=0
 g.rig.position.y=.112+jump-.06*k-.083*tuck
 g.rig.rotation.set(0,turn,lean*.075)
 g.body.rotation.set(.075+.34*k,-wave*.16*k,-wave*.09*k)
 g.head.rotation.set(-.18*k,wave*.11,0)
 g.shadow.visible=true;g.shadow.scale.x=1-tuck*.35
 for(let n=0;n<2;n++){
  const side=n?1:-1,push=Math.max(0,side*wave)*k
  const leg=g.limbs[n*2],arm=g.limbs[n*2+1]
  g.blades[n].visible=true
  leg.rotation.set(-.41*k+.88*push-.57*tuck,side*(.09+.36*push),side*(.08+.43*push)*(1-tuck))
  leg.knee.rotation.x=.07+.65*k-.49*push+.61*tuck
  arm.rotation.set(-.17+side*.83*wave*k-.4*tuck,0,side*(.22+.43*k+tuck*(turn?.03:.87)))
  arm.elbow.rotation.x=-.26-.38*k-.97*(turn?tuck:0)
 }
}
function skate36(x,z,dt){
 const v=glide36
 if(!ice36(s.x,s.z)||dt<=0){v.x=v.z=v.brake=0;return [x,z]}
 const dx=(x-s.x)/dt,dz=(z-s.z)/dt,speed=Math.hypot(v.x,v.z),input=Math.hypot(dx,dz)
 const braking=input>.1&&dx*v.x+dz*v.z<0
 v.brake=freeJump.y?0:braking?1:input<.1?Math.min(.6,speed*.12):0
 const ease=1-Math.exp(-dt*(freeJump.y?.21:braking?6:input>.1?3.3:1.75))
 const power=1.38+.104*Math.abs(Math.sin(v.phase))
 v.x+=(dx*power-v.x)*ease;v.z+=(dz*power-v.z)*ease
 v.phase+=dt*(2+speed*.79)
 if(!courtyard36(s.x+v.x*dt,s.z))v.x=0
 if(!courtyard36(s.x,s.z+v.z*dt))v.z=0
 return [s.x+v.x*dt,s.z+v.z*dt]
}
function jumpIce37(){
 spin37.active=!s.atHome&&ice36(s.x,s.z)&&Math.hypot(glide36.x,glide36.z)>2.35&&Math.random()<.39
}
const pathToIce37=[[-17.36,20.78],[-10,20.78],[-10,22.64]]
const promenade37=[[-2.65,30.23],[-2.65,22.94],[-3.55,22.84],[-3.51,22.04],[-3.91,20.78],[-17.36,20.78],[-17.36,30.23]]
function visitorRoute37(g){
 const i=g.index,d=parkDoors37[i%2]
 if(d.owner||d.open)return
 d.owner=g;g.door=d
 g.hero.position.set(d.x,.33,35.086)
 g.hero.rotation.set(0,Math.PI,0);g.mode='opening';g.hero.visible=true
 const approach=d.x===-20?[[-20,32.52],[-17.36,32.52],[-17.36,30.23]]:[[-10,32.52],[-10,30.23],[-17.36,30.23]]
 const outing=i<2?[[-17.36,25.5+(i?-.55:.55)],[-18.43,25.5+(i?-.55:.55)]]:i===4?promenade37:pathToIce37.concat([[-10,i===2?23.34:24.09]])
 g.steps=approach.concat(outing)
 g.exitSteps=(i===4?[]:outing.slice(0,-1).reverse()).concat([...approach].reverse())
}
function moveDoors37(dt){
 for(const d of parkDoors37){
  const g=d.owner
  if(!g&&!d.open)continue
  const closing=!g||g.mode==='closing'
  d.open=Math.max(0,Math.min(1,d.open+dt*(closing?-1.35:1.55)))
  d.hinge.rotation.y=d.open*d.open*(3-2*d.open)*1.56
  if(!g)continue
  if(!d.open&&closing){
   g.hero.visible=false;g.mode='away';g.cooldown=6+Math.random()*9;d.owner=null
  }else if(d.open===1){
   if(g.mode==='opening')g.mode='walk'
   else if(g.mode==='returning'){g.mode='enter';g.steps=[[d.x,35.086]]}
  }
 }
}
function endVisit37(g){
 sit(g,false);g.body.rotation.set(0,0,0);g.head.rotation.set(0,0,0)
 for(const b of g.blades)b.visible=false
 g.rig.rotation.set(0,0,0)
 g.limbs.forEach(l=>l.rotation.set(0,0,0))
 g.mode='exit';g.steps=g.exitSteps
}
function angle37(a,b,rate){return a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*Math.min(1,rate)}
function parkLife37(dt,t){
 if(!dt)return
 moveDoors37(dt)
 for(const g of parkPeople37){
  const h=g.hero,p=h.position,i=g.index
  if(!h.visible){g.cooldown-=dt;if(g.cooldown<=0)visitorRoute37(g);continue}
  if(g.mode==='waiting'){
   const d=g.door
   if(!d.owner&&!d.open){d.owner=g;g.mode='returning'}
   continue
  }
  if(g.mode==='opening'||g.mode==='returning'||g.mode==='closing')continue
  if(g.mode==='sit'){
   const friend=parkPeople37[1-i].mode==='sit'
   const talk=friend&&Math.floor(t/2470)%2===i
   g.head.rotation.y=friend?(i?-1:1)*.52+.08*Math.sin(t*.004):0
   g.head.rotation.x=.072*Math.sin(t*(talk?.009:.004))
   g.limbs[1].rotation.x=talk?-.863+.22*Math.sin(t*.009):-.43
   g.limbs[3].elbow.rotation.x=talk?-1.31+.25*Math.sin(t*.007):-.8
   if((g.rest-=dt)<=0)endVisit37(g)
   continue
  }
  if(g.mode==='skate'){
   const omega=i===2?.76:.94,a=g.arc
   const dir=i===2?1:-1,rx=i===2?4.85:3.58,rz=i===2?2.16:1.41
   const x=-10+dir*rx*Math.sin(a),z=25.5-rz*Math.cos(a)
   const near=!s.atHome&&Math.hypot(s.x-x,s.z-z)<1.32
   const dodge=near?(i===2?-.49:.51):0
   g.dodge+=(dodge-g.dodge)*Math.min(1,dt*6)
   p.set(x+dir*g.dodge*Math.sin(a),0,z-g.dodge*Math.cos(a))
   skatePose37(g,Math.atan2(dir*rx*Math.cos(a),rz*Math.sin(a)),a*6,3.8,dir)
   g.arc+=dt*omega
   if(g.arc>=g.laps*Math.PI*2){endVisit37(g)}
   continue
  }
  const [x,z]=g.steps[0],dx=x-p.x,dz=z-p.z,len=Math.hypot(dx,dz),step=dt*(1.34+.074*i)
  h.rotation.y=angle37(h.rotation.y,Math.atan2(dx,dz),dt*8)
  walkPose(g,t,true,Math.min(step,len))
  p.y+=Math.min(.33,Math.max(0,(p.z-33.36)*.38))
  if(g.mode==='walk'&&g.door.owner===g&&p.z<32.94)g.door.owner=null
  if(len>step){p.x+=dx*step/len;p.z+=dz*step/len;continue}
  p.x=x;p.z=z;g.steps.shift()
  if(g.steps.length)continue
  if(g.mode==='exit'||g.mode==='enter'){
   walkPose(g,t,false)
   if(g.mode==='enter'){p.y=.33;g.mode='closing'}
   else g.mode='waiting'
   continue
  }
  if(i<2){
   h.rotation.set(0,Math.PI/2+(i?.23:-.23),0)
   sit(g,true,-.024);g.mode='sit';g.rest=32+Math.random()*7
  }else if(i===4)endVisit37(g)
  else {g.mode="skate";g.laps=3+Math.floor(Math.random()*3);g.arc=g.dodge=0}
 }
}
function parkFrame37(dt,t){
 const near=s.z>7&&s.x<10
 if(near&&play()&&s.x< -6&&s.z>16)for(let i=0;i<finches38.length;i++){
  const bird=finches38[i],phase=t*.004+i*2.7
  bird.rotation.x=.04+.7*Math.max(0,Math.sin(phase*2.7))**4*Math.max(0,Math.cos(phase*.56))
  bird.rotation.y=(i?2.41:.45)+.39*Math.sin(phase*.8)
 }
 if(!admin24.hidePeople&&!parkPeople37.length){
  for(let i=0;i<5;i++)parkPeople37.push(winterVisitor37(i))
  for(let n=0;n<175;n++)parkLife37(.16,t-28000+n*160)
 }
 if(play()&&!admin24.hidePeople){
  parkDelta38+=dt
  if(near||photoMode||parkDelta38>=.1){parkLife37(parkDelta38,t);parkDelta38=0}
 }
 parkGlow37.visible=s.quality!=='ultra'&&near&&skyLight.intensity<1.02
 if(parkGlow37.visible)parkGlow37.intensity=(1.03-skyLight.intensity)*104
 const skating=ice36(s.x,s.z)&&!photoMode
 if(spin37.on!==skating){
  spin37.on=skating
  $('hud').classList.toggle('onIce37',skating)
 }
 if(!skating){
  if(player37)player37.hero.visible=false
  if(!photoMode){glide36.x=glide36.z=glide36.brake=0;spin37.active=false}
  spin37.blend=spin37.lift=0
  return
 }
 // First-person items must not float in front of the follow camera.
 heldKey.visible=sack.visible=picker.visible=false
 const g=player37??=winterVisitor37(5),v=glide36,speed=Math.hypot(v.x,v.z)
 if(!spin37.blend)spin37.theta=s.yaw+Math.PI
 g.hero.visible=true;g.hero.position.set(s.x,0,s.z)
 if(speed>.16)spin37.theta=angle37(spin37.theta,Math.atan2(v.x,v.z),dt*8)
 if(!freeJump.y&&!freeJump.v)spin37.active=false
 const u=Math.min(1,Math.max(0,(4.2-freeJump.v)/8.4))
 const turn=spin37.active?Math.PI*2*u*u*(3-2*u):0
 skatePose37(g,spin37.theta,v.phase,speed,Math.sin(v.phase),freeJump.y,turn)
 spin37.blend=Math.min(1,spin37.blend+dt*4.4)
 const ease=spin37.blend*(2-spin37.blend)
 const pitch=T.MathUtils.clamp(s.pitch,-.82,-.26)
 let r=3.12*ease
 // Keep the lens on the ice side of the floodlights.
 for(const x of [-16.4,-5.24])for(const z of [21.72,29.3]){
  const dx=x-s.x,dz=z-s.z,along=dx*Math.sin(s.yaw)+dz*Math.cos(s.yaw)
  if(along>0&&Math.abs(dx*Math.cos(s.yaw)-dz*Math.sin(s.yaw))<.38)r=Math.min(r,Math.max(1.11,along-.42))
 }
 camera.position.set(s.x+Math.sin(s.yaw)*Math.cos(pitch)*r,1.62-.63*ease+freeJump.y*.42-Math.sin(pitch)*r,s.z+Math.cos(s.yaw)*Math.cos(pitch)*r)
 camera.rotation.set(pitch,s.yaw,0,'YXZ')
 g.hero.visible=ease>.27
 const blocked=parkPeople37.some(g=>{
  if(!g.hero.visible)return false
  const dx=g.hero.position.x-s.x,dz=g.hero.position.z-s.z
  const along=dx*Math.sin(s.yaw)+dz*Math.cos(s.yaw)
  return along>.45&&along<r+.36&&Math.abs(dx*Math.cos(s.yaw)-dz*Math.sin(s.yaw))<.55
 })
 spin37.lift=(spin37.lift||0)+(Number(blocked)-(spin37.lift||0))*Math.min(1,dt*7)
 camera.position.y+=spin37.lift*1.35
 camera.rotation.x-=spin37.lift*.32
}
