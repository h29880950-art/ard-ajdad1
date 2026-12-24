// إضافات: أدمن، شرطة، خيل، شريط أدوات وحقيبة
(()=>{
const CODE='200555',X=34,Z=-8,WP={sword:['🗡️ سيف',15000],mik:['🏏 مكوار',5000],brno:['🔫 برنو',40000]};
const el=(t,css,h,p=document.body)=>{const e=document.createElement(t);e.style.cssText=css;e.innerHTML=h;p.append(e);return e};
const esc=s=>String(s??'').replace(/[<>&"]/g,c=>'&#'+c.charCodeAt(0)+';');
const X_={cmds:[],log:[]};window.modExtra=X_;let others=[],isAdmin=false;
window.modPeers=l=>others=l;
const G=window.G={dots:[],others:()=>others,X:X_,panel:(t,r)=>open(t,r),el};
SKINS.push({n:'شرطة',shirt:0x55603a,pants:0x3d4429,head:'cap'});
const panel=el('div','position:fixed;inset:8% 8%;overflow:auto;z-index:6;display:none;background:#fff6e0;border:3px solid #a8763e;border-radius:14px;padding:14px;text-align:center;touch-action:auto','');
function open(title,rows){document.exitPointerLock?.();panel.style.display='block';panel.innerHTML='<h3>'+title+'</h3>';
 for(const[label,btns]of rows){const r=el('div','margin:8px',label+' ',panel);for(const[t,f]of btns){const b=el('button','margin:3px;padding:6px 10px',t,r);b.onclick=f}}
 el('button','margin:8px','إغلاق',panel).onclick=()=>panel.style.display='none'}
const free=(list,k)=>list.findIndex((_,i)=>!ownerOf(k,i));
function apply(c){
 if(c.t==='money')S.money=Math.max(0,S.money+c.v);
 if(c.t==='farm'&&!S.farm){const i=free(FARMS,'fl');if(i>=0){S.farm=true;S.fl=i}}
 if(c.t==='house'){const i=S.hl>=0?S.hl:free(HOUSES,'hl');if(i>=0){S.hl=i;S.house=4}}
 if(c.t==='animal')S.animals.push({k:c.v,g:0});
 if(c.t==='rank'){if(c.v&&!RANKS[c.v])return;S.rank=c.v;c={t:'cop',v:!!c.v}}
 if(c.t==='cop'){S.cop=c.v;S.skin=c.v?SKINS.findIndex(k=>k.n==='شرطة'):0;dress()}
 if(c.t==='ban')S.banned=c.v;
 lots();hud(true);save();say('📢 وصلك تحديث')}
function send(to,t,v){const c={id:Date.now()+Math.random(),to,t,v};if(to===pid)apply(c);else X_.cmds=[...X_.cmds.slice(-15),c]}
function admin(){open('⚙️ الأدمن',[[{}&&'اللاعبين:',[]],...[{id:pid,name:'أنا'},...others].map(o=>[esc(o.name||'لاعب'),[['+50 ألف',()=>send(o.id,'money',50000)],['-50 ألف',()=>send(o.id,'money',-50000)],['مزرعة',()=>send(o.id,'farm')],['بيت',()=>send(o.id,'house')],...Object.entries(ANIMALS).map(([k,a])=>[a.n,()=>send(o.id,'animal',k)]),['عيّن شرطي',()=>send(o.id,'cop',true)],['اعزل',()=>send(o.id,'cop',false)],['باند',()=>send(o.id,'ban',true)],['فك الباند',()=>send(o.id,'ban',false)]]])])}
const RANKS={minister:'👑 وزير الداخلية',deputy:'🎖️ نائب الوزير',lt:'⭐ ملازم',soldier:'🪖 جندي'};
const rankOf=()=>S.rank||(S.cop?'soldier':'');
function records(){const rec=[...X_.log,...others.flatMap(o=>o.log||[])];open('📒 سجل المخالفات',[['',[['➕ سجّل مخالفة',()=>form()]]],...(rec.length?rec.map(r=>['📄 '+esc(r),[]]):[['السجل فارغ',[]]])])}
function armory(){open('🔫 محل السلاح',Object.entries(WP).map(([k,[n,p]])=>[n+' · '+p.toLocaleString('en-US')+' د.ع',[['اشتري',()=>{if(S.wp?.[k])return say('عندك منه');if(pay(p)){S.wp={...S.wp,[k]:1};save();hud(true);say('صار بالحقيبة')}}]]]))}
function minister(){if(S.rank!=='minister')return say('هذا المكتب للوزير بس');S.vault=S.vault||0;const f=n=>n.toLocaleString('en-US');
 const move=v=>()=>{if(v>0){if(!pay(v))return}else{if(S.vault< -v)return say('الخزنة ما تكفي');S.money-=v}S.vault+=v;save();hud(true);minister()};
 open('🏛️ مكتب الوزير',[['🔐 خزنة الوزارة: <b>'+f(S.vault)+' د.ع</b>',[['إيداع 10 آلاف',move(10000)],['إيداع 100 ألف',move(100000)],['سحب 10 آلاف',move(-10000)],['سحب 100 ألف',move(-100000)]]],
  ...(others.length?others.map(o=>['👤 '+esc(o.name||'لاعب')+' · '+(RANKS[o.rank]||'مدني'),[...['deputy','lt','soldier'].map(r=>['عيّن '+RANKS[r].slice(3),()=>{send(o.id,'rank',r);say('تم التعيين')}]),['فصل',()=>{send(o.id,'rank','');say('انفصل')}],...[10000,50000].map(v=>['ادفعله '+f(v),()=>{if(S.vault<v)return say('الخزنة ما تكفي');S.vault-=v;send(o.id,'money',v);save();minister()}])]]):[['ماكو لاعبين متصلين هسه',[]]])])}
function police(){const r=rankOf();open('👮 مركز الشرطة',[['رتبتك: '+(RANKS[r]||'مدني'),[]],...(r?[['',[['📒 السجل',records]]]]:[['الوزير أو نائبه يعينك',[]]]),['',[['🔫 محل السلاح',armory],...(r==='minister'?[['🏛️ مكتب الوزير',minister]]:[])]]])}
G.police=police;G.records=records;G.armory=armory;G.minister=minister;G.rank=rankOf;
function form(){open('سجل جديد',[['',[]]]);const i=el('input','padding:8px;width:80%;user-select:text','',panel);i.placeholder='اسم المتهم والتهمة';i.onkeydown=e=>e.stopPropagation();
 el('button','margin:6px','حفظ',panel).onclick=()=>{if(i.value.trim()){X_.log=[...X_.log.slice(-19),i.value.trim().slice(0,60)];S.log=X_.log;save()}police()}}
// الحقيبة وشريط 1-5
const items=()=>[...Object.keys(S.wp||{}).map(k=>({k:'w'+k,n:WP[k][0],use:()=>equip(k)})),
 ...Object.entries(S.seeds||{}).filter(a=>a[1]>0).map(([k,q])=>({k:'s'+k,n:'🌱 '+CROPS[k]?.n+' '+q,use:()=>{S.crop=k;say('اخترت بذور '+CROPS[k]?.n)}})),
 ...Object.entries(S.bag).map(([k,q])=>({k:'b'+k,n:k+' '+q,use:()=>eat(k)}))];
const bar=el('div','position:fixed;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:4px;direction:ltr;z-index:3','');
let sel=0,barKey='';
function draw(){const it=items(),h=S.hot||[];const k=JSON.stringify([h,sel,it.map(i=>i.n)]);if(k===barKey)return;barKey=k;bar.innerHTML='';
 for(let n=0;n<5;n++){const x=it.find(i=>i.k===h[n]);el('button','width:62px;height:54px;padding:2px;font-size:11px;background:'+(sel===n?'#1f6f78':'#7a5530'),(n+1)+'<br>'+(x?x.n:''),bar).onclick=()=>use(n)}
 el('button','height:54px','🎒 I',bar).onclick=openBag}
panel.id='panel';el('style','',`#panel{inset:auto!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%);width:min(94vw,560px);max-height:88vh;direction:rtl;background:linear-gradient(#26222a,#161419)!important;color:#eee;border:1px solid #4a434f!important;box-shadow:0 20px 60px #000a;z-index:8!important}#panel h3{color:#ffc933;margin-bottom:8px}#panel div{background:#201d24;border:1px solid #3a343f;border-radius:8px;padding:8px}#panel button{background:#2d2833;border-color:#4a434f}#panel button:hover{background:#c4622d}#panel input{background:#201d24;color:#fff;border:1px solid #4a434f;border-radius:8px}`,document.head);
// حقيبة بشكل مربعات
el('style','',`#inv{position:fixed;inset:0;z-index:7;display:none;place-content:center;background:rgba(0,0,0,.45);touch-action:auto}
#inv .w{width:min(94vw,520px);max-height:92vh;overflow:auto;background:linear-gradient(#26222a,#161419);border:1px solid #4a434f;border-radius:14px;padding:14px;color:#eee;direction:ltr;box-shadow:0 20px 60px #000a}
#inv .h{display:flex;justify-content:space-between;align-items:center;font-weight:bold;color:#ffc933}#inv .p{height:6px;background:#38323d;border-radius:4px;margin:10px 0}#inv .p i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#ffb300,#ff6a00)}
#inv .g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}#inv .c{position:relative;aspect-ratio:3/4;padding:4px;background:#201d24;border:1px solid #3a343f;border-radius:8px;color:#ddd;font-size:11px;display:flex;flex-direction:column;align-items:center;justify-content:center}
#inv .c:hover{border-color:#ffb300}#inv .c svg{width:80%;filter:drop-shadow(0 4px 4px #000a)}#inv .k{position:absolute;top:4px;left:4px;background:#ffc933;color:#000;border-radius:4px;padding:0 5px}#inv .q{position:absolute;top:4px;right:4px;background:#000a;border-radius:8px;padding:0 6px}`,document.head);
const svg=b=>'<svg viewBox="0 0 48 48">'+b+'</svg>';
const ART={wsword:svg('<path d="M10 38C24 30 36 18 42 4 30 10 17 22 7 34z" fill="#cfd6de" stroke="#69727c"/><path d="M5 30l13 13" stroke="#c9972e" stroke-width="4"/><path d="M11 37l-7 7" stroke="#5a3216" stroke-width="5"/>'),
 wmik:svg('<path d="M6 42L28 20" stroke="#6b4423" stroke-width="5"/><circle cx="33" cy="15" r="10" fill="#2b2b2e"/><circle cx="30" cy="12" r="3" fill="#777"/>'),
 wbrno:svg('<path d="M3 40l12-12 6 4-9 14z" fill="#7a4a22"/><path d="M15 30L44 4" stroke="#444a52" stroke-width="4"/><path d="M18 30l13-11" stroke="#8a5a30" stroke-width="6"/>')};
const inv=el('div','','');inv.id='inv';
function openBag(){document.exitPointerLock?.();panel.style.display='none';inv.style.display='grid';const all=items(),hot=S.hot=S.hot||[];
 const inHot=all.filter(i=>hot.includes(i.k)),rest=all.filter(i=>!hot.includes(i.k));
 const qty=i=>i.k[0]==='b'?S.bag[i.k.slice(1)]:i.k[0]==='s'?S.seeds[i.k.slice(1)]:1;
 const art=i=>ART[i.k]||ICON[i.k[0]==='s'?CROPS[i.k.slice(1)]?.n:i.k.slice(1)]||'📦';
 const kg=all.reduce((t,i)=>t+qty(i)*(i.k[0]==='w'?4:i.k[0]==='s'?.1:.5),0);
 inv.innerHTML='<div class="w"><div class="h"><span>👤 '+esc(S.name||'لاعب')+'</span><span style="color:#fff;letter-spacing:3px">INVENTORY</span><span>'+kg.toFixed(1)+' / 120 kg</span></div><div class="p"><i style="width:'+Math.min(100,kg/1.2)+'%"></i></div><div class="g"></div></div>';
 const g=inv.querySelector('.g'),n=Math.max(20,Math.ceil((rest.length+5)/5)*5);
 for(let c=0;c<n;c++){const it=c<5?inHot.find(i=>i.k===hot[c]):rest[c-5];
  const b=el('button','',(c<5?'<span class="k">'+(c+1)+'</span>':'')+(it?'<span class="q">'+qty(it)+'</span>'+art(it)+'<span dir="rtl">'+esc(it.n.replace(/ \d+$/,''))+'</span>':''),g);b.className='c';
  b.onclick=()=>{if(it)itemMenu(it,c)}}}
function itemMenu(it,c){inv.style.display='none';const hot=S.hot=S.hot||[],name=it.k.slice(1),rows=[];
 rows.push(['',[['✅ استخدم',()=>{panel.style.display='none';it.use()}],[c<5?'شيله من الشريط':'حطه بالشريط',()=>{if(c<5)hot[c]=null;else{const f=[0,1,2,3,4].find(x=>!items().some(i=>i.k===hot[x]));if(f===undefined)return say('الخانات مليانة');hot[f]=it.k}save();panel.style.display='none';openBag()}]]]);
 if(it.k[0]==='b'){const mates=others.filter(o=>Math.hypot(o.x-S.x,o.z-S.z)<5);
  rows.push(['🤝 أعطي:',mates.length?mates.map(o=>[esc(o.name||'لاعب'),()=>{if(!(S.bag[name]>0))return;take(name);send(o.id,'item',name);save();hud(true);say('انطيت '+name);panel.style.display='none'}]):[['ماكو لاعب قريب',()=>{}]]]);
  rows.push(['',[['🗑️ ارمي واحد',()=>{if(S.bag[name]>0)take(name);save();hud(true);panel.style.display='none';say('رميت '+name)}]]])}
 open(esc(it.n),rows)}
inv.onclick=e=>{if(e.target===inv)inv.style.display='none'};
function use(n){sel=n;const it=items().find(i=>i.k===(S.hot||[])[n]);if(eq&&it?.k!=='w'+eq)holster();if(it&&it.k!=='w'+eq)it.use()}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!started)return;const m=/^Digit([1-5])$/.exec(e.code);if(m)use(m[1]-1);if(e.code==='KeyZ')bar.style.display=bar.style.display==='none'?'flex':'none';if(e.code==='KeyI'){if(inv.style.display==='grid')inv.style.display='none';else openBag()}if(e.code==='Escape')inv.style.display='none';if(e.code==='KeyP'&&near(X,Z,5))police()});
const tools=$('tools');el('button','','⚙️',tools).onclick=()=>{if(isAdmin)return admin();open('رمز الأدمن',[['',[]]]);const i=el('input','padding:8px;user-select:text','',panel);i.type='password';i.onkeydown=e=>e.stopPropagation();el('button','margin:6px','دخول',panel).onclick=()=>{if(i.value===CODE){isAdmin=true;admin()}else say('الرمز غلط')}};
const pb=el('button','','👮',tools);pb.onclick=()=>near(X,Z,5)?police():say('روح لمركز الشرطة (يمين السوق)');
const ban=el('div','position:fixed;inset:0;background:#300;color:#fff;font-size:26px;display:none;place-content:center;z-index:9','⛔ إنت محظور من السيرفر');
let done={};
setInterval(()=>{X_.rank=rankOf();for(const o of others)for(const c of o.cmds||[])if(c.to===pid&&!done[c.id]&&!(S.seen||[]).includes(c.id)){done[c.id]=1;S.seen=[...(S.seen||[]).slice(-40),c.id];apply(c)}
 if(!X_.log.length&&S.log)X_.log=S.log;ban.style.display=S.banned?'grid':'none';draw()},400);
// ===== لا صوصوة =====
SFX.bird=SFX.chick=()=>{};
// ===== أسلحة تشتغل =====
let held2=null,eq=null,cool=0;
function equip(k){if(held2){hand.remove(held2);held2=null}eq=eq===k?null:k;if(!eq)return say('خليت السلاح');
 const g=held2=new THREE.Group(),m=(w,h,d,c,y,z)=>box(w,h,d,c,0,y,z,g);
 if(k==='sword'){m(.03,.09,.75,0xd8dee6,.06,-.62);m(.2,.04,.04,0xc9972e,.06,-.23);m(.04,.05,.18,0x4a2a12,.06,-.14)}
 else if(k==='mik'){m(.05,.05,.55,0x6b4423,.06,-.45);ball(.11,0x222226,0,.06,-.76,g)}
 else{m(.05,.06,.85,0x3a3f46,.09,-.65);m(.08,.11,.45,0x7a4a22,.04,-.22)}
 g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=10}});hand.add(g);say(WP[k][0]+' بإيدك: كليك أو F للضرب')}
