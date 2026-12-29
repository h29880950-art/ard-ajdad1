// قائمة الأدمن (F2 أو زر ⚙️) بتبويبات — كلشي: إنعاش، أغراض، جنود، حيوانات، العالم، اللاعبين، الشخصية
const ADMIN_CODE='200555';
let admOk=false,admTab=0,admTarget=pid;
const admName=id=>id===pid?'أنا':others.get(id)?.name||'لاعب';
// تنفيذ أمر على هذا الجهاز
function admApply(cmd,v){
 const give=k=>{if(!S.owned.includes(k))S.owned.push(k)},revive=()=>{me.dead=0;me.hp=S.hp=me.max;S.food=100};
 const C={revive,heal:()=>{me.hp=S.hp=me.max},food:()=>{S.food=100},money:()=>{S.gold=Math.max(0,S.gold+Number(v)||0)},renown:()=>{S.renown=Math.max(0,S.renown+Number(v)||0)},
  weapon:()=>{if(WEAPONS[v]){give(v);equipWeapon(v)}},armor:()=>{if(ARMORS[v]){give(v);S.armor=v}},shield:()=>{S.shield=true},bow:()=>{S.bow=true;S.arrows+=50},arrows:()=>{S.arrows+=100},
  good:()=>{if(GOODS[v])bag(v,10)},bread:()=>{S.bread=(S.bread||0)+10},
  allitems:()=>{Object.keys(WEAPONS).forEach(give);Object.keys(ARMORS).forEach(give);S.shield=S.bow=true;S.arrows+=200;S.bread=(S.bread||0)+20},
  horse:()=>{if(HORSES[v]){invState();if(!S.stable.includes(v))S.stable.push(v);S.horse=v;if(me.horse){me.horse=v;view_(me)}}},pack:()=>{if(PACK[v]){S.pack=S.pack||{};S.pack[v]=(S.pack[v]||0)+1}},
  troop:()=>{const[t,n]=v;if(TROOPS[t])for(let i=0;i<Math.min(20,n)&&S.troops.length<40;i++)S.troops.push({t,xp:3});syncTroops()},disband:()=>{S.troops.length=0;syncTroops()},
  skills:()=>{S.skills=S.skills||{};for(const k in JOBS)S.skills[k]=100},castles:()=>{for(const c of CASTLES)S.castles[c.id]=Date.now()},nocastles:()=>{S.castles={}},
  tp:()=>{if(Number.isFinite(v?.x)&&Number.isFinite(v?.z)){me.x=v.x;me.z=v.z;vel.x=vel.z=0;collide(me,.5);for(const u of local.values())if(u.side===pid){u.x=me.x+rand(-3,3);u.z=me.z+rand(1,4)}}},
  kill:()=>{me.hp=0;me.dead=performance.now();onMyDeath()},reset:()=>{resetting=true;try{localStorage.removeItem(SAVE)}catch(e){}location.reload()},
  kick:()=>{say('⛔ الأدمن طلّعك من السيرفر');save();setTimeout(()=>location.reload(),1500)},mute:()=>{window.MUTED=Date.now()+300000;say('🔇 الأدمن ميّتك ٥ دقايق')},unmute:()=>{window.MUTED=0;say('🔊 انفك الميوت')},
  look:()=>{setLook(v)},name:()=>{S.name=String(v).slice(0,14)},manorstore:()=>{if(!S.manor)return say('ما عنده إقطاعية');for(const k of['wheat','wood','brick','bread'])S.manor.store[k]=(S.manor.store[k]||0)+100},season:()=>{newDay();dayT=0},clearchat:()=>{$('chatlog').innerHTML=''},announce:()=>{say('📢 '+String(v).slice(0,100));chatLine('📢 الإدارة: '+String(v).slice(0,100))}};
 if(!started||!C[cmd])return;C[cmd]();if(cmd==='reset')return;syncMe();save();hud()}
