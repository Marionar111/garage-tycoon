'use strict';
// Test-only controls live for this page session. Persistent effects use normal game saves.
const admin24={tab:0,hidePeople:false,moon:false,weather:'auto',savedPeople:[],message:''};
let fly24=null;
if(testBank)icons9.admin=['#1b243b','<path d="M12 17h32M12 28h32M12 39h32" stroke="#90ecd4" stroke-width="3" stroke-linecap="round"/><g stroke="#192139" stroke-width="2" fill="#ffca70"><circle cx="21" cy="17" r="5"/><circle cx="35" cy="28" r="5"/><circle cx="24" cy="39" r="5"/></g>'];
function adminPanel(){
 if(!testBank)return '';
 const a=admin24,en=s.lang==='en';
 const button=(label,fn,on=false)=>btn(label,()=>{if(testBank&&!s.failed&&page==='admin'&&!play())fn()},on?'picked':'control24');
 const section=(title,body)=>'<article><h3>'+title+'</h3>'+body+'</article>';
 const grid=body=>'<div class="grid24">'+body+'</div>';
 const nav=(en?['World','NPCs','Player']:['Мир','NPC','Игрок']).map((name,i)=>button(name,()=>{a.tab=i;a.message='';openPage('admin');sheet.querySelector('.duo-content')?.scrollTo(0,0)},a.tab===i)).join('');
 let body='';
 if(!a.tab){
  body=section(words('Баланс','Balance')+'　'+rub(s.cash),
   '<div class="line24"><input type="text" inputmode="numeric" id="amount24" aria-label="₽" value="100000">'+button(words('Начислить','Add funds'),adminCash)+'</div>')+
   section(words('День ','Day ')+dayNumber()+'　'+msgTime(s.clock),
   grid(button(words('+1 час','+1 hour'),()=>skipTime(60))+button(words('+1 день','+1 day'),()=>skipTime(1440)))+
   '<div class="line24"><input type="time" id="time24" value="'+msgTime(s.clock)+'">'+button(words('До времени','Skip to'),skipToTime)+'</div>'+
   '<small>'+words('Только вперёд. Налоги и сроки кредита учитываются.','Forward only. Taxes and loans still apply.')+'</small>')+
   section(words('Погода','Weather'),grid(['clear','light','snow','storm'].map((w,i)=>button((en?['Clear','Flurries','Snowfall','Blizzard']:['Ясно','Лёгкий снег','Снегопад','Буран'])[i],()=>adminWeather(w),a.weather===w)).join(''))+button(words('Автосмена','Automatic'),()=>adminWeather('auto'),a.weather==='auto'))
 }else if(a.tab===1){
  const options=(list,fn)=>list.map((p,i)=>'<option value="'+i+'">'+fn(p)+'</option>').join('');
  const call=(id,label,list,fn,action)=>section(label,'<div class="line24"><select id="'+id+'" aria-label="'+label+'">'+options(list,fn)+'</select>'+button(words('Позвать','Call'),()=>action(Number($(id).value)))+'</div>');
  body=section(words('Тротуары','Street'),button(a.hidePeople?words('Вернуть прохожих','Restore pedestrians'):words('Скрыть прохожих','Hide pedestrians'),togglePeople,a.hidePeople))+
   call('pose24',words('Прохожий · 10 с','Pedestrian · 10s'),poseRoster(),p=>p.name,poseGuest)+
   section(words('Встречи','Encounters'),grid(button(words('Виктор','Victor'),summonVictor)+button(words('Соперник в 33','Hoops rival'),summonRival))+
    button(words('Саня · предложить пену','Sanya · offer foam'),()=>{if(s.stage<4||s.foamRun||s.foamOffer?.state==='waiting')return adminNote(words('Проверь детейлинг и чат с Саней','Check detailing and Sanya’s chat'));s.foamAt=s.clock;closePage()}))+
   call('car24',words('Детейлинг','Detailing'),regularCars,p=>p.name,i=>callGuest(0,i))+
   call('nail24',words('Маникюр','Nails'),clients,p=>p[0],i=>callGuest(1,i))+
   call('lounge24',words('Кальянная','Lounge'),loungeRoster,p=>p.name,i=>callGuest(2,i))
 }else{
  body=section(words('Диалоги','Dialogs'),grid(dialogStyles().map((label,i)=>button(label,()=>{s.adminStyle=i;s.dialogStyle=i;adminNote('')},s.dialogStyle===i)).join(''))+button(words('Посмотреть пример','Preview'),()=>startTalk(true)))+
   section(words('Свободная камера','Free camera'),'<small>'+words('Мир на паузе. WASD или стик · Q / E высота · Shift ускорение · P фото · F выход.','Paused world. WASD or stick · Q / E altitude · Shift boost · P photo · F exit.')+'</small>'+button(words('Включить Free Cam','Start Free Cam'),startFlight,true))+
   section(words('Способности','Abilities'),button(words('Лунные прыжки','Moon jumps')+(a.moon?' ✓':''),()=>{a.moon=!a.moon;adminNote('')},a.moon)+button(words('Пополнить все запасы','Refill supplies'),()=>{s.foam=Math.max(s.foam,100);s.polish=Math.max(s.polish,100);s.coals=Math.max(s.coals,100);adminNote(words('Запасы пополнены','Stock restored'))}))+
   section(words('Телепорт','Teleport'),grid([[0,4.7,'Детейлинг','Detailing'],[8,4.8,'Салон','Salon'],[16,4.8,'Батуты','Trampolines'],[26,4.8,'ПК-клуб','PC club'],[-10,1.9,'Площадка','Court'],[0,17,'ПВЗ','Pickup']].map(([x,z,ru,eng])=>button(words(ru,eng),()=>warp24(x,z))).join('')))
 }
 return '<div class="lab24"><header><b>'+words('Админ','Admin')+'</b><span>TEST</span></header><nav>'+nav+'</nav><output aria-live="polite">'+escapeHTML(a.message)+'</output>'+body+'</div>'
}
function adminNote(text){
 if(!testBank)return;
 admin24.message=text;sync();openPage('admin')
}
function adminCash(){
 if(!testBank)return;
 const raw=$('amount24').value.replace(/\s/g,''),amount=Number(raw);
 if(!/^\d+$/.test(raw)||amount<1||!Number.isSafeInteger(amount+s.cash))return adminNote(words('Введи целую сумму в рублях','Enter whole rubles'));
 s.cash+=amount;record('Тестовое пополнение',amount);adminNote('+'+rub(amount))
}
function skipToTime(){
 const input=$('time24').value;
 if(!input)return;
 const [h,m]=input.split(':').map(Number);
 skipTime((h*60+m-Math.floor(s.clock%1440)+1440)%1440||1440)
}
function skipTime(minutes){
 if(!testBank||!(minutes>0&&minutes<=1440))return;
 const target=s.clock+minutes;
 if(s.loan&&s.loan.due<=target&&!confirm(words('Наступит срок кредита. Если денег не хватит, игра закончится. Продолжить?','Your loan will be due. Insufficient funds will end the game. Continue?')))return;
 // Stop at each actual boundary. Don't run thousands of frames or pay idle staff.
 while(s.clock<target){
  const next=Math.min(target,dayNumber()*1440,s.loan&&s.loan.due>s.clock?s.loan.due:Infinity);
  clockTick((next-s.clock)/4);
  if(s.failed)return
 }
 orderTick();if(page==='victory')return;
 adminNote(words('День ','Day ')+dayNumber()+' · '+msgTime(s.clock))
}
function adminWeather(w){
 if(!testBank)return;
 if(w==='storm'&&s.stage<4)return adminNote(words('Сначала открой детейлинг','Open detailing first'));
 admin24.weather=w;flurry.visible=w!=='clear';
 if(w!=='auto'){
  if(s.blizzard&&w!=='storm')weatherChange(1);
  s.raining=w==='snow'||w==='storm';
  if(w==='storm'&&!s.blizzard){s.cover=0;s.blizzard=true}
  snowfall=Number(s.raining);minute=-1
 }
 s.front=s.clock+300;
 adminNote(words('Погода обновлена','Weather updated'))
}
function togglePeople(){
 if(!testBank)return;
 const a=admin24;
 if(!a.hidePeople)a.savedPeople=neighbours.map(g=>g.hero.visible);
 a.hidePeople=!a.hidePeople;
 for(const g of parkPeople37){
  if(a.hidePeople){g.resume38=g.hero.visible;g.hero.visible=false}
  else g.hero.visible=!!g.resume38
 }
 neighbours.forEach((g,i)=>{
  g.hero.visible=!a.hidePeople&&a.savedPeople[i];
  if(a.hidePeople){if(talking.delete(g))g.bubble.sprite.visible=false;g.pauseFor=0;g.met=false}
 });
 adminNote(a.hidePeople?words('Клиенты остаются в игре','Customers remain active'):'')
}
function summonVictor(){
 if(!testBank||!canWarp())return;
 if(!['waiting','helped'].includes(secret.state))return adminNote(words('История Виктора уже завершена','Victor’s story is complete'));
 if(secret.state==='helped'){
  secret.due=dayNumber();stool.visible=false;
  if(stranger.mode!=='approach')setVisitor(true);
  stranger.hero.position.set(1.7,0,4.52)
 }else setVisitor(false);
 warp24(3,4.18,-.21)
}
function summonRival(){
 if(!testBank||!canWarp())return;
 if(s.duel||district.round||shot.mode!=='idle')return adminNote(words('Сначала закончи игру с мячом','Finish the current game'));
 rival.id=Math.floor(Math.random()*challengers.length);placeRival(rival.id);
 rival.state='offer';rival.wait=35;rival.hero.position.set(-10,0,.2);
 warp24(-10,1.85)
}
function callGuest(i,index){
 if(!testBank)return;
 if(s.stage<[4,6,7][i])return adminNote(words('Сначала открой этот бизнес','Open this business first'));
 if(i?guests[i].state:ticket||s.pending||s.firstOffer)return adminNote(words('Сначала заверши текущий заказ','Finish the current order first'));
 if(i===1)s.nextClient=index;
 if(i===2)s.loungeQueue=[index,...(s.loungeQueue||[]).filter(n=>n!==index)];
 arrive(i,index);closePage()
}
function canWarp(){
 if(s.atHome){adminNote(words('Вернись к гаражам на автобусе','Take the bus back first'));return false}
 if(s.duel||lesson.mode==='live'||shot.mode!=='idle'||dig){adminNote(words('Сначала закончи занятие','Finish your activity first'));return false}
 return true
}
function warp24(x,z,yaw=0){
 if(!testBank||!canWarp())return;
 const offsets=[0,.7,-.7,1.4,-1.4,2.1,-2.1];
 const step=offsets.find(d=>valid(x+d,z)&&clearOfPeople(x+d,z));
 if(step==null)return adminNote(words('Место занято','Space occupied'));
 s.x=x+step;s.z=z;s.yaw=yaw;s.pitch=-.17;freeJump.y=freeJump.v=0;closePage()
}
function startFlight(){
 if(!testBank||fly24)return;
 fly24={x:s.x,y:camera.position.y||1.62,z:s.z,yaw:s.yaw,pitch:s.pitch,lift:0};
 closePage();focusDuo.amount=0;
 $('hud').classList.add('flying24');$('flight24').hidden=false;
 for(const mesh of [sack,picker,heldKey,tool,jet,pipe,puff,spade])mesh.visible=false
}
function endFlight(){
 if(!fly24)return;
 fly24=null;releaseMouse();keys.clear();$('flight24').hidden=true;
 $('hud').classList.remove('flying24');lastHint='';needsFrame=true
}
function flightFrame(dt){
 if(player37)player37.hero.visible=false;
 const f=fly24;
 f.yaw+=(down('ArrowLeft')-down('ArrowRight'))*dt*2;
 f.pitch=T.MathUtils.clamp(f.pitch+(down('ArrowUp')-down('ArrowDown'))*dt*1.6,-1.55,1.55);
 const a=down('KeyD')-down('KeyA')+touchInput.x,b=down('KeyS')-down('KeyW')+touchInput.z;
 const v=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?18:6),c=Math.cos(f.yaw),d=Math.sin(f.yaw);
 f.x+=(a*c+b*d)*v;f.z+=(b*c-a*d)*v;
 f.y=T.MathUtils.clamp(f.y+(down('KeyE')+down('Space')-down('KeyQ')+f.lift)*v,.08,65);
 camera.position.set(f.x,f.y,f.z);camera.rotation.set(f.pitch,f.yaw,0,'YXZ');
 if(s.atHome||Math.hypot(f.x-s.x,f.z-s.z)<.35)ultra.draw(camera);else playerView33(camera,scene,false);if(f.shot){f.shot=false;capture25()}
}
if(testBank){
 $('return24').onclick=endFlight;
 $('snap25').innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M2 7h5l2-3h6l2 3h5v13H2Z"/><circle cx="12" cy="13" r="4"/></svg>';
 $('snap25').onclick=()=>{if(fly24)fly24.shot=true};
 for(const [id,delta] of [['ascend24',1],['descend24',-1]]){
  const button=$(id);
  button.onpointerdown=e=>{if(fly24){button.setPointerCapture?.(e.pointerId);fly24.lift=delta}};
  button.onlostpointercapture=button.onpointerup=button.onpointercancel=()=>{if(fly24)fly24.lift=0}
 }
 window.addEventListener('blur',()=>{if(fly24)fly24.lift=0})
}

