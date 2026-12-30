'use strict'
// World space. The street is at z=13, the kiosk and the ice have separate entrances.
const park37=group(scene),parkPeople37=[],obstacles37=[],parkDoors37=[],finches38=[]
const glide36={x:0,z:0,brake:0,phase:0},spin37={active:false,theta:0,blend:0}
let player37,parkGlow37,parkDelta38=0
const rinkPosts384=[]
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
 // Slatted bins beside the benches.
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
 box(oak,-17.58,1.966,19.078,3.8,2.2,.176)
 box(snow,-17.58,3.08,19.08,3.94,.127,.322)
 mural384()
 for(const x of [-18.48,-1.49]){
  const dir=x< -10?1:-1
  edge(x,25.5,.59,3.17)
  box(snow,x-dir*.27,1.026,25.5,.108,.073,3.11)
  for(const z of [24.06,26.94]){
   box(steel,x,.576,z,.089,.336,.066)
   box(steel,x,.75,z,.51,.061,.071)
   box(0xc28753,x,.793,z,.533,.044,.09)
  }
  for(let j=0;j<4;j++)box(oak,x+dir*(j*.12-.17),.47,25.5,.105,.093,3.09)
  for(let j=0;j<3;j++)box(oak,x-dir*.27,.657+j*.141,25.5,.076,.124,3.09)
  for(const z of [24.32,26.68]){box(steel,x,.212,z,.404,.46,.085);box(steel,x-dir*.239,.58,z,.07,.921,.077)}
 }
 for(const x of [-16.4,-5.24])for(const z of [21.72,29.3]){
  edge(x,z,.29,.29)
  const post=group(scene,x,0,z)
  cyl(post,steel,0,2.09,0,.069,4.18)
  cyl(post,steel,0,.32,0,.153,.65)
  mergeFixed(post)
  const paint=new T.MeshStandardMaterial({color:steel,roughness:.72,transparent:true})
  post.traverse(m=>{if(m.isMesh){m.material=paint;m.castShadow=false}})
  rinkPosts384.push({post,paint,x,z})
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
 for(let k=0;k<16;k++){
  const z=19.43+.75*k,h=1.28+.26*Math.cos(k*1.36)
  shrub(0x244d45,-20.3,h*.55,z,.82,h,.78)
  shrub(snow,-20.3,h*1.43,z,.73,.32,.71)
 }
 for(let k=0;k<21;k++){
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
 for(const [x,z,len] of [[-22.68,26.01,15.2],[3.64,27.33,10.96]]){
  for(let n=0;n<len;n+=.88){
   const h=1.76+.29*Math.sin(n*1.4)
   shrub(0x1f4542,x,h*.49,z-len/2+n,.91,h,.91)
   shrub(snow,x,h*1.34,z-len/2+n,.74,.46,.78)
  }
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
 snowman38(-18.78,22.58,.73,1.86,0xe38a21)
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
 // A self-service cocoa window in the blind back wall of unit 19.
 const pine=0x164844,cream=0xffebc7,cherry=0xae3532,brass=0xe6a348
 const stall=group(park37,-11.63,0,19.04)
 const plank=(...args)=>obj(stall,...args)
 edge(-11.63,19.46,4.59,1.02)
 plank(pine,0,1.61,.12,4.54,3.22,.28)
 for(let i=-13;i<=13;i++)plank(i%2?0x2d6057:0x29544f,i*.16,.54,.296,.149,1.08,.094)
 for(const x of [-2.17,2.17]){
  plank(oak,x,1.63,.32,.182,3.26,.24)
  for(const y of [.27,2.41,2.82])plank(brass,x,y,.33,.222,.08,.28)
 }
 plank(steel,0,.139,.41,4.53,.237,.35)
 plank(oak,0,1.022,.565,4.58,.139,.756)
 plank(cream,0,1.084,.57,4.58,.036,.795)
 plank(0x513328,0,1.87,.31,3.97,1.61,.075)
 const honey=new T.MeshBasicMaterial({color:0xffba67})
 for(let i=-3;i<=3;i++){
  const x=i*.548
  plank(white,x,1.644,.36,.509,1.047,.048).material=honey
  plank(white,x,2.396,.36,.509,.36,.048).material=lit
  for(let j=0;j<2;j++)plank(0xfde5b0,x+.12-j*.21,2.39,.394,.021,.235,.011).rotation.z=-.49
 }
 for(const j of [-1,1]){
  const x=j*1.52
  plank(oak,x,1.66,.56,.81,.06,.37)
  for(let i=0;i<4;i++){
   const h=.214+(i%2)*.059
   cyl(stall,[cherry,pine,0x904125,cream][i],x+(i-1.5)*.177,1.691+h/2,.545,.075,h)
   cyl(stall,brass,x+(i-1.5)*.177,1.7+h,.545,.079,.03)
  }
  for(let k=0;k<4;k++){
   cyl(stall,cream,x,1.137+.063*k,.715,.085,.073)
   cyl(stall,cherry,x,1.155+.063*k,.715,.088,.023)
  }
 }
 // Copper urn, tap, a red enamel cup and a little stack of saucers.
 for(const j of [-1,1]){
  plank(steel,.184*j,1.22,.542,.062,.28,.181)
  plank(brass,.319*j,1.563,.528,.174,.059,.067)
  plank(0x573029,.39*j,1.56,.54,.055,.064,.175)
 }
 cyl(stall,brass,0,1.581,.545,.26,.513)
 for(const y of [1.32,1.39,1.776,1.843])cyl(stall,0x90532d,0,y,.545,.278,.043)
 soft(stall,brass,0,1.85,.545,.26,.107,.26)
 cyl(stall,steel,0,1.973,.545,.056,.075)
 plank(steel,0,1.452,.842,.051,.056,.158)
 cyl(stall,steel,0,1.418,.872,.034,.105)
 cyl(stall,cherry,0,1.18,.868,.087,.154)
 cyl(stall,cream,0,1.251,.868,.09,.019)
 cyl(stall,0x552d22,0,1.262,.868,.075,.009)
 obj(stall,cherry,.085,1.18,.868,1,1,1,new T.TorusGeometry(.045,.012,5,12))
 for(let i=0;i<3;i++)plank(cream,0,1.183,.958,.008,.084,.006).rotation.z=i*Math.PI/3
 for(const x of [-.88,.84]){
  for(let i=0;i<4;i++)cyl(stall,cream,x,1.117+i*.024,.652,.147,.019)
  for(let i=0;i<3;i++)soft(stall,0xbb682d,x+.066*Math.sin(i*2),1.236,.652+.066*Math.cos(i*2),.062,.043,.071)
 }
 for(let i=-8;i<=8;i++){
  const x=i*.284,c=i%2?cherry:cream
  plank(c,x,2.8,.59,.285,.087,.998).rotation.x=.29
  plank(c,x,2.558,1.046,.285,.239,.062)
  plank(snow,x,2.89,.59,.285,.104,1.015).rotation.x=.29
  shrub(white,x-11.63,2.374,20.056,.035,.063,.035).material=lit
 }
 for(const x of [-1.4,1.4])plank(steel,x,3.146,.84,.105,.65,.1)
 plank(snow,0,3.61,.92,3.45,.096,.24)
 plank(brass,0,3.255,.92,3.34,.631,.126)
 sign(stall,'ГОРЯЧЕЕ КАКАО',0,3.26,.992,3.253,.546,'#963432','#ffefc2')
 for(const x of [-1.866,1.866])for(let i=0;i<3;i++)plank(cream,x,3.24,.54,.035,.332,.03).rotation.z=i*Math.PI/3
 // One feathered texture for the wisps over the urn and the freshly poured cup.
 const fog=document.createElement('canvas'),ctx=fog.getContext('2d')
 if(ctx.createRadialGradient){
  fog.width=fog.height=64
  const halo=ctx.createRadialGradient(32,32,1,32,32,31)
  halo.addColorStop(0,'#ffffffe6');halo.addColorStop(.55,'#ffffff50');halo.addColorStop(1,'#ffffff00')
  ctx.fillStyle=halo;ctx.fillRect(0,0,64,64)
  const vapor=new T.SpriteMaterial({map:new T.CanvasTexture(fog),opacity:.53,depthWrite:false,transparent:true})
  for(let i=0;i<6;i++){
   const puff=new T.Sprite(vapor)
   puff.visible=false;scene.add(puff);tea384.steam.push(puff)
  }
 }
 tea384.stream=cyl(scene,0x653824,-11.63,1.315,19.912,.012,.102)
 tea384.stream.visible=false
 // A wreath and window trim on the wall across from the counter.
 for(let i=0;i<24;i++){
  const t=i*Math.PI/12
  shrub(i%2?0x286056:0x275347,-1.47+.71*Math.cos(t),2.02+.71*Math.sin(t),22.25,.182,.194,.151)
  if(i%3===0)shrub(i%2?0xffbe5b:0xc73635,-1.47+.71*Math.cos(t),2.02+.71*Math.sin(t),22.39,.085,.087,.085)
 }
 for(let i=0;i<24;i++)box(i%2?pine:0x235751,-2.974+.248*i,1.766,22.214,.239,3.55,.046)
 box(oak,0,.22,22.248,6.06,.44,.091)
 box(snow,0,3.56,22.248,6.1,.105,.151)
 // Overhead festoon lights above the aisle, and shaded lamps by both benches.
 for(const z of [16.76,18.55]){
  for(const x of [-8.7,-3.93])box(steel,x,2.973,z,.055,.178,.098)
  for(let i=0;i<=18;i++){
   const x=-8.7+4.77*i/18,y=3.057-.428*Math.sin(i*Math.PI/18)
   box(steel,x,y,z,.292,.019,.019).rotation.z=-.281*Math.cos(i*Math.PI/18)
   if(i%2===1){
    box(steel,x,y-.057,z,.04,.105,.043)
    shrub(white,x,y-.13,z,.057,.073,.057).material=i%4===1?honey:lit
   }
  }
 }
 for(const x of [-8.7,-3.93]){
  box(steel,x,3.079,17.1,.082,.09,3.32)
  box(snow,x,3.156,17.1,.102,.069,3.32)
  box(steel,x,1.54,18.68,.105,3.08,.108)
 }
 for(const x of [-19.21,-.57]){
  edge(x,25.5,.28,.28)
  pole(steel,x,1.32,25.5,.052,2.64)
  pole(steel,x,.31,25.5,.111,.62)
  pole(brass,x,2.648,25.5,.11,.08)
  pole(white,x,2.897,25.5,.176,.445).material=lit
  for(const y of [2.67,3.12])pole(steel,x,y,25.5,.239,.069)
  for(let i=0;i<4;i++)box(steel,x+.176*Math.cos(i*Math.PI/2),2.9,25.5+.176*Math.sin(i*Math.PI/2),.023,.464,.023)
  obj(park37,snow,x,3.251,25.5,.318,.251,.318,pineCone)
  pole(brass,x,3.389,25.5,.044,.114)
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
 const feeder=group(park37,-18.68,0,28.31)
 edge(-18.68,28.31,.7,.54)
 cyl(feeder,oak,0,.671,0,.061,1.34)
 obj(feeder,oak,0,1.31,0,.548,.051,.77)
 for(const j of [-1,1]){
  obj(feeder,oak,0,1.527,.327*j,.036,.438,.046)
  obj(feeder,0x964938,.17*j,1.811,0,.434,.062,.901).rotation.z=-j*.49
  obj(feeder,snow,.17*j,1.866,0,.45,.07,.921).rotation.z=-j*.49
 }
 for(let i=0;i<14;i++)shrub(0xc69b60,-18.59+.09*Math.sin(i),1.343,28.3+.19*Math.cos(i*5),.016,.009,.012)
 for(const j of [-1,1]){
  const bird=group(scene,-18.51,1.346,28.3+j*.201)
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
 parkGround384()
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
const pathToIce37=[[-17.09,21.11],[-10,21.11],[-10,22.64]]
const promenade37=[[-2.65,30.23],[-2.65,22.94],[-3.55,22.84],[-3.51,22.04],[-3.91,20.78],[-9.14,21.38],[-12.55,21.38],[-13.05,20.48],[-17.66,20.48],[-17.66,30.23]]
function visitorRoute37(g){
 const i=g.index,d=parkDoors37[i%2]
 if(d.owner||d.open)return
 d.owner=g;g.door=d
 g.hero.position.set(d.x,.33,35.086)
 g.hero.rotation.set(0,Math.PI,0);g.mode='opening';g.hero.visible=true
 const approach=d.x===-20?[[-20,32.52],[-17.36,32.52],[-17.36,30.23]]:[[-10,32.52],[-10,30.23],[-17.36,30.23]]
 const outing=i<2?[[-17.36,25.5+(i?-.55:.55)],[-18.43,25.5+(i?-.55:.55)]]:i===4?promenade37:pathToIce37.concat([[-10,i===2?23.34:24.09]])
 g.steps=approach.concat(outing)
 const back=i===2||i===3?[[-10,22.64],[-10,21.72],[-14.14,21.66],[-17.66,20.48]]:i===4?[]:outing.slice(0,-1).reverse()
 g.exitSteps=back.concat([...approach].reverse())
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
  if(g.mode==='cocoa'){
   h.rotation.y=angle37(h.rotation.y,Math.PI,dt*6)
   g.head.rotation.x=.24+.046*Math.cos(t*.003)
   g.limbs[1].rotation.x=-.45-.53*Math.sin(Math.PI*g.rest/3.6)
   g.limbs[1].elbow.rotation.x=-.56
   if((g.rest-=dt)<=0){g.mode='walk';g.head.rotation.x=0}
   continue
  }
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
   // Look ahead and move the two lanes apart, even when someone stops at the gate.
   const future=a+omega*.24
   const gap=Math.hypot(s.x+10-dir*rx*Math.sin(future),s.z-25.5+rz*Math.cos(future))
   const dodge=s.atHome?0:T.MathUtils.clamp((1.68-gap)*1.32,0,1)*(i===2?.37:-.69)
   g.dodge+=(dodge-g.dodge)*Math.min(1,dt*6)
   p.set(x+dir*g.dodge*Math.sin(a),0,z-g.dodge*Math.cos(a))
   const heading=angle37(h.rotation.y,Math.atan2(dir*rx*Math.cos(a),rz*Math.sin(a)),dt*12)
   skatePose37(g,heading,a*6,omega*Math.hypot(rx*Math.cos(a),rz*Math.sin(a)),dir)
   g.arc+=dt*omega
   if(g.arc>=g.laps*Math.PI*2){endVisit37(g)}
   continue
  }
  const [x,z]=g.steps[0],dx=x-p.x,dz=z-p.z,len=Math.hypot(dx,dz),step=dt*(1.34+.074*i)
  h.rotation.y=angle37(h.rotation.y,Math.atan2(dx,dz),dt*8)
  walkPose(g,t,true,Math.min(step,len))
  if(g.mode==='walk'&&g.door.owner===g&&p.z<32.94)g.door.owner=null
  if(len>step){
   p.x+=dx*step/len;p.z+=dz*step/len
   p.y+=Math.min(.33,Math.max(0,(p.z-33.36)*.38))
   continue
  }
  p.x=x;p.z=z;g.steps.shift()
  if(g.steps.length){
   if(i===4&&g.mode==='walk'&&x===-13.05&&Math.hypot(s.x-x,s.z-z)>.86){
    walkPose(g,t,false);g.mode='cocoa';g.rest=3.6
   }
   continue
  }
  if(g.mode==='exit'||g.mode==='enter'){
   walkPose(g,t,false)
   if(g.mode==='enter'){p.y=.33;g.mode='closing'}
   else g.mode='waiting'
   continue
  }
  if(i<2){
   h.rotation.set(0,Math.PI/2+(i?-.23:.23),0)
   sit(g,true,-.024);g.mode='sit';g.rest=32+Math.random()*7
  }else if(i===4)endVisit37(g)
  else {g.mode="skate";g.laps=3+Math.floor(Math.random()*3);g.arc=g.dodge=0}
 }
}
function parkFrame37(dt,t){
 const near=s.z>7&&s.x<10
 if(tea384.stream&&(near||tea384.remaining||tea384.near))steam384(dt,t)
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
 if(!skating&&!photoMode){
  glide36.x=glide36.z=glide36.brake=0;spin37.active=false
 }
 // No tail after a teleport or while taking a photo.
 if(photoMode||!near||Math.abs(s.x+10)>7||Math.abs(s.z-25.5)>5.8){
  spin37.blend=spin37.velocity=0
 }
 if(!skating&&!spin37.blend){
  if(player37)player37.hero.visible=false
  if(spin37.masked)clearPosts384()
 }else followIce384(skating,dt,t)
 // A passer-by can cross the lens, particularly in portrait. Hide just the rig,
 // leaving the visitor's route and ownership of the entrance untouched.
 if(near||spin37.closeVisitor){
  spin37.closeVisitor=false
  for(const g of parkPeople37){
   const p=g.hero.position,eye=camera.position
   const close=g.hero.visible&&eye.y<p.y+1.94&&Math.hypot(eye.x-p.x,eye.z-p.z)<.43
   g.rig.visible=!close;g.shadow.visible=!close&&!g.seat
   if(close)spin37.closeVisitor=true
  }
 }
}

// A critically damped spring keeps its velocity when reversing at the threshold.
// Use the analytic solution so 30, 60 and 120 fps all have the same timing.
function followIce384(skating,dt,t){
 const a=spin37,v=glide36,g=player37??=winterVisitor37(5)
 if(!a.blend){
  a.theta=s.yaw+Math.PI;a.lift=a.velocity=0;a.range=3.24
  a.x=s.x;a.z=s.z
 }
 const target=Number(skating),k=skating?7.2:8.6,decay=Math.exp(-k*dt)
 const delta=a.blend-target,velocity=a.velocity+k*delta
 a.blend=target+(delta+velocity*dt)*decay
 a.velocity=(a.velocity-k*velocity*dt)*decay
 if(Math.abs(target-a.blend)<.001&&Math.abs(a.velocity)<.01){
  a.blend=target;a.velocity=0
 }
 const mix=a.blend
 if(!mix){g.hero.visible=false;clearPosts384();return}
 const speed=Math.hypot(v.x,v.z),stepX=s.x-a.x,stepZ=s.z-a.z,walk=Math.hypot(stepX,stepZ)
 a.x=s.x;a.z=s.z
 g.hero.position.set(s.x,0,s.z)
 if(skating){
  if(speed>.16)a.theta=angle37(a.theta,Math.atan2(v.x,v.z),1-Math.exp(-dt*8))
  if(!freeJump.y&&!freeJump.v)a.active=false
  const u=T.MathUtils.clamp((4.2-freeJump.v)/8.4,0,1)
  skatePose37(g,a.theta,v.phase,speed,Math.sin(v.phase),freeJump.y,a.active?Math.PI*2*u*u*(3-2*u):0)
 }else{
  if(walk>.001)a.theta=angle37(a.theta,Math.atan2(stepX,stepZ),1-Math.exp(-dt*9))
  g.hero.rotation.set(0,a.theta,0)
  g.rig.position.y=freeJump.y;g.rig.rotation.set(0,0,0)
  g.body.rotation.set(0,0,0);g.head.rotation.set(0,0,0)
  for(const leg of [g.limbs[0],g.limbs[2]])leg.rotation.set(0,0,0)
  for(const boot of g.blades)boot.visible=false
  g.shadow.scale.x=1
  walkPose(g,t,walk>.001,walk)
 }
 const dx=Math.sin(s.yaw),dz=Math.cos(s.yaw)
 // Raise the viewing angle near the boards instead of looking through the rail.
 const edge=Math.max(Math.abs(s.x+10)-4.42,Math.abs(s.z-25.5)-1.51)
 const raised=T.MathUtils.clamp(edge/1.26,0,1)
 const pitch=T.MathUtils.clamp(s.pitch,-.82,-.31-.23*raised*raised*(3-2*raised)),tilt=Math.cos(pitch)
 let range=3.24
 // Slide the camera in before the kiosk or a tree reaches the centre of view.
 for(const [x,z,r] of lensStops384){
  const u=x-s.x,w=z-s.z,along=u*dx+w*dz,side=Math.abs(u*dz-w*dx)
  if(along<=0||along>3.24+r||side>r+.75)continue
  const f=T.MathUtils.clamp((side-r)/.75,0,1)
  const safe=Math.max(.08,(along-r)/tilt)
  range=Math.min(range,safe+(3.24-safe)*f*f*(3-2*f))
 }
 a.range=Math.min(range,a.range+(range-a.range)*(1-Math.exp(-dt*5)))
 const r=a.range*mix,back=tilt*r
 // Fade the narrow pole, keeping the luminous fixture and camera in place.
 a.masked=false
 for(const {post,paint,x,z} of rinkPosts384){
  const u=x-s.x,w=z-s.z,along=u*dx+w*dz,side=Math.abs(u*dz-w*dx)
  const mask=T.MathUtils.clamp(Math.min((.59-side)*2.8,(back+.47-along)*2.8,along*3),0,1)
  paint.opacity=1-mask*mask*(3-2*mask)
  post.visible=paint.opacity>.01
  if(mask>0)a.masked=true
 }
 let blocked=0
 for(const visitor of parkPeople37){
  if(!visitor.hero.visible)continue
  const p=visitor.hero.position,u=p.x-s.x,w=p.z-s.z
  const along=u*dx+w*dz,side=Math.abs(u*dz-w*dx)
  blocked=Math.max(blocked,Math.min(1,along*2,(back+.7-along)*2,(.94-side)*2.1))
 }
 a.lift+=(blocked-a.lift)*(1-Math.exp(-dt*6))
 const y=camera.position.y
 camera.position.set(s.x+dx*back,y+(.99+freeJump.y*.42-y+a.lift*1.16)*mix-Math.sin(pitch)*r,s.z+dz*back)
 camera.rotation.set(s.pitch+(pitch-s.pitch-a.lift*.29)*mix*mix*(3-2*mix),s.yaw,0,'YXZ')
 if(skating||mix>.08)heldKey.visible=sack.visible=picker.visible=false
 const opacity=T.MathUtils.clamp((r-.4)/.94,0,1)
 skaterFade384(g,opacity*opacity*(3-2*opacity))
}
function clearPosts384(){
 for(const {post,paint} of rinkPosts384){post.visible=true;paint.opacity=1}
 spin37.masked=false
}
const lensStops384=[
 [-18.95,23.38,.22],[-18.95,27.61,.22],[-19.04,21.46,.86],[-19.1,29,.63],
 [-10,19.75,.65],[-9.5,19.75,.65],[-11,19.75,.65],[-12,19.75,.65],[-13,19.75,.65],[-13.67,19.75,.65],[-14.28,19.7,.76],[-15.71,19.58,.5],[-5,32.35,.8],[-13.65,32.54,1]]
function skaterFade384(g,alpha){
 g.hero.visible=alpha>0
 if(g.fade384===alpha)return
 // People share opaque materials. Only the local player's meshes can fade.
 if(!g.parts384){
  const clones=new Map()
  g.parts384=[]
  g.hero.traverse(m=>{
   if(!m.isMesh)return
   const mat=m.material
   if(!clones.has(mat)){
    const fade=mat.clone()
    // Dither opaque parts so the face and inner garments cannot show through the coat.
    if(!mat.transparent)fade.alphaHash=true
    clones.set(mat,fade)
   }
   g.parts384.push([m,mat,clones.get(mat)])
  })
 }
 for(const [m,mat,fade] of g.parts384){
  fade.opacity=mat.opacity*alpha
  m.material=alpha===1?mat:fade
 }
 g.fade384=alpha
}

const parkPaving384=[
  [-6.31,18,4.09,5.63],[-10,20.78,16.46,1.66],[-10,30.23,16.36,1.72],
  [-17.36,26.61,1.58,12.71],[-2.65,26.48,1.58,8.35],[-3.83,21.88,1.13,2.4],
  [-10,21.8,2.53,1.56],[-10,32.23,1.84,3.8],[-18.69,32.52,4.32,1.68],[-20,33.45,1.76,1.29],
  [-18.41,25.5,1.16,3.38],[-1.59,25.5,1.08,3.38]
 ]
// Bake the snow, paving, footprints and contact shadows once in world coordinates.
// A continuous surface also removes the seams where the old path slabs overlapped.
function parkGround384(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 if(!c.createRadialGradient)return
 const x0=-21.5,z0=15.28,w=24.5,d=20.72
 canvas.width=1536;canvas.height=1280
 c.scale(canvas.width/w,canvas.height/d);c.translate(-x0,-z0)
 let seed=1209
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const rect=(color,x,z,w,d)=>{c.fillStyle=color;c.fillRect(x-w/2,z-d/2,w,d)}
 function shade(x,z,rx,rz,a){
  c.save();c.translate(x,z);c.scale(rx,rz)
  const g=c.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,'rgba(44,69,101,'+a+')');g.addColorStop(1,'rgba(44,69,101,0)')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 rect('#eaf3ff',-10,25,28,23)
 for(let i=0;i<320;i++)shade(x0+w*rand(),z0+d*rand(),.22+rand(),.19+rand(),rand()*.1)
 const paths=parkPaving384
 for(const [x,z,b,h] of paths){
  rect('#b3c4d2',x,z,b+.19,h+.19)
  rect('#ebeff1',x,z,b+.125,h+.125)
 }
 c.save();c.beginPath()
 for(const [x,z,b,h] of paths)c.rect(x-b/2,z-h/2,b,h)
 c.clip()
 rect('#97a3ad',-10,25,28,23)
 for(let j=0;j<52;j++)for(let i=0;i<33;i++){
  const x=-21.31+i*.808+(j%2)*.404,z=15.39+j*.416,k=Math.floor(rand()*16)
  rect('rgb('+(177+k)+','+(187+k)+','+(192+k)+')',x,z,.793,.4)
  rect('#ffffff3d',x,z-.186,.774,.016)
 }
 for(let i=0;i<800;i++)shade(x0+w*rand(),z0+d*rand(),.4,.4,rand()*.12)
 for(let i=0;i<42;i++){
  const x=-8.26+i*.095
  rect(i%2?'#809298':'#81949c',x,15.53,.08,.28)
 }
 // Inlaid brass chevrons from the entrance to the mat.
 for(const [x,z,a] of [[-6.3,17,0],[-6.3,18.55,0],[-6.55,20.67,1.36],[-8.26,20.78,1.57],[-9.95,20.88,.18]]){
  c.save();c.translate(x,z);c.rotate(a)
  c.beginPath();c.arc(0,0,.24,0,Math.PI*2);c.fillStyle='#426069';c.fill()
  c.strokeStyle='#ffcb73';c.lineWidth=.043
  c.beginPath();c.moveTo(-.12,-.05);c.lineTo(0,.075);c.lineTo(.12,-.05);c.stroke()
  c.restore()
 }
 c.restore()
 for(const [x,z,b,h] of [[-10,22.07,2.45,.88],[-10,33.29,1.76,.41],[-20,33.29,1.76,.41]]){
  rect('#27444e',x,z,b,h)
  for(let i=-b/2+.06;i<b/2;i+=.085)rect('#476269',x+i,z,.036,h-.07)
 }
 for(let i=0;i<18000;i++){
  rect(i%2?'#fff5':'#668cb31a',x0+w*rand(),z0+d*rand(),.017+rand()*.033,.022)
 }
 for(const [x,z,angle,n] of [[-8.6,30.34,1,6],[-11.26,30.04,1.98,7],[-2.83,30.11,-.68,6],[-17.42,30.34,-2.14,6],[-16.85,27.29,2.41,6],[-4.7,30.42,1.67,6],[-7.66,20.33,.81,4]]){
  for(let i=0;i<n;i++){
   const a=angle+Math.sin(i*.88)*.15
   c.save();c.translate(x+.32*i*Math.cos(a),z+.32*i*Math.sin(a));c.rotate(a)
   c.translate(0,i%2?.103:-.103);c.rotate(i%2?.18:-.18)
   for(let j=0;j<2;j++){
    c.fillStyle=j?'#7893b468':'#ffffffae'
    for(const [u,r] of [[.046,.072],[-.062,.026]]){
     c.beginPath();c.ellipse(u,.016*j,r,.048,0,0,Math.PI*2);c.fill()
    }
   }
   c.restore()
  }
 }
 for(const [x,z,b,h] of obstacles37)shade(x,z,b*1.6,h*1.43,.58)
 for(const x of [-16,-4])for(let i=0;i<26;i++)shade(x,22.53+i*.237,.49,.59,.22)
 for(const z of [22.5,28.5])for(let i=0;i<=49;i++){
  const x=-16+i*.245
  if(z>25||Math.abs(x+10)>1.3)shade(x,z,.51,.49,.21)
 }
 for(let i=0;i<29;i++)shade(-19.89,19.65+i*.41,.76,.98,.18)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const floor=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map,roughness:.92}))
 floor.rotation.x=-Math.PI/2;floor.position.set(x0+w/2,.006,z0+d/2)
 floor.receiveShadow=true;park37.add(floor)
}

