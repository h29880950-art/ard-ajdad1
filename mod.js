// إضافات: أدمن، شرطة، خيل، شريط أدوات وحقيبة
(()=>{
const CODE='200555',X=34,Z=-8,WP={sword:['🗡️ سيف',15000],mik:['🏏 مكوار',5000],brno:['🔫 برنو',40000]};
const el=(t,css,h,p=document.body)=>{const e=document.createElement(t);e.style.cssText=css;e.innerHTML=h;p.append(e);return e};
const esc=s=>String(s??'').replace(/[<>&"]/g,c=>'&#'+c.charCodeAt(0)+';');
const X_={cmds:[],log:[]};window.modExtra=X_;let others=[],isAdmin=false;
window.modPeers=l=>others=l;
const G=window.G={dots:[],others:()=>others,X:X_,panel:(t,r)=>open(t,r),el,send:(a,b,c)=>send(a,b,c)};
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
 if(c.t==='tax'){if(S.rank!=='minister'||!(c.v>0))return;S.vault=(S.vault||0)+Math.min(1e6,c.v);return save()}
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
 ...Object.entries(S.bag).map(([k,q])=>({k:'b'+k,n:k+' '+q,use:()=>Object.hasOwn(ITEMS,k)?useItem(k):eat(k)}))];
const bar=el('div','position:fixed;left:50%;bottom:8px;transform:translateX(-50%);display:flex;gap:4px;direction:ltr;z-index:3','');
let sel=0,barKey='';
function draw(){const it=items(),h=S.hot||[];const k=JSON.stringify([h,sel,it.map(i=>i.n)]);if(k===barKey)return;barKey=k;bar.innerHTML='';
 for(let n=0;n<5;n++){const x=it.find(i=>i.k===h[n]);el('button','width:62px;height:54px;padding:2px;font-size:11px;background:'+(sel===n?'#1f6f78':'#7a5530'),(n+1)+'<br>'+(x?x.n:''),bar).onclick=()=>use(n)}
 el('button','height:54px','🎒 I',bar).onclick=openBag}
panel.id='panel';el('style','',`#panel{inset:auto!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%);width:min(94vw,560px);max-height:88vh;direction:rtl;background:linear-gradient(#26222a,#161419)!important;color:#eee;border:1px solid #4a434f!important;box-shadow:0 20px 60px #000a;z-index:8!important}#panel h3{color:#ffc933;margin-bottom:8px}#panel div{background:#201d24;border:1px solid #3a343f;border-radius:8px;padding:8px}#panel button{background:#2d2833;border-color:#4a434f}#panel button:hover{background:#c4622d}#panel input{background:#201d24;color:#fff;border:1px solid #4a434f;border-radius:8px}`,document.head);
// ===== حقيبة بنظام qb-inventory: سحب وإفلات، كلك يمين، كمية، وأغراض على الأرض =====
el('style','',`#inv{position:fixed;inset:0;z-index:7;display:none;grid-template-columns:auto auto auto;gap:14px;place-content:center;align-items:start;background:rgba(5,8,14,.72);direction:ltr;touch-action:none;overflow:auto;padding:8px;color:#eee}
#inv .pn{background:#0f131acc;border:1px solid #ffffff1c;border-radius:6px;padding:10px}#inv .h{display:flex;justify-content:space-between;gap:20px;font-size:13px;margin-bottom:6px}#inv .wb{height:4px;background:#ffffff1a;margin-bottom:8px}#inv .wb i{display:block;height:100%;background:#4caf7d}
#inv .g{display:grid;grid-template-columns:repeat(5,90px);grid-auto-rows:104px;gap:5px;max-height:70vh;overflow:auto}
#inv .s{position:relative;background:#ffffff0d;border:1px solid #ffffff1f;border-radius:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:30px;cursor:grab}#inv .s:hover{background:#ffffff1c}
#inv .s svg{width:56px;height:56px;pointer-events:none}#inv .s span{pointer-events:none}#inv .nm{position:absolute;bottom:0;left:0;right:0;font-size:11px;background:#0008;text-align:center;direction:rtl;padding:2px}#inv .q{position:absolute;top:2px;right:4px;font-size:11px}#inv .w{position:absolute;bottom:20px;right:4px;font-size:9px;color:#aaa}#inv .k{position:absolute;top:2px;left:4px;font-size:11px;background:#ffffff33;border-radius:3px;padding:0 4px}
#inv .mid{display:flex;flex-direction:column;gap:8px;align-self:center;width:110px}#inv .mid input,#inv .mid button{width:100%;padding:10px 4px;background:#0f131a;color:#fff;border:1px solid #ffffff33;border-radius:4px;text-align:center;font-size:13px}
#ctx{position:fixed;z-index:9;background:#10141b;border:1px solid #ffffff2e;border-radius:6px;padding:4px;display:none;min-width:150px;direction:rtl}#ctx button{display:block;width:100%;background:none;border:0;text-align:right;padding:8px 12px;border-radius:4px}#ctx button:hover{background:#4caf7d55}#ctx div{color:#ffc933;font-size:12px;padding:4px 12px}
#ghost{position:fixed;z-index:10;width:64px;height:64px;margin:-32px;pointer-events:none;display:none;font-size:36px;text-align:center}#ghost svg{width:64px;height:64px}
@media(max-width:1000px){#inv{grid-template-columns:auto;place-content:start center}#inv .g{grid-template-columns:repeat(5,62px);grid-auto-rows:76px;max-height:38vh}#inv .mid{flex-direction:row;width:auto;align-self:auto}#inv .s svg{width:38px;height:38px}}`,document.head);
const svg=b=>'<svg viewBox="0 0 48 48">'+b+'</svg>';
const ART={wsword:svg('<path d="M10 38C24 30 36 18 42 4 30 10 17 22 7 34z" fill="#cfd6de" stroke="#69727c"/><path d="M5 30l13 13" stroke="#c9972e" stroke-width="4"/><path d="M11 37l-7 7" stroke="#5a3216" stroke-width="5"/>'),
 wmik:svg('<path d="M6 42L28 20" stroke="#6b4423" stroke-width="5"/><circle cx="33" cy="15" r="10" fill="#2b2b2e"/><circle cx="30" cy="12" r="3" fill="#777"/>'),
 wbrno:svg('<path d="M3 40l12-12 6 4-9 14z" fill="#7a4a22"/><path d="M15 30L44 4" stroke="#444a52" stroke-width="4"/><path d="M18 30l13-11" stroke="#8a5a30" stroke-width="6"/>')};
const inv=el('div','','');inv.id='inv';const ctx=el('div','','');ctx.id='ctx';const ghost=el('div','','');ghost.id='ghost';
const SLOTS=30;
const nameOf=k=>k[0]==='b'?k.slice(1):k[0]==='s'?'بذور '+(CROPS[k.slice(1)]?.n||''):WP[k.slice(1)]?.[0]||k;
const qtyOf=k=>k[0]==='b'?S.bag[k.slice(1)]||0:k[0]==='s'?S.seeds[k.slice(1)]||0:S.wp?.[k.slice(1)]?1:0;
const kgOf=k=>k[0]==='w'?4:k[0]==='s'?.1:.5;
const art=k=>ART[k]||ICON[k[0]==='s'?CROPS[k.slice(1)]?.n:k.slice(1)]||ITEMS[k.slice(1)]?.[0]||({'ماء':'💧','لبن':'🥛','سمچ':'🐟','مسگوف':'🐟'})[k.slice(1)]||'📦';
function sync(){const have=items().map(i=>i.k);let s=S.slots;if(!Array.isArray(s)){s=Array(SLOTS).fill(null);(S.hot||[]).slice(0,5).forEach((k,i)=>s[i]=k||null)}
 while(s.length<SLOTS)s.push(null);for(let i=0;i<s.length;i++)if(s[i]&&(!have.includes(s[i])||s.indexOf(s[i])<i))s[i]=null;
 for(const k of have)if(!s.includes(k)){let i=s.findIndex((v,j)=>j>=5&&!v);if(i<0)s.push(k);else s[i]=k}S.slots=s;S.hot=s.slice(0,5)}
// أغراض مرمية على الأرض، يشوفها الكل
X_.drops=[];const allDrops=()=>[...X_.drops.map(d=>({...d,owner:pid})),...others.flatMap(o=>(o.drops||[]).map(d=>({...d,owner:o.id})))].filter(d=>d&&typeof d.k==='string'&&Number.isFinite(d.x)&&d.n>0);
const amount=k=>{const have=qtyOf(k),v=Math.floor(+inv.querySelector('input')?.value||0);return v>0?Math.min(v,have):have};
function removeItem(k,n){const name=k.slice(1);if(k[0]==='b'){S.bag[name]-=n;if(S.bag[name]<=0)delete S.bag[name]}else if(k[0]==='s')S.seeds[name]=Math.max(0,S.seeds[name]-n);else{delete S.wp[name];if(eq===name)holster()}}
function addItem(k,n){const t=k[0],name=k.slice(1);n=Math.max(1,Math.min(999,Math.floor(n)||1));if(t==='b'&&(Object.hasOwn(EAT,name)||Object.hasOwn(PRICE,name)||Object.hasOwn(ITEMS,name)))put(name,n);else if(t==='s'&&Object.hasOwn(CROPS,name))S.seeds[name]=(S.seeds[name]||0)+n;else if(t==='w'&&Object.hasOwn(WP,name))S.wp={...S.wp,[name]:1};else return false;return true}
const after=()=>{save();hud(true);sync();render()};
function dropItem(k,n){if(!(n>0)||qtyOf(k)<n)return;removeItem(k,n);X_.drops=[...X_.drops.slice(-14),{id:Date.now()+Math.random(),k,n,x:+S.x.toFixed(1),z:+S.z.toFixed(1)}];after()}
function giveItem(k,n,to){const o=others.find(o=>o.id===to);if(!o||Math.hypot(o.x-S.x,o.z-S.z)>5)return say('اللاعب ابتعد');if(!(n>0)||qtyOf(k)<n)return;removeItem(k,n);send(to,'item',{k,n});say('انطيت '+nameOf(k)+' × '+n);after()}
function pick(d){if(d.owner===pid){const i=X_.drops.findIndex(x=>x.id===d.id);if(i<0)return;X_.drops.splice(i,1);if(addItem(d.k,d.n))say('شلت '+nameOf(d.k)+' × '+d.n);after()}else send(d.owner,'pick',{id:d.id,by:pid})}
G.pick=pick;G.drops=allDrops;G.addItem=addItem;
function menu(k,x,y){ctx.innerHTML='';el('div','',nameOf(k)+' × '+qtyOf(k),ctx);const b=(t,f)=>{el('button','',t,ctx).onclick=()=>{ctx.style.display='none';f()}};
 b('✅ استخدم',()=>{inv.style.display='none';items().find(i=>i.k===k)?.use()});
 const mates=others.filter(o=>Math.hypot(o.x-S.x,o.z-S.z)<5);
 if(mates.length)for(const o of mates)b('🤝 أعطي '+esc(o.name||'لاعب'),()=>giveItem(k,amount(k),o.id));else b('🤝 أعطي (ماكو أحد قريب)',()=>say('قرّب من اللاعب حتى تعطيه'));
 b('🗑️ ارمي',()=>dropItem(k,amount(k)));
 ctx.style.display='block';ctx.style.left=Math.max(4,Math.min(x,innerWidth-ctx.offsetWidth-6))+'px';ctx.style.top=Math.max(4,Math.min(y,innerHeight-ctx.offsetHeight-6))+'px'}
let drag=null;
function render(){ctx.style.display='none';if(inv.style.display!=='grid')return;sync();const keep=inv.querySelector('input')?.value||'';
 const all=S.slots.filter(Boolean),kg=all.reduce((t,k)=>t+qtyOf(k)*kgOf(k),0),near_=allDrops().filter(d=>Math.hypot(d.x-S.x,d.z-S.z)<2.5);
 const cell=(k,attrs,n,key)=>'<div class="s" '+attrs+'>'+(key?'<span class="k">'+key+'</span>':'')+(k?'<span class="q">'+n+'x</span><span>'+art(k)+'</span><span class="w">'+(n*kgOf(k)).toFixed(1)+'kg</span><span class="nm">'+esc(nameOf(k))+'</span>':'')+'</div>';
 inv.innerHTML='<div class="pn"><div class="h"><b>'+esc(S.name||'لاعب')+'</b><span>'+kg.toFixed(1)+' / 120 kg</span></div><div class="wb"><i style="width:'+Math.min(100,kg/1.2)+'%"></i></div><div class="g">'+S.slots.map((k,i)=>cell(k,'data-s="'+i+'"',k&&qtyOf(k),i<5?i+1:'')).join('')+'</div></div>'
 +'<div class="mid"><input type="number" min="0" placeholder="الكمية (الكل)"><button data-z="use">استخدم</button><button data-z="give">أعطي</button><button data-z="close">سد</button></div>'
 +'<div class="pn" data-z="ground"><div class="h"><b>الأرض</b><span>اسحب هنا حتى ترمي</span></div><div class="g" data-z="ground">'+Array.from({length:Math.max(20,near_.length)},(_,i)=>{const d=near_[i];return cell(d?.k,d?'data-d="'+i+'"':'data-z="ground"',d?.n,'')}).join('')+'</div></div>';
 inv.querySelector('input').value=keep;inv.near=near_}
function openBag(){document.exitPointerLock?.();for(const k in keys)keys[k]=0;panel.style.display='none';inv.style.display='grid';render()}
inv.addEventListener('contextmenu',e=>{e.preventDefault();const c=e.target.closest('[data-s]'),k=c&&S.slots[c.dataset.s];if(k)menu(k,e.clientX,e.clientY)});
inv.addEventListener('pointerdown',e=>{ctx.style.display='none';const c=e.target.closest('[data-s],[data-d]');if(!c||e.button!==0)return;const k=c.dataset.s!=null?S.slots[c.dataset.s]:inv.near[c.dataset.d]?.k;if(!k)return;e.preventDefault();drag={k,from:c.dataset.s!=null?+c.dataset.s:null,drop:c.dataset.d!=null?inv.near[c.dataset.d]:null,x:e.clientX,y:e.clientY,moved:false,touch:e.pointerType!=='mouse'}});
addEventListener('pointermove',e=>{if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;drag.moved=true;ghost.style.display='block';ghost.innerHTML=art(drag.k);ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'});
addEventListener('pointercancel',()=>{drag=null;ghost.style.display='none'});
addEventListener('pointerup',e=>{const d=drag;drag=null;ghost.style.display='none';if(!d||inv.style.display!=='grid')return;
 if(!d.moved){if(d.drop)return pick(d.drop);if(d.touch)menu(d.k,e.clientX,e.clientY);return}
 const t=document.elementFromPoint(e.clientX,e.clientY),slot=t?.closest('[data-s]'),zone=t?.closest('[data-z]')?.dataset.z;
 if(d.drop){if(slot){pick(d.drop);if(d.drop.owner===pid){const to=+slot.dataset.s,now=S.slots.indexOf(d.k);if(now>=0)[S.slots[now],S.slots[to]]=[S.slots[to],S.slots[now]];after()}}return}
 if(slot){const to=+slot.dataset.s;[S.slots[d.from],S.slots[to]]=[S.slots[to],S.slots[d.from]];audio();tone(420,.05,'sine',.05,300);after()}
 else if(zone==='ground')dropItem(d.k,amount(d.k));
 else if(zone==='use'){inv.style.display='none';items().find(i=>i.k===d.k)?.use()}
 else if(zone==='give'){const o=others.filter(o=>Math.hypot(o.x-S.x,o.z-S.z)<5)[0];o?giveItem(d.k,amount(d.k),o.id):say('ماكو لاعب قريب')}});
inv.addEventListener('dblclick',e=>{const c=e.target.closest('[data-s]'),k=c&&S.slots[c.dataset.s];if(k){inv.style.display='none';items().find(i=>i.k===k)?.use()}});
inv.addEventListener('click',e=>{if(e.target===inv||e.target.dataset?.z==='close'){inv.style.display='none';ctx.style.display='none'}});
new MutationObserver(()=>{if(inv.style.display==='none'){ctx.style.display='none';ghost.style.display='none';drag=null}}).observe(inv,{attributes:true});
// أكياس على الأرض بالعالم
const bags=new Map();setInterval(()=>{const L=allDrops(),seen=new Set();for(const d of L){seen.add(d.id);if(!bags.has(d.id)){const g=group(d.x,d.z);ball(.24,0x8a7a55,0,.2,0,g).scale.y=.8;cyl(.05,.1,.14,0x6b5a38,0,.42,0,g);bags.set(d.id,g)}}for(const[id,g]of bags)if(!seen.has(id)){scene.remove(g);bags.delete(id)}},300);
const act_=actions;actions=()=>{const A=act_(),d=allDrops().find(d=>near(d.x,d.z,1.6));if(d)A.unshift({label:'📦 شيل '+nameOf(d.k)+' × '+d.n,fn:()=>pick(d),ok:true});return A};
function use(n){sel=n;sync();const it=items().find(i=>i.k===S.hot[n]);if(eq&&it?.k!=='w'+eq)holster();if(it&&it.k!=='w'+eq)it.use()}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!started)return;const m=/^Digit([1-5])$/.exec(e.code);if(m)use(m[1]-1);if(e.code==='KeyZ')bar.style.display=bar.style.display==='none'?'flex':'none';if(e.code==='KeyI'){if(inv.style.display==='grid')inv.style.display='none';else openBag()}if(e.code==='Escape')inv.style.display='none';if(e.code==='KeyP'&&near(X,Z,5))police()});
const tools=$('tools');el('button','','⚙️',tools).onclick=()=>{if(isAdmin)return admin();open('رمز الأدمن',[['',[]]]);const i=el('input','padding:8px;user-select:text','',panel);i.type='password';i.onkeydown=e=>e.stopPropagation();el('button','margin:6px','دخول',panel).onclick=()=>{if(i.value===CODE){isAdmin=true;admin()}else say('الرمز غلط')}};
const pb=el('button','','👮',tools);pb.onclick=()=>near(X,Z,5)?police():say('روح لمركز الشرطة (يمين السوق)');
const ban=el('div','position:fixed;inset:0;background:#300;color:#fff;font-size:26px;display:none;place-content:center;z-index:9','⛔ إنت محظور من السيرفر');
let done={};
setInterval(()=>{X_.rank=rankOf();for(const o of others)for(const c of o.cmds||[])if(c.to===pid&&!done[c.id]&&!(S.seen||[]).includes(c.id)){done[c.id]=1;S.seen=[...(S.seen||[]).slice(-40),c.id];apply(c)}
 if(!X_.log.length&&S.log)X_.log=S.log;if(typeof S.banned==='number'&&Date.now()>S.banned)S.banned=false;ban.style.display=S.banned?'grid':'none';draw()},400);
// ===== لا صوصوة =====
SFX.bird=SFX.chick=()=>{};
// ===== أسلحة تشتغل =====
let held2=null,eq=null,cool=0;
function equip(k){if(held2){hand.remove(held2);held2=null}eq=eq===k?null:k;if(!eq)return say('خليت السلاح');
 const g=held2=new THREE.Group();
 const metal=(c,r=.28)=>new THREE.MeshStandardMaterial({color:lin(c),roughness:r,metalness:.85}),wood=c=>new THREE.MeshStandardMaterial({color:lin(c),roughness:.55,map:grain});
 const put_=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
 const tube=(r1,r2,len,mat,y,z)=>{const m=put_(new THREE.CylinderGeometry(r1,r2,len,14),mat,0,y,z);m.rotation.x=-Math.PI/2;return m};
 // شكل جانبي ينسحب: u للأمام، v للأعلى
 const side=(pts,th,mat)=>{const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p)));const geo=new THREE.ExtrudeGeometry(sh,{depth:th,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:8});geo.translate(0,0,-th/2);geo.rotateY(Math.PI/2);return put_(geo,mat,0,0,0)};
 if(k==='sword'){side([[.2,.035],[.5,.05],[.75,.09],[.95,.17],[1.02,.23],[.98,.13],[.82,.04],[.6,-.005],[.2,-.012]],.012,metal(0xdfe6ee,.18));side([[.3,.02],[.7,.045],[.7,.058],[.3,.033]],.015,metal(0x9aa4b0));
  put_(new THREE.BoxGeometry(.05,.19,.035),metal(0xc9972e,.35),0,.022,-.19);tube(.026,.028,.16,wood(0x3a1f10),.02,-.1);for(let i=0;i<4;i++)tube(.031,.031,.012,metal(0xc9972e,.35),.02,-.05-i*.033);put_(new THREE.SphereGeometry(.038,12,10),metal(0xc9972e,.35),0,.02,-.005)}
 else if(k==='mik'){tube(.024,.03,.62,wood(0x7a4e28),.05,-.36);for(let i=0;i<5;i++)tube(.032,.032,.015,wood(0x2a1a0e),.05,-.08-i*.04);put_(new THREE.SphereGeometry(.1,18,14),new THREE.MeshStandardMaterial({color:lin(0x141416),roughness:.35,metalness:.2}),0,.05,-.72)}
 else{side([[-.12,-.09],[-.1,.05],[.05,.055],[.16,.075],[.62,.075],[.62,.035],[.3,.02],[.17,.02],[.11,-.03],[.06,-.02],[.03,0]],.05,wood(0x6e3d1c));
  side([[.62,.07],[.92,.07],[.92,.045],[.62,.042]],.04,wood(0x7a4621));tube(.015,.019,.62,metal(0x2b2f36),.097,-.92);tube(.024,.024,.34,metal(0x34383f),.095,-.33);tube(.021,.021,.025,metal(0x8b9097),.095,-.66);tube(.021,.021,.025,metal(0x8b9097),.095,-.9);
  put_(new THREE.BoxGeometry(.07,.012,.012),metal(0xaab0b8),.05,.1,-.27);put_(new THREE.SphereGeometry(.016,10,8),metal(0xaab0b8),.09,.095,-.27);put_(new THREE.BoxGeometry(.012,.03,.012),metal(0x111111),0,.128,-1.2);put_(new THREE.BoxGeometry(.03,.022,.02),metal(0x111111),0,.125,-.55);
  const tg=put_(new THREE.TorusGeometry(.028,.005,6,14),metal(0x222428),0,.0,-.22);tg.rotation.y=Math.PI/2}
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
const apply0=apply;apply=c=>{if(G.adminApply?.(c))return;if(c.t==='item'){if(typeof c.v?.k!=='string'||!G.addItem(c.v.k,c.v.n))return;save();hud(true);return say('🎁 وصلك غرض')}
 if(c.t==='pick'){const i=X_.drops.findIndex(d=>d.id===c.v?.id);if(i>=0){const d=X_.drops.splice(i,1)[0];send(c.v.by,'item',{k:d.k,n:d.n})}return}
 if(c.t==='hit'){if(S.bag['درع'])c={...c,v:Math.round(c.v/2)};if(Date.now()-hpAt>15000)hp=100;hpAt=Date.now();hp-=c.v;const f=$('fade');f.textContent='';f.style.background='#800';f.style.opacity=.5;setTimeout(()=>{f.style.opacity=0;setTimeout(()=>f.style.background='#000',800)},250);
  if(hp<=0){hp=100;G.die('💀 طحت!')}else say('🩸 انضربت، صحتك '+hp);return}
 if(c.t==='wp'){S.wp={...S.wp,[c.v]:1};save();return say('🎁 وصلك '+WP[c.v][0])}apply0(c)};
