// اللاعب، الجنود، الأعداء، الضرب والصد والقوس
const TROOPS={peasant:{n:'فلاح مسلّح',cost:40,wage:4,hp:65,weapon:'club',armor:'rags',skill:.2},
 spear:{n:'رمّاح',cost:150,wage:10,hp:90,weapon:'spear',armor:'padded',shield:true,skill:.4},
 archer:{n:'رامي سهام',cost:200,wage:12,hp:70,weapon:'dagger',armor:'padded',bow:true,skill:.3},
 sword:{n:'سيّاف',cost:400,wage:22,hp:120,weapon:'sword',armor:'mail',shield:true,skill:.6},
 knight:{n:'فارس',cost:1100,wage:45,hp:170,weapon:'scimitar',armor:'lamellar',shield:true,skill:.75,horse:'kuhail'}};
const need=d=>d==='L'?'R':d==='R'?'L':d;
const local=new Map(),remote=new Map(),others=new Map(); // وحداتي، وحدات الباقين، اللاعبين
let uidN=0,isAuthority=true,netSend=()=>{};
const newAtk=()=>null;
const LOOKS=[{n:'فلاح',m:'m07',outfit:'peasant'},{n:'كاسب',m:'m07',outfit:'peasant2'},{n:'صيّاد بالجلد',m:'m05',outfit:'leather'},{n:'مقاتل مبطّن',m:'m10',outfit:'gambeson'},{n:'محارب بالزرد',m:'m07',outfit:'mail'},{n:'فارس',m:'m05',outfit:'lamellar'},{n:'گاطع طريق',m:'m09',outfit:'bandit'},{n:'امرأة بثوب نيلي',m:'f06',female:true,tint:0x5a6a9a},{n:'امرأة بثوب خمري',m:'f06',female:true,tint:0x9a4a4a},{n:'امرأة بثوب زيتوني',m:'f06',female:true,tint:0x8a9a60}];
function lookFor(u){if(u.look!=null&&LOOKS[u.look])return LOOKS[u.look];const heads=['m07','m05','m10'],m=heads[u.seed%3],of=(o,m_=m)=>({m:m_,outfit:o});
 if(u.side==='bandit')return of(u.seed%2?'bandit':'leather',u.seed%2?'m09':'m05');
 if(u.side==='guard')return of(u.armor==='lamellar'?'lamellar':'mail',u.armor==='lamellar'?'m05':'m07');
 const by={rags:u.seed%2?'peasant':'peasant2',padded:'gambeson',mail:'mail',lamellar:'lamellar'};
 const o=u.kind==='peasant'?(u.seed%2?'peasant':'leather'):by[u.armor]||'peasant';
 return of(o,o==='peasant'||o==='peasant2'||o==='mail'?'m07':o==='gambeson'?'m10':'m05')}
const teamColor=u=>u.side==='bandit'?0x2a2420:u.side==='guard'?0x6b1f4a:FACTIONS[u.faction]?.c??0x8a2a22;
function gearOf(u){const tool=u===me?(porter?'crate':job?.tool):null,busy=!!u.dead||u===me&&(porter||job?.type);return{tool,weapon:u.useBow||busy?'fist':u.weapon,armor:u.armor,shield:!!u.shield&&!u.useBow&&!busy,bow:!!u.useBow,team:teamColor(u),hat:u.side==='guard'||u.kind==='archer'&&u.side!=='bandit',hood:u.side==='bandit',cape:u.kind==='player'&&!!u.armor&&u.armor!=='rags'}}
function view_(u){if(!u.c){u.c=makeChar(lookFor(u));u.c.g.position.set(u.x,HT(u.x,u.z),u.z)}equip(u.c,gearOf(u));
 if(u.horse&&!u.mount)u.mount=makeHorse(u.horse);if(!u.horse&&u.mount){scene.remove(u.mount.g);u.mount=null}
 if(u.name&&!u.tag){u.tag=sign(u.name,0,2.5,0,.55,u.side===pid?'#9fffb0':'#ffe9b0');scene.remove(u.tag);u.c.g.add(u.tag)}}
