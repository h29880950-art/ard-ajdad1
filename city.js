// الداون تاون: مستشفى، اسطبل، حديقة، رموز عراقية، وظائف، عقارات، لوك الفلوس
(()=>{
const HOSP={x:14,z:36.6},STABLE={x:52,z:49};
const flat=(w,d,c,x,z,y=.05)=>box(w,.06,d,c,x,y,z);
const solid=(w,h,d,c,x,z,y=0)=>{const m=box(w,h,d,c,x,y+h/2,z);if(!y)wallBox(x,z,w,d);return m};
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const plane=(w,h,t,x,y,z,ry=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,toneMapped:false}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m};
// مبنى بواجهة: شبابيك وباب ولافتة، الواجهة باتجاه الشمال (الشارع)
function building(x,z,w,h,d,c,trim,title){solid(w,h,d,c,x,z);box(w+.4,.35,d+.4,trim,x,h+.17,z);
 const f=z-d/2-.06;box(1.4,2.1,.1,0x3a2718,x,1.05,f);
 for(let i=-w/2+1.1;i<=w/2-1;i+=1.7)for(let y=h>4?3.4:1.5;y<h-.5;y+=1.5){box(.95,.9,.08,0x2f5f78,x+i,y,f);box(1.1,.1,.2,trim,x+i,y-.52,f)}
 for(const k of[-1,1])if(w>5)box(1.2,1.1,.08,0x4f8fa8,x+k*(w/2-1.3),1.35,f);
 for(let i=0;i<6;i++){const m=box(.5,.08,1,i%2?0xf2ead8:trim,x-1.25+i*.5,2.45,f-.4);m.rotation.x=-.3}
 sign(title,x,h+1,f).scale.set(Math.min(w,5),Math.min(w,5)/4,1)}
for(const[x,z,w,d]of[[36,31,66,13],[36,49,66,13],[36,69,66,17]])flat(w,d,0x8f8a80,x,z,.02);
// أعمدة إنارة
for(let x=6;x<=68;x+=12)for(const z of[23.4,38.2,60.2]){cyl(.07,.1,3.4,0x2b2b2e,x,1.7,z);ball(.22,0xfff0b0,x,3.5,z)}
// المستشفى والهلال الأحمر

const crescent=tex(128,128,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);g.fillStyle='#d32f2f';g.beginPath();g.arc(64,64,44,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(82,64,38,0,7);g.fill()});
G.crescent=crescent;
box(1.8,1.3,3.6,0xf4f4f4,23,.95,35);box(1.82,.25,3.62,0xc62828,23,.9,35);box(1.7,.5,.1,0x2f5f78,23,1.3,33.18);for(const a of[-.9,.9])for(const b of[-1.2,1.2])cyl(.35,.35,.25,0x1a1a1a,23+a,.35,35+b).rotation.z=Math.PI/2;wallBox(23,35,1.8,3.6);
// المطعم والمتاجر
building(31,31,8,3.8,5,0xd9b37a,0x1f6f78,'🍢 مطعم بغداد');
const PROPS=[{id:'furn',n:'فرن الصمون',x:42,z:31,price:120000,rent:5000,c:0xc99a62},{id:'sweet',n:'حلويات الموصل',x:52,z:31,price:200000,rent:9000,c:0xd8b98a},{id:'cloth',n:'أزياء الكرادة',x:62,z:31,price:320000,rent:15000,c:0xb9895a},{id:'flat',n:'عمارة شارع الرشيد',x:27,z:70,price:600000,rent:30000,c:0xc9a06a}];
for(const p of PROPS)building(p.x,p.z,p.id==='flat'?9:7,p.id==='flat'?7.5:3.8,5,p.c,0x7a2f22,'🏪 '+p.n);
// الحديقة والنافورة
flat(26,11,0x5f8f3e,20,49.2,.06);flat(26,1.6,0xcdbb95,20,49.2,.08);flat(1.6,11,0xcdbb95,20,49.2,.08);
for(const[x,z]of[[9,45.5],[14,53],[27,45.5],[31,53],[9,53],[31,45.5]]){cyl(.2,.25,1.6,0x6b4423,x,.8,z);ball(1,0x3f7d35,x,2.2,z);ball(.7,0x4f8f3a,x+.5,2.6,z+.3);wallBox(x,z,.5,.5)}
for(const x of[13,27])for(const z of[47.6,50.8]){box(2,.12,.6,0x8a5a30,x,.5,z);box(2,.5,.1,0x8a5a30,x,.85,z+(z<49?-.3:.3))}
for(let i=0;i<40;i++)ball(.09,[0xd93a2b,0xf2c12e,0xffffff,0xd96aa8][i%4],10+(i*7.3)%20,.18,i%2?44.6+(i%5)*.2:53.8-(i%5)*.2);
const FX=20,FZ=49.2;cyl(2.6,2.8,.6,0xbfb6a5,FX,.3,FZ,scene,20);cyl(2.35,2.35,.1,0x3f8fb5,FX,.62,FZ,scene,20);cyl(.3,.4,1.6,0xbfb6a5,FX,1.3,FZ);cyl(1,.5,.3,0xbfb6a5,FX,2.1,FZ,scene,14);wallBox(FX,FZ,4.6,4.6);
const drops=Array.from({length:90},(_,i)=>({m:ball(.07,0xbfe4f5,FX,2.3,FZ),t:i/90,a:i*2.4}));drops.forEach(d=>d.m.castShadow=false);
// العلم العراقي
const drawFlag=back=>tex(384,256,g=>{g.fillStyle='#ce1126';g.fillRect(0,0,384,86);g.fillStyle='#fff';g.fillRect(0,85,384,86);g.fillStyle='#000';g.fillRect(0,170,384,86);g.fillStyle='#007a3d';g.font='bold 60px Tahoma';g.textAlign='center';g.textBaseline='middle';g.direction='rtl';if(back){g.translate(384,0);g.scale(-1,1)}g.fillText('الله أكبر',192,128)});
const flagTex=drawFlag(false),flagBack=drawFlag(true);
const flags=[];function flag(x,z,h=8,w=3.6){cyl(.1,.14,h,0xd8dee6,x,h/2,z);ball(.18,0xd4a72c,x,h+.1,z);const geo=new THREE.PlaneGeometry(w,w*2/3,14,6),add1=(t,side)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:t,side,toneMapped:false}));m.position.set(x+w/2,h-w/3,z);scene.add(m)};add1(flagTex,THREE.FrontSide);add1(flagBack,THREE.BackSide);flags.push({geo,w})}
flag(25,47,9,4);flag(HOSP.x-7.5,28,7,2.6);flag(3,9,7,2.6);flag(19,-6,6,2.4);
// زقورة أور
[[12,1.6,11],[8.6,1.5,7.8],[5.4,1.4,4.8],[2.6,1.3,2.4]].reduce((y,[w,h,d],i)=>{box(w,h,d,i%2?0xb98a55:0xc99a62,58,y+h/2,70);return y+h},0);wallBox(58,70,12,11);
for(let i=0;i<9;i++)box(2,.35,.5,0xa87a48,58,.18+i*.33,64+i*.45);sign('زقورة أور',58,7.4,64);
// ملوية سامراء
for(let i=0;i<9;i++){const r=3-i*.27;cyl(r-.12,r,.9,0xcfa46c,42,.45+i*.9,71,scene,20);for(let k=0;k<7;k++){const a=i*1.35+k*.3;box(.7,.16,.7,0xa87a48,42+Math.cos(a)*(r+.1),.3+i*.9+k*.12,71+Math.sin(a)*(r+.1))}}cyl(.6,.6,1,0xb98a55,42,8.6,71,scene,12);wallBox(42,71,6,6);sign('ملوية سامراء',42,10,68);
// أسد بابل
solid(4.6,1,2,0x8d857b,13,70);const L=0x2f2b28;box(2.8,.9,.8,L,13,1.95,70);box(.9,1,.9,L,14.5,2.5,70);box(.55,.55,.6,L,15.05,2.45,70);for(const a of[-1,1])for(const b of[-.27,.27])box(.26,.6,.22,L,13+a,1.3,70+b);box(.12,.12,1,L,11.5,2.2,70).rotation.y=Math.PI/2;box(1.3,.35,.4,0x6b625a,13,1.2,70);sign('أسد بابل',13,4,68.5);
// بوابة عشتار على طريق المزارع
const ishtar=tex(256,512,(g,w,h)=>{g.fillStyle='#1d4f9c';g.fillRect(0,0,w,h);g.strokeStyle='#0f2f66';for(let y=0;y<h;y+=20)for(let x=(y/20%2)*16;x<w;x+=32)g.strokeRect(x,y,32,20);g.fillStyle='#e3b23c';for(let y=60;y<h-40;y+=100){g.fillRect(70,y,110,34);g.fillRect(160,y-26,34,34);for(const x of[78,104,140,166])g.fillRect(x,y+30,12,26);g.fillRect(52,y-6,22,8)}g.fillRect(0,0,w,14);g.fillRect(0,h-14,w,14)});
const blue=new THREE.MeshStandardMaterial({map:ishtar,roughness:.6});
for(const s of[-1,1]){const t=solid(3.4,7,2.6,0x1d4f9c,s*3.9,90);t.material=blue;for(let i=0;i<4;i++)box(.5,.6,2.6,0x1d4f9c,s*3.9-1.3+i*.87,7.3,90)}
box(4.4,1.8,2.2,0x1d4f9c,0,6.1,90).material=blue;sign('بوابة عشتار',0,8.6,88.6);
// الاسطبل
const SX=STABLE.x;flat(22,11,0xb08d57,SX+2,49.2,.07);solid(14,3.2,.4,0x8a5a30,SX,54);for(const s of[-7,7])solid(.4,3.2,4.6,0x8a5a30,SX+s,51.8);
const roof=box(15,.3,5.8,0x7a2f22,SX,3.5,51.6);for(let i=-7;i<=7;i+=3.5){cyl(.14,.14,3.3,0x5a3216,SX+i,1.65,49.4);box(.2,1.3,4,0x6b4423,SX+i,.65,52)}
for(let i=0;i<5;i++)box(1.1,.6,.7,0xd9b04a,SX+9.5,.3+Math.floor(i/3)*.6,51+(i%3)*.75);
for(let i=0;i<14;i++){cyl(.08,.08,1,0x6b4423,SX-8+i*1.5,.5,44)}for(const y of[.6,.95])box(9,.1,.1,0x6b4423,SX-3.5,y,44);box(6,.1,.1,0x6b4423,SX+8.5,.8,44);
sign('🐎 اسطبل الفرسان',SX,4.6,49);
function horseModel(c,mane){const g=group(),legs=[],knees=[];g.rotation.order='YXZ';ell3(.34,.38,.74,c,0,1.12,0,g);ell3(.31,.37,.3,c,0,1.14,.45,g);ell3(.33,.37,.32,c,0,1.17,-.45,g);
 const N=new THREE.Group();N.position.set(0,1.35,.6);g.add(N);const E=(rx,ry,rz,col,x,y,z)=>ell3(rx,ry,rz,col,x,y-1.35,z-.6,N);
 const neck=cyl(.14,.24,.85,c,0,.23,.16,N,14);neck.rotation.x=.6;E(.14,.16,.22,c,0,1.96,1.04);E(.095,.11,.27,c,0,1.86,1.3).rotation.x=.45;E(.09,.08,.09,0x3a2a22,0,1.74,1.5);
 for(const x of[-.085,.085]){add(new THREE.ConeGeometry(.045,.19,8),c,x,.82,.38,N);E(.028,.032,.03,0x0c0804,x*1.45,2,1.14);E(.018,.018,.018,0x0c0804,x*.6,1.75,1.57);add(new THREE.TorusGeometry(.04,.008,6,12),0xc0c6cc,x*1.2,.36,.85,N).rotation.y=Math.PI/2}
 for(let i=0;i<9;i++)E(.045,.15,.11,mane,0,2.06-i*.075,.86-i*.062).rotation.x=.6;E(.04,.07,.13,mane,0,2.12,1.08);E(.105,.012,.012,0x241308,0,1.8,1.43);
 const tail=new THREE.Group();tail.position.set(0,1.32,-.74);tail.rotation.x=.42;g.add(tail);limb(.07,.13,.55,mane,tail);limb(.13,.03,.4,mane,tail,-.55);
 ell3(.355,.09,.34,0x8f2430,0,1.44,-.02,g);ell3(.2,.09,.28,0x3a2718,0,1.52,-.02,g);ell3(.12,.11,.07,0x3a2718,0,1.57,.2,g);for(const x of[-.4,.4]){box(.02,.55,.04,0x3a2718,x,1.18,.12,g);add(new THREE.TorusGeometry(.07,.015,6,14),0xc0c6cc,x,.88,.12,g).rotation.y=Math.PI/2}
 const reins=new THREE.Group();g.add(reins);for(const x of[-.11,.11]){const a=new THREE.Vector3(x,1.82,.34),b=new THREE.Vector3(x,1.74,1.42),r=box(.016,.016,a.distanceTo(b),0x241308,0,0,0,reins);r.position.copy(a).add(b).multiplyScalar(.5);r.lookAt(b)}reins.visible=false;
 for(const x of[-.2,.2])for(const z of[-.5,.5]){const l=new THREE.Group();l.position.set(x,.98,z);g.add(l);limb(.13,.075,.42,c,l);const n=new THREE.Group();n.position.y=-.42;l.add(n);limb(.072,.052,.46,c,n);cyl(.07,.1,.12,0x1a1009,0,-.5,.01,n,12);legs.push(l);knees.push(n)}return{g,legs,knees,neck:N,tail,reins,phase:0,bob:0}}