// ===== لوحة الأدمن =====
el('style','',`.adm{direction:rtl;background:#161419;color:#eee;border:1px solid #4a434f;border-radius:12px;margin:10px 0;padding:10px;text-align:right}.adm b{color:#ffc933;font-size:16px}.adm div{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;align-items:center}.adm button{font-size:12px;padding:6px 9px;background:#2d2833;border-color:#4a434f}.adm button:hover{background:#c4622d}`,document.head);
admin=()=>{panel.style.display='none';G.adminMenu?.()};
const gear=[...$('tools').children].find(b=>b.textContent==='⚙️'),ask0=gear.onclick;
gear.onclick=()=>{if(S.adm)return admin();ask0();const i=panel.querySelector('input'),ok=i?.nextSibling,go=ok?.onclick;if(go)ok.onclick=()=>{if(i.value===CODE){S.adm=true;save()}go()}};
// ===== أغراض إلها فايدة =====
const ITEMS={'ضمادة':['🩹',3000,'ترجع 35 من الصحة'],'حقيبة إسعاف':['⛑️',10000,'ترجع الصحة كاملة'],'إستكان چاي':['☕',750,'دفو وماي +10'],'مشروب طاقة':['🥤',2000,'يروي العطش +30'],'سماد':['🌱',1500,'يكبّر زرعك نص المدة، استخدمه يم مزرعتك'],'علف':['🌾',1500,'حلالك يجهز إنتاجه، استخدمه يمهم'],'جزر':['🥕',1000,'حصانك يصير أسرع لمدة دقيقة'],'صنارة محترفة':['🎣',20000,'صيد السمچ يصير أضمن (تشتغل وحدها)'],'فروة':['🧥',15000,'ما تبرد بالليل والمطر (تشتغل وحدها)'],'طعم':['🪱',150,'السمچ ينگر أسرع ويجيك الغالي أكثر'],'درع':['🛡️',25000,'الضربة عليك تصير نص (يشتغل وحده)']};
for(const[k,[i]]of Object.entries(ITEMS))ICON[k]='<div style="font-size:40px;line-height:54px">'+i+'</div>';
const myFarm=()=>S.farm&&near(FARMS[S.fl].mx+4,FARMS[S.fl].mz,14);
function useItem(k){const[,,d]=ITEMS[k];const used=m=>{take(k);audio();tone(520,.08,'sine',.08,780);say(m);save();hud(true)};
 if(k==='ضمادة'||k==='حقيبة إسعاف'){if(hp>=100)return say('صحتك تمام');hp=k==='ضمادة'?Math.min(100,hp+35):100;return used('تعالجت ❤️ '+hp)}
 if(k==='إستكان چاي'){S.energy=full(S.energy+30);S.warm=100;S.water=full(S.water+10);lastE=S.energy;return used('چاي مهيّل، عافيتك')}
 if(k==='مشروب طاقة'){S.water=full(S.water+30);return used('برّدت على گلبك 🥤')}
 if(k==='سماد'){const q=S.plots.filter(Boolean);if(!myFarm()||!q.length)return say('لازم تكون بمزرعتك وعندك زرع');q.forEach(p=>p.g=Math.min(1,p.g+.5));return used('الزرع ارتفع 🌱')}
 if(k==='علف'){if(!myFarm()||!S.animals.length)return say('لازم تكون يم حلالك');S.animals.forEach(a=>a.g=1);return used('الحلال شبع وجهز إنتاجه')}
 if(k==='جزر'){if(!G.mounted?.())return say('اركب حصانك أول');G.boost=Date.now()+60000;return used('الحصان انتعش 🥕')}
 say(k+': '+d)}
