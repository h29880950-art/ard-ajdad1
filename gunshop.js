// محل السلاح (ببائع)، رخصة السلاح من المركز، مخزن الشرطة المجاني، وصور الأسلحة
(()=>{
const SX=13,SZ=-12,LICENSE=50000;
const W_={ // السعر، العتاد، وشريط المواصفات (الضرر، السرعة، المدى)
 khanjar:{n:'خنجر',p:3000,s:[30,45,5]},mik:{n:'مكوار',p:5000,s:[25,35,8]},sword:{n:'سيف',p:15000,s:[45,35,8]},
 tariq:{n:'مسدس طارق',p:25000,a:'9mm',s:[30,60,45]},mp5:{n:'رشاش MP5',p:70000,a:'9mm',s:[25,90,50]},brno:{n:'برنو',p:40000,a:'rifle',s:[65,15,80]},
 shotgun:{n:'شوزن',p:60000,a:'shell',s:[95,25,25]},ak:{n:'كلاشنكوف',p:120000,a:'rifle',s:[40,85,75]},m4:{n:'M4',p:160000,a:'rifle',s:[38,92,80]},sniper:{n:'قناصة',p:250000,a:'sniper',s:[100,8,100]}};
const AMMO={'9mm':{n:'طلقات مسدس 9mm',q:24,p:2000},rifle:{n:'طلقات بنادق',q:30,p:4000},shell:{n:'خرطوش شوزن',q:12,p:3000},sniper:{n:'طلقات قناصة',q:10,p:6000}};
G.WEAPON_INFO=W_;G.ammoType=k=>W_[k]?.a;
const guns=k=>!!W_[k]?.a;
// ===== صور الأسلحة من موديلاتها =====
const IMG={};
{const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(320,170);r.outputEncoding=THREE.sRGBEncoding;
 const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x6a5a48,1.15));const d=new THREE.DirectionalLight(0xffffff,1.2);d.position.set(-1,1,.4);sc.add(d);
 for(const k of Object.keys(W_)){const m=G.gunModel(k);sc.add(m);m.updateMatrixWorld(true);
  const b=new THREE.Box3();m.traverse(o=>{if(o.isMesh){let v=o,ok=true;while(v&&v!==m){if(!v.visible)ok=false;v=v.parent}if(ok)b.expandByObject(o)}});
  const c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),half=Math.max(sz.z/2,sz.y/2*320/170)*1.08,cm=new THREE.OrthographicCamera(-half,half,half*170/320,-half*170/320,.01,20);
  cm.position.set(c.x-4,c.y,c.z);cm.lookAt(c);r.render(sc,cm);IMG[k]=r.domElement.toDataURL();sc.remove(m)}
 r.dispose();r.forceContextLoss?.()}
G.gunImg=IMG;for(const k in IMG)G.ART['w'+k]='<img src="'+IMG[k]+'" alt="" style="width:92%;pointer-events:none">';

// ===== البناية =====
const wallM=(x,z,w,d,h,c,y=0)=>{const m=box(w,h,d,c,x,y+h/2,z);if(!y)wallBox(x,z,w,d);return m};
const roof=[];
box(7,.06,6,0x6d6257,SX,.09,SZ);
wallM(SX,SZ-3,7,.3,3.4,0x7a5a41);for(const s of[-1,1]){wallM(SX+s*3.5,SZ,.3,6,3.4,0x7a5a41);wallM(SX+s*2.6,SZ+3,1.8,.3,3.4,0x7a5a41);box(.18,2.7,.4,0x26211c,SX+s*1.7,1.35,SZ+3)}
wallM(SX,SZ+3,3.4,.3,.7,0x7a5a41,2.7);roof.push(box(7.6,.3,6.6,0x3a2f27,SX,3.55,SZ));sign('🔫 محل سلاح أبو جاسم',SX,4.45,SZ+3.1).scale.set(5.2,1.3,1);
box(4.6,1,.7,0x4a3424,SX,.5,SZ-.6);box(4.8,.1,.85,0x2a2a2e,SX,1.05,SZ-.6);wallBox(SX,SZ-.6,4.6,.7);
for(const x of[-2.7,2.7]){box(.8,.7,.8,0x46523a,SX+x,.35,SZ+1.6);box(.82,.06,.82,0x222a1c,SX+x,.73,SZ+1.6);wallBox(SX+x,SZ+1.6,.8,.8)}
// رفوف العرض
box(6,2,.08,0x2f261f,SX,1.9,SZ-2.82);
[['ak',-1.9,2.55],['m4',.1,2.55],['sniper',2.05,2.55],['shotgun',-1.9,1.95],['brno',.15,1.95],['mp5',2,1.95],['tariq',-2.2,1.4],['sword',-.6,1.4],['mik',.9,1.4],['khanjar',2.3,1.4]].forEach(([k,x,y])=>{
 const m=G.gunModel(k);m.rotation.y=Math.PI/2;m.position.set(SX+x,y,SZ-2.7);scene.add(m);m.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(m),c=b.getCenter(new THREE.Vector3());m.position.x+=SX+x-c.x});