function hurt(){audio();const gun=eq==='brno';if(gun){tone(180,.25,'sawtooth',.3,40);puff(S.x-Math.sin(yaw),1.6,S.z-Math.cos(yaw),0xdddddd,.6,.6,2)}else tone(500,.14,'triangle',.15,120)}
function attack(){if(!eq||!started||Date.now()<cool||panel.style.display==='block'||inv.style.display==='grid')return;cool=Date.now()+(eq==='brno'?900:450);hurt();
 const base=hand.rotation.x;hand.rotation.x=base+(eq==='brno'?.25:-.9);setTimeout(()=>hand.rotation.x=base,140);
 const fx=-Math.sin(yaw),fz=-Math.cos(yaw),range=eq==='brno'?30:3;
 for(const o of others){const dx=o.x-S.x,dz=o.z-S.z,d=Math.hypot(dx,dz);if(d<range&&(dx*fx+dz*fz)/(d||1)>(eq==='brno'?.97:.6)){send(o.id,'hit',eq==='brno'?50:eq==='sword'?34:20);say('صبت '+(o.name||'لاعب'));break}}}
addEventListener('mousedown',e=>{if(e.button===0&&document.pointerLockElement===cv)attack()});
addEventListener('keydown',e=>{if(e.code==='KeyF'&&e.target.tagName!=='INPUT')attack()});
let hp=100,hpAt=0;
G.heal=()=>{hp=100};G.close=()=>{panel.style.display='none';inv.style.display='none'};
const apply0=apply;apply=c=>{if(c.t==='item'){if(typeof c.v!=='string'||!(c.v in EAT||c.v in PRICE))return;put(c.v);save();hud(true);return say('🎁 وصلك '+c.v)}if(c.t==='hit'){if(Date.now()-hpAt>15000)hp=100;hpAt=Date.now();hp-=c.v;const f=$('fade');f.textContent='';f.style.background='#800';f.style.opacity=.5;setTimeout(()=>{f.style.opacity=0;setTimeout(()=>f.style.background='#000',800)},250);
  if(hp<=0){hp=100;G.die('💀 طحت!')}else say('🩸 انضربت، صحتك '+hp);return}
 if(c.t==='wp'){S.wp={...S.wp,[c.v]:1};save();return say('🎁 وصلك '+WP[c.v][0])}apply0(c)};
