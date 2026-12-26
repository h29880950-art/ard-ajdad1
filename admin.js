// قائمة الأدمن بشكل وخواص qb-adminmenu (ستايل MenuV)
(()=>{
const css=document.createElement('style');css.textContent=`#amenu{position:fixed;right:18px;top:64px;width:min(86vw,320px);max-height:calc(100vh - 90px);display:none;flex-direction:column;z-index:9;color:#fff;direction:ltr;touch-action:auto;font-family:'Segoe UI',Tahoma,sans-serif;filter:drop-shadow(0 8px 24px #000a)}
#amenu header{background:rgb(220,20,60);padding:22px 14px 18px;font-size:26px;font-weight:700;text-align:center;border-radius:8px 8px 0 0;text-shadow:0 2px 4px #0006}#amenu .sub{background:#000;padding:8px 14px;font-size:12px;font-weight:700;text-transform:uppercase;display:flex;justify-content:space-between;direction:ltr}
#amenu .list{overflow:auto;background:#0b0b0fe6;min-height:40px}#amenu .desc{background:#000;border-top:2px solid rgb(220,20,60);padding:8px 14px;font-size:12px;color:#ddd;text-align:center;direction:rtl;border-radius:0 0 8px 8px;min-height:18px}
#amenu .it2{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;margin:0;background:none;border:0;border-radius:0;color:#eee;padding:10px 14px;font-size:14px;direction:rtl;text-align:right;cursor:pointer}#amenu .it2.sel{background:rgb(220,20,60);color:#fff}#amenu .r{white-space:nowrap;font-size:13px}#amenu .box{display:inline-block;width:16px;height:16px;border:2px solid #aaa;border-radius:3px;text-align:center;line-height:14px}#amenu .box.on{background:#3ee07f;border-color:#3ee07f;color:#000}
#amenu .arr{padding:0 8px;cursor:pointer}#amenu input{margin:0;padding:10px;background:#000;color:#fff;border:2px solid rgb(220,20,60);direction:rtl;user-select:text}
.atag{position:fixed;z-index:2;transform:translate(-50%,-100%);background:#000b;color:#fff;border-radius:5px;padding:2px 8px;font-size:12px;pointer-events:none;white-space:nowrap;direction:rtl;border-bottom:2px solid rgb(220,20,60)}`;document.head.append(css);
const box_=document.createElement('div');box_.id='amenu';document.body.append(box_);
const flags={god:false,fast:false,clip:false,frozen:false,ghost:false,coords:false,names:false,blips:false};
let spec=null;
const hud_=document.createElement('div');hud_.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:8;background:#000c;color:#fff;border-radius:6px;padding:5px 12px;font-size:13px;display:none;direction:ltr;pointer-events:none';document.body.append(hud_);
const clean=v=>String(v||'لاعب').replace(/[<>&]/g,'').slice(0,14);
let stack=[],rows=[];
const isOpen=()=>box_.style.display==='flex';
// صف: {t:الاسم, d:الوصف, f:الفعل, on:()=>bool للتبديل, sub:[عنوان,دالة] , opts:[[اسم,قيمة]], use:(قيمة)}
function render(){const m=stack[stack.length-1];rows=m.build();m.sel=Math.max(0,Math.min(m.sel,rows.length-1));const top=box_.querySelector('.list')?.scrollTop||0;box_.replaceChildren();
 const add=(p,t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;p.append(e);return e};add(box_,'header','','Admin Menu');const sub_=add(box_,'div','sub');add(sub_,'span','',m.title);add(sub_,'span','',(m.sel+1)+'/'+rows.length);
 const list=add(box_,'div','list'),desc=add(box_,'div','desc',rows[m.sel]?.d||'');
 rows.forEach((r,i)=>{const b=add(list,'div','it2'+(i===m.sel?' sel':''));add(b,'span','',r.t);const x=add(b,'span','r');
  if(r.sub)x.textContent='‹';else if(r.on)add(x,'span','box'+(r.on()?' on':''),r.on()?'✓':'');else if(r.opts){const n=r.opts.length,k=(m.pos?.[r.t]??0)%n;const l=add(x,'span','arr','▶');add(x,'span','',r.opts[k][0]);const g=add(x,'span','arr','◀');l.onclick=e=>{e.stopPropagation();m.sel=i;slide(1)};g.onclick=e=>{e.stopPropagation();m.sel=i;slide(-1)}}
  b.onclick=()=>{m.sel=i;go()};b.onpointerenter=()=>{desc.textContent=r.d||''}});
 list.scrollTop=top;list.children[m.sel]?.scrollIntoView({block:'nearest'})}
function slide(d){const m=stack[stack.length-1],r=rows[m.sel];if(!r?.opts)return;const n=r.opts.length;m.pos={...m.pos,[r.t]:(((m.pos?.[r.t]??0)+d)%n+n)%n};render()}
function go(){const m=stack[stack.length-1],r=rows[m.sel];if(!r)return;if(r.sub){stack.push({title:r.sub[0],build:r.sub[1],sel:0})}else if(r.opts){r.use(r.opts[(m.pos?.[r.t]??0)%r.opts.length][1])}else r.f();if(isOpen()&&!box_.querySelector('input'))render()}
function pop(){stack.pop();if(!stack.length)box_.style.display='none';else render()}
const close=()=>{stack=[];box_.style.display='none'};
function ask(label,done){if(!isOpen())return;const i=document.createElement('input');i.placeholder=label;i.maxLength=90;box_.append(i);i.focus();i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const v=i.value.trim();i.remove();if(v)done(v);render()}else if(e.key==='Escape'){i.remove();render()}}}
const ok=t=>{say(t||'تم ✅');save();hud(true)};
const tp=(x,z)=>{S.x=x;S.z=z;ok('انتقلت')};
const everyone=()=>[{id:pid,name:S.name||'أنا',x:S.x,z:S.z,inv:S.bag,rank:S.rank},...G.others()];
const send=(o,t,v)=>{G.send(o.id,t,v);say('تم ✅')};
const all=(t,v)=>{everyone().forEach(o=>G.send(o.id,t,v));say('تم ✅')};
const F=(t,f,d)=>({t,f,d}),M=(t,title,build,d)=>({t,sub:[title,build],d}),T=(t,k,d)=>({t,d,f:()=>{flags[k]=!flags[k]},on:()=>flags[k]}),R=(t,opts,use,d)=>({t,opts,use,d});
const PLACES=[['السوق',[-8,1]],['الملهى',[14,5]],['مركز الشرطة',[34,-1]],['المستشفى',[14,25]],['الاسطبل',[52,43]],['مرسى الصيادين',[-48,-17]],['المزارع',[0,98]],['حي البيوت',[-28,40]],['زقورة أور',[58,60]]];
const WEAPONS=[['سيف','sword'],['مكوار','mik'],['خنجر','khanjar'],['مسدس طارق','tariq'],['برنو','brno'],['شوزن','shotgun'],['كلاشنكوف','ak'],['MP5','mp5'],['M4','m4'],['قناصة','sniper']];
const invMenu=id=>()=>{const o=everyone().find(o=>o.id===id);if(!o)return[F('اللاعب طلع',()=>{})];const L=Object.entries(o.inv||{});return[...(L.length?L.map(([k,n])=>F(clean(k)+' × '+(n|0),()=>{})):[F('الحقيبة فارغة',()=>{})]),F('🗑️ مسح الحقيبة',()=>send(o,'clearinv'),'يصادر كل أغراضه وسلاحه')]};
const playerMenu=id=>()=>{const o=everyone().find(o=>o.id===id);if(!o)return[F('اللاعب طلع من السيرفر',()=>{})];const me=id===pid;return[
 F('💀 قتل (Kill)',()=>send(o,'kill'),'يطيّحه ويروح للمستشفى'),
 F('❤️ إنعاش (Revive)',()=>send(o,'revive'),'صحة وأكل وماي فل'),
 F('🧊 تجميد (Freeze)',()=>send(o,'freeze',true),'ما يگدر يتحرك'),F('▶️ فك التجميد',()=>send(o,'freeze',false)),
 ...(me?[]:[F('👁️ مراقبة (Spectate)',()=>{spec=o.id;close();say('👁️ دتراقب '+clean(o.name)+' · F2 حتى توگف')},'تشوف شنو ديسوي'),
  F('📍 روح له (Go To)',()=>tp(o.x,o.z)),F('🧲 جيبه يمك (Bring)',()=>send(o,'tp',{x:S.x+1,z:S.z}))]),
 M('🎒 افتح حقيبته','حقيبة '+clean(o.name),invMenu(id),'شوف أغراضه'),
 M('🎁 إعطاء','إعطاء',()=>[R('💰 فلوس',[1000,10000,100000,1000000].map(v=>[v.toLocaleString('en-US'),v]),v=>send(o,'money',v),'بدّل المبلغ بالأسهم'),R('💸 سحب فلوس',[1000,10000,100000,1000000].map(v=>[v.toLocaleString('en-US'),v]),v=>send(o,'money',-v)),
  R('📦 غرض × 5',Object.keys(ICON).filter(k=>!['chick','sheep','cow'].includes(k)).map(k=>[k,k]),k=>send(o,'item',{k:'b'+k,n:5})),R('🔫 سلاح',WEAPONS,w=>send(o,'wp',w)),
  F('🌾 مزرعة',()=>send(o,'farm')),F('🏠 بيت كامل',()=>send(o,'house')),R('🐑 حلال',Object.entries(ANIMALS).map(([k,a])=>[a.n,k]),k=>send(o,'animal',k))],'فلوس، أغراض، سلاح، أملاك'),
 R('👕 اللبس',SKINS.map((k,i)=>[k.n||('لبس '+(i+1)),i]),i=>send(o,'skin',i),'غيّر لبسه'),
 R('👮 الوظيفة (الرتبة)',[['وزير','minister'],['نائب','deputy'],['ملازم','lt'],['جندي','soldier'],['مدني','']],r=>send(o,'rank',r)),
 R('🚑 وظيفة الإسعاف',[['وزير الصحة','chief'],['مدير المستشفى','deputy'],['طبيب','doctor'],['مسعف','medic'],['مدني','']],r=>send(o,'med',r)),
 F('🔇 ميوت',()=>send(o,'mute',true),'يسكت بالشات والصوت'),F('🔊 فك الميوت',()=>send(o,'mute',false)),
 F('⚠️ تحذير (Warn)',()=>setTimeout(()=>ask('اكتب سبب التحذير واضغط Enter',t=>send(o,'msg','⚠️ تحذير من الإدارة: '+t)))),
 ...(me?[]:[F('👢 طرد (Kick)',()=>send(o,'kick'),'يرجعه لشاشة البداية'),
  R('⛔ باند (Ban)',[['ساعة',1],['يوم',24],['أسبوع',168],['دائم',0]],h=>send(o,'ban',h?Date.now()+h*3600000:true),'اختار المدة بالأسهم'),F('✅ فك الباند',()=>send(o,'ban',false))])]};
