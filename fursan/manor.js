// الإقطاعية (بفكرة Manor Lords): تبني من فوگ، أهالي يشتغلون وينقلون، خزين وأكل ورضا وضريبة
const BUILDS={
 hall:{n:'ديوان الإقطاعية',ic:'🏛️',gold:1200,wood:10,r:7,time:40,d:'مركز أرضك والمخزن. تبني حواليه'},
 house:{n:'بيت أهالي',ic:'🏠',gold:120,wood:8,brick:4,r:4.6,time:22,d:'يسكن ٣ أشخاص'},
 farm:{n:'مزرعة حنطة',ic:'🌾',gold:80,wood:4,r:6.8,time:14,jobs:2,out:'wheat',d:'تنزرع بالربيع وتنحصد بالصيف والخريف'},
 woodcutter:{n:'حطّابين',ic:'🪓',gold:150,brick:2,r:4.4,time:18,jobs:2,out:'wood',d:'يجيبون حطب'},
 kiln:{n:'معمل طابوق',ic:'🧱',gold:200,wood:6,r:5,time:22,jobs:2,out:'brick',d:'يعملون طابوق'},
 bakery:{n:'فرن',ic:'🍞',gold:300,wood:8,brick:8,r:4.8,time:28,jobs:1,out:'bread',d:'كل حنطة تصير خبزتين'},
 well:{n:'بير ماي',ic:'💧',gold:80,brick:6,r:2.4,time:10,d:'يزيد رضا الأهالي'},
 market:{n:'دكان',ic:'⚖️',gold:250,wood:10,r:3.8,time:18,jobs:1,out:'gold',d:'يبيع الفائض ويدخّل فلوس'},
 barracks:{n:'ثكنة',ic:'⚔️',gold:800,wood:14,brick:14,r:6.8,time:45,d:'تجنّد بأرضك ويزيد حد الجيش ٤'}};
const MRAD=58,STORE_N={wheat:'🌾 حنطة',wood:'🪵 حطب',brick:'🧱 طابوق',bread:'🍞 خبز'};
let BUILD=null,villagers=[],mT=0,arriveT=0,eatT=0,starve=0;
const manor=()=>S.manor;
const newManor=(x,z)=>({x,z,b:[],store:{wheat:6,wood:0,brick:0,bread:8},gold:0,pop:0,mood:60});

