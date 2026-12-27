// العالم: أرض، نهر، مدن، قرى، قلاع، معسكرات
const W=300;
const walls=[];
const wallAt=(x,z,w,d)=>{const o={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2};walls.push(o);return o};
function collide(p,r=.4){for(const w of walls){const cx=clamp(p.x,w.x0,w.x1),cz=clamp(p.z,w.z0,w.z1),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;if(d2>=r*r)continue;
 if(d2>1e-6){const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}else{const a=[p.x-w.x0,w.x1-p.x,p.z-w.z0,w.z1-p.z],m=Math.min(...a),i=a.indexOf(m);if(i===0)p.x=w.x0-r;else if(i===1)p.x=w.x1+r;else if(i===2)p.z=w.z0-r;else p.z=w.z1+r}}
 p.x=clamp(p.x,-W,W);p.z=clamp(p.z,-W,W)}
const CITIES=[{id:'baghdad',n:'بغداد',x:0,z:0,f:0},{id:'mosul',n:'الموصل',x:-90,z:-210,f:1},{id:'basra',n:'البصرة',x:130,z:200,f:2}];
const VILLAGES=[{id:'v1',n:'قرية النخيل',x:-120,z:40},{id:'v2',n:'قرية الطين',x:110,z:-60},{id:'v3',n:'قرية العين',x:-40,z:190},{id:'v4',n:'قرية الجبل',x:100,z:-220}];
const CASTLES=[{id:'c1',n:'قلعة الأخيضر',x:-210,z:-90,guards:8},{id:'c2',n:'قلعة الأسود',x:220,z:-150,guards:11},{id:'c3',n:'قلعة العقاب',x:-200,z:200,guards:14}];
const CAMPS=[{x:-160,z:-20,n:5},{x:170,z:30,n:6},{x:20,z:-140,n:5},{x:40,z:120,n:4},{x:-110,z:-150,n:6},{x:215,z:110,n:7}];
const FOREST={x:-70,z:95},MINE={x:175,z:-245};
const FACTIONS=[{n:'إمارة بغداد',c:0x1f6b45,hex:'#2e9b63',lord:'الأمير حيدر'},{n:'إمارة الموصل',c:0x8c2a2a,hex:'#c24444',lord:'الأمير سنجار'},{n:'إمارة البصرة',c:0x24508c,hex:'#4a82d0',lord:'الأمير مهند'}];
const RIVER={z:72,w:14},BRIDGES=[-120,0,120];
const SPOTS=[]; // أماكن التفاعل {x,z,r,kind,...}
const flags={},trees=[],rocks=[],fields=[];

