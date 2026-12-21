document.documentElement.dataset.gameBuild='68';window.__gameBuild='68';
import * as THREE from 'three';
window.__gameStage='module-imported';
const fallbackDecor=[],fallbackTrees=[];
const scene=new THREE.Scene();scene.background=new THREE.Color(0xa9c4ce);scene.fog=new THREE.FogExp2(0xa9c4ce,.00082);
// Cinematic sky gradient: bright horizon, deeper blue zenith and a subtle sun halo.
const skyGeo=new THREE.SphereGeometry(3100,32,18);
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{topColor:{value:new THREE.Color(0x477fae)},horizonColor:{value:new THREE.Color(0xc8d9dc)},sunColor:{value:new THREE.Color(0xffe5bf)},sunDirection:{value:new THREE.Vector3(-.45,.72,.35).normalize()}},vertexShader:`varying vec3 vWorld;void main(){vec4 w=modelMatrix*vec4(position,1.0);vWorld=normalize(w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform vec3 topColor;uniform vec3 horizonColor;uniform vec3 sunColor;uniform vec3 sunDirection;varying vec3 vWorld;void main(){float h=max(vWorld.y,0.0);float t=smoothstep(-.08,.72,h);vec3 col=mix(horizonColor,topColor,t);float sun=pow(max(dot(normalize(vWorld),normalize(sunDirection)),0.0),180.0);float glow=pow(max(dot(normalize(vWorld),normalize(sunDirection)),0.0),9.0);col+=sunColor*(sun*.72+glow*.075);gl_FragColor=vec4(col,1.0);}`});
const sky=new THREE.Mesh(skyGeo,skyMat);sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);
// Procedural ground microtexture gives uncovered terrain a natural, non-flat surface.
function makeGroundTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#74875a';x.fillRect(0,0,512,512);for(let i=0;i<19000;i++){const px=Math.random()*512,py=Math.random()*512,r=.4+Math.random()*2.2;x.fillStyle=Math.random()>.5?'rgba(190,190,125,.10)':'rgba(35,65,35,.12)';x.beginPath();x.ellipse(px,py,r,r*(.35+Math.random()),Math.random()*Math.PI,0,Math.PI*2);x.fill()}for(let i=0;i<100;i++){x.strokeStyle='rgba(220,210,160,.035)';x.lineWidth=1+Math.random()*2;x.beginPath();x.moveTo(Math.random()*512,Math.random()*512);x.lineTo(Math.random()*512,Math.random()*512);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(28,28);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,3200);
const highSpecDevice=(navigator.deviceMemory||4)>=8,pixelCap=highSpecDevice?2:1.65;
let renderer;try{renderer=new THREE.WebGLRenderer({antialias:highSpecDevice,powerPreference:'high-performance',alpha:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:false,stencil:false,depth:true})}catch(primaryRendererError){console.warn('High-quality WebGL context failed; using compatibility settings',primaryRendererError);renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'default',failIfMajorPerformanceCaveat:false})}renderer.setClearColor(0xa9c4ce,1);renderer.setPixelRatio(Math.min(devicePixelRatio,pixelCap));renderer.setSize(innerWidth,innerHeight);renderer.domElement.id='game-canvas';window.__gameStage='renderer-created';renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();window.__renderError='WebGL context lost';say('Графический движок потерял соединение')});renderer.domElement.addEventListener('webglcontextrestored',()=>{window.__renderError='';say('Графика восстановлена')});renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.outputColorSpace=THREE.SRGBColorSpace;document.body.appendChild(renderer.domElement);
const hemiLight=new THREE.HemisphereLight(0xd9efff,0x526044,2.0);scene.add(hemiLight);
const sun=new THREE.DirectionalLight(0xffe4bd,3.0);sun.position.set(-65,95,40);sun.castShadow=true;sun.shadow.mapSize.set(highSpecDevice?3072:2048,highSpecDevice?3072:2048);sun.shadow.camera.left=-145;sun.shadow.camera.right=145;sun.shadow.camera.top=145;sun.shadow.camera.bottom=-145;sun.shadow.camera.near=.5;sun.shadow.camera.far=360;sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00035;sun.shadow.normalBias=.025;sun.shadow.radius=4;scene.add(sun);scene.add(sun.target);
const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function makePlasterTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#b9b5a8';x.fillRect(0,0,512,512);for(let i=0;i<24000;i++){const px=Math.random()*512,py=Math.random()*512,a=.018+Math.random()*.09;x.fillStyle=Math.random()>.5?'rgba(255,255,245,'+a+')':'rgba(55,48,38,'+(a*.7)+')';x.beginPath();x.arc(px,py,.35+Math.random()*1.7,0,Math.PI*2);x.fill()}for(let i=0;i<34;i++){const px=Math.random()*512;x.strokeStyle='rgba(65,54,43,.045)';x.lineWidth=1+Math.random()*3;x.beginPath();x.moveTo(px,0);x.lineTo(px+(Math.random()-.5)*8,512);x.stroke()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
function makeRoofTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#625b54';x.fillRect(0,0,512,512);for(let row=0;row<20;row++){const y=row*26;for(let col=-1;col<13;col++){const xx=col*44+(row%2)*22;x.fillStyle=['#71675d','#5b5650','#817367','#4e514e'][Math.abs((row*7+col*3)%4)];x.fillRect(xx+1,y+1,42,24);x.strokeStyle='rgba(25,27,25,.38)';x.lineWidth=1;x.strokeRect(xx+1,y+1,42,24);x.fillStyle='rgba(235,220,195,.09)';x.fillRect(xx+3,y+3,36,2)}}for(let i=0;i<9000;i++){x.fillStyle=Math.random()>.5?'rgba(230,220,205,.035)':'rgba(10,12,12,.045)';x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const plasterTexture=makePlasterTexture(),roofTexture=makeRoofTexture();
function makeAsphaltTexture(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#414541';x.fillRect(0,0,512,512);for(let i=0;i<22000;i++){const px=Math.random()*512,py=Math.random()*512,r=.35+Math.random()*1.8;x.fillStyle=Math.random()>.52?'rgba(205,205,190,.11)':'rgba(8,10,9,.2)';x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fill()}for(let i=0;i<34;i++){const px=Math.random()*512,py=Math.random()*512;x.strokeStyle='rgba(12,15,13,.28)';x.lineWidth=.6+Math.random()*.8;x.beginPath();x.moveTo(px,py);x.lineTo(px+(Math.random()-.5)*30,py+8+Math.random()*35);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const asphaltTexture=makeAsphaltTexture();asphaltTexture.anisotropy=8;

function makeWaterTexture(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#386c7c';x.fillRect(0,0,256,256);for(let i=0;i<1800;i++){const px=Math.random()*256,py=Math.random()*256,r=.4+Math.random()*1.7;x.fillStyle=Math.random()>.5?'rgba(190,224,220,.13)':'rgba(8,38,48,.12)';x.beginPath();x.arc(px,py,r,0,Math.PI*2);x.fill()}for(let row=0;row<20;row++){const y=row*13+Math.random()*5;x.strokeStyle='rgba(190,226,223,.12)';x.lineWidth=.6+Math.random()*.8;x.beginPath();x.moveTo(0,y);for(let xPos=0;xPos<=256;xPos+=24)x.lineTo(xPos,y+Math.sin(xPos*.045+row)*2.5);x.stroke()}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const waterSurfaceMaterial=new THREE.MeshPhysicalMaterial({color:0xffffff,map:makeWaterTexture(),roughness:.28,metalness:.08,clearcoat:.68,clearcoatRoughness:.22,transparent:true,opacity:.94,depthWrite:false});
const grass=new THREE.MeshStandardMaterial({color:0xffffff,map:makeGroundTexture(),roughness:1}),road=new THREE.MeshStandardMaterial({color:0xffffff,map:asphaltTexture,roughness:.98}),roadEdge=mat(0xaaa99a),wood=mat(0x74533a),white=mat(0xe4ddc9),roofMats=[mat(0x713d31),mat(0x4b5150),mat(0x6e5140),mat(0x873f32)],windowMat=new THREE.MeshStandardMaterial({color:0x748f9a,roughness:.2,metalness:.22}),dark=mat(0x302a25);
roofMats.forEach(m=>{m.map=roofTexture;m.bumpMap=roofTexture;m.bumpScale=.075;m.roughness=.9;m.metalness=.02;m.needsUpdate=true});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(4200,4200),grass);ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
function box(parent,x,y,z,w,h,d,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
const fallbackRoads=[];function roadStrip(x,z,w,d){const o=new THREE.Mesh(new THREE.PlaneGeometry(w,d),road);o.rotation.x=-Math.PI/2;o.position.set(x,.005,z);o.receiveShadow=true;scene.add(o);fallbackRoads.push(o)}
// Village lanes and grassy verges
roadStrip(0,0,9,430);roadStrip(-37,18,4.5,230);roadStrip(36,-12,4,210);roadStrip(0,-62,190,5);roadStrip(0,64,180,4);roadStrip(0,-132,260,4.2);roadStrip(0,132,260,4.2);roadStrip(-92,0,4,270);roadStrip(92,0,4,270);
for(let z=-210;z<220;z+=18){fallbackRoads.push(box(scene,0,.02,z,9.3,.035,.16,roadEdge))}
// Distant rolling tree line
const trunkM=mat(0x594431),leafMats=[mat(0x294b37),mat(0x365b3c),mat(0x496a43),mat(0x607a4a)];leafMats.forEach(m=>{m.roughness=.96;m.metalness=0});
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const t=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.22*s,2.35*s,9),trunkM);t.position.y=1.17*s;t.castShadow=true;g.add(t);const crownGeo=new THREE.SphereGeometry(1,12,9);for(let k=0;k<4;k++){const crown=new THREE.Mesh(crownGeo,leafMats[(Math.random()*leafMats.length)|0]);const a=k*Math.PI*.5+Math.random()*.35;crown.position.set(Math.cos(a)*.42*s,(2.35+(k%2)*.22)*s,Math.sin(a)*.42*s);crown.scale.set((.82+Math.random()*.18)*s,(.88+Math.random()*.2)*s,(.82+Math.random()*.18)*s);crown.castShadow=true;crown.receiveShadow=true;g.add(crown)}return g}
for(let i=0;i<180;i++){const a=Math.random()*Math.PI*2,r=105+Math.random()*115;fallbackTrees.push(tree(Math.cos(a)*r,Math.sin(a)*r,.7+Math.random()*.9))}
// Far woodland belt: instanced meshes keep the expanded village performant on phones.
{
 const count=1450, trunkGeo=new THREE.CylinderGeometry(.11,.17,2.4,5), crownGeo=new THREE.IcosahedronGeometry(1,0);
 const trunks=new THREE.InstancedMesh(trunkGeo,trunkM,count), crowns=new THREE.InstancedMesh(crownGeo,leafMats[1],count);
 const dummy=new THREE.Object3D();
 for(let i=0;i<count;i++){
  const a=Math.random()*Math.PI*2, radius=720+Math.random()*1320, x=Math.cos(a)*radius, z=Math.sin(a)*radius, scale=.65+Math.random()*.95;
  dummy.position.set(x,1.2*scale,z);dummy.scale.setScalar(scale);dummy.rotation.y=Math.random()*Math.PI;dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
  dummy.position.set(x,(2.25+Math.random()*.6)*scale,z);dummy.scale.setScalar(1.05*scale);dummy.rotation.set(Math.random()*.2,Math.random()*Math.PI,Math.random()*.2);dummy.updateMatrix();crowns.setMatrixAt(i,dummy.matrix);
 }
 trunks.castShadow=false;crowns.castShadow=false;scene.add(trunks,crowns);fallbackTrees.push(trunks,crowns);
}
// Houses along both sides of the main village road
const houseSpots=[];for(let side of [-1,1])for(let z=-174;z<=174;z+=25+Math.random()*7)houseSpots.push([side*(13+Math.random()*7),z]);
for(let side of [-1,1])for(let z=-112;z<=112;z+=34){houseSpots.push([side*(48+Math.random()*3),z]);houseSpots.push([side*(103+Math.random()*4),z+(Math.random()-.5)*8])}const proceduralHouses=[],worldColliders=[],osmColliders=[],factoryColliders=[];function house(x,z,idx){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);proceduralHouses.push(g);const w=7+Math.random()*3,d=7+Math.random()*3,h=3.1+Math.random()*.6;worldColliders.push({x,z,rx:w*.56,rz:d*.56});const wall= [white,mat(0xc4b08d),mat(0xb9c2b5),mat(0xd4c4a8)][idx%4].clone();wall.map=plasterTexture;wall.bumpMap=plasterTexture;wall.bumpScale=.035;wall.needsUpdate=true;box(g,0,h/2,0,w,h,d,wall);
const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,2.2,4),roofMats[idx%4]);roof.rotation.y=Math.PI/4;roof.position.y=h+1.05;roof.castShadow=true;roof.receiveShadow=true;g.add(roof);
for(const face of [-1,1])for(const xx of [-w*.27,w*.27]){box(g,xx,1.9,face*(d/2+.025),1.05,1.05,.08,white);box(g,xx,1.9,face*(d/2+.075),.78,.78,.045,windowMat);box(g,xx,1.9,face*(d/2+.11),.06,1.05,.05,dark);box(g,xx,1.9,face*(d/2+.11),.82,.06,.05,dark)}
box(g,0,1.05,d/2+.06,1.1,2.1,.12,wood);
const chimney=box(g,w*.25,h+2.1,-d*.2,.55,1.4,.6,mat(0x8c8173));chimney.castShadow=true;
// small porch
box(g,0,.16,d/2+1.05,2.8,.22,1.8,wood);for(let px of [-1.15,1.15])box(g,px,1,d/2+1.65,.12,2,.12,white);
// garden fence
const fenceM=mat(0xb4a68d);for(let side of [-1,1]){for(let q=-1;q<=1;q++){box(g,side*(w/2+1.7),.65,q*(d/2+2.2),.12,1.25,.12,fenceM)}for(let yy of [.38,.85])box(g,side*(w/2+1.7),yy,0,.12,.12,d+4.4,fenceM)}
for(let q of [-1,1])for(let xx=-1;xx<=1;xx++)box(g,xx*(w/2+1.7),.65,q*(d/2+2.2),w/2+1.8,.12,.12,fenceM);
const yard=new THREE.Mesh(new THREE.PlaneGeometry(w+8,d+10),mat(0x78905b));yard.rotation.x=-Math.PI/2;yard.position.set(0,.012,0);yard.receiveShadow=true;g.add(yard);
if(idx%3===0)fallbackDecor.push(tree(-w/2-2,d/2+2,.65),tree(w/2+2,-d/2-2,.55))
}
houseSpots.forEach((p,i)=>house(p[0],p[1],i));
// scattered utility poles
for(let z=-180;z<190;z+=34){for(let x of [-7,7])fallbackDecor.push(box(scene,x,4,z,.18,8,.18,wood),box(scene,x,7.6,z,.2,.16,2.2,wood))}
// Player character, stylized but detailed
const player=new THREE.Group();scene.add(player);
const skin=mat(0xd4a47f),shirt=mat(0x345f59),pants=mat(0x293541),shoe=mat(0x202326),hair=mat(0x382d27);
const torso= new THREE.Mesh(new THREE.CapsuleGeometry(.48,.75,5,10),shirt);torso.position.y=1.55;torso.castShadow=true;player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),skin);head.position.y=2.35;head.castShadow=true;player.add(head);
const haircap=new THREE.Mesh(new THREE.SphereGeometry(.35,16,10,0,Math.PI*2,0,Math.PI*.48),hair);haircap.position.y=2.43;player.add(haircap);
const legs=[];for(let x of [-.22,.22]){const l=new THREE.Group();l.position.set(x,1.05,0);player.add(l);const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.65,4,8),pants);leg.position.y=-.25;leg.castShadow=true;l.add(leg);const foot=box(l,0,-.66,.1,.32,.18,.52,shoe);legs.push(l)}
const arms=[];for(let x of [-.58,.58]){const a=new THREE.Group();a.position.set(x,1.85,0);player.add(a);const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.62,4,8),shirt);arm.rotation.z=x<0?-.12:.12;arm.position.y=-.34;arm.castShadow=true;a.add(arm);arms.push(a)}
// Character finishing: layered outdoor jacket, backpack, boots and facial details.
const avatarDark=mat(0x263e39),avatarStrap=mat(0x514638),avatarTrim=mat(0xc2b58f),avatarSkinLight=mat(0xe0b28f),avatarEye=mat(0xf1eee4),avatarIris=mat(0x40372e);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.17,.18,.28,10),skin);neck.position.set(0,2.12,0);neck.castShadow=true;player.add(neck);
for(const side of [-1,1]){
 const ear=new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),skin);ear.position.set(side*.325,2.32,.015);ear.scale.set(.8,1.15,.7);player.add(ear);
 const eye=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),avatarEye);eye.position.set(side*.125,2.39,.293);player.add(eye);
 const iris=new THREE.Mesh(new THREE.SphereGeometry(.024,8,6),avatarIris);iris.position.set(side*.125,2.39,.34);player.add(iris);
 const brow=box(player,side*.125,2.48,.29,.14,.035,.045,hair);brow.rotation.z=side*-.08;
 const bootSole=box(player,side*.22,.19,.13,.36,.12,.58,shoe);bootSole.castShadow=true;
 const cuff=box(player,side*.58,1.28,.015,.28,.12,.29,avatarTrim);cuff.rotation.z=side*.12;
}
const nose=new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),skin);nose.position.set(0,2.29,.34);nose.scale.set(.72,.75,1);player.add(nose);
box(player,0,2.17,.326,.105,.025,.025,mat(0x744e46));
const jacketZip=box(player,0,1.55,.465,.045,.78,.025,avatarTrim);
for(const side of [-1,1]){box(player,side*.27,1.36,.41,.19,.24,.055,avatarDark);box(player,side*.25,1.73,.405,.1,.26,.05,avatarTrim)}
const backpack=box(player,0,1.58,-.49,.72,.82,.34,avatarDark);backpack.castShadow=true;
box(player,0,1.99,-.48,.78,.18,.38,avatarStrap);
box(player,0,1.3,-.49,.56,.27,.39,avatarStrap);
for(const side of [-1,1]){const strap=box(player,side*.29,1.62,-.22,.095,.78,.09,avatarStrap);strap.rotation.z=side*-.08;box(player,side*.17,1.1,-.28,.26,.11,.08,avatarTrim)}
box(player,0,1.07,-.03,.82,.1,.64,avatarStrap);
const hood=new THREE.Mesh(new THREE.TorusGeometry(.29,.075,8,16),avatarDark);hood.position.set(0,2.08,-.28);hood.rotation.x=.15;player.add(hood);
player.position.set(0,0,0);try{const saved=JSON.parse(localStorage.getItem('tukhovichi3d-save')||'null');if(saved&&Number.isFinite(saved.x)&&Number.isFinite(saved.z)){player.position.set(THREE.MathUtils.clamp(saved.x,-1900,1900),0,THREE.MathUtils.clamp(saved.z,-1900,1900))}}catch(e){}
let yaw=0,pitch=.22,third=true,running=false,vy=0,onGround=true,cameraDistance=7;try{const saved=JSON.parse(localStorage.getItem('tukhovichi3d-save')||'null');if(saved&&Number.isFinite(saved.yaw))yaw=saved.yaw}catch(e){}const velocity=new THREE.Vector3();let joy={x:0,y:0};
const toast=document.querySelector('#toast');let toastTimer;function say(t){toast.textContent=t;toast.style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.style.opacity=0,1700)}
const joyEl=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyPointer=null;
function joyMove(e){const r=joyEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=43,len=Math.hypot(dx,dy),k=Math.min(1,max/(len||1));joy.x=dx*k/max;joy.y=dy*k/max;stick.style.transform=`translate(${joy.x*max}px,${joy.y*max}px)`}
joyEl.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;joyEl.setPointerCapture(e.pointerId);joyMove(e)});joyEl.addEventListener('pointermove',e=>{if(e.pointerId===joyPointer){e.preventDefault();joyMove(e)}});function joyEnd(e){if(e.pointerId===joyPointer){joyPointer=null;joy={x:0,y:0};stick.style.transform='translate(0,0)'}}joyEl.addEventListener('pointerup',joyEnd);joyEl.addEventListener('pointercancel',joyEnd);
let lookPointer=null,lastX=0,lastY=0;renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX<160&&e.clientY>innerHeight-190)return;lookPointer=e.pointerId;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId)});renderer.domElement.addEventListener('pointermove',e=>{if(e.pointerId!==lookPointer)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;yaw-=dx*.006;pitch=THREE.MathUtils.clamp(pitch+dy*.004,-.05,.85)});renderer.domElement.addEventListener('pointerup',e=>{if(e.pointerId===lookPointer)lookPointer=null});
document.querySelector('#zoomIn').onclick=()=>{cameraDistance=Math.max(4,cameraDistance-1.5);say('Камера ближе')};document.querySelector('#zoomOut').onclick=()=>{cameraDistance=Math.min(18,cameraDistance+1.5);say('Камера дальше')};
document.querySelector('#view').onclick=()=>{third=!third;document.querySelector('#view').textContent=third?'Вид: сзади':'Вид: от первого лица';say(third?'Камера за персонажем':'Вид от первого лица')};
document.querySelector('#run').onpointerdown=()=>running=true;document.querySelector('#run').onpointerup=()=>running=false;document.querySelector('#run').onpointercancel=()=>running=false;
document.querySelector('#jump').onclick=()=>{if(onGround){vy=7.2;onGround=false}};document.querySelector('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else say('В браузере открой меню и выбери «На весь экран»')}catch(e){say('Полный экран недоступен в этом браузере')}};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' ')document.querySelector('#jump').click()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);


const miniMapFeatures={roads:[],buildings:[],water:[]};let mapReady=false,aerialReady=false;function revealGame(){if(!mapReady||!aerialReady)return;const loader=document.querySelector('#loading');if(loader){loader.style.opacity=0;setTimeout(()=>loader.remove(),650)}}setTimeout(()=>{if(!aerialReady){aerialReady=true;revealGame()}},14000);setTimeout(()=>{if(!mapReady){mapReady=true;revealGame();say('Карта догружается в фоне…')}},16000);
// Pull real OpenStreetMap road lines and building footprints for the village.
// If the public endpoint is unavailable, the handcrafted world remains playable.
async function loadVillageMap(){try{const q='[out:json][timeout:25];(way(around:1900,52.8091,25.96598)["highway"];way(around:1900,52.8091,25.96598)["building"];way(around:1900,52.8091,25.96598)["waterway"];way(around:1900,52.8091,25.96598)["natural"~"wood|water|scrub|wetland"];way(around:1900,52.8091,25.96598)["landuse"~"forest|meadow|farmland|grass|industrial|residential|commercial|retail|orchard|allotments|cemetery|village_green|recreation_ground"];way(around:1900,52.8091,25.96598)["leisure"~"park|playground|sports_centre"];way(around:1900,52.8091,25.96598)["railway"];way(around:1900,52.8091,25.96598)["amenity"];way(around:1900,52.8091,25.96598)["shop"];way(around:1900,52.8091,25.96598)["tourism"];way(around:1900,52.8091,25.96598)["historic"];node(around:1900,52.8091,25.96598)["amenity"];node(around:1900,52.8091,25.96598)["shop"];node(around:1900,52.8091,25.96598)["public_transport"];node(around:1900,52.8091,25.96598)["leisure"];node(around:1900,52.8091,25.96598)["tourism"];node(around:1900,52.8091,25.96598)["name"];);out geom;';let response=null,data=null;try{try{const local=await fetch('./tukhovichi-osm.json',{cache:'no-cache'});if(local.ok){const bundle=await local.json();data={elements:bundle.elements.map(e=>e.type==='way'?{...e,geometry:e.geometry.map(([lat,lon])=>({lat,lon}))}:e)};say('Загружена карта Туховичей: OpenStreetMap')}}catch(localError){console.warn('Bundled OSM map unavailable',localError)}if(!data){for(const endpoint of ['https://overpass.openstreetmap.fr/api/interpreter','https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter']){try{const candidate=await fetch(endpoint+'?data='+encodeURIComponent(q),{signal:AbortSignal.timeout(18000)});if(candidate.ok){response=candidate;break}}catch(err){console.warn('OSM endpoint unavailable',endpoint)}}if(!response)throw Error('No Overpass endpoint available');data=await response.json();try{const packed=JSON.stringify(data);if(packed.length<4500000)localStorage.setItem('tukhovichi-osm-cache-v2',packed)}catch(cacheError){console.warn('OSM cache could not be saved',cacheError)}}}catch(networkError){try{const cached=localStorage.getItem('tukhovichi-osm-cache-v2');if(!cached)throw networkError;data=JSON.parse(cached);say('Офлайн: загружена сохранённая карта Туховичей')}catch(cacheError){throw networkError}}const ways=data.elements||[];let roadCount=0,buildingCount=0,osmWindowCount=0,osmDoorCount=0;const forestPolygons=[];
const residentialHomes=[],streetLampSpots=[];
const yardFencePosts=new THREE.InstancedMesh(new THREE.BoxGeometry(.13,1.05,.13),mat(0xb6aa92),1200);
const yardFenceRails=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.1,.09),mat(0x8e826e),3600);
const fenceDummy=new THREE.Object3D();let yardPostCount=0,yardRailCount=0;
function addYardPost(x,z){if(yardPostCount>=yardFencePosts.instanceMatrix.count)return;fenceDummy.position.set(x,.53,z);fenceDummy.rotation.set(0,0,0);fenceDummy.scale.set(1,1,1);fenceDummy.updateMatrix();yardFencePosts.setMatrixAt(yardPostCount++,fenceDummy.matrix)}
function addYardRail(a,b,y){if(yardRailCount>=yardFenceRails.instanceMatrix.count)return;const dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz);if(len<.2)return;fenceDummy.position.set((a.x+b.x)/2,y,(a.z+b.z)/2);fenceDummy.rotation.set(0,-Math.atan2(dz,dx),0);fenceDummy.scale.set(len,1,1);fenceDummy.updateMatrix();yardFenceRails.setMatrixAt(yardRailCount++,fenceDummy.matrix)}const osmWindowInstances=new THREE.InstancedMesh(new THREE.BoxGeometry(.88,.9,.09),windowMat,1600),osmDoorInstances=new THREE.InstancedMesh(new THREE.BoxGeometry(.95,2.05,.12),wood,600),detailDummy=new THREE.Object3D();osmWindowInstances.castShadow=false;osmDoorInstances.castShadow=false;const lat0=52.8091,lon0=25.96598,cos=Math.cos(lat0*Math.PI/180);const xy=p=>({x:(p.lon-lon0)*111320*cos,z:-(p.lat-lat0)*111320});
function addPoiLabel(label,x,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='rgba(16,35,41,.88)';ctx.beginPath();ctx.roundRect(8,8,496,112,26);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 43px system-ui,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,256,66,460);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:true}));sprite.position.set(x,5,z);sprite.scale.set(Math.max(5,Math.min(16,label.length*.72)),1.8,1);scene.add(sprite)}
function addHouseNumber(label,x,z){const c=document.createElement('canvas');c.width=128;c.height=88;const ctx=c.getContext('2d');ctx.fillStyle='rgba(20,29,30,.82)';ctx.beginPath();ctx.roundRect(8,8,112,72,16);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 46px system-ui,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(String(label),64,45,100);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthTest:true}));sprite.position.set(x,2.25,z);sprite.scale.set(1.55,1.05,1);scene.add(sprite)}
const poiNames={school:'Школа',kindergarten:'Детский сад',clinic:'Амбулатория',doctors:'Медицина',post_office:'Почта',community_centre:'Дом культуры',bus_station:'Автостанция',bus_stop:'Остановка',convenience:'Магазин',supermarket:'Магазин',pharmacy:'Аптека',fuel:'АЗС',library:'Библиотека',playground:'Детская площадка',sports_centre:'Спорт',park:'Парк',place_of_worship:'Церковь',townhall:'Сельсовет'};
const roadSurfaceMats={asphalt:road,paved:road,compacted:mat(0x897f6c),gravel:mat(0x8b806b),fine_gravel:mat(0x978c77),ground:mat(0x9a8b70),dirt:mat(0x927c5d),unpaved:mat(0x8c806b)};const factoryBuildingHeights={137815420:9,137815414:8,137815439:7,137815437:6,137815426:6,137815427:6},apartmentBuildingHeights={132806371:6.4};let poiCount=0;const seenRoadNames=new Set();
for(const w of ways){const tags=w.tags||{};if(w.type==='node'&&Number.isFinite(w.lat)&&Number.isFinite(w.lon)){const p=xy({lat:w.lat,lon:w.lon}),label=tags['name:ru']||tags.name||poiNames[tags.amenity]||poiNames[tags.shop]||poiNames[tags.public_transport];if(label){const pin=new THREE.Mesh(new THREE.CylinderGeometry(.16,.28,.7,8),new THREE.MeshStandardMaterial({color:0xe4c17b,roughness:.5}));pin.position.set(p.x,.36,p.z);pin.castShadow=true;scene.add(pin);addPoiLabel(label,p.x,p.z);poiCount++}continue}if(!w.geometry||w.geometry.length<2)continue;
if(tags.amenity||tags.shop||tags.leisure||tags.tourism||tags.historic||tags.office||tags.industrial||tags.man_made||(tags.building&&tags.name)){const label=tags['name:ru']||tags.name||poiNames[tags.amenity]||poiNames[tags.shop]||poiNames[tags.leisure]||poiNames[tags.tourism]||poiNames[tags.historic]||'Офис';if(label){const center=w.geometry.reduce((a,b)=>({lat:a.lat+b.lat/w.geometry.length,lon:a.lon+b.lon/w.geometry.length}),{lat:0,lon:0});const p=xy(center);addPoiLabel(label,p.x,p.z);poiCount++}}const isWoodland=tags.natural==='wood'||tags.landuse==='forest',isWater=tags.natural==='water',isIndustrial=tags.landuse==='industrial',isPark=tags.leisure==='park'||tags.leisure==='playground'||tags.leisure==='sports_centre';if((isWoodland||isWater||['meadow','farmland','grass','industrial','residential','commercial','retail','orchard','allotments','cemetery','village_green','recreation_ground'].includes(tags.landuse)||['scrub','wetland'].includes(tags.natural)||isPark)&&w.geometry.length>=4){const areaPts=w.geometry.map(xy);if(isWoodland)forestPolygons.push(areaPts);const areaShape=new THREE.Shape();areaShape.moveTo(areaPts[0].x,-areaPts[0].z);for(let p=1;p<areaPts.length;p++)areaShape.lineTo(areaPts[p].x,-areaPts[p].z);areaShape.closePath();const areaGeo=new THREE.ShapeGeometry(areaShape);areaGeo.rotateX(-Math.PI/2);const areaColor=isWater?0x477f91:(isWoodland?0x49613b:(isIndustrial?0x777d7a:(tags.landuse==='farmland'?0x8c9560:(isPark?0x5d8052:(tags.landuse==='residential'?0x8a956b:(tags.natural==='wetland'?0x627d70:0x728a55))))));const opacity=isWater?.82:(isIndustrial?.06:(tags.landuse==='residential'?.025:(isPark?.07:.05)));const areaMat=new THREE.MeshStandardMaterial({color:areaColor,roughness:1,side:THREE.DoubleSide,transparent:true,opacity,depthWrite:false});const areaMesh=new THREE.Mesh(areaGeo,areaMat);areaMesh.position.y=isWater?.025:-.055;areaMesh.receiveShadow=true;scene.add(areaMesh)}
if(tags.waterway){const pts=w.geometry.map(xy);miniMapFeatures.water.push(pts);const width=tags.waterway==='river'?10:tags.waterway==='stream'?1.5:tags.waterway==='drain'?.8:tags.waterway==='ditch'?.55:tags.waterway==='canal'?3.5:1.2,verts=[],uvs=[],indices=[];let waterLength=0;for(let n=0;n<pts.length;n++){if(n>0)waterLength+=Math.hypot(pts[n].x-pts[n-1].x,pts[n].z-pts[n-1].z);const a=pts[Math.max(0,n-1)],b=pts[Math.min(pts.length-1,n+1)],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1,px=-dz/len*width/2,pz=dx/len*width/2;verts.push(pts[n].x+px,.045,pts[n].z+pz,pts[n].x-px,.045,pts[n].z-pz);const u=waterLength/9;uvs.push(u,0,u,1);if(n<pts.length-1){const k=n*2;indices.push(k,k+2,k+1,k+1,k+2,k+3)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();const water=new THREE.Mesh(geo,waterSurfaceMaterial);water.receiveShadow=true;scene.add(water)}if(tags.railway){const pts=w.geometry.map(xy).filter(p=>Math.hypot(p.x,p.z)<=2050);if(pts.length<2)continue;const verts=[],isNarrow=tags.railway==='narrow_gauge',gauge=isNarrow?.375:.72,sleeperMat=mat(0x5c4938);let sleeperTotal=0;if(isNarrow)for(let n=0;n<pts.length-1;n++)sleeperTotal+=Math.max(1,Math.ceil(Math.hypot(pts[n+1].x-pts[n].x,pts[n+1].z-pts[n].z)/1.35));const sleeperMesh=isNarrow?new THREE.InstancedMesh(new THREE.BoxGeometry(1.15,.14,.14),sleeperMat,sleeperTotal):null,sleeperDummy=new THREE.Object3D();let sleeperIndex=0;for(let n=0;n<pts.length-1;n++){const a=pts[n],b=pts[n+1],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1;if(isNarrow){const steps=Math.max(1,Math.ceil(len/1.35));for(let k=0;k<steps;k++){const t=(k+.5)/steps;sleeperDummy.position.set(a.x+dx*t,.12,a.z+dz*t);sleeperDummy.rotation.set(0,Math.atan2(-dx,-dz),0);sleeperDummy.updateMatrix();sleeperMesh.setMatrixAt(sleeperIndex++,sleeperDummy.matrix)}}for(let side of [-1,1]){const px=-dz/len*side*gauge,pz=dx/len*side*gauge;verts.push(a.x+px,.22,a.z+pz,b.x+px,.22,b.z+pz)}}if(sleeperMesh){sleeperMesh.count=sleeperIndex;sleeperMesh.instanceMatrix.needsUpdate=true;sleeperMesh.castShadow=false;scene.add(sleeperMesh)}const railGeo=new THREE.BufferGeometry();railGeo.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));const railMesh=new THREE.LineSegments(railGeo,new THREE.LineBasicMaterial({color:0x454b50}));scene.add(railMesh)}if(tags.highway){const pts=w.geometry.map(xy);miniMapFeatures.roads.push(pts);if(['residential','tertiary','secondary'].includes(tags.highway)){let total=0,last=0,next=120,lampIndex=0;for(let q=1;q<pts.length;q++){const a=pts[q-1],b=pts[q],seg=Math.hypot(b.x-a.x,b.z-a.z)||1;total+=seg;while(total>=next){const t=THREE.MathUtils.clamp((next-last)/seg,0,1),side=lampIndex++%2?1:-1,px=-(b.z-a.z)/seg*side*6.5,pz=(b.x-a.x)/seg*side*6.5;streetLampSpots.push([a.x+(b.x-a.x)*t+px,a.z+(b.z-a.z)*t+pz]);next+=120}last=total}}const roadName=tags['name:ru']||tags.name;if(roadName&&!seenRoadNames.has(roadName)){seenRoadNames.add(roadName);const rp=pts[Math.floor(pts.length/2)];addPoiLabel(roadName,rp.x,rp.z)}let width=({motorway:8,trunk:7,primary:7,secondary:6,tertiary:5,residential:4.5,unclassified:4,service:2.7,track:2.5,path:1.1,footway:1.1})[tags.highway]||3;const taggedWidth=parseFloat(tags.width||tags['est_width']);if(Number.isFinite(taggedWidth)&&taggedWidth>1&&taggedWidth<14)width=taggedWidth;const roadMat=roadSurfaceMats[tags.surface]||(tags.highway==='track'?roadSurfaceMats.ground:road);const verts=[],uvs=[],indices=[];let roadLength=0;for(let n=0;n<pts.length;n++){if(n>0)roadLength+=Math.hypot(pts[n].x-pts[n-1].x,pts[n].z-pts[n-1].z);const a=pts[Math.max(0,n-1)],b=pts[Math.min(pts.length-1,n+1)],dx=b.x-a.x,dz=b.z-a.z,len=Math.hypot(dx,dz)||1,px=-dz/len*width/2,pz=dx/len*width/2;verts.push(pts[n].x+px,.035,pts[n].z+pz,pts[n].x-px,.035,pts[n].z-pz);const u=roadLength/14;uvs.push(u,0,u,1);if(n<pts.length-1){const k=n*2;indices.push(k,k+2,k+1,k+1,k+2,k+3)}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();const m=new THREE.Mesh(geo,roadMat);m.receiveShadow=true;scene.add(m);roadCount++}
if(tags.building){const pts=w.geometry.map(xy);if(pts.length<4)continue;miniMapFeatures.buildings.push(pts);if(w.id===137815413){buildingCount++;continue}const shape=new THREE.Shape();shape.moveTo(pts[0].x,-pts[0].z);for(let n=1;n<pts.length;n++)shape.lineTo(pts[n].x,-pts[n].z);shape.closePath();const factoryHeight=factoryBuildingHeights[w.id]||0,apartmentHeight=apartmentBuildingHeights[w.id]||0;const h=Number(tags['building:levels']||0)>0?Math.min(10,Number(tags['building:levels'])*2.8):(factoryHeight||apartmentHeight||3.1);const xs=pts.map(p=>p.x),zs=pts.map(p=>p.z),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs),centerX=(minX+maxX)/2,centerZ=(minZ+maxZ)/2;osmColliders.push({poly:pts});const geo=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});geo.rotateX(-Math.PI/2);const houseWallPalette=[0xd8d0c0,0xd6c3a0,0xc3c2b9,0xc8b69b,0xb77b68,0x9a785b,0xb8bca7,0xa9b8b5];const wallSeed=Math.abs(Number(w.id)||buildingCount+1);const wallColor=apartmentHeight?0x985247:(factoryHeight?0x9b6b5b:(tags.building==='industrial'?0x99978c:(tags.building==='school'?0xd2c29b:houseWallPalette[wallSeed%houseWallPalette.length])));const wall=mat(wallColor,.94);wall.map=plasterTexture;wall.bumpMap=plasterTexture;wall.bumpScale=.045;wall.needsUpdate=true;const mesh=new THREE.Mesh(geo,wall);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);let facadeA=pts[0],facadeB=pts[1],facadeLen=0;for(let e=0;e<pts.length;e++){const a=pts[e],b=pts[(e+1)%pts.length],len=Math.hypot(b.x-a.x,b.z-a.z);if(len>facadeLen){facadeLen=len;facadeA=a;facadeB=b}}const edgeDx=facadeB.x-facadeA.x,edgeDz=facadeB.z-facadeA.z,edgeLen=facadeLen||1,midX=(facadeA.x+facadeB.x)/2,midZ=(facadeA.z+facadeB.z)/2;let normalX=-edgeDz/edgeLen,normalZ=edgeDx/edgeLen;if((centerX-midX)*normalX+(centerZ-midZ)*normalZ>0){normalX=-normalX;normalZ=-normalZ}const facadeYaw=-Math.atan2(edgeDz,edgeDx),ux=edgeDx/edgeLen,uz=edgeDz/edgeLen,vx=-uz,vz=ux;let minU=Infinity,maxU=-Infinity,minV=Infinity,maxV=-Infinity;for(const p of pts){const u=p.x*ux+p.z*uz,v=p.x*vx+p.z*vz;minU=Math.min(minU,u);maxU=Math.max(maxU,u);minV=Math.min(minV,v);maxV=Math.max(maxV,v)}const bw=Math.max(2,maxU-minU),bd=Math.max(2,maxV-minV),centerU=(minU+maxU)/2,centerV=(minV+maxV)/2,cx=centerU*ux+centerV*vx,cz=centerU*uz+centerV*vz;if(tags.building!=='industrial'&&facadeLen>3.2&&osmWindowCount<1600){const windowSlots=Math.min(18,Math.max(2,Math.floor(facadeLen/7))),windowRows=apartmentHeight?[2.1,4.8]:[h>5?h*.58:1.85];for(const windowY of windowRows)for(let slot=0;slot<windowSlots&&osmWindowCount<1600;slot++){const t=(slot+.5)/windowSlots;detailDummy.position.set(facadeA.x+edgeDx*t+normalX*.08,windowY,facadeA.z+edgeDz*t+normalZ*.08);detailDummy.rotation.set(0,facadeYaw,0);detailDummy.scale.setScalar(1);detailDummy.updateMatrix();osmWindowInstances.setMatrixAt(osmWindowCount++,detailDummy.matrix)}if(apartmentHeight){for(const slot of [1,windowSlots-2]){const t=(slot+.5)/windowSlots,bx=facadeA.x+edgeDx*t,bz=facadeA.z+edgeDz*t,balcony=mat(0x7b807d);const slab=box(scene,bx+normalX*.48,2.0,bz+normalZ*.48,2.6,.16,1.0,balcony);slab.rotation.y=facadeYaw;const rail=box(scene,bx+normalX*.94,2.65,bz+normalZ*.94,2.6,.12,.08,balcony);rail.rotation.y=facadeYaw}}}if(tags.building!=='industrial'&&facadeLen>2.8&&osmDoorCount<600){detailDummy.position.set(midX+normalX*.1,1.05,midZ+normalZ*.1);detailDummy.rotation.set(0,facadeYaw,0);detailDummy.scale.setScalar(1);detailDummy.updateMatrix();osmDoorInstances.setMatrixAt(osmDoorCount++,detailDummy.matrix)}const roofMaterial=roofMats[(buildingCount+1)%roofMats.length];if(tags['addr:housenumber'])addHouseNumber(tags['addr:housenumber'],midX+normalX*.22,midZ+normalZ*.22);
if(apartmentHeight||(factoryHeight&&w.id!==137815413)||tags.building==='industrial'||bw>bd*2.8||bd>bw*2.8){const roof=new THREE.Mesh(new THREE.BoxGeometry(bw+.7,.35,bd+.7),roofMaterial);roof.position.set(cx,h+.18,cz);roof.rotation.y=facadeYaw;roof.castShadow=true;scene.add(roof)}
else if(Math.max(bw,bd)/Math.min(bw,bd)>1.18){
 const roofGroup=new THREE.Group();roofGroup.position.set(cx,h+1.45,cz);roofGroup.rotation.y=facadeYaw;scene.add(roofGroup);
 if(bw>=bd){const angle=Math.atan(1.45/(bd/2));for(const side of [-1,1]){const panel=new THREE.Mesh(new THREE.BoxGeometry(bw+.7,.2,bd/2+.45),roofMaterial);panel.position.set(0,0,side*(bd/4+.06));panel.rotation.x=side*angle;panel.castShadow=true;roofGroup.add(panel)}}
 else{const angle=Math.atan(1.45/(bw/2));for(const side of [-1,1]){const panel=new THREE.Mesh(new THREE.BoxGeometry(bw/2+.45,.2,bd+.7),roofMaterial);panel.position.set(side*(bw/4+.06),0,0);panel.rotation.z=-side*angle;panel.castShadow=true;roofGroup.add(panel)}}
}
else{const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(bw,bd)*.72,1.55,4),roofMaterial);roof.rotation.y=facadeYaw+Math.PI/4;roof.position.set(cx,h+.82,cz);roof.castShadow=true;scene.add(roof)}
if((tags.building==='yes'||tags.building==='house')&&bw>=5&&bd>=5&&bw<=24&&bd<=26){
 const halfW=Math.min(18,bw/2+4.4),halfD=Math.min(18,bd/2+5.2);
 const front={x:cx+normalX*halfD,z:cz+normalZ*halfD},back={x:cx-normalX*halfD,z:cz-normalZ*halfD};
 const fl={x:front.x-ux*halfW,z:front.z-uz*halfW},fr={x:front.x+ux*halfW,z:front.z+uz*halfW},bl={x:back.x-ux*halfW,z:back.z-uz*halfW},br={x:back.x+ux*halfW,z:back.z+uz*halfW};
 const gl={x:front.x-ux*1.2,z:front.z-uz*1.2},gr={x:front.x+ux*1.2,z:front.z+uz*1.2};
 for(const p of [fl,fr,bl,br,gl,gr])addYardPost(p.x,p.z);
 for(const y of [.34,.78]){addYardRail(fl,bl,y);addYardRail(bl,br,y);addYardRail(br,fr,y);addYardRail(fl,gl,y);addYardRail(gr,fr,y)}
 const porchX=midX+normalX*.92,porchZ=midZ+normalZ*.92,porchWidth=Math.min(3.1,Math.max(1.7,facadeLen*.52));
 const porch=box(scene,porchX,.15,porchZ,porchWidth,.22,1.35,wood);porch.rotation.y=facadeYaw;
 const step=box(scene,midX+normalX*1.8,.08,midZ+normalZ*1.8,Math.min(1.8,porchWidth*.72),.16,.62,roadEdge);step.rotation.y=facadeYaw;
 const chimneyX=cx+ux*bw*.2+normalX*.12,chimneyZ=cz+uz*bw*.2+normalZ*.12;
 box(scene,chimneyX,h+1.04,chimneyZ,.52,1.72,.52,mat(0x887b6f));box(scene,chimneyX,h+1.94,chimneyZ,.72,.16,.72,mat(0x554d49));
 const path=new THREE.Mesh(new THREE.BoxGeometry(.82,.07,Math.max(2.5,halfD*.72)),mat(0xaaa18c));path.position.set(cx+normalX*halfD*.43,.045,cz+normalZ*halfD*.43);path.rotation.y=Math.atan2(normalX,normalZ);path.receiveShadow=true;scene.add(path);
 residentialHomes.push({cx,cz,normalX,normalZ,ux,uz,halfD,halfW,facadeYaw});
}
buildingCount++}}
// Populate mapped woodland with instanced trees, keeping draw calls low on phones.
if(forestPolygons.length){
 const trunkGeo=new THREE.CylinderGeometry(.13,.2,2.4,6),crownGeo=new THREE.IcosahedronGeometry(1,1);
 const maxTrees=5200,trunks=new THREE.InstancedMesh(trunkGeo,trunkM,maxTrees),crowns=new THREE.InstancedMesh(crownGeo,leafMats[1],maxTrees),treeDummy=new THREE.Object3D();
 let treeCount=0;
 const inside=(x,z,poly)=>{let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a.z>z)!==(b.z>z))&&(x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x))hit=!hit}return hit};
 for(const poly of forestPolygons){
  if(treeCount>=maxTrees)break;
  const minX=Math.min(...poly.map(p=>p.x)),maxX=Math.max(...poly.map(p=>p.x)),minZ=Math.min(...poly.map(p=>p.z)),maxZ=Math.max(...poly.map(p=>p.z));
  const target=Math.min(900,Math.max(12,Math.round((maxX-minX)*(maxZ-minZ)/150)));
  let made=0,tries=0;
  while(made<target&&tries<target*14&&treeCount<maxTrees){tries++;const x=minX+Math.random()*(maxX-minX),z=minZ+Math.random()*(maxZ-minZ);if(!inside(x,z,poly)||Math.hypot(x,z)>2000)continue;
   const scale=.72+Math.random()*.95;treeDummy.position.set(x,1.15*scale,z);treeDummy.scale.setScalar(scale);treeDummy.rotation.set(0,Math.random()*Math.PI,0);treeDummy.updateMatrix();trunks.setMatrixAt(treeCount,treeDummy.matrix);
   treeDummy.position.set(x,2.55*scale,z);treeDummy.scale.setScalar(1.05*scale);treeDummy.rotation.set(Math.random()*.18,Math.random()*Math.PI,Math.random()*.18);treeDummy.updateMatrix();crowns.setMatrixAt(treeCount,treeDummy.matrix);
   if(crowns.setColorAt){const shade=.72+Math.random()*.5;crowns.setColorAt(treeCount,new THREE.Color(shade,shade*(.96+Math.random()*.08),shade*.88))}
   made++;treeCount++;
  }
 }
 trunks.count=treeCount;crowns.count=treeCount;trunks.instanceMatrix.needsUpdate=true;crowns.instanceMatrix.needsUpdate=true;if(crowns.instanceColor)crowns.instanceColor.needsUpdate=true;trunks.castShadow=false;crowns.castShadow=false;scene.add(trunks,crowns);
}
osmWindowInstances.count=osmWindowCount;osmDoorInstances.count=osmDoorCount;if(osmWindowCount)scene.add(osmWindowInstances);if(osmDoorCount)scene.add(osmDoorInstances);if(buildingCount>4){proceduralHouses.forEach(h=>h.visible=false);fallbackRoads.forEach(o=>o.visible=false);fallbackDecor.forEach(o=>o.visible=false);fallbackTrees.forEach(o=>o.visible=false);worldColliders.length=0;worldColliders.push(...osmColliders,...factoryColliders)}for(const p of streetLampSpots)lamp(p[0],p[1]);yardFencePosts.count=yardPostCount;yardFenceRails.count=yardRailCount;yardFencePosts.instanceMatrix.needsUpdate=true;yardFenceRails.instanceMatrix.needsUpdate=true;yardFencePosts.castShadow=true;yardFenceRails.castShadow=true;scene.add(yardFencePosts,yardFenceRails);for(let n=0;n<residentialHomes.length;n+=3){const h=residentialHomes[n],side=n%2?1:-1;tree(h.cx+h.normalX*(h.halfD-1)+h.ux*side*(h.halfW-1),h.cz+h.normalZ*(h.halfD-1)+h.uz*side*(h.halfW-1),.52+Math.random()*.16);shrub(h.cx+h.normalX*(h.halfD-2)-h.ux*side*1.6,h.cz+h.normalZ*(h.halfD-2)-h.uz*side*1.6,.6)}for(let n=8;n<residentialHomes.length;n+=17){const h=residentialHomes[n];car(h.cx+h.normalX*(h.halfD+2.5),h.cz+h.normalZ*(h.halfD+2.5),[0x536d7a,0x806c57,0x69756c,0x9a5c48][n%4])}say('Карта деревни: '+roadCount+' дорог, '+buildingCount+' зданий, '+poiCount+' мест')}catch(e){console.warn('OSM map fallback',e);say('Работает автономная 3D-карта деревни')}finally{mapReady=true;revealGame()}}
loadVillageMap();

