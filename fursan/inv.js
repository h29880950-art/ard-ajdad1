// الحقيبة بنمط ماونت اند بليد: النوع، الاسم، العدد، القيمة — زر I
const PACK={mule:{n:'بغل حمل',price:350,cap:20,c:0x6a5844,m:0x2a2018},camel:{n:'جمل حمل',price:900,cap:45,c:0xb08a58,m:0x5a4228}};
const WEIGHT_NAME={weapon:'سلاح',armor:'درع',gear:'عدّة',good:'بضاعة',food:'أكل',horse:'ركوب',pack:'حمل'};
function invState(){S.pack=S.pack||{};S.stable=S.stable||[];if(S.horse&&!S.stable.includes(S.horse))S.stable.push(S.horse)}

// ===== صور الأغراض (ترسم مرة وتنحفظ) =====
const thumbs={};let tR=null,tScene,tCam;
function thumbModel(key){const[type,k]=key.split(':'),g=new THREE.Group(),m=(c,o)=>mat(c,null,o),put=(geo,mt,x=0,y=0,z=0)=>add(geo,mt,x,y,z,g);
 if(type==='weapon')g.add(weaponMesh(k));
 else if(type==='gear'&&k==='shield'){const s=shieldMesh(0x8a2a22);s.rotation.y=1.2;g.add(s)}
 else if(type==='gear'&&k==='bow')g.add(bowMesh());
 else if(type==='gear'){for(let i=0;i<5;i++){const z=(i-2)*.05,y=(i%2)*.03;put(new THREE.CylinderGeometry(.008,.008,.8,6),m(0x8a6a44),i*.01,y,z).rotation.x=Math.PI/2;put(new THREE.ConeGeometry(.022,.08,5),IRON(),i*.01,y,z+.43).rotation.x=Math.PI/2;put(new THREE.BoxGeometry(.004,.07,.12),m(0xd8d0c0),i*.01,y,z-.36)}}
 else if(type==='armor'){const col={rags:0x8a7458,padded:0xb59a6a,mail:0x9aa2ac,lamellar:0xc9ced6}[k],mt=m(col,k==='mail'||k==='lamellar'?{metalness:.7,roughness:.45}:{roughness:.95});
  const pts=[[.001,-.45],[.27,-.45],[.21,-.1],[.25,.18],[.27,.34],[.09,.45]].map(p=>new THREE.Vector2(...p));const t=put(new THREE.LatheGeometry(pts,24),mt);t.scale.x=.62;
  for(const s of[-1,1]){const a=put(new THREE.CylinderGeometry(.065,.09,.4,12),mt,0,.19,s*.33);a.rotation.x=-s*.5}
  put(new THREE.TorusGeometry(.215,.03,8,24),DARK(),0,-.11,0).rotation.x=Math.PI/2;g.children.at(-1).scale.x=.64;
  if(k==='lamellar')for(let r=0;r<5;r++)put(new THREE.TorusGeometry(.215+r*.012,.014,6,24),GOLD(),0,-.04+r*.075,0).rotation.x=Math.PI/2}
 else if(type==='horse'||type==='pack'){const src=type==='horse'?HORSES[k]:PACK[k];if(type==='pack')HORSES[k]={...src,sp:0};const h=makeHorse(k);if(type==='pack')delete HORSES[k];g.add(h.g);
  if(k==='mule'){for(const s of[-1,1]){const b=add(new THREE.SphereGeometry(.25,12,9),mat(0x9a7a4a,'cloth'),s*.34,1.3,-.2,h.g);b.scale.set(.6,1,1.2)}}
  if(k==='camel'){const hump=add(new THREE.SphereGeometry(.34,16,12),mat(src.c,null,{roughness:.9}),0,1.52,-.15,h.g);hump.scale.set(.75,1,1.15);h.neck.scale.set(1,1.3,1.15)}}
 else if(k==='wheat'){const s=put(new THREE.SphereGeometry(.3,16,12),mat(0xb8965a,'cloth'));s.scale.set(1,1.15,1);put(new THREE.CylinderGeometry(.09,.14,.16,10),mat(0xb8965a,'cloth'),0,.37,0);put(new THREE.TorusGeometry(.1,.018,6,16),DARK(),0,.33,0).rotation.x=Math.PI/2;for(let i=0;i<14;i++)put(new THREE.SphereGeometry(.035,6,5),m(0xe0b445),.3+rand(-.1,.1),-.32+rand(0,.05),rand(-.35,.35))}
 else if(k==='wood'){for(const[y,z]of[[0,-.16],[0,.02],[0,.2],[.16,-.07],[.16,.11],[.31,.02]]){put(new THREE.CylinderGeometry(.09,.09,.75,10),DARK(),0,y,z).rotation.z=Math.PI/2;for(const s of[-1,1])put(new THREE.CylinderGeometry(.075,.075,.012,10),m(0xc9a06a),s*.378,y,z).rotation.z=Math.PI/2}g.rotation.y=.6}
 else if(k==='ore'){for(const[x,y,z,r]of[[0,0,0,.24],[0,-.07,.32,.17],[.05,-.08,-.3,.16],[0,.2,.08,.14]])put(new THREE.DodecahedronGeometry(r),m(0x5a5048,{metalness:.45,roughness:.6,flatShading:true}),x,y,z)}
 else if(k==='water'){put(new THREE.LatheGeometry([[.001,-.35],[.17,-.33],[.27,-.08],[.22,.18],[.07,.28],[.09,.4],[.001,.4]].map(p=>new THREE.Vector2(...p)),20),m(0x9a5a34,{roughness:.8}));put(new THREE.TorusGeometry(.13,.022,8,20,Math.PI),m(0x9a5a34),0,.2,.13).rotation.y=Math.PI/2}
 else if(k==='tool'){put(new THREE.CylinderGeometry(.03,.03,.75,8),DARK(),0,0,0).rotation.x=.9;put(new THREE.BoxGeometry(.12,.12,.34),IRON(),0,.24,.3).rotation.x=.9}
 else if(k==='dibis'){put(new THREE.CylinderGeometry(.22,.19,.42,20),m(0x5a2c10,{roughness:.2,metalness:.1}));put(new THREE.CylinderGeometry(.235,.235,.07,20),mat(0xb8965a,'cloth'),0,.24,0);for(let i=0;i<9;i++){const d=put(new THREE.SphereGeometry(.055,8,6),m(0x4a1e08,{roughness:.35}),.25,-.19+(i%3)*.01,rand(-.34,.34));d.scale.z=1.7}}
 else if(k==='cloth'){[0x7a2a30,0x2e5a7a,0xb8893a].forEach((c,i)=>{put(new THREE.CylinderGeometry(.13,.13,.75,18),mat(c,'linen'),0,i===2?.22:0,i===2?0:(i?.14:-.14)).rotation.z=Math.PI/2});g.rotation.y=.6}
 else if(k==='spice'){[[0xc0392b,-.27],[0xd9a21a,0],[0x5a7a2a,.27]].forEach(([c,z])=>{put(new THREE.CylinderGeometry(.14,.11,.24,14),mat(0xb8965a,'cloth'),0,-.1,z);put(new THREE.ConeGeometry(.13,.17,14),m(c,{roughness:1}),0,.09,z)})}
 else if(k==='dates'){put(new THREE.CylinderGeometry(.36,.27,.16,18),mat(0x9a7a4a,'wood'),0,-.14,0);for(let i=0;i<45;i++){const d=put(new THREE.SphereGeometry(.05,8,6),m(i%4?0x5a2408:0xb8741c,{roughness:.4}),rand(-.22,.22),rand(-.06,.08),rand(-.24,.24));d.scale.z=1.7;d.rotation.y=rand(0,3)}}
 else if(k==='brick'){for(let y=0;y<3;y++)for(let i=0;i<3-y;i++)put(boxGeo(.3,.17,.3),mat(0xb4683a,'brick'),0,y*.18,(i-(2-y)/2)*.33);g.rotation.y=.5}
 else if(k==='fish'){const sc=m(0x8a9aa0,{metalness:.55,roughness:.35});for(const[y,z]of[[.08,-.06],[-.14,.08]]){const b=put(new THREE.SphereGeometry(.2,18,12),sc,0,y,z);b.scale.set(.35,.55,1.7);const t=put(new THREE.ConeGeometry(.13,.2,4),sc,0,y,z-.4);t.rotation.x=Math.PI/2;t.scale.x=.2;put(new THREE.SphereGeometry(.022,8,6),m(0x101010),.06,y+.03,z+.24)}}
 else if(k==='bread'){for(let i=0;i<3;i++){const b=put(new THREE.CylinderGeometry(.33,.33,.055,24),m(0xd9a45c,{roughness:.9}),0,i*.07,i*.05-.05);b.scale.x=.75;for(let j=0;j<6;j++)put(new THREE.SphereGeometry(.028,6,4),m(0x8a5220),rand(-.15,.15),i*.07+.025,i*.05+rand(-.22,.18)).scale.y=.35}g.rotation.z=.45}
 return g}