// ===== أكل وشرب =====
const EAT={'ماء':[0,65,500],'لبن':[20,55,1000],'خبز تنور':[50,0,2500],'كباب':[85,0,4000],'مسگوف':[100,0,9000],'سمچ':[30,0],'زوري':[20,0],'بني':[35,0],'شبوط':[50,0],'كطان':[60,0],'بز':[90,0],'مسگوف شبوط':[100,10],'تمر':[25,0],'بيض':[30,0],'حليب':[20,45],'حليب غنم':[20,45],'قيمر':[65,0],'مخلمة':[80,0],'مرك بامية':[95,25]};
Object.assign(EAT,{'صمون':[30,0,750],'كليچة':[25,0,1000],'عصير رمان':[10,55,1500],'كص':[70,0,3500],'دولمة':[90,10,5000],'برياني':[95,0,6000]});
for(const[k,i]of Object.entries({'ماء':'💧','لبن':'🥛','صمون':'🥖','كليچة':'🥮','عصير رمان':'🧃','كص':'🥙','دولمة':'🫔','برياني':'🍛','مسگوف':'🐟','مسگوف شبوط':'🐠','سمچ':'🐟'}))ICON[k]='<div style="font-size:40px;line-height:54px">'+i+'</div>';
const plate=el('div','position:fixed;left:50%;bottom:120px;transform:translateX(-50%);width:110px;height:110px;display:none;place-content:center;z-index:4;background:#14131acc;border-radius:50%;pointer-events:none','');el('style','',`.plate svg{width:74px;height:74px}.plate div{font-size:60px!important;line-height:80px!important}`,document.head);plate.className='plate';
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
function chew(){}
function gulp(){}
// ===== مسكة السلاح =====
const equip0=equip;equip=k=>{equip0(k);arm.visible=!eq;if(!held2)return;const skin=0xc68a5e,sleeve=arm.children[0].material.color.getHex(),grip=(x,y,z)=>{box(.11,.11,.1,skin,x,y,z,held2);for(let i=0;i<4;i++)box(.12,.022,.02,0xb57a50,x,y+.04-i*.027,z-.055,held2);const a=box(.13,.13,.45,0xffffff,x+.09,y-.11,z+.26,held2);a.material=new THREE.MeshStandardMaterial({color:sleeve});a.rotation.set(.38,.3,0)};
 grip(0,.05,-.13);if(eq==='brno'){grip(-.02,.02,-.6);}
 held2.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=10}})};