// Compact live minimap and location readout
const mapCanvas=document.querySelector('#mapcanvas'),mapCtx=mapCanvas.getContext('2d'),coordsEl=document.querySelector('#coords');
function drawMiniMap(){const c=mapCtx;c.clearRect(0,0,232,232);c.fillStyle='#526c4e';c.fillRect(0,0,232,232);const scale=.055,px=x=>116+x*scale,py=z=>116+z*scale;
 c.strokeStyle='#5e91a0';c.lineWidth=2;c.beginPath();for(const line of miniMapFeatures.water){line.forEach((p,i)=>{if(i)c.lineTo(px(p.x),py(p.z));else c.moveTo(px(p.x),py(p.z))})}c.stroke();
 c.fillStyle='#b9b29b';for(const poly of miniMapFeatures.buildings){c.beginPath();poly.forEach((p,i)=>{if(i)c.lineTo(px(p.x),py(p.z));else c.moveTo(px(p.x),py(p.z))});c.closePath();c.fill()}
 c.lineCap='round';c.lineJoin='round';c.strokeStyle='#b6aa91';c.lineWidth=2.2;c.beginPath();for(const line of miniMapFeatures.roads){line.forEach((p,i)=>{if(i)c.lineTo(px(p.x),py(p.z));else c.moveTo(px(p.x),py(p.z))})}c.stroke();
 if(!miniMapFeatures.roads.length){c.strokeStyle='#aaa18c';c.lineWidth=4;c.beginPath();c.moveTo(116,0);c.lineTo(116,232);c.moveTo(0,112);c.lineTo(232,112);c.stroke()}
 const x=px(player.position.x),y=py(player.position.z);c.save();c.translate(Math.max(8,Math.min(224,x)),Math.max(8,Math.min(224,y)));c.rotate(-yaw);c.fillStyle='#ffe18a';c.beginPath();c.moveTo(0,-9);c.lineTo(6,7);c.lineTo(0,4);c.lineTo(-6,7);c.closePath();c.fill();c.restore();coordsEl.textContent='X '+Math.round(player.position.x)+' · Z '+Math.round(player.position.z)}
