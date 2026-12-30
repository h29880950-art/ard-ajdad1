// الأساسيات: المشهد، الحفظ، الأصوات، أدوات البناء
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rand=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const fmt=n=>Math.round(n).toLocaleString('en')+' دينار';
const SAVE='fursan-rafidain';
const S={name:'',gold:0,hp:100,food:100,renown:0,weapon:'fist',armor:'rags',shield:false,bow:false,arrows:0,horse:null,owned:['fist'],bag:{},troops:[],castles:{},faction:null,quest:null,x:null,z:null,day:1,clock:0,war:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(SAVE))||{})}catch(e){}
let started=false,resetting=false;
const save=()=>{if(!started||resetting)return;try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}};
let pid=Math.random().toString(36).slice(2,9);try{pid=sessionStorage.getItem('fpid')||pid;sessionStorage.setItem('fpid',pid)}catch(e){}
function say(t){const d=document.createElement('div');d.textContent=t;$('msg').append(d);while($('msg').children.length>4)$('msg').firstChild.remove();setTimeout(()=>d.remove(),3800)}

const R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
const mobile=matchMedia('(pointer:coarse)').matches;if(mobile)document.body.classList.add('touch');
R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.6));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.0;R.domElement.style.filter='saturate(1.08) contrast(1.06)';
document.body.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,900);
scene.fog=new THREE.FogExp2(0xb7c4c9,.0034);scene.background=new THREE.Color(0xb7c4c9);
const texLoader=new THREE.TextureLoader();
function img(name,rep=1,color=true,ext='jpg'){const t=texLoader.load('tex/'+name+'.'+ext);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(color)t.encoding=THREE.sRGBEncoding;t.repeat.set(rep,rep);return t}
// قبة السما (صورة سما حقيقية) وتنعكس إضاءتها على كل شي
const skyMat=new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false});
const skyDome=new THREE.Mesh(new THREE.SphereGeometry(800,48,24),skyMat);skyDome.renderOrder=-1;skyDome.frustumCulled=false;scene.add(skyDome);
texLoader.load('tex/sky.jpg',t=>{t.encoding=THREE.sRGBEncoding;skyMat.map=t;skyMat.needsUpdate=true;const e=t.clone();e.mapping=THREE.EquirectangularReflectionMapping;e.needsUpdate=true;const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromEquirectangular(e).texture;pm.dispose()});
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});
const hemi=new THREE.HemisphereLight(0xbcd4ff,0x6e6146,.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffdca8,2.05);sun.castShadow=true;sun.shadow.mapSize.set(mobile?1024:2048,mobile?1024:2048);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,far:220});sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;scene.add(sun,sun.target);

// خامات مرسومة
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep)t.repeat.set(rep,rep);return t}
const speck=(g,w,h,n,a)=>{for(let i=0;i<n;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}};
const blocks=(base,bw,bh,v)=>canvasTex(256,256,(g,w,h)=>{g.fillStyle='#6d6254';g.fillRect(0,0,w,h);for(let r=0;r*bh<h;r++)for(let k=-1;k*bw<w;k++){const l=Math.random()*v-v/2;g.fillStyle=`rgb(${base[0]+l},${base[1]+l},${base[2]+l})`;g.fillRect(k*bw+(r%2)*bw/2+2,r*bh+2,bw-3,bh-3)}speck(g,w,h,3500,.2)});
const TEX={stone:blocks([168,154,128],64,42,45),brick:blocks([190,140,92],42,21,40),
 mud:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#c4a070';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){g.fillStyle=`rgba(${90+Math.random()*90},${60+Math.random()*60},30,.12)`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,6+Math.random()*30,0,7);g.fill()}speck(g,w,h,6000,.18)}),
 wood:canvasTex(256,256,(g,w,h)=>{for(let k=0;k<6;k++){const l=Math.random()*30;g.fillStyle=`rgb(${105+l},${72+l},${42+l})`;g.fillRect(k*43,0,43,h);for(let i=0;i<30;i++){g.fillStyle='rgba(40,20,0,.18)';g.fillRect(k*43+Math.random()*43,0,1+Math.random(),h)}g.fillStyle='#2c1c0e';g.fillRect(k*43,0,2,h)}speck(g,w,h,900,.15)}),
 thatch:canvasTex(256,256,(g,w,h)=>{g.fillStyle='#9c7c42';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){g.strokeStyle=`hsl(${38+Math.random()*12},${40+Math.random()*25}%,${28+Math.random()*34}%)`;g.lineWidth=1.5;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.random()*6-3,y+10+Math.random()*16);g.stroke()}}),
 cloth:canvasTex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){g.fillStyle='#c9c9c9';g.fillRect(x,0,14,h)}speck(g,w,h,1200,.15)}),
 mail:canvasTex(128,128,(g,w,h)=>{g.fillStyle='#4a4e55';g.fillRect(0,0,w,h);g.strokeStyle='#c3c8d0';g.lineWidth=1.6;for(let y=0;y<h+8;y+=8)for(let x=0;x<w+8;x+=8){g.beginPath();g.arc(x+(y%16?4:0),y,3.4,0,7);g.stroke()}},3),
 lamellar:canvasTex(128,128,(g,w,h)=>{g.fillStyle='#2b2118';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=20)for(let x=0;x<w;x+=14){const gr=g.createLinearGradient(x,y,x,y+20);gr.addColorStop(0,'#d8b56a');gr.addColorStop(1,'#6e5326');g.fillStyle=gr;g.fillRect(x+1,y+1,12,17);g.fillStyle='#31240f';g.fillRect(x+6,y+4,2,2)}},2)};
