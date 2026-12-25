// رسومات أوقع: خامات حقيقية، شجر بورق، مي يلمع، سما بغيوم، أفق ونباتات
(()=>{
const tex=(w,h,draw,color=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(color)t.encoding=THREE.sRGBEncoding;return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const noise=(g,w,h,n,a,sz=3)=>{for(let i=0;i<n;i++){const v=rnd()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,1+rnd()*sz,1+rnd()*sz)}};
const grey=l=>`rgb(${l},${l},${l})`;
// خامات رمادية تنضرب بلون الشكل الأصلي
const T={
 brick:tex(256,256,(g,w,h)=>{g.fillStyle=grey(165);g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let k=-1;k<5;k++){g.fillStyle=grey(208+rnd()*47|0);g.fillRect(k*64+(r%2)*32+2,r*32+2,60,28)}noise(g,w,h,2600,.18)}),
 wood:tex(256,256,(g,w,h)=>{for(let k=0;k<6;k++){const l=195+rnd()*55|0;g.fillStyle=grey(l);g.fillRect(0,k*43,w,43);for(let i=0;i<26;i++){g.strokeStyle=`rgba(40,20,0,${.08+rnd()*.22})`;g.lineWidth=.6+rnd()*1.6;const y=k*43+rnd()*43,a=rnd()*6;g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/40+a)*2.5);g.stroke()}g.fillStyle=grey(90);g.fillRect(0,k*43,w,2)}noise(g,w,h,900,.14)}),
 plaster:tex(256,256,(g,w,h)=>{g.fillStyle=grey(236);g.fillRect(0,0,w,h);for(let i=0;i<60;i++){const x=rnd()*w,y=rnd()*h,r=10+rnd()*40,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(90,70,50,${rnd()*.12})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}noise(g,w,h,5000,.13,2)}),
 tile:tex(256,256,(g,w,h)=>{g.fillStyle=grey(150);g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=grey(215+rnd()*40|0);g.fillRect(x*64+2,y*64+2,60,60)}noise(g,w,h,3000,.16)}),
 roof:tex(256,256,(g,w,h)=>{for(let r=0;r<8;r++)for(let k=-1;k<9;k++){const x=k*32+(r%2)*16,y=r*32,gr=g.createLinearGradient(0,y,0,y+32);gr.addColorStop(0,grey(150));gr.addColorStop(1,grey(250));g.fillStyle=gr;g.fillRect(x,y,30,32);g.fillStyle=grey(90);g.fillRect(x+30,y,2,32)}noise(g,w,h,1500,.14)}),
 dirt:tex(256,256,(g,w,h)=>{g.fillStyle=grey(225);g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=grey(150+rnd()*105|0);g.beginPath();g.ellipse(rnd()*w,rnd()*h,1+rnd()*5,1+rnd()*3,rnd()*3,0,7);g.fill()}noise(g,w,h,5000,.2,2)})};
// [الخامة، حجم التكرار بالمتر، البروز]
const KIND={brick:[2,.05],wood:[1.6,.025],plaster:[3,.02],tile:[2.4,.03],roof:[1.8,.06],dirt:[3,.05]};
const COLORS={wood:[0x8a5a30,0x6b4423,0x5a3216,0x5a3b22,0x5e3820,0x3a2718],brick:[0xc99a62,0xbd8b55,0xcfa46c,0xb98a55,0xa87a48,0xd9b37a,0xd8b98a,0xb9895a,0xc9a06a,0xd2a368,0xd9c7a0,0xb5532f,0xc0663c],plaster:[0xf2ead8,0xeef2f4,0xc9a672,0x1f6f78,0x9a9086,0xbfb6a5,0x8d857b,0x23385c],tile:[0x8f8a80,0x8d9096,0xcfd8dc,0xcdbb95],roof:[0x9c7248,0x7a2f22,0xb8352a,0xc98a1e],dirt:[0xb8935c,0xbfa172,0xb08d57]};
const kindOf=new Map();for(const[k,L]of Object.entries(COLORS))for(const c of L)kindOf.set(c,k);
const colorOf=new Map();for(const[c,m]of Object.entries(mats))colorOf.set(m,+c);
const made=new Map();
const material=(c,k)=>{let m=made.get(c+k);if(!m){m=new THREE.MeshStandardMaterial({color:lin(c),map:T[k],bumpMap:T[k],bumpScale:KIND[k][1],roughness:k==='tile'?.75:.9,metalness:0});made.set(c+k,m)}return m};
// نمدد الإحداثيات حسب الحجم الحقيقي حتى الخامة ما تنمط
function fit(geo,tile){const p=geo.parameters,uv=geo.attributes.uv;
 if(geo.type==='BoxGeometry'){const F=[[p.depth,p.height],[p.depth,p.height],[p.width,p.depth],[p.width,p.depth],[p.width,p.height],[p.width,p.height]];for(let i=0;i<24;i++){const[u,v]=F[i/4|0];uv.setXY(i,uv.getX(i)*u/tile,uv.getY(i)*v/tile)}}
 else{const r=Math.max(p.radiusTop,p.radiusBottom),u=Math.max(1,Math.round(2*Math.PI*r/tile));for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*u,uv.getY(i)*p.height/tile)}uv.needsUpdate=true}