function admRemote(e){if(e.code===ADMIN_CODE)admApply(e.cmd,e.val)}
function admDo(cmd,v,to=admTarget){if(to==='all'){netSend({k:'adm',cmd,val:v,code:ADMIN_CODE});admApply(cmd,v)}else if(to===pid)admApply(cmd,v);else netSend({k:'adm',to,cmd,val:v,code:ADMIN_CODE});if(admOk&&cmd!=='reset'&&cmd!=='kick')drawAdmin()}
function killNear(){let n=0;for(const u of[...everyone()])if(u!==me&&alive(u)&&hostile(me,u)&&dist(u,me)<60){damage(u,999,'A',me);n++}say('☠️ '+n)}
function drawAdmin(){const box=$('adm'),scroll=box.querySelector('.abody')?.scrollTop||0;box.innerHTML='';box.style.display='flex';
 const head=el('div','ihead2',undefined,box);el('h2',null,'⚙️ ديوان الإدارة',head);const x=el('button',null,'✖',head);x.onclick=closeUI;
 if(!admOk){const b=el('div','abody',undefined,box);el('p',null,'رمز الأدمن:',b);const i=el('input',null,undefined,b);i.type='password';i.inputMode='numeric';const go=()=>{if(i.value===ADMIN_CODE){admOk=true;drawAdmin()}else say('الرمز غلط')};i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()};el('button',null,'دخول',b).onclick=go;setTimeout(()=>i.focus(),30);return}
 const tabs=el('div','tabs',undefined,box);['اللاعب','الأغراض','الجيش والحيوانات','العالم','اللاعبين','الشخصية'].forEach((t,i)=>{const b=el('button',i===admTab?'on':'',t,tabs);b.onclick=()=>{admTab=i;drawAdmin()}});
 if(admTarget!==pid&&admTarget!=='all'&&!others.has(admTarget))admTarget=pid;
 const tg=el('div','target',undefined,box);el('span',null,'التنفيذ على: ',tg);for(const[id,n]of[[pid,'أنا'],...[...others].map(([id,o])=>[id,o.name||'لاعب']),...(others.size?[['all','الكل']]:[])]){const b=el('button',id===admTarget?'on':'',n,tg);b.onclick=()=>{admTarget=id;drawAdmin()}}
 const b=el('div','abody',undefined,box);const G=(title,list)=>{el('h3',null,title,b);const d=el('div','grid',undefined,b);for(const[label,fn]of list)el('button',null,label,d).onclick=()=>{audio();fn()}};
 const D=(cmd,v)=>()=>admDo(cmd,v);
 if(admTab===0){G('الحياة',[['💖 إنعاش',D('revive')],['❤️ علاج',D('heal')],['🍞 شبع',D('food')],['💀 قتل',D('kill')]]);
  G('الفلوس والسمعة',[...[1000,10000,100000,-1000,-10000].map(n=>[(n>0?'+':'')+n.toLocaleString('en'),D('money',n)]),['⭐ +100 سمعة',D('renown',100)],['⭐ -100 سمعة',D('renown',-100)]]);
  G('قدرات (إلك بس)',[[window.GOD?'🛡️ الخلود: شغال':'🛡️ الخلود: طافي',()=>{window.GOD=!window.GOD;drawAdmin()}],[window.FAST?'⚡ السرعة: شغالة':'⚡ السرعة: طافية',()=>{window.FAST=!window.FAST;drawAdmin()}],['⭐ كل المهن أسطة',D('skills')],['☠️ اقتل الأعداء القريبين',killNear]]);
  G('خطر',[['🧹 تصفير الشخصية',()=>{if(confirm('متأكد؟ تنمسح شخصية '+admName(admTarget==='all'?pid:admTarget)+' بالكامل'))admDo('reset')}]])}
 if(admTab===1){G('كلشي',[['🎁 كل الأسلحة والدروع',D('allitems')]]);G('أسلحة',[...Object.entries(WEAPONS).filter(([k])=>k!=='fist').map(([k,w])=>[w.n,D('weapon',k)]),['ترس',D('shield')],['قوس',D('bow')],['سهام ×100',D('arrows')]]);
  G('دروع وملابس',Object.entries(ARMORS).map(([k,a])=>[a.n,D('armor',k)]));G('بضاعة وأكل (×10)',[...Object.entries(GOODS).map(([k,g])=>[g.n,D('good',k)]),['🍞 خبز',D('bread')]])}
 if(admTab===2){G('جنود (×1)',Object.entries(TROOPS).map(([k,t])=>[t.n,D('troop',[k,1])]));G('جنود (×5)',Object.entries(TROOPS).map(([k,t])=>[t.n+' ×5',D('troop',[k,5])]));G('الجيش',[['سرّح الكل',D('disband')]]);
  G('خيل',Object.entries(HORSES).map(([k,h])=>[h.n,D('horse',k)]));G('حيوانات حمل',Object.entries(PACK).map(([k,a])=>[a.n,D('pack',k)]))}
 if(admTab===3){G('روح لمكان',[...CITIES.map(c=>['🏰 '+c.n,D('tp',{x:c.x+2,z:c.z+10})]),...VILLAGES.map(c=>['🏘️ '+c.n,D('tp',{x:c.x+2,z:c.z+9})]),...CASTLES.map(c=>['🏯 '+c.n,D('tp',{x:c.x,z:c.z+10})]),['🌳 الغابة',D('tp',FOREST)],['⛏️ المنجم',D('tp',{x:MINE.x,z:MINE.z})],...(waypoint?[['📍 علامة الخريطة',D('tp',{x:waypoint.x,z:waypoint.z})]]:[])]);
  G('الوقت',[['☀️ الصبح',()=>{dayT=0}],['🌇 العصر',()=>{dayT=110}],['🌙 الليل',()=>{dayT=180}],['📅 يوم جديد',()=>{newDay();dayT=0}]]);G('الفصل والإقطاعية',[['🍂 الفصل الجاي',D('season')],['📦 خزين الإقطاعية +100',D('manorstore')]]);G('القلاع',[['خذ كل القلاع',D('castles')],['عوف القلاع',D('nocastles')]])}
 if(admTab===4){if(!others.size)el('p',null,'ماكو لاعبين غيرك هسه.',b);for(const[id,o]of others){const u=[...remote.values()].find(u=>u.owner===id&&u.kind==='player'),to=(cmd,v)=>()=>admDo(cmd,v,id);
   G('👤 '+(o.name||'لاعب'),[['💖 إنعاش',to('revive')],['+10,000',to('money',10000)],['-10,000',to('money',-10000)],['💀 قتل',to('kill')],...(u?[['🏃 روحله',()=>admApply('tp',{x:u.x+1.5,z:u.z+1.5})]]:[]),['🧲 جيبه يمي',to('tp',{x:me.x+1.5,z:me.z+1.5})],['🔇 ميوت',to('mute')],['🔊 فك الميوت',to('unmute')],['⛔ طرد',to('kick')],['🧹 تصفير',()=>{if(confirm('تصفّر شخصيته؟'))admDo('reset',0,id)}]])}
  G('الشات والإعلانات',[['🧹 امسح الشات عند الكل',D2('clearchat')],['📢 إعلان للكل',()=>{const t=prompt('نص الإعلان:');if(t)admDo('announce',t,'all')}]])}
 if(admTab===5){const d=el('div','looks',undefined,b);LOOKS.forEach((L,i)=>{const c=el('button',(S.look===i&&admTarget===pid)?'on':'',undefined,d),im=el('img',null,undefined,c);portrait(L,im);el('span',null,L.n,c);c.onclick=()=>admDo('look',i)});
  G('الاسم',[['✏️ غيّر الاسم',()=>{const n=prompt('الاسم الجديد:',S.name);if(n?.trim())admDo('name',n.trim().slice(0,14))}]])}
 b.scrollTop=scroll}
const D2=cmd=>()=>admDo(cmd,0,'all');
function setLook(i){S.look=LOOKS[i]?i:null;me.look=S.look;dropView(me);me.lookKey=null}
function openAdmin(){if(!started)return;if($('adm').style.display==='flex')return closeUI();document.exitPointerLock?.();for(const k in keys)keys[k]=false;blocking=false;closeUI();drawAdmin()}
{const b=el('button',null,'⚙️',document.body);b.id='admbtn';b.title='الأدمن (F2)';b.onclick=openAdmin;addEventListener('keydown',e=>{if(e.code==='F2'){e.preventDefault();openAdmin()}})}