// نلتقط قطع البناء الجاهزة بمجموعة وحدة نگدر نحركها وندوّرها
function capture(fn){const n=scene.children.length,w=walls.length,s=SPOTS.length,ch=CHIM.length;fn();const g=new THREE.Group();for(const o of scene.children.slice(n))g.add(o);walls.length=w;SPOTS.length=s;g.userData.chim=CHIM.splice(ch);scene.add(g);return g}
const soilMat=()=>mat(0x6a4a30,'dirt');
function makeBuilding(t){return capture(()=>{
 if(t==='hall'){house(0,0,9,7,1,'brick');flag(-5.4,3,0,0x8a1f1f);flag(5.4,3,0,0x8a1f1f);for(const s of[-1,1]){box(.7,.6,.7,0x9a7448,s*3.2,.3,4.6,scene,'wood');cyl(.32,.32,.8,0x8a6440,s*4,.4,4.5,scene,'wood',14)}flags.all.splice(-2)}
 else if(t==='house')house(0,0,5.4,4.2,1,'mud');
 else if(t==='woodcutter'){hut(0,-.6);for(let i=0;i<9;i++){const l=cyl(.17,.17,2.2,0x6b4a2a,3.1,.18+(i/3|0)*.3,-1+(i%3)*.36+(i/3|0)*.18,scene,'bark',8);l.rotation.z=Math.PI/2}cyl(.45,.5,.55,0x7a5a38,1.6,.27,2,scene,'bark')}
 else if(t==='kiln'){box(2.4,.25,1.6,0x8a5a34,1.6,.12,.8,scene,'mud');for(let i=0;i<20;i++)box(.42,.17,.22,0xb4683a,1+(i%4)*.46,.34+(i/8|0)*.18,.4+((i/4|0)%2)*.3,scene,'brick');cyl(1.1,1.5,2.2,0x9a6a44,-1.8,1.1,-.6,scene,'brick');cyl(.5,.6,1.2,0x7a5034,-1.8,2.8,-.6,scene,'brick');add(new THREE.ConeGeometry(.35,.6,8),new THREE.MeshBasicMaterial({color:0xff7a1a}),-1.8,.45,.85)}
 else if(t==='bakery'){house(-.8,-.3,4.8,4,1,'brick');const o=add(new THREE.SphereGeometry(1.1,16,10,0,6.3,0,1.57),mat(0xb08a66,'mud'),3,.5,.4);box(2.2,.5,2.2,0x8a8072,3,.25,.4,scene,'stone');add(new THREE.BoxGeometry(.6,.45,.1),new THREE.MeshBasicMaterial({color:0xff6a1a}),3,.75,1.45)}
 else if(t==='well'){well(0,0)}
 else if(t==='market')stall(0,0,0xc0392b);
 else if(t==='barracks'){house(0,-1,10,5,1,'mud');for(let i=0;i<6;i++)cyl(.04,.04,2.4,0x5a3a20,-4+i*.35,1.2,3.6,scene,'wood',6);box(2.4,.12,.12,0x5a3a20,-3.1,1.4,3.6,scene,'wood');for(const x of[2.4,4]){cyl(.08,.08,1.7,0x5a3a20,x,.85,3.6);box(1,.16,.16,0x5a3a20,x,1.35,3.6,scene,'wood');add(new THREE.SphereGeometry(.2,10,8),mat(0xb89a68,'cloth'),x,1.82,3.6)}flag(5.6,-1,0,0x1f3f7a);flags.all.pop()}
 else if(t==='farm'){box(11,.08,9,0x6a4a30,0,.04,0,scene,'dirt');for(let i=-4;i<=4;i++)box(10.4,.1,.3,0x5a3a24,0,.1,i,scene,'dirt');
  for(const s of[-1,1]){for(let i=-5.5;i<=5.5;i+=1.83){cyl(.07,.08,1,0x6b4a2a,i,.5,s*4.6,scene,'wood',6)}for(const y of[.45,.8])box(11,.08,.06,0x6b4a2a,0,y,s*4.6,scene,'wood')}for(const y of[.45,.8])box(.06,.08,9.2,0x6b4a2a,-5.6,y,0,scene,'wood')}})}
// حنطة المزرعة: تكبر وتصفرّ حسب الموسم
let wheatGeo=null;const cropMat=()=>FLORA.wheat;
function addCrop(g){if(!wheatGeo){wheatGeo=new THREE.PlaneGeometry(.75,1);wheatGeo.translate(0,.5,0)}const I=new THREE.InstancedMesh(wheatGeo,cropMat(),150),O=new THREE.Object3D();for(let i=0;i<150;i++){O.position.set(-4.8+(i%25)*.4+rand(-.15,.15),.08,-3.6+(i/25|0)*1.45+rand(-.3,.3));O.rotation.y=rand(0,3);O.updateMatrix();I.setMatrixAt(i,O.matrix)}I.castShadow=false;g.add(I);g.userData.crop=I}
// نشيل الشجر والصخر من مكان البناء
function clearGround(x,z,r){const m=new THREE.Matrix4(),p=new THREE.Vector3();for(const o of scene.children){if(!o.isInstancedMesh||o===grassField.mesh||grassField.meshes().includes(o))continue;let ch=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);p.setFromMatrixPosition(m);if(Math.abs(p.x-x)<r&&Math.abs(p.z-z)<r){m.makeScale(0,0,0).setPosition(p.x,-20,p.z);o.setMatrixAt(i,m);ch=true}}if(ch)o.instanceMatrix.needsUpdate=true}
 for(let i=walls.length-1;i>=0;i--){const w=walls[i];if(w.x1-w.x0<.7&&Math.abs((w.x0+w.x1)/2-x)<r&&Math.abs((w.z0+w.z1)/2-z)<r)walls.splice(i,1)}}