// ===== لوحة الأدمن =====
el('style','',`.adm{direction:rtl;background:#161419;color:#eee;border:1px solid #4a434f;border-radius:12px;margin:10px 0;padding:10px;text-align:right}.adm b{color:#ffc933;font-size:16px}.adm div{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center}.adm button{font-size:12px;padding:6px 9px;background:#2d2833;border-color:#4a434f}.adm button:hover{background:#c4622d}`,document.head);
admin=()=>{document.exitPointerLock?.();panel.style.display='block';panel.innerHTML='<h3>⚙️ لوحة الأدمن</h3>';
 for(const o of[{id:pid,name:(S.name||'أنا')+' (إنت)'},...others]){const card=el('div','','<b>👤 '+esc(o.name||'لاعب')+'</b>',panel);card.className='adm';
  for(const[title,list]of[['💰 فلوس',[['+10 آلاف','money',10000],['+100 ألف','money',100000],['-10 آلاف','money',-10000]]],['🏡 أملاك',[['مزرعة','farm'],['بيت','house']]],['🐑 حلال',Object.entries(ANIMALS).map(([k,a])=>[a.n,'animal',k])],['⚔️ سلاح',Object.entries(WP).map(([k,w])=>[w[0],'wp',k])],['👮 إدارة',[['👑 عيّن وزير','rank','minister'],['اعزل','rank',''],['⛔ باند','ban',true],['فك الباند','ban',false]]]]){const r=el('div','','<span>'+title+':</span>',card);for(const[n,t,v]of list)el('button','',n,r).onclick=()=>{send(o.id,t,v);say('تم ✅')}}}
 el('button','margin:8px','إغلاق',panel).onclick=()=>panel.style.display='none'};