let mapTick=0;

const factorySmokePuffs=[];
const clock=new THREE.Clock();const camTarget=new THREE.Vector3();const sunOffset=new THREE.Vector3(-65,95,40);let saveTimer=0;
function hitsObstacle(x,z,o){if(!o.poly)return Math.abs(x-o.x)<o.rx&&Math.abs(z-o.z)<o.rz;let inside=false,minD=Infinity;const p=o.poly;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(((a.z>z)!==(b.z>z))&&(x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x))inside=!inside;const dx=b.x-a.x,dz=b.z-a.z,t=THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1),0,1),qx=a.x+t*dx,qz=a.z+t*dz;minD=Math.min(minD,Math.hypot(x-qx,z-qz))}return inside||minD<.62}
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.035);const forward=-(joy.y||0)+(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0),strafe=(joy.x||0)+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);const move=new THREE.Vector3(strafe,0,forward);if(move.length()>1)move.normalize();const speed=(running||keys.shift?8.2:4.3);const direction=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));// Positive joystick X follows the camera's screen-right axis.
const right=new THREE.Vector3(direction.z,0,-direction.x);velocity.set(0,0,0).addScaledVector(direction,move.z*speed).addScaledVector(right,move.x*speed);const previousPosition=player.position.clone();player.position.addScaledVector(velocity,dt);for(const obstacle of worldColliders){if(hitsObstacle(player.position.x,player.position.z,obstacle)){player.position.x=previousPosition.x;player.position.z=previousPosition.z;break}}player.position.x=THREE.MathUtils.clamp(player.position.x,-1900,1900);player.position.z=THREE.MathUtils.clamp(player.position.z,-1900,1900);if(move.lengthSq()>.02){player.rotation.y=Math.atan2(velocity.x,velocity.z);const swing=Math.sin(performance.now()*.012*(running?1.5:1))*Math.min(1,move.length());torso.position.y=1.55+Math.abs(swing)*.055;head.position.y=2.35+Math.abs(swing)*.065;legs[0].rotation.x=swing*.65;legs[1].rotation.x=-swing*.65;arms[0].rotation.x=-swing*.5;arms[1].rotation.x=swing*.5}else{legs.forEach(l=>l.rotation.x*=.8);arms.forEach(a=>a.rotation.x*=.8);torso.position.y+=(1.55-torso.position.y)*.18;head.position.y+=(2.35-head.position.y)*.18}
vy-=18*dt;player.position.y+=vy*dt;if(player.position.y<=0){player.position.y=0;vy=0;onGround=true}
const offset=third?new THREE.Vector3(Math.sin(yaw)*-cameraDistance,3.0+cameraDistance*.13+pitch*2,Math.cos(yaw)*-cameraDistance):new THREE.Vector3(0,2.15,0);camera.position.lerp(camTarget.copy(player.position).add(offset),1-Math.exp(-7*dt));sky.position.copy(camera.position);const look=player.position.clone().add(new THREE.Vector3(Math.sin(yaw)*4,1.8+pitch*3,Math.cos(yaw)*4));camera.lookAt(look);for(const cloud of clouds){cloud.position.x+=dt*.72;if(cloud.position.x>190)cloud.position.x=-190}for(const puff of factorySmokePuffs){puff.age+=dt*.16;if(puff.age>=1){puff.age=0;puff.mesh.position.set(-55+(Math.random()-.5)*.8,24+Math.random()*1.2,-35+(Math.random()-.5)*.8)}puff.mesh.position.y+=dt*.78;puff.mesh.position.x+=dt*(.12+Math.sin(performance.now()*.0006+puff.phase)*.08);puff.mesh.position.z+=dt*.035;const k=1-puff.age;puff.mesh.material.opacity=.2*k;puff.mesh.scale.setScalar(.6+puff.age*1.85)}sun.position.copy(player.position).add(sunOffset);sun.target.position.copy(player.position);sun.target.updateMatrixWorld();try{renderer.render(scene,camera);window.__renderFrames=(window.__renderFrames||0)+1;window.__renderLast=performance.now()}catch(renderError){if(!window.__renderError){window.__renderError=String(renderError&&renderError.stack||renderError);say('Ошибка 3D-рендера — обнови страницу');console.error('3D render failed',renderError)}}if((mapTick+=dt)>.12){drawMiniMap();mapTick=0}if((saveTimer+=dt)>2){try{localStorage.setItem('tukhovichi3d-save',JSON.stringify({x:player.position.x,z:player.position.z,yaw}))}catch(e){}saveTimer=0}}


