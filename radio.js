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
function radioBeat(){
 const t=audioCtx.currentTime,volume=document.hidden||lesson.mode==='live'?0:s.music/100;
 if(s.station===2)rainSound(audioCtx);
 rainBus?.gain.setTargetAtTime(s.station===2?volume*.53:0,t,.17);
 master.gain.setTargetAtTime(s.station===2?0:volume,t,.18);
 if(s.station===2)return;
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
 if(document.hidden){save();audioCtx?.suspend?.()}else{needsFrame=true;wakeRadio()}
})
