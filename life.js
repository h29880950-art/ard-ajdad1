// المركز والمستشفى المفتوحين، زر E، الركض والقفز، الخريطة الكبيرة
const insideAny=()=>insideHouse()>=0||!!G.rooms?.some(r=>Math.abs(S.x-r.x)<r.w/2&&Math.abs(S.z-r.z)<r.d/2);
(()=>{
const P0={x:34,z:-8},H0={x:14,z:32.5};G.rooms=[{x:P0.x,z:P0.z,w:12,d:9},{x:H0.x,z:H0.z,w:14,d:9}];
const wallM=(x,z,w,d,h,c,y=0)=>{box(w,h,d,c,x,y+h/2,z);if(!y)wallBox(x,z,w,d)};
// غرفة: أربع حيطان بيها باب وشبابيك زجاج. side=1 الباب جهة الجنوب، -1 جهة الشمال
function room(r,h,c,trim,floor,side,title){const{x,z,w,d}=r,fz=z+side*d/2,bz=z-side*d/2,roof=[];
 box(w,.06,d,floor,x,.09,z);
 const glass=new THREE.MeshStandardMaterial({color:0x9fd4ee,transparent:true,opacity:.35,roughness:.1});
 function face(cx,cz,len,along){const seg=(o,l,y,hh)=>wallM(along?cx+o:cx,along?cz:cz+o,along?l:.3,along?.3:l,hh,c,y);
  const n=Math.max(1,Math.floor(len/3.4)),s=len/n;for(let i=0;i<n;i++){const o=-len/2+s*(i+.5);seg(o-s*.36,s*.28,0,h);seg(o+s*.36,s*.28,0,h);box(along?s*.44:.3,1.1,along?.3:s*.44,c,along?cx+o:cx,.55,along?cz:cz+o);box(along?s*.44:.3,h-2.6,along?.3:s*.44,c,along?cx+o:cx,2.6+(h-2.6)/2,along?cz:cz+o);const g=box(along?s*.44:.06,1.5,along?.06:s*.44,0xffffff,along?cx+o:cx,1.85,along?cz:cz+o);g.material=glass;g.castShadow=false;wallBox(along?cx+o:cx,along?cz:cz+o,along?s*.44:.3,along?.3:s*.44)}}
 face(x,bz,w,true);face(x-w/2,z,d,false);face(x+w/2,z,d,false);
 const side_=(w-3)/2;for(const k of[-1,1]){face(x+k*(1.5+side_/2),fz,side_,true)}
 wallM(x,fz,3,.3,h-2.8,c,2.8);for(const k of[-1,1])box(.18,2.8,.45,trim,x+k*1.5,1.4,fz);box(3.4,.18,1.4,trim,x,2.95,fz+side*.6);
 roof.push(box(w+.6,.3,d+.6,trim,x,h+.15,z));sign(title,x,h+1.1,fz+side*.1).scale.set(5,1.25,1);
 const lamp=new THREE.PointLight(0xfff2d8,.55,11);lamp.position.set(x,h-.5,z);scene.add(lamp);r.roof=roof}
const desk=(x,z,w=2)=>{box(w,.1,.9,0x6b4423,x,.95,z);box(w-.1,.85,.7,0x5a3b22,x,.48,z);box(.5,.35,.05,0x15151a,x,1.22,z);box(.1,.1,.1,0x15151a,x,1.04,z);wallBox(x,z,w,.9)};
const chair=(x,z,dir)=>{box(.55,.1,.55,0x2b2b30,x,.55,z);box(.55,.7,.1,0x2b2b30,x,.9,z-dir*.25);cyl(.05,.05,.5,0x55565c,x,.28,z)};
// ===== مركز الشرطة =====
const R=G.rooms[0];room(R,4.2,0xd9c7a0,0x23385c,0x8d9096,1,'👮 مديرية الشرطة');
desk(P0.x,P0.z+.6,3);chair(P0.x,P0.z-.3,1);person({shirt:0x55603a,pants:0x3d4429,head:'cap'}).g.position.set(P0.x-.9,0,P0.z-.2);
// مكتب الوزير
desk(P0.x+3.6,P0.z-2.6,2.4);chair(P0.x+3.6,P0.z-3.5,1);box(1.1,1.4,.7,0x44484f,P0.x+5.2,.7,P0.z-3.7);cyl(.14,.14,.06,0xd4a72c,P0.x+5.2,.95,P0.z-3.32).rotation.x=Math.PI/2;sign('مكتب الوزير',P0.x+3.6,2.9,P0.z-3.6).scale.set(2.4,.6,1);
// التوقيف
for(let i=0;i<=14;i++)cyl(.035,.035,3,0x3a3f46,P0.x-5.8+i*.25,1.5,P0.z-1.4);box(3.6,.1,.1,0x3a3f46,P0.x-4.05,3,P0.z-1.4);wallBox(P0.x-4.05,P0.z-1.4,3.6,.15);for(let i=0;i<=8;i++)cyl(.035,.035,3,0x3a3f46,P0.x-2.3,1.5,P0.z-4.2+i*.35);wallBox(P0.x-2.3,P0.z-2.8,.15,2.8);box(2,.4,.8,0x6b7076,P0.x-4.6,.4,P0.z-3.8);sign('التوقيف',P0.x-4.1,3.5,P0.z-1.3).scale.set(2,.5,1);
// رفوف السلاح
box(.3,2,2.6,0x5a3b22,P0.x+5.6,1,P0.z+1.4);for(let i=0;i<4;i++){box(.08,1.3,.1,0x2a2d33,P0.x+5.4,1.3,P0.z+.4+i*.65);box(.1,.4,.16,0x7a4a22,P0.x+5.38,.75,P0.z+.4+i*.65)}wallBox(P0.x+5.6,P0.z+1.4,.4,2.6);
// سيارة شرطة
const car=(x,z)=>{box(1.9,.6,3.8,0xf2f2f2,x,.75,z);box(1.92,.28,3.82,0x23385c,x,.72,z);box(1.7,.62,1.9,0x8fc0da,x,1.35,z-.2);box(1.75,.1,1.95,0xf2f2f2,x,1.7,z-.2);box(.6,.18,.3,0xd32f2f,x-.32,1.85,z-.2);box(.6,.18,.3,0x1565c0,x+.32,1.85,z-.2);for(const a of[-.95,.95])for(const b of[-1.25,1.25])cyl(.4,.4,.28,0x141414,x+a,.4,z+b,scene,16).rotation.z=Math.PI/2;wallBox(x,z,1.9,3.8)};
car(P0.x-9,P0.z+3);
// ===== المستشفى =====
const Q=G.rooms[1];room(Q,4.4,0xeef2f4,0xc62828,0xcfd8dc,-1,'🏥 المستشفى التعليمي');
for(const k of[-1,1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:G.crescent,toneMapped:false,side:THREE.DoubleSide}));m.position.set(H0.x+k*4.5,3.6,H0.z-4.7);scene.add(m)}
for(const dx of[-4.8,-2.4,2.4,4.8]){const x=H0.x+dx,z=H0.z+2.8;box(1.2,.35,2.4,0x9aa3ab,x,.5,z);box(1.15,.2,2.3,0xffffff,x,.75,z);box(.9,.18,.5,0xeef6ff,x,.93,z+.8);box(1.17,.08,1.3,0x3f8fb5,x,.9,z-.4);box(1.2,.9,.12,0x9aa3ab,x,.75,z+1.25);cyl(.03,.03,1.8,0xc0c6cc,x+.85,.9,z+.7);box(.22,.3,.1,0xbfe4f5,x+.85,1.8,z+.7);wallBox(x,z,1.2,2.4)}
desk(H0.x+4,H0.z-1.6,2.6);const doc=person({shirt:0xf6f6f6,pants:0x2d3a55,head:'hair'});doc.g.position.set(H0.x+4,0,H0.z-.6);doc.g.rotation.y=Math.PI;sign('الاستعلامات',H0.x+4,2.8,H0.z-1.6).scale.set(2.2,.55,1);
// ===== سكنات جديدة =====
const cop=SKINS.findIndex(k=>k.n==='شرطة');Object.assign(SKINS[cop],{capc:0x23385c,shirt:0x2f4470,pants:0x1c2233,shoe:0x0d0d0f});
for(const k of[{n:'شيخ العشيرة',robe:0xf1eee4,head:'white',bisht:0x3b2616},{n:'أفندي بغدادي',shirt:0xf4f1ea,coat:0x3a3f4b,pants:0x2e323c,tie:0x7c1f2b,head:'sidara',beard:false,shoe:0x140c08},{n:'زي كردي',shirt:0x8a7a5a,coat:0x6f6248,pants:0x6f6248,wide:true,sash:0x8f2430,head:'turban',tie:0x8a7a5a},{n:'أسود الرافدين',shirt:0x0a7a3d,pants:0xf2f2f2,short:true,num:true,head:'hair',shoe:0xf4f4f4},{n:'عباية عراقية',robe:0x1d1c22,head:'abaya'}]){const i=SKINS.push(k)-1,b=document.createElement('button');b.textContent=k.n;b.onclick=()=>{S.skin=i;dress();[...$('skins').children].forEach(e=>e.className=e===b?'sel':'');save()};if(S.skin===i)b.className='sel';$('skins').append(b)}
dress();
// ===== أزرار التفاعل الجديدة =====
const at=(x,z,d=2)=>near(x,z,d),act=actions;
actions=()=>{const A=act(),a=(label,fn,ok=true)=>A.unshift({label,fn,ok}),r=G.rank();
 if(G.mounted())A.push({label:'🐎 انزل من الحصان',fn:()=>G.ride(),ok:true});else{const f=G.free();if(f&&Math.hypot(S.x-f.g.position.x,S.z-f.g.position.z)<3)a('🐎 اركب الحصان',()=>G.mount())}
 if(at(P0.x,P0.z+1.8))a('👮 خدمات المركز',()=>G.police());
 if(at(P0.x+3.6,P0.z-1.4)&&r==='minister')a('🏛️ مكتب الوزير',()=>G.minister());
 if(at(P0.x+4.4,P0.z+1.4))a('🔫 محل السلاح',()=>G.armory());
 if(r&&at(P0.x,P0.z+1.8))a('📒 سجل المخالفات',()=>G.records());
 if(at(H0.x+4,H0.z-2.8,2.2))a('🩺 عالج جروحك ('+fmt(2000)+')',()=>{if(pay(2000)){G.heal();say('تعالجت، صحتك تمام')}},S.money>=2000);
 return A};