const adminOpts=()=>[T('👻 Noclip','clip','تعبر الحيطان'),F('❤️ إنعاش نفسي (Revive)',()=>G.send(pid,'revive')),T('🫥 اختفاء (Invisible)','ghost','اللاعبين ما يشوفونك'),T('🛡️ خلود (God Mode)','god','ما تموت ولا تجوع'),
 T('🏷️ الأسماء (Names)','names','اسم ورقم ومسافة كل لاعب فوگ راسه'),T('📡 العلامات (Blips)','blips','عمود ضوء على كل لاعب تشوفه من بعيد'),T('⚡ ركض سريع','fast'),
 R('🔫 طلّع سلاح',WEAPONS,w=>G.send(pid,'wp',w))];
const serverOpts=()=>[R('🌦️ الجو (Weather)',[['صحو','sun'],['غيم','cloud'],['مطر','rain'],['عاصفة','storm'],['عجاج','dust'],['طبيعي','']],w=>all('wx',w),'يتغير عند الكل'),
 R('🕒 الوقت (Server Time)',[['الصبح',.05],['الظهر',.25],['العصر',.4],['المغرب',.52],['الليل',.75]],f=>all('time',f),'يتغير عند الكل'),
 F('📢 إعلان',()=>setTimeout(()=>ask('اكتب الإعلان واضغط Enter',t=>all('msg',t)))),
 F('🧹 مسح الشات',()=>all('chatclear')),F('🔒 سد الشات',()=>{G.X.chatLock=true;all('chatnote',true)}),F('🔓 فتح الشات',()=>{G.X.chatLock=false;all('chatnote',false)}),
 F('💰 فلوس للكل (+10,000)',()=>all('money',10000)),F('❤️ إنعاش الكل',()=>all('revive')),F('🧲 جيب الكل يمي',()=>all('tp',{x:S.x,z:S.z}))];