const gear=[...$('tools').children].find(b=>b.textContent==='⚙️'),ask0=gear.onclick;
gear.onclick=()=>{if(S.adm)return admin();ask0();const i=panel.querySelector('input'),ok=i?.nextSibling,go=ok?.onclick;if(go)ok.onclick=()=>{if(i.value===CODE){S.adm=true;save()}go()}};
// ===== أكل وشرب =====
const EAT={'ماء':[0,65,500],'لبن':[20,55,1000],'خبز تنور':[50,0,4000],'كباب':[85,0,6000],'مسگوف':[100,0,9000],'سمچ':[30,0],'تمر':[25,0],'بيض':[30,0],'حليب':[20,45],'حليب غنم':[20,45],'قيمر':[65,0],'مخلمة':[80,0],'مرك بامية':[95,25]};
const full=v=>Math.max(0,Math.min(100,v));
function eat(k){const v=EAT[k];if(!v)return say(k+' ما يتاكل، بيعه أو اطبخه');take(k);S.food=full(S.food+v[0]);S.water=full(S.water+v[1]);S.energy=full(S.energy+10);lastE=S.energy;audio();say((v[0]?'🍽️ أكلت ':'🥤 شربت ')+k);save();hud(true)}
const needs=el('div','position:fixed;right:8px;top:100px;width:150px;background:#161419dd;color:#fff;border-radius:10px;padding:8px;font-size:13px;z-index:3','');
function buy(){open('🍞 أكل وشرب',Object.entries(EAT).filter(([,v])=>v[2]).map(([k,v])=>[k+' ('+v[2]+' د.ع)',[['اشتري',()=>{if(pay(v[2])){put(k);save();hud(true);say('بالحقيبة: '+k)}}]]]))}
el('button','','🍞',$('tools')).onclick=()=>near(-8,0,9)?buy():say('روح للسوق حتى تشتري');
let lastE=null,dry=0;
setInterval(()=>{if(!started)return;if(S.food==null){S.food=S.water=100;put('ماء',3);put('خبز تنور',2);say('عندك ماي وخبز بالحقيبة I')}
 if(lastE!=null&&S.energy>lastE+5)S.food=full(S.food+S.energy-lastE);
 S.food=full(S.food-.055);S.water=full(S.water-.07);
 const empty=!S.food||!S.water;if(empty)S.energy=full(S.energy-2);dry=empty?dry+1:0;
 if(dry===1)say(S.water?'🍞 جوعان! كل شي':'💧 عطشان! اشرب (من الشط اضغط E)');
 if(dry>=60){dry=0;G.die('😵 متت من الجوع والعطش')}
 lastE=S.energy;
 needs.innerHTML=[['🍞 الأكل',S.food,'#ff9f1c'],['💧 الماي',S.water,'#2ec4ff']].map(([n,v,c])=>'<div>'+n+' '+Math.round(v)+'%</div><div style="height:6px;background:#444;border-radius:4px"><div style="height:6px;border-radius:4px;width:'+v+'%;background:'+c+'"></div></div>').join('')},1000);