function dropView(u){if(u.c)removeChar(u.c);if(u.mount)scene.remove(u.mount.g);u.c=u.mount=u.tag=null}
function newUnit(o){const u={id:o.id||pid+'-'+(++uidN),x:0,z:0,h:0,hp:80,max:80,weapon:'club',armor:'rags',cd:1,atk:null,block:null,speed:0,dead:0,seed:Math.random()*1000|0,skill:.3,...o};u.max=o.max||o.hp||80;return u}

// ===== اللاعب =====
const me=newUnit({id:pid,side:pid,kind:'player'});
function syncMe(){me.name_=S.name;me.look=S.look;me.weapon=S.weapon;me.armor=S.armor;me.shield=S.shield&&!['spear','fist'].includes(S.weapon)||S.shield&&S.weapon==='spear';me.faction=S.faction;me.max=100+Math.min(100,Math.floor(S.renown/10));me.war=S.war;
 const look=JSON.stringify(lookFor(me));if(me.lookKey!==look){dropView(me);me.lookKey=look}view_(me)}
const hostile=(a,b)=>a.side===b.side?false:a.side==='bandit'||b.side==='bandit'||a.side==='guard'||b.side==='guard'?true:!!(S.war&&warOf(a)&&warOf(b));
const warOf=u=>u.side===pid?S.war:!!others.get(u.side)?.war;
const everyone=()=>[me,...local.values(),...remote.values()];
const alive=u=>u&&!u.dead&&u.hp>0;

