'use strict';
// Keep the extra buffers out of the three lighter presets.
const ultra = (() => {
 let pipeline = null;
 let scale = 1, elapsed = 0, samples = 0, last = 0;
 const sceneSize = new T.Vector2();
 const normalShadow = coarsePointer ? 1024 : 2048;

 // The two ceiling fixtures reflect in each tiled floor in room coordinates.
 const originalFloor = rooms[0].floor.material;
 const originalLamp = rooms[0].lights[0].material;
 let tile, lamp;
 function interiors(enabled){
  if(enabled && !tile){
   lamp = new T.MeshBasicMaterial({color:0xfffbe6});
   tile = new T.MeshStandardMaterial({color:0xb6b8bf,roughness:.43});
   tile.onBeforeCompile = shader=>{
    shader.vertexShader = 'varying vec3 floorPoint;\n'+shader.vertexShader.replace(
     '#include <begin_vertex>',
     '#include <begin_vertex>\n floorPoint = position * vec3(8.,.18,8.);'
    );
    shader.fragmentShader = 'varying vec3 floorPoint;\n'+shader.fragmentShader.replace(
     '#include <opaque_fragment>',`
      vec2 uvTile=floorPoint.xz*1.5;
      vec2 edge=min(fract(uvTile),1.-fract(uvTile));
      vec2 grout=smoothstep(vec2(.003),vec2(.004)+fwidth(uvTile),edge);
      float noiseTile=fract(sin(dot(floor(uvTile),vec2(12.,73.)))*4375.);
      outgoingLight*=mix(.60,.95+.09*noiseTile,grout.x*grout.y);
      // Soft contact at the back wall and along the closed sides.
      vec2 skirting=vec2(3.82-abs(floorPoint.x),3.76+floorPoint.z);
      outgoingLight*=.66+.34*smoothstep(0.,.49,min(skirting.x,skirting.y));
      vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec2 ceiling=floorPoint.xz+reflected.xz*4.12/max(reflected.y,.01);
      vec2 box=max(abs(vec2(abs(ceiling.x)-2.,ceiling.y))-vec2(.12,1.98),0.);
      float dist=length(box)+.05*noiseTile;
      outgoingLight+=vec3(.39,.42,.48)*(.72*exp(-dist*8.)+.22*exp(-dist*1.3));
      #include <opaque_fragment>`
    );
   };
  }
  for(const room of rooms){
   room.floor.material=enabled ? tile : originalFloor;
   for(const light of room.lights) light.material=enabled ? lamp : originalLamp;
  }
 }

 // The pickup counter is enclosed and needs a local interior light.
 let nightRig;
 function makeNightRig(){
  const rig=new T.PointLight(0x9271ff,0,5.6)
  rig.position.set(0,2.45,16.9);scene.add(rig)
  return rig
 }
 function nightLighting(){
  wetness.value=1-T.MathUtils.smoothstep(skyLight.intensity,.43,1.23)
  if(skyLight.intensity>=1.16){
   if(nightRig)nightRig.visible=false;
   return;
  }
  nightRig??=makeNightRig();
  const amount=1-T.MathUtils.smoothstep(skyLight.intensity,.41,1.16);
  nightRig.intensity=9*amount;
  nightRig.visible=amount>.005
 }

 const dryRoad=asphalt.material,wetness={value:0}
 let winterRoad=null
 function winterGrade(on){
  if(on&&!winterRoad&&dryRoad.clone){
   winterRoad=dryRoad.clone()
   winterRoad.roughness=.54
   winterRoad.onBeforeCompile=shader=>{
    shader.uniforms.streetNight=wetness
    shader.vertexShader='varying vec3 streetAt;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstreetAt=(modelMatrix*vec4(position,1.)).xyz;')
    shader.fragmentShader='varying vec3 streetAt;\nuniform float streetNight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
     float grain=texture2D(map,vMapUv*1.35).r;
     vec3 V=normalize(streetAt-cameraPosition);
     float fres=pow(1.-abs(V.y),3.);
     vec3 sheen=vec3(.11,.18,.27)*fres*(1.-streetNight*.72);
     float tracks=abs(abs(streetAt.z-8.75)-1.5);
     float tire=1.-smoothstep(.10,.29,abs(tracks-.81));
     outgoingLight*=1.-.14*tire;
     sheen*=.88+.34*tire;
     if(streetNight>.01){
     for(int i=0;i<4;i++){
      float x=i==0?-14.:(i==1?-5.:(i==2?21.:30.));
      vec3 lamp=vec3(x,4.46,6.8);
      vec3 reflected=normalize(lamp-streetAt);
      float streak=pow(max(0.,dot(reflect(V,vec3(0.,1.,0.)),reflected)),46.);
      float falloff=1.-smoothstep(1.,9.,length(lamp.xz-streetAt.xz));
      sheen+=vec3(1.,.51,.18)*streetNight*falloff*streak*.56;
     }
     }
     outgoingLight+=sheen*clamp(grain*13.-.34,.04,1.);
     #include <opaque_fragment>`)
   }
  }
  asphalt.material=on&&winterRoad?winterRoad:dryRoad
  skyUniforms.ultraSky.value=on?1:0
  sun.color?.setHex?.(on?0xffd29b:0xffe1b4)
  skyLight.color?.setHex?.(on?0xcbdfff:0xfffaff)
  skyLight.groundColor?.setHex?.(on?0x9ca5c3:0xb5b7df)
 }

 function configure(){
  const enabled = s.quality === 'ultra';
  const detailed=enabled||s.quality==='high'
  interiors(detailed);winterGrade(detailed)
  if(asphalt.material.map)asphalt.material.map.anisotropy=enabled?8:detailed?4:1
  if(detailed)wetness.value=1-T.MathUtils.smoothstep(skyLight.intensity,.43,1.23)
  // Raise the broad fill above the ceiling so there is no phantom fixture in its centre.
  for(const light of bulbs){
   light.position.y=enabled?4.7:3;
   light.intensity=enabled?10:19-10*T.MathUtils.clamp((skyLight.intensity-.41)/.88,0,1)
  }
  if(nightRig && !enabled)nightRig.visible=false;
  const size = enabled ? Math.min(renderer.capabilities.maxTextureSize,coarsePointer ? 2048 : 3072) : normalShadow;
  if(sun.shadow.mapSize.x !== size){
   sun.shadow.map?.dispose();
   sun.shadow.map = null;
   sun.shadow.mapSize.set(size,size);
   renderer.shadowMap.needsUpdate = true;
  }
  if(!enabled && pipeline){
   pipeline.dispose();
   pipeline = null;
  }
  mobileScale34=scale=1;
  last = elapsed = samples = 0;
 }

 function pixelRatio(){
  const budget = coarsePointer ? 2400000 : 5100000;
  const limit = Math.sqrt(budget / (innerWidth * innerHeight));
  return Math.min(limit, Math.max(1.25,devicePixelRatio), 2.25,
   renderer.capabilities.maxTextureSize / Math.max(innerWidth,innerHeight)) * scale;
 }

 function adapt(){
  const now = performance.now();
  const interval = now - last;
  last = now;
  if(interval > 180 || interval <= 0){
   elapsed = samples = 0;
   return;
  }
  elapsed += interval;
  samples++;
  if(elapsed < 2500) return;
  const average = elapsed / samples;
  if(s.quality!=='ultra'){
   // Tune only the drawing buffer. HUD and input stay at native resolution.
   const ratio=average>39?Math.max(.78,mobileScale34-.08):average<24?Math.min(1,mobileScale34+.04):mobileScale34;
   if(Math.abs(ratio-mobileScale34)>.01){mobileScale34=ratio;resize()}
   elapsed=samples=0;return
  }
  const next = average > 31 ? Math.max(.7,scale-.1) : average < 18 ? Math.min(1,scale+.05) : scale;
  samples = elapsed = 0;
  if(Math.abs(next-scale) > .01){
   scale = next;
   resize();
  }
 }

 function createPipeline(){
  const color = new T.WebGLRenderTarget(1,1);
  color.depthTexture = new T.DepthTexture(1,1,T.UnsignedIntType);
  const glow = new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const screen = new T.Scene();
  const ortho = new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms = {
   frameMap:{value:color.texture},depthMap:{value:color.depthTexture},glowMap:{value:glow.texture},
   viewToWorld:{value:null},projectionScale:{value:new T.Vector2()},exterior:{value:0},clubOpen:{value:0},
   nightMix:{value:0},pixel:{value:new T.Vector2()},clipRange:{value:new T.Vector2()}
  };
  function pass(body){
   return new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
     varying vec2 coord;
     uniform sampler2D frameMap,depthMap,glowMap;
     uniform vec2 pixel,clipRange; uniform float nightMix;
     ${body}`
   });
  }
  // Prefilter highlights at quarter resolution so small bulbs have a soft halo.
  const highlights = pass(`
   void main(){
    vec3 sum=vec3(0.);
    for(int y=0;y<2;y++)for(int x=0;x<2;x++){
     vec3 c=texture2D(frameMap,coord+(vec2(float(x),float(y))*2.-1.)*pixel).rgb;
     sum+=c*smoothstep(mix(.69,.49,nightMix),.98,max(c.r,max(c.g,c.b)));
    }
    gl_FragColor=vec4(sum*.25,1.);
   }`);
  const finish = pass(`
   // Light the surface at the depth sample, not a floating plane over the street.
   uniform mat4 viewToWorld;
   uniform vec2 projectionScale;
   uniform float exterior,clubOpen;
   vec3 diffuse38(vec3 beam,vec3 n,vec3 tint,float spread){
    float r2=dot(beam,beam);
    float incidence=max(dot(n,beam)*inversesqrt(max(r2,.001)),0.);
    return tint*(incidence/(1.+r2*spread));
   }
   vec3 district38(vec3 p,vec3 n){
    vec3 fill=vec3(0.);
    if(p.y>8.||p.y<-.3)return fill;
    if(p.z>=-6.&&p.z<2.6&&p.x>=-4.&&p.x<20.&&p.y<4.31){
     float local=p.x-8.*floor(p.x/8.+.5);
     for(int j=0;j<2;j++){
      vec3 beam=vec3((j==0?-2.:2.)-local,4.125-p.y,clamp(p.z,-3.98,-.02)-p.z);
      fill+=diffuse38(beam,n,vec3(1.,.96,.79),.31)*1.6*(1.-smoothstep(1.7,2.6,p.z));
     }
    }
    if(p.z>-.6&&p.z<7.7&&p.x> -5.8&&p.x<21.8){
     // Integrate three adjacent bulbs on the real drooping cable.
     float x=8.*clamp(floor(p.x/8.+.5),0.,2.);
     vec3 strand=vec3(0.);
     float nearest=floor((p.x-x)/.31+.5);
     for(int i=-1;i<2;i++){
      float k=nearest+float(i);
      if(abs(k)>12.)continue;
      float wave=sin(k*.261799);
      vec3 beam=vec3(x+k*.31,4.23-.27*wave*wave,2.24)-p;
      float id=mod(k+x*.125,4.);
      vec3 tint=id<.5?vec3(1.,.51,.12):id<1.5?vec3(1.,.15,.22):id<2.5?vec3(.17,.8,1.):vec3(.83,.64,1.);
      strand+=diffuse38(beam,n,tint,6.)*.95;
     }
     fill+=strand*(1.-smoothstep(1.7,2.8,abs(p.z-2.24)));
    }
    if(p.z>1.&&p.z<14.){
     float x=p.x< -9.5?-14.:p.x<8.?-5.:p.x<25.5?21.:30.;
     vec3 beam=vec3(x,4.44,6.8)-p;
     float cone=smoothstep(.39,.92,dot(normalize(beam),vec3(0.,.97,-.24)));
     fill+=diffuse38(beam,n,vec3(1.,.65,.32),.072)*cone*2.7;
    }
    if(p.z>13.&&p.z<19.){
     vec3 beam=vec3(p.x< -6.31?-8.7:-3.93,2.56,15.46)-p;
     fill+=diffuse38(beam,n,vec3(1.,.57,.22),.93)*(1.-smoothstep(1.6,2.29,length(beam.xz)));
    }
    if(p.z>18.&&p.z<32.){
     vec3 beam=vec3(p.x< -10.82?-16.4:-5.24,4.12,p.z<25.51?21.72:29.3)-p;
     float cone=smoothstep(.25,.91,dot(normalize(beam),vec3(p.x< -10.82?-.18:.18,.98,0.)));
     fill+=diffuse38(beam,n,vec3(1.,.81,.56),.086)*1.95*cone*(1.-smoothstep(3.,4.8,abs(beam.z)));
    }
    if(p.z>18.6&&p.z<23.9&&p.x> -16.4&&p.x< -6.86){
     vec3 oven=vec3(clamp(p.x,-13.1,-10.16),2.29,20.22)-p;
     fill+=diffuse38(oven,n,vec3(1.,.51,.19),.54)*2.8*(1.-smoothstep(2.,3.2,length(oven.xz)))*smoothstep(18.9,19.36,p.z);
    }
    if(p.z>21.5&&p.z<29.5){
     vec3 lamp=vec3(p.x< -10.?-19.21:-.57,2.9,25.5)-p;
     float pool=1.-smoothstep(1.7,3.92,length(lamp.xz));
     fill+=diffuse38(lamp,n,vec3(1.,.63,.32),.39)*2.72*pool;
     vec3 canopy=vec3(clamp(p.x,-15.5,-4.5),4.4,25.5)-p;
     fill+=diffuse38(canopy,n,vec3(.62,.85,1.),.14)*1.51*(1.-smoothstep(2.42,3.89,length(canopy.xz)));
    }
    if(p.z>30.&&p.z<35.86){
     float x=p.x< -15.?-20.:p.x< -3.5?-10.:3.;
     vec3 beam=vec3(x,2.69,34.01)-p;
     fill+=diffuse38(beam,n,vec3(1.,.63,.32),.56)*1.85*(1.-smoothstep(1.35,3.8,length(beam.xz)));
    }
    return fill;
   }
   float distanceAt(vec2 uv){
    float z=texture2D(depthMap,uv).r;
    return clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,z);
   }
   // Opposing samples cancel the slope of a flat road or wall.
   float contact(vec2 delta,float d){
    vec2 h=d-vec2(distanceAt(coord+delta),distanceAt(coord-delta));
    h=clamp(h/(.055+.009*d),-1.,1.)*(1.-smoothstep(.2,.6,abs(h)));
    return clamp(h.x+h.y-.08,0.,1.);
   }
   void main(){
    vec3 c=texture2D(frameMap,coord).rgb;
    vec3 ew=texture2D(frameMap,coord+vec2(pixel.x,0.)).rgb+texture2D(frameMap,coord-vec2(pixel.x,0.)).rgb;
    vec3 ns=texture2D(frameMap,coord+vec2(0.,pixel.y)).rgb+texture2D(frameMap,coord-vec2(0.,pixel.y)).rgb;
    float edgeX=length(ew-2.*c),edgeY=length(ns-2.*c);
    c=mix(c,.5*(edgeX<edgeY?ew:ns),.33*smoothstep(.08,.4,min(edgeX,edgeY)));
    float d=distanceAt(coord);
    vec3 ray=vec3((coord*2.-1.)*projectionScale,-1.);
    vec3 pos=(viewToWorld*vec4(ray*d,1.)).xyz;
    vec3 crossN=cross(dFdx(pos),dFdy(pos));
    vec3 N=crossN*inversesqrt(max(dot(crossN,crossN),1.e-14));
    if(clubOpen>.5&&pos.x>20.44&&pos.x<32.04&&pos.z>-8.35&&pos.z<1.98&&pos.y<4.7&&pos.y>-.03){
     // Bounce from the cyan and violet ceiling strips and the inlaid floor guides.
     float side=pos.x-26.25;
     vec3 toStrip=vec3(sign(side)*5.64-side,3.35-pos.y,clamp(pos.z,-4.6,0.)-pos.z);
     vec3 led=mix(vec3(.12,.95,.89),vec3(.67,.32,1.),smoothstep(-2.,2.,side));
     vec3 spill=diffuse38(toStrip,N,led,.63);
     float track=abs(abs(side)-1.17);
     spill+=vec3(.12,.94,.87)*exp(-6.*track-3.*abs(pos.y))*step(-5.3,pos.z);
     c+=spill*vec3(.18,.18,.24)*(1.-c);
    }
    if(exterior>.001&&d>.82&&d<55.){
     vec3 amount=district38(pos,N)*exterior;
     c+=amount*(.038+sqrt(max(c,vec3(0.)))*.32)*(1.-c);
    }
    if(d<26.){
    vec2 stepUV=pixel*clamp(.035/(pixel.y*d),2.,12.);
    float shade=contact(vec2(stepUV.x,0.),d)+contact(vec2(0.,stepUV.y),d)
      +contact(stepUV*.45,d)+contact(stepUV*vec2(.45,-.45),d);
    c*=1.-.114*shade*(1.-smoothstep(8.,26.,d));
    }
    // Bilinear filtering on the quarter-size buffer blends four adjacent texels per tap.
    vec2 h=pixel*vec2(2.4,2.4);
    vec3 halo=4.*(texture2D(glowMap,coord+h).rgb+texture2D(glowMap,coord-h).rgb
      +texture2D(glowMap,coord+vec2(h.x,-h.y)).rgb+texture2D(glowMap,coord+vec2(-h.x,h.y)).rgb);
    // Soft shoulder and vibrant midtones. Ease off on already saturated neon.
    vec3 shine=halo*(.011+.012*nightMix);
    float luma=dot(c,vec3(.2126,.7152,.0722));
    float chroma=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
    c=mix(vec3(luma),c,1.35-.23*smoothstep(.13,.74,chroma));
    c=max(c,vec3(0.));
    float warm=smoothstep(.08,.58,luma);
    c*=mix(vec3(.93,1.02,1.17),vec3(1.12,1.028,.93),warm);
    c*=mix(.91,1.14,smoothstep(.014,.32,luma))+.16*nightMix;
    c+=vec3(.003,.005,.014)*nightMix*(1.-warm);
    c+=shine*(1.-clamp(c,0.,1.));
    vec2 edge=coord-.5;
    c*=1.-.46*dot(edge,edge);
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <colorspace_fragment>
   }`);
  const quad = new T.Mesh(new T.PlaneGeometry(2,2),highlights);
  screen.add(quad);
  return {
   draw(view,world=scene){
    renderer.getDrawingBufferSize(sceneSize);
    const {x:w,y:h} = sceneSize;
    color.setSize(w,h);
    glow.setSize(Math.ceil(w/4),Math.ceil(h/4));
    uniforms.nightMix.value=world===scene?wetness.value:.2; uniforms.pixel.value.set(1/w,1/h);
    uniforms.clipRange.value.set(view.near,view.far);
    uniforms.viewToWorld.value=view.matrixWorld;
    uniforms.projectionScale.value.set(1/view.projectionMatrix.elements[0],1/view.projectionMatrix.elements[5]);
    uniforms.clubOpen.value=world===scene&&clubHall.visible?1:0;
    uniforms.exterior.value=world===scene?wetness.value:0;
    renderer.setRenderTarget(color);
    renderer.render(world,view);
    quad.material=highlights;
    renderer.setRenderTarget(glow);
    renderer.render(screen,ortho);
    quad.material=finish;
    renderer.setRenderTarget(null);
    renderer.render(screen,ortho);
   },
   dispose(){
    color.dispose();glow.dispose();
    quad.geometry.dispose();highlights.dispose();finish.dispose();
   }
  };
 }
 // Conservative projection of the entire object onto a solid wall. The park gate,
 // passage and garage entrances are gaps. Never discard a partially visible box.
 const hidden383=[]
 const walls383=[[18.8,-26.85,-9.12,3.55],[20.6,-2.91,2.91,3.55],[21.4,3.12,8.9,3.8],[18.8,15.1,20.9,4],[18.8,27.1,44.9,3.55]]
 const sides383=[-3.91,3.91,11.91,19.91,32.15]
 function blocked383(a,b,x,z,w,d,wall,min,max){
  const gap=wall-b,delta=z-b
  if(gap*delta<=0||Math.abs(delta)<=Math.abs(gap)+d)return false
  const u=gap/(delta-d),v=gap/(delta+d)
  const left=x-w-a,right=x+w-a
  return a+Math.min(left*u,left*v)>min&&a+Math.max(right*u,right*v)<max
 }
 function hide383(root,eye,x,z,w,d,top){
  if(!root.visible)return
  let behind=false
  for(const [wall,lo,hi,h] of walls383){
   if(top<=h&&eye.y<h&&blocked383(eye.x,eye.z,x,z,w,d,wall,lo,hi)){behind=true;break}
  }
  if(!behind&&eye.y<4.2&&top<4.2)for(const wall of sides383){
   if(blocked383(eye.z,eye.x,z,x,d,w,wall,-5.7,1.93)){behind=true;break}
  }
  if(behind){root.visible=false;hidden383.push(root)}
 }
 function occlude383(eye){
  if(eye.y<.03||eye.y>4.2)return
  for(let i=0;i<rooms.length;i++)hide383(rooms[i].inside,eye,8*i,-2,3.86,3.83,4.05)
  for(const g of residents)if(g.hero.visible&&g.hero.parent===scene){
   const p=g.hero.position
   hide383(g.hero,eye,p.x,p.z,1.05,1.05,p.y+2.35)
  }
  for(const g of parkPeople37){
   const p=g.hero.position
   hide383(g.hero,eye,p.x,p.z,1.2,1.2,p.y+2.35)
  }
  for(const car of traffic)hide383(car,eye,car.position.x,car.position.z,3.25,1.55,2.6)
  if(auto.visible)hide383(auto,eye,auto.position.x,auto.position.z,3.4,3.4,2.6)
  for(const {rig} of rigs)hide383(rig,eye,rig.position.x,rig.position.z,2.3,1.6,2.9)
  hide383(safe,eye,-4.01,-.8,.4,.6,2.3)
 }
 function draw(view,world=scene){
  if(world!==scene||renderer.shadowMap.needsUpdate||!view.matrixWorld)return render383(view,world)
  try{
   occlude383(view.position)
   render383(view,world)
  }finally{
   for(const node of hidden383)node.visible=true
   hidden383.length=0
  }
 }
 function render383(view,world){
  fpsMeter?.sample();
  if(world===scene)cullScenery38(view);
  if(s.quality !== 'ultra'){
   if(s.quality==='high')wetness.value=1-T.MathUtils.smoothstep(skyLight.intensity,.43,1.23)
   if(touchInput.active&&play()&&!s.atHome)adapt();
   renderer.render(world,view);
   return;
  }
  adapt();
  try{
   if(world===scene)nightLighting();
   pipeline ??= createPipeline();
   pipeline.draw(view,world);
  }catch(error){
   renderer.setRenderTarget(null);
   console.warn('Ultra',error);
   s.quality='high';
   applyQuality();
   save();
   renderer.render(world,view);
   toast(words('Включена высокая графика','Switched to High graphics'));
  }
 }
 return {configure,pixelRatio,draw};
})();
if(s.quality==='ultra' && !renderer.capabilities?.isWebGL2)s.quality='high';
if(s.quality==='ultra'||s.quality==='high')applyQuality();
else resize();