// الأرض
{const g=new THREE.PlaneGeometry(W*2+240,W*2+240,150,150);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];const c=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),n=Math.sin(x*.031)*Math.cos(z*.027)+Math.sin(x*.009+z*.013)*1.3,riv=Math.abs(z-RIVER.z);
  c.set(n>0.5?0x8b9a4e:n>-.4?0xb4a266:0xc7ab74);if(riv<30)c.lerp(new THREE.Color(0x5f8a3e),1-Math.max(0,riv-9)/21);c.offsetHSL(0,0,(Math.random()-.5)*.035);c.convertSRGBToLinear();col.push(c.r,c.g,c.b);
  const out=Math.max(Math.abs(x),Math.abs(z))-W-8;if(out>0)p.setY(i,out*(.35+.22*Math.sin(x*.07)*Math.cos(z*.061)))}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const t=canvasTex(256,256,(g2,w,h)=>{g2.fillStyle='#e8e8e8';g2.fillRect(0,0,w,h);speck(g2,w,h,9000,.3)},190);
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,map:t,roughness:1}));m.receiveShadow=true;scene.add(m)}
// الطرق
function road(x1,z1,x2,z2,w=4){const d=Math.hypot(x2-x1,z2-z1),m=add(new THREE.PlaneGeometry(w,d),mat(0x9c8258,'mud',{polygonOffset:true,polygonOffsetFactor:-2}),(x1+x2)/2,.03,(z1+z2)/2,scene,false);m.rotation.set(-Math.PI/2,0,Math.atan2(x2-x1,z2-z1));const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i),uv.getY(i)*d/6)}
[[0,0,0,-60],[0,-60,-90,-130],[-90,-130,-90,-210],[0,-60,100,-60],[100,-60,110,-220],[0,0,-120,0],[-120,0,-120,40],[0,0,0,190],[0,190,-40,190],[0,120,130,200],[-120,40,-120,95],[-120,95,-200,200],[-120,0,-210,-90],[100,-60,220,-150],[110,-60,120,95],[120,95,130,200],[-90,-210,100,-220]].forEach(r=>road(...r));
// النهر والجسور
const water=add(new THREE.PlaneGeometry(W*2+40,RIVER.w),new THREE.MeshStandardMaterial({color:lin(0x2f6f78),roughness:.08,metalness:.35,transparent:true,opacity:.92}),0,.07,RIVER.z,scene,false);water.rotation.x=-Math.PI/2;
{let last=-W-20;for(const bx of[...BRIDGES,W+20+3]){const a=last,b=bx-3;wallAt((a+b)/2,RIVER.z,b-a,RIVER.w-2);last=bx+3}
 for(const bx of BRIDGES){box(6,.14,RIVER.w+3,0x8a6a44,bx,.1,RIVER.z,scene,'wood');for(const s of[-3,3]){box(.3,.9,RIVER.w+3,0xa89a80,bx+s,.5,RIVER.z,scene,'stone');for(const e of[-8.5,8.5])box(.6,1.4,.6,0xa89a80,bx+s,.7,RIVER.z+e,scene,'stone')}}}

// ===== قطع بناء =====
function wallSeg(x,z,w,d,h,c=0xd8c49c,tex='stone'){box(w,h,d,c,x,h/2,z,scene,tex);wallAt(x,z,w,d);const long=w>d,len=long?w:d;for(let i=-len/2+.8;i<len/2;i+=2)box(long?1:d,.8,long?d:1,c,long?x+i:x,h+.4,long?z:z+i,scene,tex)}
function tower(x,z,h=8,c=0xd8c49c){cyl(2.4,2.7,h,c,x,h/2,z,scene,'stone');cyl(2.8,2.8,.7,c,x,h+.35,z,scene,'stone');for(let a=0;a<8;a++)box(.8,.8,.8,c,x+Math.cos(a*.785)*2.4,h+1,z+Math.sin(a*.785)*2.4,scene,'stone');wallAt(x,z,4.2,4.2)}
function flag(x,z,y,color){cyl(.07,.07,3.2,0x4a3520,x,y+1.6,z);const g=new THREE.PlaneGeometry(2.2,1.3,8,2);g.translate(1.1,0,0);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:lin(color),side:THREE.DoubleSide,roughness:.9}));m.position.set(x,y+2.5,z);scene.add(m);(flags.all=flags.all||[]).push(m);return m}
// سور مربع ببوابتين
function enclosure(cx,cz,r,h,gates){for(const[side,dx,dz]of[['N',0,-1],['S',0,1],['W',-1,0],['E',1,0]]){const x=cx+dx*r,z=cz+dz*r,horiz=!!dz,open=gates.includes(side)?8:0;
  if(open){const l=r-open/2;for(const s of[-1,1])wallSeg(horiz?x+s*(open/2+l/2):x,horiz?z:z+s*(open/2+l/2),horiz?l:1.6,horiz?1.6:l,h);for(const s of[-1,1])tower(horiz?x+s*(open/2+1.6):x,horiz?z:z+s*(open/2+1.6),h+2.5);box(horiz?open:1.8,1.4,horiz?1.8:open,0xc9b088,x,h-.2,z,scene,'stone')}
  else wallSeg(x,z,horiz?r*2:1.6,horiz?1.6:r*2,h)}
 for(const a of[-1,1])for(const b of[-1,1])tower(cx+a*r,cz+b*r,h+2)}
