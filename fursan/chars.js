// الشخصيات: أجسام بشرية حقيقية (Microsoft Rocketbox، ترخيص MIT) + دروع وسلاح تنلبس على العظام، والخيل
const loader=new THREE.GLTFLoader(),texL=new THREE.TextureLoader(),mcache={};
const tex=(k,n,ext)=>{const t=texL.load('../models/'+k+'_'+n+'.'+ext);t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
function model(k){return mcache[k]||(mcache[k]=new Promise((ok,no)=>loader.load('../models/'+k+'.glb',g=>{const mats={};g.scene.traverse(m=>{if(!m.isMesh)return;const part=m.material.name.split('_').pop();
   if(!mats[part]){const a=part==='opacity';mats[part]=new THREE.MeshStandardMaterial({skinning:true,map:tex(k,part+'_color',a?'png':'jpg'),roughness:part==='head'?.62:.9,alphaTest:a?.45:0,side:a||part==='keffiyeh'?THREE.DoubleSide:THREE.FrontSide})}
   m.material=mats[part];m.userData.part=part;m.castShadow=true;m.frustumCulled=false});ok(g.scene)},undefined,e=>{delete mcache[k];no(e)})))}
const outfitTex={};const outfitMap=n=>outfitTex[n]||(outfitTex[n]=(()=>{const t=texL.load('tex/o_'+n+'.jpg');t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})());
const outfitCache=new Map();function dressed(m,n){const k=m.uuid+n;let t=outfitCache.get(k);if(!t){t=m.clone();t.map=outfitMap(n);const metal=n==='mail'||n==='lamellar';t.metalness=metal?.45:0;t.roughness=metal?.48:.92;outfitCache.set(k,t)}return t}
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
function toolMesh(k){if(k==='axe')return weaponMesh('axe');const g=G3();
 if(k==='pick'){add(new THREE.CylinderGeometry(.022,.026,.95,8),DARK(),0,0,.33,g).rotation.x=Math.PI/2;for(const s of[-1,1]){const t=add(new THREE.ConeGeometry(.036,.3,6),IRON(),0,s*.14,.78-.025,g);t.rotation.x=s>0?-.22:Math.PI+.22}}
 else if(k==='hammer'){add(new THREE.CylinderGeometry(.018,.022,.42,8),DARK(),0,0,.13,g).rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.08,.2,.09),IRON(),0,0,.34,g)}
 else if(k==='sickle'){add(new THREE.CylinderGeometry(.022,.022,.18,8),DARK(),0,0,.02,g).rotation.x=Math.PI/2;const t=add(new THREE.TorusGeometry(.19,.014,6,20,3.9),IRON(),0,0,.28,g);t.rotation.set(0,Math.PI/2,-1.2)}
 else if(k==='rod'){add(new THREE.CylinderGeometry(.008,.022,2.4,7),mat(0x8a6a3a,'wood'),0,0,1.1,g).rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.003,.003,1.9,4),mat(0xdddddd),0,-.95,2.3,g)}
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
 model(look.m).then(src=>{const root=THREE.SkeletonUtils.clone(src);root.traverse(m=>{if(m.isMesh&&m.userData.part==='body')m.material=look.outfit?dressed(m.material,look.outfit):m.material;if(m.isMesh&&m.userData.part==='body'&&look.tint!=null)m.material=tinted(m.material,look.tint)});
  const bb=new THREE.Box3();root.updateMatrixWorld(true);root.traverse(b=>{if(b.isBone)bb.expandByPoint(b.getWorldPosition(V()))});
  const H=look.female?1.7:1.8,s=H*.93/(bb.max.y-bb.min.y),holder=G3();holder.scale.setScalar(s);holder.position.y=-bb.min.y*s;holder.add(root);c.rig=rig(root);body.add(holder);c.holder=holder;mocapRig(c);equip(c,c.want)}).catch(()=>{});
 return c}
