'use strict';
// Wall-mounted screens stay clear of walkways, decor packs and the salon table.
function makeScreen(parent,x,y,z,yaw,consoleRoom){
 const unit=group(parent,x,y,z);unit.rotation.y=yaw;
 const w=consoleRoom?1.86:2.24,h=w*9/16;
 obj(unit,0x151d27,0,0,0,w+.089,h+.09,.097);
 obj(unit,0x32353e,0,0,-.125,.36,.25,.19);
 const led=strip(unit,0x80e4aa,.05,-h*.5-.023,.052,.04,.01,.012);
 const panel=document.createElement('canvas');panel.width=320;panel.height=180;
 const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace;
 map.generateMipmaps=false;map.minFilter=T.LinearFilter;
 const surface=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
 surface.position.z=.051;unit.add(surface);
 let bar;
 if(consoleRoom){
  obj(unit,0x293449,0,-1.052,.143,1.77,.062,.36);
  obj(unit,0x22283e,.541,-.774,.13,.154,.476,.19);
  for(const j of [-1,1])obj(unit,0xe7eef6,.54+j*.094,-.775,.131,.058,.493,.259).rotation.z=-j*.059;
  bar=strip(unit,0x82cdff,.586,-.775,.232,.014,.453,.011);
  obj(unit,0x151628,-.079,-.976,.125,.861,.082,.158);
  for(let i=0;i<4;i++)obj(unit,[0x548fd6,0xffd072,0x87f5cf,0xda6391][i],-.725,-.996+.047*i,.131,.211,.041,.21)
 }
 unit.traverse(m=>m.castShadow=false);mergeFixed(unit,bar?[surface,bar,led]:[surface],true);
 if(bar)surface.visible=bar.visible=led.visible=false;
 return {unit,map,surface,bar,led,c:panel.getContext('2d'),stamp:-1}
}
const garageTV=makeScreen(rooms[0].inside,-3.47,2.1,-.28,1.48,false);
const gameTV=makeScreen(lounge,1.54,2.13,.37,-1.62,true);
function drawRally(c,t){
 c.fillStyle='#618cdb';c.fillRect(0,0,320,180);
 c.fillStyle='#ffcb73';c.beginPath();c.arc(238,56,34,0,Math.PI*2);c.fill();
 for(let i=0;i<7;i++){
  const x=i*63-30,y=39+15*Math.sin(i*3+.4*t);
  c.fillStyle='#3e527b';c.beginPath();c.moveTo(x-72,97);c.lineTo(x,y);c.lineTo(x+77,97);c.fill()
 }
 const bend=Math.sin(t*.84)*32;
 for(let r=0;r<45;r++){
  const q=(r+1)/45,w=8+q*137,x=160+bend*(1-q)**2,y=90+2*r;
  const stripe=Math.floor(2/q+t*5)%2;
  c.fillStyle=stripe?'#37716d':'#44847a';c.fillRect(0,y,320,2);
  c.fillStyle=stripe?'#fff1c8':'#da5347';c.fillRect(x-w,y,w*2,2);
  c.fillStyle='#27394b';c.fillRect(x-w*.92,y,w*1.84,2);
  if(stripe){c.fillStyle='#dfebde';c.fillRect(x-q*3,y,q*6,2)}
 }
 const x=160+25*Math.sin(t*.87);
 c.fillStyle='#151929';c.fillRect(x-35,135,70,26);
 c.fillStyle='#ff5641';c.fillRect(x-36,132,72,23);c.fillRect(x-26,118,52,16);
 c.fillStyle='#302a48';c.fillRect(x-21,121,42,12);
 c.fillStyle='#fff7bd';c.fillRect(x-31,137,19,6);c.fillRect(x+12,137,19,6);
 c.fillStyle='#ff484d';c.fillRect(9,8,66,21);c.fillStyle='white';c.font='900 14px Arial';c.fillText('RALLY',18,24)
}
function drawArcade(c,t){
 const wave=(t%2),x=24+272*(1-Math.abs(wave-1)),y=90+56*Math.sin(t*2.39);
 c.fillStyle='#161336';c.fillRect(0,0,320,180);
 c.fillStyle='#625596';for(let j=0;j<180;j+=14)c.fillRect(159,j,3,7);
 c.font='900 26px monospace';
 c.fillStyle='#7ef6ff';c.fillRect(14,68+56*Math.sin(Math.round(t/2)*4.78),9,45);c.fillText('04',102,33);
 c.fillStyle='#ff81bd';c.fillRect(298,68+56*Math.sin((Math.floor(t/2)*2+1)*2.39),9,45);c.fillText('03',185,33);
 c.fillStyle='#fff5bd';c.fillRect(x-5,y-5,10,10)
}
let gamer=null,smoker=null;
function loungeGroup(g,t){
 const party=[g,...companions.slice(0,2).filter(p=>p.mode==='playing')];
 const elapsed=20-g.rest,round=Math.floor(elapsed/6.5);
 const next=party[round%party.length];
 smoker=next;
 gamer=s.extras.loungePad?(party.length>1?party[(round+1)%party.length]:elapsed>10?g:null):null;
 if(gamer===smoker)smoker=null;
 hose.visible=!!smoker;
 for(const p of party){
  p.limbs[1].rotation.set(-.53,0,-.12);p.limbs[3].rotation.set(-.53,0,.12);
  for(const i of [1,3])p.limbs[i].elbow.rotation.x=-.8;
  p.hero.rotation.y=(9.72-p.hero.position.x)*.43+.08*Math.sin(t*.002);
 }
 if(party.length>1){
  const n=Math.floor(elapsed/2.63),u=elapsed/2.63-n;
  speaker=party[(n+s.lastLounge)%party.length];
  listener=party[(n+1+s.lastLounge)%party.length];
  gesture=u<.8?Math.sin(u*Math.PI/.8):0
 }else speaker=listener=null;
 if(!smoker)return 0;
 const phase=loungePose(smoker,t,elapsed);return phase
}
const pad=group(scene);
soft(pad,0xe4e8f4,0,0,0,.177,.052,.085);
for(const j of [-1,1]){
 soft(pad,0x26324a,j*.132,-.016,-.046,.055,.053,.106);
 soft(pad,0x384353,j*.057,.046,-.016,.025,.013,.024)
}
soft(pad,0xfe535b,-.115,.039,.025,.014,.012,.014);
pad.traverse(m=>m.castShadow=false);mergeFixed(pad,[],true);pad.visible=false;
function syncScreens(){
 garageTV.unit.visible=!!s.extras.tv;gameTV.unit.visible=!!s.extras.loungePad
}
function nextConsoleGame(){
 if(!s.consoleQueue?.length){
  const pool=Array.from({length:channels.length+1},(_,i)=>i);
  s.consoleQueue=[];
  while(pool.length)s.consoleQueue.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  if(s.consoleQueue[0]===s.loungeGame)[s.consoleQueue[0],s.consoleQueue[1]]=[s.consoleQueue[1],s.consoleQueue[0]]
 }
 s.loungeGame=s.consoleQueue.shift();gameTV.stamp=-1
}
function updateEntertainment(t){
 const on=!!(s.extras.loungePad&&gamer&&guests[2].state==='seated')
 if(on!==gameTV.surface.visible){
  gameTV.surface.visible=gameTV.bar.visible=gameTV.led.visible=on;gameTV.stamp=-1
 }
 const stamp=Math.floor(t/(s.quality==='low'?300:132));
 for(const display of [garageTV,gameTV]){
  if(!display.surface.visible||!display.unit.visible||stamp===display.stamp)continue;
  const gaming=display===gameTV;
  if(display.stamp!==-1&&(Math.abs(s.x-(gaming?10:0))>6||s.z>6))continue;
  display.stamp=stamp;
  if(!gaming)drawRally(display.c,t*.001);
  else if(channels[s.loungeGame]){
   drawChannel(s.loungeGame,t*.001);
   display.c.imageSmoothingEnabled=false;
   display.c.drawImage(channels[s.loungeGame].c.canvas,0,0,320,180)
  }else drawArcade(display.c,t*.001);
  display.map.needsUpdate=true
 }
 const g=gamer;
 pad.visible=on;
 if(!pad.visible)return;
 g.hero.rotation.y=.47;g.body.rotation.y=.42;
 g.limbs[1].rotation.set(-.42,.45,0);g.limbs[3].rotation.set(-.42,-.45,0);
 for(const i of [1,3])g.limbs[i].elbow.rotation.x=-1.24;
 if(g.body.localToWorld){
  g.body.localToWorld(pad.position.set(0,.222,.452));
  pad.rotation.set(-.14,g.hero.rotation.y+g.body.rotation.y,.054*Math.sin(t*.007))
 }
}

