// قائمة الأدمن بأسلوب qb-adminmenu: قائمة جانبية، أقسام فرعية، ولاعبين
(()=>{
const css=document.createElement('style');css.textContent=`#amenu{position:fixed;right:14px;top:12%;width:min(86vw,300px);max-height:76vh;display:none;flex-direction:column;z-index:9;background:#14151bf5;color:#fff;border-radius:6px;overflow:hidden;direction:rtl;box-shadow:0 12px 40px #000a;touch-action:auto}
#amenu header{background:linear-gradient(120deg,#d7263d,#8c1c2c);padding:14px;font-size:18px;font-weight:bold;text-align:center}#amenu .sub{background:#000;padding:6px 12px;font-size:12px;color:#bbb}#amenu .list{overflow:auto}
#amenu .it2{display:flex;justify-content:space-between;width:100%;background:none;border:0;border-bottom:1px solid #ffffff10;border-radius:0;color:#eee;padding:10px 12px;font-size:14px;text-align:right}#amenu .it2.sel{background:#fff;color:#111}#amenu .on{color:#3ee07f}
#amenu input{margin:8px;padding:9px;background:#000;color:#fff;border:1px solid #ffffff33;border-radius:4px;user-select:text}`;document.head.append(css);
const box_=document.createElement('div');box_.id='amenu';document.body.append(box_);
const flags={god:false,fast:false,clip:false,frozen:false};
const clean=s=>String(s||'لاعب').replace(/[<>&]/g,'').slice(0,14);
let stack=[],sel=0,rows=[];
const isOpen=()=>box_.style.display==='flex';
function render(){const[title,build]=stack[stack.length-1];rows=build();sel=Math.min(sel,rows.length-1);box_.replaceChildren();
 const add=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;box_.append(e);return e};add('header','','قائمة الأدمن');add('div','sub',title);const list=add('div','list');
 rows.forEach((r,i)=>{const b=document.createElement('button');b.className='it2'+(i===sel?' sel':'');const a=document.createElement('span'),m=document.createElement('span');a.textContent=r[0];
  m.textContent=r[2]==='sub'?'‹':r[2]?(r[2]()?'● شغال':'○ طافي'):'';if(r[2]&&r[2]!=='sub'&&r[2]())m.className='on';b.append(a,m);b.onclick=()=>{sel=i;go(i)};list.append(b)});
 const back=document.createElement('button');back.className='it2';back.textContent=stack.length>1?'↩ رجوع':'✖ سد القائمة';back.onclick=pop;list.append(back);list.children[sel]?.scrollIntoView({block:'nearest'})}
const go=i=>{const r=rows[i];if(!r)return;r[1]();if(isOpen())render()};
const sub=(title,build)=>()=>{stack.push([title,build]);sel=0};
function pop(){stack.pop();sel=0;if(!stack.length)box_.style.display='none';else render()}
const close=()=>{stack=[];box_.style.display='none'};
function ask(label,done){const i=document.createElement('input');i.placeholder=label;box_.append(i);i.focus();i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'&&i.value.trim()){done(i.value.trim());i.remove();render()}if(e.key==='Escape')i.remove()}}
const ok=m=>{say(m||'تم ✅');save();hud(true)};
const tp=(x,z)=>{S.x=x;S.z=z;ok('انتقلت')};
const all=()=>[{id:pid,name:(S.name||'أنا')+' (إنت)',x:S.x,z:S.z},...G.others()];
const send=(o,t,v)=>{G.send(o.id,t,v);say('تم ✅')};
const items=()=>Object.keys(ICON).filter(k=>!['chick','sheep','cow'].includes(k));
const giveItem=o=>sub('إعطاء غرض لـ '+clean(o.name),()=>items().map(k=>[k+' × 5',()=>send(o,'item',{k:'b'+k,n:5})]));
const playerMenu=id=>sub('لاعب',()=>{const o=all().find(o=>o.id===id);if(!o)return[['اللاعب طلع من السيرفر',()=>{}]];const me=id===pid;return[
 ['💰 إعطاء فلوس',sub('فلوس · '+clean(o.name),()=>[1000,10000,100000,1000000].flatMap(v=>[['+ '+fmt(v),()=>send(o,'money',v)],['− '+fmt(v),()=>send(o,'money',-v)]])),'sub'],
 ['🎒 إعطاء غرض',giveItem(o),'sub'],
 ['🔫 إعطاء سلاح',sub('سلاح',()=>[['🗡️ سيف',()=>send(o,'wp','sword')],['🏏 مكوار',()=>send(o,'wp','mik')],['🔫 برنو',()=>send(o,'wp','brno')]]),'sub'],
 ['🏡 أملاك وحلال',sub('أملاك',()=>[['مزرعة',()=>send(o,'farm')],['بيت كامل',()=>send(o,'house')],...Object.entries(ANIMALS).map(([k,a])=>[a.n,()=>send(o,'animal',k)])]),'sub'],
 ['👮 الرتبة',sub('رتبة',()=>[['👑 وزير',()=>send(o,'rank','minister')],['🎖️ نائب',()=>send(o,'rank','deputy')],['⭐ ملازم',()=>send(o,'rank','lt')],['🪖 جندي',()=>send(o,'rank','soldier')],['فصل',()=>send(o,'rank','')]]),'sub'],
 ['❤️ إنعاش (صحة وأكل وماي)',()=>send(o,'revive')],
 ...(me?[]:[['📍 روح يمه',()=>tp(o.x,o.z)],['🧲 جيبه يمك',()=>send(o,'tp',{x:S.x+1,z:S.z})],['🔇 ميوت (شات وصوت)',()=>send(o,'mute',true)],['🔊 فك الميوت',()=>send(o,'mute',false)],['🧊 جمّده',()=>send(o,'freeze',true)],['▶️ فك التجميد',()=>send(o,'freeze',false)],['💀 طيّحه',()=>send(o,'kill')],['👢 طرده (Kick)',()=>send(o,'kick')],['⛔ باند',()=>send(o,'ban',true)],['✅ فك الباند',()=>send(o,'ban',false)]])]});
const toggle=(label,k)=>[label,()=>{flags[k]=!flags[k]},()=>flags[k]];
const main=()=>[
 ['👤 خيارات الأدمن',sub('خيارات الأدمن',()=>[toggle('🛡️ وضع الخلود (God)','god'),toggle('⚡ سرعة','fast'),toggle('👻 اختراق الحيطان (Noclip)','clip'),
   ['❤️ إنعاش نفسي',()=>G.send(pid,'revive')],['🐎 انطيني أشهب واستدعيه',()=>{S.horses=[...new Set([...(S.horses||[]),'ashhab'])];S.horse='ashhab';close();G.call()}],
   ['📌 إحداثياتي',()=>{const t=S.x.toFixed(1)+', '+S.z.toFixed(1);navigator.clipboard?.writeText(t).catch(()=>{});say('📌 '+t)}]]),'sub'],
 ['👥 اللاعبين المتصلين ('+all().length+')',sub('اللاعبين',()=>all().map(o=>[clean(o.name),playerMenu(o.id),'sub'])),'sub'],
 ['🗺️ انتقال سريع',sub('انتقال',()=>[['🛒 السوق',-8,1],['👮 المركز',34,-1],['🏥 المستشفى',14,25],['🐎 الاسطبل',52,43],['🎣 مرسى الصيادين',-48,-17],['🌾 المزارع',0,98],['🏠 حي البيوت',-28,40],['🏛️ زقورة أور',58,60]].map(([n,x,z])=>[n,()=>tp(x,z)])),'sub'],
 ['🌦️ إدارة السيرفر',sub('السيرفر (يوصل للكل)',()=>[
   ['🧹 مسح الشات',()=>all().forEach(o=>G.send(o.id,'chatclear'))],['🔒 سد الشات',()=>{G.X.chatLock=true;all().forEach(o=>G.send(o.id,'chatnote',true))}],['🔓 فتح الشات',()=>{G.X.chatLock=false;all().forEach(o=>G.send(o.id,'chatnote',false))}],
   ['📢 إعلان للكل',()=>setTimeout(()=>ask('اكتب الإعلان واضغط Enter',t=>all().forEach(o=>G.send(o.id,'msg',t.slice(0,90)))))],
   ...[['☀️ صحو','sun'],['☁️ غيم','cloud'],['🌧️ مطر','rain'],['⛈️ عاصفة','storm'],['🌪️ عجاج','dust'],['🔄 الجو طبيعي','']].map(([n,w])=>[n,()=>all().forEach(o=>G.send(o.id,'wx',w))]),
   ...[['🌅 خليه نهار',.2],['🌙 خليه ليل',.75]].map(([n,f])=>[n,()=>all().forEach(o=>G.send(o.id,'time',f))]),
   ['💰 فلوس للكل (+10 آلاف)',()=>all().forEach(o=>G.send(o.id,'money',10000))],['❤️ إنعاش الكل',()=>all().forEach(o=>G.send(o.id,'revive'))]]),'sub']];
G.adminMenu=()=>{if(!S.adm)return;if(isOpen())return close();document.exitPointerLock?.();stack=[['الرئيسية',main]];sel=0;box_.style.display='flex';render()};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.code==='F2'&&started){e.preventDefault();return G.adminMenu()}if(!isOpen())return;
 const n=rows.length;if(e.code==='ArrowDown')sel=(sel+1)%n;else if(e.code==='ArrowUp')sel=(sel+n-1)%n;else if(e.code==='Enter'){e.preventDefault();e.stopImmediatePropagation();return go(sel)}else if(e.code==='Backspace'||e.code==='Escape'||e.code==='ArrowRight'){e.stopImmediatePropagation();return pop()}else return;
 e.preventDefault();e.stopImmediatePropagation();render()},true);