function baseY(b){const r=BUILDS[b.t].r*.62;let lo=1e9,hi=-1e9;for(const a of[-r,0,r])for(const c of[-r,0,r]){const h=HT(b.x+a,b.z+c);lo=Math.min(lo,h);hi=Math.max(hi,h)}return[hi,lo]}
function spawnBuilding(b){const g=makeBuilding(b.t),[hi,lo]=baseY(b),r=BUILDS[b.t].r;g.position.set(b.x,hi,b.z);g.rotation.y=b.r||0;
 if(hi-lo>.15&&b.t!=='farm'){const f=add(boxGeo(r*1.25,hi-lo+.5,r*1.1),mat(0x8a8072,'stone'),0,-(hi-lo+.5)/2+.02,0,g)}
 if(b.t==='farm'){g.position.y=(hi+lo)/2+.12;addCrop(g)}
 // سقالة وقت البناء
 const sc=new THREE.Group();for(const x of[-r*.62,r*.62])for(const z of[-r*.55,r*.55])add(new THREE.CylinderGeometry(.08,.08,3.4,6),mat(0x8a6a44,'wood'),x,1.7,z,sc);for(const y of[1.4,3.2])for(const z of[-r*.55,r*.55])add(boxGeo(r*1.3,.1,.14),mat(0x8a6a44,'wood'),0,y,z,sc);g.add(sc);
 const obj={g,sc,walls:[]};clearGround(b.x,b.z,r);if(!['farm','market'].includes(b.t)){const h=r*(b.t==='well'?.4:.5);wallAt(b.x,b.z,h*2,h*1.7);obj.walls.push(walls[walls.length-1])}
 setProgress(obj,b);return obj}
function setProgress(o,b){const p=b.p;o.sc.visible=p<1;for(const c of o.g.children)if(c!==o.sc)c.visible=p>=1||c===o.g.userData.crop?p>=1:true;o.g.scale.y=p>=1?1:.18+.82*p}
const objs=new Map(); // مبانيّ
function loadManor(){if(!S.manor)return;for(const b of S.manor.b)if(BUILDS[b.t]&&!objs.has(b))objs.set(b,spawnBuilding(b))}
const has_=t=>S.manor?S.manor.b.filter(b=>b.t===t&&b.p>=1).length:0;
const popCap=()=>has_('house')*3,doorOf=b=>{const d=BUILDS[b.t].r*.72+.6,a=b.r||0;return{x:b.x+Math.sin(a)*d,z:b.z+Math.cos(a)*d}};
function manorLimit(){return has_('barracks')*4}

// ===== الأهالي =====
const VLOOK=i=>i%3===2?{m:'f06',female:true,tint:[0x8a7a9a,0xb08a6a,0x8a9a70,0x9a5a4a][i%4]}:{m:'m07',outfit:i%2?'peasant':'peasant2'};
function jobList(){const L=[];for(const b of S.manor.b)if(b.p>=1&&BUILDS[b.t].jobs)for(let i=0;i<BUILDS[b.t].jobs;i++)L.push(b);return L}
function syncVillagers(){const M=S.manor,hall=M.b.find(b=>b.t==='hall'&&b.p>=1);if(!hall){return}
 while(villagers.length<M.pop){const d=doorOf(hall),i=villagers.length;villagers.push({i,x:d.x+rand(-2,2),z:d.z+rand(0,3),h:0,c:null,state:'idle',t:rand(0,3),to:null,carry:false,work:null,sp:0})}
 while(villagers.length>M.pop){const v=villagers.pop();if(v.c)removeChar(v.c)}
 const jobs=jobList(),building=M.b.find(b=>b.p<1);villagers.forEach((v,i)=>{const want=building&&i<3?building:jobs[i-(building?3:0)]||null;if(v.job!==want){v.job=want;v.state='idle';v.t=0;v.carry=false;v.work=null}})}
function walk(v,to,dt,sp){const dx=to.x-v.x,dz=to.z-v.z,d=Math.hypot(dx,dz);if(d<1){v.sp=0;v.stuck=0;return true}v.sp=sp;const ox=v.x,oz=v.z;v.h=Math.atan2(dx,dz);v.x+=dx/d*sp*dt;v.z+=dz/d*sp*dt;collide(v,.35);
 if(Math.hypot(v.x-ox,v.z-oz)<sp*dt*.4){v.stuck=(v.stuck||0)+dt;v.x+=Math.cos(v.h)*sp*dt;v.z-=Math.sin(v.h)*sp*dt;collide(v,.35);if(v.stuck>2.5){v.x=to.x;v.z=to.z}}return false}