// ===== تأثيرات: شرار وغبار ودم خفيف، واهتزاز الكاميرا =====
let shake=0;const bits=[],bitGeo=new THREE.TetrahedronGeometry(.035),BM={spark:new THREE.MeshBasicMaterial({color:0xffd27a}),blood:new THREE.MeshBasicMaterial({color:0x6a0d0d}),dust:new THREE.MeshBasicMaterial({color:0x9a8660})};
function burst(x,y,z,kind,n){for(let i=0;i<n&&bits.length<220;i++){const m=new THREE.Mesh(bitGeo,BM[kind]);m.position.set(x,y,z);scene.add(m);const sp=kind==='spark'?4.5:kind==='dust'?1.4:2.4;bits.push({m,vx:rand(-1,1)*sp,vy:rand(.2,1)*sp,vz:rand(-1,1)*sp,life:rand(.18,.5),g:kind==='dust'?3:11,s:kind==='dust'?rand(1,2.4):rand(.5,1.3)})}}
function stepBits(dt){shake=Math.max(0,shake-dt*2.6);for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.life-=dt;b.vy-=b.g*dt;b.m.position.x+=b.vx*dt;b.m.position.y+=b.vy*dt;b.m.position.z+=b.vz*dt;b.m.scale.setScalar(b.s*Math.min(1,b.life*5));b.m.rotation.x+=dt*9;if(b.life<=0){scene.remove(b.m);bits.splice(i,1)}}}
// ===== الضرر =====
function damage(t,dmg,dir,from){if(t.owner){netSend({k:'hit',to:t.owner,uid:t.id,dmg,dir,from:{x:from.x,z:from.z,side:from.side}});return}receive(t,dmg,dir,from)}
const near01=u=>Math.max(0,1-dist(u,me)/45);
function receive(t,dmg,dir,from){if(!alive(t))return;if(t===me&&window.GOD)return;if(t===me&&job)endJob();if(t.roll>0)return;const ang=Math.abs(angle(Math.atan2(from.x-t.x,from.z-t.z)-t.h));
 if(t.block&&ang<1.5&&(dir==='A'?t.shield:t.shield||t.block===need(dir))){SFX.clang(near01(t));if(near01(t)>.3){const k=.45;burst(t.x+(from.x-t.x)*k,HT(t.x,t.z)+1.35,t.z+(from.z-t.z)*k,'spark',14)}if(t===me||from.side===pid)shake=Math.max(shake,.35);knock(t,from,.18);if(dir!=='A'&&from.hp!==undefined&&!from.owner){from.atk=null;from.next=false;from.flinch=.3;const parry=t===me&&performance.now()-(me.blockT||0)<350;from.stun=parry?1.1:from===me?.3:.45;if(parry){ring(2400,.5,.12);say('⚔️ صدّة محكمة! اضربه هسه')}}t.flinch=Math.max(t.flinch||0,.1);return}
 dmg*=1-(ARMORS[t.armor]?.red||0);t.hp-=dmg;t.hurtBy=from.side;SFX.hit(near01(t));if(near01(t)>.2)burst(t.x,HT(t.x,t.z)+1.25,t.z,'blood',7);knock(t,from,dmg>25?.45:.25);t.flinch=.25;t.barT=4;if(from.side===pid&&dir!=='A')hitStop=.075;if(t===me)shake=Math.max(shake,.55);else if(from.side===pid)shake=Math.max(shake,.25);
 if(t===me){$('hurt').style.opacity=1;setTimeout(()=>$('hurt').style.opacity=0,220)}
 if(t.atk&&t.atk.p==='w'&&dmg>12&&!(t===me&&t.atk.hold>.2))t.atk=null;
 if(t.hp<=0){t.hp=0;t.dead=performance.now();t.fall=Math.abs(angle(Math.atan2(from.x-t.x,from.z-t.z)-t.h))<1.7?-1:1;t.atk=t.block=null;if(from.side===pid)reward(t);else if(from.side!=='bandit'&&from.side!=='guard')netSend({k:'kill',to:from.side,side:t.side,kind:t.kind});
  if(t===me)onMyDeath();else if(t.side===pid){const i=S.troops.indexOf(t.rec);if(i>=0)S.troops.splice(i,1);say('☠️ مات من جنودك '+TROOPS[t.kind].n);save()}}}
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
function knock(t,from,d){const l=Math.hypot(t.x-from.x,t.z-from.z)||1;t.x+=(t.x-from.x)/l*d;t.z+=(t.z-from.z)/l*d;collide(t,.38)}

// ===== السهام =====
const arrows=[],arrowGeo=new THREE.CylinderGeometry(.012,.012,.85,5);arrowGeo.rotateX(Math.PI/2);
function shoot(x,y,z,vx,vy,vz,side,dmg,visual){const m=add(arrowGeo,mat(0x5a3a20),x,y,z);arrows.push({m,vx,vy,vz,side,dmg,visual,life:4});SFX.bow(Math.max(0,1-Math.hypot(x-me.x,z-me.z)/40));
 if(!visual)netSend({k:'arrow',a:[x,y,z,vx,vy,vz].map(v=>+v.toFixed(2))})}
function stepArrows(dt){for(let i=arrows.length-1;i>=0;i--){const a=arrows[i],p=a.m.position;a.life-=dt;if(!a.stuck){a.vy-=9*dt;for(let s=0;s<3&&!a.stuck;s++){p.x+=a.vx*dt/3;p.y+=a.vy*dt/3;p.z+=a.vz*dt/3;
    if(p.y<HT(p.x,p.z)||walls.some(w=>p.y<3&&p.x>w.x0&&p.x<w.x1&&p.z>w.z0&&p.z<w.z1&&Math.abs(p.z-RIVER.z)>7)){a.stuck=1;a.life=Math.min(a.life,2)}
    else if(!a.visual){const t=everyone().find(u=>u.side!==a.side&&alive(u)&&hostile(u,{side:a.side})&&Math.hypot(u.x-p.x,u.z-p.z)<.5&&p.y<HT(u.x,u.z)+(u.horse?2.9:1.95));if(t){damage(t,a.dmg,'A',{x:p.x-a.vx,z:p.z-a.vz,side:a.side});a.life=0;break}}}
   a.m.lookAt(p.x+a.vx,p.y+a.vy,p.z+a.vz)}if(a.life<=0){scene.remove(a.m);arrows.splice(i,1)}}}