const lamp=new THREE.PointLight(0xffe2b8,.8,9);lamp.position.set(SX,3,SZ-.8);scene.add(lamp);
G.rooms.push({x:SX,z:SZ,w:7,d:6,roof});
G.dots.push([SX,SZ,'#c62828','🔫']);
// البائع
const man=person({n:'ملابس شغل',shirt:0x2b2b30,pants:0x39332c,head:'cap'});man.g.position.set(SX,0,SZ-1.55);
let greeted=false;
setInterval(()=>{if(!started)return;const d=Math.hypot(S.x-SX,S.z-(SZ-1.5));man.g.rotation.y=d<8?Math.atan2(S.x-SX,S.z-(SZ-1.55)):0;
 if(d<3.4&&!greeted){greeted=true;say(S.license?'أبو جاسم: هلا بيك، تفضل شوف البضاعة':'أبو جاسم: هلا عمي، بلا رخصة ما أبيعك سلاح ناري')}if(d>6)greeted=false},400);

// ===== الواجهة =====
const css=document.createElement('style');css.textContent=`#gunshop{position:fixed;inset:0;z-index:7;display:none;align-items:center;justify-content:center;background:#05080fd0;backdrop-filter:blur(3px);touch-action:auto;padding:8px;direction:rtl}
#gunshop>div{width:min(96vw,860px);max-height:95vh;display:flex;flex-direction:column;gap:10px;background:linear-gradient(165deg,#1d1a17fa,#0c0b0afa);color:#f6efdc;border:1px solid #e8b84a55;border-radius:18px;padding:14px 16px;box-shadow:0 24px 70px #000d}
#gunshop h3{color:#e8b84a;font-size:20px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px}#gunshop h3 span{color:#6dffa8;font-size:16px}
#gunshop .lic{border-radius:10px;padding:7px 12px;font-size:13px;background:#2e7d5533;border:1px solid #2fc79c66}#gunshop .lic.no{background:#8c2d2455;border-color:#d66a58}
#gunshop .tabs{display:flex;gap:6px}#gunshop .tabs button{flex:1;border-radius:20px;padding:9px}#gunshop .tabs button.sel{background:linear-gradient(#f3cd6b,#d59f2e);color:#241800}
#gunshop .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;overflow:auto;touch-action:pan-y}
#gunshop .c{background:linear-gradient(#ffffff12,#ffffff04);border:1px solid #ffffff1c;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:5px}#gunshop .c:hover{border-color:#e8b84a}
#gunshop .c .pic{height:104px;display:flex;align-items:center;justify-content:center;background:radial-gradient(#6a5f52,#221e1a);border-radius:10px;font-size:46px}#gunshop .c img{max-width:96%;max-height:100%}
#gunshop .c b{font-size:15px}#gunshop .c small{color:#6dffa8;font-size:15px;font-weight:bold}#gunshop .st{display:flex;align-items:center;gap:6px;font-size:11px;color:#a9a294}#gunshop .st span{width:34px}#gunshop .st i{flex:1;height:5px;background:#ffffff1a;border-radius:4px;overflow:hidden}#gunshop .st i u{display:block;height:100%;background:#e8b84a}
#gunshop .c button{background:linear-gradient(#27b08a,#177a62);border-radius:20px;padding:8px;margin-top:4px}#gunshop .c button:disabled{background:#ffffff0f;color:#777;cursor:default}#gunshop .x{background:linear-gradient(#b8483a,#8c2d24);padding:10px}`;document.head.append(css);
const ui=document.createElement('div');ui.id='gunshop';document.body.append(ui);
const make=(t,c,h,p)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;p.append(e);return e};
let tab='guns',police=false;
const close=()=>ui.style.display='none';
const give=k=>{S.wp={...S.wp,[k]:1};if(guns(k)){S.mags={...S.mags,[k]:G.magSize(k)};}};
function buy(price){if(police)return true;return pay(price)}
function render(){const top=ui.firstChild?.querySelector('.g')?.scrollTop||0;ui.replaceChildren();const card=make('div','',null,ui);
 const h=make('h3','',police?'🗄️ مخزن سلاح الشرطة':'🔫 محل سلاح أبو جاسم',card);make('span','',police?'ببلاش للشرطة':fmt(S.money),h);
 if(!police)make('div','lic'+(S.license?'':' no'),S.license?'✅ عندك رخصة سلاح':'⛔ ما عندك رخصة سلاح · السلاح الناري والعتاد يحتاج رخصة من مركز الشرطة',card);
 const tabs=make('div','tabs',null,card);for(const[k,n]of[['guns','الأسلحة النارية'],['melee','السلاح الأبيض'],['ammo','العتاد'],...(police?[['gear','التجهيزات']]:[['gear','الدروع']])]){const b=make('button',tab===k?'sel':'',n,tabs);b.onclick=()=>{tab=k;render()}}
 const grid=make('div','g',null,card);
 const item=(pic,name,price,stats,label,ok,act,note)=>{const c=make('div','c',null,grid),p=make('div','pic',null,c);if(pic.startsWith('data:'))make('img','',null,p).src=pic;else p.textContent=pic;
  make('b','',name,c);make('small','',price,c);if(note)make('div','st',note,c);
  if(stats)['الضرر','السرعة','المدى'].forEach((n,i)=>{const r=make('div','st',null,c);make('span','',n,r);const u=document.createElement('u');u.style.width=stats[i]+'%';make('i','',null,r).append(u)});
  const b=make('button','',label,c);b.disabled=!ok;b.onclick=()=>{act();save();hud(true);render()}};
 if(tab==='guns'||tab==='melee')for(const[k,w]of Object.entries(W_)){if(guns(k)!==(tab==='guns'))continue;const have=S.wp?.[k],lic=police||!guns(k)||S.license;
  item(IMG[k],w.n,police?'مجاني':fmt(w.p),w.s,have?'عندك ✔':!lic?'يحتاج رخصة':police?'استلم':'اشتري',!have&&lic&&(police||S.money>=w.p),()=>{if(!buy(w.p))return;give(k);if(police)S.issued={...S.issued,[k]:1};say('🎒 '+w.n+' صار بالحقيبة')},guns(k)?AMMO[w.a].n:null)}
 else if(tab==='ammo')for(const[k,a]of Object.entries(AMMO))item({'9mm':'🔸',rifle:'🟡',shell:'🔴',sniper:'🟠'}[k],a.n,police?'مجاني':fmt(a.p),null,!police&&!S.license?'يحتاج رخصة':(police?'استلم ':'اشتري ')+a.q,police||(S.license&&S.money>=a.p),()=>{if(!buy(a.p))return;S.ammo={...S.ammo,[k]:Math.min(600,(S.ammo?.[k]||0)+a.q)};say('📦 '+a.n+' +'+a.q)},'عندك: '+(S.ammo?.[k]||0));
 else item('🛡️','درع ضد الرصاص',police?'مجاني':fmt(25000),null,S.bag['درع']?'عندك ✔':police?'استلم':'اشتري',!S.bag['درع']&&(police||S.money>=25000),()=>{if(!buy(25000))return;put('درع');say('🛡️ لبست الدرع')},'الضربة عليك تصير نص');
 make('button','x','إغلاق',card).onclick=close;grid.scrollTop=top}