function thumb(key){if(thumbs[key])return thumbs[key];try{
 if(!tR){tR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});tR.setSize(176,100);tR.outputEncoding=R.outputEncoding;tScene=new THREE.Scene();tScene.add(new THREE.HemisphereLight(0xfff2dc,0x4a3a28,1.25));
  for(const[c,i,x,y,z]of[[0xfff0d0,1.5,3,3,2],[0x9ab4ff,.5,2,1,-3]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);tScene.add(l)}tCam=new THREE.OrthographicCamera(-1,1,1,-1,.1,30)}
 const g=thumbModel(key),w=new THREE.Group(),type=key.split(':')[0];w.add(g);tScene.add(w);w.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(w),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());
 g.position.sub(c);if(type==='weapon'||key==='gear:arrows')w.rotation.x=-.38;w.updateMatrixWorld(true);b.setFromObject(w);b.getSize(s);const half=Math.max(s.z/2/1.76,s.y/2,.05)*1.08;
 tCam.left=-half*1.76;tCam.right=half*1.76;tCam.top=half;tCam.bottom=-half;tCam.updateProjectionMatrix();tCam.position.set(8,1.6,0);tCam.lookAt(0,0,0);tR.render(tScene,tCam);tScene.remove(w);return thumbs[key]=tR.domElement.toDataURL()}catch(e){console.warn('thumb',key,e.message);return thumbs[key]=''}}

