// المهن: كل مهنة إلها أداة وحركة وصوت ورتبة، وتستمر لحد ما تتحرك أو يمتلي الخرج
// ===== الأسعار (الاقتصاد الجديد) =====
for(const[k,p]of Object.entries({club:180,dagger:450,spear:1200,sword:2400,axe:4200,scimitar:8500}))WEAPONS[k].price=p;
for(const[k,p]of Object.entries({padded:900,mail:5200,lamellar:16000}))ARMORS[k].price=p;
for(const[k,p]of Object.entries({kdish:1500,kuhail:6500,ashhab:19000}))HORSES[k].price=p;
for(const[k,c,w]of[['peasant',90,6],['spear',350,16],['archer',480,20],['sword',950,34],['knight',2800,70]])Object.assign(TROOPS[k],{cost:c,wage:w});
PACK.mule.price=1100;PACK.camel.price=2800;
Object.assign(GOODS,{wheat:{n:'🌾 حنطة',price:7},wood:{n:'🪵 حطب',price:8},ore:{n:'🪨 حديد خام',price:13},water:{n:'🫗 گربة ماي',price:5},fish:{n:'🐟 سمچ بني',price:17},dates:{n:'🌴 تمر',price:9},brick:{n:'🧱 طابوق',price:11},tool:{n:'🔧 عدّة حديد',price:75},dibis:{n:'🍯 دبس البصرة',price:34},cloth:{n:'🧶 قماش الموصل',price:40},spice:{n:'🌶️ بهارات بغداد',price:42}});
PRICES.basra.dibis=.6;PRICES.baghdad.dibis=1.25;PRICES.mosul.dibis=1.5;PRICES.baghdad.fish=1.35;PRICES.mosul.brick=1.4;PRICES.basra.brick=1.3;PRICES.basra.fish=.8;PRICES.v2.brick=.7;

const JOBS={
 chop:{n:'حطّاب',ic:'🪓',tool:'axe',secs:3.6,good:'wood',fx:'wood'},
 mine:{n:'معدّن',ic:'⛏️',tool:'pick',secs:4.4,good:'ore',fx:'spark'},
 harvest:{n:'حصّاد',ic:'🌾',tool:'sickle',secs:2.8,good:'wheat',fx:'straw'},
 well:{n:'سقّا',ic:'🫗',secs:3.6,good:'water',fx:'water'},
 fish:{n:'صيّاد سمچ',ic:'🎣',tool:'rod',secs:7,good:'fish',fx:'water'},
 dates:{n:'گصّاص تمر',ic:'🌴',tool:'sickle',secs:4,good:'dates',fx:'straw'},
 brick:{n:'طابوگچي',ic:'🧱',secs:4.2,good:'brick',fx:'dust'},
 bake:{n:'خبّاز',ic:'🍞',secs:4.5,pay:7,fx:'flour'},
 forge:{n:'حدّاد',ic:'⚒️',tool:'hammer',secs:5.4,good:'tool',need:{ore:2,wood:1},fx:'spark'},
 carry:{n:'حمّال',ic:'📦'}};
const RANKS=['مبتدئ','صانع','أسطة'];
const xpOf=k=>(S.skills||(S.skills={}))[k]||0,rankOf=k=>xpOf(k)>=90?2:xpOf(k)>=25?1:0;
function addXp(k){const r=rankOf(k);S.skills[k]=xpOf(k)+1;if(rankOf(k)>r)say('⭐ صرت '+RANKS[rankOf(k)]+' بمهنة '+JOBS[k].n)}

function startJob(k){const J=JOBS[k];if(me.horse)return say('انزل من الحصان أول');if(job)return;
 if(J.good&&bagCount()>=BAGMAX())return say('الخرج مليان، روح بيع');if(J.need&&Object.entries(J.need).some(([g,n])=>(S.bag[g]||0)<n))return say('تحتاج 2 حديد خام و1 حطب');
 const secs=J.secs*[1,.85,.7][rankOf(k)];job={type:k,label:J.ic+' '+J.n,secs:k==='fish'?secs*rand(.7,1.5):secs,t:0,x:me.x,z:me.z,tool:J.tool};combatT=0;me.atk=null;me.useBow=bowMode=false;
 view_(me);say(J.ic+' '+J.n+' ('+RANKS[rankOf(k)]+') — تحرّك حتى توگف')}