const holster=()=>{if(eq)equip(eq)};
addEventListener('keydown',e=>{if(e.code==='KeyX'&&e.target.tagName!=='INPUT')holster()});
el('button','','✋',$('tools')).onclick=holster;
// ===== أكل بحركة =====
let busy=false;const eat0=eat;
eat=k=>{if(!(S.bag[k]>0))return;const v=EAT[k];if(!v||busy)return v?0:eat0(k);holster();busy=true;audio();arm.visible=false;plate.innerHTML=ICON[k]||'🍽️';plate.style.display='grid';const drink=v[1]>v[0],g=new THREE.Group();
 if(drink){cyl(.055,.055,.22,k==='ماء'?0x6fc3e8:0xf4f1e8,0,0,0,g);cyl(.025,.025,.05,0x1f6f78,0,.135,0,g)}else if(k==='خبز تنور')cyl(.14,.14,.03,0xd9a45a,0,0,0,g).rotation.x=1.2;else{ball(.09,k==='تمر'?0x7a3b12:0x8a4a22,0,0,0,g);box(.2,.03,.16,0xd9a45a,0,-.07,0,g)}
 box(.1,.09,.1,0xc68a5e,.02,-.1,.02,g);g.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.depthTest=false;o.renderOrder=11}});cam.add(g);let t=0,beat=-1;
 let was=performance.now();(function step(){const now_=performance.now();t+=Math.min(.25,(now_-was)/1000);was=now_;const up=Math.min(1,t*3,(2.2-t)*3);g.position.set(.3-.3*up,-.42+.24*up+(drink?0:Math.sin(t*14)*.012),-.6+.14*up);g.rotation.x=drink?up*1.1:0;
  const b=t*2.4|0;if(b!==beat&&t>.4){beat=b;drink?gulp():chew()}
  if(t<2.2)requestAnimationFrame(step);else{cam.remove(g);arm.visible=true;busy=false;plate.style.display='none';eat0(k)}})()};