// يلبس السلاح والدرع: نوقف الجسم بوقفة محايدة ونثبت القطع على العظام
function equip(c,gear){c.want=gear;if(!c.rig)return;const k=JSON.stringify(gear);if(k===c.gearKey)return;c.gearKey=k;
 for(const it of c.items)it.parent?.remove(it);c.items=[];c.wpn=null;
 const sp=c.g.position.clone(),sr=c.g.rotation.clone(),br=c.body.rotation.x,by=c.body.position.y;c.g.position.set(0,0,0);c.g.rotation.set(0,0,0);c.body.rotation.x=0;c.body.position.y=0;
 const saved=[c.j.spine,...c.j.arms,...c.j.elbows,...c.j.legs,...c.j.knees].map(x=>[x,x.quaternion.clone()]);saved.forEach(([x])=>x.quaternion.set(0,0,0,1));restPose(c);drive(c);c.g.updateMatrixWorld(true);
 const B=c.rig.bones,P=n=>B['Bip01 '+n]?.getWorldPosition(V());
 const put=(bone,item,pos)=>{const b=B['Bip01 '+bone];if(!b||!pos)return;item.position.add(pos);c.g.add(item);item.updateMatrixWorld(true);b.attach(item);c.items.push(item)};
 const{weapon,armor,shield,bow,team=0x6b5a3a,hat,tool}=gear;
 if(tool==='crate'){const b=G3();add(boxGeo(.52,.4,.42),mat(0x9a7448,'wood'),0,0,0,b);for(const y of[-.13,.13])add(new THREE.BoxGeometry(.535,.03,.435),DARK(),0,y,0,b);put('Spine2',b,P('Head')?.add(V().set(.03,.02,-.3)))}
 else if(tool==='sack'){const b=G3(),m=mat(0xb89a68,'cloth');const s=add(new THREE.SphereGeometry(.27,12,10),m,0,0,0,b);s.scale.set(1,.85,.9);add(new THREE.CylinderGeometry(.07,.11,.14,8),m,0,.27,0,b);put('Spine2',b,P('Head')?.add(V().set(.14,.02,-.24)))}
 else if(tool){const t=toolMesh(tool);t.rotation.x=tool==='rod'?-.42:-.1;put('R Hand',t,P('R Hand')?.add(V().set(.02,-.07,.01)))}
 if(weapon&&weapon!=='fist'){const w=weaponMesh(weapon);w.rotation.x=weapon==='spear'?-.35:-.12;put('R Hand',w,P('R Hand')?.add(V().set(.02,-.07,.01)));
  // وضعية ثانية للسلاح: ممدود ويه الإيد وقت الضربة
  if(w.parent){const q0=w.quaternion.clone(),ext=Q().setFromEuler(EU.set(1.35,0,0,'XYZ')),pw=w.parent.getWorldQuaternion(Q()).invert();c.wpn={o:w,q0,q1:pw.multiply(ext)}}}
 if(shield){const s=shieldMesh(team);s.rotation.y=1.25;put('L Forearm',s,P('L Forearm')?.lerp(P('L Hand'),.6).add(V().set(.09,0,.02)))}
 if(bow){const s=bowMesh();put('L Hand',s,P('L Hand')?.add(V().set(0,-.08,.02)))}
 const chest=P('Spine2'),hip=P('Pelvis'),head=P('Head'),neck=P('Neck');
 const tube=(rt,rb,h,m,zs=.74,open=true)=>{const x=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,18,1,open),m);x.scale.z=zs;x.castShadow=true;return x};
 const fem=c.look.female,steel=mat(0xaab0b8,null,{metalness:.9,roughness:.38,envMapIntensity:1}),leather=mat(0x3a2414,'cloth');
 if(!fem&&hip){const sk=G3();const belt=tube(.182,.184,.075,leather,.78);belt.position.y=.05;sk.add(belt);const bk=new THREE.Mesh(new THREE.BoxGeometry(.065,.06,.02),GOLD());bk.position.set(0,.05,.146);sk.add(bk);
  if(armor&&armor!=='rags'){const sm=armor==='padded'?mat(team,'linen',{side:THREE.DoubleSide}):mat(0x9aa0a8,'mail',{metalness:.7,roughness:.45,side:THREE.DoubleSide});const s1=tube(.183,.245,.34,sm,.8);s1.position.y=-.13;sk.add(s1)}
  const pouch=new THREE.Mesh(new THREE.BoxGeometry(.09,.11,.05),leather);pouch.position.set(.17,-.03,.05);pouch.rotation.y=1.2;sk.add(pouch);put('Pelvis',sk,V().set(0,hip.y,hip.z))}
 if((armor==='mail'||armor==='lamellar')&&chest&&hip){const top=neck.y-.16,low=hip.y+.07,h=top-low,t=G3(),cm=mat(team,'linen',{side:THREE.DoubleSide});
  for(const sd of[1,-1]){const g=new THREE.CylinderGeometry(.196,.19,h,12,1,true,sd>0?-.85:Math.PI-.85,1.7);const x=new THREE.Mesh(g,cm);x.scale.z=.76;x.castShadow=true;t.add(x)}
  const cross=new THREE.Mesh(new THREE.CircleGeometry(.055,6),GOLD());cross.position.set(0,h*.18,.152);t.add(cross);put('Spine1',t,V().set(0,(top+low)/2,chest.z+.004))}
 if(armor==='lamellar')for(const[n,sx]of[['R UpperArm',-1],['L UpperArm',1]]){const pa=G3();for(let k=0;k<3;k++){const q=new THREE.Mesh(new THREE.SphereGeometry(.105-k*.008,14,8,0,6.3,0,1.35),steel);q.position.y=-k*.045;q.scale.set(1,.7,1.08);q.castShadow=true;pa.add(q)}put(n,pa,P(n)?.add(V().set(sx*.025,-.01,0)))}
 if((armor==='lamellar'||gear.cape)&&neck){const g=new THREE.PlaneGeometry(.52,1.12,6,10);const q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),d=(.56-y)/1.12;q.setXYZ(i,x*(.8+d*.55),y,-d*.17-Math.cos(x*5.5)*.03+x*x*.55*(1-d)+Math.sin(x*24)*.012*d)}g.computeVertexNormals();
  const cp=new THREE.Mesh(g,mat(team,'linen',{side:THREE.DoubleSide,roughness:1,envMapIntensity:.15}));cp.castShadow=true;put('Spine2',cp,V().set(0,neck.y-.66,neck.z-.155))}
 if(head&&(armor==='mail'||armor==='lamellar'||hat)){const h=G3(),ir=steel;
  if(hat&&armor!=='lamellar'){const dome=new THREE.Mesh(new THREE.SphereGeometry(.125,18,10,0,6.3,0,1.5),ir);h.add(dome);const brim=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,.035,24,1,true),mat(0x8a9098,null,{metalness:.85,roughness:.45,side:THREE.DoubleSide}));brim.position.y=.015;h.add(brim)}
  else{const dome=new THREE.Mesh(new THREE.SphereGeometry(.123,20,12,0,6.3,0,1.5),ir);dome.scale.set(1,1.18,1.12);h.add(dome);const rim=new THREE.Mesh(new THREE.TorusGeometry(.123,.012,6,28),armor==='lamellar'?GOLD():ir);rim.rotation.x=Math.PI/2;rim.scale.y=1.12;rim.position.y=.008;h.add(rim);
   const nasal=new THREE.Mesh(new THREE.BoxGeometry(.026,.1,.012),ir);nasal.position.set(0,-.035,.14);h.add(nasal);const ridge=new THREE.Mesh(new THREE.TorusGeometry(.128,.008,6,24,Math.PI),armor==='lamellar'?GOLD():ir);ridge.rotation.y=Math.PI/2;ridge.scale.set(1.1,1.16,1);ridge.position.y=.008;h.add(ridge);
   const av=new THREE.Mesh(new THREE.CylinderGeometry(.124,.16,.2,20,1,true,.9,4.5),mat(0x9aa0a8,'mail',{metalness:.7,roughness:.45,side:THREE.DoubleSide}));av.position.y=-.09;h.add(av)}
  if(armor==='lamellar'){const pl=new THREE.Mesh(new THREE.ConeGeometry(.035,.26,8),mat(team,'cloth'));pl.position.set(0,.24,-.07);pl.rotation.x=-.75;h.add(pl)}
  h.traverse(x=>x.castShadow=true);put('Head',h,V().set(0,head.y+(fem?.07:.092),head.z+.012))}
 else if(head&&gear.hood){const h=G3(),m=mat(0x33291e,'cloth',{side:THREE.DoubleSide});const d=new THREE.Mesh(new THREE.SphereGeometry(.14,18,12,2.25,4.9,0,2.2),m);d.scale.set(1,1.1,1.16);d.castShadow=true;h.add(d);const col=new THREE.Mesh(new THREE.CylinderGeometry(.11,.22,.16,16,1,true),m);col.position.y=-.16;col.scale.z=.8;h.add(col);put('Head',h,V().set(0,head.y+.055,head.z-.005))}
 saved.forEach(([x,q])=>x.quaternion.copy(q));c.g.position.copy(sp);c.g.rotation.copy(sr);c.body.rotation.x=br;c.body.position.y=by}