function jobImpact(k){const J=JOBS[k],fx=me.x+Math.sin(me.h)*.75,fz=me.z+Math.cos(me.h)*.75,y=HT(fx,fz)+({chop:1,mine:.6,forge:1,bake:1,well:.9,dates:2.1,fish:.05}[k]??.25);
 const col={wood:['dust',8],spark:['spark',14],straw:['dust',7],water:['spark',6],flour:['dust',5],dust:['dust',9]}[J.fx];if(col)burst(fx,y,fz,col[0],col[1]);
 if(k==='chop'){noise(260,.12,.6,2);noise(1500,.05,.2)}else if(k==='mine'){ring(1350,.15,.07);noise(2600,.07,.3,3)}else if(k==='forge'){ring(2100,.35,.09);ring(3300,.2,.04);noise(3000,.05,.2)}
 else if(k==='harvest'||k==='dates')noise(3200,.16,.22,1.5);else if(k==='well'||k==='fish'){noise(700,.3,.25);noise(2200,.2,.1)}else noise(240,.14,.3)}
function jobDone(k){const J=JOBS[k],r=rankOf(k),bonus=Math.random()<[0,.18,.4][r]?1:0;
 if(k==='bake'){const pay_=J.pay+r*2;S.gold+=pay_;S.bakes=(S.bakes||0)+1;say('+'+pay_+' دينار');if(S.bakes%6===0){S.bread=(S.bread||0)+1;say('🍞 الخباز نطاك خبزة')}SFX.coin()}
 else if(k==='forge'){for(const[g,n]of Object.entries(J.need))bag(g,-n);bag('tool',1);say('🔧 صنعت عدّة حديد')}
 else if(k==='fish'){if(Math.random()<[.3,.18,.08][r]){say('انفلتت السمچة!');return}const n=1+bonus;bag('fish',n);say('🐟 صدت '+n)}
 else{const n=1+bonus;bag(J.good,n);say('+'+n+' '+GOODS[J.good].n)}
 addXp(k);save()}
function stepJob(dt){if(!job)return;if(!alive(me)){endJob();return}
 if(!job.type){job.t+=dt;if(Math.floor(job.t*1.6)!==job.beat){job.beat=Math.floor(job.t*1.6);SFX.work()}if(job.t>=job.secs){const d=job.done;job=null;d();save()}return}
 const before=job.t/job.secs;job.t+=dt;const p=job.t/job.secs;if(before<.62&&p>=.62&&job.type!=='fish')jobImpact(job.type);if(job.type==='fish'&&before<.88&&p>=.88)jobImpact('fish');
 if(p>=1){const k=job.type;jobDone(k);if(!job)return;job.t=0;if(k==='fish')job.secs=JOBS.fish.secs*[1,.85,.7][rankOf(k)]*rand(.6,1.5);
  const J=JOBS[k];if(J.good&&bagCount()>=BAGMAX()){say('الخرج امتلى');endJob()}else if(J.need&&Object.entries(J.need).some(([g,n])=>(S.bag[g]||0)<n)){say('خلصت المواد');endJob()}}}
function endJob(){job=null;view_(me)}

// ===== الحمّال: شيل صندوق ووصّله مشي =====
let porter=null;
function startPorter(){if(porter)return say('عندك حمل، وصّله');if(me.horse)return say('انزل من الحصان');const from={x:me.x,z:me.z},c=CITIES.reduce((a,b)=>dist(a,me)<dist(b,me)?a:b);
 const drops=[[x=>x.lord,0,-22,'الديوان'],[0,13,-7.5,'الحداد'],[0,22,14,'الخان'],[0,14,21,'الاسطبل']],[,dx,dz,n]=drops[Math.random()*drops.length|0],to={x:c.x+dx,z:c.z+dz};
 porter={to,n,pay:Math.round(14+dist(from,to)*.55)};waypoint=to;me.atk=null;say('📦 وصّل الصندوق إلى '+n+' · الأجرة '+porter.pay);noise(200,.15,.4);view_(me)}