const HORSES={kdish:{n:'كديش الگرية',price:70000,sp:1.6,c:0x8a6a45,m:0x4a3520},kuhail:{n:'كحيلان عربي',price:180000,sp:2,c:0x6b2f14,m:0x1c0f08},ashhab:{n:'أشهب أصيل',price:400000,sp:2.4,c:0xe8e4da,m:0x9a948a}};
[['kdish',-4],['kuhail',0],['ashhab',4]].forEach(([k,dx])=>{const h=horseModel(HORSES[k].c,HORSES[k].m);h.g.position.set(SX+dx+1.7,0,52);h.g.rotation.y=Math.PI;sign(HORSES[k].n,SX+dx+1.7,2.9,50).scale.set(2.6,.65,1)});
// ===== ركوب الخيل =====
let mine=null,kind=null,px=S.x,pz=S.z,gallop=0,clop=0,last=performance.now();
const rideKind=()=>S.horse&&S.horses?.includes(S.horse)?S.horse:S.cop?'kuhail':null;
let free=null,coming=false;
const park=()=>{if(free){scene.remove(free.g);free=null}coming=false};
function dismount(keep=true){if(mine){if(keep){park();free=mine;free.kind=kind;free.g.position.set(S.x+1.1,0,S.z)}else scene.remove(mine.g);mine=null;kind=null}delete G.X.horse;gallop=0}
function mount(){const k=free?free.kind:rideKind();if(!k)return say('ما عندك حصان، اشتريه من الاسطبل بالداون تاون');if(insideAny())return say('ما يصير تركب داخل البناية');if(free){mine=free;free=null;coming=false}else mine=horseModel(HORSES[k].c,HORSES[k].m);kind=k;G.X.horse=k;heading=S.view===0?yaw+Math.PI:P.g.rotation.y;speed=0;want=null;mine.g.rotation.set(0,heading,0);say('ركبت '+HORSES[k].n)}
G.ride=()=>mine?dismount():mount();G.mount=mount;G.mounted=()=>!!mine;G.free=()=>free;
function whistle(){audio();tone(900,.22,'sine',.09,1900);tone(1500,.3,'sine',.09,1100,.26)}
function neigh(){for(let i=0;i<7;i++)tone(950-i*75,.09,'sawtooth',.025,780-i*75,i*.085)}
G.call=()=>{const k=rideKind();if(!k)return say('ما عندك حصان، اشتريه من الاسطبل');if(mine)return say('إنت راكبه هسه');whistle();if(insideAny())return say('اطلع من البناية حتى يجيك');if(!free||free.kind!==k){park();free=horseModel(HORSES[k].c,HORSES[k].m);free.kind=k;free.g.position.set(S.x+Math.sin(yaw)*18,0,S.z+Math.cos(yaw)*18)}
 else if(Math.hypot(free.g.position.x-S.x,free.g.position.z-S.z)>40)free.g.position.set(S.x+Math.sin(yaw)*22,0,S.z+Math.cos(yaw)*22);coming=true;setTimeout(neigh,600)};