const list=[];scene.traverse(o=>{if(o.isMesh&&colorOf.has(o.material))list.push(o)});
for(const o of list){const g=o.geometry,p=g.parameters,c=colorOf.get(o.material),k=kindOf.get(c);if(!k||!p)continue;
 const size=g.type==='BoxGeometry'?Math.max(p.width,p.height,p.depth):g.type==='CylinderGeometry'?Math.max(p.height,p.radiusBottom*2):0;if(size<.9)continue;
 fit(g,KIND[k][0]);o.material=material(c,k)}

// ===== ورق شجر =====
const leafTex=tex(128,128,(g)=>{for(let i=0;i<46;i++){const x=18+rnd()*92,y=18+rnd()*92;g.fillStyle=`hsl(${88+rnd()*30},${40+rnd()*25}%,${22+rnd()*24}%)`;g.beginPath();g.ellipse(x,y,12,5.5,rnd()*6.3,0,7);g.fill()}});
const leafMat=new THREE.MeshStandardMaterial({map:leafTex,alphaTest:.45,side:THREE.DoubleSide,roughness:.8});
const leafDepth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:leafTex,alphaTest:.45});
const O=new THREE.Object3D();
function crown(x,y,z,r,n=170){const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(r*.75,r*.75),leafMat,n);for(let i=0;i<n;i++){const a=rnd()*6.283,u=rnd()*2-1,d=r*(.45+rnd()*.65),s=Math.sqrt(1-u*u);O.position.set(x+Math.cos(a)*s*d,y+u*d*.8,z+Math.sin(a)*s*d);O.rotation.set(rnd()*3,rnd()*6,rnd()*3);O.scale.setScalar(.7+rnd()*.6);O.updateMatrix();m.setMatrixAt(i,O.matrix)}m.castShadow=true;m.customDepthMaterial=leafDepth;scene.add(m);return m}
for(const o of[...scene.children]){const g=o.geometry;if(!o.isMesh||g?.type!=='SphereGeometry'||![0x3f7d35,0x4f8f3a].includes(colorOf.get(o.material)))continue;const r=g.parameters.radius;if(r<.6)continue;o.visible=false;crown(o.position.x,o.position.y,o.position.z,r*1.15,r>.9?200:100)}

// ===== حشيش وحصى =====
const grassTex=tex(128,128,(g)=>{for(let i=0;i<40;i++){const x=20+rnd()*88;g.strokeStyle=`hsl(${55+rnd()*40},${35+rnd()*20}%,${28+rnd()*28}%)`;g.lineWidth=2+rnd()*2;g.beginPath();g.moveTo(64+(x-64)*.3,128);g.quadraticCurveTo(x,80,x+(rnd()-.5)*40,20+rnd()*50);g.stroke()}});
const blade=new THREE.PlaneGeometry(.55,.5);blade.translate(0,.25,0);
const grassMat=new THREE.MeshStandardMaterial({map:grassTex,alphaTest:.4,side:THREE.DoubleSide,roughness:1});
// الأماكن الفارغة: بعيد عن الطرق والبنايات
const free=(x,z)=>{if(Math.abs(x)<3||z<-19||[2,21,40,58,97,115,133].some(r=>Math.abs(z-r)<2.6))return false;if(FARMS.some(F=>x>F.x-3&&x<F.x+10&&z>F.z-3&&z<F.z+10))return false;return!walls.some(w=>x>w.x0-1&&x<w.x1+1&&z>w.z0-1&&z<w.z1+1)&&!(x>1&&x<72&&z>23&&z<80)};
function scatter(geo,mat,n,place){const m=new THREE.InstancedMesh(geo,mat,n);let i=0,tries=0;while(i<n&&tries++<n*6){const x=-70+rnd()*142,z=-19+rnd()*170;if(!free(x,z))continue;place(x,z);O.updateMatrix();m.setMatrixAt(i++,O.matrix)}m.count=i;m.receiveShadow=true;scene.add(m)}
scatter(blade,grassMat,1400,(x,z)=>{O.position.set(x,0,z);O.rotation.set(0,rnd()*6,0);O.scale.setScalar(.6+rnd()*.8)});
scatter(new THREE.DodecahedronGeometry(.09),new THREE.MeshStandardMaterial({color:lin(0xa8916e),roughness:1,flatShading:true}),700,(x,z)=>{O.position.set(x,.03,z);O.rotation.set(rnd()*3,rnd()*3,0);O.scale.set(.5+rnd()*1.4,.4+rnd()*.7,.5+rnd()*1.4)});