const set=(o,x=0,y=0,z=0)=>{o.quaternion.setFromEuler(EU.set(x,y,z,'YXZ'))};
const L=(a,b,t)=>a+(b-a)*t,L3=(a,b,t)=>a.map((v,i)=>L(v,b[i],t)),ease=t=>t*t*(3-2*t);
// وضعيات الضرب: [كتف x,y,z، كوع x، دوران الجذع، ميلان]
const SWING={U:[[-2.95,-.15,-.35,-1.0,-.3,-.16],[-.5,.25,.1,-.1,.35,.38]],D:[[.6,-.25,-.25,-2.0,-.55,-.05],[-1.5,.1,.14,-.02,.45,.3]],R:[[-1.35,-1.7,-.35,-.65,-.95,0],[-1.3,1.05,0,-.2,.85,.14]],L:[[-1.55,1.25,0,-1.1,.9,0],[-1.25,-1.35,-.5,-.15,-.8,.14]]};
const BLOCK={U:[-2.3,.7,-.1,-1.15],D:[-.75,.5,0,-.75],R:[-1.1,-.55,-.35,-1.5],L:[-1.1,.85,0,-1.55]};
// st: {speed, fwd, side, atk, block, dead, ride, aim, work, flinch, roll}
function animate(c,dt,st){const j=c.j,sp=st.speed||0,now=performance.now()/1000;
 c.walkA=L(c.walkA,sp>.3?1:0,Math.min(1,dt*10));const a=c.walkA,run=clamp((sp-2.6)/3.2,0,1);
 // طول الخطوة يطابق السرعة حتى الرجل ما تزحلگ
 const stride=1.35+run*1.45;if(sp>.3)c.ph+=dt*6.283*sp/stride;
 const s=Math.sin(c.ph),co=Math.cos(c.ph),k=Math.min(1,dt*10);c.fwd=L(c.fwd??1,st.fwd??1,k);c.side=L(c.side??0,st.side??0,k);
 const amp=(.44+run*.38)*a,swing=(.38+run*.62)*a*c.fwd;
 let lean=run*.2*a*c.fwd,tw=a*s*(.09+run*.06)*c.fwd,arm=[[s*swing+Math.sin(now*1.6+c.ph*.1)*.015,0,-.07],[-s*swing,0,.07]],el=[-.18-a*(.12+run*1.15),-.18-a*(.12+run*1.15)];
 const armed=c.want.weapon&&c.want.weapon!=='fist';if(armed){arm[0]=[arm[0][0]*.55-.14,0,-.16];el[0]=-.6-run*.5}
 if(c.want.shield){arm[1]=[arm[1][0]*.45-.22,0,.16];el[1]=-.95}
 if(st.carry){arm=[[-2.55,.25,.1],[-2.55,-.25,-.1]];el=[-.75,-.75];lean+=.06}
 let crouch=0;
 if(st.work){const k=st.work,u=st.wp??((now/3)%1),
   // رفع ببطء ثم ضربة سريعة ثم رجوع
   w=u<.45?ease(u/.45):u<.62?1-Math.pow((u-.45)/.17,2):0,back=u>.62?ease((u-.62)/.38):0;
  const mix=(top,hit)=>u<.45?L3(hit,top,w):u<.62?L3(hit,top,w):L3(hit,L3(hit,top,.12),back);let v;// [كتف١ x,z, كوع١, كتف٢ x,z, كوع٢, لف, ميلان, قرفصة]
  if(k==='chop')v=u<.62?mix([-1.7,-.9,-1.0,-1.5,-.7,-1.1,-.95,0,.05],[-1.05,.45,-.25,-1.25,-.2,-.55,.65,.3,.12]):mix([-1.7,-.9,-1.0,-1.5,-.7,-1.1,-.95,0,.05],[-1.05,.45,-.25,-1.25,-.2,-.55,.65,.3,.12]);
  else if(k==='mine')v=mix([-2.9,.2,-.8,-2.8,-.2,-.9,0,-.2,0],[-.7,.22,-.2,-.75,-.22,-.3,0,.6,.22]);
  else if(k==='forge')v=mix([-2.0,-.15,-1.5,-.95,-.15,-.7,-.25,.05,0],[-.8,.05,-.45,-.95,-.15,-.7,.15,.24,.05]);
  else if(k==='harvest'){const q=Math.sin(u*6.283);v=[-.95+Math.max(0,q)*.3,q*.75,-.45,-1.15,-.25,-.75-Math.max(0,q)*.5,q*.45,.85,.4]}
  else if(k==='dates'){const q=Math.sin(u*12.566);v=[-2.75+q*.25,-.1,-.45-q*.3,-2.6,.2,-.5,0,-.22,0]}
  else if(k==='well'){const q=Math.sin(u*12.566);v=[-1.55+q*.65,.2,-.55-Math.max(0,-q)*.9,-1.55-q*.65,-.2,-.55-Math.max(0,q)*.9,q*.12,.18-q*.06,.1]}
  else if(k==='bake'){const q=Math.sin(u*18.85);v=[-.75+q*.22,.16,-.85-q*.4,-.75-q*.22,-.16,-.85+q*.4,q*.1,.32+Math.abs(q)*.06,.05]}
  else if(k==='brick'){const q=(Math.sin(u*6.283)+1)/2;v=[-1.0+q*.45,.2,-.5-q*.35,-1.0+q*.45,-.2,-.5-q*.35,(u<.5?-1:1)*.1,.55-q*.2,1]}
  else if(k==='fish'){const y=u>.86?Math.sin((u-.86)/.14*3.14):0,q=Math.sin(now*1.3)*.04;v=[-.85+q-y*1.5,.22,-.55-y*.6,-.85+q-y*1.2,-.22,-.75-y*.5,0,.04-y*.25,0]}
  else v=[-1.1,0,-.5,-1.1,0,-.5,0,.1,0];
  arm=[[v[0],0,v[1]],[v[3],0,v[4]]];el=[v[2],v[5]];tw=v[6];lean=v[7];crouch=v[8]}
 if(st.aim){arm[1]=[-1.52,.12,.02];el[1]=-.04;arm[0]=[-1.45,.75,-.5];el[0]=-2.1;tw=-.35}
 if(st.block){const b=BLOCK[st.block];arm[0]=[b[0],b[1],b[2]];el[0]=b[3];if(c.want.shield){arm[1]=st.block==='U'?[-2.2,-.5,.1]:st.block==='D'?[-.9,-.55,.1]:[-1.35,st.block==='L'?-.2:-.8,.1];el[1]=-1.15}lean+=.08}
 let ext=0,lunge=0;
 if(st.atk){const{dir,p,t}=st.atk,[from,to]=SWING[dir],base=[arm[0][0],arm[0][1],arm[0][2],el[0],tw,lean];let v,w=0;
  if(p==='w'){const u=ease(Math.min(1,t));v=L3(base,from,u);w=u*.5}else if(t<1){const u=1-Math.pow(1-Math.max(0,t),2.4);v=L3(from,to,u);w=.5+u*.5;lunge=u}else{const u=ease(clamp((t-1)/.55,0,1));v=L3(to,base,u);w=1-u;lunge=1-u}
  arm[0]=[v[0],v[1],v[2]];el[0]=v[3];tw=v[4];lean=v[5];ext=dir==='U'?w*.55:w;
  if(!st.block){arm[1]=c.want.shield?[-.75,-.35,.3]:[-.5*w,0,.3];el[1]=c.want.shield?-1.2:-.9}}
 if(st.flinch>0){const f=Math.min(1,st.flinch*4);lean-=.38*f;tw+=.2*f;arm[0][2]-=.3*f;arm[1][2]+=.3*f}
 if(c.wpn){c.wpn.o.quaternion.copy(c.wpn.q0);if(ext>.01)c.wpn.o.quaternion.slerp(c.wpn.q1,ext)}
 for(let i=0;i<2;i++){set(j.arms[i],...arm[i]);set(j.elbows[i],el[i])}
 let hipY=0;
 if(st.ride){const run2=st.ride>9;for(let i=0;i<2;i++){const d=i?1:-1;set(j.legs[i],-1.15-(run2?.1:0),0,d*.42);set(j.knees[i],1.25,0,-d*.2)}
  // الإيدين على اللجام والظهر يهتز ويه خطوة الحصان
  const beat=Math.sin(now*(run2?13:sp<1&&st.ride<1?0:9.5));lean+=(run2?.25:.04)+(st.ride>1?beat*(run2?.07:.045):0);
  if(!st.atk&&!st.block&&!st.aim)for(let i=0;i<2;i++){if(i===0&&armed)continue;set(j.arms[i],-.62+(st.ride>1?beat*.05:0),0,i?-.12:.12);set(j.elbows[i],-1.05-(st.ride>1?beat*.1:0))}}
 else{const fight=st.atk||st.block;for(let i=0;i<2;i++){const ph=c.ph+(i?Math.PI:0),sn=Math.sin(ph),cs=Math.cos(ph);
   let x=-sn*amp*c.fwd+(Math.abs(c.fwd)<.4?-Math.abs(sn)*.1*a:0),z=(i?.035:-.035)+sn*amp*.55*c.side*(i?1:1),kn=.05+Math.pow(Math.max(0,cs*(c.fwd<-.3?-1:1)),1.3)*(1.05+run*.9)*a+Math.max(0,-sn)*.12*a;
   if(fight&&sp<1){x+=i?-.3-.3*lunge:.16+.14*lunge;kn+=i?.35+.35*lunge:.12;z+=i?.09:-.09}
   set(j.legs[i],x,0,z);set(j.knees[i],kn)}
  hipY=-(1-Math.cos(s*amp))*.75+run*a*Math.abs(co)*.07;if(fight&&sp<1)hipY=-.05-.07*lunge;
  if(crouch>0){for(let i=0;i<2;i++){set(j.legs[i],-1.25*crouch+(i?.3:0)*crouch,0,i?.12:-.12);set(j.knees[i],2.05*crouch)}hipY=-.42*crouch}
  else if(st.work){for(let i=0;i<2;i++){set(j.legs[i],i?-.28:.2,0,i?.12:-.12);set(j.knees[i],i?.32:.1)}hipY=-.05}}
 set(j.spine,lean,tw,-c.side*.05*a);
 let ry=hipY,rx=0;if(st.roll>0){const u=1-st.roll/.38;rx=Math.sin(u*Math.PI)*.75;ry=-Math.sin(u*Math.PI)*.3}
 c.body.position.y=ry;c.body.rotation.x=L(c.body.rotation.x,rx,Math.min(1,dt*18));
 if(st.dead){ // تنثني الركب، بعدين يوگع، وترتخي الإيدين
  const d=st.deadT??2,dir=st.fall||-1,k=ease(clamp(d/.35,0,1)),f=clamp((d-.25)/.6,0,1),q=f*f,up=k*(1-q),tw=(c.ph%2<1?-1:1);
  c.body.rotation.x=dir*1.52*q;c.body.position.y=-.3*up+.13*q+(d>.85&&d<1.12?Math.sin((d-.85)/.27*3.14)*.05:0);
  for(let i=0;i<2;i++){const s=i?1:-1;set(j.legs[i],-.75*up+(i?-.22:.05)*q*dir,0,s*.17*q);set(j.knees[i],1.5*up+(i?.55:.08)*q);
   set(j.arms[i],dir>0?-(i?1.1:2.5)*q-.3*up:(i?.25:-.35)*q-.9*up,0,s*(.2+(i?.55:1.1)*q));set(j.elbows[i],-.25-(i?.9:.2)*q)}
  set(j.spine,.45*up+(dir>0?-.08:.05)*q,tw*.22*q,tw*.08*q)}
 if(c.rig&&c.g.visible){restPose(c);drive(c);const wl=applyMocap(c,dt,st);if(wl>0&&!st.dead&&!(st.roll>0))c.body.position.y*=1-wl}}