const matCache={};
TEX.stone=img('stone');TEX.brick=img('brick');TEX.wood=img('wood');TEX.cobble=img('cobble');TEX.bark=img('bark');TEX.dirt=img('dirt');
const NMAP={stone:img('stone_n',1,false),cobble:img('cobble_n',1,false)},BUMP={brick:img('brick_b',1,false)};
TEX.plaster=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#e9dfc8';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=Math.random()*w,y=Math.random()*h,r=8+Math.random()*40,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(110,90,60,${Math.random()*.16})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}speck(g,w,h,7000,.12)});
TEX.tiles=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#3a1c12';g.fillRect(0,0,w,h);for(let r=0;r<9;r++)for(let k=-1;k<10;k++){const x=k*28+(r%2)*14,y=r*30-8,gr=g.createLinearGradient(0,y,0,y+36),l=Math.random()*26;gr.addColorStop(0,`rgb(${78+l},${36+l*.6},${24+l*.4})`);gr.addColorStop(1,`rgb(${168+l},${86+l*.6},${54+l*.4})`);g.fillStyle=gr;g.beginPath();g.moveTo(x+1,y);g.lineTo(x+27,y);g.lineTo(x+27,y+26);g.quadraticCurveTo(x+14,y+40,x+1,y+26);g.fill()}speck(g,w,h,2500,.16)});
TEX.linen=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#e8e8e8';g.fillRect(0,0,w,h);speck(g,w,h,2600,.16)});
function mat(c,tex,o={}){const k=c+'|'+(tex||'')+JSON.stringify(o);return matCache[k]||(matCache[k]=new THREE.MeshStandardMaterial({color:lin(c),map:tex?TEX[tex]:null,normalMap:NMAP[tex]||null,bumpMap:BUMP[tex]||null,bumpScale:.04,roughness:.9,...(tex==='stone'?{normalScale:new THREE.Vector2(1.35,1.35),roughness:.84}:{}),envMapIntensity:.45,...o}))}
// صندوق بخامة تتكرر حسب الحجم الحقيقي
function boxGeo(w,h,d,tile=2){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let i=0;i<24;i++){const[u,v]=F[i/4|0];uv.setXY(i,uv.getX(i)*u/tile,uv.getY(i)*v/tile)}return g}
function add(geo,m,x,y,z,parent=scene,shadow=true){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
const box=(w,h,d,c,x,y,z,parent,tex)=>add(boxGeo(w,h,d,tex==='stone'?4:2),mat(c,tex),x,y,z,parent);
const cyl=(rt,rb,h,c,x,y,z,parent,tex,seg=12)=>add(new THREE.CylinderGeometry(rt,rb,h,seg),mat(c,tex),x,y,z,parent);
function sign(text,x,y,z,s=1,color='#ffe9b0'){const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.font='bold 52px "Segoe UI",Tahoma';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';g.lineWidth=9;g.strokeStyle='#000b';g.strokeText(text,256,50);g.fillStyle=color;g.fillText(text,256,50);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false}));m.position.set(x,y,z);m.scale.set(4.2*s,.79*s,1);scene.add(m);return m}

// أصوات قصيرة
let AC=null,noiseBuf=null;
function audio(){if(AC)return AC.resume();AC=new(window.AudioContext||window.webkitAudioContext)();noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
function noise(f,dur,v,q=1){if(!AC)return;const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=noiseBuf;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(b);b.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+dur)}
function ring(f,dur,v){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur)}
const SFX={clang(v=1){ring(1900,.25,.09*v);ring(2760,.18,.06*v);noise(3500,.08,.2*v,3)},hit(v=1){noise(300,.14,.5*v);noise(1200,.05,.15*v)},swing(v=1){noise(900,.18,.12*v,2)},bow(v=1){ring(180,.18,.14*v);noise(2500,.08,.1*v)},coin(){ring(1500,.12,.06);setTimeout(()=>ring(2100,.18,.06),70)},work(){noise(500,.12,.35,3)}};