// ===== حركة الضربة =====
let hitStop=0;const trails=[];
function trail(u,dir){if(dir==='D'||near01(u)<.4)return;const r=(WEAPONS[u.weapon]?.reach||1.5)*.8,g=new THREE.RingGeometry(r*.55,r,24,1,dir==='U'?-.2:-2.75,dir==='U'?2.1:2.35);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xfff1d0,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false})),h=new THREE.Group();h.add(m);h.position.set(u.x,HT(u.x,u.z)+(u.horse?2:1.25),u.z);h.rotation.y=u.h;
 if(dir==='U'){m.rotation.y=-Math.PI/2}else{m.rotation.x=Math.PI/2;m.rotation.y=dir==='R'?.12:-.12}scene.add(h);trails.push({h,m,life:.16})}
function stepTrails(dt){for(let i=trails.length-1;i>=0;i--){const t=trails[i];t.life-=dt;t.m.material.opacity=.34*Math.max(0,t.life/.16);if(t.life<=0){scene.remove(t.h);t.m.geometry.dispose();t.m.material.dispose();trails.splice(i,1)}}}
function stepAtk(u,dt){const a=u.atk;if(!a)return;const spd=WEAPONS[u.weapon]?.spd||1;if(u===me&&hitStop>0){hitStop-=dt;dt*=.08}
 if(a.p==='w'){a.t=Math.min(1,a.t+dt*spd/(u===me?.17:.62));if(a.t>=1){if(a.release){a.p='s';a.t=0;SFX.swing(near01(u));trail(u,a.dir)}else a.hold=(a.hold||0)+dt}}
 else{a.t+=dt*spd/.22;if(!a.hit&&a.t>=.5){a.hit=1;strike(u,a.dir)}if(a.t>=1.55)u.atk=null}}
function strike(u,dir){const w=WEAPONS[u.weapon]||WEAPONS.fist,reach=w.reach+(u.horse?.8:0),power=1+Math.min(.5,(u.atk?.hold||0)*.6);let best=null,bd=1e9;
 for(const t of everyone()){if(t===u||!alive(t)||!hostile(u,t))continue;const d=dist(u,t);if(d>reach+.55||d>=bd)continue;if(Math.abs(angle(Math.atan2(t.x-u.x,t.z-u.z)-u.h))>(dir==='D'?.7:1.5))continue;best=t;bd=d}
 if(best){let dmg=w.dmg*rand(.9,1.15)*(u===me?power*(u.atk?.fin?1.35:1):.7);if(u.horse&&u.speed>6)dmg*=1+u.speed/18;damage(best,dmg,dir,u)}}