// ===== محتويات الحقيبة =====
const nearKind=k=>!!near&&near.kind===k;
function sellGear(label,price,fn){return['بيع '+fmt(price),()=>{S.gold+=price;fn();SFX.coin();syncMe();say('بعت '+label)}]}
function equipWeapon(k){S.weapon=k;bowMode=false;me.useBow=false;me.atk=null;syncMe()}
function invItems(){invState();const L=[],I=(o)=>L.push(o);
 for(const k of S.owned){if(WEAPONS[k]&&k!=='fist'){const w=WEAPONS[k],on=S.weapon===k;I({id:'weapon:'+k,type:'weapon',name:w.n,n:1,val:w.price,on,info:'ضرر '+w.dmg+' · مدى '+w.reach+' م',
   acts:[on?['نزّله',()=>equipWeapon('fist')]:['احمله',()=>equipWeapon(k)],...(nearKind('smith')?[sellGear(w.n,w.price/2|0,()=>{S.owned.splice(S.owned.indexOf(k),1);if(S.weapon===k)equipWeapon('fist')})]:[])]})}
  else if(ARMORS[k]&&k!=='rags'){const a=ARMORS[k],on=S.armor===k;I({id:'armor:'+k,type:'armor',name:a.n,n:1,val:a.price,on,info:'يخفف الضرر '+Math.round(a.red*100)+'%',
   acts:[on?['انزعه',()=>{S.armor='rags';syncMe()}]:['البسه',()=>{S.armor=k;syncMe()}],...(nearKind('smith')||nearKind('clothier')?[sellGear(a.n,a.price/2|0,()=>{S.owned.splice(S.owned.indexOf(k),1);if(S.armor===k)S.armor='rags'})]:[])]})}}
 I({id:'armor:rags',type:'armor',name:ARMORS.rags.n,n:1,val:0,on:S.armor==='rags',info:'ملابسك من أول يوم',acts:S.armor==='rags'?[]:[['البسها',()=>{S.armor='rags';syncMe()}]]});
 if(S.shield)I({id:'gear:shield',type:'gear',name:'ترس',n:1,val:300,on:true,info:'يصد من كل الجهات والسهام',acts:nearKind('smith')?[sellGear('الترس',150,()=>S.shield=false)]:[]});
 if(S.bow)I({id:'gear:bow',type:'gear',name:'قوس',n:1,val:500,on:bowMode,info:'زر Q يبدّله بالسيف',acts:[[bowMode?'رجّع السيف':'اسحبه',()=>{bowMode=!bowMode;me.atk=null;me.useBow=bowMode;view_(me)}],...(nearKind('smith')?[sellGear('القوس',250,()=>{S.bow=false;bowMode=false;me.useBow=false})]:[])]});
 if(S.arrows>0)I({id:'gear:arrows',type:'gear',name:'سهام',n:S.arrows,val:2,info:S.bow?'للقوس':'تحتاج قوس',acts:[]});
 for(const k of S.stable){const h=HORSES[k];if(!h)continue;const on=S.horse===k;I({id:'horse:'+k,type:'horse',name:h.n,n:1,val:h.price,on,info:'السرعة '+h.sp,
   acts:[on?[me.horse?'انزل':'اركب',()=>{toggleHorse()}]:['خليه حصانك',()=>{S.horse=k;if(me.horse){me.horse=k;view_(me)}}],...(nearKind('stable')?[sellGear(h.n,h.price/2|0,()=>{S.stable.splice(S.stable.indexOf(k),1);if(S.horse===k){S.horse=S.stable[0]||null;me.horse=null;view_(me)}})]:[])]})}
 for(const[k,n]of Object.entries(S.pack)){const p=PACK[k];if(n>0&&p)I({id:'pack:'+k,type:'pack',name:p.n,n,val:p.price,info:'يشيل '+p.cap+' زيادة',acts:nearKind('stable')?[sellGear(p.n,p.price/2|0,()=>{S.pack[k]--})]:[]})}
 if(S.bread>0)I({id:'good:bread',type:'food',name:'خبز',n:S.bread,val:6,info:'يشبّعك ويرجّع شوية صحة',acts:[['كُل',()=>{S.bread--;S.food=Math.min(100,S.food+35);if(alive(me))S.hp=me.hp=Math.min(me.max,me.hp+15);SFX.work()}]]});
 for(const[k,n]of Object.entries(S.bag)){const g=GOODS[k];if(!g)continue;const sp=g.n.indexOf(' '),city=nearKind('market')?near.city:null,price=city?priceOf(city.id,k,1):g.price;
  const sell=all=>{let c=all?S.bag[k]:1,got=0;while(c--&&S.bag[k]){got+=priceOf(city.id,k,1);bag(k,-1);glut[city.id+k]=Math.min(.6,(glut[city.id+k]||0)+.035)}S.gold+=got;SFX.coin();say('بعت بـ '+fmt(got))};
  I({id:'good:'+k,type:'good',name:g.n.slice(sp+1),n,val:price,info:city?'سعر البيع بهذا السوق':'روح للسوق حتى تبيعها',acts:[...(city?[['بيع واحد',()=>sell(false)],['بيع الكل',()=>sell(true)]]:[]),['ارمي واحد',()=>bag(k,-1)],['ارمي الكل',()=>bag(k,-n)]]})}
 return L}