function gait(h,dt,speed){const run=speed>9,trot=!run&&speed>3.5;
 if(speed>.4){h.phase+=dt*(run?speed*.95:trot?speed*1.45:speed*2.2+2);const off=run?[0,3.5,.55,4.1]:trot?[0,Math.PI,Math.PI,0]:[0,Math.PI/2,Math.PI,Math.PI*1.5],amp=run?.72:trot?.5:.34;
  h.legs.forEach((l,i)=>{const p=h.phase+off[i];l.rotation.x=Math.sin(p)*amp;h.knees[i].rotation.x=Math.max(0,-Math.cos(p))*(i%2?1.35:.85)*(run?1.1:trot?.9:.55)});
  h.bob=run?Math.max(0,Math.sin(h.phase+.6))*.17:trot?Math.abs(Math.sin(h.phase))*.09:Math.abs(Math.sin(h.phase*2))*.02;
  h.g.rotation.x=run?Math.sin(h.phase+2.2)*.07:0;h.neck.rotation.x=(run?.22:trot?.04:0)+Math.sin(h.phase*(trot?2:1))*(run?.13:trot?.03:.07);h.tail.rotation.x=.42+Math.min(.75,speed*.055)+Math.sin(h.phase)*.08}
 else{h.legs.forEach((l,i)=>{l.rotation.x*=.85;h.knees[i].rotation.x*=.85});h.bob*=.85;h.g.rotation.x*=.85;const t=performance.now()/1000;h.neck.rotation.x+=((Math.sin(t*.35)>.75?.55:Math.sin(t*1.3)*.03)-h.neck.rotation.x)*Math.min(1,dt*2);h.tail.rotation.x=.42;h.tail.rotation.z=Math.sin(t*1.7)*.2}
 h.g.position.y=h.bob}
