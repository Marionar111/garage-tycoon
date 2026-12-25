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
  const amber=0xffac5c,ice=0x65ceff,rose=0xff6694;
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
  const warm=glowMaterial(amber,.39,true);
  const frost=glowMaterial(ice,.32,true);
  const goldPool=glowMaterial(amber,.31,false);
  for(const x of [-14,-5,21,30]){
   halo(x,4.35,6.8,2.4,warm);
   pool(x,.009,7.6,1.3,3.55,goldPool)
  }
  halo(-4.38,3.12,-7.12,1.85,frost);
  pool(-5.65,.046,-6.62,3.3,2.8,glowMaterial(ice,.27,false));
  light(-4.72,2.94,-6.9,ice,16,6.3);
  light(12,2.38,14.91,amber,9,5.6);
  light(-5,4.06,6.8,amber,33,8.4);
  pool(12,.024,13.69,6.5,3.7,goldPool);
  for(const x of [10.26,12,13.74])halo(x,2.68,15.14,1.5,warm);
  for(const [x,color] of [[0,ice],[8,rose],[16,amber],[26.25,0x8972ff]]){
   const tint=glowMaterial(color,.27,false);
   pool(x,.049,3.16,7.5,3.6,tint);
   pool(x,.003,6.9,3.1,2.1,tint)
  }
  return {rig,emitters,materials}
 }
 function nightLighting(){
  nightRig??=makeNightRig();
  const amount=1-T.MathUtils.smoothstep(skyLight.intensity,.41,1.16);
  for(const {source,energy} of nightRig.emitters)source.intensity=energy*amount;
  for(const {mat,strength} of nightRig.materials)mat.opacity=strength*amount;
  nightRig.rig.visible=amount>.005
 }

 function configure(){
  const enabled = s.quality === 'ultra';
  interiors(enabled);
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
  scale = 1;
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
   pixel:{value:new T.Vector2()},clipRange:{value:new T.Vector2()}
  };
  function pass(body){
   return new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 coord; void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`
     varying vec2 coord;
     uniform sampler2D frameMap,depthMap,glowMap;
     uniform vec2 pixel,clipRange;
     ${body}`
   });
  }
  // Prefilter highlights at quarter resolution so small bulbs have a soft halo.
  const highlights = pass(`
   void main(){
    vec3 sum=vec3(0.);
    for(int y=0;y<2;y++)for(int x=0;x<2;x++){
     vec3 c=texture2D(frameMap,coord+(vec2(float(x),float(y))*2.-1.)*pixel).rgb;
     sum+=c*smoothstep(.64,1.,max(c.r,max(c.g,c.b)));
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
    c*=1.-.072*shade*(1.-smoothstep(8.,26.,d));
    vec3 halo=vec3(0.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
     vec2 offset=vec2(float(x),float(y));
     halo+=texture2D(glowMap,coord+offset*pixel*5.5).rgb*(2.-abs(offset.x))*(2.-abs(offset.y));
    }
    c+=halo*.012;
    float luma=dot(c,vec3(.2126,.7152,.0722));
    c=mix(vec3(luma),c,1.08);
    c*=mix(vec3(.985,1.,1.055),vec3(1.045,1.012,.975),smoothstep(.035,.65,luma));
    vec2 edge=coord-.5;
    c*=1.-.32*dot(edge,edge);
    gl_FragColor=vec4(max(c,vec3(0.)),1.);
    #include <colorspace_fragment>
   }`);
  const quad = new T.Mesh(new T.PlaneGeometry(2,2),highlights);
  screen.add(quad);
  return {
   draw(view){
    renderer.getDrawingBufferSize(sceneSize);
    const {x:w,y:h} = sceneSize;
    color.setSize(w,h);
    glow.setSize(Math.ceil(w/4),Math.ceil(h/4));
    uniforms.pixel.value.set(1/w,1/h);
    uniforms.clipRange.value.set(view.near,view.far);
    renderer.setRenderTarget(color);
    renderer.render(scene,view);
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
 function draw(view){
  fpsMeter?.sample();
  if(s.quality !== 'ultra'){
   renderer.render(scene,view);
   return;
  }
  adapt();
  try{
   nightLighting();
   pipeline ??= createPipeline();
   pipeline.draw(view);
  }catch(error){
   renderer.setRenderTarget(null);
   console.warn('Ultra',error);
   s.quality='high';
   applyQuality();
   save();
   renderer.render(scene,view);
   toast(words('Включена высокая графика','Switched to High graphics'));
  }
 }
 return {configure,pixelRatio,draw};
})();
if(s.quality==='ultra' && !renderer.capabilities?.isWebGL2)s.quality='high';
if(s.quality==='ultra')applyQuality();
else resize();
