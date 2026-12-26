// الشغل: قائمة F6 للشرطة والمسعف، السقوط والإنعاش، السجن والغرامة، والبلاغات
(()=>{
const MED={chief:'⚕️ وزير الصحة',deputy:'🏥 مدير المستشفى',doctor:'🩺 طبيب',medic:'🚑 مسعف'};
const COP={minister:'👑 وزير الداخلية',deputy:'🎖️ نائب الوزير',lt:'⭐ ملازم',soldier:'🪖 جندي'};
const JOB={brick:'عامل بناء',deliver:'دليفري',fish:'صياد سمچ',clean:'عامل بلدية',water:'سقّا'};
const esc=s=>String(s??'').replace(/[<>&"]/g,c=>'&#'+c.charCodeAt(0)+';');
const CELL={x0:28.4,x1:31.4,z0:-12,z1:-9.8,x:29.9,z:-10.9};
const cop=()=>G.rank(),med=()=>S.med||'';
const dist=o=>Math.hypot(o.x-S.x,o.z-S.z),other=id=>G.others().find(o=>o.id===id);
const money=n=>fmt(Math.round(n));
const MSKIN=SKINS.push({n:'مسعف',shirt:0xd84315,pants:0x1a237e,head:'cap',capc:0xd84315,shoe:0x111111})-1;
const known=new Set();
// الاسم يطلع بس بعد ما تاخذ هويته (الموظفين يبين شغلهم)
G.label=(id,d)=>known.has(String(id))?d.name||'لاعب':d.med?'🚑 مسعف':d.rank?'👮 شرطة':'مواطن';

// ===== إشعارات =====
const css=document.createElement('style');css.textContent=`#alerts{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:6;display:flex;flex-direction:column;gap:6px;width:min(88vw,330px);direction:rtl}
#alerts div{background:#172238f2;color:#f6efdc;border:1px solid #e8b84a66;border-right:4px solid #e53935;border-radius:12px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;box-shadow:0 8px 22px #0009}
#alerts div.med{border-right-color:#ff9800}#alerts button{padding:5px 10px;font-size:12px;white-space:nowrap}
#down{position:fixed;inset:0;z-index:6;display:none;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:0 12px 12vh;background:radial-gradient(transparent 20%,#4a0000cc);color:#fff;text-align:center;direction:rtl;touch-action:auto}
#down h2{font-size:30px;text-shadow:0 3px 8px #000}#down button{padding:12px 28px;font-size:16px;border-color:#e8b84a}#down button:disabled{opacity:.45}
#jail{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:3;display:none;background:#172238f2;color:#ffd36b;border:1px solid #e8b84a;border-radius:30px;padding:7px 18px;direction:rtl;font-weight:bold}
@media(max-width:600px){#alerts{top:104px}#jail{top:150px}}`;document.head.append(css);
const add=(t,id,p=document.body)=>{const e=document.createElement(t);if(id)e.id=id;p.append(e);return e};
const stack=add('div','alerts'),jailBox=add('div','jail');
let lastAlert=null;
function areaAt(x,z){return G.area?G.area(x,z):''}
function alertCard(kind,text,x,z){const d=add('div',null,stack);if(kind==='med')d.className='med';const s=add('span',null,d);s.textContent=text+' · '+areaAt(x,z);
 const b=add('button',null,d);b.textContent='📍 حدد (Y)';const go=()=>{G.way(x,z,text);d.remove();if(lastAlert?.d===d)lastAlert=null};b.onclick=go;lastAlert={d,go};
 audio();tone(880,.14,'square',.05,660);setTimeout(()=>tone(880,.14,'square',.05,660),220);
 while(stack.children.length>3)stack.firstChild.remove();setTimeout(()=>d.remove(),25000)}
// أي بلاغ (رمي، وبعدين السرقات) يروح للشرطة
G.X.alerts=[];
G.report=text=>{G.X.alerts=[...G.X.alerts.slice(-5),{id:pid+Date.now(),text:String(text).slice(0,40),x:+S.x.toFixed(1),z:+S.z.toFixed(1)}]};
const seen=new Map();
setInterval(()=>{if(!started)return;for(const o of G.others()){let m=seen.get(o.id);const shot=o.shot?.id,al=Array.isArray(o.alerts)?o.alerts:[];
 if(!m){seen.set(o.id,{shot,down:false,al:new Set(al.map(a=>a.id)),shotAt:0});m=seen.get(o.id)}
 if(shot!==m.shot){m.shot=shot;if(['brno','tariq','ak','shotgun','mp5','m4','sniper'].includes(o.shot?.k)&&cop()&&!o.rank&&Date.now()-m.shotAt>12000){m.shotAt=Date.now();alertCard('cop','🚨 إطلاق نار',o.x,o.z)}}
 for(const a of al)if(a&&!m.al.has(a.id)){m.al.add(a.id);if(cop()&&Number.isFinite(a.x))alertCard('cop','🚨 '+a.text,a.x,a.z)}
 if(!!o.down!==m.down){m.down=!!o.down;if(m.down&&med())alertCard('med','🚑 شخص ساقط',o.x,o.z)}}},300);

// ===== السقوط =====
const box_=add('div','down'),title=add('h2',null,box_),info=add('div',null,box_),btn=add('button',null,box_);title.textContent='💀 إنت ساقط';
const medics=()=>G.others().filter(o=>o.med&&!o.down).length;
const hospital=G.die;
function goDown(why){S.down={why:String(why||''),left:60};G.X.down=true;dismount();G.holster?.();G.close();try{closeShop()}catch(e){}
 for(const i of['bigmap','mm','amenu']){const e=$(i);if(e)e.style.display='none'}for(const k in keys)keys[k]=0;document.exitPointerLock?.();box_.style.display='flex';draw();save()}
const dismount=()=>{if(G.mounted())G.ride()};
function getUp(){S.down=null;G.X.down=null;box_.style.display='none';P.g.rotation.x=0;P.g.position.y=0;save()}
function draw(){if(!S.down)return;const n=medics(),wait=n?S.down.left:0;
 info.textContent=S.down.why+(n?' · '+n+' مسعف متصل، وصله البلاغ':' · ماكو مسعف هسه');
 btn.disabled=wait>0;btn.textContent=wait>0?'استنى المسعف… '+wait:'🏥 روح للمستشفى'}
btn.onclick=()=>{if(!S.down||(medics()&&S.down.left>0))return;const why=S.down.why;getUp();hospital(why||'💀 طحت')};
G.die=why=>{if(!S.down)goDown(why)};
G.isDown=()=>!!S.down;

// منع الحركة والأفعال وإنت ساقط
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!started)return;
 if(S.down&&!['KeyT','KeyV','F2','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Backspace','Escape'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();return}
 if(e.code==='KeyY'&&lastAlert)lastAlert.go();
 if(e.code==='F6'){e.preventDefault();$('panel').style.display==='block'?G.close():menu()}},true);
const walk0=walk2;walk2=(dx,dz)=>{if(S.down)return;walk0(dx,dz)};
const acts0=actions;actions=()=>{if(S.down)return[];const A=acts0();
 if(near(18,30,2.6)&&(med()==='chief'||med()==='deputy'))A.unshift({label:'⚕️ مكتب التوظيف (الإسعاف)',fn:hiring,ok:true});return A};
for(const k of['attack','ride','call']){const f=G[k];G[k]=(...a)=>{if(S.down||(S.jail>0))return;return f(...a)}}
const view0=view;view=(dt,m)=>{view0(dt,m);
 if(S.down){if(S.view===0){cam.position.y=.45;hand.visible=false}else{P.g.rotation.x=-Math.PI/2;P.g.position.y=.25}}
 for(const o of G.others()){const e=others.get(String(o.id));if(!e)continue;if(o.down){e.p.g.rotation.x=-Math.PI/2;e.p.g.position.y=.25;e.lay=true}else if(e.lay){e.lay=false;e.p.g.rotation.x=0;e.p.g.position.y=0}}};

// ===== أوامر الشرطة والمسعف =====
function setMed(r){S.med=r;if(r){S.rank='';S.cop=false;S.skin=MSKIN}else if(S.skin===MSKIN)S.skin=0;dress();save();say(r?'🎉 تعينت '+MED[r].slice(2):'انفصلت من الإسعاف')}
function release(msg){S.jail=0;S.x=34;S.z=-6;save();hud(true);say(msg)}
const apply0=G.adminApply;
G.adminApply=c=>{const by=c.v&&typeof c.v==='object'?other(c.v.by):null;
 if(c.t==='med'){if(!c.v||Object.hasOwn(MED,c.v))setMed(c.v||'');return true}
 if((c.t==='rank'||c.t==='cop')&&c.v&&S.med){S.med='';save()}
 if(c.t==='hit'&&S.down)return true;
 if(c.t==='revive'&&S.down)getUp();
 if(c.t==='cpr'){if(S.down&&by?.med){getUp();G.hp(60);S.food=Math.max(S.food,40);S.water=Math.max(S.water,40);say('❤️ المسعف أنعشك')}return true}
 if(c.t==='check'){if(by)say(by.med?'🩺 المسعف ديفحصك':'👮 الشرطة '+(c.v.what==='id'?'طلبت هويتك':'دتفتشك'));return true}
 if(['fine','jail','unjail','confiscate','license'].includes(c.t)){if(!by?.rank)return true;
  if(c.t==='license'){S.license=!!c.v.n;save();say(S.license?'📜 انمنحت رخصة سلاح':'⛔ انسحبت رخصة سلاحك')}
  if(c.t==='fine'){const v=Math.min(S.money,Math.max(0,Math.min(100000,+c.v.n||0)));S.money-=v;S.record=(S.record||0)+1;
   const boss=G.others().find(o=>o.rank==='minister');if(S.rank==='minister')S.vault=(S.vault||0)+v;else if(boss)G.send(boss.id,'tax',v);
   G.send(by.id,'msg','💵 اندفعت غرامة '+money(v));save();hud(true);say('🧾 تغرمت '+money(v))}
  if(c.t==='jail'){const min=Math.max(1,Math.min(10,+c.v.n||1));dismount();G.holster?.();G.close();S.jail=min*60;S.record=(S.record||0)+1;S.x=CELL.x;S.z=CELL.z;save();hud(true);say('🔒 انسجنت '+min+' دقيقة')}
  if(c.t==='unjail'&&S.jail>0)release('🔓 طلعت من التوقيف');
  if(c.t==='confiscate'){G.holster?.();S.wp={};S.issued=null;save();hud(true);say('👮 الشرطة صادرت سلاحك')}
  return true}
 return apply0?.(c)};

// ===== عداد السقوط والسجن وبيانات الحضور =====
let blood;
setInterval(()=>{if(!started)return;
 if(S.blood==null)S.blood=['O+','A+','B+','AB+','O-','A-','B-','AB-'][Math.random()*8|0];if(S.idno==null)S.idno=String(Math.floor(1e9+Math.random()*9e9));
 if(S.down){if(S.down.left>0)S.down.left--;if(box_.style.display==='none'){G.X.down=true;box_.style.display='flex'}draw();save()}
 if(S.jail>0){S.jail--;if(!S.jail)release('🔓 خلصت مدتك');else if(!S.down&&(S.x<CELL.x0||S.x>CELL.x1||S.z<CELL.z0||S.z>CELL.z1)){S.x=CELL.x;S.z=CELL.z}save()}
 jailBox.style.display=S.jail>0?'block':'none';jailBox.textContent='🔒 بالتوقيف · باقي '+Math.floor((S.jail||0)/60)+':'+String((S.jail||0)%60).padStart(2,'0')},1000);
setInterval(()=>{if(!started)return;G.X.med=med();G.X.down=S.down?true:null;G.X.jail=S.jail>0?S.jail:null;G.X.wps=Object.keys(S.wp||{});G.X.inv=S.bag;
 G.X.vit={hp:S.down?0:G.hp(),food:Math.round(S.food??100),water:Math.round(S.water??100)};G.X.card={no:S.idno,blood:S.blood,record:S.record||0,lic:!!S.license,job:JOB[S.job]||(S.farm?'فلاح':'عاطل')}},400);

// ===== قائمة F6 =====
const WP={sword:'🗡️ سيف',mik:'🏏 مكوار',brno:'🔫 برنو',khanjar:'🔪 خنجر',tariq:'🔫 مسدس طارق',shotgun:'🔫 شوزن',ak:'🔫 كلاشنكوف',mp5:'🔫 MP5',m4:'🔫 M4',sniper:'🔫 قناصة'};
let working=false;
function near_(o){if(!o){say('اللاعب طلع');G.close();return false}if(dist(o)>4.5){say('قرّب من اللاعب');return false}return true}
const who=o=>known.has(String(o.id))?esc(o.name||'لاعب'):'مواطن';
function result(t,rows,id){G.panel(t,[...rows.map(r=>[r,[]]),['',[['⬅️ رجوع',()=>person_(id)]]]])}
function task(label,sec,id,done){if(working)return;const o=other(id);if(!near_(o))return;working=true;let left=sec;G.panel(label,[['⏳ '+left+' ثواني، لا تبتعد',[]]]);
 const t=setInterval(()=>{const o=other(id);if(!o||dist(o)>4.5||S.down){clearInterval(t);working=false;G.close();return say('انلغت العملية')}
  if(--left>0){if($('panel').style.display==='block')G.panel(label,[['⏳ '+left+' ثواني، لا تبتعد',[]]]);return}clearInterval(t);working=false;done(o)},1000)}
const tell=(id,what)=>G.send(id,'check',{by:pid,what});
const order=(id,t,n)=>{const o=other(id);if(!near_(o))return false;G.send(id,t,{by:pid,n});say('تم ✅');return true};
function idCard(id){const o=other(id);if(!near_(o))return;known.add(String(id));tell(id,'id');const c=o.card||{};
 result('🪪 الهوية',['الاسم: <b>'+esc(o.name||'بلا اسم')+'</b>','رقم الهوية: <b>'+esc(c.no||'—')+'</b>','المهنة: <b>'+esc(o.med?MED[o.med]:o.rank?COP[o.rank]:c.job||'—')+'</b>','فصيلة الدم: <b>'+esc(c.blood||'—')+'</b>','السوابق: <b>'+(c.record|0)+'</b>','رخصة السلاح: <b>'+(c.lic?'✅ عنده':'⛔ ما عنده')+'</b>'],id)}
function search(id){tell(id,'search');task('🔍 تفتيش',3,id,o=>{const L=Object.entries(o.inv||{}).filter(a=>a[1]>0),W=(o.wps||[]).map(k=>WP[k]).filter(Boolean);
 G.panel('🔍 نتيجة التفتيش',[...(W.length?[['<b>السلاح:</b> '+W.join('، '),[['مصادرة السلاح',()=>{if(order(id,'confiscate'))G.close()}]]]]:[['ماكو سلاح',[]]]),...(L.length?L.map(([k,n])=>[esc(k)+' × '+(n|0),[]]):[['الحقيبة فارغة',[]]]),['',[['⬅️ رجوع',()=>person_(id)]]]])})}
function person_(id){const o=other(id);if(!o)return menu();const r=[];
 if(cop())r.push(['👮 الشرطة',[['🪪 الهوية',()=>idCard(id)],['🔍 تفتيش',()=>search(id)]]],
  ['🧾 غرامة',[5000,25000,100000].map(v=>[money(v),()=>order(id,'fine',v)])],
  ['📜 رخصة السلاح',[['منح',()=>order(id,'license',1)],['سحب',()=>order(id,'license',0)]]],
  ['🔒 سجن',[...[1,3,5].map(m=>[m+' دقيقة',()=>order(id,'jail',m)]),['إطلاق سراح',()=>{G.send(id,'unjail',{by:pid});say('تم ✅')}]]]);
 if(med())r.push(['🚑 الإسعاف',[['❤️ إنعاش',()=>{if(!other(id)?.down)return say('الشخص مو ساقط');task('❤️ دتنعش المصاب',5,id,o=>{G.send(id,'cpr',{by:pid});if(o.down){S.money+=3000;save();hud(true);say('عاشت إيدك، أجرتك '+money(3000))}G.close()})}],
  ['🩺 فحص',()=>{tell(id,'med');task('🩺 دتفحص',3,id,o=>{const v=o.vit||{};result('🩺 نتيجة الفحص',['الحالة: <b>'+(o.down?'ساقط':(v.hp??100)<50?'مصاب':'زين')+'</b>','الصحة: <b>'+(v.hp??'—')+'%</b>','الأكل: <b>'+(v.food??'—')+'%</b>','الماي: <b>'+(v.water??'—')+'%</b>'],id)})}],
  ['🩸 عينة دم',()=>{tell(id,'med');task('🩸 دتاخذ عينة دم',4,id,o=>{const v=o.vit||{},c=o.card||{};result('🧪 نتيجة التحليل',['فصيلة الدم: <b>'+esc(c.blood||'—')+'</b>','السكر: <b>'+((v.food??100)<30?'نازل':'طبيعي')+'</b>','السوائل: <b>'+((v.water??100)<30?'جفاف':'طبيعية')+'</b>','الهيموغلوبين: <b>'+((v.hp??100)<50?'نازل (نزيف)':'طبيعي')+'</b>'],id)})}]]]);
 G.panel('👤 '+who(o)+(o.down?' · ساقط':''),[...r,['',[['⬅️ القائمة',menu]]]])}
function hiring(){const me=med();if(me!=='chief'&&me!=='deputy')return say('التوظيف لوزير الصحة ومدير المستشفى بس');
 const ranks=me==='chief'?['deputy','doctor','medic']:['doctor','medic'],L=G.others();
 G.panel('⚕️ توظيف الإسعاف',L.length?L.map(o=>['👤 '+esc(o.name||'لاعب')+' · '+(MED[o.med]||'مدني'),o.med==='chief'||(me==='deputy'&&o.med==='deputy')?[]:[...ranks.map(r=>['عيّن '+MED[r].slice(2),()=>{G.send(o.id,'med',r);say('تم التعيين')}]),['فصل',()=>{G.send(o.id,'med','');say('انفصل')}]]]):[['ماكو لاعبين متصلين هسه',[]]])}
function menu(){if(!started||S.down)return;const c=cop(),m=med();
 if(!c&&!m)return G.panel('📋 قائمة الشغل',[['هاي القائمة للشرطة والمسعفين بس',[]],['الأدمن أو الوزير يعينك',[]]]);
 const L=G.others().filter(o=>dist(o)<=4.5).sort((a,b)=>dist(a)-dist(b));
 G.panel(m?'🚑 قائمة الإسعاف':'👮 قائمة الشرطة',[['رتبتك: <b>'+(m?MED[m]:COP[c])+'</b>',[]],
  ...(L.length?L.map(o=>['👤 '+who(o)+(o.down?' · ساقط':''),[['اختار',()=>person_(o.id)]]]):[['ماكو أحد قريب منك',[]]]),
  ...(c==='minister'?[['',[['👥 توظيف الشرطة',()=>G.minister()]]]]:[]),...(m==='chief'||m==='deputy'?[['',[['👥 توظيف الإسعاف',hiring]]]]:[])])}
G.duty=menu;G.medName=()=>med()?MED[med()].slice(2).trim():'';
G.el('button','','📋',$('tools')).onclick=menu;
})();
