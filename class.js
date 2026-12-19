'use strict';
const bounce={y:0,v:0};
const lesson={mode:'idle',elapsed:0,beat:-1,hits:0,lastHit:-1,muted:false};
const gym=rooms[2].inside,uniforms=[0xca5975,0x469881,0x6979cb,0xe68b3b,0x8e51a6,0xc85739];
function trampoline(x,z,c,r){
 cyl(gym,c,x,.16,z,r,.28);cyl(gym,dark,x,.306,z,r-.094,.02);
 let rim=obj(gym,white,x,.323,z,1,1,1,new T.TorusGeometry(r*.55,.014,5,32));
 rim.rotation.x=Math.PI/2
}
trampoline(0,1.05,gold,.91);
sign(gym,'ТРЕНЕР',0,.52,-.37,1.3,.28,'#feac2c','#171f24');
sign(gym,'ДЖАМПИНГ  40+',0,3,-5.61,4,.65);
const dancers=uniforms.map((c,i)=>{
 let x=1.93*(i%3-1)+(i<3?.46:-.46),z=i<3?-4.32:-2.19;
 trampoline(x,z,c,.87);
 let g=person(16+x,c),hair=[0xbab9af,0x863e2e,0xd7d1c5,0x8e8279,0x5c4337,0xc69762][i];
 g.hero.children[4].visible=false;
 g.hero.children[3].material=mats.get(hair)||new T.MeshStandardMaterial({color:hair});
 g.hero.visible=false;g.hero.scale.set(.88+i%3*.045,.79+i%2*.055,.9);
 obj(g.hero,hair,0,2.035,0,.8,.29,.72);
 obj(g.hero,hair,0,1.82,-.26,.84,.59,.34);
 obj(g.hero,hair,0,2.27,-.23,.22,.21,.23,new T.IcosahedronGeometry(1,1));
 obj(g.hero,c,0,.78,0,.77,.32,.55);
 obj(g.hero,white,0,.691,0,.78,.06,.56);
 for(let j of [-1,1]){
  obj(g.hero,hair,j*.36,1.8,0,.104,.39,.45);
  if(i%2===0)obj(g.hero,0x403448,j*.15,1.69,.314,1,1,1,new T.TorusGeometry(.117,.017,5,16));
  obj(g.hero,0xd69578,j*.216,1.604,.302,.084,.013,.012)
 }
 if(i%2===0)obj(g.hero,dark,0,1.7,.316,.082,.021,.015);
 g.hero.traverse(o=>o.castShadow=false);
 return {...g,px:16+x,pz:z}
});
for(let j of [-1,1]){
 obj(gym,dark,j*3.13,.77,-5.06,.87,1.54,.59);
 for(let h of [.46,1.13])obj(gym,metal,j*3.13,h,-4.75,1,1,1,new T.TorusGeometry(.251,.058,7,18))
}
function onMat(x=s.x,z=s.z){return s.stage>=8&&Math.hypot(x-16,z-1.05)<.9}
let audioCtx;
function drum(beat){
 if(!audioCtx||lesson.muted||audioCtx.state!=='running')return;
 let ctx=audioCtx,t=ctx.currentTime;
 function synth(freq,type,gain,len,fall){
  let o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.value=freq;
  if(fall)o.frequency.exponentialRampToValueAtTime(45,t+.12);
  v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(gain,t+.009);
  v.gain.exponentialRampToValueAtTime(.0001,t+len);
  o.connect(v);v.connect(ctx.destination);o.start(t);o.stop(t+len)
 }
 synth(148,'sine',.22,.31,true);
 synth([110,165,220,165,98,147,196,147][beat%8],'triangle',.13,.36);
 if(beat%2)synth(990,'square',.014,.08);
 synth([440,523,659,784,587,494,392,494][beat%8],'sine',.06,.23)
}
function recruit(){Object.assign(lesson,{mode:'joining',elapsed:0,beat:-1,hits:0});toast('Запись открыта · ждём шесть участниц')}
function startDance(){
 try{audioCtx??=new AudioContext();audioCtx.resume()}catch{toast('Звук недоступен · следи за ритмом на экране')}
 Object.assign(lesson,{mode:'live',elapsed:0,beat:-1,hits:0,lastHit:-1,muted:false});
 s.x=16;s.z=1.28;s.yaw=0;s.pitch=-.12
}
function launch(){
 if(!onMat()||lesson.mode!=='live'||bounce.y||bounce.v)return;
 bounce.v=4.08;
 let beat=Math.round(lesson.elapsed);
 if(Math.abs(lesson.elapsed-beat)<.27&&beat!==lesson.lastHit&&beat<12){lesson.hits++;lesson.lastHit=beat}
}
function classPrompt(){
 if(lesson.mode==='idle')return ['Группа 40+ · 6 мест','Открыть запись',recruit];
 if(lesson.mode==='joining')return ['Сбор группы · '+dancers.filter(d=>d.arrived).length+' из 6'];
 if(lesson.mode==='exit')return ['Группа расходится'];
 if(!onMat())return ['Встань на жёлтый батут тренера у входа'];
 if(lesson.mode==='ready')return ['Все в сборе · 120 ударов/мин','Включить музыку',startDance];
 return ['Ещё '+Math.ceil(12-lesson.elapsed)+' с · В такт '+lesson.hits+'/12  '+(lesson.elapsed%1<.27||lesson.elapsed%1>.73?'● ПРЫЖОК':'○ …'),'Прыгнуть',launch]
}
function tickClass(dt){
 if(lesson.mode==='idle')return;
 if(lesson.mode==='live'&&!onMat())return;
 lesson.elapsed+=dt;
 let t=lesson.elapsed,live=lesson.mode==='live',exit=lesson.mode==='exit';
 if(live){
  if(Math.floor(t*2)!==lesson.beat){lesson.beat=Math.floor(t*2);drum(lesson.beat)}
  bounce.y+=bounce.v*dt-6*dt*dt;bounce.v-=12*dt;
  if(bounce.y<=0)bounce.y=bounce.v=0
 }
 dancers.forEach((g,i)=>{
  let h=g.hero,u=live?1:exit?1-(t-(5-i)*.54)/3.2:(t-i*.64)/3.2;
  h.visible=u>0;g.arrived=u>=1;
  if(!h.visible)return;
  h.rotation.y=exit||g.arrived?0:Math.PI;
  let v=Math.min(1,u),wave=Math.sin(t*Math.PI),pulse=Math.abs(wave);
  h.position.set(g.px,.33*v+(live?.7*pulse:0),6+(g.pz-6)*v);
  h.rotation.z=live?.14*wave:0;
  walkPose(g,t*1000,!g.arrived);
  for(let k of [1,3]){
   g.limbs[k].rotation.z=live?(k===1?-1:1)*(.33+pulse*1.98):0;
   if(live)g.limbs[k].rotation.x=-.64*wave
  }
 });
 if(lesson.mode==='joining'&&dancers.every(g=>g.arrived)){lesson.mode='ready';note('Все шесть участниц в зале. Пора включать музыку!')}
 if(live&&t>=12){
  let hits=Math.min(12,lesson.hits);
  lesson.mode='exit';lesson.elapsed=0;bounce.y=bounce.v=0;
  if(hits>=4)earn(3200+hits*250,'Группа 40+ · '+hits+' попаданий в ритм. Ещё один трек!',3);
  else toast('В такт '+hits+'/12 · нужно хотя бы 4. Собери новую группу.')
 }
 if(exit&&t>=6)lesson.mode='idle'
}
const furniture=[
 ['Кресло для педикюра',4600,1],['Стеллаж лаков',2800,1],
 ['Скамья для отдыха',3600,2],['Шкафчики',5100,2]
];
const pieces=furniture.map(([,cost,room],i)=>{
 const a=group(rooms[room].inside);
 if(i===0){
  obj(a,0xffd5e0,-3,.51,-3.18,1,.65,1);
  obj(a,pink,-3,1.02,-3.64,1,.93,.22);
  for(let j of [-1,1])obj(a,pink,-3+j*.46,.82,-3.1,.135,.38,.99)
 }
 if(i===1){
  for(let k=0;k<3;k++){
   obj(a,white,-1.92,1.36+k*.44,-5.17,2.22,.09,.38);
   for(let j=0;j<7;j++)cyl(a,uniforms[(j+k)%6],-2.8+j*.29,1.52+k*.44,-5.12,.093,.23)
  }
 }
 if(i===2){
  obj(a,0xcb803e,-3.29,.52,.33,.68,.14,2.3);
  for(let j of [-1,1])obj(a,dark,-3.29,.25,.33+j*.91,.42,.52,.1)
 }
 if(i===3)for(let k=0;k<3;k++){
  obj(a,metal,3.44,1,.83-k*.76,.5,2,.73);
  obj(a,gold,3.17,1.32,.83-k*.76,.05,.22,.08)
 }
 return a
});
function syncFurniture(){pieces.forEach((a,i)=>a.visible=!!s.furn[i])}