// جلسة الخيال على السرج
function seat(p,h,heading,speed,x,z){const run=speed>9,trot=!run&&speed>3.5,lean=run?.34:trot?.1:-.02,post=trot?Math.max(0,Math.sin(h.phase*2))*.07:0,y=.73+h.bob*(run?1:.7)+post,back=Math.sin(lean)*.84;
 p.g.rotation.order='YXZ';p.g.rotation.set(lean,heading,0);p.g.position.set(x-Math.sin(heading)*(back+.04),y+(1-Math.cos(lean))*.84,z-Math.cos(heading)*(back+.04));
 p.legs.forEach((l,i)=>{const d=i?1:-1;l.rotation.set(-.78-(run?.18:0)-lean,0,d*.5);p.knees[i].rotation.set(1.12+(run?.2:0),0,-d*.34)});
 p.arms.forEach((a,i)=>{a.rotation.set(-.5-lean*.8+(run?Math.sin(h.phase)*.1:0),0,(i?-1:1)*.04);p.elbows[i].rotation.x=-.95})}
function unseat(p){p.g.rotation.x=0;p.knees.forEach(k=>k.rotation.z=0);p.legs.forEach(l=>l.rotation.z=0)}

let heading=0,speed=0,want=null,wasUp=false;
const walk0=walk2;walk2=(dx,dz)=>{if(mine&&!G.own){want={dx,dz};return}walk0(dx,dz)};
const view0=view;view=(dt,m)=>{view0(dt,m);
 if(mine){wasUp=true;hand.visible=false;mine.reins.visible=true;if(S.view===0){P.g.visible=false;cam.position.y+=.82+mine.bob}else seat(P,mine,heading,speed,S.x,S.z)}else if(wasUp){wasUp=false;unseat(P)}
 for(const o of G.others()){const e=others.get(String(o.id));if(!e)continue;const h=theirs.get(o.id);if(h){h.reins.visible=true;seat(e.p,h,h.g.rotation.y,h.v||0,h.g.position.x,h.g.position.z);e.up=true}else if(e.up){e.up=false;unseat(e.p)}}};