function house(x,z,w=6,d=5,door=1,kind='mud'){const h=3.1,c=kind==='mud'?0xf0e0c0:0xf2d9b8;box(w,h,d,c,x,h/2,z,scene,kind);box(w+.4,.25,d+.4,0xb59468,x,h+.12,z,scene,'mud');for(const s of[-1,1]){box(w+.4,.45,.25,c,x,h+.45,z+s*(d/2+.08),scene,kind);box(.25,.45,d,c,x+s*(w/2+.08),h+.45,z,scene,kind)}
 const f=z+door*(d/2+.03);box(1.2,2.2,.1,0x7a5232,x,1.1,f,scene,'wood');box(1.6,.25,.2,0x8a6a44,x,2.35,f,scene,'wood');for(const s of[-1,1]){box(.8,.8,.08,0x241a10,x+s*(w/2-1.1),1.9,f);box(.08,.8,.12,0x7a5232,x+s*(w/2-1.1),1.9,f,scene,'wood')}for(let i=-w/2+.5;i<w/2;i+=1){const l=cyl(.08,.08,.5,0x6b4a2a,x+i,h-.2,f+door*.15);l.rotation.x=Math.PI/2}wallAt(x,z,w,d)}
function hut(x,z){cyl(2.3,2.5,2.4,0xe0c898,x,1.2,z,scene,'mud',16);add(new THREE.ConeGeometry(3.1,2.2,16),mat(0xffffff,'thatch'),x,3.5,z);box(1,1.8,.2,0x5a3a20,x,.9,z+2.45,scene,'wood');wallAt(x,z,4.2,4.2)}
function stall(x,z,color,face=1){for(const a of[-1.4,1.4])for(const b of[-.9,.9])cyl(.07,.07,2.5,0x5a3a20,x+a,1.25,z+b);const m=add(boxGeo(3.4,.1,2.4,1),mat(color,'cloth'),x,2.55,z);m.rotation.x=face*.16;box(3,.95,.9,0xa0784e,x,.48,z+face*.7,scene,'wood');for(let i=0;i<7;i++)add(new THREE.SphereGeometry(.16,10,8),mat([0xd94a2a,0xe8a326,0x7a9a3a,0x8a4b16][i%4]),x-1.2+i*.4,1.1,z+face*.7);box(.9,.6,.9,0x8a6a44,x+1.9,.3,z,scene,'wood');cyl(.35,.4,.9,0x9a7048,x-1.95,.45,z,scene,'wood');wallAt(x,z+face*.7,3,.9)}
function palm(x,z,s=1){const h=6*s+Math.random()*2;trees.push({x,z,h,palm:true})}
function tree(x,z,s=1){trees.push({x,z,h:2.6*s,palm:false});wallAt(x,z,.6,.6)}
function well(x,z){cyl(1.1,1.1,.9,0xb8a888,x,.45,z,scene,'stone',18);cyl(.85,.85,.06,0x23505a,x,.92,z);for(const s of[-1,1])cyl(.09,.09,2.4,0x5a3a20,x+s,1.2,z);box(2.4,.14,.14,0x5a3a20,x,2.4,z,scene,'wood');wallAt(x,z,2,2);SPOTS.push({x,z,r:2.6,kind:'well'})}
const vendor=(x,z,h,look,female)=>SPOTS.push({x,z,r:0,kind:'npc',h,look,female});
const spot=(x,z,kind,label,data={})=>SPOTS.push({x,z,r:2.8,kind,label,...data});