// تنفيذ الأوامر
G.adminApply=c=>{if(G.chatCmd?.(c))return true;
 if(c.t==='revive'){S.food=S.water=S.energy=S.warm=100;G.heal();ok('❤️ انعشك الأدمن');return true}
 if(c.t==='tp'&&Number.isFinite(c.v?.x)&&Number.isFinite(c.v?.z)){tp(c.v.x,c.v.z);return true}
 if(c.t==='freeze'){flags.frozen=!!c.v;say(c.v?'🧊 جمّدك الأدمن':'▶️ انفك التجميد');return true}
 if(c.t==='kill'){if(!flags.god)G.die('💀 طيّحك الأدمن');return true}
 if(c.t==='kick'){save();location.reload();return true}
 if(c.t==='msg'){say('📢 '+String(c.v).slice(0,90));return true}
 if(c.t==='wx'){window.forceWeather=WEATHER.includes(c.v)?c.v:null;return true}
 if(c.t==='time'){S.off+=((c.v*DAY-worldT()%DAY)+DAY)%DAY;return true}
 return c.t==='hit'&&flags.god};
const walk0=walk2;walk2=(dx,dz)=>{if(flags.frozen)return;const k=flags.fast?2.6:1;if(flags.clip){S.x=Math.max(-70,Math.min(74,S.x+dx*k));S.z=Math.max(-27,Math.min(156,S.z+dz*k));return}
 const n=Math.ceil(k*1.01);for(let i=0;i<(k>1?n:1);i++)walk0(dx*k/(k>1?n:1),dz*k/(k>1?n:1))};
setInterval(()=>{if(flags.god&&started){S.food=S.water=S.energy=S.warm=100;G.heal()}},500);
})();