// ===== عقل الجنود والأعداء =====
let order='follow';
function think(u,dt){if(u.stun>0&&!u.dead){u.stun-=dt;u.atk=u.block=null;u.speed=0;return}if(!alive(u))return;u.cd-=dt;u.scan=(u.scan||0)-dt;
 if(u.scan<=0){u.scan=.4+Math.random()*.3;let best=null,bd=u.side===pid?(order==='charge'?55:u.bow?30:14):u.bow?32:26;
  for(const t of everyone()){if(!alive(t)||!hostile(u,t))continue;const d=dist(u,t);if(d>=bd&&!(u.hurtBy===t.side&&d<45&&!best))continue;
   if(u.side==='guard'){const c=u.castle;if(Math.abs(t.x-c.x)>23||Math.abs(t.z-c.z)>23)continue}best=t;bd=Math.min(bd,d)}u.target=best}
 const t=alive(u.target)?u.target:null;let tx=null,tz=null,stop=.3,sp=u.horse?8:3.6;
 if(t){const d=dist(u,t);u.h=Math.atan2(t.x-u.x,t.z-u.z);const reach=(WEAPONS[u.weapon]?.reach||1.5)+(u.horse?.8:0);
  const ranged=u.bow&&d>6;if(u.useBow!==ranged){u.useBow=ranged}
  if(ranged){if(d>26){tx=t.x;tz=t.z}else if(u.cd<=0){u.aim=(u.aim||0)+dt;if(u.aim>1.1){const v=30,dy=HT(t.x,t.z)-HT(u.x,u.z)+1.1-1.45,tt=d/v,err=(1-u.skill)*.09;const h=u.h+rand(-err,err);shoot(u.x,HT(u.x,u.z)+1.45,u.z,Math.sin(h)*v,(dy+4.5*tt*tt)/tt+rand(-err,err)*v*.4,Math.cos(h)*v,u.side,u.side===pid?16:11);u.aim=0;u.cd=rand(1.6,2.8)}}}
  else{if(d>reach*.85){tx=t.x;tz=t.z;stop=reach*.8}else if(!u.atk&&u.cd>.5&&!u.block){const sd=u.seed%2?1:-1;tx=u.x+Math.cos(u.h)*sd;tz=u.z-Math.sin(u.h)*sd;stop=.05;sp=.9}
   const busy=u.side!==pid&&everyone().filter(o=>o!==u&&o.atk&&o.target===t).length>=2;if(!u.atk&&u.cd<=0&&d<reach+.3&&!busy){u.atk={dir:'UDLR'[Math.random()*4|0],p:'w',t:0,release:1};u.cd=rand(1.5,2.9)-u.skill*.8;u.block=null}
   else if(!u.atk){const a=t.atk;if(a&&d<4){if(u.seen!==a){u.seen=a;u.blockOk=Math.random()<u.skill*.85;u.react=rand(.1,.3)}u.react-=dt;if(u.react<=0)u.block=u.blockOk?need(a.dir):u.shield&&Math.random()<.02?'D':u.block}else u.block=null}}}
 else{u.useBow=false;u.block=null;u.aim=0;
  if(u.side===pid){if(order==='follow'){const i=u.slot||0,row=Math.floor(i/6),k=i%6,sd=k%2?1:-1,col=sd*(2.2+(k>>1)*1.5),back=.4+row*1.8+(k>>1)*.5,f=me.h;tx=me.x-Math.sin(f)*back+Math.cos(f)*col;tz=me.z-Math.cos(f)*back-Math.sin(f)*col;stop=.6;sp=u.horse?10:6.4;
     if(dist(u,me)>38){u.x=me.x-Math.sin(f)*4;u.z=me.z-Math.cos(f)*4}}else if(order==='hold'){tx=u.hx;tz=u.hz}}
  else{u.wait=(u.wait||0)-dt;if(u.wait<=0){u.wait=rand(4,10);const home=u.home;u.wx=home.x+rand(-7,7);u.wz=home.z+rand(-7,7)}tx=u.wx;tz=u.wz;sp=1.4;stop=.8}}
 if(u.atk)sp*=.35;u.speed=0;
 if(tx!=null&&!u.aim){const d=Math.hypot(tx-u.x,tz-u.z);if(d>stop){const k=Math.min(d,sp*dt),dx=(tx-u.x)/d,dz=(tz-u.z)/d,ox=u.x,oz=u.z;u.x+=dx*k;u.z+=dz*k;collide(u,u.horse?.7:.38);
    // إذا علگ بحايط يلف حواليه
    if(Math.hypot(u.x-ox,u.z-oz)<k*.35){u.side_=u.side_||(Math.random()<.5?1:-1);u.x+=-dz*k*u.side_;u.z+=dx*k*u.side_;collide(u,.38)}
    u.speed=Math.min(sp,Math.hypot(u.x-ox,u.z-oz)/Math.max(dt,.001));if(!t)u.h=Math.atan2(dx,dz)}else if(!t&&u.side===pid)u.h=me.h}
 for(const o of local.values()){if(o===u||!alive(o))continue;const dx=u.x-o.x,dz=u.z-o.z,d=Math.hypot(dx,dz);if(d<.7&&d>.01){u.x+=dx/d*(.7-d)*.5;u.z+=dz/d*(.7-d)*.5}}
 stepAtk(u,dt)}

