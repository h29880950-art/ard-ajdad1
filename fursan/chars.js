// الشخصيات: أجسام بشرية حقيقية (Microsoft Rocketbox، ترخيص MIT) + دروع وسلاح تنلبس على العظام، والخيل
const loader=new THREE.GLTFLoader(),texL=new THREE.TextureLoader(),mcache={};
const tex=(k,n,ext)=>{const t=texL.load('../models/'+k+'_'+n+'.'+ext);t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
function model(k){return mcache[k]||(mcache[k]=new Promise((ok,no)=>loader.load('../models/'+k+'.glb',g=>{const mats={};g.scene.traverse(m=>{if(!m.isMesh)return;const part=m.material.name.split('_').pop();
   if(!mats[part]){const a=part==='opacity';mats[part]=new THREE.MeshStandardMaterial({skinning:true,map:tex(k,part+'_color',a?'png':'jpg'),roughness:part==='head'?.62:.9,alphaTest:a?.45:0,side:a||part==='keffiyeh'?THREE.DoubleSide:THREE.FrontSide})}
   m.material=mats[part];m.userData.part=part;m.castShadow=true;m.frustumCulled=false});ok(g.scene)},undefined,e=>{delete mcache[k];no(e)})))}
const tintCache=new Map();
function tinted(m,c){const k=m.uuid+c;let t=tintCache.get(k);if(!t){t=m.clone();t.color=new THREE.Color(c);tintCache.set(k,t)}return t}

const WEAPONS={fist:{n:'إيدك',dmg:6,reach:1.5,spd:1.25,price:0},club:{n:'هراوة',dmg:14,reach:1.9,spd:1.05,price:60},dagger:{n:'خنجر',dmg:18,reach:1.6,spd:1.4,price:150},
 sword:{n:'سيف عراقي',dmg:30,reach:2.3,spd:1.05,price:700},scimitar:{n:'سيف دمشقي',dmg:40,reach:2.35,spd:1.12,price:2200},axe:{n:'فاس حرب',dmg:44,reach:2.1,spd:.82,price:1300},spear:{n:'رمح',dmg:28,reach:3.1,spd:.92,price:450}};
const ARMORS={rags:{n:'ملابس عتيگة',red:0,price:0},padded:{n:'دثار مبطّن',red:.18,price:250},mail:{n:'درع زرد وخوذة',red:.38,price:1400},lamellar:{n:'درع فارس كامل',red:.55,price:4200}};

const IRON=()=>mat(0xc9ced6,null,{metalness:.85,roughness:.32}),GOLD=()=>mat(0xd8a94a,null,{metalness:.8,roughness:.35}),DARK=()=>mat(0x3a2414,'wood');
const G3=()=>new THREE.Group();
function weaponMesh(k){const g=G3();const P=(geo,m,x,y,z)=>{const o=add(geo,m,x,y,z,g);return o};
 if(k==='sword'||k==='scimitar'||k==='dagger'){const L=k==='dagger'?.34:.9,curve=k==='sword'?0:k==='dagger'?.09:.14;const s=new THREE.Shape();s.moveTo(0,-.028);s.quadraticCurveTo(L*.6,-.03-curve*.3,L,curve);s.quadraticCurveTo(L*.6,.045-curve*.1,0,.032);
  const b=P(new THREE.ExtrudeGeometry(s,{depth:.008,bevelEnabled:false}),IRON(),0,0,.09);b.rotation.y=-Math.PI/2;b.position.x=.004;P(new THREE.BoxGeometry(.035,.19,.035),GOLD(),0,0,.075);P(new THREE.CylinderGeometry(.019,.019,.15,8),DARK(),0,0,-.015).rotation.x=Math.PI/2;P(new THREE.SphereGeometry(.028,8,6),GOLD(),0,0,-.1)}
 else if(k==='club'){P(new THREE.CylinderGeometry(.055,.022,.75,8),DARK(),0,0,.3).rotation.x=Math.PI/2}
 else if(k==='axe'){P(new THREE.CylinderGeometry(.022,.022,1,8),DARK(),0,0,.35).rotation.x=Math.PI/2;const s=new THREE.Shape();s.moveTo(0,-.06);s.quadraticCurveTo(.2,-.2,.24,0);s.quadraticCurveTo(.2,.2,0,.06);const b=P(new THREE.ExtrudeGeometry(s,{depth:.025,bevelEnabled:false}),IRON(),.012,0,.76);b.rotation.y=-Math.PI/2;b.rotation.x=0;b.rotation.z=Math.PI/2}
 else if(k==='spear'){P(new THREE.CylinderGeometry(.022,.022,2.3,8),DARK(),0,0,.55).rotation.x=Math.PI/2;P(new THREE.ConeGeometry(.05,.3,6),IRON(),0,0,1.83).rotation.x=Math.PI/2;P(new THREE.SphereGeometry(.05,8,6),mat(0x8a1f1f),0,0,1.65)}
 return g}
function bowMesh(){const g=G3();add(new THREE.TorusGeometry(.6,.018,6,24,2.1),DARK(),0,0,-.55,g).rotation.set(0,-Math.PI/2,-1.05);add(new THREE.CylinderGeometry(.004,.004,1.04,4),mat(0xeeeeee),0,0,-.25,g);return g}
function shieldMesh(color){const g=G3();const d=add(new THREE.SphereGeometry(.5,20,8,0,6.3,0,.72),mat(color,null,{roughness:.6,side:THREE.DoubleSide}),0,0,-.37,g);d.rotation.x=Math.PI/2;add(new THREE.TorusGeometry(.33,.022,8,28),IRON(),0,0,0,g);add(new THREE.SphereGeometry(.075,12,8),GOLD(),0,0,.13,g);for(let a=0;a<8;a++)add(new THREE.SphereGeometry(.016,6,5),GOLD(),Math.cos(a*.785)*.23,Math.sin(a*.785)*.23,.07,g);return g}

const Q=()=>new THREE.Quaternion(),V=()=>new THREE.Vector3(),EU=new THREE.Euler(),tmp=Q(),inv=Q();
function rig(root){const bones={};root.traverse(b=>{if(b.name.startsWith('Bip01'))bones[b.name.replace(/_/g,' ')]=b});root.updateMatrixWorld(true);const list=[],pos=b=>b.getWorldPosition(V());
 const push=(b,i,joints,base)=>list.push({b,i,joints,base,parentRest:b.parent.getWorldQuaternion(Q()),want:Q(),up:null});
 const sp=bones['Bip01 Spine1'];if(sp)push(sp,0,['spine'],sp.getWorldQuaternion(Q()));
 for(const[side,i,sx]of[['R',0,-1],['L',1,1]])for(const[name,child,dir,joints]of[['UpperArm','Forearm',[sx*.09,-1,0],['arms']],['Forearm','Hand',[sx*.03,-1,.04],['arms','elbows']],['Thigh','Calf',[sx*.015,-1,0],['legs']],['Calf','Foot',[0,-1,-.02],['legs','knees']]]){
  const b=bones['Bip01 '+side+' '+name],c=bones['Bip01 '+side+' '+child];if(!b||!c)continue;const d=pos(c).sub(pos(b)).normalize();push(b,i,joints,Q().setFromUnitVectors(d,V().fromArray(dir).normalize()).multiply(b.getWorldQuaternion(Q())))}
 for(const e of list){let p=e.b.parent;while(p&&!e.up){const u=list.find(o=>o.b===p);if(u){e.up=u;e.mid=Q().copy(u.b.getWorldQuaternion(Q())).invert().multiply(e.parentRest)}p=p.parent}}
 return{list,bones}}
function drive(c){for(const r of c.rig.list){tmp.set(0,0,0,1);for(const j of r.joints)tmp.multiply(j==='spine'?c.j.spine.quaternion:c.j[j][r.i].quaternion);
  if(r.joints[0]==='spine'){r.want.copy(tmp).multiply(r.base);inv.copy(r.parentRest).invert()}
  else{ // اللي فوقه الجذع (الأذرع) تدور وياه
   const torso=r.up&&r.joints[0]==='arms';if(torso)r.want.copy(c.j.spine.quaternion).multiply(tmp).multiply(r.base);else r.want.copy(tmp).multiply(r.base);
   if(r.up){const u=r.up,pw=Q().copy(u.want).multiply(r.mid);inv.copy(pw).invert()}else inv.copy(r.parentRest).invert()}
  r.b.quaternion.copy(inv).multiply(r.want)}}

// look: {m, tint, female}
function makeChar(look){const g=G3(),body=G3();g.add(body);const o=()=>new THREE.Object3D();
 const c={g,body,look,j:{spine:o(),arms:[o(),o()],elbows:[o(),o()],legs:[o(),o()],knees:[o(),o()]},rig:null,gear:{},want:{},items:[],ph:Math.random()*7,walkA:0};
 scene.add(g);
 model(look.m).then(src=>{const root=THREE.SkeletonUtils.clone(src);if(look.tint!=null)root.traverse(m=>{if(m.isMesh&&(m.userData.part==='body'||m.userData.part==='keffiyeh'))m.material=tinted(m.material,look.tint)});
  const bb=new THREE.Box3();root.updateMatrixWorld(true);root.traverse(b=>{if(b.isBone)bb.expandByPoint(b.getWorldPosition(V()))});
  const H=look.female?1.7:1.8,s=H*.93/(bb.max.y-bb.min.y),holder=G3();holder.scale.setScalar(s);holder.position.y=-bb.min.y*s;holder.add(root);c.rig=rig(root);body.add(holder);c.holder=holder;equip(c,c.want)}).catch(()=>{});
 return c}
// يلبس السلاح والدرع: نوقف الجسم بوقفة محايدة ونثبت القطع على العظام
function equip(c,gear){c.want=gear;if(!c.rig)return;const k=JSON.stringify(gear);if(k===c.gearKey)return;c.gearKey=k;
 for(const it of c.items)it.parent?.remove(it);c.items=[];
 const sp=c.g.position.clone(),sr=c.g.rotation.clone(),br=c.body.rotation.x,by=c.body.position.y;c.g.position.set(0,0,0);c.g.rotation.set(0,0,0);c.body.rotation.x=0;c.body.position.y=0;
 const saved=[c.j.spine,...c.j.arms,...c.j.elbows,...c.j.legs,...c.j.knees].map(x=>[x,x.quaternion.clone()]);saved.forEach(([x])=>x.quaternion.set(0,0,0,1));drive(c);c.g.updateMatrixWorld(true);
 const B=c.rig.bones,P=n=>B['Bip01 '+n]?.getWorldPosition(V());
 const put=(bone,item,pos)=>{const b=B['Bip01 '+bone];if(!b||!pos)return;item.position.add(pos);c.g.add(item);item.updateMatrixWorld(true);b.attach(item);c.items.push(item)};
 const{weapon,armor,shield,bow,team=0x6b5a3a,hat}=gear;
 if(weapon&&weapon!=='fist'){const w=weaponMesh(weapon);w.rotation.x=weapon==='spear'?-.35:-.12;put('R Hand',w,P('R Hand')?.add(V().set(.02,-.07,.01)))}
 if(shield){const s=shieldMesh(team);s.rotation.y=1.25;put('L Forearm',s,P('L Forearm')?.lerp(P('L Hand'),.6).add(V().set(.09,0,.02)))}
 if(bow){const s=bowMesh();put('L Hand',s,P('L Hand')?.add(V().set(0,-.08,.02)))}
 const chest=P('Spine2'),hip=P('Pelvis'),head=P('Head'),neck=P('Neck');
 const tube=(rt,rb,h,m,zs=.74,open=true)=>{const x=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18,1,open),m);x.scale.z=zs;x.castShadow=true;return x};
 const fem=c.look.female;
 if(armor&&armor!=='rags'&&chest&&hip){const m=armor==='mail'?mat(0xdde2ea,'mail',{metalness:.65,roughness:.42,side:THREE.DoubleSide}):armor==='lamellar'?mat(0xffffff,'lamellar',{metalness:.55,roughness:.4,side:THREE.DoubleSide}):mat(team,'cloth',{side:THREE.DoubleSide});
  const top=neck.y-.09,low=hip.y+.02,h=top-low,t=G3();const a=tube(.19,.172,h*.6,m,.72);a.position.y=h*.2;t.add(a);const sh=tube(.11,.19,.13,m,.72);sh.position.y=h*.5+.06;t.add(sh);put('Spine1',t,V().set(0,(top+low)/2,chest.z+.005));
  const sk=G3(),s1=tube(.178,.235,.36,m,.76);s1.position.y=-.14;sk.add(s1);const belt=tube(.184,.184,.07,mat(0x3a2414),.76);belt.position.y=.04;sk.add(belt);const bk=new THREE.Mesh(new THREE.BoxGeometry(.07,.06,.02),GOLD());bk.position.set(0,.04,.145);sk.add(bk);put('Pelvis',sk,V().set(0,hip.y,hip.z));
  const sash=tube(.196,.178,.09,mat(team,'cloth',{side:THREE.DoubleSide}),.74);put('Spine',sash,V().set(0,low+.17,chest.z+.005));
  if(armor==='lamellar')for(const[n,sx]of[['R UpperArm',-1],['L UpperArm',1]]){const s=new THREE.Mesh(new THREE.SphereGeometry(.11,12,8,0,6.3,0,1.7),mat(0xffffff,'lamellar',{metalness:.6,roughness:.4,side:THREE.DoubleSide}));s.scale.set(1,.85,1.05);put(n,s,P(n)?.add(V().set(sx*.02,-.02,0)))}}
 if((armor==='mail'||armor==='lamellar'||hat)&&head){const h=G3(),ir=armor==='lamellar'?GOLD():IRON();const dome=new THREE.Mesh(new THREE.SphereGeometry(.123,18,10,0,6.3,0,1.45),ir);dome.scale.set(1,1.05,1.12);h.add(dome);const tip=new THREE.Mesh(new THREE.ConeGeometry(.045,.13,10),ir);tip.position.y=.175;h.add(tip);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.123,.013,6,24),GOLD());rim.rotation.x=Math.PI/2;rim.scale.y=1.12;rim.position.y=.02;h.add(rim);const av=new THREE.Mesh(new THREE.CylinderGeometry(.124,.15,.19,18,1,true,.85,4.6),mat(0xdde2ea,'mail',{metalness:.65,roughness:.42,side:THREE.DoubleSide}));av.position.y=-.08;h.add(av);
  if(armor==='lamellar'){const pl=new THREE.Mesh(new THREE.ConeGeometry(.035,.22,8),mat(team));pl.position.set(0,.3,-.02);pl.rotation.x=-.35;h.add(pl)}
  h.traverse(x=>x.castShadow=true);put('Head',h,V().set(0,head.y+(fem?.07:.085),head.z+.012))}
 saved.forEach(([x,q])=>x.quaternion.copy(q));c.g.position.copy(sp);c.g.rotation.copy(sr);c.body.rotation.x=br;c.body.position.y=by}