addEventListener('keydown',e=>{if(e.code==='KeyH'&&started&&!e.repeat&&e.target.tagName!=='INPUT')G.call();if(e.code==='KeyG'&&started&&e.target.tagName!=='INPUT')G.ride()});
el('button','🐎',()=>G.ride());
function el(t,h,f){const b=G.el(t,'',h,$('tools'));b.onclick=f;return b}
// حصان اللاعبين الباقين
const theirs=new Map();
// ===== الموت والمستشفى =====
G.die=why=>{dismount();S.x=HOSP.x-3;S.z=33;dismount(false);park();S.food=S.water=60;S.energy=60;px=S.x;pz=S.z;yaw=0;const f=$('fade');f.textContent=why+' · دا ينقلوك للمستشفى';f.style.opacity=1;setTimeout(()=>{f.style.opacity=0;say('🏥 طلعت من المستشفى بالسلامة، وأغراضك كلها وياك')},2500);save();hud(true)};
// ===== الوظائف =====
const JOBS={brick:'🧱 عامل بناء',deliver:'🛵 دليفري',fish:'🎣 صياد سمچ',clean:'🧹 عامل بلدية',water:'🏺 سقّا'};
const done=k=>(S.xp||{})[k]||0,level=k=>Math.min(5,1+Math.floor(done(k)/5));
function earn(k,base){const v=Math.round(base*(1+.15*(level(k)-1))/250)*250,l=level(k);S.money+=v;S.xp={...S.xp,[k]:done(k)+1};say(level(k)>l?'⭐ صعدت مستوى '+level(k)+' بشغل '+JOBS[k]:'عاشت إيدك! +'+fmt(v));return v}
const SPOTS=[['بيت أبو حسين',-22,-4],['موقع البنا',19,1],['الدلال',-19,10],['المستشفى',14,25],['مركز الشرطة',34,-1],['حي البيوت',-28,40],['شارع الرشيد',27,64],['المزارع',8,99],['ملوية سامراء',42,65]];
const beam=cyl(.35,.35,12,0xffd21f,0,6,0);beam.material=new THREE.MeshBasicMaterial({color:0xffd21f,transparent:true,opacity:.35,depthWrite:false});beam.castShadow=false;
let order=null,fishing=false,trash=[],bucket=false;
const clearTrash=()=>{trash.forEach(t=>scene.remove(t));trash=[]};
function brickPay(){earn('brick',4000)}
// ===== العقارات =====
const owner=id=>G.others().find(o=>o.props?.includes(id))?.name;
function house(){return HOUSE.slice(0,S.house).reduce((t,h)=>t+h.c,0)}
function estate(){const rows=[];for(const p of PROPS){const has=S.props?.[p.id]!=null,o=!has&&owner(p.id);
  rows.push([p.n+' · إيجاره '+fmt(p.rent)+' كل يوم',[has?['بيع ('+fmt(p.price*.75)+')',()=>{delete S.props[p.id];S.money+=p.price*.75;done_()}]:o?['ملك '+String(o).replace(/[<>&]/g,''),()=>{}]:['اشتري ('+fmt(p.price)+')',()=>{if(pay(p.price)){S.props={...S.props,[p.id]:S.clock};done_()}}]]])}
 if(S.farm){const v=45000+S.animals.reduce((t,a)=>t+ANIMALS[a.k].price/2,0);rows.push(['🌾 مزرعتك وحلالك',[['بيع ('+fmt(v)+')',()=>{S.money+=v;S.farm=false;S.fl=-1;S.plots=Array(9).fill(null);S.animals=[];done_()}]]])}
 if(S.house){const v=Math.round(house()*.75);rows.push(['🏠 بيتك',[['بيع ('+fmt(v)+')',()=>{S.money+=v;S.house=0;S.hl=-1;done_()}]]])}
 G.panel('🏦 مكتب العقار',rows)}