// ===== أصوات حقيقية =====
function noise(dur,freq,vol,type='lowpass',delay=0){if(!AC)return;const b=AC.createBuffer(1,AC.sampleRate*dur,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type=type;f.frequency.value=freq;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(master);s.start(AC.currentTime+delay)}
hurt=()=>{audio();if(eq==='brno'){noise(.5,2500,.9);noise(1.1,300,.7);noise(.08,3000,.3,'highpass',.55);noise(.08,2000,.3,'highpass',.72);puff(S.x-Math.sin(yaw),1.65,S.z-Math.cos(yaw),0xdddddd,.6,.5,2)}
 else if(eq==='sword'){noise(.22,3500,.5,'bandpass');tone(2600,.3,'triangle',.04,2400,.08)}else{noise(.2,700,.5,'bandpass');noise(.18,160,.9,'lowpass',.1)}};
function chew(){for(let i=0;i<5;i++)noise(.025+Math.random()*.02,900+Math.random()*1300,.1+Math.random()*.08,'bandpass',i*.028+Math.random()*.015)}
function gulp(){noise(.09,420,.14,'lowpass');tone(190,.09,'sine',.07,95,.03)}
// ===== مسكة السلاح =====
const equip0=equip;equip=k=>{equip0(k);arm.visible=!eq;if(!held2)return;const skin=0xc68a5e,sleeve=arm.children[0].material.color.getHex(),grip=(x,y,z)=>{box(.11,.11,.1,skin,x,y,z,held2);for(let i=0;i<4;i++)box(.12,.022,.02,0xb57a50,x,y+.04-i*.027,z-.055,held2);const a=box(.13,.13,.45,0xffffff,x+.09,y-.11,z+.26,held2);a.material=new THREE.MeshStandardMaterial({color:sleeve});a.rotation.set(.38,.3,0)};
 grip(0,.05,-.13);if(eq==='brno'){grip(-.02,.02,-.6);box(.015,.05,.015,0x111111,0,.15,-1.05,held2);cyl(.022,.022,.4,0x222428,0,.1,-1.2,held2).rotation.x=Math.PI/2}
 held2.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=10}})};