const set=(o,x=0,y=0,z=0)=>{o.quaternion.setFromEuler(EU.set(x,y,z,'YXZ'))};
const L=(a,b,t)=>a+(b-a)*t,L3=(a,b,t)=>a.map((v,i)=>L(v,b[i],t)),ease=t=>t*t*(3-2*t);
// وضعيات الضرب: [كتف x,y,z، كوع x، جذع y]
const SWING={U:[[-2.75,0,-.25,-1.15,.15],[-.55,0,.05,-.15,-.2]],D:[[.55,0,-.2,-1.9,-.3],[-1.45,0,.12,-.05,.25]],R:[[-1.25,-1.25,-.5,-.7,-.65],[-1.35,.85,0,-.25,.55]],L:[[-1.45,1.05,0,-1.2,.6],[-1.25,-1,-.45,-.25,-.55]]};
const BLOCK={U:[-2.3,.7,-.1,-1.15],D:[-.75,.5,0,-.75],R:[-1.1,-.55,-.35,-1.5],L:[-1.1,.85,0,-1.55]};
// st: {speed, atk:{dir,p:'w'|'s',t}, block, dead, ride, aim, work}
function animate(c,dt,st){const j=c.j,sp=st.speed||0,now=performance.now()/1000;
 c.walkA=L(c.walkA,sp>.3?1:0,Math.min(1,dt*9));c.ph+=dt*(sp>.3?3.2+sp*1.25:0);const a=c.walkA,run=clamp((sp-3)/3,0,1),s=Math.sin(c.ph),co=Math.cos(c.ph);
 let lean=run*.16*a,tw=a*s*.08,arm=[[s*a*(.45+run*.4)+Math.sin(now*1.7+c.ph)*.02,0,-.06],[-s*a*(.45+run*.4),0,.06]],el=[-.16-a*run*.8,-.16-a*run*.8];
 const armed=c.want.weapon&&c.want.weapon!=='fist';if(armed){arm[0]=[arm[0][0]*.4-.18,0,-.14];el[0]=-.75}
 if(c.want.shield){arm[1]=[arm[1][0]*.35-.25,0,.14];el[1]=-.95}
 if(st.work){const k=Math.sin(now*7);arm[0]=[-1.6+k*.9,0,-.05];el[0]=-.6+k*.3;arm[1]=[-1.3+k*.7,0,.05];el[1]=-.7;lean=.18-k*.14}
 if(st.aim){arm[1]=[-1.52,.12,.02];el[1]=-.04;arm[0]=[-1.45,.75,-.5];el[0]=-2.1;tw=-.35}
 if(st.block){const b=BLOCK[st.block];arm[0]=[b[0],b[1],b[2]];el[0]=b[3];if(c.want.shield){arm[1]=st.block==='U'?[-2.2,-.5,.1]:st.block==='D'?[-.9,-.55,.1]:[-1.35,st.block==='L'?-.2:-.8,.1];el[1]=-1.15}}
 if(st.atk){const{dir,p,t}=st.atk,[from,to]=SWING[dir],base=[arm[0][0],arm[0][1],arm[0][2],el[0],tw];const v=p==='w'?L3(base,from,ease(Math.min(1,t))):t<1?L3(from,to,ease(Math.max(0,t))):L3(to,base,ease(clamp((t-1)/.8,0,1)));
  arm[0]=[v[0],v[1],v[2]];el[0]=v[3];tw=v[4]}
 for(let i=0;i<2;i++){set(j.arms[i],...arm[i]);set(j.elbows[i],el[i])}
 if(st.ride){const run2=st.ride>9;for(let i=0;i<2;i++){const d=i?1:-1;set(j.legs[i],-1.15-(run2?.1:0),0,d*.42);set(j.knees[i],1.25,0,-d*.2)}lean=run2?.3:.04}
 else for(let i=0;i<2;i++){const d=i?-1:1,amp=(.48+run*.35)*a;set(j.legs[i],s*d*amp,0,(i?1:-1)*.02);set(j.knees[i],Math.max(0,-co*d)*(1.05+run*.5)*a+.04)}
 set(j.spine,lean,tw,0);
 c.body.position.y=st.ride?0:Math.abs(co)*(.03+run*.06)*a;
 c.body.rotation.x=L(c.body.rotation.x,st.dead?-1.53:0,Math.min(1,dt*7));if(st.dead)c.body.position.y=.14;
 if(c.rig&&c.g.visible)drive(c)}