function done_(){save();hud(true);lots();estate()}
function stable(){G.panel('🐎 اسطبل الفرسان',Object.entries(HORSES).map(([k,h])=>{const has=S.horses?.includes(k);return[h.n+' · سرعته '+h.sp+'×',has?[[S.horse===k?'✅ مختار':'اختاره',()=>{dismount();S.horse=k;save();stable()}],['بيع ('+fmt(h.price*.6)+')',()=>{dismount();S.horses=S.horses.filter(x=>x!==k);if(S.horse===k)S.horse=S.horses[0];S.money+=h.price*.6;save();hud(true);stable()}]]:[['اشتري ('+fmt(h.price)+')',()=>{if(pay(h.price)){S.horses=[...(S.horses||[]),k];S.horse=k;save();hud(true);stable();say('مبروك الحصان! اضغط G أو 🐎 حتى تركبه')}}]]]}))}
function jobsPanel(){G.panel('💼 وظائفك (تگدر تشتغلها كلها)',[['🧱 عامل بناء: كدس الطابوق يمين السوق',[]],['🛵 دليفري: استلم من مطعم بغداد',[]],['🎣 صياد: ارمِ الصنارة عند الشط',[]],['🧹 بلدية: استلم من الحديقة',[]],['🏺 سقّا: ترس من النافورة وودّي للجايخانة',[]]].map(([t,b],i)=>{const k=Object.keys(JOBS)[i];return[t+' · مستوى '+level(k)+' (خلصت '+done(k)+')',b]}))}
el('button','💼',jobsPanel);
// ===== أزرار الفعل =====
const act0=actions;actions=()=>{const A=act0(),a=(label,fn,ok=true)=>A.unshift({label,fn,ok});
 const brick=A.find(x=>x.label.startsWith('سلّم الطابوكة'));if(brick){brick.label='سلّم الطابوكة ('+fmt(Math.round(4000*(1+.15*(level('brick')-1))/250)*250)+')';brick.fn=()=>{S.brick=false;brickPay()}}
 if(near(31,27.5,3)){if(!order)a('🛵 خذ طلب توصيل',()=>{const s=SPOTS[Math.random()*SPOTS.length|0];order={n:s[0],x:s[1],z:s[2],pay:1500+Math.hypot(s[1]-31,s[2]-27)*70};say('ودّي الطلب إلى '+order.n+' (العمود الأصفر)')});a('🍢 اشتري كباب ('+fmt(6000)+')',()=>{if(pay(6000)){put('كباب');say('الكباب بالحقيبة I')}},S.money>=6000)}
 if(order&&near(order.x,order.z,3))a('🛵 سلّم الطلب',()=>{earn('deliver',order.pay);order=null});
 if(S.z<-17)a('🥤 اشرب من الشط',()=>{S.water=Math.min(100,(S.water??100)+45);tone(190,.09,'sine',.07,95);say('شربت')});
 if(S.z<-17&&!fishing)a('🎣 ارمِ الصنارة',()=>{fishing=true;say('استنى السمچة...');const x=S.x;setTimeout(()=>{fishing=false;if(Math.abs(S.x-x)>3||S.z>-16)return say('تحركت وطارت السمچة');if(Math.random()<(S.bag['صنارة محترفة']?.92:.7)){put('سمچ');S.xp={...S.xp,fish:done('fish')+1};if(Math.random()<.1*level('fish'))put('سمچ');say('🐟 صدت سمچ! بيعه أو اطبخه مسگوف')}else say('فلتت، جرب مرة ثانية');save();hud(true)},6000)});
 if(!trash.length&&near(FX,FZ,6))a('🧹 استلم شغل البلدية',()=>{trash=Array.from({length:6},()=>{const x=6+Math.random()*60,z=[24,38,45,59,62][Math.random()*5|0]+Math.random();const b=ball(.3,0x333a2e,x,.25,z);ball(.12,0xffd21f,0,.6,0,b);return b});say('لمّ 6 أكياس زبل من الداون تاون')});
 const t=trash.find(t=>near(t.position.x,t.position.z,1.8));if(t)a('🧹 شيل الزبل',()=>{scene.remove(t);trash.splice(trash.indexOf(t),1);S.money+=750;if(!trash.length)earn('clean',4000);else say('+750 د.ع، باقي '+trash.length)});
 if(!bucket&&near(FX,FZ,4.5))a('🏺 ترس الجرّة',()=>{bucket=true;say('ودّي الماي للجايخانة (يسار السوق)')});
 if(bucket&&near(-15,-1,3))a('🏺 سلّم الماي',()=>{bucket=false;earn('water',3500)});
 if(near(SX,45,7))a('🐎 الاسطبل',stable);
 if(near(-19,8,3))a('🏦 مكتب العقار',estate);
 if(PROPS.some(p=>near(p.x,p.z-4,3.5)))a('🏦 شراء وبيع العقار',estate);
 return A};