const tea384={steam:[],stream:null,remaining:0,next:0}
function cocoa384(x,z){
 if(Math.abs(x+11.63)>1.05||z<20.1||z>21.16||Math.cos(s.yaw)<.35)return
 if(tea384.remaining>4)return [words('Наливаем какао…','Pouring cocoa…')]
 if(tea384.remaining>0)return [tea384.line]
 return [words('Самовар у катка · бесплатно','Rink cocoa bar · free'),words('Налить какао','Pour cocoa'),()=>{
  if(tea384.remaining>0)return
  const lines=[
   words('Надпись на кружке «Тормози до бортика»','On the mug “Brake before the boards”'),
   words('Надпись на кружке «Падать лучше в сугроб»','On the mug “Aim for the snowbank”'),
   words('Надпись на кружке «Я тут ради какао»','On the mug “I came for the cocoa”'),
   words('Надпись на кружке «Лёд тронулся. А ты?»','On the mug “Break the ice. Keep the mug.”')
  ]
  tea384.line=lines[tea384.next++%lines.length];tea384.remaining=5.2
 }]
}
function steam384(dt,t){
 const a=tea384
 if(a.remaining>0)a.remaining=Math.max(0,a.remaining-dt)
 a.stream.visible=a.remaining>4
 const near=a.near=Math.abs(s.x+11.63)<8&&Math.abs(s.z-20)<8
 for(let i=0;i<a.steam.length;i++){
  const p=a.steam[i]
  p.visible=near&&(i<3||a.remaining>0)
  if(!p.visible)continue
  const u=(t*.00081+i/3)%1,r=(i<3?.246:.134)*Math.sin(u*Math.PI)
  p.position.set(-11.63+u*(.154+.086*Math.sin(i+t*.004)),(i<3?2:1.267)+u*.46,i<3?19.585:19.95)
  p.scale.set(r,r*1.78,1)
 }
}