// ===== الواجهة =====
let invSel=null,invSort='type',invDir=1;const ORDER=['weapon','armor','gear','horse','pack','food','good'];
function renderInv(){const box=$('inv'),scroll=box.querySelector('.list')?.scrollTop||0,items=invItems();
 items.sort((a,b)=>invDir*(invSort==='type'?ORDER.indexOf(a.type)-ORDER.indexOf(b.type):invSort==='name'?a.name.localeCompare(b.name,'ar'):a[invSort]-b[invSort]));
 const el=(t,c,txt)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;return e},run=fn=>{audio();fn();save();hud();renderInv()};
 box.innerHTML='';const head=el('div','ihead');const x=el('button','iclose','✖');x.onclick=closeUI;head.append(x,el('h2',null,'حقيبة '+(S.name||'')),el('span','cap','⚖️ '+bagCount()+' / '+BAGMAX()),el('span','gold','💰 '+fmt(S.gold)));box.append(head);
 const th=el('div','irow th');th.append(el('span'));for(const[k,t]of[['type','النوع'],['name','الاسم'],['n','العدد'],['val','القيمة']]){const b=el('button',invSort===k?'on':'',t+(invSort===k?(invDir>0?' ▲':' ▼'):''));b.onclick=()=>{invDir=invSort===k?-invDir:1;invSort=k;renderInv()};th.append(b)}box.append(th);
 const list=el('div','list');for(const it of items){const row=el('div','irow'+(invSel===it.id?' sel':'')+(it.on?' on':''));row.dataset.id=it.id;
  const arrow=el('button','arrow','◀');arrow.disabled=!it.acts.length;arrow.title=it.acts[0]?.[0]||'';arrow.onclick=e=>{e.stopPropagation();invSel=it.id;run(it.acts[0][1])};
  const pic=el('span','pic'),img=el('img');img.alt=WEIGHT_NAME[it.type];img.src=thumb(it.id);pic.append(img);const nm=el('span','nm',it.name);if(it.on)nm.append(el('small',null,'✔ مستعمل'));
  row.append(arrow,pic,nm,el('span','num',it.n),el('span','val',it.val));row.onclick=()=>{invSel=it.id;renderInv()};row.ondblclick=()=>it.acts[0]&&run(it.acts[0][1]);row.oncontextmenu=e=>{e.preventDefault();invSel=it.id;renderInv()};list.append(row)}
 box.append(list);list.scrollTop=scroll;
 const sel=items.find(i=>i.id===invSel),info=el('div','iinfo');if(sel){info.append(el('b',null,sel.name),el('small',null,sel.info||''));const bs=el('div');for(const[t,fn]of sel.acts){const b=el('button',null,t);b.onclick=()=>run(fn);bs.append(b)}info.append(bs)}else info.append(el('small',null,'اختار غرض. دبل كليك أو السهم ◀ يستعمله'));box.append(info);
 const foot=el('div','ifoot');for(const t of['💰 '+S.gold,'👥 '+S.troops.length+'/'+limit(),'❤️ '+Math.round(me.hp/me.max*100)+'%','🍞 '+Math.round(S.food)+'%','🏹 '+S.arrows,'📅 '+S.day])foot.append(el('span',null,t));foot.children[1].onclick=()=>{closeUI();army()};foot.children[1].style.cursor='pointer';box.append(foot)}
function inventory(){if(!started)return;document.exitPointerLock?.();for(const k in keys)keys[k]=false;blocking=false;closeUI();$('inv').style.display='flex';renderInv()}