// ===== المدن =====
for(const c of CITIES){const{x,z}=c,F=FACTIONS[c.f],r=38;enclosure(x,z,r,6,['N','S','E','W']);
 const pl=add(new THREE.PlaneGeometry(r*2-2,r*2-2),mat(0xd2c0a0,'stone',{polygonOffset:true,polygonOffsetFactor:-1}),x,.02,z,scene,false);pl.rotation.x=-Math.PI/2;{const u=pl.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*30,u.getY(i)*30)}
 // القصر
 box(16,7,9,0xf2dcae,x,3.5,z-29,scene,'brick');wallAt(x,z-29,16,9);add(new THREE.SphereGeometry(4,24,16,0,7,0,1.6),mat(0x1f8a86,null,{metalness:.55,roughness:.28}),x,7,z-29);cyl(.1,.1,1.6,0xd8b04a,x,11.6,z-29);for(const s of[-9.5,9.5]){cyl(1,1.2,11,0xf2dcae,x+s,5.5,z-26,scene,'brick');add(new THREE.SphereGeometry(1.3,16,12),mat(0x1f8a86,null,{metalness:.55,roughness:.28}),x+s,11.4,z-26);wallAt(x+s,z-26,2,2)}
 box(2.6,4,.2,0x6a4426,x,2,z-24.4,scene,'wood');for(const s of[-5,5])flag(x+s,z-24,4,F.c);
 spot(x,z-22,'lord','🏛️ ديوان '+F.lord,{city:c});vendor(x+1.8,z-23,0,'lord');
 // السوق
 stall(x-12,z-8,0xc0392b);stall(x-12,z+2,0x2e7d5b);stall(x-12,z+12,0xd4a017);
 spot(x-12,z-5.5,'market','🧺 سوق البضائع',{city:c});vendor(x-12,z-8,0,'trader');vendor(x-12,z+2,0,'woman',true);
 spot(x-12,z+4.5,'food','🍞 الخباز');spot(x-12,z+14.5,'clothier','🧵 البزاز (ملابس)');vendor(x-12,z+12,0,'trader');
 // الحداد
 stall(x+13,z-10,0x4a4a52);box(1.1,.9,1.1,0x3a3a40,x+15.5,.45,z-7);box(.9,.3,.4,0x55565e,x+15.5,1.05,z-7);const fire=add(new THREE.BoxGeometry(.8,.2,.8),new THREE.MeshBasicMaterial({color:0xff6a1a}),x+17,1,z-10);cyl(.8,.9,.9,0x8a7a66,x+17,.45,z-10,scene,'stone');wallAt(x+16.5,z-9,2.5,3);
 spot(x+13,z-7.5,'smith','⚒️ الحداد (سلاح ودروع)');vendor(x+13,z-10,0,'smith');
 // المقهى/الخان
 house(x+22,z+8,11,8,1,'brick');sign('🍵 الخان',x+22,4.6,z+12.4);spot(x+22,z+14,'tavern','🍵 الخان (تأجير مقاتلين وأكل)',{city:c});vendor(x+24,z+13,0,'trader');for(const s of[-3,3]){cyl(.6,.6,.08,0x8a6a44,x+22+s*1.4,.8,z+16,scene,'wood');cyl(.07,.07,.8,0x5a3a20,x+22+s*1.4,.4,z+16)}
 // الاسطبل
 for(const s of[0,4,8])box(.15,2.6,5,0x7a5a38,x+12+s,1.3,z+27,scene,'wood');box(9,.2,6,0xffffff,x+16,2.8,z+27,scene,'thatch');wallAt(x+16,z+29.5,9,.4);for(const s of[2,6])box(1.4,.8,1,0xffffff,x+12+s,.4,z+28.6,scene,'thatch');
 spot(x+16,z+22.5,'stable','🐎 الاسطبل',{px:x+14,pz:z+26.5});
 // بيوت
 for(const[a,b,w]of[[-27,-24,8],[-27,-12,7],[-28,4,8],[-27,18,7],[-26,29,9],[-13,28,7],[28,-24,8],[27,-12,6],[29,-2,6],[-15,-27,6],[16,-27,6]])house(x+a,z+b,w,6,b<0?1:-1,(a+b)%2?'mud':'brick');
 well(x+2,z+6);for(const[a,b]of[[-6,-18],[6,-18],[-6,18],[6,18],[-19,-19],[19,19],[-20,22],[32,24],[31,-32],[-32,-31]])palm(x+a,z+b);
 sign('🏰 '+c.n,x,11,z+r,2.2);sign('🏰 '+c.n,x,11,z-r,2.2)}