G.dots.push([HOSP.x,31,'#d32f2f','🏥'],[SX,49,'#8a5a30','🐎'],[31,31,'#e67e22','🍢'],[FX,FZ,'#3f8fb5','⛲']);
// ===== لوك الفلوس =====
let why='بداية',known=null,queue=[],sent=0;
addEventListener('click',e=>{const b=e.target.closest?.('button');if(b)why=b.textContent.slice(0,60)},true);
const hook=typeof DISCORD_WEBHOOK==='string'&&DISCORD_WEBHOOK.startsWith('https://discord.com/api/webhooks/')?DISCORD_WEBHOOK:'';
setInterval(()=>{if(!started)return;
 for(const p of PROPS){const t=S.props?.[p.id];if(t!=null&&S.clock-t>=DAY){S.props[p.id]=S.clock;S.money+=p.rent;why='إيجار '+p.n;say('🏪 وصلك إيجار '+p.n+' +'+fmt(p.rent))}}
 G.X.props=Object.keys(S.props||{});
 if(known!==null&&S.money!==known&&hook){const d=S.money-known;queue.push((d>0?'🟢 +':'🔴 ')+fmt(d)+' | '+(S.name||'لاعب')+' | '+why+' | الرصيد '+fmt(S.money))}known=S.money;
 if(hook&&queue.length&&Date.now()-sent>5000){sent=Date.now();fetch(hook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:queue.splice(0,10).join('\n').slice(0,1900),allowed_mentions:{parse:[]}})}).catch(()=>{})}},1000);