const horses=()=>[R('🐎 طلّع حصان',[['كديش','kdish'],['كحيلان','kuhail'],['أشهب','ashhab']],k=>{if(G.mounted())G.ride();S.horses=[...new Set([...(S.horses||[]),k])];S.horse=k;close();G.call()},'يجيك ركض، اضغط E حتى تركبه'),
 F('🗑️ مسح خيولي',()=>{if(G.mounted())G.ride();S.horses=[];S.horse=null;ok()})];
const copy=t=>{navigator.clipboard?.writeText(t).catch(()=>{});say('📌 '+t)};
const dev=()=>[F('📌 نسخ vector3',()=>copy('vector3('+S.x.toFixed(2)+', 0.00, '+S.z.toFixed(2)+')')),F('📌 نسخ vector4',()=>copy('vector4('+S.x.toFixed(2)+', 0.00, '+S.z.toFixed(2)+', '+(yaw*180/Math.PI).toFixed(2)+')')),
 F('🧭 نسخ الاتجاه (Heading)',()=>copy((yaw*180/Math.PI).toFixed(2))),T('📐 إظهار الإحداثيات','coords'),T('👻 Noclip','clip')];
const main=()=>[...(spec?[F('⏹️ وگف المراقبة',()=>{spec=null})]:[]),
 M('⚙️ خيارات الأدمن','Admin Options',adminOpts,'Noclip، إنعاش، اختفاء، خلود، أسماء'),
 M('👥 إدارة اللاعبين','Player Management',()=>everyone().map((o,i)=>M('['+(i+1)+'] '+clean(o.name)+(o.id===pid?' (إنت)':''),clean(o.name),playerMenu(o.id))),'المتصلين: '+everyone().length),
 M('🖥️ إدارة السيرفر','Server Management',serverOpts,'الجو والوقت والشات والإعلانات'),
 M('🐎 المركبات (الخيل)','Vehicles',horses),
 M('🗺️ الانتقال (Teleport)','Teleport',()=>PLACES.map(([n,p])=>F(n,()=>tp(...p)))),
 M('🛠️ خيارات المطور','Developer Options',dev,'إحداثيات ونسخ')];