// Real aerial imagery layer centered on Tukhovichi (Esri World Imagery).
// Tile mosaic is loaded over the procedural terrain; attribution is shown in the HUD.
(function loadAerialBase(){
 const z=16,lat=52.8091,lon=25.96598,n=2**z,latRad=lat*Math.PI/180,tileX=(lon+180)/360*n,tileY=(1-Math.asinh(Math.tan(latRad))/Math.PI)/2*n,centerX=Math.floor(tileX),centerY=Math.floor(tileY),fracX=tileX-centerX,fracY=tileY-centerY,tiles=7,size=256,half=(tiles-1)/2;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=tiles*size;const ctx=canvas.getContext('2d');ctx.fillStyle='#667d4c';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.filter='contrast(1.4) saturate(1.35) brightness(1.06)';
 let loaded=0,failed=0,drawn=0;const total=tiles*tiles;const debug={total,loaded:0,failed:0,drawn:0,drawErrors:[],complete:false,canvasWidth:canvas.width,canvasHeight:canvas.height};window.__aerialDebug=debug;
 function finish(){if(loaded!==total)return;debug.complete=true;try{debug.samples=[[896,896],[700,896],[1100,896],[896,700],[896,1100]].map(([x,y])=>Array.from(ctx.getImageData(x,y,1,1).data).slice(0,3).join(','))}catch(err){debug.pixelReadError=String(err)}const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;debug.textureWidth=tex.image.width;debug.textureHeight=tex.image.height;ground.material=new THREE.MeshLambertMaterial({map:tex});ground.material.needsUpdate=true;ground.receiveShadow=true;debug.groundMaterial=ground.material.type;debug.groundMap=!!ground.material.map;aerialReady=true;revealGame();console.log('Tukhovichi aerial debug',debug)}
 for(let dy=-half;dy<=half;dy++)for(let dx=-half;dx<=half;dx++){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{try{ctx.drawImage(im,(dx+half-fracX+.5)*size,(dy+half-fracY+.5)*size,size,size);drawn++;debug.drawn=drawn}catch(err){debug.drawErrors.push(String(err))}loaded++;debug.loaded=loaded;finish()};im.onerror=()=>{failed++;loaded++;debug.failed=failed;debug.loaded=loaded;finish()};im.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+(centerY+dy)+'/'+(centerX+dx)}
 setTimeout(()=>{if(loaded<total)say('Спутниковые снимки догружаются в фоне…')},5000);
})();