// ===== الحركة =====
(function loop(now){const dt=Math.min((now-last)/1000||0,.1);last=now;const dx=S.x-px,dz=S.z-pz,d=Math.hypot(dx,dz);
 if(mine){const run=keys.ShiftLeft||keys.ShiftRight||G.sprint,in_=want;want=null;let goal=0;
  if(in_){const to=Math.atan2(in_.dx,in_.dz);let diff=Math.atan2(Math.sin(to-heading),Math.cos(to-heading));
   if(Math.abs(diff)>2.5&&speed>1)goal=0;else{const rate=speed>9?1.5:speed>3.5?2.4:3.4;heading+=Math.max(-rate*dt,Math.min(rate*dt,diff));goal=(run?6.5*HORSES[kind].sp:6.5)*(G.boost>Date.now()?1.25:1)*(Math.abs(diff)>1.4?.45:1)}}
  speed+=Math.max(-(in_?9:6)*dt,Math.min((run?4.5:3.5)*dt,goal-speed));
  if(speed>.05){const ox=S.x,oz=S.z;G.own=true;walk2(Math.sin(heading)*speed*dt,Math.cos(heading)*speed*dt);G.own=false;if(Math.hypot(S.x-ox,S.z-oz)<speed*dt*.35)speed*=.6}else speed=0;
  mine.g.rotation.y=heading;const before=mine.phase;gait(mine,dt,speed);mine.g.position.x=S.x;mine.g.position.z=S.z;
  // وقع الحوافر على الأرض
  if(speed>.6){const beat=speed>9?Math.PI*2/3:speed>3.5?Math.PI:Math.PI/2;if(Math.floor(mine.phase/beat)!==Math.floor(before/beat))tone(120+Math.random()*40,.045,'triangle',speed>9?.08:.05,55)}
  if(insideAny())dismount()}
 px=S.x;pz=S.z;
 if(free){const q=free.g.position,fx=S.x-q.x,fz=S.z-q.z,m=Math.hypot(fx,fz);let v=0;if(coming){if(m>2.2){v=11;q.x+=fx/m*v*dt;q.z+=fz/m*v*dt;free.g.rotation.y=Math.atan2(fx,fz);if((clop-=dt)<0){clop=.18;tone(160,.05,'square',.05,70)}}else{coming=false;say('وصل حصانك، اضغط E حتى تركب')}}gait(free,dt,v)}
 const seen=new Set();for(const o of G.others()){if(!HORSES[o.horse])continue;seen.add(o.id);let h=theirs.get(o.id);if(!h){h=horseModel(HORSES[o.horse].c,HORSES[o.horse].m);h.g.position.set(o.x,0,o.z);theirs.set(o.id,h)}const q=h.g.position,ox=o.x-q.x,oz=o.z-q.z,m=Math.hypot(ox,oz);q.x+=ox*Math.min(1,dt*8);q.z+=oz*Math.min(1,dt*8);if(m>.1)h.g.rotation.y=Math.atan2(ox,oz);h.v=(h.v||0)*.9+Math.min(16,m*8)*.1;gait(h,dt,h.v);h.g.position.x=q.x;h.g.position.z=q.z}
 for(const[id,h]of theirs)if(!seen.has(id)){scene.remove(h.g);theirs.delete(id)}
 beam.visible=!!order;if(order)beam.position.set(order.x,6,order.z);
 const t=now/1000;for(const p of drops){p.t=(p.t+dt*.8)%1;const r=p.t*1.9;p.m.position.set(FX+Math.cos(p.a)*r,2.2+p.t*2.2-p.t*p.t*3.8,FZ+Math.sin(p.a)*r)}
 for(const f of flags){const a=f.geo.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i)/f.w+.5;a.setZ(i,Math.sin(x*7-t*5)*.16*x)}a.needsUpdate=true}
 requestAnimationFrame(loop)})(performance.now());
})();