G.adminMenu=()=>{if(!S.adm)return;if(isOpen())return close();document.exitPointerLock?.();stack=[{title:'Main Menu',build:main,sel:0}];box_.style.display='flex';render()};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.code==='F2'&&started){e.preventDefault();return G.adminMenu()}if(!isOpen())return;const m=stack[stack.length-1],n=rows.length;
 const c=e.code;if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Enter','Backspace','Escape'].includes(c))return;e.preventDefault();e.stopImmediatePropagation();
 if(c==='ArrowDown'){m.sel=(m.sel+1)%n;render()}else if(c==='ArrowUp'){m.sel=(m.sel+n-1)%n;render()}else if(c==='ArrowLeft')slide(-1);else if(c==='ArrowRight')slide(1);else if(c==='Enter')go();else pop()},true);
// تنفيذ الأوامر
G.adminApply=c=>{if(G.chatCmd?.(c))return true;
 if(c.t==='revive'){S.food=S.water=S.energy=S.warm=100;G.heal();ok('❤️ انعشك الأدمن');return true}
 if(c.t==='tp'&&Number.isFinite(c.v?.x)&&Number.isFinite(c.v?.z)){tp(c.v.x,c.v.z);return true}
 if(c.t==='freeze'){flags.frozen=!!c.v;say(c.v?'🧊 جمّدك الأدمن':'▶️ انفك التجميد');return true}
 if(c.t==='kill'){if(!flags.god)G.die('💀 طيّحك الأدمن');return true}
 if(c.t==='kick'){save();location.reload();return true}
 if(c.t==='clearinv'){S.bag={};S.wp={};ok('🗑️ الأدمن صادر حقيبتك');return true}
 if(c.t==='msg'){say('📢 '+String(c.v).slice(0,90));return true}
 if(c.t==='skin'&&SKINS[c.v]){S.skin=c.v;dress();ok('👕 الأدمن غيّر لبسك');return true}
 if(c.t==='wx'){window.forceWeather=WEATHER.includes(c.v)?c.v:null;return true}
 if(c.t==='time'){S.off+=((c.v*DAY-worldT()%DAY)+DAY)%DAY;return true}
 return c.t==='hit'&&flags.god};