function removeChar(c){scene.remove(c.g)}

// ===== الخيل =====
const ball=(rx,ry,rz,col,x,y,z,p)=>{const m=add(new THREE.SphereGeometry(1,16,12),mat(col,null,{roughness:.72}),x,y,z,p);m.scale.set(rx,ry,rz);return m};
const limb=(r1,r2,h,col,p,y=0)=>add(new THREE.CylinderGeometry(r1,r2,h,10),mat(col,null,{roughness:.72}),0,y-h/2,0,p);
const HORSES={kdish:{n:'كديش',price:400,sp:9.5,c:0x8a6a45,m:0x4a3520},kuhail:{n:'كحيلان عربي',price:1800,sp:12,c:0x6b2f14,m:0x1c0f08},ashhab:{n:'أشهب أصيل',price:5000,sp:14.5,c:0xe8e4da,m:0x8a847a}};
function makeHorse(kind){const{c,m:mane}=HORSES[kind],g=G3(),legs=[],knees=[];g.rotation.order='YXZ';scene.add(g);ball(.34,.38,.74,c,0,1.12,0,g);ball(.31,.37,.3,c,0,1.14,.45,g);ball(.33,.37,.32,c,0,1.17,-.45,g);
 const N=G3();N.position.set(0,1.35,.6);g.add(N);const E=(rx,ry,rz,col,x,y,z)=>ball(rx,ry,rz,col,x,y-1.35,z-.6,N);
 add(new THREE.CylinderGeometry(.14,.24,.85,14),mat(c),0,.23,.16,N).rotation.x=.6;E(.14,.16,.22,c,0,1.96,1.04);E(.095,.11,.27,c,0,1.86,1.3).rotation.x=.45;E(.09,.08,.09,0x3a2a22,0,1.74,1.5);
 for(const x of[-.085,.085]){add(new THREE.ConeGeometry(.045,.19,8),mat(c),x,.82,.38,N);E(.028,.032,.03,0x0c0804,x*1.45,2,1.14)}
 for(let i=0;i<9;i++)E(.045,.15,.11,mane,0,2.06-i*.075,.86-i*.062).rotation.x=.6;
 const tail=G3();tail.position.set(0,1.32,-.74);tail.rotation.x=.42;g.add(tail);limb(.07,.13,.55,mane,tail);limb(.13,.03,.4,mane,tail,-.55);
 ball(.355,.09,.34,0x8f2430,0,1.44,-.02,g);ball(.2,.09,.28,0x3a2718,0,1.52,-.02,g);ball(.12,.11,.07,0x3a2718,0,1.57,.2,g);
 for(const x of[-.2,.2])for(const z of[-.5,.5]){const l=G3();l.position.set(x,.98,z);g.add(l);limb(.13,.075,.42,c,l);const n=G3();n.position.y=-.42;l.add(n);limb(.072,.052,.46,c,n);add(new THREE.CylinderGeometry(.07,.1,.12,12),mat(0x1a1009),0,-.5,.01,n);legs.push(l);knees.push(n)}
 return{g,legs,knees,neck:N,tail,phase:0,bob:0}}
