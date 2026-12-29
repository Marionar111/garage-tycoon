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
      vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec2 ceiling=floorPoint.xz+reflected.xz*4.12/max(reflected.y,.01);
      vec2 box=max(abs(vec2(abs(ceiling.x)-2.,ceiling.y))-vec2(.12,1.98),0.);
      float dist=length(box);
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

 // A few lights illuminate moving characters. The remaining pools and halos
 // share the existing radial texture and cost no extra shadow passes.
 let nightRig;
 function makeNightRig(){
  const rig=group(scene);
  const emitters=[];
  const materials=[];
  const amber=0xffac5c,ice=0x65ceff;
  function light(x,y,z,color,energy,reach){
   const source=new T.PointLight(color,0,reach);
   source.position.set(x,y,z);
   rig.add(source);
   emitters.push({source,energy})
  }
  function glowMaterial(color,strength,billboard){
   const Material=billboard?T.SpriteMaterial:T.MeshBasicMaterial;
   const mat=new Material({map:nightPool.map,color,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending});
   materials.push({mat,strength});
   return mat
  }
  function halo(x,y,z,size,mat){
   const sprite=new T.Sprite(mat);
   sprite.position.set(x,y,z);
   sprite.scale.set(size,size,1);
   rig.add(sprite)
  }
  const plane=new T.PlaneGeometry(1,1);
  function pool(x,y,z,w,h,mat){
   const patch=new T.Mesh(plane,mat);
   patch.rotation.x=-Math.PI/2;
   patch.position.set(x,y,z);
   patch.scale.set(w,h,1);
   rig.add(patch)
  }
  const warm=glowMaterial(amber,.56,true);
  const frost=glowMaterial(ice,.32,true);
  const goldPool=glowMaterial(amber,.31,false);
  for(const x of [-14,-5,21,30]){
   halo(x,4.35,6.8,3.1,warm);
   pool(x,.009,7.6,1.3,3.55,goldPool)
  }
  halo(-4.38,3.12,-7.12,1.85,frost);
  pool(-5.65,.046,-6.62,3.3,2.8,glowMaterial(ice,.27,false));
  light(-5,4.06,6.8,amber,44,8.4);
  light(21,3.92,6.8,amber,38,8.6);
  light(0,2.45,16.9,0x9271ff,9,5.6);
  const cyanPool=glowMaterial(0x788aff,.51,false)
  pool(0,.044,16.03,6.4,4.1,cyanPool)
  for(const x of [0,8,16]){
   const neonTint=x===0?0x68fae8:x===8?0xff6aab:0xffaa61
   pool(x,.045,2.08,6.65,2.8,glowMaterial(neonTint,.32,false))
   halo(x,4.09,2.35,2.86,glowMaterial(neonTint,.21,true))
  }
  pool(passage.x,.018,passage.front+1.6,3,4.1,goldPool);
  halo(passage.x,2.7,passage.front+.24,1.35,warm);
  for(const x of [-10,-20]){
   halo(x,2.65,33.96,1.52,warm);
   pool(x,.01,33.14,3.8,3.36,goldPool);
   pool(x,.339,34.41,2.94,1.4,goldPool)
  }
  for(const x of [-8.7,-3.93]){
   halo(x,2.57,15.46,1.29,warm);
   pool(x,.01,15.46,2.65,3.15,goldPool)
  }
  return {rig,emitters,materials}
 }
 function nightLighting(){
  wetness.value=1-T.MathUtils.smoothstep(skyLight.intensity,.43,1.23)
  if(skyLight.intensity>=1.16){
   if(nightRig)nightRig.rig.visible=false;
   return;
  }
  nightRig??=makeNightRig();
  const amount=1-T.MathUtils.smoothstep(skyLight.intensity,.41,1.16);
  for(const {source,energy} of nightRig.emitters)source.intensity=energy*amount;
  for(const {mat,strength} of nightRig.materials)mat.opacity=strength*amount;
  nightRig.rig.visible=amount>.005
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
     for(int i=0;i<4;i++){
      float x=i==0?-14.:(i==1?-5.:(i==2?21.:30.));
      vec3 lamp=vec3(x,4.46,6.8);
      vec3 reflected=normalize(lamp-streetAt);
      float streak=pow(max(0.,dot(reflect(V,vec3(0.,1.,0.)),reflected)),46.);
      float falloff=1.-smoothstep(1.,9.,length(lamp.xz-streetAt.xz));
      sheen+=vec3(1.,.51,.18)*streetNight*falloff*streak*.56;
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
  interiors(enabled);winterGrade(enabled);
  if(nightRig && !enabled)nightRig.rig.visible=false;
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
    vec2 stepUV=pixel*clamp(.035/(pixel.y*d),2.,12.);
    float shade=contact(vec2(stepUV.x,0.),d)+contact(vec2(0.,stepUV.y),d)
      +contact(stepUV*.45,d)+contact(stepUV*vec2(.45,-.45),d);
    c*=1.-.114*shade*(1.-smoothstep(8.,26.,d));
    vec3 halo=vec3(0.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 offset=vec2(float(x),float(y));
     halo+=texture2D(glowMap,coord+offset*pixel*5.5).rgb*(2.-abs(offset.x))*(2.-abs(offset.y));
    }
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
 function draw(view,world=scene){
  fpsMeter?.sample();
  if(world===scene)cullScenery38(view);
  if(s.quality !== 'ultra'){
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
if(s.quality==='ultra')applyQuality();
else resize();
