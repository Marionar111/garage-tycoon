'use strict';
// Original 16-bar loop. Schedule against the audio clock so frame drops don't change the tempo.
let master,nextTone=0,barStep=0;
const chords=[
 [38,53,57,60,64],[43,53,57,59,62],[36,52,55,59,62],[41,52,55,57,60],
 [35,50,53,57,62],[40,50,56,59,65],[33,48,52,55,59],[45,55,59,60,64]
];
function wakeRadio(){
 if(!s.music||document.hidden)return;
 try{
  audioCtx??=new AudioContext();
  if(!master){
   master=audioCtx.createGain();master.gain.value=0;master.connect(audioCtx.destination);
   setInterval(radioBeat,80)
  }
  if(audioCtx.state==='suspended')audioCtx.resume()
 }catch{}
}
function setVolume(n){s.music=n;syncDanceAudio();wakeRadio();save()}
function toggleMusic(){setVolume(s.music?0:35);toast(s.music?'Музыка включена':'Музыка выключена')}
// Start preloading at the crossing. Only the player passing under the arch switches the mix.
const parkTrack37={source:null,gain:null,buffer:null,loading:false,retry:0,inside:false}
function inPark37(x,z){
 return !s.atHome&&z>15.46&&z<=32.2&&(z<19.56?x> -8.37&&x< -4.25:x>=-19.45&&x<=1.82)
}
function parkMix37(ctx,t,volume){
 const a=parkTrack37,local=location.protocol==='file:'
 const inside=inPark37(s.x,s.z)
 const near=inside||(!s.atHome&&s.x< -3&&s.x> -10&&s.z>10.9&&s.z<16)
 if(near&&volume&&!local&&!a.buffer&&!a.loading&&t>=a.retry){
  a.loading=true
  fetch('park-waltz.mp3').then(r=>{
   if(!r.ok)throw Error('Park audio unavailable')
   return r.arrayBuffer()
  }).then(data=>ctx.decodeAudioData(data)).then(buffer=>{a.buffer=buffer})
    .catch(()=>{a.retry=ctx.currentTime+30}).finally(()=>{a.loading=false})
 }
 if(inside&&volume&&!a.source&&t>=a.retry){
  if(local){
   // Local files cannot be fetched from file:// in most browsers.
   const song=new Audio('park-waltz.mp3')
   song.volume=0;song.loop=true;a.source=song
   song.play().catch(()=>{if(a.source===song){a.source=null;a.retry=ctx.currentTime+5}})
  }else if(a.buffer){
   if(!a.gain){a.gain=ctx.createGain();a.gain.gain.value=0;a.gain.connect(ctx.destination)}
   const src=ctx.createBufferSource()
   src.buffer=a.buffer;src.loop=true;src.connect(a.gain);src.start()
   a.source=src
  }
 }
 const active=!!(inside&&volume&&a.source&&(!local||(!a.source.paused&&a.source.readyState>=2)))
 const level=active?volume*.87:0
 if(a.source){
  if(local)a.source.volume+=(level-a.source.volume)*.29
  else a.gain.gain.setTargetAtTime(level,t,.22)
  if(active)a.fadeUntil=t+1.35
  else if((!inside||!volume)&&t>=(a.fadeUntil||0)){
   if(local)a.source.pause()
   else {a.source.stop();a.source.disconnect()}
   a.source=null
  }
 }
 if(near&&volume)a.releaseAt=t+40
 else if(!a.source&&t>a.releaseAt)a.buffer=null
 a.inside=active
 return active
}
function radioBeat(){
 const t=audioCtx.currentTime,volume=document.hidden||lesson.mode==='live'?0:s.music/100;
 roadAudio(audioCtx,volume);
 bladeAudio37(audioCtx,t,volume);
 districtSounds(audioCtx,t,volume);
 const park=parkMix37(audioCtx,t,volume);
 if(s.station===2&&!park)rainSound(audioCtx);
 rainBus?.gain.setTargetAtTime(s.station===2&&!park?volume*.53:0,t,.17);
 master.gain.setTargetAtTime(s.station===2||park?0:volume,t,.18);
 if(s.station===2||park)return;
 if(!volume)return;
 if(nextTone<t)nextTone=t+.045;
 function noteAt(key,length,gain,delay=0,type='sine'){
  const o=audioCtx.createOscillator(),v=audioCtx.createGain(),start=nextTone+delay;
  o.type=type;o.frequency.value=440*2**((key-69)/12);
  v.gain.setValueAtTime(.0001,start);v.gain.exponentialRampToValueAtTime(gain,start+.043);
  v.gain.exponentialRampToValueAtTime(.0001,start+length);
  o.connect(v);v.connect(master);o.start(start);o.stop(start+length+.02)
 }
 while(nextTone<t+.32){
  const n=barStep%8,bar=Math.floor(barStep/8),c=chords[bar%8];
  if(s.station===1){
   if(!n)for(const step of [0,3,7,10])noteAt([50,55,48,53][bar%4]+step,4,.063,.045*step);
   const v=[74,0,81,79,77,0,0,72,71,74,0,79,0,0,0,0,76,0,79,0,83,81,79,0,77,0,76,72,0,0,0,0][barStep%32];
   if(v){noteAt(v,2.1,.105);noteAt(v+12,1.13,.038,.007);noteAt(v+19,.52,.014,.006)}
   nextTone+=.445;barStep=(barStep+1)%128;continue
  }
  if(!n||n===5){
   c.slice(1).forEach((key,i)=>noteAt(key,n?1.8:3.9,n?.036:.069,i*.022));
   noteAt(c[0]+(n?7:0),2.3,.135,0,'triangle')
  }
  const tone=[[0,0,3,4,0,2,0,1],[0,2,0,0,4,0,0,0],[4,0,0,3,2,0,1,0],[0,0,0,0,2,3,0,0]][bar%4][n];
  if(tone){const key=c[tone]+(bar<8?12:0);noteAt(key,1.74,.07);noteAt(key,1.5,.021,.34)}
  if(n%2===0)noteAt(31,.29,.085);
  nextTone+=n%2?.338:.412;barStep=(barStep+1)%128
 }
}
document.addEventListener('pointerdown',wakeRadio);
document.addEventListener('keydown',wakeRadio);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(parkTrack37.source?.pause){parkTrack37.source.pause();parkTrack37.source=null}save();audioCtx?.suspend?.()}else{needsFrame=true;wakeRadio()}
})