function gait(h,dt,speed){const run=speed>8,trot=!run&&speed>3.5;
 if(speed>.4){h.phase+=dt*(run?speed*.95:trot?speed*1.45:speed*2.2+2);const off=run?[0,3.5,.55,4.1]:trot?[0,Math.PI,Math.PI,0]:[0,Math.PI/2,Math.PI,Math.PI*1.5],amp=run?.72:trot?.5:.34;
  h.legs.forEach((l,i)=>{const p=h.phase+off[i];l.rotation.x=Math.sin(p)*amp;h.knees[i].rotation.x=Math.max(0,-Math.cos(p))*(i%2?1.35:.85)*(run?1.1:trot?.9:.55)});
  h.bob=run?Math.max(0,Math.sin(h.phase+.6))*.17:trot?Math.abs(Math.sin(h.phase))*.09:.01;h.g.rotation.x=run?Math.sin(h.phase+2.2)*.06:0;h.neck.rotation.x=(run?.22:.03)+Math.sin(h.phase*(trot?2:1))*(run?.13:.05);h.tail.rotation.x=.42+Math.min(.75,speed*.055)}
 else{h.legs.forEach((l,i)=>{l.rotation.x*=.85;h.knees[i].rotation.x*=.85});h.bob*=.85;h.g.rotation.x*=.85;h.neck.rotation.x+=(Math.sin(performance.now()/1300+h.phase)*.04-h.neck.rotation.x)*.05;h.tail.rotation.x=.42}
 h.g.position.y=h.bob}