const WORKANIM={farm:'harvest',woodcutter:'chop',kiln:'brick',bakery:'bake',market:'bake'};
function stepVillager(v,dt){const M=S.manor,hall=M.b.find(b=>b.t==='hall');v.sp=0;v.work=null;v.t-=dt;
 if(!v.job){if(v.state!=='stroll'){if(v.t<0){v.to={x:M.x+rand(-14,14),z:M.z+rand(-12,14)};v.state='stroll'}}else if(walk(v,v.to,dt,1.1)||v.t<-20){v.state='idle';v.t=rand(2,6)}return}
 const b=v.job,site={x:b.x+Math.sin(v.i*2.3)*(b.t==='farm'?3.5:BUILDS[b.t].r*.75),z:b.z+Math.cos(v.i*2.3)*(b.t==='farm'?2.6:BUILDS[b.t].r*.75)};
 if(b.p<1){if(walk(v,site,dt,1.8)){v.work='forge';v.h=Math.atan2(b.x-v.x,b.z-v.z);b.p=Math.min(1,b.p+dt/BUILDS[b.t].time*.6);built(b)}return}
 if(v.state==='idle'){if(walk(v,site,dt,1.45)){v.state='work';v.t=rand(9,13)}}
 else if(v.state==='work'){v.work=WORKANIM[b.t];v.h=Math.atan2(b.x-v.x,b.z-v.z);
  if(b.t==='farm'&&(season()===3||season()===0)){v.work='brick'} // يحرث ويزرع
  if(v.t<0){const got=produce(b);if(got){v.load=got;v.state='carry';v.carry=true}else{v.t=rand(6,10)}}}
 else{if(walk(v,doorOf(hall),dt,1.25)){const[k,n]=v.load;if(k==='gold')M.gold+=n;else M.store[k]=(M.store[k]||0)+n;v.state='idle';v.carry=false}}}
function produce(b){const s=S.manor.store,q=season();
 if(b.t==='farm')return q===1?['wheat',4]:q===2?['wheat',3]:null;
 if(b.t==='woodcutter')return['wood',2];if(b.t==='kiln')return['brick',q===3?1:2];
 if(b.t==='bakery'){if((s.wheat||0)<2)return null;s.wheat-=2;return['bread',4]}
 if(b.t==='market'){const k=['wood','brick','wheat'].find(k=>(s[k]||0)>30);if(!k)return null;s[k]-=6;return['gold',Math.round(6*GOODS[k].price*.7)]}return null}
function built(b){const o=objs.get(b);if(o)setProgress(o,b);if(b.p>=1){say('✅ اكتمل: '+BUILDS[b.t].n);ring(520,.4,.1);noise(300,.2,.4);save()}}
function stepManor(dt){const M=S.manor;if(!M)return;if(!objs.size||M.b.some(b=>!objs.has(b)))loadManor();
 // البناء حتى بدون أهالي (بنّائين بالأجرة)
 for(const b of M.b)if(b.p<1){b.p=Math.min(1,b.p+dt/BUILDS[b.t].time*.55);built(b);const o=objs.get(b);if(o)setProgress(o,b);if(Math.random()<dt*2&&dist(b,me)<40)noise(rand(400,900),.07,.12,4)}
 const food=(M.store.bread||0)+(M.store.wheat||0);
 M.mood=clamp(45+(M.store.bread>0?18:0)+(food>M.pop*2?10:0)+(has_('well')?12:0)+(has_('market')?10:0)+(has_('barracks')?5:0)-starve*15-Math.max(0,M.pop-popCap())*6,5,100);
 if((arriveT+=dt)>14){arriveT=0;if(M.pop<popCap()&&food>0&&M.mood>=45&&has_('hall')){M.pop++;say('👨‍👩‍👧 وصل ساكن جديد لإقطاعيتك ('+M.pop+')')}else if(M.mood<25&&M.pop>0){M.pop--;say('💔 ساكن ترك الأرض')}}
 if((eatT+=dt)>75){eatT=0;let need=M.pop;for(const k of['bread','wheat']){const n=Math.min(need,M.store[k]||0);M.store[k]-=n;need-=n}starve=need>0?Math.min(3,starve+1):0;if(need>0)say('⚠️ أهالي إقطاعيتك جوعانين');save()}
 if((mT-=dt)<0){mT=.5;syncVillagers()}
 for(const v of villagers){stepVillager(v,dt);const near_=Math.hypot(v.x-me.x,v.z-me.z)<85||BUILD;
  if(!near_){if(v.c){removeChar(v.c);v.c=null}continue}if(!v.c)v.c=makeChar(VLOOK(v.i));
  equip(v.c,v.carry?{weapon:'fist',tool:v.load[0]==='wheat'||v.load[0]==='bread'?'sack':'crate'}:v.work?{weapon:'fist',tool:{harvest:'sickle',chop:'axe',forge:'hammer'}[v.work]}:{weapon:'fist'});
  v.c.g.position.set(v.x,HT(v.x,v.z),v.z);v.c.g.rotation.y=v.h;animate(v.c,dt,{speed:v.sp,stroll:!v.job,work:v.work,wp:(performance.now()/3200+v.i*.3)%1,carry:v.carry,fwd:1})}
 const crop=[[.45,.6],[1.15,1],[.85,.9],[.08,.5]][season()];for(const[b,o]of objs)if(o.g.userData.crop){o.g.userData.crop.scale.y=crop[0];o.g.userData.crop.visible=b.p>=1&&season()!==3}}