const holster=()=>{if(eq)equip(eq)};
addEventListener('keydown',e=>{if(e.code==='KeyX'&&e.target.tagName!=='INPUT')holster()});
el('button','','✋',$('tools')).onclick=holster;
// ===== أكل بحركة =====
let busy=false;const eat0=eat;
eat=k=>{if(!(S.bag[k]>0))return;const v=EAT[k];if(!v||busy)return v?0:eat0(k);holster();busy=true;audio();arm.visible=false;const drink=v[1]>v[0],g=new THREE.Group();
 if(drink){cyl(.055,.055,.22,k==='ماء'?0x6fc3e8:0xf4f1e8,0,0,0,g);cyl(.025,.025,.05,0x1f6f78,0,.135,0,g)}else if(k==='خبز تنور')cyl(.14,.14,.03,0xd9a45a,0,0,0,g).rotation.x=1.2;else{ball(.09,k==='تمر'?0x7a3b12:0x8a4a22,0,0,0,g);box(.2,.03,.16,0xd9a45a,0,-.07,0,g)}
 box(.1,.09,.1,0xc68a5e,.02,-.1,.02,g);g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=11}});cam.add(g);let t=0,beat=-1;
 (function step(){t+=1/120;const up=Math.min(1,t*3,(2.2-t)*3);g.position.set(.3-.3*up,-.42+.24*up+(drink?0:Math.sin(t*14)*.012),-.6+.14*up);g.rotation.x=drink?up*1.1:0;
  const b=t*2.4|0;if(b!==beat&&t>.4){beat=b;drink?gulp():chew()}
  if(t<2.2)requestAnimationFrame(step);else{cam.remove(g);arm.visible=true;busy=false;eat0(k)}})()};