// Higher-resolution central aerial layer: z18 covers the inhabited core and factory approach.
(function loadAerialDetail(){
 const z=18,lat=52.8091,lon=25.96598,n=2**z,latRad=lat*Math.PI/180,tileX=(lon+180)/360*n,tileY=(1-Math.asinh(Math.tan(latRad))/Math.PI)/2*n,centerX=Math.floor(tileX),centerY=Math.floor(tileY),fracX=tileX-centerX,fracY=tileY-centerY,tiles=9,size=256,half=(tiles-1)/2;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=tiles*size;const ctx=canvas.getContext('2d');ctx.fillStyle='#667d4c';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.filter='contrast(1.4) saturate(1.35) brightness(1.06)';
 let loaded=0;const total=tiles*tiles;const tileMeters=40075016.686*Math.cos(latRad)/n;
 window.__aerialDetailDebug={total,loaded:0,failed:0,drawn:0,complete:false,canvasWidth:canvas.width};
 function finish(){if(loaded!==total)return;const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());tex.generateMipmaps=true;tex.minFilter=THREE.LinearMipmapLinearFilter;const detailPlane=new THREE.Mesh(new THREE.PlaneGeometry(tiles*tileMeters,tiles*tileMeters),new THREE.MeshLambertMaterial({map:tex}));detailPlane.rotation.x=-Math.PI/2;detailPlane.position.set(0,-.015,0);detailPlane.renderOrder=2;scene.add(detailPlane);window.__aerialDetailDebug.complete=true;console.log('Tukhovichi detail imagery',window.__aerialDetailDebug)}
 for(let dy=-half;dy<=half;dy++)for(let dx=-half;dx<=half;dx++){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{ctx.drawImage(im,(dx+half-fracX+.5)*size,(dy+half-fracY+.5)*size,size,size);loaded++;window.__aerialDetailDebug.loaded=loaded;window.__aerialDetailDebug.drawn++;finish()};im.onerror=()=>{loaded++;window.__aerialDetailDebug.loaded=loaded;window.__aerialDetailDebug.failed++;finish()};im.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+(centerY+dy)+'/'+(centerX+dx)}
})();