function manorDay(){const M=S.manor;if(!M||!M.pop)return;const t=Math.round(M.pop*9*M.mood/100);M.gold+=t;say('🏛️ ضريبة إقطاعيتك: +'+t)}

// ===== لوحة الديوان =====
function manorPanel(){const M=S.manor,s=M.store;
 const rows=[['👨‍👩‍👧 الأهالي '+M.pop+' / '+popCap(),[],'رضاهم '+Math.round(M.mood)+'% · يشتغلون '+Math.min(M.pop,jobList().length)+' من '+jobList().length+' شغلة'],
  ['💰 خزنة الإقطاعية: '+fmt(M.gold),[['اسحب',()=>{S.gold+=M.gold;M.gold=0;SFX.coin();manorPanel()},!M.gold]]],
  ...Object.entries(STORE_N).map(([k,n])=>[n+' × '+(s[k]||0),[['خذ ٥',()=>{const q=Math.min(5,s[k]||0,k==='bread'?99:BAGMAX()-bagCount());if(q<=0)return say('ماكو مجال أو ماكو خزين');s[k]-=q;if(k==='bread')S.bread=(S.bread||0)+q;else bag(k,q);manorPanel()},!s[k]],['خزّن من خرجك',()=>{const q=k==='bread'?S.bread||0:S.bag[k]||0;if(!q)return;s[k]=(s[k]||0)+q;if(k==='bread')S.bread=0;else bag(k,-q);manorPanel()},!(k==='bread'?S.bread:S.bag[k])]]]),
  ['🔨 ابني وطوّر أرضك',[['افتح البناء (B)',()=>{closeUI();openBuild()}]]],
  ...(has_('barracks')?troopRows(['spear','archer','sword','knight']):[])];
 panel('🏛️ إقطاعية '+S.name,rows)}

// ===== وضع البناء: كاميرا من فوگ =====
const ghostOk=new THREE.MeshBasicMaterial({color:0x58e06a,transparent:true,opacity:.45,depthWrite:false}),ghostNo=new THREE.MeshBasicMaterial({color:0xe0463a,transparent:true,opacity:.45,depthWrite:false});
const zone=new THREE.Mesh(new THREE.RingGeometry(MRAD-.7,MRAD,96),new THREE.MeshBasicMaterial({color:0xf2cd72,transparent:true,opacity:.7,depthTest:false,side:THREE.DoubleSide}));zone.rotation.x=-Math.PI/2;zone.visible=false;scene.add(zone);
const costOf=t=>{const B=BUILDS[t];return{gold:B.gold,wood:B.wood||0,brick:B.brick||0}};
const haveMat=k=>(S.manor?.store[k]||0)+(S.bag[k]||0);
const afford=t=>{const c=costOf(t);return S.gold+(S.manor?.gold||0)>=c.gold&&haveMat('wood')>=c.wood&&haveMat('brick')>=c.brick};
function payBuild(t){const c=costOf(t),M=S.manor;const fg=Math.min(c.gold,M.gold);M.gold-=fg;S.gold-=c.gold-fg;for(const k of['wood','brick']){const f=Math.min(c[k],M.store[k]||0);M.store[k]-=f;if(c[k]-f)bag(k,-(c[k]-f))}}
function why(t,x,z){const r=BUILDS[t].r;if(Math.abs(x)>W-12||Math.abs(z)>W-12)return'برا الخريطة';if(Math.abs(z-RIVER.z)<RIVER.w/2+r+2)return'قريب من النهر';
 if(CITIES.some(c=>Math.abs(x-c.x)<48+r&&Math.abs(z-c.z)<48+r)||CASTLES.some(c=>Math.abs(x-c.x)<30+r&&Math.abs(z-c.z)<30+r)||VILLAGES.some(c=>Math.hypot(x-c.x,z-c.z)<28+r))return'قريب من مدينة أو قرية';
 if(CAMPS.some(c=>Math.hypot(x-c.x,z-c.z)<30))return'قريب من قطاع الطرق';if(ROADS.some(q=>segD(x,z,q)<r*.7+2))return'على الطريق';
 const[hi,lo]=baseY({t,x,z});if(hi-lo>2.4)return'الأرض وعرة';
 if(t!=='hall'){if(!S.manor?.b.some(b=>b.t==='hall'))return'ابني الديوان أول';if(Math.hypot(x-S.manor.x,z-S.manor.z)>MRAD-r)return'برا حدود إقطاعيتك'}else if(S.manor?.b.length)return'عندك ديوان';
 if(S.manor?.b.some(b=>Math.hypot(x-b.x,z-b.z)<(r+BUILDS[b.t].r)*.92))return'متداخل ويه بناية';return''}