function open(p){if(p&&!G.rank())return say('هذا المخزن للشرطة بس');police=p;tab='guns';document.exitPointerLock?.();for(const k in keys)keys[k]=0;$('panel').style.display='none';ui.style.display='flex';render()}
G.gunShop=()=>open(false);G.policeArmory=()=>open(true);
ui.addEventListener('click',e=>{if(e.target===ui)close()});addEventListener('keydown',e=>{if(e.code==='Escape')close()});
const close0=G.close;G.close=()=>{close0();close()};

// ===== الرخصة =====
G.license=()=>{if(S.license)return say('عندك رخصة سلاح');G.panel('📜 رخصة سلاح',[['الرسوم: <b>'+fmt(LICENSE)+'</b> · ما تنطى لصاحب 3 سوابق أو أكثر',[['اطلب الرخصة',()=>{if((S.record||0)>=3)return say('مرفوض: عليك سوابق');if(!pay(LICENSE))return;S.license=true;save();hud(true);G.close();say('📜 طلعت رخصتك، تكدر تشتري من محل السلاح')}]]]])};
const acts0=actions;actions=()=>{const A=acts0();if(G.isDown?.())return A;
 if(near(SX,SZ+.5,2.3))A.unshift({label:'🔫 اشتري من أبو جاسم',fn:G.gunShop,ok:true});
 if(!G.rank()&&near(34,-6.2,2.2))A.unshift({label:S.license?'📜 رخصة السلاح (عندك)':'📜 طلب رخصة سلاح ('+fmt(LICENSE)+')',fn:G.license,ok:true});return A};
// إذا انفصل الشرطي يرجّع سلاح الدولة
setInterval(()=>{if(!started)return;if(!S.ammo)S.ammo=Object.keys(S.wp||{}).some(guns)?{'9mm':24,rifle:60,shell:12,sniper:10}:{};
 if(S.issued&&!G.rank()){for(const k in S.issued){delete S.wp?.[k];if(G.gun.get().eq===k)G.holster()}S.issued=null;save();say('رجّعت سلاح الشرطة للمخزن')}},1000);
})();