function stepPorter(){if(!porter)return;if(!alive(me)||me.horse||me.atk||bowMode){porter=null;waypoint=null;say('وگع الصندوق، راحت الأجرة');view_(me);return}
 if(dist(me,porter.to)<3){const p=porter.pay+rankOf('carry')*6;S.gold+=p;porter=null;waypoint=null;SFX.coin();say('✅ وصل الحمل: +'+p+' دينار');addXp('carry');view_(me);save()}}

// ===== أماكن الشغل الجديدة =====
function prop(x,z){const g=new THREE.Group();g.position.set(x,HT(x,z),z);scene.add(g);return g}
function jobSpot(x,z,kind,label,r=3){const s={x,z,r,kind,label};SPOTS.push(s);sign(label,x,HT(x,z)+3,z,.38);return s}
{ // صيد السمچ على ضفتي النهر
 for(const x of[-60,60]){const z=RIVER.z-9.5,g=prop(x,z+1.6);for(let i=0;i<7;i++)add(boxGeo(2.4,.08,.42),mat(0x8a6a44,'wood'),0,.28,i*.46,g);for(const s of[-1.15,1.15])for(const d of[0,1.4,2.8])add(new THREE.CylinderGeometry(.09,.09,1.4,8),mat(0x5a3a20,'wood'),s,-.2,d,g);
  add(new THREE.CylinderGeometry(.26,.2,.4,12),mat(0x9a7a4a,'wood'),.8,.52,0,g);jobSpot(x,z,'fish','🎣 صيد السمچ',4)}
 // گص التمر ومعمل الطابوق بكل قرية
 for(const v of VILLAGES){const g=prop(v.x-17,v.z+9);add(new THREE.CylinderGeometry(.22,.34,6,10),mat(0x7a5a38,'bark'),0,3,0,g);for(let i=0;i<9;i++){const a=i*.7,l=new THREE.Group();l.position.set(0,6,0);l.rotation.y=a;g.add(l);add(new THREE.ConeGeometry(.42,3.2,4),mat(0x3f6a2a),0,.15,1.5,l).rotation.x=Math.PI/2+.28;g.children.at(-1).scale.set(1,1,.12)}
  for(let i=0;i<4;i++){const c=add(new THREE.SphereGeometry(.22,8,8),mat(0xb06a1a),Math.cos(i*1.6)*.4,5.5,Math.sin(i*1.6)*.4,g);c.scale.y=1.6}add(new THREE.CylinderGeometry(.45,.35,.35,14),mat(0x9a7a4a,'wood'),.9,.18,.6,g);jobSpot(v.x-17,v.z+10.3,'dates','🌴 گص التمر')}
 const v=VILLAGES[1],g=prop(v.x+17,v.z+10);add(boxGeo(2.6,.25,1.6),mat(0x8a5a34,'mud'),0,.12,0,g);for(let i=0;i<22;i++)add(boxGeo(.42,.17,.22),mat(0xb4683a,'brick'),2+(i%4)*.46,.09+(i/8|0)*.18,-.6+((i/4|0)%2)*.3,g);
 add(new THREE.CylinderGeometry(.9,1.2,1.7,12),mat(0x9a6a44,'brick'),-2.4,.85,-.5,g);add(new THREE.ConeGeometry(.3,.5,8),new THREE.MeshBasicMaterial({color:0xff7a1a}),-2.4,.4,.65,g);jobSpot(v.x+17,v.z+11.3,'brick','🧱 معمل الطابوق')}
for(const c of CITIES){jobSpot(c.x-6.5,c.z-9,'porter','📦 شغل الحمّال',2.4);const g=prop(c.x-6.5,c.z-10.2);for(const[a,y,b]of[[0,.35,0],[.75,.35,.1],[.35,1.02,0]]){add(boxGeo(.68,.64,.68),mat(0x9a7448,'wood'),a,y,b,g)}wallAt(c.x-6.2,c.z-10.2,1.6,.8)}

// لوحة المهن
function skillsPanel(){panel('🧰 مهنك',Object.entries(JOBS).map(([k,J])=>[J.ic+' '+J.n,[],RANKS[rankOf(k)]+' · خبرة '+xpOf(k)+(rankOf(k)<2?' من '+[25,90][rankOf(k)]:'')]))}