// A soft, filtered tyre sound follows each passing car in stereo.
const roadVoices=[];
function roadAudio(ctx,volume){
 if(!ctx.createStereoPanner)return;
 if(!roadVoices.length){
  const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);
  const channel=buffer.getChannelData(0);
  for(let n=0;n<channel.length;n++)channel[n]=Math.random()*2-1;
  for(const car of traffic){
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner(),gain=ctx.createGain();
   source.buffer=buffer;source.loop=true;filter.type='lowpass';gain.gain.value=0;
   source.connect(filter);filter.connect(gain);gain.connect(pan);pan.connect(ctx.destination);
   source.start(0,Math.random()*2);roadVoices.push({sourceBuffer:buffer,car,filter,gain,pan})
  }
 }
 for(const {car,filter,gain,pan} of roadVoices){
  const dx=car.position.x-s.x,dz=car.position.z-s.z,distance=Math.hypot(dx,dz);
  const speed=Math.min(1,(car.speed||0)/7),proximity=1/(1+distance*distance*.09);
  const stereo=(dx*Math.cos(s.yaw)-dz*Math.sin(s.yaw))/(distance+1);
  pan.pan.setTargetAtTime(stereo,ctx.currentTime,.11);
  filter.frequency.setTargetAtTime(240+930*proximity,ctx.currentTime,.09);
  gain.gain.setTargetAtTime(play()&&!s.atHome?volume*speed*proximity*.18:0,ctx.currentTime,.12)
 }
}

// Generate a heel impact and a softer toe scuff once per surface and foot.
const footfalls=new Map();
let strideLeft=.32,footSide=1;
function groundAt(x,z){
 if(s.atHome)return 'floor';
 if(onCourt(x,z))return 'court';
 if(z>=2.48&&z<=5.52&&drifts.some(a=>a.visible&&a.snowHeight(x-a.position.x,4-z)>.018))return 'snow';
 if(inPark37(x,z))return parkPaving384.some(([a,b,w,d])=>Math.abs(x-a)<=w/2+.065&&Math.abs(z-b)<=d/2+.065)?'paving':'snow';
 if(z<2.43||z>17)return 'floor';
 if(z>5.65&&z<12.02)return 'road';
 if(z>=12.02&&z<12.08&&Math.abs(x-12)>2.5&&Math.abs(x-3)>5)return 'snow';
 if(z>5.28&&z<=5.65&&[-14,-11,-8,-4,4,20,23,26,29].some(a=>Math.abs(x-a)<1.17))return 'snow';
 return 'paving'
}
function stepBuffer(ctx,surface,side){
 const key=surface+side;
 if(footfalls.has(key))return footfalls.get(key);
 const [pitch,impact,grit,tail]={
  paving:[126,.25,.115,.032],snow:[86,.14,.53,.074],road:[111,.24,.31,.043],
  floor:[148,.29,.16,.056],court:[94,.32,.13,.064]
 }[surface];
 const rate=ctx.sampleRate,buffer=ctx.createBuffer(1,Math.floor(rate*.24),rate);
 const samples=buffer.getChannelData(0);
 let low=0,phase=0,crunch=0;
 for(let i=0;i<samples.length;i++){
  const t=i/rate,toe=t-.078,noise=Math.random()*2-1;
  low+=(noise-low)*.33;
  crunch*=.97;
  if(surface==='snow'&&Math.random()<.008)crunch=Math.random();
  phase+=Math.PI*2*pitch*(1+.62*Math.exp(-t*55))/rate;
  const scuff=Math.exp(-t/tail)+(toe>0?.54*(1-Math.exp(-toe*350))*Math.exp(-toe/.033):0);
  const thump=impact*Math.sin(phase)*Math.exp(-t/.037);
  const texture=grit*(low+noise*crunch)*scuff;
  samples[i]=(thump+texture)*Math.min(1,t*500,(samples.length-i)/240)
 }
 footfalls.set(key,buffer);return buffer
}
function walkSound(distance){
 if(!distance||freeJump.y||freeJump.v||bounce.y||bounce.v||lesson.mode==='live'||!play()){
  strideLeft=.32;return
 }
 strideLeft-=distance;
 if(strideLeft>0)return;
 strideLeft+=1.32;
 if(!s.music||document.hidden||audioCtx?.state!=='running')return;
 const ctx=audioCtx,source=ctx.createBufferSource(),gain=ctx.createGain();
 source.buffer=stepBuffer(ctx,groundAt(s.x,s.z),footSide);
 source.playbackRate.value=.965+Math.random()*.07+footSide*.025;
 gain.gain.value=s.music/100*.78;
 source.connect(gain);
 if(ctx.createStereoPanner){
  const pan=ctx.createStereoPanner();pan.pan.value=footSide*.13;
  gain.connect(pan);pan.connect(ctx.destination)
 }else gain.connect(ctx.destination);
 source.start();footSide*=-1
}