// --- Village life: roadside lamps, yards, gardens, parked cars and soft clouds ---
const metal=mat(0x454b49), lampGlow=new THREE.MeshBasicMaterial({color:0xffe2a1}), flowerColors=[0xe9a4a0,0xf0d58b,0xb6a4dc,0xf1eee0].map(c=>mat(c));
function shrub(x,z,s=1){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.65*s,1),leafMats[(Math.random()*leafMats.length)|0]);m.position.set(x,.48*s,z);m.scale.set(1,.8,1.15);m.castShadow=true;scene.add(m);fallbackDecor.push(m)}
function lamp(x,z){const pole=box(scene,x,3.2,z,.12,6.4,.12,metal),arm=box(scene,x+.48,6.2,z,.95,.1,.12,metal);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.19,10,8),lampGlow);bulb.position.set(x+.88,6.05,z);scene.add(bulb);fallbackDecor.push(pole,arm,bulb)}
for(let z=-190;z<=190;z+=48){lamp(-6.3,z);lamp(6.3,z)}
// Side lanes, sandy footpaths and drainage strips
const pathMat=mat(0x9b8c70), ditchMat=mat(0x526d61);
for(const side of [-1,1]){const verge=new THREE.Mesh(new THREE.PlaneGeometry(1.2,420),ditchMat);verge.rotation.x=-Math.PI/2;verge.position.set(side*5.25,.012,0);scene.add(verge);const path=new THREE.Mesh(new THREE.PlaneGeometry(1.65,420),pathMat);path.rotation.x=-Math.PI/2;path.position.set(side*8.2,.018,0);scene.add(path);fallbackDecor.push(verge,path)}
// More lived-in yards: wood stacks, vegetable beds, bushes and flowers
for(let n=0;n<houseSpots.length;n++){const [hx,hz]=houseSpots[n],side=Math.sign(hx),yardX=hx+side*7.5,yardZ=hz+4;
 for(let b=0;b<3;b++){const bed=box(scene,yardX+side*(b-1)*1.25,.12,yardZ+5, .82,.18,3.2,mat(0x493b2c));fallbackDecor.push(bed);for(let row=0;row<5;row++)for(let q=0;q<3;q++){const crop= new THREE.Mesh(new THREE.SphereGeometry(.19,7,6),leafMats[(row+q)%leafMats.length]);crop.position.set(yardX+side*(b-1)*1.25+(Math.random()-.5)*.25,.38,yardZ+3.9+q*.75);crop.scale.y=1.4;scene.add(crop);fallbackDecor.push(crop)}}
 for(let k=0;k<5;k++)shrub(yardX+side*(Math.random()*4-2),yardZ-5+Math.random()*10,.45+Math.random()*.35);
 const stackX=hx-side*5;for(let q=0;q<5;q++)fallbackDecor.push(box(scene,stackX,.28+q%2*.16,hz-5+q*.38,1.6,.38,.32,wood));
 for(let q=0;q<9;q++){const f=new THREE.Mesh(new THREE.SphereGeometry(.12,7,6),flowerColors[q%4]);f.position.set(yardX+side*(Math.random()*3-1.5),.38,yardZ-3+Math.random()*2);scene.add(f);fallbackDecor.push(f)}
}
// A few parked village cars with wheels, glass and headlights
function car(x,z,color){const body=mat(color,.55),glass=mat(0x273b42,.25),wheel=mat(0x171a1b);const c=new THREE.Group();c.position.set(x,0,z);scene.add(c);fallbackDecor.push(c);box(c,0,.68,0,2.1,.72,4.1,body);box(c,0,1.25,-.1,1.72,.72,2.15,glass);for(const xx of [-1,1])for(const zz of [-1.35,1.35]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.2,12),wheel);w.rotation.z=Math.PI/2;w.position.set(xx*1.02,.38,zz);c.add(w)}for(const xx of [-.65,.65]){box(c,xx,.72,2.08,.32,.2,.08,lampGlow);box(c,xx,.72,-2.08,.32,.2,.08,mat(0x8e3830))}return c}
car(-11,-68,0x526d78);car(12,104,0x8a6c4d);car(-12,166,0x6d7770);
// Gentle cloud puffs drifting high above the village
const clouds=[];const cloudMat=new THREE.MeshStandardMaterial({color:0xf1f4ef,roughness:1,transparent:true,opacity:.72});
for(let n=0;n<12;n++){const c=new THREE.Group();c.position.set((Math.random()-.5)*280,48+Math.random()*18,(Math.random()-.5)*300);for(let q=0;q<5;q++){const puff=new THREE.Mesh(new THREE.SphereGeometry(3+Math.random()*2,10,8),cloudMat);puff.position.set((q-2)*3,Math.random()*2,Math.random()*2);c.add(puff)}scene.add(c);clouds.push(c)}
window.__gameStage='before-day-control';
const dayButton=document.createElement('button');dayButton.className='pill';dayButton.textContent='Время: день';dayButton.style.cssText='position:absolute;right:15px;top:76px;pointer-events:auto';document.querySelector('#hud').appendChild(dayButton);
let evening=false;dayButton.onclick=()=>{evening=!evening;const target=evening?0x25364b:0xa9c4ce;scene.background.setHex(target);scene.fog.color.setHex(target);skyMat.uniforms.topColor.value.setHex(evening?0x101d36:0x477fae);skyMat.uniforms.horizonColor.value.setHex(evening?0xd17d62:0xc8d9dc);skyMat.uniforms.sunColor.value.setHex(evening?0xff8a54:0xffe5bf);sun.color.setHex(evening?0xffa66d:0xffe4bd);sun.intensity=evening?1.15:3;hemiLight.intensity=evening?0.65:1.35;scene.children.forEach(o=>{if(o.material===lampGlow)o.material.color.setHex(evening?0xffc66e:0xffe2a1)});dayButton.textContent=evening?'Время: вечер':'Время: день';say(evening?'Вечер в Туховичах':'Дневной свет')};

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,pixelCap))});
say('Добро пожаловать в Туховичи!');
// Start the core render loop before optional factory/foliage construction; late scene pieces join it live.
window.__gameDiagnostics={started:true,renderer:'three.js',deviceMemory:navigator.deviceMemory||'unknown'};
setTimeout(()=>{if(!window.__renderFrames){window.__renderError=window.__renderError||'Первый 3D-кадр не отрисован';let panel=document.getElementById('engine-error');if(!panel){panel=document.createElement('div');panel.id='engine-error';panel.style.cssText='position:fixed;z-index:10;left:12px;right:12px;top:50%;transform:translateY(-50%);padding:16px;border-radius:14px;background:#311d1ddd;color:#fff;text-align:center;font:14px system-ui';document.body.appendChild(panel)}panel.textContent='3D-сцена не запустилась. '+window.__renderError+' Обнови страницу.'}},5000);
animate();


// === Ляховичский торфобрикетный завод: реконструкция промышленной зоны ===
// Anchored to the mapped industrial polygon and the 65 x 129 m main factory footprint.
const factory = new THREE.Group();
factory.position.set(-945,0,538);
scene.add(factory);
const factoryWall=mat(0x9b4b3d), factoryRoof=mat(0x59646a), rust=mat(0x8c4f36), concrete=mat(0x777a73), peat=mat(0x493b2e), conveyorMat=mat(0x343b3b);
function fbox(x,y,z,w,h,d,m){return box(factory,x,y,z,w,h,d,m)}
// broad industrial yard and service apron
const factoryGround=new THREE.Mesh(new THREE.PlaneGeometry(340,200),concrete);
factoryGround.rotation.x=-Math.PI/2;factoryGround.position.set(-75,.018,0);factoryGround.receiveShadow=true;factory.add(factoryGround);
 // Locomotive depot facade: aligned to mapped building 137815420 and its incoming 750 mm track.
 {
  const depotDoor=mat(0x343b3c,.78),depotFrame=mat(0x8c928b,.68),depotTrim=mat(0xc5b78f,.7);
  const depotYaw=-1.318,doorCenters=[{x:-137,z:-88},{x:-133.4,z:-74}];
  for(const center of doorCenters){
   const {x,z}=center;
   const opening=fbox(x,3.15,z,9.1,6.3,.22,depotDoor);opening.rotation.y=depotYaw;
   for(const side of [-1,1]){
    const jamb=fbox(x+side*1.12,3.25,z+side*4.38,.42,6.6,.5,depotFrame);jamb.rotation.y=depotYaw;
   }
   const lintel=fbox(x,6.45,z,10.8,.42,.52,depotFrame);lintel.rotation.y=depotYaw;
   const seam=fbox(x,3.1,z,.1,5.8,.12,depotTrim);seam.rotation.y=depotYaw;
   for(let n=0;n<5;n++){
    const rib=fbox(x,1.0+n*1.0,z,9.0,.07,.08,depotFrame);rib.rotation.y=depotYaw;
   }
  }
  const signCanvas=document.createElement('canvas');signCanvas.width=768;signCanvas.height=128;
  const signCtx=signCanvas.getContext('2d');signCtx.fillStyle='#283638';signCtx.fillRect(0,0,768,128);
  signCtx.strokeStyle='#d5c08d';signCtx.lineWidth=7;signCtx.strokeRect(5,5,758,118);
  signCtx.fillStyle='#f0e2c2';signCtx.font='bold 54px Arial';signCtx.textAlign='center';signCtx.textBaseline='middle';
  signCtx.fillText('ЛОКОМОТИВНОЕ ДЕПО',384,66);
  const signTex=new THREE.CanvasTexture(signCanvas);signTex.colorSpace=THREE.SRGBColorSpace;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(13,2.2),new THREE.MeshBasicMaterial({map:signTex}));
  sign.position.set(-135,7.9,-81);sign.rotation.y=depotYaw;factory.add(sign);
 }