// A temporary, non-quest actor lets testers inspect a character without replacing a customer.
function poseRoster(){
 return [...drivers,...loungeRoster,...crew.map((g,i)=>({...g.persona,name:['Илья','Ирина','Артур'][i]})),
  {...rider.persona,name:words('Саня','Sanya')},
  {name:words('Виктор','Victor'),shirt:0x77604a,fit:2,style:'hat',beard:true,hat:0x484441},
  ...dancers.map((g,i)=>({...g.persona,name:words('Джампинг ','Jumping ')+(i+1)})),
  ...neighbours.map((g,i)=>({...g.persona,name:words('Прохожий ','Pedestrian ')+(i+1)}))]
}
function poseGuest(index){
 if(!testBank)return;
 const look=poseRoster()[index];
 if(!look)return;
 const spots=[0,.65,-.65,1.35,-1.35,Math.PI];
 const yaw=spots.map(angle=>angle+s.yaw).find(y=>valid(s.x-1.9*Math.sin(y),s.z-1.9*Math.cos(y)));
 if(yaw==null)return adminNote(words('Найди больше места','Find an open spot'));
 if(!admin24.actor){
  admin24.actor=person(0,0x405c86);residents.push(admin24.actor)
 }
 const g=admin24.actor;
 dress(g,look);if(look.child)g.head.scale.setScalar(1.19);
 g.hero.visible=true;g.hero.position.set(s.x-1.9*Math.sin(yaw),0,s.z-1.9*Math.cos(yaw));
 g.hero.rotation.y=yaw;g.left=10;s.yaw=yaw;s.pitch=-.22;
 closePage()
}
function poseTick(dt,t){
 const g=admin24.actor;
 if((g.left-=dt)<=0){g.hero.visible=false;return}
 walkPose(g,t,false);
 if(g.persona.child&&g.left>8.05){g.pauseFor=g.left-8.05;sixSeven(g)}
}

// Sample presented game frames, once per scene rather than once per postprocessing pass.
const fpsMeter = testBank ? createFrameMeter() : null;
function createFrameMeter(){
 const label=document.createElement('span');
 label.id='fpsMeter';
 label.hidden=true;
 label.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 77px);left:14px;z-index:11;pointer-events:none;background:#071527cf;color:#abffd3;border-radius:7px;padding:4px 8px;font:600 12px/1.3 ui-monospace,monospace';
 document.body.append(label);
 let start=0, previous=0, count=0;
 function hide(){
  label.hidden=true;
  previous=0
 }
 function sample(){
  if(s.showFPS===false||!play()||photoMode||document.hidden){
   hide();
   return
  }
  const time=performance.now();
  if(!previous||time-previous>1500){
   label.textContent='— FPS';
   label.hidden=false;
   start=time;
   count=0
  }else{
   count++
  }
  if(time-start>=600){
   label.textContent=Math.round(1000*count/(time-start))+' FPS';
   start=time;
   count=0
  }
  previous=time
 }
 document.addEventListener('visibilitychange',hide);
 return {sample,hide}
}