// ===== جنودي =====
function syncTroops(){const have=new Set([...local.values()].filter(u=>u.side===pid).map(u=>u.rec));let i=0;
 for(const rec of S.troops){if(!have.has(rec)){const T=TROOPS[rec.t],u=newUnit({side:pid,kind:rec.t,weapon:T.weapon,armor:T.armor,shield:T.shield,bow:T.bow,skill:T.skill,hp:T.hp,horse:T.horse,rec,faction:S.faction,x:me.x-2+i%4,z:me.z+2+(i/4|0)});u.hx=u.x;u.hz=u.z;local.set(u.id,u)}i++}
 let k=0;for(const u of local.values())if(u.side===pid){if(!S.troops.includes(u.rec)){if(!u.dead||performance.now()-u.dead>20000){dropView(u);local.delete(u.id)}}else{u.slot=k++;u.faction=S.faction}}}
// ===== العالم (قطاع الطرق وحراس القلاع) يديره المضيف =====
const campT=CAMPS.map(()=>0),castleT={};
const playersPos=()=>[me,...[...remote.values()].filter(u=>u.kind==='player')];
const ownerOfCastle=id=>S.castles[id]?{side:pid,at:S.castles[id]}:[...others].map(([k,o])=>o.own?.[id]?{side:k,at:o.own[id],name:o.name,faction:o.faction}:null).find(Boolean)||null;
function world(dt){const P=playersPos(),close=(p,d)=>P.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<d);
 CAMPS.forEach((c,i)=>{const mine=[...local.values()].filter(u=>u.camp===i);
  if(!close(c,110)){mine.forEach(u=>{dropView(u);local.delete(u.id)});return}
  campT[i]-=dt;if(campT[i]<=0&&mine.filter(alive).length<c.n&&(!mine.length||!close(c,30))){const first=!mine.length,count=first?c.n:1;for(let k=0;k<count;k++){const r=Math.random(),u=newUnit({side:'bandit',kind:r<.2?'archer':'bandit',camp:i,home:c,x:c.x+rand(-6,6),z:c.z+rand(-2,7),hp:r>.85?95:60,weapon:r>.85?'axe':r<.45?'dagger':'club',armor:r>.6?'padded':'rags',bow:r<.2,skill:r>.85?.5:.2});u.wx=u.x;u.wz=u.z;local.set(u.id,u)}campT[i]=30}});
 for(const c of CASTLES){const mine=[...local.values()].filter(u=>u.castle===c);
  if(ownerOfCastle(c.id)||!close(c,95)){if(mine.length||ownerOfCastle(c.id)){mine.forEach(u=>{dropView(u);local.delete(u.id)});castleT[c.id]=ownerOfCastle(c.id)?0:castleT[c.id]}continue}
  if(!mine.length){for(let k=0;k<c.guards;k++){const boss=k===0,arch=k%4===3,x=c.x+rand(-15,15),z=c.z+rand(-6,16);const u=newUnit({side:'guard',kind:'guard',castle:c,home:{x,z},x,z,hp:boss?220:arch?80:110,weapon:boss?'scimitar':arch?'dagger':k%2?'spear':'sword',armor:boss?'lamellar':'mail',shield:!arch,bow:arch,skill:boss?.75:.45});u.wx=x;u.wz=z;local.set(u.id,u)}}}
 for(const[id,u]of local)if(u.side!==pid&&u.dead&&performance.now()-u.dead>25000&&u.camp!=null){dropView(u);local.delete(id)}}