// ===== الهود =====
needs.remove();el('style','',`#map{width:230px!important;height:150px!important;bottom:74px!important;left:12px!important;border:2px solid #ffffff55!important;border-radius:6px!important}
#hex{position:fixed;left:12px;bottom:12px;display:flex;gap:6px;direction:ltr;z-index:3}#hex div{width:34px;height:38px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);display:grid;place-content:center;font-size:15px}
.box{background:#14131add!important;color:#fff!important;border-color:#ffffff22!important}#money{color:#5dff9b!important}@media(pointer:fine){#joy{display:none}}@media(pointer:coarse){#map{width:110px!important;height:90px!important;bottom:190px!important}#hex{bottom:150px}}`,document.head);
const cv2=$('map');cv2.width=460;cv2.height=300;const hex=el('div','','');hex.id='hex';
drawMap=()=>{const g=cv2.getContext('2d'),k=6;g.fillStyle='#2b2d31';g.fillRect(0,0,460,300);g.save();g.translate(230,190);g.rotate(S.view?0:yaw);g.scale(k,k);g.translate(-S.x,-S.z);
 g.fillStyle='#1f4f6b';g.fillRect(-90,-28,180,8);g.fillStyle='#8b9097';for(const[x,z,w,h]of[[-30,.5,60,3],[-1.5,-18,3,176],[-70,19.3,140,3.4],[-70,39,140,2],[-70,57,140,2],[-70,96,140,2.4],[-70,114,140,2.4],[-70,132,140,2.4]])g.fillRect(x,z,w,h);
 g.fillStyle='#55585f';for(const w of walls)g.fillRect(w.x0,w.z0,w.x1-w.x0,w.z1-w.z0);g.fillStyle='#3f6b3a';FARMS.forEach(F=>g.fillRect(F.x-1.5,F.z-1.5,18,9.5));
 const dot=(x,z,c,i)=>{g.save();g.translate(x,z);g.rotate(S.view?0:-yaw);g.fillStyle=c;g.beginPath();g.arc(0,0,1.8,0,7);g.fill();g.font='2.2px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(i,0,0);g.restore()};
 dot(-8,-3,'#ff9f1c','🛒');dot(X,Z,'#2e7dff','👮');dot(-19,8,'#888','💼');for(const d of G.dots)dot(...d);if(S.farm)dot(FARMS[S.fl].mx,FARMS[S.fl].mz,'#1d9b55','🌾');if(S.hl>=0)dot(HOUSES[S.hl].x,HOUSES[S.hl].z,'#c9896a','🏠');for(const o of others)dot(o.x,o.z,'#fff','👤');g.restore();
 g.fillStyle='#ff6a00';g.beginPath();g.moveTo(230,176);g.lineTo(241,202);g.lineTo(230,196);g.lineTo(219,202);g.fill()};
setInterval(()=>{if(!started)return;const night=Math.sin(worldT()/DAY*Math.PI*2)<-.2,w=weatherNow(),warmPlace=insideHouse()>=0||near(-18.6,-7,4);
 S.warm=full((S.warm??100)+(warmPlace?5:(night||w==='rain'||w==='storm')?-.7:.6));if(!S.warm){hp=Math.max(10,hp-2);S.energy=full(S.energy-1)}
 hex.innerHTML=[['❤️',hp,'#27c46b','الصحة'],['⚡',S.energy,'#e8c21a','الطاقة'],['🍔',S.food,'#ff7a1a','الأكل'],['💧',S.water,'#17b8d6','الماي'],['🔥',S.warm,'#7b6cff','الدفو (البرد)']].map(([i,v,c,n])=>'<div title="'+n+' '+Math.round(v??100)+'%" style="background:linear-gradient(to top,'+c+' '+(v??100)+'%,#3a3a42 0)">'+i+'</div>').join('')},500);
// ===== التلفون =====
el('style','',`@media(pointer:coarse){#tools{display:grid!important;grid-template-columns:auto auto;gap:4px!important;top:70px!important}#tools button{font-size:16px!important;padding:5px 7px!important}
#joy{bottom:66px!important;left:12px!important}#acts{bottom:66px!important;right:8px!important;max-width:52vw!important}#acts button{font-size:13px;padding:9px 11px}
#bar{width:max-content;bottom:max(8px,env(safe-area-inset-bottom))!important}#bar button{width:44px!important;height:48px!important;font-size:9px!important;overflow:hidden}
#hex{bottom:196px!important}#map{bottom:240px!important}#goal{font-size:11px;max-width:42vw!important}#stats{font-size:12px}#inv .g{grid-template-columns:repeat(4,1fr)!important}#inv .w{padding:8px!important}}
@media(pointer:coarse) and (orientation:landscape){#map{display:none}#hex{bottom:auto!important;top:8px;left:50%!important;transform:translateX(-50%)}#goal{max-width:26vw!important}}`,document.head);
bar.id='bar';
const touch=el('div','position:fixed;right:12px;bottom:200px;display:flex;flex-direction:column;gap:8px;z-index:3','');
const tbtn=(t,f)=>{const b=el('button','width:62px;height:62px;border-radius:50%;font-size:24px;display:none;padding:0',t,touch);b.onpointerdown=e=>{e.preventDefault();audio();f()};return b};
const hitB=tbtn('⚔️',attack),sipB=tbtn('🥤',()=>{S.water=full(S.water+45);say('🥤 شربت من الشط')});
setInterval(()=>{hitB.style.display=eq?'block':'none';sipB.style.display=started&&S.z<-17?'block':'none'},250);
// الاسم واللبس مرة وحدة بس
$('start').addEventListener('click',()=>{S.ready=true;save()});
addEventListener('pagehide',save);
addEventListener('pointerdown',()=>AC?.resume?.());
if(S.ready)$('start').click();
// تحديث تلقائي: إذا تغير رقم النسخة بالموقع، احفظ وأعد التشغيل
let ver=null,going=false;
async function check(){try{const r=await fetch('version.txt',{cache:'no-store'});if(!r.ok)return;const v=(await r.text()).trim();if(ver===null)ver=v;else if(v!==ver&&!going){going=true;say('🔄 أكو تحديث، اللعبة راح تعيد التشغيل...');save();setTimeout(()=>location.reload(),3000)}}catch(e){}}
check();setInterval(check,30000);
})();