// ===== القرى =====
for(const v of VILLAGES){const{x,z}=v;for(const[a,b]of[[-14,-10],[-5,-15],[9,-13],[16,-2],[-17,5]])hut(x+a,z+b);house(x-2,z-4,8,6,1);
 sign('🏘️ '+v.n,x,7,z,1.8);spot(x-2,z+1.5,'elder','👳 المختار',{village:v});vendor(x-3.5,z,0,'elder');stall(x+9,z+3,0x2e7d5b);spot(x+9,z+5.5,'market','🧺 دكان القرية',{city:v});vendor(x+9,z+3,0,'woman',true);well(x-9,z+4);
 // مزرعة حنطة
 for(let i=0;i<9;i++)for(let j=0;j<5;j++)fields.push({x:x-9+i*1.6,z:z+12+j*1.6});spot(x-2,z+15,'harvest','🌾 احصد الحنطة');SPOTS[SPOTS.length-1].r=8;
 for(const[a,b]of[[-20,-18],[20,-14],[22,14],[-21,18],[2,-22]])palm(x+a,z+b)}
// ===== القلاع =====
for(const c of CASTLES){const{x,z}=c;enclosure(x,z,22,7,['S']);box(12,9,8,0xcbb48a,x,4.5,z-15,scene,'stone');wallAt(x,z-15,12,8);for(let i=-5;i<=5;i+=2)for(const s of[-4,4])box(1,.9,.6,0xcbb48a,x+i,9.4,z-15+s,scene,'stone');box(2.4,3.6,.2,0x4a3018,x,1.8,z-10.9,scene,'wood');
 flags[c.id]=[flag(x-4,z-12,9,0x222222),flag(x+4,z-12,9,0x222222),flag(x,z+2,0,0x222222)];spot(x,z+2,'throne','🚩 '+c.n,{castle:c});sign('🏯 '+c.n,x,12.5,z+22,2)}
// ===== معسكرات =====
for(const c of CAMPS){for(const[a,b]of[[-5,-3],[5,-2],[0,-7]]){const t=add(new THREE.ConeGeometry(2.4,2.6,6),mat(0x5a4632,'cloth'),c.x+a,1.3,c.z+b);t.rotation.y=a;wallAt(c.x+a,c.z+b,2.6,2.6)}
 for(let a=0;a<7;a++)add(new THREE.DodecahedronGeometry(.25),mat(0x7a7064),c.x+Math.cos(a)*.8,.15,c.z+Math.sin(a)*.8);add(new THREE.ConeGeometry(.4,.9,7),new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.9}),c.x,.5,c.z,scene,false)}
// ===== غابة ومنجم =====
for(let i=0;i<55;i++){const a=Math.random()*7,r=4+Math.sqrt(Math.random())*30;tree(FOREST.x+Math.cos(a)*r,FOREST.z+Math.sin(a)*r,.9+Math.random()*.6)}
sign('🌳 الغابة',FOREST.x,8,FOREST.z,1.8);spot(FOREST.x,FOREST.z,'chop','🪓 اگطع حطب');SPOTS[SPOTS.length-1].r=30;
for(let i=0;i<14;i++){const a=i*.45+2.4,r=9+Math.random()*3,s=2.4+Math.random()*2.4,x=MINE.x+Math.cos(a)*r,z=MINE.z+Math.sin(a)*r,m=add(new THREE.DodecahedronGeometry(s),mat(0x8a7a6a,'stone',{flatShading:true}),x,s*.5,z);m.rotation.set(i,i*2,0);wallAt(x,z,s*1.5,s*1.5)}
for(let i=0;i<12;i++)add(new THREE.DodecahedronGeometry(.35),mat(0x7a4a32,null,{metalness:.6,roughness:.45}),MINE.x+rand(-4,4),.2,MINE.z+rand(-4,4));
sign('⛏️ منجم الحديد',MINE.x,7,MINE.z,1.8);spot(MINE.x,MINE.z,'mine','⛏️ اكسر الحديد');SPOTS[SPOTS.length-1].r=7;