// ===== الضفة الثانية: نخل وبيوت =====
box(170,.2,9,0x7f8f4a,0,.06,-32).receiveShadow=true;
for(let x=-70;x<=72;x+=5.5){palm(x+rnd()*3,-29.5-rnd()*5);if(rnd()<.6)crown(x+2+rnd()*2,.7,-28.6-rnd(),.8,60)}
for(let x=-60;x<=64;x+=21){const w=3+rnd()*2,h=2+rnd()*1.6,m=box(w,h,2.6,0xc99a62,x+rnd()*6,h/2,-35.5);fit(m.geometry,2);m.material=material(0xc99a62,'brick');box(w+.3,.2,2.9,0x7a2f22,m.position.x,h+.1,-35.5)}

// ===== مي يتموج ويلمع =====
const wn=tex(256,256,(g,w,h)=>{const d=g.createImageData(w,h),H=(x,y)=>{let v=0;for(const[fx,fy,a,p]of[[2,1,1,0],[1,3,.7,2],[5,4,.35,4],[7,2,.25,1],[3,9,.18,5]])v+=a*Math.sin((fx*x/w+fy*y/h)*6.2832+p);return v};for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,nx=(H(x-1,y)-H(x+1,y))*9,ny=(H(x,y-1)-H(x,y+1))*9,l=Math.hypot(nx,ny,1);d.data.set([128+127*nx/l,128+127*ny/l,128+127/l,255],i)}g.putImageData(d,0,0)},false);wn.repeat.set(26,1.4);
const skyImg=tex(64,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3f86d0');gr.addColorStop(.5,'#dcecf4');gr.addColorStop(.55,'#8a7a55');gr.addColorStop(1,'#4a3f2c');g.fillStyle=gr;g.fillRect(0,0,w,h)});skyImg.mapping=THREE.EquirectangularReflectionMapping;
const water=new THREE.MeshStandardMaterial({color:lin(0x3f7f80),normalMap:wn,normalScale:new THREE.Vector2(.55,.55),envMap:skyImg,envMapIntensity:.9,metalness:.55,roughness:.12,transparent:true,opacity:.93});
for(const o of scene.children){const p=o.geometry?.parameters;if(o.isMesh&&o.geometry.type==='BoxGeometry'&&p.width===170&&p.depth===7)o.material=water}

// ===== سما بغيوم وشمس =====
skyU.t={value:0};skyU.cover={value:.3};skyU.lit={value:1};
sky.material.fragmentShader=`uniform vec3 top,bot;uniform float t,cover,lit;varying vec3 p;
float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 v){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(v);v*=2.07;a*=.5;}return s;}
void main(){vec3 d=normalize(p);vec3 c=mix(bot,top,smoothstep(0.,.45,d.y));
 vec3 sd=normalize(vec3(.45,.55,.7));float s=max(dot(d,sd),0.);c+=vec3(1.,.9,.65)*(pow(s,900.)*1.6+pow(s,12.)*.22)*lit*(1.-cover*.8);
 if(d.y>0.){vec2 uv=d.xz/(d.y+.12)*1.5+vec2(t*.012,t*.004);float k=smoothstep(.72-cover*.45,.95-cover*.3,fbm(uv));vec3 cc=mix(bot*.75,vec3(1.),lit*(1.-cover*.6))*(1.-.25*fbm(uv*2.3));c=mix(c,cc,k*smoothstep(0.,.14,d.y)*.92);}
 gl_FragColor=vec4(c,1.);}`;sky.material.needsUpdate=true;
let last=performance.now();
(function anim(now){const dt=Math.min(.1,(now-last)/1000||0);last=now;wn.offset.x+=dt*.012;wn.offset.y+=dt*.03;
 const w=weatherNow(),cover={sun:.22,cloud:.75,rain:.9,storm:1,dust:.5}[w]??.3;skyU.cover.value+=(cover-skyU.cover.value)*Math.min(1,dt);skyU.t.value+=dt*(w==='storm'?5:1);
 skyU.lit.value=Math.max(0,Math.min(1,.5+Math.sin(worldT()/DAY*Math.PI*2)*1.1));water.envMapIntensity=.15+.75*skyU.lit.value;
 requestAnimationFrame(anim)})(last);
})();