// perimeter fence and gates
const fence=mat(0x68716c);
for(let x=-250;x<=70;x+=5){if(Math.abs(x)>8)fbox(x,1,-100,.12,2,.12,fence);fbox(x,1,100,.12,2,.12,fence)}
for(let z=-100;z<=100;z+=5){fbox(-250,1,z,.12,2,.12,fence);fbox(70,1,z,.12,2,.12,fence)}
fbox(-8,1,-100,.22,2,.22,fence);fbox(8,1,-100,.22,2,.22,fence);fbox(0,2.05,-100,16,.16,.18,mat(0x858b80));
// Sign for the real mapped main factory footprint; its wall and roof are generated from the exact OSM polygon.
{
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=160;const ctx=canvas.getContext('2d');
 ctx.fillStyle='#eee2cf';ctx.fillRect(0,0,768,160);ctx.fillStyle='#6e3029';ctx.font='bold 54px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('БРИКЕТНЫЙ ЦЕХ',384,82);
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const plaque=new THREE.Mesh(new THREE.PlaneGeometry(14,2.4),new THREE.MeshBasicMaterial({map:texture}));
 plaque.position.set(-18,9.5,52.25);factory.add(plaque);
}
// receiving / unloading hall and twin peat hoppers
fbox(31,5,-25,27,10,22,mat(0xaaa99d));
for(let x of [23,39]){
 const hopper=new THREE.Mesh(new THREE.CylinderGeometry(3.2,1.25,8,8),factoryRoof);
 hopper.position.set(x,6,-9);hopper.castShadow=true;factory.add(hopper);
 fbox(x,1.2,-9,2.6,2.4,2.6,rust);
}
// tall dryer stack and ventilation pipes
const stack=new THREE.Mesh(new THREE.CylinderGeometry(1.8,2.7,23,16),mat(0x8b5141));
stack.position.set(-55,11.5,-35);stack.castShadow=true;factory.add(stack);
 // Slow drifting dryer exhaust, scaled for mobile performance.
 for(let n=0;n<11;n++){const smokeMat=new THREE.MeshBasicMaterial({color:0xb8c0bd,transparent:true,opacity:.13,depthWrite:false});const puff=new THREE.Mesh(new THREE.SphereGeometry(.72+(n%3)*.12,8,7),smokeMat);puff.position.set(-55+(Math.random()-.5)*.8,24+n*1.05,-35+(Math.random()-.5)*.8);puff.scale.set(1.0, .68, .9);factory.add(puff);factorySmokePuffs.push({mesh:puff,age:n/11,phase:n*.7})}

fbox(-55,23.5,-35,3.8,1.2,3.8,rust);
{
 const platformY=16.5,railMat=mat(0x41494b);
 const deck=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.22,16),railMat);deck.position.set(-55,platformY,-35);factory.add(deck);
 for(let n=0;n<16;n++){const a=n*Math.PI/8,x=-55+Math.cos(a)*3.2,z=-35+Math.sin(a)*3.2;fbox(x,platformY+1,z,.1,1.8,.1,railMat)}
 for(let y of [platformY+.65,platformY+1.55]){const ring=new THREE.Mesh(new THREE.TorusGeometry(3.2,.055,5,32),railMat);ring.rotation.x=Math.PI/2;ring.position.set(-55,y,-35);factory.add(ring)}
 for(let y=2;y<18;y+=2)fbox(-58,y,-31,.12,.12,7,railMat);
}
for(let x of [-45,-39,-33]){const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.42,.55,15,10),metal);pipe.position.set(x,7.5,-35);factory.add(pipe);fbox(x,15,-35,.95,.25,.95,rust)}
// conveyors elevated on steel trestles
function conveyor(a,b,width=2.2){
 const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start),mid=start.clone().add(end).multiplyScalar(.5);
 const beam=new THREE.Mesh(new THREE.BoxGeometry(width, .5, delta.length()),conveyorMat);
 beam.position.copy(mid);beam.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),delta.clone().normalize());beam.castShadow=true;factory.add(beam);
 for(let t=.12;t<.9;t+=.22){const p=start.clone().addScaledVector(delta,t);const leg=fbox(p.x, p.y/2,p.z,.35,p.y,.35,metal);leg.position.y=p.y/2}
}
conveyor([8,10,-15],[29,7,-4],2.4);
conveyor([-10,8,-2],[18,8,25],2.2);
// covered loading bay and stacks of pressed peat briquettes
fbox(26,3,28,30,6,17,mat(0x8c8b7d));
const canopy=fbox(26,6.4,28,33,.6,20,factoryRoof);
for(let x=14;x<=38;x+=8)fbox(x,3.2,19,.35,6,.35,metal);
for(let row=0;row<4;row++)for(let col=0;col<5;col++){
 const pallet=fbox(12+col*5,.7+row*.65,43+(row%2)*2,4.2,1.05,3.2,peat);
 pallet.rotation.y=(row%2)*.05;
}
// rail siding with two rails, sleepers and peat wagons (industrial narrow-gauge yard)
const railGroup=new THREE.Group();railGroup.position.set(-165,.04,-48);factory.add(railGroup);
const railMetal=mat(0x454b50,.42),sleeper=mat(0x514638);
for(let x=-80;x<=80;x+=2.2){const sl=new THREE.Mesh(new THREE.BoxGeometry(1.15,.18,1.3),sleeper);sl.position.set(x,.12,0);sl.castShadow=true;railGroup.add(sl)}
for(let z of [-.375,.375]){const r=new THREE.Mesh(new THREE.BoxGeometry(160,.22,.12),railMetal);r.position.set(0,.29,z);r.castShadow=true;railGroup.add(r)}
function peatWagon(x){
 const w=new THREE.Group();w.position.set(x,.4,0);railGroup.add(w);
 const chassis=new THREE.Mesh(new THREE.BoxGeometry(8,.55,1.5),dark);chassis.position.y=.55;w.add(chassis);
 const load=new THREE.Mesh(new THREE.BoxGeometry(7.5,1.5,1.3),peat);load.position.y=1.55;load.castShadow=true;w.add(load);
 for(let xx of [-2.7,2.7])for(let zz of [-.45,.45]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.3,12),railMetal);wheel.rotation.z=Math.PI/2;wheel.position.set(xx,.35,zz);w.add(wheel)}
}
peatWagon(-55);peatWagon(-18);peatWagon(55);
 // A 42-074-style narrow-gauge hopper-doser documented at the Lyakhovichi depot.
 {
  const h=new THREE.Group();h.position.set(18,.4,0);railGroup.add(h);
  const hopperBody=mat(0x69716a,.82),hopperEdge=mat(0x424a48,.7),hopperMark=mat(0xd0b85e,.65);
  box(h,0,.62,0,8.2,.48,1.7,hopperEdge);
  box(h,0,1.55,-.78,7.8,1.75,.12,hopperBody);
  box(h,0,1.55,.78,7.8,1.75,.12,hopperBody);
  box(h,-3.85,1.55,0,.12,1.75,1.55,hopperBody);
  box(h,3.85,1.55,0,.12,1.75,1.55,hopperBody);
  const funnel=new THREE.Mesh(new THREE.CylinderGeometry(1.65,.78,1.55,4,1,false),hopperBody);
  funnel.rotation.y=Math.PI/4;funnel.position.set(0,.35,0);funnel.scale.set(1.75,1,1);funnel.castShadow=true;h.add(funnel);
  box(h,0,-.18,0,1.65,.24,.8,hopperEdge);
  for(const x of [-2.7,-1.35,0,1.35,2.7]){
   box(h,x,2.48,0,.08,.12,1.55,hopperEdge);
  }
  for(const side of [-1,1]){
   for(const x of [-3.1,3.1]){
    const rail=box(h,x,2.45,side*.9,.12,.9,.12,hopperEdge);rail.rotation.z=side*.08;
   }
   box(h,0,1.12,side*.87,5.8,.12,.08,hopperMark);
  }
  for(const x of [-2.7,2.7])for(const z of [-.48,.48]){
   const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.3,12),hopperEdge);
   wheel.rotation.z=Math.PI/2;wheel.position.set(x,.35,z);h.add(wheel);
  }
 }