// ===== الشوب: ستايل جديد وقسم الأدوات =====
el('style','',`#shop{background:rgba(5,8,14,.75)!important}#shop>div{max-width:860px!important;background:#0f131af2!important;border:1px solid #ffffff22!important;border-radius:10px!important;padding:16px!important;gap:12px!important}
#shopTitle{color:#ffc933;font-size:19px;border-bottom:1px solid #ffffff1c;padding-bottom:10px}#tabs button{background:#ffffff0d!important;border:1px solid #ffffff1f!important;border-radius:6px!important}#tabs button.sel{background:#4caf7d!important;border-color:#4caf7d!important;color:#06130c}
#items{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))!important;gap:10px!important;color:#eee}.it{background:linear-gradient(#ffffff12,#ffffff06)!important;border:1px solid #ffffff1f!important;border-radius:8px!important;padding:12px!important;display:flex;flex-direction:column;align-items:center}.it:hover{border-color:#4caf7d!important}
.it small{color:#5dff9b!important;font-size:15px;margin:2px 0}.it em{font-style:normal;font-size:12px;color:#aab;line-height:1.4;min-height:34px}.it button{width:100%;border-radius:5px;background:#2e7d55;border-color:#2e7d55;margin-top:6px!important}.it button.off{background:#ffffff14!important;border-color:#ffffff14!important;color:#888}#shopClose{background:#ffffff14!important;border-color:#ffffff22!important}`,document.head);
const shop0=renderShop;renderShop=()=>{if(tab==='food'){$('items').replaceChildren();[...$('tabs').children].forEach(b=>b.className=b.dataset.t==='food'?'sel':'');$('shopTitle').textContent='🛒 سوق الأجداد · '+fmt(S.money);
 for(const[k,[f,w,p]]of Object.entries(EAT))if(p){card(k,k+(S.bag[k]?' (عندك '+S.bag[k]+')':''),fmt(p),[['اشتري',()=>{S.money-=p;put(k)},S.money>=p]]);const e=document.createElement('em');e.textContent=[f?'أكل +'+f:'',w?'ماي +'+w:''].filter(Boolean).join(' · ');const c=$('items').lastChild;c.insertBefore(e,c.querySelector('button'))}return}
 if(tab!=='tools')return shop0();$('items').replaceChildren();[...$('tabs').children].forEach(b=>b.className=b.dataset.t==='tools'?'sel':'');$('shopTitle').textContent='🛒 سوق الأجداد · '+fmt(S.money);
 for(const[k,[,p,d]]of Object.entries(ITEMS)){card(k,k+(S.bag[k]?' (عندك '+S.bag[k]+')':''),fmt(p),[['اشتري',()=>{S.money-=p;put(k)},S.money>=p]]);const e=document.createElement('em');e.textContent=d;const c=$('items').lastChild;c.insertBefore(e,c.querySelector('button'))}};
{const b=document.createElement('button');b.dataset.t='tools';b.textContent='أدوات وصحة';b.onclick=()=>{tab='tools';renderShop()};$('tabs').append(b)}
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
 S.warm=full((S.warm??100)+(warmPlace||S.bag['فروة']?5:(night||w==='rain'||w==='storm')?-.7:.6));if(!S.warm){hp=Math.max(10,hp-2);S.energy=full(S.energy-1)}
 hex.innerHTML=[['❤️',hp,'#27c46b','الصحة'],['🍔',S.food,'#ff7a1a','الأكل'],['💧',S.water,'#17b8d6','الماي'],['🔥',S.warm,'#7b6cff','الدفو (البرد)']].map(([i,v,c,n])=>'<div title="'+n+' '+Math.round(v??100)+'%" style="background:linear-gradient(to top,'+c+' '+(v??100)+'%,#3a3a42 0)">'+i+'</div>').join('')},500);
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