// ===== زر E =====
const css=document.createElement('style');css.textContent=`#use{position:fixed;left:50%;top:58%;transform:translateX(-50%);display:none;flex-direction:column;gap:4px;z-index:3;pointer-events:none;min-width:220px}
#use div{background:#14131add;color:#fff;border:1px solid #ffffff22;border-radius:8px;padding:6px 10px;font-size:14px;display:flex;gap:8px;align-items:center}#use div.on{border-color:#ffc933}#use b{background:#ffc933;color:#000;border-radius:5px;padding:0 8px;visibility:hidden}#use .on b{visibility:visible}#use .no{opacity:.55}#use small{color:#aaa;text-align:center}
@media(pointer:fine){#acts{display:none!important}}@media(pointer:coarse){#use{display:none!important}}
#bigmap{position:fixed;inset:0;z-index:8;background:#000c;display:none;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;padding:10px;overflow:auto;touch-action:auto}#bigmap canvas{max-height:92vh;max-width:96vw;border:2px solid #4a434f;border-radius:10px;cursor:crosshair}#bigmap .l{display:flex;flex-direction:column;gap:5px;max-height:92vh;overflow:auto}#bigmap button{background:#2d2833;border-color:#4a434f;font-size:13px;padding:7px 12px}`;document.head.append(css);
const box_=document.createElement('div');box_.id='use';document.body.append(box_);
let sel=0,key='';
const busy=()=>['shop','panel','inv','bigmap'].some(i=>{const e=$(i);return e&&e.style.display&&e.style.display!=='none'});
function prompt_(){const show=started&&acts.length&&!busy();box_.style.display=show?'flex':'none';if(!show)return;if(sel>=acts.length)sel=0;const k=sel+acts.map(a=>a.label+a.ok).join('|');if(k===key)return;key=k;
 box_.replaceChildren(...acts.map((a,i)=>{const d=document.createElement('div'),b=document.createElement('b'),t=document.createElement('span');b.textContent='E';t.textContent=a.label;d.className=(i===sel?'on ':'')+(a.ok?'':'no');d.append(b,t);return d}),...(acts.length>1?[Object.assign(document.createElement('small'),{textContent:'عجلة الماوس أو T للاختيار'})]:[]))}