// Short spatial cues on the existing audio clock. Reuse the traffic noise buffer.
let nextAmbience=0,lastRoom='',heardCoach=null;
function districtSounds(ctx,t,volume){
 if(!volume||!ctx.createBiquadFilter||!s.stage)return;
 const room=s.atHome?(s.flat.x< -3.48?'bath':'home'):'street';
 function cue(f,end,duration,level,delay=0,noise=false){
  const at=t+delay,g=ctx.createGain(),src=noise?ctx.createBufferSource():ctx.createOscillator();
  const voice=noise?ctx.createBiquadFilter():src;
  if(noise){
   if(!roadVoices.length)return;
   src.buffer=roadVoices[0].sourceBuffer;src.loop=true;
   voice.type='bandpass';voice.Q.value=.82;src.connect(voice)
  }
  voice.frequency.setValueAtTime(f,at);voice.frequency.exponentialRampToValueAtTime(end,at+duration);
  g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(volume*level,at+duration*.15);
  g.gain.exponentialRampToValueAtTime(.00001,at+duration);
  voice.connect(g);g.connect(ctx.destination);src.start(at);src.stop(at+duration+.01)
 }
 if(sequence?.bus){
  if(heardCoach!==sequence){heardCoach=sequence;cue(83,46,2.1,.09);cue(2200,430,.64,.18,1.34,true);cue(1280,380,.45,.16,3.98,true)}
  return
 }
 heardCoach=null;
 if(!play())return;
 if(lastRoom!==room){lastRoom=room;nextAmbience=t+1.3}
 if(t<nextAmbience)return;
 nextAmbience=t+8+Math.random()*12;
 if(room==='bath'){cue(530,1150,.14,.048);cue(900,1580,.11,.015,.1);nextAmbience=t+3+Math.random()*4}
 else if(room==='home'){cue(310,279,.17,.025);cue(343,334,.14,.017,.24)}
 else if(s.clock%1440>400&&s.clock%1440<1100&&Math.random()<.45){
  cue(2130,3410,.13,.017);cue(2430,1700,.23,.012,.16)
 }else cue(365,690,3.3,.14,0,true)
}

// Short overlapping noise grains expire even when the game loses focus.
let skateNoise37,lastStroke37=-1
function bladeAudio37(ctx,t,volume){
 if(!volume||!play()||s.atHome||!ice36(s.x,s.z)||freeJump.y||freeJump.v||!ctx.createBiquadFilter)return
 const v=glide36,speed=Math.hypot(v.x,v.z)
 if(speed<.16)return
 if(!skateNoise37){
  skateNoise37=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
  const data=skateNoise37.getChannelData(0)
  for(let n=0;n<data.length;n++)data[n]=Math.random()*2-1
 }
 function grain(hz,end,level,duration,q){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),amp=ctx.createGain()
  src.buffer=skateNoise37;filter.type='bandpass';filter.Q.value=q
  filter.frequency.setValueAtTime(hz,t);filter.frequency.exponentialRampToValueAtTime(end,t+duration)
  amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(level*volume,t+.022);amp.gain.linearRampToValueAtTime(0,t+duration)
  src.connect(filter);filter.connect(amp);amp.connect(ctx.destination)
  src.start(t,Math.random()*.6,duration)
 }
 const power=Math.min(1,speed/5),stroke=Math.floor(v.phase/Math.PI)
 grain(940+power*1850,740+power*1390,power*.24,.155,1.4)
 if(v.brake>.09)grain(4300,710,.46*v.brake*power,.121,.68)
 else if(stroke!==lastStroke37)grain(1100,3800,.425*power,.166,1.11)
 lastStroke37=stroke
}