function setGhost(t){if(BUILD.ghost){scene.remove(BUILD.ghost)}BUILD.t=t;const g=makeBuilding(t);g.traverse(o=>{if(o.isMesh){o.material=ghostOk;o.castShadow=false;o.receiveShadow=false}});if(t==='hall')flags.all.length=Math.min(flags.all.length,BUILD.nflags);BUILD.ghost=g;buildBar()}
function openBuild(){if(!started||!alive(me))return;if(BUILD)return closeBuild();if(me.horse)return say('انزل من الحصان أول');closeUI();document.exitPointerLock?.();for(const k in keys)keys[k]=false;blocking=false;endJob();
 const M=S.manor,c=M?.b.length?{x:M.x,z:M.z}:{x:me.x,z:me.z};BUILD={x:c.x,z:c.z,zoom:44,ang:0,rot:0,mx:innerWidth/2,my:innerHeight*.45,nflags:(flags.all||[]).length};$('buildbar').style.display='flex';document.body.classList.add('building');setGhost(M?.b.length?'house':'hall')}
function closeBuild(){if(!BUILD)return;scene.remove(BUILD.ghost);BUILD=null;zone.visible=false;$('buildbar').style.display='none';document.body.classList.remove('building')}
function buildBar(){const bar=$('buildbar');bar.innerHTML='';const info=el('div','binfo',undefined,bar);info.id='binfo';const list=el('div','cards',undefined,bar),first=!S.manor?.b.length;
 for(const[t,B]of Object.entries(BUILDS)){if(first!==(t==='hall'))continue;const c=costOf(t),b=el('button',(t===BUILD.t?'on':'')+(afford(t)?'':' poor'),undefined,list);el('b',null,B.ic+' '+B.n,b);el('small',null,'💰'+c.gold+(c.wood?' · 🪵'+c.wood:'')+(c.brick?' · 🧱'+c.brick:''),b);el('small','d',B.d,b);b.onclick=()=>setGhost(t)}
 const side=el('div','bbtns',undefined,bar);el('button',null,'⟳ دوّر (R)',side).onclick=()=>BUILD.rot+=Math.PI/4;el('button',null,'✖ خروج (B)',side).onclick=closeBuild}
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function groundAt(mx,my){ndc.set(mx/innerWidth*2-1,-(my/innerHeight)*2+1);ray.setFromCamera(ndc,cam);const o=ray.ray.origin,d=ray.ray.direction;let t=0;for(let i=0;i<600;i++){t+=.6;const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(y<=HT(x,z))return{x,z}}return null}
function buildCam(dt){const B=BUILD,sp=B.zoom*.9*dt,f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.my,r=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+touch.mx;B.ang+=((keys.KeyQ?1:0)-(keys.KeyE?1:0))*dt*1.6;
 B.x=clamp(B.x+(Math.sin(B.ang)*f-Math.cos(B.ang)*r)*sp,-W,W);B.z=clamp(B.z+(Math.cos(B.ang)*f+Math.sin(B.ang)*r)*sp,-W,W);const y=HT(B.x,B.z);
 cam.position.set(B.x-Math.sin(B.ang)*B.zoom*.7,y+B.zoom*.85,B.z-Math.cos(B.ang)*B.zoom*.7);cam.lookAt(B.x,y,B.z);if(cam.fov!==50){cam.fov=50;cam.updateProjectionMatrix()}cam.updateMatrixWorld();window.cineFocus={x:B.x,z:B.z};
 const p=groundAt(B.mx,B.my);if(p){const q={x:Math.round(p.x*2)/2,z:Math.round(p.z*2)/2,t:B.t},[hi,lo]=baseY(q);B.at=q;B.err=why(B.t,q.x,q.z)||(afford(B.t)?'':'ما تكفي المواد أو الفلوس');B.ghost.position.set(q.x,B.t==='farm'?(hi+lo)/2+.15:hi,q.z);B.ghost.rotation.y=B.rot;const m=B.err?ghostNo:ghostOk;B.ghost.traverse(o=>{if(o.isMesh)o.material=m});
  const tx=(B.err?'⛔ '+B.err:'✅ دوس حتى تبني')+' · خشبك '+haveMat('wood')+' · طابوقك '+haveMat('brick')+' · فلوسك '+Math.round(S.gold+(S.manor?.gold||0));const e=$('binfo');if(e&&e.textContent!==tx)e.textContent=tx}
 const M=S.manor;zone.visible=!!M?.b.length;if(M)zone.position.set(M.x,HT(M.x,M.z)+.6,M.z)}
