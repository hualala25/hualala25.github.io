const $=id=>document.getElementById(id);
const chapters=[
['信息滤芯','为什么有些信息广为流传，有些却很少被看见？把水流想成信息，沿着它经过的关口，看看谁能决定它的去向。','把关人理论'],
['传播关口','拆开外壳，就能看到水必须经过的几个位置。在传播中，凡是能够决定一条信息能否继续流动的环节，都可以成为关口。','关口'],
['进水仓','只有流进仓内的水才会进入这条管道。信息也一样：人们关注哪些来源、向谁征集内容，已经影响了哪些信息有机会传播。','信息来源'],
['第一道滤芯','滤芯的孔径决定什么能够通过。传播中的筛选标准由人和组织设定，比如来源是否可靠、内容是否与受众有关。','选择标准'],
['第二道滤芯','通过前一道关口的信息，还可能在下一道停下。不同的把关人有不同的职责与判断，同一条信息可能得到不同的去向。','多重把关'],
['出口阀','阀门可以放行、限流，也可以暂时关闭。掌握传播渠道的人或组织，可以决定信息何时发布、获得多少展示机会。','发布与可见度'],
['流向公众','出口处的一股水，只是最初水流的一部分。公众接触到的信息，同样经过多次选择。回看任一部件，都可以追问：谁在这里作决定，依据是什么？','传播结果']];
const story=$('story'),stage=story.firstElementChild;
function distance(){return story.offsetHeight-stage.offsetHeight}
chapters.forEach(([name],i)=>{const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name);b.innerHTML='<i></i>';b.onclick=()=>scrollTo(0,Math.round(distance()*i/(chapters.length-1)));$('nav').append(b)});
const T=window.THREE;
function model(){
const renderer=new T.WebGLRenderer({canvas:$('view'),alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
const scene=new T.Scene(),camera=new T.OrthographicCamera(),studio=new T.Scene();
studio.background=new T.Color(0x67747d);
const wash=document.createElement('canvas');wash.width=768;wash.height=512;
const brush=wash.getContext('2d'),gradient=brush.createRadialGradient(494,164,6,460,200,525);
gradient.addColorStop(0,'#faf9f5');gradient.addColorStop(.59,'#e5e9e9');gradient.addColorStop(1,'#b2bfc4');
brush.fillStyle=gradient;brush.fillRect(0,0,768,512);scene.background=new T.CanvasTexture(wash);scene.background.colorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
for(const [x,y,z,w,h,color] of [[-4,3,2,3,7,0xffffff],[4,1,2,1,6,0xffffff],[1,5,-4,5,4,0xffffff],[2,-2,-4,3,5,0x182229],[-3,0,-2,1.3,6,0x172027]]){let panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color,side:T.DoubleSide}));panel.position.set(x,y,z);panel.lookAt(0,0,0);studio.add(panel)}
const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromScene(studio).texture;pm.dispose();
scene.add(new T.HemisphereLight(0xffffff,0x91a3ad,1.05));const light=new T.DirectionalLight(0xffffff,2);light.position.set(-3,6,5);scene.add(light);
const plastic = new T.MeshPhysicalMaterial({color:0xf0ede6,roughness:.34,clearcoat:.28});
const alloy = new T.MeshStandardMaterial({color:0xc7cdd0,metalness:.93,roughness:.24});
// Directional micrograin breaks the softbox reflection across machined surfaces.
const grainCanvas=document.createElement('canvas');
grainCanvas.width=256;grainCanvas.height=128;
const grainContext=grainCanvas.getContext('2d');
for(let y=0;y<128;y++){
  const level=Math.round(174+33*Math.sin(y*7.71)+18*Math.sin(y*2.13));
  grainContext.fillStyle='rgb('+[level,level,level].join(',')+')';
  grainContext.fillRect(0,y,256,1);
}
alloy.roughnessMap=new T.CanvasTexture(grainCanvas);
alloy.roughness=.38;
const chrome = new T.MeshStandardMaterial({color:0xe2e7eb,metalness:1,roughness:.1});
const seal = new T.MeshStandardMaterial({color:0x38434a,roughness:.76});
const clear = new T.MeshPhysicalMaterial({color:0xffffff,roughness:.035,transmission:.985,attenuationColor:0xb3d9db,attenuationDistance:.85,thickness:.085,ior:1.49,clearcoat:1,envMapIntensity:1.25});
const water = new T.MeshPhysicalMaterial({color:0x94cce7,roughness:.12,metalness:.13,clearcoat:1});
const hose = new T.MeshPhysicalMaterial({color:0xd2edff,roughness:.075,transparent:true,opacity:.34,depthWrite:false,clearcoat:1});
const parts=Array.from({length:6},()=>{const group=new T.Group();scene.add(group);return group});
const [base,shell,inlet,a,b,valve]=parts;
function mesh(group,geometry,material,x=0,y=0,z=0){
  const object=new T.Mesh(geometry,material);
  object.position.set(x,y,z);group.add(object);return object;
}
// A moulded slab has radiused corners in plan and a separate edge bevel.
function slab(group,x,y,z,w,h,d,r,material){
  const shape=new T.Shape(),l=-w/2,t=-h/2,R=w/2,B=h/2;
  shape.moveTo(l+r,t);shape.lineTo(R-r,t);shape.quadraticCurveTo(R,t,R,t+r);
  shape.lineTo(R,B-r);shape.quadraticCurveTo(R,B,R-r,B);
  shape.lineTo(l+r,B);shape.quadraticCurveTo(l,B,l,B-r);
  shape.lineTo(l,t+r);shape.quadraticCurveTo(l,t,l+r,t);
  const bevel=Math.min(.014,d*.22,r*.4);
  const geo=new T.ExtrudeGeometry(shape,{depth:d-2*bevel,bevelEnabled:true,bevelSegments:3,bevelThickness:bevel,bevelSize:bevel,curveSegments:8});
  geo.center();return mesh(group,geo,material,x,y,z);
}
function deck(group,x,y,z,w,d,h,r,material){
  const plate=slab(group,x,y,z,w,d,h,r,material);plate.rotation.x=-Math.PI/2;return plate;
}
function turn(group,x,y,z,profile,material){
  return mesh(group,new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),80),material,x,y,z);
}
function ring(group,x,y,z,r,section,material){
  const o=mesh(group,new T.TorusGeometry(r,section,10,72),material,x,y,z);o.rotation.x=Math.PI/2;return o;
}
function tube(group,points,r,material,steps=48){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return mesh(group,new T.TubeGeometry(path,steps,r,12,false),material);
}
function screw(group,x,y,z){
  turn(group,x,y,z,[[0,0],[.044,0],[.048,.012],[.037,.023],[0,.024]],chrome);
  for(const angle of [.4,.4+Math.PI/2]){
    const cut=mesh(group,new T.BoxGeometry(.047,.002,.009),seal,x,y+.024,z);cut.rotation.y=angle;
  }
}
deck(base,0,-1.57,0,2.78,1.65,.17,.13,alloy);
deck(base,0,-1.465,0,2.7,1.54,.04,.11,plastic);
deck(shell,0,1.56,0,2.79,1.62,.055,.1,clear);
for(const z of [-.79,.79])slab(shell,0,0,z,2.75,3.08,.035,.08,clear);
for(const x of [-1.38,1.38])slab(shell,x,0,0,1.53,3.08,.045,.07,clear).rotation.y=Math.PI/2;
for(const x of [-1.22,1.22])for(const z of [-.64,.64]){
  screw(base,x,-1.44,z);
  turn(base,x,-1.66,z,[[0,-.04],[.105,-.04],[.12,-.02],[.12,.02],[0,.02]],seal);
}
slab(inlet,0,.19,0,.54,1.76,1.05,.085,clear);
deck(inlet,0,1.09,0,.56,1.08,.064,.07,plastic);
deck(inlet,0,-.72,0,.49,.91,.058,.065,alloy);
for(let k=0;k<9;k++){
  slab(inlet,-.15,-.43+k*.14,.532,k%2?.065:.12,.009,.004,.003,alloy);
}
tube(inlet,[[0,-.73,0],[0,-.93,0],[.1,-1.06,0],[.28,-1.06,0]],.064,water);
function paperTexture(){
  const size=128,bytes=new Uint8Array(size*size);let seed=9182;
  for(let i=0;i<bytes.length;i++){seed=(1664525*seed+1013904223)>>>0;bytes[i]=seed>>>24}
  const tex=new T.DataTexture(bytes,size,size,T.RedFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(5,4);tex.magFilter=T.LinearFilter;tex.needsUpdate=true;return tex;
}
const membrane=new T.MeshStandardMaterial({color:0xeee8d8,roughness:.92,bumpMap:paperTexture(),bumpScale:.003});
function pleats(group){
  const shape=new T.Shape();
  for(let i=0;i<144;i++){
    const ang=i*Math.PI/72,r=i%2?.327:.278;
    shape[i?'lineTo':'moveTo'](r*Math.cos(ang),r*Math.sin(ang));
  }
  shape.closePath();
  const body=mesh(group,new T.ExtrudeGeometry(shape,{depth:1.91,bevelEnabled:false}),membrane,0,.955,0);
  body.rotation.x=Math.PI/2;
}
function winding(group,loops,radius,wire,material,from,to){
  const points=[];
  for(let i=0;i<=loops*28;i++){
    const t=i/(loops*28),angle=t*loops*Math.PI*2;
    points.push([radius*Math.cos(angle),from+(to-from)*t,radius*Math.sin(angle)]);
  }
  tube(group,points,wire,material,loops*45);
}
for(const [index,g] of [a,b].entries()){
  if(index===0)pleats(g);
  else{
    turn(g,0,0,0,[[0,-.98],[.319,-.98],[.32,.98],[0,.98]],membrane);
    winding(g,72,.317,.009,plastic,-.96,.96);
  }
  for(const side of [-1,1]){
    const cap=new T.Group();g.add(cap);cap.position.y=side*.94;if(side<0)cap.rotation.z=Math.PI;
    turn(cap,0,0,0,[[.314,0],[.347,.014],[.354,.04],[.354,.13],[.344,.154],[.252,.183],[.184,.202],[.178,.31],[.162,.326],[.114,.326],[.114,.22]],plastic);
    ring(cap,0,.242,0,.179,.014,seal);ring(cap,0,.288,0,.179,.012,seal);
    ring(cap,0,.048,0,.354,.008,alloy);
  }
  winding(g,8,.39,.034,water,-.94,.94);
  winding(g,8,.39,.049,hose,-.94,.94);
}
for(const x of [-.18,.73]){
  turn(base,x,-1.43,0,[[0,0],[.245,0],[.245,.065],[.203,.09],[.203,.19],[.185,.21],[.13,.21],[.13,.04]],alloy);
}
tube(base,[[-1,-1.06,0],[-.84,-1.23,0],[-.62,-1.32,0],[-.18,-1.32,0],[.73,-1.32,0]],.066,water);
deck(base,-1,-1.48,.96,.68,.68,.09,.075,plastic);
for(let k=0;k<8;k++)deck(base,-1.24+k*.069,-1.43,.99,.033,.48,.014,.012,alloy);
tube(valve,[[0,0,-.36],[0,0,-.09],[0,-.012,.115],[0,-.087,.215],[0,-.34,.22]],.095,chrome);
turn(valve,0,-.34,.22,[[.08,-.09],[.109,-.09],[.126,-.062],[.126,.04],[.102,.06]],alloy);
ring(valve,0,-.36,.22,.127,.009,seal);
const screen=mesh(valve,new T.CircleGeometry(.095,48),seal,0,-.425,.22);screen.rotation.x=Math.PI/2;
for(let k=-4;k<=4;k++){
  const offset=k*.019,length=2*Math.sqrt(.089**2-offset**2);
  mesh(valve,new T.BoxGeometry(length,.003,.005),alloy,0,-.427,.22+offset);
  mesh(valve,new T.BoxGeometry(.005,.003,length),alloy,offset,-.428,.22);
}
const nut=mesh(valve,new T.CylinderGeometry(.158,.158,.09,6),alloy,0,0,-.28);nut.rotation.x=Math.PI/2;
// Tube UV.x follows the centreline, so the highlights follow every bend.
const flowClock={value:0};
function flowingWater(group,points,radius,steps=64,bands=4){
  const material=new T.ShaderMaterial({
    uniforms:{clock:flowClock,bands:{value:bands}},
    vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float clock,bands;varying vec2 coord;
      void main(){float p=coord.x*bands-clock*1.45;
        float crest=pow(.5+.5*cos(6.28318*p),7.);
        float sheen=pow(.5+.5*cos(6.28318*(coord.y*2.+.12*sin(p*5.))),4.);
        vec3 ink=mix(vec3(.016,.31,.54),vec3(.14,.79,.94),sheen*.8+.18);
        gl_FragColor=vec4(mix(ink,vec3(.85,1.,1.),crest*(.44+.56*sheen)),1.);
        #include <colorspace_fragment>
      }`
  });
  return tube(group,points,radius,material,steps);
}
const incoming=[[-.8,1.31,-.24],[-.57,1.31,-.24],[-.36,1.2,-.24],[-.27,1.03,-.24],[-.24,.88,-.24],[-.08,.68,-.24],[-.06,.48,-.24]];
flowingWater(inlet,incoming,.055,75,5);
tube(inlet,incoming.slice(0,5),.077,hose);
const volume=slab(inlet,0,-.09,0,.472,1.13,.96,.055,new T.MeshPhysicalMaterial({color:0x68c5df,transparent:true,opacity:.38,clearcoat:1,roughness:.11,depthWrite:false}));
for(const [index,g] of [a,b].entries()){
  const path=[];
  for(let k=0;k<=224;k++){const t=k/224,angle=(index?1-t:t)*Math.PI*16;path.push([.39*Math.cos(angle),index?.94-1.88*t:-.94+1.88*t,.39*Math.sin(angle)])}
  flowingWater(g,path,.037,400,12);
}
const bridges=new T.Group();scene.add(bridges);
for(const path of [
  [[-.72,-.88,0],[-.55,-1.18,.19],[.11,-1.18,.17],[.21,-.94,0]],
  [[.21,.94,0],[.37,1.18,.05],[.92,1.18,.05],[1.12,.94,0]],
  [[1.12,-.94,0],[.97,-1.2,.39],[-.65,-1.18,.43],[-1,-.88,.42],[-1,-.59,.39]]
]){flowingWater(bridges,path,.041,70,6);tube(bridges,path,.054,hose)}
const jet=flowingWater(valve,[[0,-.43,.22],[.002,-.55,.22],[-.002,-.7,.219],[0,-.83,.22]],.038,40,3);
const impact=new T.Group();valve.add(impact);impact.position.set(0,-.829,.22);
const rippleMaterial=new T.MeshBasicMaterial({color:0x7bd9ef,transparent:true,opacity:.7,depthWrite:false});
const ripples=Array.from({length:3},()=>ring(impact,0,0,0,1,.024,rippleMaterial.clone()));
const drops=new T.InstancedMesh(new T.SphereGeometry(.012,8,6),water,26);impact.add(drops);
const droplet=new T.Object3D();
function animateFlow(time,s){
  flowClock.value=time;
  bridges.visible=s<.06||s>5.94;
  impact.visible=bridges.visible;
  volume.scale.y=.99+.01*Math.sin(time*2);
  jet.scale.x=.95+.05*Math.sin(time*12);
  ripples.forEach((r,i)=>{const phase=(time*1.3+i/3)%1;r.scale.setScalar(.035+.19*phase);r.material.opacity=.76*(1-phase)});
  for(let i=0;i<drops.count;i++){
    const phase=(time*(1.6+(i%4)*.17)+i*.618)%1,angle=i*2.4;
    const reach=(.09+(i%7)*.018)*phase;
    droplet.position.set(Math.cos(angle)*reach,.38*phase*(1-phase),Math.sin(angle)*reach);
    droplet.scale.setScalar(.8*(1-phase)+.19);droplet.updateMatrix();drops.setMatrixAt(i,droplet.matrix);
  }
  drops.instanceMatrix.needsUpdate=true;
}

const pad=document.createElement('canvas');pad.width=pad.height=128;const ctx=pad.getContext('2d');const fade=ctx.createRadialGradient(64,64,1,64,64,64);fade.addColorStop(0,'rgba(48,67,80,.36)');fade.addColorStop(1,'rgba(48,67,80,0)');ctx.fillStyle=fade;ctx.fillRect(0,0,128,128);const shadow=mesh(base,new T.PlaneGeometry(5,3.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),transparent:true,depthWrite:false}),.16,-1.7,.04);shadow.rotation.x=-Math.PI/2;
const origin=[[0,0,0],[0,0,0],[-1,.18,0],[-.18,0,0],[.73,0,0],[-1,-.59,.75]];
const open=[[0,-.35,0],[0,2.35,-1.55],[-2,.35,0],[-.57,.44,0],[1.05,.44,0],[-1.75,-.7,1.45]];
const focus=[null,null,2,3,4,5,null];
return function draw(s,w,h,time){animateFlow(time,s);const i=Math.floor(s),j=Math.min(6,i+1),t=s-i,u=t*t*(3-2*t),mix=(a,b)=>a+(b-a)*u;
function pose(k){const active=focus[k],expanded=k>0&&k<6;return {coords:expanded?open:origin,scale:k===1?6.9:active===null?4.65:active===5?1.28:3.35,center:active===null?[0,k===1?.55:0,0]:open[active],angle:[-.52,-.64,-.45,-.37,.39,-.55,-.52][k]}}
const p=pose(i),q=pose(j),v=new T.Vector3(...p.center).lerp(new T.Vector3(...q.center),u);
v.y-=mix(i===5?.29:0,j===5?.29:0);
parts.forEach((g,n)=>{const xyz=p.coords[n].map((x,k)=>mix(x,q.coords[n][k]));g.position.set(...xyz);const size=k=>focus[k]===null||focus[k]===n?1:.001;g.scale.setScalar(mix(size(i),size(j)))});
const angle=mix(p.angle,q.angle),mobile=w<700,span=mix(p.scale,q.scale)*(mobile?1.47:1),hw=span*w/h/2;
camera.position.set(v.x+12*Math.sin(angle),v.y+3.5,v.z+12*Math.cos(angle));camera.lookAt(v);
Object.assign(camera,{left:-hw*(mobile?1:1.32),right:hw*(mobile?1:.68),top:span*(mobile?.64:.5),bottom:-span*(mobile?.36:.5),near:.1,far:60});camera.updateProjectionMatrix();if(renderer.domElement.width!==Math.floor(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);renderer.render(scene,camera);
const active=focus[Math.round(s)],pin=$('pin');pin.hidden=active===null;if(active!==null){const a=parts[active].position.clone();a.x+=active===5?.15:.32;a.y+=.25;a.project(camera);pin.style.left=Math.max(8,Math.min(w-90,(a.x+1)*w/2))+'px';pin.style.top=(1-a.y)*h/2+'px';pin.textContent=chapters[Math.round(s)][2]}
}}
let draw;try{draw=model()}catch(e){console.error(e);$('view').style.background='url(reference-preview.jpg) 72% 70% / auto 55% no-repeat';document.querySelector('.foot span').textContent='↓ 滚动阅读部件说明（3D 不可用）'}
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let pending=false,lastChapter=-1,elapsed=0,lastFrame=null;
function schedule(){if(!pending&&!document.hidden){pending=true;requestAnimationFrame(update)}}
function update(now){
  pending=false;
  const s=Math.max(0,Math.min(6,scrollY/distance()*6)),k=Math.round(s);
  if(lastChapter!==k){
    $('num').textContent='0'+(k+1)+' / 07';$('title').textContent=chapters[k][0];$('copy').textContent=chapters[k][1];
    [...$('nav').children].forEach((b,i)=>b.setAttribute('aria-current',i===k));lastChapter=k;
  }
  const moving=draw&&!motionPreference.matches&&story.getBoundingClientRect().bottom>0&&!document.hidden;
  if(moving&&lastFrame!==null)elapsed+=Math.min(.08,(now-lastFrame)/1000);
  lastFrame=moving?now:null;
  if(draw)draw(motionPreference.matches?k:s,stage.clientWidth,stage.clientHeight,elapsed);
  if(moving)schedule();
}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
document.addEventListener('visibilitychange',()=>{lastFrame=null;schedule()});motionPreference.addEventListener('change',schedule);schedule();