function removeChar(c){scene.remove(c.g)}

// ===== الخيل =====
const HORSES={kdish:{n:'كديش',price:400,sp:9.5,c:0x7a5a3a,m:0x2e1e12},kuhail:{n:'كحيلان عربي',price:1800,sp:12,c:0x5a2410,m:0x120804},ashhab:{n:'أشهب أصيل',price:5000,sp:14.5,c:0xd8d4cc,m:0x6a645c}};
const coatTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#d8d8d8';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const l=150+Math.random()*105|0;g.strokeStyle=`rgba(${l},${l},${l},.5)`;g.lineWidth=1;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+1,y+3+Math.random()*4);g.stroke()}for(let i=0;i<40;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.07})`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,8+Math.random()*24,0,7);g.fill()}});
const hairTex=canvasTex(128,128,g=>{for(let i=0;i<300;i++){const x=Math.random()*128;g.strokeStyle=`rgba(${180+Math.random()*75|0},${180+Math.random()*75|0},${180+Math.random()*75|0},1)`;g.lineWidth=1.2;g.beginPath();g.moveTo(x,0);g.quadraticCurveTo(x+Math.random()*16-8,64,x+Math.random()*22-11,80+Math.random()*48);g.stroke()}});
// سطح أملس يمر على مقاطع: [x,y,z,نصف عرض,نصف ارتفاع]
function loft(R,seg=18){const N=(R.length-1)*5,pos=[],uv=[],idx=[],cur=new THREE.CatmullRomCurve3(R.map(r=>V().set(r[0],r[1],r[2]))),P=V(),T=V(),Xv=V(),Yv=V();
 for(let i=0;i<=N;i++){const t=i/N,f=t*(R.length-1),a=Math.min(R.length-2,f|0),u=f-a,cr=k=>{const p0=R[Math.max(0,a-1)][k],p1=R[a][k],p2=R[a+1][k],p3=R[Math.min(R.length-1,a+2)][k];return .5*(2*p1+(p2-p0)*u+(2*p0-5*p1+4*p2-p3)*u*u+(3*p1-p0-3*p2+p3)*u*u*u)};
  const rx=Math.max(.004,cr(3)),ry=Math.max(.004,cr(4));cur.getPoint(t,P);cur.getTangent(t,T);Xv.set(1,0,0).addScaledVector(T,-T.x).normalize();Yv.crossVectors(T,Xv).normalize();
  for(let k=0;k<=seg;k++){const q=k/seg*Math.PI*2;pos.push(P.x+Xv.x*Math.cos(q)*rx+Yv.x*Math.sin(q)*ry,P.y+Xv.y*Math.cos(q)*rx+Yv.y*Math.sin(q)*ry,P.z+Xv.z*Math.cos(q)*rx+Yv.z*Math.sin(q)*ry);uv.push(k/seg*2,t*3)}}
 for(let i=0;i<N;i++)for(let k=0;k<seg;k++){const a=i*(seg+1)+k,b=a+seg+1;idx.push(a,a+1,b,a+1,b+1,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
function makeHorse(kind){const{c,m:mc}=HORSES[kind],g=G3(),legs=[],knees=[];g.rotation.order='YXZ';scene.add(g);
 const coat=mat(c,null,{map:coatTex,roughness:.62,side:THREE.DoubleSide}),dark=mat(mc,null,{map:coatTex,roughness:.7,side:THREE.DoubleSide}),hair=mat(mc,null,{map:hairTex,alphaTest:.4,side:THREE.DoubleSide,roughness:.75}),hoof=mat(0x1c130c,null,{roughness:.4}),leather=mat(0x3a2414,'cloth');
 const S_=(geo,m,p)=>add(geo,m,0,0,0,p);
 S_(loft([[0,1.24,-.86,.03,.05],[0,1.22,-.76,.2,.25],[0,1.17,-.52,.31,.36],[0,1.1,-.18,.27,.32],[0,1.09,.14,.29,.34],[0,1.15,.42,.3,.38],[0,1.17,.62,.23,.31],[0,1.16,.76,.05,.08]]),coat,g);
 const N=G3();N.position.set(0,1.36,.5);g.add(N);
 S_(loft([[0,-.24,.0,.2,.26],[0,.02,.2,.15,.23],[0,.3,.33,.105,.17],[0,.52,.45,.085,.13],[0,.64,.55,.06,.09]]),coat,N);
 S_(loft([[0,.7,.47,.04,.05],[0,.68,.56,.11,.13],[0,.57,.68,.095,.12],[0,.42,.79,.062,.082],[0,.3,.87,.062,.07],[0,.24,.9,.03,.03]]),coat,N);
 for(const x of[-.068,.068]){const e=add(new THREE.ConeGeometry(.035,.16,8),coat,x,.82,.55,N);e.rotation.set(-.15,0,-x*2.4);add(new THREE.SphereGeometry(.021,8,6),mat(0x060403,null,{roughness:.1}),x*1.4,.62,.66,N);add(new THREE.SphereGeometry(.016,6,5),hoof,x*.55,.3,.905,N)}
 {const m=new THREE.PlaneGeometry(.3,1.02,1,8);m.translate(0,0,0);const a=add(m,hair,.035,.34,.24,N,false);a.rotation.set(.72,Math.PI/2,0,'YXZ');a.rotation.set(0,Math.PI/2,-.62);const b=add(new THREE.PlaneGeometry(.12,.2),hair,0,.7,.66,N,false);b.rotation.x=-.9}
 // لجام
 for(const[y,z,r]of[[.47,.75,.087],[.66,.58,.12]]){const t=add(new THREE.TorusGeometry(r,.01,6,20),leather,0,y,z,N);t.rotation.x=.85}
 const tail=G3();tail.position.set(0,1.34,-.8);tail.rotation.x=.42;g.add(tail);S_(loft([[0,.02,0,.05,.05],[0,-.2,-.07,.08,.07],[0,-.5,-.1,.1,.08],[0,-.82,-.08,.015,.015]],10),dark,tail);
 for(let k=0;k<4;k++){const t=add(new THREE.PlaneGeometry(.28,.95),hair,0,-.46,-.09,tail,false);t.rotation.y=k*.785}
 // سرج ولبّادة
 const pad=add(new THREE.CylinderGeometry(.335,.335,.66,24,1,true,-1.45,2.9),mat(0x6e1f24,'cloth',{side:THREE.DoubleSide}),0,1.12,-.02,g);pad.geometry.rotateX(Math.PI/2);pad.geometry.rotateZ(Math.PI);pad.scale.y=1.03;
 S_(loft([[0,1.52,-.3,.05,.03],[0,1.5,-.2,.17,.08],[0,1.45,.02,.19,.05],[0,1.5,.2,.11,.07],[0,1.56,.27,.04,.03]],12),leather,g);
 add(new THREE.TorusGeometry(.325,.022,6,32),leather,0,1.11,.16,g).scale.y=1.08;
 for(const x of[-.37,.37]){box(.018,.52,.04,0x3a2414,x,1.14,.08,g);add(new THREE.TorusGeometry(.065,.014,6,14),mat(0x9aa0a8,null,{metalness:.9,roughness:.35}),x,.85,.08,g).rotation.y=Math.PI/2}
 for(const x of[-.18,.18])for(const z of[-.56,.46]){const front=z>0,l=G3();l.position.set(x,1.04,z);g.add(l);
  S_(loft(front?[[0,.12,0,.08,.11],[0,-.14,.01,.085,.1],[0,-.34,0,.052,.062],[0,-.49,0,.052,.056]]:[[0,.14,.04,.1,.17],[0,-.12,.02,.11,.15],[0,-.32,-.08,.06,.085],[0,-.49,-.05,.048,.058]],12),coat,l);
  const n=G3();n.position.set(0,-.48,front?0:-.05);l.add(n);S_(loft([[0,.03,0,.05,.055],[0,-.18,front?0:.015,.033,.038],[0,-.38,front?0:.03,.043,.047],[0,-.47,front?.035:.06,.042,.045]],10),dark,n);
  add(new THREE.CylinderGeometry(.052,.075,.1,12),hoof,0,-.505,front?.05:.075,n);legs.push(l);knees.push(n)}
 return{g,legs,knees,neck:N,tail,phase:0,bob:0}}
function gait(h,dt,speed){const run=speed>8,trot=!run&&speed>3.5;
 if(speed>.4){h.phase+=dt*(run?speed*.95:trot?speed*1.45:speed*2.2+2);const off=run?[0,3.5,.55,4.1]:trot?[0,Math.PI,Math.PI,0]:[0,Math.PI/2,Math.PI,Math.PI*1.5],amp=run?.72:trot?.5:.34;
  h.legs.forEach((l,i)=>{const p=h.phase+off[i];l.rotation.x=Math.sin(p)*amp;h.knees[i].rotation.x=Math.max(0,-Math.cos(p))*(i%2?1.35:.85)*(run?1.1:trot?.9:.55)});
  h.bob=run?Math.max(0,Math.sin(h.phase+.6))*.17:trot?Math.abs(Math.sin(h.phase))*.09:.01;h.g.rotation.x=run?Math.sin(h.phase+2.2)*.06:0;h.neck.rotation.x=(run?.22:.03)+Math.sin(h.phase*(trot?2:1))*(run?.13:.05);h.tail.rotation.x=.42+Math.min(.75,speed*.055)}
 else{h.legs.forEach((l,i)=>{l.rotation.x*=.85;h.knees[i].rotation.x*=.85});h.bob*=.85;h.g.rotation.x*=.85;h.neck.rotation.x+=(Math.sin(performance.now()/1300+h.phase)*.04-h.neck.rotation.x)*.05;h.tail.rotation.x=.42}
 h.g.position.y=h.bob}