// ===== شجر ونخل وحشيش (بالجملة) =====
{const clear=(x,z)=>Math.abs(z-RIVER.z)>9&&![...CITIES].some(c=>Math.abs(x-c.x)<46&&Math.abs(z-c.z)<46)&&!CASTLES.some(c=>Math.abs(x-c.x)<28&&Math.abs(z-c.z)<28)&&!VILLAGES.some(c=>Math.abs(x-c.x)<22&&Math.abs(z-c.z)<22)&&!CAMPS.some(c=>Math.hypot(x-c.x,z-c.z)<12)&&Math.hypot(x-MINE.x,z-MINE.z)>14;
 for(let i=0;i<260;i++){const x=rand(-W,W),z=Math.random()<.45?RIVER.z+(Math.random()<.5?-1:1)*rand(10,24):rand(-W,W);if(!clear(x,z))continue;if(Math.abs(z-RIVER.z)<30)palm(x,z);else tree(x,z,rand(.8,1.3))}
 const O=new THREE.Object3D();const inst=(geo,m,list,set)=>{const I=new THREE.InstancedMesh(geo,m,list.length);list.forEach((t,i)=>{O.position.set(0,0,0);O.rotation.set(0,0,0);O.scale.set(1,1,1);set(t,i);O.updateMatrix();I.setMatrixAt(i,O.matrix)});I.castShadow=true;I.receiveShadow=true;scene.add(I);return I};
 const leafTex=canvasTex(128,128,g=>{for(let i=0;i<55;i++){g.fillStyle=`hsl(${85+Math.random()*30},${40+Math.random()*25}%,${22+Math.random()*24}%)`;g.beginPath();g.ellipse(14+Math.random()*100,14+Math.random()*100,11,5,Math.random()*7,0,7);g.fill()}});
 const leafM=new THREE.MeshStandardMaterial({map:leafTex,alphaTest:.45,side:THREE.DoubleSide,roughness:.85});
 const frondTex=canvasTex(64,256,g=>{g.strokeStyle='#6d7a2a';g.lineWidth=4;g.beginPath();g.moveTo(32,256);g.lineTo(32,4);g.stroke();for(let y=10;y<240;y+=9)for(const s of[-1,1]){g.strokeStyle=`hsl(${80+Math.random()*20},50%,${24+Math.random()*18}%)`;g.lineWidth=5;g.beginPath();g.moveTo(32,y+14);g.quadraticCurveTo(32+s*18,y+4,32+s*(30*Math.sin(y/256*3.14)+4),y-8);g.stroke()}});
 const frond=new THREE.PlaneGeometry(1.1,3.6,1,6);frond.translate(0,1.8,0);{const p=frond.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setZ(i,-y*y*.13)}frond.rotateX(1.15);frond.computeVertexNormals()}
 const palms=trees.filter(t=>t.palm),oaks=trees.filter(t=>!t.palm);
 inst(new THREE.CylinderGeometry(.18,.3,1,9),mat(0x8a6a48,'wood'),palms,t=>{O.position.set(t.x,t.h/2,t.z);O.scale.y=t.h});
 const fr=[];palms.forEach(t=>{for(let k=0;k<10;k++)fr.push({t,a:k*.628+t.x,up:k%2})});
 inst(frond,new THREE.MeshStandardMaterial({map:frondTex,alphaTest:.3,side:THREE.DoubleSide}),fr,f=>{O.position.set(f.t.x,f.t.h-.1,f.t.z);O.rotation.order='YXZ';O.rotation.set(f.up?-.45:.1,f.a,0)});
 inst(new THREE.CylinderGeometry(.16,.28,1,8),mat(0x5e4630,'wood'),oaks,t=>{O.position.set(t.x,t.h/2,t.z);O.scale.y=t.h});
 const lv=[];oaks.forEach(t=>{for(let k=0;k<42;k++){const a=Math.random()*7,u=Math.random()*2-1,d=Math.random()*1.7,s=Math.sqrt(1-u*u);lv.push({x:t.x+Math.cos(a)*s*d,y:t.h+.7+u*d*.8,z:t.z+Math.sin(a)*s*d})}});
 inst(new THREE.PlaneGeometry(1.15,1.15),leafM,lv,l=>{O.position.set(l.x,l.y,l.z);O.rotation.set(rand(0,3),rand(0,6),rand(0,3))});
 const wheat=canvasTex(64,128,g=>{for(let i=0;i<22;i++){const x=6+Math.random()*52,t=10+Math.random()*30;g.strokeStyle='#c9a23a';g.lineWidth=2;g.beginPath();g.moveTo(x+Math.random()*8-4,128);g.lineTo(x,t);g.stroke();g.fillStyle='#e6c057';g.beginPath();g.ellipse(x,t,3,10,0,0,7);g.fill()}});
 const wm=new THREE.MeshStandardMaterial({map:wheat,alphaTest:.4,side:THREE.DoubleSide});const wl=[];fields.forEach(f=>{for(let k=0;k<4;k++)wl.push({x:f.x+rand(-.6,.6),z:f.z+rand(-.6,.6),a:k*.8})});
 const blade=new THREE.PlaneGeometry(.8,1);blade.translate(0,.5,0);inst(blade,wm,wl,b=>{O.position.set(b.x,0,b.z);O.rotation.y=b.a}).castShadow=false;
 const grass=canvasTex(128,128,g=>{for(let i=0;i<40;i++){const x=20+Math.random()*88;g.strokeStyle=`hsl(${60+Math.random()*35},${35+Math.random()*20}%,${30+Math.random()*25}%)`;g.lineWidth=3;g.beginPath();g.moveTo(64+(x-64)*.3,128);g.quadraticCurveTo(x,80,x+Math.random()*40-20,25+Math.random()*50);g.stroke()}});
 const gl=[];for(let i=0;i<(mobile?1500:4200);i++){const x=rand(-W,W),z=rand(-W,W);if(clear(x,z))gl.push({x,z})}
 const gb=new THREE.PlaneGeometry(.8,.55);gb.translate(0,.27,0);inst(gb,new THREE.MeshStandardMaterial({map:grass,alphaTest:.4,side:THREE.DoubleSide}),gl,b=>{O.position.set(b.x,0,b.z);O.rotation.y=rand(0,6);O.scale.setScalar(rand(.6,1.4))}).castShadow=false}
function placeName(x,z){for(const c of CITIES)if(Math.abs(x-c.x)<40&&Math.abs(z-c.z)<40)return c.n;for(const c of CASTLES)if(Math.abs(x-c.x)<24&&Math.abs(z-c.z)<24)return c.n;for(const v of VILLAGES)if(Math.hypot(x-v.x,z-v.z)<26)return v.n;if(CAMPS.some(c=>Math.hypot(x-c.x,z-c.z)<24))return'⚠️ منطقة قطاع طرق';if(Math.hypot(x-FOREST.x,z-FOREST.z)<34)return'الغابة';if(Math.hypot(x-MINE.x,z-MINE.z)<18)return'المنجم';return'البرية'}
