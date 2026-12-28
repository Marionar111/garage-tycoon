'use strict';
// Half width, front and rear overhang coordinates, half wheelbase, rolling radius,
// belt line, roof, leading/trailing edge of roof and lower rear glass.
const profiles=[
 [.815,2.13,2.04,1.215,.326,.967,1.446,.17,-1.04,-1.54],
 [.85,1.88,1.86,1.13,.37,1.025,1.65,.21,-1.44,-1.77],
 [.825,2.04,1.99,1.23,.32,.94,1.409,.065,-1.16,-1.91],
 [.903,2.34,2.35,1.40,.352,.962,1.49,.21,-1.13,-1.79],
 [.88,2.27,2.20,1.45,.34,1.009,1.67,.205,-1.87,-2.14],
 [.806,2.08,2.03,1.20,.328,.96,1.47,.18,-1.02,-1.51],
 [.821,2.025,1.98,1.23,.32,.936,1.39,.06,-1.22,-1.9],
 [.816,2.10,2.04,1.215,.326,.97,1.48,.19,-1.73,-1.98],
 [.917,2.365,2.32,1.408,.339,1.014,1.443,-.022,-.975,-1.92],
 [.908,2.337,2.294,1.42,.335,.975,1.424,.062,-.984,-1.777],
 [.899,2.128,2.105,1.31,.33,1.014,1.441,.072,-1.464,-2.013],
 [.905,2.264,2.25,1.34,.372,1.075,1.704,.182,-1.732,-2.164],
 [.789,1.785,1.729,1.147,.306,.976,1.536,.112,-1.215,-1.657],
 [.812,2.104,2.095,1.2,.302,.883,1.332,.115,-.88,-1.91]
];
const modelOrder=[0,8,2,9,1,3,10,5,11,7,4,6,12];
const plates=['А 006 МР  16','Н 212 ВА  77','Е 114 КХ  16','В 024 ГА  52','К 171 АМ  16','Т 412 АВ  77','Е 009 РТ  63','О 004 КУ  52','Е 070 ВК  77','В 330 ХТ  16','Т 007 СМ  78','О 444 ВР  54','М 010 АТ  16','Т 086 РН  16'];
const coachwork=new Map();
function enamel(color,windowPane=false){
 const mat=new T.MeshStandardMaterial({color,roughness:windowPane?.19:.31,metalness:.27,side:T.DoubleSide});
 // Reflect a sky gradient and two broad light bands without a separate scene render.
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eyeRay=normalize(vViewPosition);
   vec3 r=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
   float rim=pow(1.0-abs(dot(normal,eyeRay)),3.0);
   vec3 sky=mix(vec3(.032,.038,.05),vec3(.39,.55,.72),smoothstep(-.045,.24,r.y));
   float bands=smoothstep(.967,1.,abs(dot(r,normalize(vec3(.35,.68,.26)))));
   bands+=.31*smoothstep(.96,.998,cos(18.*r.y+1.23*r.z))*smoothstep(.2,.48,r.y);
   outgoingLight+= (sky+vec3(.95,.95,.9)*bands)*(${windowPane?'.42':'.165'}+.46*rim)*clamp(length(reflectedLight.indirectDiffuse)+.65*.28,.17,1.);
   #include <opaque_fragment>`)
 };
 mat.customProgramCacheKey=()=>windowPane?'glass8':'paint8';
 return mat
}
const tinted=enamel(0x567482,true);
const rubber8=0x101217,chrome8=0xc4cbd0,trim8=0x181e24;
function meshStrip(parent,material,rows){
 const verts=[],indices=[],n=rows[0].length;
 rows.forEach((row,i)=>{
  for(let k=0;k<n;k++){
   verts.push(...row[k]);let b=i*n+k;
   if(i&&k)indices.push(b-n-1,b-n,b,b-n-1,b,b-1)
  }
 });
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
 const m=new T.Mesh(geo,material);parent.add(m);return m
}
function solid8(color){
 if(!coachwork.has(color))coachwork.set(color,new T.MeshStandardMaterial({color,roughness:.52,metalness:.16,side:T.DoubleSide}));
 return coachwork.get(color)
}
function roadWheel(root,side,front,profile,sport,lite){
 const [w,,,ax,r]=profile,track=w-.125;
 const pivot=group(root,side*track,r+.012,front*ax);
 // Steer around the upright, spin around local X, then orient the rim once.
 const spin=group(pivot),rim=group(spin);
 rim.rotation.z=-side*Math.PI/2;
 (root.userData.wheels??=[]).push({pivot,spin,side,front:front>0,radius:r,track,base:2*ax});
 const alloy=r*(sport?.691:.583),width=sport?.116:.102;
 const ring=(radius,depth,y,color)=>{
  let disk=obj(rim,color,0,y,0,radius,depth,radius,wheelCylinder);
  disk.receiveShadow=false;return disk
 };
 const cross=[[alloy*.92,-width],[r*.89,-width],[r,-width*.7],[r,width*.67],[r*.982,width*.84],[r*.917,width],[alloy,width],[alloy,width*.7]];
 const tireRows=[];
 for(let n=0;n<=36;n++){
  let a=n*Math.PI/18;
  tireRows.push(cross.map(([rad,y])=>[rad*Math.cos(a),y,rad*Math.sin(a)]))
 }
 meshStrip(rim,solid8(rubber8),tireRows);
 ring(alloy,.184,0,trim8);
 const lip=obj(rim,chrome8,0,width,0,1,1,1,new T.TorusGeometry(alloy-.009,.012,6,36));
 lip.rotation.x=Math.PI/2;
 if(!lite){
  ring(alloy*.81,.012,.095,0x646e77);
  obj(pivot,sport?0xc22518:0x303743,side*.102,.019,-alloy*.63,.023,.119,.052)
 }
 for(let k=0;k<(sport?5:6);k++){
  const spoke=group(rim);spoke.rotation.y=2*Math.PI*k/(sport?5:6);
  for(const a of sport?[-1,1]:[0]){
   const blade=obj(spoke,chrome8,a*.024,width+.011,alloy*.56,sport?.022:.046,.02,alloy*.81);
   blade.rotation.y=a*.174
  }
 }
 ring(.061,.026,width+.022,chrome8);ring(.032,.012,width+.039,trim8);
 if(!lite)for(let k=0;k<5;k++)obj(rim,dark,.047*Math.cos(k*1.257),width+.037,.047*Math.sin(k*1.257),.01,.006,.01)
 mergeFixed(rim);
}
const wheelCylinder=new T.CylinderGeometry(1,1,1,36);
// Bake immobile trim into one indexed buffer per material. Movable assemblies stay separate.
// Combine flat, opaque paints with matching lighting into a single draw.
// Rigid street batches can span an entire block. Their default bounding
// spheres extend behind the camera. Cache tight world boxes once instead.
// Only register permanent scenery, never interactive doors or shadow casters.
const scenery38=[],viewCone38=new T.Frustum(),projection38=new T.Matrix4()
function registerScenery38(root){
 if(!root.updateMatrix)return
 root.updateWorldMatrix(true,true)
 root.traverse(m=>{
  if(!m.isMesh||m.castShadow||!m.visible||m.isInstancedMesh)return
  const geo=m.geometry
  if(!geo.boundingBox)geo.computeBoundingBox()
  scenery38.push([m,geo.boundingBox.clone().applyMatrix4(m.matrixWorld).expandByScalar(.04)])
  m.matrixAutoUpdate=false
 })
}
function cullScenery38(view){
 if(!scenery38.length)return
 view.updateWorldMatrix(true,false)
 projection38.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse)
 viewCone38.setFromProjectionMatrix(projection38)
 for(const [mesh,box] of scenery38)mesh.visible=viewCone38.intersectsBox(box)
}