setInterval(prompt_,100);
const cycle=n=>{if(acts.length)sel=(sel+n+acts.length)%acts.length;prompt_()};
addEventListener('wheel',e=>{if(!busy())cycle(Math.sign(e.deltaY))},{passive:true});
// ===== ركض وقفز =====
let jy=0,vy=0,px=S.x,pz=S.z,last=performance.now(),runOn=false;
const jump=()=>{if(started&&jy===0&&!G.mounted()){vy=4.6;jy=.001;audio();tone(150,.1,'sine',.05,90)}};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!started)return;
 if(e.code==='KeyE'&&!e.repeat&&!busy())run(sel);if(e.code==='KeyT')cycle(1);
 if(e.code==='Space'){e.preventDefault();if(!e.repeat&&!busy())jump()}
 if(e.code==='KeyM'&&!e.repeat)toggleMap();if(e.code==='Escape'){big.style.display='none';G.close?.()}});
const view0=view;view=(dt,m)=>{view0(dt,m);if(G.mounted()){P.legs.forEach((l,i)=>{l.rotation.x=-1.25;l.rotation.z=i?.32:-.32;P.knees[i].rotation.x=1.3});P.arms.forEach((a,i)=>{a.rotation.x=-.55;P.elbows[i].rotation.x=-.7})}if(jy>0){if(S.view===0)cam.position.y+=jy;else P.g.position.y+=jy}};
if(matchMedia('(pointer:coarse)').matches){const d=document.createElement('div');d.style.cssText='position:fixed;right:84px;bottom:200px;display:flex;flex-direction:column;gap:8px;z-index:3';document.body.append(d);for(const[t,f]of[['🦘',jump],['🏃',b=>{runOn=!runOn;b.style.background=runOn?'#1f6f78':''}],['📯',()=>G.call()],['🗺️',()=>toggleMap()]]){const b=document.createElement('button');b.textContent=t;b.style.cssText='width:52px;height:52px;border-radius:50%;font-size:20px;padding:0';b.onpointerdown=e=>{e.preventDefault();f(b)};d.append(b)}}
// ===== الخريطة الكبيرة =====
const PLACES=[['👮 مركز الشرطة',34,-1],['🛒 السوق',-8,0],['🏥 المستشفى',14,26],['🐎 الاسطبل',52,44],['🍢 مطعم بغداد',31,26],['⛲ الحديقة',20,45],['🏦 مكتب العقار',-19,9],['🏗️ موقع البنا',19,1],['🌾 المزارع',0,98],['🏠 حي البيوت',-28,40],['🏛️ زقورة أور',58,60]];
const big=document.createElement('div');big.id='bigmap';const cv_=document.createElement('canvas');cv_.width=900;cv_.height=1150;const side=document.createElement('div');side.className='l';big.append(cv_,side);document.body.append(big);
const X0=-74,Z0=-30,K=5.9,MX=x=>(x-X0)*K,MZ=z=>(z-Z0)*K;
let way=null;const beam=cyl(.3,.3,30,0xb04cff,0,15,0);beam.material=new THREE.MeshBasicMaterial({color:0xb04cff,transparent:true,opacity:.4,depthWrite:false});beam.castShadow=false;beam.visible=false;const dot=[0,-999,'#b04cff','📍'];G.dots.push(dot);
function setWay(x,z,n){way=x===null?null:{x,z,n};beam.visible=!!way;if(way){beam.position.set(x,15,z);dot[0]=x;dot[1]=z;say('📍 تحدد: '+n)}else dot[1]=-999;draw()}
function draw(){const g=cv_.getContext('2d');g.fillStyle='#2b2d31';g.fillRect(0,0,900,1150);g.fillStyle='#1f4f6b';g.fillRect(0,MZ(-28),900,8*K);
 g.fillStyle='#8b9097';for(const[x,z,w,h]of[[-30,.5,60,3],[-1.5,-18,3,176],[-70,19.3,140,3.4],[-70,39,140,2],[-70,57,140,2],[-70,96,140,2.4],[-70,114,140,2.4],[-70,132,140,2.4]])g.fillRect(MX(x),MZ(z),w*K,h*K);
 g.fillStyle='#3f6b3a';FARMS.forEach(F=>g.fillRect(MX(F.x-1.5),MZ(F.z-1.5),18*K,9.5*K));g.fillRect(MX(7),MZ(43.7),26*K,11*K);g.fillStyle='#777b83';for(const w of walls)if(!w.on||w.on())g.fillRect(MX(w.x0),MZ(w.z0),(w.x1-w.x0)*K,(w.z1-w.z0)*K);
 g.textAlign='center';g.textBaseline='middle';const tag=(x,z,t,c='#fff',s=19)=>{g.font='bold '+s+'px Tahoma';g.lineWidth=5;g.strokeStyle='#000';g.strokeText(t,MX(x),MZ(z));g.fillStyle=c;g.fillText(t,MX(x),MZ(z))};
 for(const[n,x,z]of PLACES)tag(x,z,n);
 if(S.farm)tag(FARMS[S.fl].mx,FARMS[S.fl].mz,'🌾 مزرعتي','#5dff9b');if(S.house)tag(HOUSES[S.hl].x,HOUSES[S.hl].z,'🏠 بيتي','#5dff9b');for(const o of G.others())tag(o.x,o.z,'👤 '+(o.name||'لاعب'),'#7fc8ff',16);const f=G.free();if(f)tag(f.g.position.x,f.g.position.z,'🐎 حصاني','#ffd36b',16);
 if(way){g.strokeStyle='#b04cff';g.lineWidth=4;g.setLineDash([12,9]);g.beginPath();g.moveTo(MX(S.x),MZ(S.z));g.lineTo(MX(way.x),MZ(way.z));g.stroke();g.setLineDash([]);tag(way.x,way.z-4,'📍','#b04cff',30)}
 g.save();g.translate(MX(S.x),MZ(S.z));g.rotate(-yaw);g.fillStyle='#ff6a00';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(0,-17);g.lineTo(11,12);g.lineTo(0,6);g.lineTo(-11,12);g.closePath();g.fill();g.stroke();g.restore()}
const btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;side.append(b)};
for(const[n,x,z]of PLACES)btn(n,()=>setWay(x,z,n));btn('🏠 بيتي',()=>S.house?setWay(HOUSES[S.hl].x,HOUSES[S.hl].z-3,'بيتي'):say('ما عندك بيت'));btn('🌾 مزرعتي',()=>S.farm?setWay(FARMS[S.fl].mx,FARMS[S.fl].mz,'مزرعتي'):say('ما عندك مزرعة'));btn('❌ امسح العلامة',()=>setWay(null));btn('سد الخريطة (M)',()=>big.style.display='none');
cv_.onclick=e=>{const r=cv_.getBoundingClientRect();setWay((e.clientX-r.left)*900/r.width/K+X0,(e.clientY-r.top)*1150/r.height/K+Z0,'مكان على الخريطة')};
function toggleMap(){const open_=big.style.display!=='flex';big.style.display=open_?'flex':'none';if(open_){document.exitPointerLock?.();for(const k in keys)keys[k]=0;draw()}}
G.map=toggleMap;
(function loop(now){const dt=Math.min((now-last)/1000||0,.1);last=now;const dx=S.x-px,dz=S.z-pz,d=Math.hypot(dx,dz),shift=keys.ShiftLeft||keys.ShiftRight||runOn;
 if(shift&&!G.mounted()&&d>.001&&d<1&&S.energy>5){walk2(dx*.7,dz*.7);S.energy=Math.max(0,S.energy-dt*.5)}px=S.x;pz=S.z;
 if(jy>0){vy-=13*dt;jy+=vy*dt;if(jy<=0){jy=0;vy=0}}
 for(const b of beasts){if(b.go){b.w+=dt*7}const k=b.go?Math.sin(b.w)*.5:0;b.legs?.forEach((l,i)=>l.rotation.x=(i===1||i===2)?-k:k)}
 for(const r of G.rooms){const inside=Math.abs(S.x-r.x)<r.w/2+.3&&Math.abs(S.z-r.z)<r.d/2+.3;r.roof.forEach(m=>m.visible=!(inside&&S.view>0))}
 if(way&&near(way.x,way.z,3)){say('وصلت ✅');setWay(null)}
 requestAnimationFrame(loop)})(performance.now());
})();