// A painted skate poster on the west wall, outside the orbit of the chase camera.
function mural384(){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 if(!c.createRadialGradient)return
 canvas.width=1024;canvas.height=576
 const blue='#163e4d',paper='#fff1ca',red='#c13d34',gold='#ffd77d'
 function poly(color,pts){
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y)
  c.closePath();c.fillStyle=color;c.fill()
 }
 function line(color,w,...pts){
  c.lineWidth=w;c.strokeStyle=color;c.beginPath();for(const [x,y] of pts)c.lineTo(x,y)
  c.stroke()
 }
 function draw(){
  c.fillStyle=blue;c.fillRect(0,0,1024,576);c.lineJoin=c.lineCap='round'
  poly('#266065',[[0,334],[386,203],[690,157],[1024,134],[1024,576],[0,576]])
  c.fillStyle='#ffb555';c.beginPath();c.arc(765,230,182,0,Math.PI*2);c.fill()
  for(let n=0;n<73;n++){
   const x=34+n*233%944,y=38+n*97%426
   c.fillStyle='#fff7d982';c.fillRect(x,y,3+n%5,3+n%5)
  }
  for(const [x,y,r] of [[86,92,32],[497,108,23],[928,61,17],[556,197,17],[90,503,15]]){
   for(let i=0;i<3;i++){
    const dx=Math.cos(i*Math.PI/3)*r,dy=Math.sin(i*Math.PI/3)*r
    line(paper,5,[x-dx,y-dy],[x+dx,y+dy])
   }
  }
  for(const [x,y,h] of [[475,482,139],[552,462,193],[974,407,209],[922,381,128]]){
   for(let i=0;i<3;i++)poly(blue,[[x-h*.23,y-i*.22*h],[x,y-(.61+i*.22)*h],[x+h*.23,y-i*.22*h]])
  }
  poly('#a3d8d1',[[0,476],[1024,364],[1024,576],[0,576]])
  poly('#fbefd4',[[0,565],[1024,393],[1024,434],[0,575]])
  c.save();c.translate(723,252);c.rotate(-.16)
  line(blue,22,[-105,74],[-105,142]);line(blue,22,[107,82],[107,142])
  line(blue,16,[-178,126],[-153,142],[155,142],[184,123],[188,107])
  line(paper,5,[-149,144],[152,144])
  poly(blue,[[-162,-145],[0,-145],[30,-30],[90,15],[153,31],[176,64],[161,99],[-173,99]])
  poly(paper,[[-154,-137],[-7,-137],[19,-22],[86,23],[149,41],[163,66],[152,82],[-161,82]])
  poly(red,[[-163,-156],[0,-156],[7,-109],[-159,-109]])
  poly(red,[[-159,3],[-122,20],[-90,82],[-161,82]])
  for(let i=0;i<4;i++)line(blue,9,[-38+5*i,-80+22*i],[6+5*i,-87+22*i])
  for(let i=0;i<3;i++)line(blue,9,[1+i*23,26+i*13],[27+i*23,-6+i*13])
  c.restore()
  c.textAlign='center';c.fillStyle=gold;c.font='bold 34px Arial';c.fillText(s.lang==='en'?'WINTER PARK':'ЗИМНИЙ ПАРК',282,121,322)
  c.fillStyle=paper;c.font='900 131px Arial';c.fillText(tr('КАТОК'),278,267,448)
  poly(red,[[48,299],[492,299],[492,385],[48,385]])
  c.font='bold 43px Arial';c.fillStyle=paper;c.fillText(tr('Вход свободный').toUpperCase(),270,357,402)
  c.lineWidth=7;c.strokeStyle=paper;c.strokeRect(17,17,990,542)
 }
 draw()
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 signs.push(()=>{draw();map.needsUpdate=true})
 const art=new T.Mesh(new T.PlaneGeometry(3.63,2.04),new T.MeshBasicMaterial({map}))
 art.position.set(-17.58,1.966,19.176);park37.add(art)
}
