'use strict';
s.station??=0;
const stations=['Гаражный джаз','Снег за окном','Дождь по крыше'];
const stationNotes=['Электропиано и бас','Колокольчики и мягкие аккорды','Тихий дождь без музыки'];
let rainBus;
function rainSound(ctx){
 if(rainBus)return;
 const samples=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
 const wave=samples.getChannelData(0);
 let last=0;
 for(let i=0;i<wave.length;i++){
  const noise=Math.random()*2-1;
  last=.94*last+.06*noise;wave[i]=last*1.35+noise*.091
 }
 for(let n=0;n<460;n++){
  const offset=Math.floor(Math.random()*wave.length),freq=450+Math.random()*1800;
  for(let i=0;i<1500&&offset+i<wave.length;i++)wave[offset+i]+=.053*Math.sin(i*freq*6.28/ctx.sampleRate)*Math.exp(-i*.0033)
 }
 const player=ctx.createBufferSource();
 player.buffer=samples;player.loop=true;rainBus=ctx.createGain();rainBus.gain.value=0;
 player.connect(rainBus);rainBus.connect(ctx.destination);player.start()
}
function tune(i){
 s.station=i;barStep=0;nextTone=0;setVolume(s.music||35);
 if(master)radioBeat();openPage(page==='pcApp4'?'pcApp4':'music')
}
function musicPanel(){
 const selected=s.station;
 return '<div class="recordCover album'+selected+'"><div class="vinyl '+(s.music?'spinning':'')+'"></div><strong>'+stations[selected]+'</strong></div>'+
 '<div class="player">'+btn('◀',()=>tune((selected+2)%3),'skip')+btn(s.music?'Ⅱ':'▶',()=>{toggleMusic();openPage(page==='pcApp4'?'pcApp4':'music')},'pause')+btn('▶',()=>tune((selected+1)%3),'skip')+'</div>'+
 stations.map((name,i)=>btn('<b>0'+(i+1)+'</b><span>'+name+'<small>'+stationNotes[i]+'</small></span>'+(selected===i?'♫':''),()=>tune(i),'song'+(selected===i?' playing':''))).join('')+
 '<div class="pills">'+[0,15,35,65].map(v=>btn(v?v+'%':'Выкл.',()=>{setVolume(v);openPage(page==='pcApp4'?'pcApp4':'music')},s.music===v?'chosen':'')).join('')+'</div>'
}
// Hand-drawn miniatures share a rounded tile but use their own palettes and shapes.
const icons9={
 stats:['#131d3c','<rect x="10" y="31" width="8" height="15" rx="3" fill="#61cfeb"/><rect x="24" y="21" width="8" height="25" rx="3" fill="#58edb0"/><rect x="38" y="10" width="8" height="36" rx="3" fill="#d5ff71"/>'],
 bank:['#a4f5c2','<path fill="#123d36" d="M12 12h21q17 0 8 15 13 16-8 18H12z"/><path fill="#a4f5c2" d="m31 15-12 15h8l-3 11 13-16h-9z"/>'],
 store:['#f0ab54','<path fill="#a54e23" d="m8 18 20 9 20-9v21L28 50 8 39z"/><path fill="#f3d09a" d="M8 18 28 7l20 11-20 11z"/><path fill="#d9823c" d="M28 29v21l20-11V18z"/><path fill="white" d="m16 13 5-2 20 11v9l-5 2v-9z"/>'],
 hh:['#da304c','<circle cx="29" cy="21" r="10" fill="#fff"/><path d="M9 49Q8 31 28 31T47 49" fill="#fff"/><circle cx="42" cy="40" r="10" fill="#163959"/><path stroke="#fff" stroke-width="3" d="M42 34v12m-6-6h12"/>'],
 maps:['#abda97','<path fill="#68b8ff" d="M0 10 56 34V51L0 27z"/><path stroke="#fff" stroke-width="7" d="M4 56 41 0M0 41l56 2"/><path fill="#ff513b" d="M28 42Q2 10 28 8q26 2 0 34"/><circle cx="28" cy="20" r="5" fill="#fff"/>'],
 shop:['#5631cb','<path fill="#ffeb7b" d="M9 13h39v6L25 37h22v7H8v-6l23-18H9z"/><circle cx="43" cy="31" r="4" fill="#ff9789"/>'],
 tax:['#2c75e8','<path fill="#fff" d="M12 7h32v42l-8-4-8 4-8-4-8 4z"/><path stroke="#154d99" stroke-width="4" d="M18 16h20m-20 7h16"/><path stroke="#30ba84" stroke-width="4" fill="none" d="m20 33 6 6 11-11"/>'],
 guide:['#fede86','<path fill="#e77922" d="M6 15q12-4 22 2 10-6 22-2v30q-12-5-22 0-10-5-22 0z"/><path fill="#fff" d="M9 11q10-2 18 3v26q-8-5-18-3zM47 11q-10-2-18 3v26q8-5 18-3z"/>'],
 settings:['#ccd1da','<g stroke="#485564" stroke-width="5">'+Array.from({length:12},(_,i)=>'<path d="M28 6v10" transform="rotate('+30*i+' 28 28)"/>').join('')+'</g><circle cx="28" cy="28" r="14" fill="none" stroke="#485564" stroke-width="8"/><circle cx="28" cy="28" r="6" fill="#fff"/>'],
 ads:['#fff','<rect x="9" y="11" width="38" height="30" rx="11" fill="#0484fc"/><path fill="#0484fc" d="m17 37-3 12 16-10"/><circle cx="20" cy="25" r="5" fill="#afffe4"/><circle cx="35" cy="25" r="7" fill="#fbda48"/>'],
 music:['#fa466c','<path fill="#fff" d="M21 15 43 9v28c0 8-14 10-14 2 0-4 4-6 10-6V19l-14 4v17c0 8-14 10-14 3 0-4 5-7 10-7z"/>']
};
icons9.club=['#37269e','<path fill="#ae9aff" d="M0 0h56v14L0 40Z"/><rect x="8" y="12" width="40" height="28" rx="4" fill="#141437" stroke="#fff" stroke-width="2"/><path stroke="#7cf9db" stroke-width="3" fill="none" d="M16 31l6-9 6 8 8-11 5 7M28 40v5m-10 0h20"/>'];
function appIcon([id,name]){
 const [bg,art]=icons9[id];
 return '<span class="duo-icon" style="background:'+bg+'"><svg viewBox="0 0 56 56" aria-hidden="true">'+art+'</svg></span><span>'+name+'</span>'
}