const walk0=walk2;walk2=(dx,dz)=>{if(flags.frozen||spec)return;const k=flags.fast?2.6:1;if(flags.clip){S.x=Math.max(-70,Math.min(74,S.x+dx*k));S.z=Math.max(-27,Math.min(156,S.z+dz*k));return}
 const n=Math.ceil(k*1.01);for(let i=0;i<(k>1?n:1);i++)walk0(dx*k/(k>1?n:1),dz*k/(k>1?n:1))};
const view0=view;view=(dt,m)=>{view0(dt,m);for(const o of others.values())o.p.g.visible=!o.d.hidden;
 if(!spec)return;const o=G.others().find(o=>o.id===spec);if(!o){spec=null;return say('اللاعب طلع')}hand.visible=false;P.g.visible=true;cam.position.set(o.x+Math.sin(yaw)*6,3.4,o.z+Math.cos(yaw)*6);cam.lookAt(o.x,1.3,o.z)};
// الأسماء والعلامات (Names / Blips)
const tags=new Map(),beams=new Map(),V=new THREE.Vector3();
(function esp(){const seen=new Set();if(started&&(flags.names||flags.blips))G.others().forEach((o,i)=>{seen.add(o.id);
  if(flags.names){let t=tags.get(o.id);if(!t){t=document.createElement('div');t.className='atag';document.body.append(t);tags.set(o.id,t)}V.set(o.x,2.3,o.z).project(cam);const vis=V.z<1&&Math.abs(V.x)<1&&Math.abs(V.y)<1;t.style.display=vis?'block':'none';
   t.style.left=(V.x+1)/2*innerWidth+'px';t.style.top=(1-V.y)/2*innerHeight+'px';t.textContent='['+(i+2)+'] '+clean(o.name)+' · '+Math.round(Math.hypot(o.x-S.x,o.z-S.z))+'م'}
  if(flags.blips){let b=beams.get(o.id);if(!b){b=cyl(.25,.25,30,0xdc143c,0,15,0);b.material=new THREE.MeshBasicMaterial({color:0xdc143c,transparent:true,opacity:.45,depthWrite:false});b.castShadow=false;beams.set(o.id,b)}b.position.set(o.x,17,o.z)}});
 for(const[id,t]of tags)if(!flags.names||!seen.has(id)){t.remove();tags.delete(id)}for(const[id,b]of beams)if(!flags.blips||!seen.has(id)){scene.remove(b);beams.delete(id)}requestAnimationFrame(esp)})();
setInterval(()=>{if(!started)return;G.X.inv=S.bag;G.X.hidden=flags.ghost;hud_.style.display=flags.coords||spec?'block':'none';hud_.textContent=spec?'👁️ دتراقب (F2 للإيقاف)':'H '+(yaw*180/Math.PI).toFixed(0)+' · X '+S.x.toFixed(1)+' · Z '+S.z.toFixed(1)},300);
setInterval(()=>{if(flags.god&&started){S.food=S.water=S.energy=S.warm=100;G.heal()}},500);
})();