// A compact TU6-family peat-rail locomotive, inspired by documented Lyakhovich plant photographs.
{
 const loco=new THREE.Group();loco.position.set(-72,.38,0);railGroup.add(loco);
 const locoRed=mat(0xb62b25),locoCream=mat(0xe5d6b7),locoYellow=mat(0xd9c15c),locoGlass=mat(0x91b6bd,.22),locoMetal=mat(0x343b3e,.5);
 box(loco,0,.62,0,9,.62,2.5,locoMetal);
 box(loco,-1.65,1.55,0,5.1,1.45,2.3,locoRed);
 box(loco,2.25,2.05,0,3.7,3.2,2.5,locoRed);
 box(loco,2.25,3.72,0,3.95,.28,2.7,locoYellow);
 box(loco,4.12,2.4,0,.09,1.42,2.02,locoGlass);
 const numberCanvas=document.createElement('canvas');numberCanvas.width=256;numberCanvas.height=96;const numberCtx=numberCanvas.getContext('2d');numberCtx.fillStyle='#252a2b';numberCtx.fillRect(0,0,256,96);numberCtx.fillStyle='#f0e5c7';numberCtx.font='bold 68px Arial';numberCtx.textAlign='center';numberCtx.textBaseline='middle';numberCtx.fillText('547',128,50);const numberTexture=new THREE.CanvasTexture(numberCanvas);numberTexture.colorSpace=THREE.SRGBColorSpace;
 for(const side of [-1,1]){const plate=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.48),new THREE.MeshBasicMaterial({map:numberTexture}));plate.position.set(2.2,1.85,side*1.34);if(side<0)plate.rotation.y=Math.PI;loco.add(plate)}
 // Fine exterior details based on documented TU6/TU7 locomotives at the Lyakhovichi peat railway.
 function locoRod(a,b,r=.045,material=locoMetal){
  const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),delta=vb.clone().sub(va);
  const rod=new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),7),material);
  rod.position.copy(va.add(vb).multiplyScalar(.5));
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
  loco.add(rod);return rod;
 }
 // Engine bonnet side ventilation panels and their dark slats.
 for(const side of [-1,1]){
  box(loco,-1.7,1.72,side*1.205,2.55,.62,.055,locoCream);
  for(let n=0;n<7;n++)box(loco,-2.72+n*.34,1.72,side*1.245,.055,.47,.035,locoMetal);
  // Running board, access steps and grab rails.
  box(loco,-1.15,.91,side*1.38,4.7,.16,.34,locoMetal);
  for(const x of [-3.35,-2.95,2.75,3.35]){
   box(loco,x,.55,side*1.38,.42,.13,.34,locoMetal);
   locoRod([x-.14,.62,side*1.5],[x-.14,1.28,side*1.5],.035,locoYellow);
   locoRod([x-.14,1.28,side*1.5],[x+.14,1.28,side*1.5],.035,locoYellow);
  }
  // Cab door outline, latch and two vertical handrails.
  box(loco,2.8,1.85,side*1.305,.82,1.35,.035,locoRed);
  box(loco,3.05,1.85,side*1.33,.035,1.05,.025,locoCream);
  box(loco,3.22,1.82,side*1.36,.1,.07,.045,locoYellow);
  locoRod([3.55,1.05,side*1.4],[3.55,2.9,side*1.4],.035,locoYellow);
 }
 // Front engine grille, bumper and twin lamps.
 box(loco,-4.18,1.55,0,.12,.82,1.45,locoMetal);
 for(let n=0;n<8;n++)box(loco,-4.255,1.55,-.58+n*.165,.035,.68,.045,locoCream);
 box(loco,-4.78,.78,0,.42,.24,2.25,locoYellow);
 for(const z of [-.78,.78]){
  const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.16,14),mat(0xf4d58c));
  lamp.rotation.z=Math.PI/2;lamp.position.set(-4.82,1.43,z);loco.add(lamp);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.08,14),locoMetal);
  rim.rotation.z=Math.PI/2;rim.position.set(-4.73,1.43,z);loco.add(rim);
 }
 // Roof exhausts, horn and a compact roof access hatch.
 for(const x of [-1.95,-.95]){
  const stack=new THREE.Mesh(new THREE.CylinderGeometry(.11,.14,.48,10),locoMetal);
  stack.position.set(x,2.65,-.55);loco.add(stack);
 }
 box(loco,2.05,3.91,-.62,.9,.13,.75,locoMetal);
 const horn=new THREE.Mesh(new THREE.CylinderGeometry(.055,.085,.38,8),locoYellow);
 horn.rotation.z=Math.PI/2;horn.position.set(1.05,3.98,.65);loco.add(horn);
 for(const side of [-1,1]){
  box(loco,2.25,2.35,side*1.27,2.35,1.55,.09,locoCream);
  box(loco,2.25,2.38,side*1.33,1.95,1.18,.06,locoGlass);
  box(loco,-1.6,1.62,side*1.16,.12,.95,.08,locoMetal);
  for(let n=0;n<7;n++)box(loco,-3.45+n*.48,1.55,side*1.17,.1,.78,.08,locoMetal);
 }
 for(const x of [-3.1,2.9])for(const side of [-1,1]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.36,14),locoMetal);wheel.rotation.z=Math.PI/2;wheel.position.set(x,.35,side*.45);loco.add(wheel);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.39,12),locoYellow);hub.rotation.z=Math.PI/2;hub.position.set(x,.35,side*.45);loco.add(hub)}
 box(loco,-4.75,.78,0,.45,.45,2.6,locoMetal);
 for(const side of [-1,1]){const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.18,12),mat(0xf4d58c));lamp.rotation.x=Math.PI/2;lamp.position.set(-4.72,1.35,side*.85);loco.add(lamp)}
 const exhaust=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,.85,10),locoMetal);exhaust.position.set(-1.9,2.55,-.65);loco.add(exhaust);
 // A worker's bicycle, visible in the documented Lyakhovich TU6A-3328 photograph.
 {
  const bikeMetal=mat(0x252c2e,.45),bikeRubber=mat(0x171a1b,.85),bikeSeat=mat(0x262222);
  const rear=[-3.45,1.12,1.48],front=[-1.65,1.12,1.48],crank=[-2.55,1.16,1.48],seat=[-2.9,1.86,1.48],head=[-1.95,1.52,1.48],bar=[-1.78,1.95,1.48];
  for(const x of [-3.45,-1.65]){const wheel=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,7,20),bikeRubber);wheel.position.set(x,1.12,1.48);loco.add(wheel);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.13,8),bikeMetal);hub.rotation.x=Math.PI/2;hub.position.set(x,1.12,1.48);loco.add(hub)}
  function bikeBar(a,b,r=.035){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),delta=vb.clone().sub(va),rod=new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),6),bikeMetal);rod.position.copy(va.add(vb).multiplyScalar(.5));rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());loco.add(rod)}
  bikeBar(rear,crank);bikeBar(crank,front);bikeBar(front,head);bikeBar(head,seat);bikeBar(seat,rear);bikeBar(seat,crank);bikeBar(head,bar);bikeBar(bar,[-1.55,1.95,1.48],.045);
  bikeBar(seat,[-3.02,2.0,1.48],.045);const saddle=box(loco,-3.02,2.04,1.48,.38,.09,.18,bikeSeat);saddle.rotation.z=-.08;
  const pedal=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.38,6),bikeMetal);pedal.rotation.z=Math.PI/2;pedal.position.set(-2.55,1.16,1.48);loco.add(pedal);
 }
 // A second documented Lyakhovichi engine (TU6MB-548) is parked on the same station track.
 {
  const loco2=loco.clone(true);loco2.position.set(67,.38,0);loco2.rotation.y=Math.PI;railGroup.add(loco2);
  loco2.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&Math.abs(o.position.y-1.85)<.02)o.visible=false});
  const c=document.createElement('canvas');c.width=256;c.height=96;const ctx=c.getContext('2d');
  ctx.fillStyle='#252a2b';ctx.fillRect(0,0,256,96);ctx.fillStyle='#f0e5c7';ctx.font='bold 68px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('548',128,50);
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
  for(const side of [-1,1]){const plate=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.48),new THREE.MeshBasicMaterial({map:tex}));plate.position.set(2.2,1.85,side*1.34);if(side<0)plate.rotation.y=Math.PI;loco2.add(plate)}
 }
}
 // overhead pipes, tanks and service buildings
for(let x of [48,55]){const tank=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,9,16),mat(0x9ba6a2,.45));tank.position.set(x,4.5,-37);tank.castShadow=true;factory.add(tank);const cap=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,.35,16),factoryRoof);cap.position.set(x,9.1,-37);factory.add(cap)}
fbox(-48,3,23,18,6,14,mat(0xd5b4b1));fbox(-48,1.35,30.23,18,2.5,.16,mat(0xe4d8c6));fbox(-53,3.2,30.12,3,1.3,.12,windowMat);fbox(-43,3.2,30.12,3,1.3,.12,windowMat);
for(let x=-57;x<-38;x+=4)fbox(x,6,23,1.2,.2,14,factoryRoof);
// Factory collision zone and a quick travel control for mobile exploration
factoryColliders.push({x:-963,z:525,rx:34,rz:66},{x:-914,z:513,rx:16,rz:13},{x:-919,z:566,rx:17,rz:12},{x:-993,z:561,rx:10,rz:8},{x:-897,z:501,rx:8,rz:8});worldColliders.push(...factoryColliders);
window.__gameStage='factory-controls';
const factoryBtn=document.createElement('button');
factoryBtn.className='pill';factoryBtn.textContent='К ЗАВОДУ';factoryBtn.style.cssText='position:absolute;right:15px;top:288px;pointer-events:auto';
document.querySelector('#hud').appendChild(factoryBtn);
factoryBtn.onclick=()=>{player.position.set(-945,0,438);yaw=0;pitch=.25;say('Торфобрикетный завод «Ляховичский»')};

// High-detail ground life: instanced wild grass and meadow flowers (one draw call each).
// Scatter is deliberately kept away from the paved village roads for clean navigation.
{
 const bladeGeo=new THREE.ConeGeometry(.075,.62,3);bladeGeo.translate(0,.29,0);
 const grassMat=new THREE.MeshStandardMaterial({color:0x91a96a,roughness:1});
 const grassCount=11500, grassInstances=new THREE.InstancedMesh(bladeGeo,grassMat,grassCount), dummy=new THREE.Object3D();
 const flowerGeo=new THREE.IcosahedronGeometry(.105,1), flowerMat=new THREE.MeshStandardMaterial({color:0xe6c78a,roughness:.8,emissive:0x241808});
 const flowerInstances=new THREE.InstancedMesh(flowerGeo,flowerMat,1250);
 let gi=0,fi=0;
 for(let tries=0;tries<grassCount*4&&gi<grassCount;tries++){
  const x=(Math.random()-.5)*1050,z=(Math.random()-.5)*1050;
  if(Math.abs(x)<11 || (Math.abs(z)<3&&Math.abs(x)<180) || Math.abs(x+37)<4 || Math.abs(x-36)<4)continue;
  if(Math.abs(x)<125&&Math.abs(z)<205&&houseSpots.some(p=>Math.hypot(x-p[0],z-p[1])<8))continue;
  const s=.55+Math.random()*.9;dummy.position.set(x,.03,z);dummy.rotation.set((Math.random()-.5)*.12,Math.random()*Math.PI,0);dummy.scale.set(s,.65+s*.45,s);dummy.updateMatrix();grassInstances.setMatrixAt(gi,dummy.matrix);
  if(grassInstances.setColorAt){const v=.72+Math.random()*.45;grassInstances.setColorAt(gi,new THREE.Color(v*.82,v,v*.68))}
  gi++;
 }
 for(let tries=0;tries<5000&&fi<1250;tries++){
  const x=(Math.random()-.5)*780,z=(Math.random()-.5)*780;
  if(Math.abs(x)<12||Math.abs(z)<4)continue;
  dummy.position.set(x,.18,z);dummy.rotation.set(0,Math.random()*Math.PI,0);const s=.7+Math.random()*.8;dummy.scale.setScalar(s);dummy.updateMatrix();flowerInstances.setMatrixAt(fi,dummy.matrix);fi++;
 }
 grassInstances.count=gi;flowerInstances.count=fi;grassInstances.instanceMatrix.needsUpdate=true;flowerInstances.instanceMatrix.needsUpdate=true;
 if(grassInstances.instanceColor)grassInstances.instanceColor.needsUpdate=true;
 grassInstances.castShadow=false;grassInstances.receiveShadow=false;flowerInstances.castShadow=false;
 scene.add(grassInstances,flowerInstances);fallbackDecor.push(grassInstances,flowerInstances);
}
// Factory finishing pass: roof seams, industrial wall ribs, yard lamps and warning lights.
{
 const rib=mat(0x424c50,.72), warm= new THREE.MeshBasicMaterial({color:0xffb66e});
 for(let x=-47;x<=11;x+=4)fbox(x,12.15,-13,.16,.22,129,rib);
 for(let z=-77;z<=51;z+=4)fbox(-18,12.15,z,65,.18,.18,rib);
 for(let x=-65;x<=65;x+=18){fbox(x,4.2,-52,.22,8,.22,metal);const glow=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),warm);glow.position.set(x,8.35,-52);factory.add(glow)}
 for(let x=-45;x<=8;x+=9){fbox(x,2.4,51.8,.28,4.8,.22,rib)}
}
// Small roadside reflector posts add scale and a stronger sense of place.
{
 const postMat=mat(0xe4ddc9),reflect=new THREE.MeshBasicMaterial({color:0xffe5b0});
 for(let z=-205;z<=205;z+=12)for(const side of [-1,1]){
  const p=box(scene,side*5.15,.42,z,.13,.84,.13,postMat);
  const reflector=box(scene,side*5.15,.62,z+.07,.14,.12,.035,reflect);fallbackDecor.push(p,reflector);
 }
}
// Evening mode also lights the village lamps without adding real-time point-light cost.


// Start the render loop only after the whole village and industrial area have been assembled.
animate();