function place(){const B=BUILD;if(!B?.at)return;if(B.err)return say('⛔ '+B.err);const{x,z}=B.at,t=B.t;if(t==='hall'&&!S.manor?.b.length){const old=S.manor;S.manor=newManor(x,z);if(old)Object.assign(S.manor.store,old.store)}
 payBuild(t);const b={t,x,z,r:B.rot,p:0};S.manor.b.push(b);objs.set(b,spawnBuilding(b));noise(200,.25,.5);ring(300,.2,.08);say('🔨 بدا البناء: '+BUILDS[t].n);save();if(t==='hall')setGhost('house');else buildBar()}
addEventListener('mousemove',e=>{if(BUILD){BUILD.mx=e.clientX;BUILD.my=e.clientY}});
addEventListener('mousedown',e=>{if(!BUILD||e.target!==R.domElement)return;BUILD.mx=e.clientX;BUILD.my=e.clientY;if(e.button===0){buildCam(0);place()}else if(e.button===2)closeBuild()});
addEventListener('wheel',e=>{if(BUILD)BUILD.zoom=clamp(BUILD.zoom+Math.sign(e.deltaY)*5,20,90)},{passive:true});
addEventListener('keydown',e=>{if(!started||e.target.tagName==='INPUT')return;if(e.code==='KeyB'){e.preventDefault();if(BUILD)closeBuild();else openBuild()}else if(BUILD){if(e.code==='KeyR')BUILD.rot+=Math.PI/4;if(e.code==='Escape')closeBuild()}});
R.domElement.addEventListener('touchstart',e=>{if(!BUILD)return;const t=e.changedTouches[0];BUILD.mx=t.clientX;BUILD.my=t.clientY;buildCam(0);const now=BUILD.at&&BUILD.last&&dist(BUILD.at,BUILD.last)<3;if(now)place();else if(BUILD)BUILD.last=BUILD.at});
// مباني اللاعبين الثانين
const otherM=new Map();
function stepOtherManors(){const live=new Set();for(const[id,o]of others){const list=Array.isArray(o.manor)?o.manor.slice(0,60):[];for(const a of list){const[t,x,z,r,p]=a;if(!BUILDS[t]||!Number.isFinite(x)||!Number.isFinite(z))continue;const key=id+t+x+','+z;live.add(key);let e=otherM.get(key);if(!e){const b={t,x,z,r:+r||0,p:+p||0};e={b,o:spawnBuilding(b)};otherM.set(key,e)}else{e.b.p=+p||0;setProgress(e.o,e.b)}}}
 for(const[k,e]of otherM)if(!live.has(k)){scene.remove(e.o.g);for(const w of e.o.walls){const i=walls.indexOf(w);if(i>=0)walls.splice(i,1)}otherM.delete(k)}}