const paintedBatch=new T.MeshStandardMaterial({vertexColors:true,roughness:.78});
function mergeFixed(root,skip=[],painted=false){
 if(!root.updateMatrix)return;
 const batches=new Map(),fixed=[];
 function collect(o){
  if(skip.includes(o))return;
  o.updateMatrix();
  if(o.isMesh){
   const key=painted&&mats.get(o.material.color?.getHex())===o.material?paintedBatch:o.material;
   let a=batches.get(key)||[];a.push(o);batches.set(key,a)
  }
  for(const c of o.children)collect(c)
 }
 root.updateWorldMatrix(true,true);
 for(const child of root.children)collect(child);
 const inv=root.matrixWorld.clone().invert();
 for(const [mat,meshes] of batches){
  if(meshes.length<2||mat.map)continue;
  const vertices=[],normals=[],indices=[],colors=[];
  for(const m of meshes){
   const matrix=inv.clone().multiply(m.matrixWorld),normalMatrix=new T.Matrix3().getNormalMatrix(matrix);
   const {position,normal}=m.geometry.attributes,base=vertices.length/3,vec=new T.Vector3();
   for(let i=0;i<position.count;i++){
    if(mat===paintedBatch){const c=m.material.color;colors.push(c.r,c.g,c.b)}
    vec.fromBufferAttribute(position,i).applyMatrix4(matrix);vertices.push(vec.x,vec.y,vec.z);
    vec.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix);normals.push(vec.x,vec.y,vec.z)
   }
   const index=m.geometry.index;
   for(let i=0;i<(index?index.count:position.count);i++)indices.push(base+(index?index.getX(i):i));
   fixed.push(m)
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setIndex(indices);
  if(colors.length)geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const result=new T.Mesh(geo,mat);
  if(painted){result.receiveShadow=meshes[0].receiveShadow;result.castShadow=false}
  root.add(result)
 }
 fixed.forEach(m=>m.removeFromParent())
}
function makeVehicle(index,color,lite=false){
 const root=new T.Group(),spec=profiles[index];
 const [w,F,R,ax,r,b,h,fore,aft,rear]=spec;
 const old=[0,1,3,5,7].includes(index),suv=[1,4,11].includes(index),sport=index>=8;
 const paint=enamel(color),black=solid8(trim8),silver=solid8(chrome8);
 const bottom=suv?.267:.193,wind=old?.748:.96,roofW=w*(old?.87:.818);
 const nose=b-(old?.051:suv?.145:.189),waist=b-.031;
 const panel=(p,x,y,z,dx,dy,dz)=>{const a=obj(p,white,x,y,z,dx,dy,dz);a.material=paint;return a};
 const door=group(root,w,0,.681),lamps=[];
 const wheelCut=r+.048;
 const height=z=>{
  if(z>wind)return b-(b-nose)*Math.pow((z-wind)/(F-wind),1.68);
  return b-Math.max(0,(-z+rear)/Math.max(.01,R+rear))*.051
 };
 const width=z=>w-(old?.061:.127)*Math.pow(Math.max(0,(Math.abs(z)-(z>0?F:R)+.55)/.55),2);
 const slices=[];
 for(let k=0;k<=54;k++)slices.push(-R+(F+R)*k/54);
 for(let j of [-1,1])for(let n=0;n<=18;n++)slices.push(j*ax+wheelCut*Math.cos(n*Math.PI/18));
 slices.push(-.437,.681,wind,rear);slices.sort((a,b)=>a-b);
 const zs=slices.filter((z,i)=>!i||z-slices[i-1]>.0001);
 const arch=z=>Math.abs(Math.abs(z)-ax);
 const sill=z=>arch(z)>wheelCut+.00001?bottom:r+.016+Math.sqrt(Math.max(0,wheelCut**2-arch(z)**2));
 const sideRow=(j,z)=>{
  const W=width(z),y=height(z),lo=sill(z),m=Math.max(lo+.01,y-.13);
  return [[j*(W-.028),lo,z],[j*(W-.005),lo+(m-lo)*.42,z],[j*(W-.01),lo+(m-lo)*.74,z],[j*W,m,z],[j*(W-.015),y-.048,z],[j*(W-.051),y-.009,z],[j*(W-.097),y,z]]
 };
 for(const j of [-1,1]){
  const fixed=j<0||lite;
  if(fixed)meshStrip(root,paint,zs.map(z=>sideRow(j,z)));
  else{
   for(let section of [zs.filter(z=>z<=-.437),zs.filter(z=>z>=.681)])meshStrip(root,paint,section.map(z=>sideRow(j,z)));
   const mid=zs.filter(z=>z>=-.437&&z<=.681);
   meshStrip(door,paint,mid.map(z=>sideRow(j,z).map(([x,y,u])=>[x-w,y,u-.681])));
   obj(root,rubber8,w-.084,.617,.125,.061,.803,1.14);
   obj(door,trim8,-.045,.565,-.56,.04,.57,1.11)
  }
  for(const k of [-1,1]){
   roadWheel(root,j,k,spec,sport,lite);
   const edges=[];
   for(let n=0;n<=24;n++){
    const t=n*Math.PI/24,z=k*ax+wheelCut*Math.cos(t),y=r+.015+wheelCut*Math.sin(t);
    edges.push([[j*(w-.24),y,z],[j*(w-.023),y,z],[j*(w-.007),y+.025*Math.sin(t),z+.025*Math.cos(t)]])
   }
   meshStrip(root,black,edges);
   const well=cyl(root,rubber8,j*(w-.248),r+.052,k*ax,r+.025,.034);well.rotation.z=Math.PI/2
  }
  obj(root,trim8,j*(w-.025),bottom,0,.044,.075,2*(ax-wheelCut));
  if(!lite){
   for(const z of [-.437,.681]){
    obj(root,trim8,j*(w-.011),.574,z,.013,.674,.009).rotation.z=-j*.044
   }
   const seam=[[-ax+.04,b-.068],[-ax+.119,r*2+.081],[-ax+.314,r*2+.006],[-ax+wheelCut+.032,r+.074],[-ax+wheelCut+.062,bottom+.025]];
   meshStrip(root,black,seam.map(([z,y])=>[[j*(w+.003),y,z],[j*(w+.003),y,z+.012]]));
   obj(root,old?chrome8:trim8,j*(w-.046),waist,-.304,.027,.027,2.003);
   obj(root,chrome8,j*w,b-.202,-ax+.237,.035,.038,.19);
   const grip=j>0?door:root;
   obj(grip,chrome8,j>0?.012:-w,b-.202,j>0?-.95:-.269,.038,.036,.192)
  }
  const edge=(z,t)=>[j*((w-.055)*(1-t)+roofW*t),b+t*(h-b-.045),z];
  const quad=(p,mat,points)=>meshStrip(p,mat,[points.slice(0,2),points.slice(2)]);
  const gl=(p,pts)=>quad(p,tinted,p===door?pts.map(([x,y,z])=>[x-w,y,z-.681]):pts);
  const pane=[[edge(rear,0),edge(-.437,0)],[edge(aft,1),edge(-.437,1)]];
  if(!lite)(root.userData.panes??=[]).push([j,pane]);
  meshStrip(root,tinted,pane);
  if(!lite)root.userData.panes.push([j,[[edge(-.437,0),edge(.681,0)],[edge(-.437,1),edge(fore,1)]],1]);
  gl(fixed?root:door,[edge(-.437,0),edge(.681,0),edge(-.437,1),edge(fore,1)]);
  quad(root,paint,[edge(.681,0),edge(wind,0),edge(fore,1),edge(fore+.054,1)]);
  for(let [low,high,size,mat] of [[rear,aft,suv?.117:.177,paint],[-.437,-.437,.076,black],[wind-.056,fore,.065,paint]]){
   const row=t=>[low*(1-t)+high*t,low*(1-t)+high*t+size].map(z=>{let v=edge(z,t);v[0]+=j*.008;return v});
   meshStrip(root,mat,[row(0),row(1)])
  }
  const contour=[[rear,0],[aft,1],[fore,1],[wind,0],[rear,0]];
  meshStrip(root,old?silver:black,contour.map(([z,t])=>[0,.021].map(offset=>{
   const v=edge(z,t);v[0]+=j*.012;v[1]+=t?offset:-offset;return v
  })));
  if(suv||index===7||index===10){
   meshStrip(root,black,[0,1].map(t=>[-1.233,-1.17].map(z=>{const p=edge(z,t);p[0]+=j*.008;return p})));
   if(suv) obj(root,trim8,j*roofW*.82,h+.037,(fore+aft)/2,.048,.077,fore-aft-.11)
  }
  const mirror=group(j>0&&!lite?door:root,j>0&&!lite?0:-w,b+.059,j>0&&!lite?-.104:.577);
  obj(mirror,trim8,j*.052,0,0,.179,.046,.09).rotation.z=j*.32;
  const cap=obj(mirror,white,j*.151,.049,0,.129,.072,.089,new T.SphereGeometry(1,14,9));cap.material=paint;
  obj(mirror,chrome8,j*.151,.05,-.057,.107,.055,.03,new T.SphereGeometry(1,12,8));
 }
 // The crown, glazing and hood have independent normals and curved transverse sections.
 const cross=(z,W,y,crown,bow)=>Array.from({length:15},(_,i)=>{
  let u=(i-7)/7;return [W*u,y+crown*(1-u*u),z+bow*(1-u*u)]
 });
 for(const signZ of [1,-1]){
  const end=signZ>0?F:-R,base=signZ>0?wind:rear,top=signZ>0?fore:aft;
  const deck=Array.from({length:14},(_,i)=>{const z=base+(end-base)*i/13;return cross(z,width(z)-.094,height(z),.033,.0)});
  meshStrip(root,paint,deck);
  const windshield=[cross(base,w-.055,b,.026,signZ*.055),cross((top+base)/2,(w-.055+roofW)/2,(b+h-.045)/2,.035,signZ*.063),cross(top,roofW,h-.045,.035,0)];
  if(!lite)root.userData.panes.push([0,windshield,signZ>0?1:0]);
  meshStrip(root,tinted,windshield);
  meshStrip(root,paint,[cross(top,roofW,h-.045,.035,0),cross(top-signZ*.054,roofW,h-.006,.034,0)]);
  const W=width(end),y=height(end);
  meshStrip(root,paint,[cross(end-signZ*.044,W-.012,bottom,.004,0),cross(end,W,y-.066,.027,0),cross(end,W-.095,y,.033,0)]);
  obj(root,trim8,0,bottom-.003,end,.94*W*2,.08,.105)
 }
 meshStrip(root,paint,[cross(aft+.054,roofW,h-.006,.034,0),cross((fore+aft)/2,roofW+.014,h+.003,.038,0),cross(fore-.054,roofW,h-.006,.034,0)]);
 obj(root,rubber8,0,bottom+.013,0,1.3,.102,F+R-.129);
 if(index===13){
  // Separate door sections follow the driver's hinge, including the lettering.
  for(const side of [-1,1]){
   const movable=side===1&&!lite;
   for(const [lo,hi,hinge] of [[-.837,-.437,false],[-.437,.681,movable],[.681,.837,false]]){
    const mount=hinge?door:root;
    for(const [y,dy] of [[.319,.255],[.523,.039]]){
     obj(mount,trim8,side*(w+.006)-(hinge?w:0),y,(lo+hi)/2-(hinge?.681:0),.024,dy,hi-lo-.004)
    }
   }
   const mark=sign(movable?door:root,'ХРЕБЕТ   /   86',side*(w+.018)-(movable?w:0),.616,.121-(movable?.681:0),.806,.097,'#faf6e9','#181d26');
   mark.rotation.y=side*Math.PI/2;
   obj(root,trim8,side*.54,b+.054,-R+.11,.068,.142,.094)
  }
  obj(root,trim8,0,b+.134,-R+.09,1.55,.064,.211).rotation.x=.12;
  obj(root,trim8,0,.32,-R-.045,1.48,.21,.096)
 }
 addFascia(root,index,lamps,paint,nose,lite);
 const soft=contactShadow(w,F+R,ax);
 root.add(soft);
 mergeFixed(door);mergeFixed(root,[door,soft,...lamps,...root.userData.wheels.map(w=>w.pivot)]);
 root.traverse(o=>o.castShadow=false);
 return {root,door,lamps,spec,wind,nose}
}
const carShades=[],contactMaps=new Map();
function contactShadow(w,len,ax){
 const key=[w,len,ax].join('/'),width=w*2.9,depth=len*1.28;
 if(!contactMaps.has(key)){
  const c=document.createElement('canvas');c.width=128;c.height=256;
  const ctx=c.getContext('2d');
  if(ctx.createImageData){
   const image=ctx.createImageData(128,256);
   for(let j=0;j<256;j++)for(let i=0;i<128;i++){
    const x=Math.abs((i+.5)/128-.5)*width,z=Math.abs((j+.5)/256-.5)*depth;
    const under=Math.exp(-((x/w)**5+(z/(len*.5))**6));
    const tire=Math.exp(-(((x-w+.125)/.145)**2+((z-ax)/.23)**2));
    image.data.set([6,10,19,Math.round(115*under+119*tire)],4*(128*j+i))
   }
   ctx.putImageData(image,0,0)
  }
  contactMaps.set(key,new T.CanvasTexture(c))
 }
 const shade=new T.Mesh(new T.PlaneGeometry(width,depth),new T.MeshBasicMaterial({map:contactMaps.get(key),transparent:true,depthWrite:false}));
 shade.rotation.x=-Math.PI/2;shade.position.y=.022;
 shade.visible=!s.noCarShadow;carShades.push(shade);
 return shade
}
function addFascia(a,i,lamps,paint,nose,lite){
 const [w,F,R,ax,r,b,h,fore,aft]=profiles[i],classic=[0,1,3,5,7].includes(i),sport=i>=8,roundLamp=[0,1,5,12].includes(i);
 const y=nose-.143,front=F+.024,steel=0xb9c2c8;
 const box=(c,x,Y,z,dx,dy,dz)=>obj(a,c,x,Y,z,dx,dy,dz);
 const shade=(c,x,Y,z,dx,dy,dz)=>{const m=box(c,x,Y,z,dx,dy,dz);m.material=paint;return m};
 const strip=(c,pts,z)=>{
  const mesh=meshStrip(a,solid8(c),pts.map(([x,low,hi])=>[[x,low,z],[x,hi,z]]));return mesh
 };
 const chromeLine=classic?steel:trim8;
 if(!classic){
  for(const j of [-1,1]){
   const flank=[0,.13,.35,.55];
   for(const end of [-1,1]){
    const z=end>0?F:-R;
    meshStrip(a,paint,flank.map(d=>{
     const x=j*(w-.131+Math.min(.131,d*.39));
     return [[x,.236,z-end*(d+.034)],[x,.343,z-end*d],[x,.539,z-end*d],[x,(end>0?nose:b)-.087+Math.min(.07,d*.109),z-end*(d+.012)]]
    }))
   }
   if(!lite){
    meshStrip(a,solid8(0x424d56),Array.from({length:13},(_,k)=>{
     let u=k/12,x=j*(w-.157-u*.225),z=F-.104-u*(F-.954),top=b-(b-nose)*Math.pow(Math.max(0,(z-.96)/(F-.96)),1.68);
     const y=top+.044-.026*(x/w)**2;
     return [[x,y,z],[x+j*.008,y+.005,z]]
    }))
   }
  }
 }
 if(i===13){
  box(trim8,0,.328,front,1.496,.259,.115);
  box(0x171c22,0,.56,front,1.41,.138,.093);
  box(0x353942,0,.49,front+.045,1.45,.031,.023);
  for(const side of [-1,1]){
   box(0xff9827,side*.594,.559,front+.055,.224,.069,.032);
   box(0xffedb5,side*.503,.296,front+.066,.208,.072,.034)
  }
 }else if(classic){
  box(steel,0,y,front,w*1.87,.282,.043);
  box(0x0b121a,0,y,front+.024,w*1.846,.256,.023);
  for(let k=-6;k<=6;k++){
   if(i===3||i===5)box(steel,k*.065,y,front+.044,.022,.227,.023);
   else if(k>=0)box(steel,0,y-.103+k*.034,front+.045,.814,.012,.021)
  }
  box(chromeLine,0,.409,front,w*1.986,.128,.139);
  box(trim8,0,.414,front+.071,w*1.87,.039,.016);
  box(steel,0,.37,-R-.039,w*1.95,.104,.146);
  for(let j of [-1,1])box(trim8,j*w*.67,.398,front+.064,.082,.201,.081)
 }else{
  const deep=i===8||i===11;
  strip(0x0c131a,[[-.56,.252,.283],[-.37,.243,deep?y+.075:.46],[.37,.243,deep?y+.075:.46],[.56,.252,.283]],front+.011);
  for(let k=0;k<(deep?10:4);k++)box(0x404853,0,.27+.039*k,front+.021,.996-.038*k,.015,.013);
  if(i===12){
   const smile=[];
   for(let k=-8;k<=8;k++)smile.push(new T.Vector3(k*.041,.44+.084*(k/8)**2,F+.046));
   obj(a,trim8,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(smile),20,.023,6));
   obj(a,steel,0,y,front+.017,1,1,1,new T.TorusGeometry(.051,.009,5,24));
  }else if(i===8){
   for(const j of [-1,1]){
    strip(chrome8,[[j*.304,y-.034,y],[j*.50,y-.045,y-.01],[j*.755,y+.044,y+.069]],front+.041);
    strip(trim8,[[j*.436,.267,.319],[j*.656,.213,.233],[j*.775,.234,.246]],front+.037)
   }
   const badge=obj(a,steel,0,y+.021,front+.066,1,1,1,new T.TorusGeometry(.051,.009,5,24));badge.scale.x=1.48;
   box(trim8,0,y,front,.823,.096,.064)
  }else if(i===9){
   for(const j of [-1,1]){
    box(steel,j*.182,y,front,.349,.184,.053);
    box(trim8,j*.182,y,front+.031,.322,.161,.022);
    for(let k=0;k<6;k++)box(0x434d56,j*(.049+.051*k),y,front+.049,.014,.144,.013)
   }
  }else{
   box(trim8,0,y,front,.839,.142,.054);
   box(i===10?red:steel,0,y+.031,front+.033,.868,.018,.014)
  }
  for(let j of [-1,1]){
   strip(trim8,[[j*.54,.266,.336],[j*.65,.246,.458],[j*.773,.265,.489]],front+.002);
   box(steel,j*.661,.339,front+.018,.136,.021,.017);
   shade(white,j*.652,.232,front,.36,.058,.068)
  }
 }
 for(const j of [-1,1]){
  const cx=j*(w-.262),z=front+.061;
  if(i===13){
   const x=j*.513;
   box(trim8,x,nose+.124,F-.275,.357,.208,.283);
   shade(white,x,nose+.229,F-.279,.377,.032,.311).rotation.x=-.072;
   box(steel,x,nose+.126,F-.129,.307,.157,.021);
   const optic=box(white,x,nose+.125,F-.112,.268,.123,.02);
   optic.material=new T.MeshStandardMaterial({color:0xfff3c9,emissive:0x705632});
   lamps.push(optic)
  }else if(roundLamp){
   let head=new T.MeshStandardMaterial({color:white});
   for(const offset of i===0?[-.099,.099]:[0]){
    const radius=i===0?.084:i===12?.145:.109;
    if(i===12){
     for(let lash=0;lash<6;lash++){
      const u=(lash-2.5)*.047,base=Math.sqrt(radius*radius-u*u);
      const points=[[0,0,0],[.019,.051,.035],[.058,.09,.067],[.084,.111,.075]].map(([x,Y,d])=>new T.Vector3(cx+j*(u+x),y+base+Y,z+d));
      obj(a,0x211323,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(points),8,.012,5))
     }
    }
    const ring=obj(a,steel,cx+offset,y,z,1,1,1,new T.TorusGeometry(radius+.007,.011,7,30));
    const bulb=cyl(a,white,cx+offset,y,z,radius,.022);bulb.rotation.x=Math.PI/2;bulb.material=head;
    if(offset<=0)lamps.push(bulb);
    if(!lite)for(let k=-2;k<=2;k++)box(0xa6b2b5,cx+offset+.022*k,y,z+.012,.004,.119,.003)
   }
   box(gold,j*.588,y-.18,front-.006,.164,.044,.039)
  }else{
   // Faceted housings follow the bumper around the outer corner.
   const lip=i===8?.097:i===9?.05:i===10?.036:.069;
   const width=w*.457,center=w-.307;
   const curve=u=>-.016*u-.148*Math.pow(Math.max(0,u),3);
   const upper=u=>lip*u*.59;
   const shape=[-1,-.82,-.5,-.28,0,.24,.47,.59,.7,.8,.91,1];
   const band=(lower,top,depth,mat)=>{
    const rows=shape.map(u=>{
     let k=(1-Math.max(0,u-.69)*1.99)*(i===8?.78:i===10?1.13:1);
     return [lower,top].map(v=>[j*width*u*.55,upper(u)+v*k,curve(u)+depth])
    });
    let shell=meshStrip(a,mat,rows);
    shell.position.set(j*center,y,z-.039);return shell
   };
   band(-.087,.089,-.007,solid8(0x111520));
   const lamp=band(-.055,.052,.003,new T.MeshStandardMaterial({color:white,side:T.DoubleSide}));
   lamps.push(lamp);
   band(.046,.068,.011,solid8(0xd3f5ff));
   if(i===9||i===10)band(-.064,-.048,.013,solid8(i===10?red:chrome8));
   for(const u of i===9?[-.47,.137]:[-.13]){
    const radius=i===9?.044:.047;
    const px=j*(center+width*u*.55),py=y+upper(u),pz=z-.024+curve(u);
    obj(a,0x444f60,px,py,pz,1,1,1,new T.TorusGeometry(radius,.011,5,20));
    const optic=cyl(a,0x8190a3,px,py,pz,radius*.76,.015);optic.rotation.x=Math.PI/2
   }
   box(0xe9a526,j*(center+width*.339),y+.013,z-.067,.023,.081,.017);
  }
  const taillight=classic?.172:.126;
  box(0x651723,j*(w-.304),b-.181,-R-.023,.461,taillight+.038,.061);
  box(0xd62128,j*(w-.304),b-.172,-R-.056,.438,taillight,.018);
  box(white,j*(w-.411),b-.209,-R-.068,.164,.03,.012);
  box(gold,j*(w-.142),b-.166,-R-.068,.084,.063,.015);
  if(!lite){
   if(j===1||sport){
    const tip=obj(a,steel,j*.586,.186,-R-.068,1,1,1,new T.TorusGeometry(.049,.01,6,16));
    tip.scale.x=1.28;
    const pipe=cyl(a,rubber8,j*.586,.186,-R+.076,.05,.284);pipe.rotation.x=Math.PI/2;pipe.scale.x*=1.28
   }
   box(trim8,j*.337,b+.068,classic?.754:.966,.61,.018,.033).rotation.z=.055*j
  }
  if(j===1&&[10,11,2,6].includes(i))shade(white,0,h,-R+.167,1.39,.047,.337);
 }
 if(!classic){
  const bezels=[-.86,-.72,-.51,0,.51,.72,.86];
  meshStrip(a,solid8(0x1d2128),bezels.map(x=>[[x*w,.162,F+.061-.084*x*x],[x*w,.222,F+.054-.084*x*x]]));
  meshStrip(a,paint,bezels.map(x=>[[x*w,.241,-R-.039+.093*x*x],[x*w,.358,-R-.067+.093*x*x]]))
 }
 if(!lite){
  sign(a,plates[i],0,classic?.382:.419,F+.157,.513,.113,'#f8f6ec','#101318');
  sign(a,plates[i],0,.537,-R-.093,.513,.113,'#f8f6ec','#101318').rotation.y=Math.PI;
  sign(a,['В А З','НИВА','LADA','Г А З','LARGUS','АЗЛК','ВАЗ','ЖИГУЛИ','TOYOTA','BMW','GTI','SUBARU','MATIZ','TRUENO'][i],0,.824,-R-.053,.254,.069,'#202632','#d5dce0').rotation.y=Math.PI;
  box(trim8,0,.405,F+.121,.543,.127,.067);
  if(i===1){
   const spare=obj(a,rubber8,.267,.834,-R-.131,1,1,1,new T.TorusGeometry(.272,.093,10,36));
   const hub=cyl(a,metal,.267,.834,-R-.124,.207,.158);hub.rotation.x=Math.PI/2
  }
 }else box(white,0,.416,F+.127,.533,.121,.046)
}
// Keep stable lane objects for sound, steering and crossing checks. Swap only off screen.
const laneLooks=[[[8,0xeeb941],[1,0x829164],[5,0xa52d34],[11,0xd3dadb]],[[10,0x246e65],[3,0x3c4653],[2,0xd3b78e],[7,0x388879]]];
function swapTraffic(root,i){
 const list=laneLooks[i],index=(root.variant??-1)+1;
 root.variant=index%list.length;
 const look=list[root.variant];
 const model=look[2]??=makeVehicle(look[0],look[1],true).root;
 if(root.car)root.remove(root.car);
 root.add(model);root.car=model;root.userData.wheels=model.userData.wheels
}
const traffic=[[6,7.23],[24,10.22]].map(([x,z],k)=>{
 const root=new T.Group();swapTraffic(root,k);
 root.position.set(x,0,z);root.rotation.y=k?Math.PI/2:-Math.PI/2;
 scene.add(root);return root
});