// Tiny abstract marks follow the speaking guest's mouth, independent of order prompts.
let speaker=null,listener=null,gesture=0;
const chatter=Array.from({length:4},(_,i)=>{
 const cv=document.createElement('canvas');cv.width=cv.height=64;
 const c=cv.getContext('2d');c.lineCap='round';c.lineJoin='round';
 const paths=[[[11,44],[22,20],[36,41],[51,15]],[[10,31],[22,13],[37,48],[55,28]],[[10,42],[31,22],[38,39],[51,17]],[[7,27],[23,40],[36,17],[53,29]]];
 c.beginPath();paths[i].forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));
 c.lineWidth=13;c.strokeStyle='#352541';c.stroke();c.lineWidth=7;c.strokeStyle=i%2?'#ffcd72':'#fff9ec';c.stroke();
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
 const glyph=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));
 glyph.visible=false;scene.add(glyph);return glyph
});
function mimeConversation(t){
 const active=speaker&&listener&&guests[2].state==='seated'&&gesture>0;
 const dir=active?Math.sign(listener.hero.position.x-speaker.hero.position.x):1;
 if(active){
  speaker.head.rotation.y=dir*.44;listener.head.rotation.y=-dir*.43;
  listener.head.rotation.x=.08+.105*Math.sin(t*.009);
  speaker.head.rotation.z=.055*Math.sin(t*.012);
  if(speaker!==gamer){
   const a=speaker.limbs[3];
   a.rotation.x=-.8-gesture*.28;a.rotation.z=.28+gesture*.68;
   a.elbow.rotation.x=-1.05-.57*Math.sin(t*.013)
  }
  speaker.head.updateWorldMatrix?.(true,false)
 }
 chatter.forEach((glyph,i)=>{
  glyph.visible=!!active;if(!active)return;
  const u=(t*.00137+i/4)%1;
  speaker.head.localToWorld(glyph.position.set(0,-.106,.249));
  glyph.position.x+=dir*(.05+.47*u);glyph.position.y+=u*(.21+.047*i);
  glyph.scale.setScalar(.095+.095*u);glyph.material.opacity=Math.sin(u*Math.PI)*gesture
 })
}
