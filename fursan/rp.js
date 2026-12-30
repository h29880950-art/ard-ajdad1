// الرول بلي: التحكم، الشغل، السوق، التجنيد، القلاع، الخريطة، وحلقة اللعبة
const GOODS={wheat:{n:'🌾 حنطة',price:8},wood:{n:'🪵 حطب',price:9},ore:{n:'🪨 حديد خام',price:14},water:{n:'🫗 گربة ماي',price:5},tool:{n:'🔧 عدّة حديد',price:55},dates:{n:'🍯 دبس البصرة',price:30},cloth:{n:'🧶 قماش الموصل',price:34},spice:{n:'🌶️ بهارات بغداد',price:36}};
// كل مكان يغلّي ويرخّص بضاعة: اشتري من الرخيص وبيع بالغالي
const PRICES={baghdad:{spice:.65,dates:1.25,cloth:1.3,water:2.2,tool:1.2},mosul:{cloth:.65,spice:1.35,dates:1.5,wood:1.6,wheat:1.2},basra:{dates:.6,cloth:1.45,spice:1.3,ore:1.5,wheat:1.4},v1:{wheat:.7,dates:.9,tool:1.5},v2:{wheat:.8,wood:1.3},v3:{water:.5,ore:1.3,tool:1.45},v4:{ore:.8,wheat:1.5,tool:1.4}};
const glut={};
const priceOf=(place,k,selling)=>Math.max(1,Math.round(GOODS[k].price*(PRICES[place]?.[k]||1)*(1-(glut[place+k]||0))*(selling?.8:1.2)));
const bag=(k,n)=>{S.bag[k]=(S.bag[k]||0)+n;if(S.bag[k]<=0)delete S.bag[k]};
const bagCount=()=>Object.values(S.bag).reduce((a,b)=>a+b,0),BAGMAX=()=>(S.horse?60:24)+Object.entries(S.pack||{}).reduce((a,[k,n])=>a+PACK[k].cap*n,0);
const tier=()=>S.renown>=600?4:S.renown>=250?3:S.renown>=80?2:S.renown>=20?1:0;
const TIERS=['غريب','مقاتل','فارس','قائد','أمير'],limit=()=>4+tier()*5+manorLimit();

function closeUI(){closeBuild();$('adm').style.display='none';$('inv').style.display='none';$('panel').style.display='none';$('map').style.display='none'}
const uiOpen=()=>!!BUILD||$('inv').style.display==='flex'||$('adm').style.display==='flex'||$('panel').style.display==='flex'||$('map').style.display==='block';
const pay=n=>{if(S.gold<n){say('ما عندك فلوس كافية، اشتغل أول');return false}S.gold-=n;SFX.coin();return true};

// ===== الأسواق والمحلات =====
function market(c){const rows=Object.entries(GOODS).map(([k,g])=>{const have=S.bag[k]||0,b=priceOf(c.id,k),s=priceOf(c.id,k,1);
  return[g.n+(have?' × '+have:''),[['اشتري '+b,()=>{if(bagCount()>=BAGMAX())return say('الخرج مليان');if(pay(b)){bag(k,1);glut[c.id+k]=(glut[c.id+k]||0)-.02;market(c)}}],['بيع '+s,()=>{S.gold+=priceOf(c.id,k,1);bag(k,-1);glut[c.id+k]=Math.min(.6,(glut[c.id+k]||0)+.035);SFX.coin();market(c)},!have],['بيع الكل',()=>{let got=0;while(S.bag[k]){got+=priceOf(c.id,k,1);bag(k,-1);glut[c.id+k]=Math.min(.6,(glut[c.id+k]||0)+.035)}S.gold+=got;S.renown+=Math.floor(got/200);SFX.coin();say('بعت بـ '+fmt(got));market(c)},!have]]]});
 panel('سوق '+c.n+' · '+bagCount()+'/'+BAGMAX(),rows)}
function smith(){const weap=Object.entries(WEAPONS).filter(([k])=>k!=='fist').map(([k,w])=>{const own=S.owned.includes(k);return[w.n,[[own?(S.weapon===k?'✅ بإيدك':'احمله'):'اشتري '+fmt(w.price),()=>{if(!own){if(!pay(w.price))return;S.owned.push(k)}S.weapon=k;syncMe();smith()},S.weapon===k]],'ضرر '+w.dmg+' · مدى '+w.reach+' م']});
 const arm=Object.entries(ARMORS).filter(([k])=>k!=='rags').map(([k,a])=>{const own=S.owned.includes(k);return[a.n,[[own?(S.armor===k?'✅ لابسه':'البسه'):'اشتري '+fmt(a.price),()=>{if(!own){if(!pay(a.price))return;S.owned.push(k)}S.armor=k;syncMe();smith()},S.armor===k]],'يخفف الضرر '+Math.round(a.red*100)+'%']});
 panel('⚒️ الحداد',[...weap,...arm,['🛡️ ترس',[[S.shield?'✅ عندك':'اشتري '+fmt(700),()=>{if(pay(700)){S.shield=true;syncMe();smith()}},S.shield]],'يصد من كل الجهات والسهام'],
  ['🏹 قوس',[[S.bow?'✅ عندك':'اشتري '+fmt(1400),()=>{if(pay(1400)){S.bow=true;S.arrows+=20;smith()}},S.bow]],'دوس Q حتى تبدله بالسيف'],['➶ سهام ×20 (عندك '+S.arrows+')',[['اشتري '+fmt(80),()=>{if(pay(80)){S.arrows+=20;smith()}},!S.bow]]],
  ['⚒️ اشتغل على السندان',[['اطرق',()=>{closeUI();startJob('forge')},(S.bag.ore||0)<2||!S.bag.wood]],'2 حديد خام و1 حطب = عدّة حديد']])}
function stable(){invState();panel('🐎 الاسطبل',[...Object.entries(HORSES).map(([k,h])=>{const own=S.stable.includes(k);return[h.n,[[S.horse===k?'✅ حصانك':own?'خليه حصانك':'اشتري '+fmt(h.price),()=>{if(!own){if(!pay(h.price))return;S.stable.push(k);say('مبروك '+h.n+'! دوس H حتى تركب')}S.horse=k;stable()},S.horse===k]],'السرعة '+h.sp+' · ويزيد حمل الخرج']}),
 ...Object.entries(PACK).map(([k,a])=>[a.n+(S.pack[k]?' × '+S.pack[k]:''),[['اشتري '+fmt(a.price),()=>{if(pay(a.price)){S.pack[k]=(S.pack[k]||0)+1;stable()}},(S.pack[k]||0)>=5]],'يشيل '+a.cap+' زيادة بالخرج'])])}
function hire(t){const T=TROOPS[t];if(S.troops.length>=limit())return say('جيشك وصل حدّه ('+limit()+')، زيد سمعتك');if(!pay(T.cost))return false;S.troops.push({t,xp:0});syncTroops();say('انضم إلك '+T.n);return true}
const troopRows=list=>list.map(t=>{const T=TROOPS[t];return[T.n,[['جنّده '+fmt(T.cost),()=>hire(t),S.troops.length>=limit()]],'أجرته '+T.wage+' باليوم · دمه '+T.hp]});
function army(){const counts={};S.troops.forEach(r=>counts[r.t]=(counts[r.t]||0)+1);const next={peasant:'spear',spear:'sword',sword:'knight'};
 panel('⚔️ جيشك '+S.troops.length+'/'+limit(),S.troops.length?Object.entries(counts).map(([t,n])=>{const up=next[t],cost=up?Math.round((TROOPS[up].cost-TROOPS[t].cost)*.8):0;return[TROOPS[t].n+' × '+n,[...(up?[['رقّي واحد '+fmt(cost),()=>{const r=S.troops.find(r=>r.t===t&&r.xp>=2);if(!r)return say('لازم يقاتل أول (ياخذ خبرة)');if(pay(cost)){S.troops.splice(S.troops.indexOf(r),1,{t:up,xp:0});syncTroops();army()}}]]:[]),['سرّح',()=>{S.troops.splice(S.troops.findIndex(r=>r.t===t),1);syncTroops();army()}]],'أجرة الواحد '+TROOPS[t].wage]}):[['ما عندك جنود. جنّد من مختار القرية أو الخان']])}
// ===== الديوان والمهام =====
function newQuest(city){const r=Math.random();if(r<.55){const n=3+tier()*2;S.quest={type:'kill',need:n,got:0,gold:32*n,renown:8+n,text:'اقتل '+n+' من قطاع الطرق',city:city.id}}
 else{const other=CITIES.filter(c=>c!==city)[Math.random()*2|0];S.quest={type:'letter',to:other.id,gold:160,renown:10,text:'وصّل رسالة لديوان '+other.n,city:city.id}}}
function questDone(){const q=S.quest;S.gold+=q.gold;S.renown+=q.renown;S.quest=null;SFX.coin();say('✅ خلصت المهمة: '+fmt(q.gold)+' و+'+q.renown+' سمعة')}
function lord(c){const F=FACTIONS[c.f],q=S.quest;if(q?.type==='letter'&&q.to===c.id)questDone();
 panel('🏛️ '+F.lord+' · '+F.n,[
  S.quest?['📜 '+S.quest.text+(S.quest.type==='kill'?' ('+S.quest.got+'/'+S.quest.need+')':''),[['ألغي',()=>{S.quest=null;lord(c)}]]]:['اطلب مهمة',[['📜 أريد شغل',()=>{newQuest(c);say(S.quest.text);lord(c)}]]],
  ['البيعة',[[S.faction===c.f?'✅ إنت من رجاله':'بايع '+F.lord,()=>{S.faction=c.f;syncMe();say('صرت من رجال '+F.n);lord(c)},S.faction===c.f||tier()<1]],tier()<1?'لازم سمعتك 20 (تصير مقاتل)':'تلبس ألوانهم وتاخذ راتب يومي'],
  ['اشتري حرس من الديوان',[],S.faction===c.f?'':'بس لرجال الإمارة'],...(S.faction===c.f?troopRows(['sword','knight']):[])])}
function tavern(){panel('🍵 الخان',[['استكان چاي وراحة',[['ارتاح '+fmt(25),()=>{if(pay(25)){me.hp=me.max;say('ارتحت ورجعت صحتك');closeUI()}}]]],['تشريب',[['كُل '+fmt(35),()=>{if(pay(35)){S.food=100;say('عافيتك')}}]]],['🐟 مسگوف من صيدك',[['اشوي',()=>{bag('fish',-1);S.food=100;me.hp=me.max;say('عافيتك، مسگوف يرد الروح');tavern()},!S.bag.fish]],'تحتاج سمچة وحدة'],...troopRows(['spear','archer','sword'])])}
function elder(v){panel('👳 مختار '+v.n,[['"يا ولدي، إذا ما عندك شي: اگطع حطب بالغابة، احصد حنطتنا، وبيعها بالسوق."'],...troopRows(['peasant','spear']),
 ['🚰 وصّل ماي للمدينة',[['خذ الشغل',()=>{if(S.quest)return say('خلص مهمتك الأولى');const c=CITIES.reduce((a,b)=>dist(a,v)<dist(b,v)?a:b);S.quest={type:'water',to:c.id,gold:55,renown:3,text:'وصّل الماي للخباز في '+c.n};say(S.quest.text);closeUI()}]],'أجرة 55']])}
function food(){const q=S.quest,c=CITIES.reduce((a,b)=>dist(a,me)<dist(b,me)?a:b);if(q?.type==='water'&&q.to===c.id)questDone();
 panel('🍞 الخباز',[['خبز حار (عندك '+(S.bread||0)+')',[['اشتري '+fmt(14),()=>{if(pay(14)){S.bread=(S.bread||0)+1;food()}}]]],['ساعد بالتنور',[['اعجن',()=>{closeUI();startJob('bake')}]],'أجرة على كل عجنة، وكل 6 عجنات خبزة']])}
function clothier(){panel('🧵 البزاز',[['دثار مبطّن',[[S.owned.includes('padded')?'البسه':'اشتري '+fmt(900),()=>{if(!S.owned.includes('padded')){if(!pay(900))return;S.owned.push('padded')}S.armor='padded';syncMe();clothier()},S.armor==='padded']]],['ملابسك العتيگة',[['البسها',()=>{S.armor='rags';syncMe();clothier()},S.armor==='rags']]]])}

// ===== الشغل =====
let job=null,near=null;
function work(label,secs,done){job={label,secs,t:0,done,x:me.x,z:me.z};say(label+'...')}
function throne(c){const own=ownerOfCastle(c.id),guards=everyone().some(u=>u.side==='guard'&&alive(u)&&dist(u,c)<40);
 if(own?.side===pid)return panel('🏯 '+c.n+' (قلعتك)',[['دخلها اليومي',[],fmt(c.guards*22)],...troopRows(['spear','archer','sword'])]);
 if(own)return say('القلعة بيد '+(own.name||'لاعب ثاني')+(S.war?'':' · فعّل المبارزة P حتى تاخذها'))||(S.war&&others.get(own.side)?.war&&work('🚩 دا ترفع رايتك',8,()=>claim(c)));
 if(guards)return say('اقضي على حرس القلعة أول');work('🚩 دا ترفع رايتك',5,()=>claim(c))}
function claim(c){S.castles[c.id]=Date.now();S.renown+=60;say('🏯 '+c.n+' صارت إلك!');netSend({k:'say',t:S.name+' احتل '+c.n});save()}
const SPOTFN={market:s=>market(s.city),smith:()=>smith(),stable:()=>stable(),tavern:()=>tavern(),lord:s=>lord(s.city),elder:s=>elder(s.village),food:()=>food(),clothier:()=>clothier(),throne:s=>throne(s.castle),chop:()=>startJob('chop'),harvest:()=>startJob('harvest'),mine:()=>startJob('mine'),well:()=>startJob('well'),fish:()=>startJob('fish'),dates:()=>startJob('dates'),brick:()=>startJob('brick'),porter:()=>startPorter(),manor:()=>manorPanel()};
function interact(){audio();if(uiOpen())return closeUI();if(near&&alive(me)){if(me.horse&&!['stable','throne'].includes(near.kind))toggleHorse();SPOTFN[near.kind](near);save()}}
function toggleHorse(){if(!S.horse)return say('ما عندك حصان، اشتريه من الاسطبل بالمدينة');me.horse=me.horse?null:S.horse;job=null;view_(me)}

// ===== إعادة حق المقاتل =====
function reward(t){const gold=t.side==='guard'?rand(30,70)|0:t.side==='bandit'?rand(6,20)|0:0,ren=t.side==='guard'?4:t.side==='bandit'?2:5;S.gold+=gold;S.renown+=ren;if(gold){SFX.coin();say('⚔️ +'+gold+' دينار · +'+ren+' سمعة')}
 if(S.quest?.type==='kill'&&t.side==='bandit'&&++S.quest.got>=S.quest.need)questDone();for(const r of S.troops)if(Math.random()<.25)r.xp++;save()}
function newDay(){S.day++;let inc=0;for(const c of CASTLES)if(S.castles[c.id])inc+=c.guards*22;if(S.faction!=null)inc+=25+tier()*25;let wage=0,gone=0;
 for(let i=S.troops.length-1;i>=0;i--){const w=TROOPS[S.troops[i].t].wage;if(S.gold+inc-wage>=w)wage+=w;else{S.troops.splice(i,1);gone++}}
 const feed=(S.stable?.length||0)*12+Object.values(S.pack||{}).reduce((a,b)=>a+b,0)*16;wage+=feed;S.gold=Math.max(0,S.gold+inc-wage);say('☀️ يوم '+S.day+(inc?' · دخل '+inc:'')+(wage?' · أجور وعلف '+wage:''));if(gone)say(gone+' من جنودك تركوك، ماكو أجرة');for(const k in glut)glut[k]*=.65;manorDay();syncTroops();save()}

// ===== التحكم =====
let walkMode=false;const keys={};let yaw=Math.PI,pitch=.12,mouseDir='R',mdx=0,mdy=0,bowMode=false,drawT=-1,blocking=false,lastAim=0,combo=0,combatT=0,rollCd=0,locked=null;
const canAct=()=>started&&alive(me)&&!uiOpen();
function aimMouse(dx,dy){mdx=mdx*.6+dx;mdy=mdy*.6+dy;if(Math.abs(mdx)+Math.abs(mdy)<9)return;lastAim=performance.now();mouseDir=Math.abs(mdx)>Math.abs(mdy)?(mdx>0?'R':'L'):(mdy<0?'U':'D')}
// تثبيت خفيف على أقرب عدو گدامك
function lockTarget(range){let best=null,bs=1e9;for(const t of everyone()){if(t===me||!alive(t)||!hostile(me,t))continue;const d=dist(me,t);if(d>range)continue;const a=Math.abs(angle(Math.atan2(t.x-me.x,t.z-me.z)-yaw));if(a>1.5)continue;const sc=d+a*1.6;if(sc<bs){bs=sc;best=t}}return best}
function startAtk(){const reach=(WEAPONS[me.weapon]?.reach||1.5)+(me.horse?.8:0);locked=lockTarget(reach+2.4);me.h=locked?Math.atan2(locked.x-me.x,locked.z-me.z):yaw;
 const dir=performance.now()-lastAim<450?mouseDir:me.weapon==='spear'?'D':['R','L','U'][combo++%3];const tm=performance.now();me.chain=tm-(me.lastAtk||0)<1100?(me.chain||0)+1:1;me.lastAtk=tm;me.atk={dir,p:'w',t:0,fin:me.chain%3===0};me.block=null;combatT=3;
 if(locked&&!me.horse){const d=dist(me,locked)-reach*.75;if(d>.1){const v=Math.min(9,d/.18);vel.x=Math.sin(me.h)*v;vel.z=Math.cos(me.h)*v}}}
function press(){if(!canAct()||me.roll>0||me.stun>0)return;if(job)endJob();if(porter)return say('إيدك مشغولة بالصندوق');if(bowMode){if(S.arrows>0)drawT=0;else say('خلصت السهام');return}if(!me.atk)startAtk();else if(me.atk.p==='s')me.next=true}
function dodge(){if(!canAct()||me.horse||me.roll>0||rollCd>0)return;let f=(keys.KeyW?1:0)-(keys.KeyS?1:0)-touch.my,r=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.mx;if(Math.hypot(f,r)<.2)f=-1;const l=Math.hypot(f,r),dx=(Math.sin(yaw)*f-Math.cos(yaw)*r)/l,dz=(Math.cos(yaw)*f+Math.sin(yaw)*r)/l;
 if(job)endJob();me.roll=.38;rollCd=.8;me.atk=null;vel.x=dx*10;vel.z=dz*10;combatT=3;burst(me.x,HT(me.x,me.z)+.1,me.z,'dust',10);SFX.swing(.6)}
function release(){if(drawT>=0){if(drawT>.55&&S.arrows>0){S.arrows--;const v=38,cp=Math.cos(pitch-.06),eye=me.horse?2.35:1.55,err=drawT>2.5?.03:0;shoot(me.x+Math.sin(yaw)*.5,eye,me.z+Math.cos(yaw)*.5,Math.sin(yaw+rand(-err,err))*cp*v,-Math.sin(pitch-.09)*v,Math.cos(yaw)*cp*v,pid,28)}drawT=-1}else if(me.atk?.p==='w')me.atk.release=1}
addEventListener('mousedown',e=>{if(!started||e.target!==R.domElement)return;audio();if(uiOpen())return;if(!document.pointerLockElement)R.domElement.requestPointerLock?.()?.catch?.(()=>{});if(e.button===0)press();if(e.button===2&&!bowMode){blocking=true;me.atk=null;me.next=false;combatT=3}});
addEventListener('mouseup',e=>{if(e.button===0)release();if(e.button===2)blocking=false});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{if(!started||uiOpen()||mobile||!(document.pointerLockElement||e.buttons))return;const dx=e.movementX||0,dy=e.movementY||0;aimMouse(dx,dy);yaw-=dx*.0026;pitch=clamp(pitch+dy*.0021*slow,-.55,.9);if(me.atk?.p==='w'&&!me.atk.release)me.atk.dir=mouseDir});
addEventListener('keydown',e=>{if(!started||e.target.tagName==='INPUT')return;keys[e.code]=true;if(e.repeat)return;
 if(e.code==='Space'){e.preventDefault();dodge()}if(e.code==='KeyE')interact();if(e.code==='KeyH'&&canAct())toggleHorse();if(e.code==='KeyM'){if($('map').style.display==='block')closeUI();else openMap()}if(e.code==='KeyI'){if(uiOpen())closeUI();else inventory()}if(e.code==='Escape')closeUI();
 const em=['wave','cheer','dance','crouch','drink'][+e.code.replace('Digit','')-1];if(em&&e.code.startsWith('Digit')&&canAct())doEmote(em);
 if(e.code==='KeyV'){walkMode=!walkMode;say(walkMode?'🚶 مشي':'🏃 هرولة')}
 if(e.code==='KeyJ'){if(uiOpen())closeUI();else skillsPanel()}
 if(e.code==='KeyQ'&&canAct()){if(!S.bow)return say('ما عندك قوس، اشتريه من الحداد');bowMode=!bowMode;me.atk=null;me.useBow=bowMode;view_(me);say(bowMode?'🏹 القوس':'⚔️ السلاح')}
 if(e.code==='KeyZ')setOrder('follow');if(e.code==='KeyX')setOrder('hold');if(e.code==='KeyC')setOrder('charge');if(e.code==='KeyP'){S.war=!S.war;say(S.war?'⚔️ وضع المبارزة شغّال (بينك وبين اللي مفعّله)':'🕊️ وضع السلم');save()}
 if(e.code==='KeyT'||e.code==='Enter'){e.preventDefault();openChat()}});
addEventListener('keyup',e=>keys[e.code]=false);addEventListener('blur',()=>{for(const k in keys)keys[k]=false;blocking=false});
function doEmote(k){const c=me.c;if(!c||me.horse)return;if(c.emote?.k===k){c.emote=null;return}c.emote={k,t:performance.now()/1000};c.upT=null;say(EMOTES[k].n)}
function setOrder(o){order=o;for(const u of local.values())if(u.side===pid){u.hx=u.x;u.hz=u.z;u.target=null;u.scan=0}say({follow:'🚶 الجنود: وراي!',hold:'✋ الجنود: اثبتوا!',charge:'⚔️ الجنود: هجوووم!'}[o])}
function openChat(){document.exitPointerLock?.();for(const k in keys)keys[k]=false;const i=$('chatin');i.style.display='block';i.focus()}
function chatLine(t){const d=document.createElement('div');d.textContent=t;$('chatlog').append(d);while($('chatlog').children.length>6)$('chatlog').firstChild.remove();setTimeout(()=>d.remove(),20000)}
$('chatin').addEventListener('keydown',e=>{if(e.key==='Enter'){const v=e.target.value.trim();if(v&&window.MUTED>Date.now())say('🔇 إنت ميوت');else if(v){const t=S.name+': '+v;chatLine(t);netSend({k:'say',t})}}if(e.key==='Enter'||e.key==='Escape'){e.target.value='';e.target.style.display='none';e.target.blur()}e.stopPropagation()});
// لمس الموبايل
const touch={mx:0,my:0,id:null,look:null,lx:0,ly:0};
{const st=$('stick'),kn=$('knob');const mv=t=>{const r=st.getBoundingClientRect();let x=(t.clientX-r.left-65)/45,y=(t.clientY-r.top-65)/45;const d=Math.hypot(x,y);if(d>1){x/=d;y/=d}touch.mx=x;touch.my=y;kn.style.transform=`translate(${x*40}px,${y*40}px)`};
 st.addEventListener('touchstart',e=>{e.preventDefault();touch.id=e.changedTouches[0].identifier;mv(e.changedTouches[0])});st.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===touch.id)mv(t)});st.addEventListener('touchend',()=>{touch.mx=touch.my=0;kn.style.transform=''});
 R.domElement.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch.look=t.identifier;touch.lx=t.clientX;touch.ly=t.clientY});R.domElement.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===touch.look){const dx=t.clientX-touch.lx,dy=t.clientY-touch.ly;yaw-=dx*.006;pitch=clamp(pitch+dy*.004,-.55,.9);aimMouse(dx,dy);touch.lx=t.clientX;touch.ly=t.clientY}},{passive:false});
 const hold=(id,down,up)=>{$(id).addEventListener('touchstart',e=>{e.preventDefault();audio();down()});$(id).addEventListener('touchend',e=>{e.preventDefault();up?.()})};
 hold('tE',interact);hold('tH',()=>canAct()&&toggleHorse());hold('tA',press,release);
 hold('tB',()=>{blocking=true;me.atk=null;me.next=false},()=>blocking=false);hold('tD',dodge)}
for(const[t,f]of[['👋',()=>doEmote('wave')],['💃',()=>doEmote('dance')],['🧎',()=>doEmote('crouch')],['🔨',()=>openBuild()],['🧰',()=>skillsPanel()],['🎒',()=>inventory()],['🗺️',()=>openMap()],['⚔️ الجيش',()=>army()],['💬',openChat],['🏹/⚔️',()=>dispatchEvent(new KeyboardEvent('keydown',{code:'KeyQ'}))],['وراي',()=>setOrder('follow')],['اثبتوا',()=>setOrder('hold')],['هجوم',()=>setOrder('charge')]]){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{audio();f()};$('tools').append(b)}

// ===== الخريطة =====
let waypoint=null;
let mapBg=null;
function makeMapBg(size){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),k=size/(W*2),n=200,st=size/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=i/n*W*2-W,z=j/n*W*2-W,h=HT(x,z),sh=clamp((HT(x-9,z-9)-HT(x+9,z+9))*.035,-.22,.22),hi=clamp(h/30,0,1),v=1+sh+Math.sin(i*12.9+j*7.7)*.025;g.fillStyle=`rgb(${(214-hi*55)*v|0},${(192-hi*60)*v|0},${(140-hi*45)*v|0})`;g.fillRect(i*st,j*st,st+1,st+1)}
 for(const t of trees){const x=(t.x+W)*k,y=(t.z+W)*k;g.fillStyle=t.pine?'#41582f':'#5d7034';g.beginPath();if(t.pine){g.moveTo(x,y-4);g.lineTo(x+2.6,y+2);g.lineTo(x-2.6,y+2)}else g.arc(x,y,2.4,0,7);g.fill()}
 g.strokeStyle='#7a5226';g.lineWidth=2.2;g.setLineDash([6,3]);for(const[a,b,d,e]of ROADS){g.beginPath();g.moveTo((a+W)*k,(b+W)*k);g.lineTo((d+W)*k,(e+W)*k);g.stroke()}g.setLineDash([]);
 g.strokeStyle='#5a4020';g.lineWidth=6;g.strokeRect(5,5,size-10,size-10);g.lineWidth=1.5;g.strokeRect(12,12,size-24,size-24);return c}
function drawMap(){const c=$('map'),g=c.getContext('2d'),k=c.width/(W*2),X=x=>(x+W)*k,Z=z=>(z+W)*k;g.direction='rtl';g.drawImage(mapBg||(mapBg=makeMapBg(c.width)),0,0);
 g.fillStyle='#4f8fa0';g.fillRect(0,Z(RIVER.z-7),c.width,14*k);g.fillStyle='#8a6a44';BRIDGES.forEach(x=>g.fillRect(X(x)-5,Z(RIVER.z-9),10,18*k));
 const T=(t,x,z,col='#2a1a08',s=15)=>{g.font='bold '+s+'px Tahoma';g.textAlign='center';g.fillStyle=col;g.fillText(t,X(x),Z(z))};
 for(const c2 of CITIES){g.fillStyle=FACTIONS[c2.f].hex;g.fillRect(X(c2.x)-16,Z(c2.z)-16,32,32);T('🏰 '+c2.n,c2.x,c2.z-24,'#2a1a08',19)}
 for(const v of VILLAGES){T('🏘️',v.x,v.z);T(v.n,v.x,v.z+14,'#2a1a08',13)}for(const c2 of CASTLES){const o=ownerOfCastle(c2.id);T('🏯',c2.x,c2.z,'#000',22);T(c2.n+(o?' ('+(o.side===pid?'إلك':o.name)+')':''),c2.x,c2.z+18,o?'#0a5a20':'#6b1a1a',13)}
 CAMPS.forEach(p=>T('☠️',p.x,p.z));if(S.manor?.b.length){g.strokeStyle='#8a1f1f';g.lineWidth=2;g.beginPath();g.arc(X(S.manor.x),Z(S.manor.z),MRAD*k,0,7);g.stroke();for(const b of S.manor.b){g.fillStyle=b.t==='farm'?'#b8932a':'#6b2a18';g.fillRect(X(b.x)-3,Z(b.z)-3,6,6)}T('🏛️ إقطاعيتك',S.manor.x,S.manor.z-MRAD-4,'#6b1a1a',14)}T('🌳 حطب',FOREST.x,FOREST.z);T('⛏️ حديد',MINE.x,MINE.z);
 for(const u of remote.values())if(u.kind==='player'){T('🔵',u.x,u.z,'#05a',13);T(u.name||'',u.x,u.z-9,'#05346a',12)}
 if(waypoint)T('📍',waypoint.x,waypoint.z,'#c00',22);g.save();g.translate(X(me.x),Z(me.z));g.rotate(Math.PI-yaw);g.fillStyle='#c0111f';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(0,-11);g.lineTo(8,9);g.lineTo(-8,9);g.closePath();g.fill();g.stroke();g.restore()}
function openMap(){document.exitPointerLock?.();closeUI();$('map').style.display='block';drawMap()}
$('map').addEventListener('click',e=>{const r=$('map').getBoundingClientRect();const p={x:(e.clientX-r.left)/r.width*W*2-W,z:(e.clientY-r.top)/r.height*W*2-W};waypoint=waypoint&&dist(p,waypoint)<14?null:p;drawMap()});

// ===== الناس بالمدن =====
const folk=i=>[{m:'m07',outfit:'peasant'},{m:'m07',outfit:'peasant2'},{m:'m05',outfit:'leather'},{m:'m10',outfit:'gambeson',tint:0x9a7a5a}][i%4];
const woman=i=>({m:'f06',female:true,tint:[0x8a7a9a,0xb08a6a,0x8a9a70,0x70808a,0x9a5a4a][i%5]});
const civ=SPOTS.filter(s=>s.kind==='npc').map((s,i)=>({x:s.x,z:s.z,h:s.h,home:s,female:s.female,look:s.female?woman(i):s.look==='lord'?{m:'m05',outfit:'lamellar'}:s.look==='smith'?{m:'m05',outfit:'leather'}:folk(i)}));
for(const c of[...CITIES,...VILLAGES]){const city=CITIES.includes(c);for(let i=0;i<(city?6:4);i++){const fem=i%2===1,h={x:c.x+(city?0:2),z:c.z+(city?0:-6)};civ.push({x:h.x+rand(-7,7),z:h.z+rand(-6,6),h:rand(0,6),home:h,walk:true,wait:rand(0,4),female:fem,look:fem?woman(i):folk(i)})}
 if(city)for(const s of[-1,1])civ.push({x:c.x+s*3,z:c.z+36,h:0,home:{x:c.x+s*3,z:c.z+36},look:{m:'m07',outfit:'mail'},guard:true})}
function civilians(dt){for(const n of civ){const d=dist(n,started?me:{x:0,z:0});if(d>70){if(n.c){removeChar(n.c);n.c=null}continue}if(!n.c){n.c=makeChar(n.look);if(n.guard)equip(n.c,{weapon:'spear',armor:'mail',shield:true,team:FACTIONS[CITIES.reduce((a,b)=>dist(a,n)<dist(b,n)?a:b).f].c,hat:true})}let sp=0;
  if(n.walk){if(n.wait>0)n.wait-=dt;else{if(!n.to)n.to={x:n.home.x+rand(-10,10),z:n.home.z+rand(-9,11)};const dx=n.to.x-n.x,dz=n.to.z-n.z,l=Math.hypot(dx,dz),ox=n.x,oz=n.z;if(l<.5||d<1.5){n.to=null;n.wait=rand(1,5)}else{sp=1.25;n.x+=dx/l*sp*dt;n.z+=dz/l*sp*dt;collide(n,.35);n.h=Math.atan2(dx,dz);if(Math.hypot(n.x-ox,n.z-oz)<sp*dt*.3)n.to=null}}}
  else if(d<3)n.h=Math.atan2(me.x-n.x,me.z-n.z);
  n.c.g.position.set(n.x,HT(n.x,n.z),n.z);n.c.g.rotation.y=n.h;animate(n.c,dt,{stroll:true,speed:sp})}}

// ===== الحلقة =====
function movePlayer(dt){let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.my,r=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+touch.mx;
 me.speed=0;if(!canAct()){vel.x=vel.z=0;return}
 rollCd-=dt;combatT-=dt;const threat=everyone().find(u=>u!==me&&alive(u)&&hostile(u,me)&&dist(u,me)<7);if(threat||me.atk||drawT>=0||blocking)combatT=Math.max(combatT,.8);
 // الصد يلگط اتجاه الضربة الجاية لوحده
 if(blocking&&!bowMode&&!me.atk){const e=everyone().find(u=>u.atk&&alive(u)&&hostile(u,me)&&dist(u,me)<4);me.block=e?need(e.atk.dir):me.block||mouseDir;if(e&&!me.horse)yaw+=angle(Math.atan2(e.x-me.x,e.z-me.z)-yaw)*Math.min(1,dt*5)}else me.block=null;
 if(me.stun>0)me.stun-=dt;if(blocking&&!me.wasB)me.blockT=performance.now();me.wasB=blocking;
 if(me.next&&!me.atk&&!(me.stun>0)){me.next=false;startAtk()}
 const l=Math.hypot(f,r);
 if(me.roll>0){me.roll-=dt;glide(dt);return}
 let want=me.h;if(me.atk&&locked&&alive(locked))want=Math.atan2(locked.x-me.x,locked.z-me.z);else if(combatT>0||me.horse)want=yaw;else if(l>=.15)want=Math.atan2(Math.sin(yaw)*f-Math.cos(yaw)*r,Math.cos(yaw)*f+Math.sin(yaw)*r);
 me.h+=angle(want-me.h)*Math.min(1,dt*(me.atk?20:12));
 if(l<.15){const k=Math.min(1,dt*(me.horse?3:7.5));vel.x-=vel.x*k;vel.z-=vel.z*k;glide(dt);return}
 f/=Math.max(1,l);r/=Math.max(1,l);if(job)endJob();
 const tl=Math.hypot(touch.mx,touch.my),run=!porter&&(keys.ShiftLeft||keys.ShiftRight||tl>.96),slow=walkMode||porter||(tl>.05&&tl<.55);
 let sp=me.horse?HORSES[me.horse].sp*(run?1:.5):run?5.8:slow?1.45:3.2;if(window.FAST)sp*=2.5;if(me.block||me.atk||drawT>=0)sp=me.horse?sp*.85:Math.min(sp,1.6);if(S.food<=0)sp*=.8;if(f<0&&combatT>0)sp*=.75;
 const dx=Math.sin(yaw)*f-Math.cos(yaw)*r,dz=Math.cos(yaw)*f+Math.sin(yaw)*r;const k=Math.min(1,dt*(me.horse?2.6:me.atk?5:(Math.hypot(vel.x,vel.z)<sp?5:8)));vel.x+=(dx*sp-vel.x)*k;vel.z+=(dz*sp-vel.z)*k;
 glide(dt);if(me.horse){me.moveH=Math.atan2(dx,dz);if(f<0&&Math.abs(r)<.2)me.moveH=yaw}}
const vel={x:0,z:0};function glide(dt){const ox=me.x,oz=me.z;me.x+=vel.x*dt;me.z+=vel.z*dt;collide(me,me.horse?.75:.4);me.speed=Math.hypot(me.x-ox,me.z-oz)/Math.max(dt,.001);if(me.speed<.25)me.speed=0}
const barBg=new THREE.SpriteMaterial({color:0x140a08,depthTest:false,transparent:true,opacity:.8}),barRed=new THREE.SpriteMaterial({color:0xc8332b,depthTest:false,transparent:true}),barGreen=new THREE.SpriteMaterial({color:0x4fae4a,depthTest:false,transparent:true});
function bar(u,dt){if(u.lastHp!==undefined&&u.hp<u.lastHp)u.barT=4;u.lastHp=u.hp;u.barT=(u.barT||0)-dt;const enemy=hostile(u,me),show=alive(u)&&dist(u,me)<22&&(u.barT>0||enemy&&dist(u,me)<9);
 if(!u.bar||u.bar.parent!==u.c.g){if(!show)return;u.bar=new THREE.Group();const b=new THREE.Sprite(barBg),f=new THREE.Sprite(enemy?barRed:barGreen);b.scale.set(.74,.085,1);b.renderOrder=5;f.renderOrder=6;u.bar.add(b,f);u.c.g.add(u.bar)}
 u.bar.visible=show;u.bar.position.y=u.horse?2.05:2.02;u.bar.children[1].scale.set(Math.max(.01,.7*u.hp/u.max),.055,1)}
function drawUnit(u,dt){const far=dist(u,me)>120;if(far){if(u.c){dropView(u)}return}view_(u);const c=u.c;const gy=HT(u.x,u.z);c.g.position.set(u.x,gy,u.z);
 if(u.mount){const m=u.mount;if(u.speed>.5){const want=u===me?u.moveH??u.h:u.h;m.g.rotation.y+=angle(want-m.g.rotation.y)*Math.min(1,dt*7)}else m.g.rotation.y+=angle(u.h-m.g.rotation.y)*Math.min(1,dt*3);gait(m,dt,u.speed);m.g.position.set(u.x,gy+m.bob,u.z);if(u.speed>8&&Math.random()<dt*14&&dist(u,me)<40)burst(u.x,gy+.1,u.z,'dust',2);
  const lean=u.speed>9?.28:.03;c.g.position.set(u.x-Math.sin(m.g.rotation.y)*.05,gy+.72+m.bob,u.z-Math.cos(m.g.rotation.y)*.05);c.g.rotation.y=u.atk||u.useBow||u===me?m.g.rotation.y+clamp(angle(u.h-m.g.rotation.y),-1,1):m.g.rotation.y}
 else c.g.rotation.y+=angle(u.h-c.g.rotation.y)*Math.min(1,dt*16);
 // اتجاه المشي بالنسبة للجسم
 const vx=u.x-(u.px??u.x),vz=u.z-(u.pz??u.z),vl=Math.hypot(vx,vz);u.px=u.x;u.pz=u.z;if(vl>.004){const h=c.g.rotation.y;u.mvF=(vx*Math.sin(h)+vz*Math.cos(h))/vl;u.mvS=(vx*Math.cos(h)-vz*Math.sin(h))/vl}
 if(u.flinch>0)u.flinch-=dt;if(u!==me)bar(u,dt);
 const deadT=stepFallen(u);if(u.dead&&u.camp!=null&&deadT>21)c.g.position.y-=(deadT-21)*.25;
 if(u!==me){if(u.emote&&c.emote?.k!==u.emote)c.emote={k:u.emote,t:performance.now()/1000};else if(!u.emote)c.emote=null}
 animate(c,dt,{deadT,fall:u.fall,fwd:u.mvF,side:u.mvS,flinch:u.flinch,roll:u.roll,speed:u.horse?0:u.speed,hurt:u.hp<u.max*.3,ride:u.horse?Math.max(.1,u.speed):0,atk:u.atk,block:u.block,dead:!!u.dead,aim:u===me?drawT>=0:u.aim>0,work:u===me&&job?job.type||'raise':null,wp:u===me&&job?job.t/job.secs:0,carry:u===me&&!!porter});
 if(u.tag){u.tag.visible=alive(u)&&(u.kind==='player'||dist(u,me)<18);u.tag.position.y=u.horse?2.1:2.15}}
let camK=1,camY=null,fov=65;
function camera(dt=.016){const ride=!!me.horse,aim=bowMode&&drawT>=0,d=ride?5.8:aim?2:4,hy=ride?2.65:1.8,cp=Math.cos(pitch),side=aim?.6:.5,rx=-Math.cos(yaw)*side,rz=Math.sin(yaw)*side,gy=HT(me.x,me.z);
 camY=camY==null||Math.abs(camY-gy)>6?gy:camY+(gy-camY)*Math.min(1,dt*10);
 let k=1;for(let t=.15;t<=1;t+=.07){const x=me.x+rx-Math.sin(yaw)*cp*d*t,z=me.z+rz-Math.cos(yaw)*cp*d*t,y=hy+Math.sin(pitch)*d*t;if(y<5&&walls.some(w=>Math.abs(z-RIVER.z)>7&&x>w.x0-.15&&x<w.x1+.15&&z>w.z0-.15&&z<w.z1+.15)){k=Math.max(.12,t-.1);break}}
 camK+=(k-camK)*Math.min(1,dt*(k<camK?25:4));
 const x=me.x+rx-Math.sin(yaw)*cp*d*camK,z=me.z+rz-Math.cos(yaw)*cp*d*camK,sk=shake*shake*.22;
 cam.position.set(x+rand(-sk,sk),Math.max(HT(x,z)+.35,camY+hy+Math.sin(pitch)*d*camK)+rand(-sk,sk),z+rand(-sk,sk));cam.lookAt(me.x+rx+Math.sin(yaw)*cp*6,camY+hy-.15-Math.sin(pitch)*6,me.z+rz+Math.cos(yaw)*cp*6);
 const want=aim?52:me.speed>(ride?8:4.5)?74:65;fov+=(want-fov)*Math.min(1,dt*5);if(Math.abs(cam.fov-fov)>.05){cam.fov=fov;cam.updateProjectionMatrix()}}
function hud(){const q=S.quest;$('hud').innerHTML=`<span title="الفلوس">💰 <b>${fmt(S.gold)}</b></span><span title="الصحة">❤️<i class="bar"><i style="width:${me.hp/me.max*100}%;background:#d8434b"></i></i></span><span title="الأكل">🍞<i class="bar"><i style="width:${S.food}%;background:#e0a526"></i></i></span><span>⭐ ${TIERS[tier()]} ${Math.floor(S.renown)}</span><span>👥 ${S.troops.length}/${limit()}</span><span>⚖️ ${bagCount()}/${BAGMAX()}</span><span>📅 ${S.day} ${SEASONS[season()].ic}</span>${bowMode?'<span>🏹 '+S.arrows+'</span>':''}`;
 $('place').textContent=placeName(me.x,me.z);
 let task=q?'📜 '+q.text+(q.type==='kill'?' ('+q.got+'/'+q.need+')':''):S.gold<60&&S.weapon==='fist'?'🎯 اشتغل: اگطع حطب (الغابة) أو احصد (القرى) وبيع بالسوق':S.weapon==='fist'?'🎯 اشتري سلاح من الحداد':!S.troops.length?'🎯 جنّد رجال من مختار القرية أو الخان':!Object.keys(S.castles).length?'🎯 قوّي جيشك وخذ قلعة 🏯':'🎯 وسّع ملكك';
 if(waypoint){const d=dist(waypoint,me),a=angle(Math.atan2(waypoint.x-me.x,waypoint.z-me.z)-yaw);task+=' · 📍 '+(Math.abs(a)<.4?'⬆️':Math.abs(a)>2.6?'⬇️':a>0?'⬅️':'➡️')+' '+Math.round(d)+'م';if(d<8)waypoint=null}$('task').textContent=task}
const NIGHT=new THREE.Color(0x0f1626);
function compass(){const el_=$('compass'),W_=el_.clientWidth||360,list=[...CITIES.map(c=>[c.x,c.z,'🏰 '+c.n]),...VILLAGES.map(c=>[c.x,c.z,'🏘️']),...CASTLES.map(c=>[c.x,c.z,'🏯']),[FOREST.x,FOREST.z,'🌳'],[MINE.x,MINE.z,'⛏️'],...(waypoint?[[waypoint.x,waypoint.z,'📍']]:[])];
 while(el_.children.length<list.length)el_.append(document.createElement('span'));[...el_.children].forEach((s,i)=>{const p=list[i];if(!p){s.style.display='none';return}const a=angle(Math.atan2(p[0]-me.x,p[1]-me.z)-yaw);s.style.display=Math.abs(a)<1.25?'block':'none';s.style.left=W_/2-a/1.25*W_/2+'px';const d=Math.hypot(p[0]-me.x,p[1]-me.z),t=p[2]+(Math.abs(a)<.22?' '+Math.round(d)+'م':'');if(s.textContent!==t)s.textContent=t;s.style.opacity=clamp(1.3-d/420,.35,1)})}
const ringMat=new THREE.MeshBasicMaterial({color:0xffd97a,transparent:true,opacity:.6,depthWrite:false}),ringM=add(new THREE.RingGeometry(.55,.68,28),ringMat,0,.08,0,scene,false);ringM.rotation.x=-Math.PI/2;
let last=performance.now(),hudT=0,dayT=S.clock||0,hungerT=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!window.PAUSE){tick(dt);perf(dt)}}
// إذا الحاسبة ضعيفة نخفف الدقة والحشيش حتى تبقى اللعبة سلسة
let pT=0,pN=0,lowQ=0;function perf(dt){if(!started||document.hidden||lowQ>1)return;pT+=dt;pN++;if(pT<6)return;if(pN/pT<32){lowQ++;R.setPixelRatio(lowQ>1?.75:1);R.setSize(innerWidth,innerHeight);grassField.thin(lowQ>1?.3:.55);if(lowQ>0){postOff=true;noMirror();NATURE.light?.()}if(lowQ>1){sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}}pT=pN=0}
function tick(dt){
 if(started){movePlayer(dt);
  if(me.atk){stepAtk(me,dt)}if(drawT>=0){drawT+=dt;if(!canAct()||!bowMode)drawT=-1}
  stepJob(dt);stepPorter();stepDeath(dt);
  syncTroops();if(isAuthority)world(dt);else for(const[id,u]of local)if(u.side!==pid){dropView(u);local.delete(id)}
  for(const u of local.values())if(dist(u,me)<150||u.side===pid)think(u,dt);
  stepArrows(dt);if(alive(me)){S.hp=me.hp;if(me.hp<me.max&&S.food>20&&!everyone().some(u=>alive(u)&&hostile(u,me)&&dist(u,me)<15))me.hp=Math.min(me.max,me.hp+dt*1.5)}
  S.food=Math.max(0,S.food-dt*.11);if(S.food<=0&&(hungerT+=dt)>6){hungerT=0;me.hp=Math.max(8,me.hp-4);say('🍞 جوعان! كُل شي')}
  if((dayT+=dt)>360){dayT=0;newDay()}S.clock=dayT;
  if(S.manor){const h=S.manor.b.find(b=>b.t==='hall'&&b.p>=1);if(h&&!SPOTS.some(s=>s.kind==='manor')){const d=doorOf(h);SPOTS.push({x:d.x,z:d.z,r:3.4,kind:'manor',label:'🏛️ ديوان إقطاعيتك'})}}
  near=null;let bd=1e9;for(const s of SPOTS){if(!s.r)continue;const d=dist(s,me);if(d<s.r&&d/s.r<bd){bd=d/s.r;near=s}}
  const pr=$('prompt');pr.style.display=near&&canAct()&&!job?'block':'none';if(near&&pr.dataset.l!==near.label){pr.dataset.l=near.label;pr.innerHTML='<b>E</b>';pr.append(near.label)}
  $('prog').style.display=job?'block':'none';if(job)$('prog').firstChild.style.width=job.t/job.secs*100+'%';
  $('cross').style.display=bowMode&&!uiOpen()?'block':'none';
  const threat=everyone().find(u=>u!==me&&u.atk?.p==='w'&&hostile(u,me)&&dist(u,me)<4&&Math.abs(angle(Math.atan2(me.x-u.x,me.z-u.z)-u.h))<1);
  for(const e of $('dir').children){const d=e.dataset.d,p={U:[0,-70],D:[0,70],L:[-70,0],R:[70,0]}[d];e.style.left=p[0]+'px';e.style.top=p[1]+'px';e.style.opacity=threat&&need(threat.atk.dir)===d?1:(me.atk&&me.atk.dir===d||me.block===d)?.55:0;e.style.filter=threat&&need(threat.atk.dir)===d?'hue-rotate(-40deg) saturate(3) scale(1.3)':''}
  if((hudT-=dt)<0){hudT=.15;hud();if($('map').style.display==='block')drawMap()}
  drawUnit(me,dt);for(const u of local.values())drawUnit(u,dt);for(const u of remote.values())drawUnit(u,dt);civilians(dt);stepManor(dt);stepOtherManors();if(BUILD&&!alive(me))closeBuild();if(dying)deathCam();else if(BUILD)buildCam(dt);else{window.cineFocus=null;camera(dt)}stepBits(dt);stepTrails(dt);compass()}
 else if(window.CINE)window.CINE(dt);
 else{const t=performance.now()/22000+.6;cam.position.set(Math.sin(t)*82,19,Math.cos(t)*82);cam.lookAt(0,5,0);civilians(dt)}
 ringM.visible=!!(started&&near&&near.r<4);if(ringM.visible)ringM.position.set(near.x,HT(near.x,near.z)+.1,near.z);
 if(flags.all){const t=performance.now()/1000;for(const f of flags.all){const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/2.2;p.setZ(i,Math.sin(x*7-t*5)*.16*x)}p.needsUpdate=true}}
 for(const c of CASTLES){const o=ownerOfCastle(c.id);for(const f of flags[c.id])f.material.color.copy(lin(!o?0x26221f:o.side===pid?0xd8a021:0x2b6bd0))}
 const fx=window.cineFocus?.x??(started?me.x:0),fz=window.cineFocus?.z??(started?me.z:0),fy=HT(fx,fz);sun.position.set(fx+48,fy+42,fz+30);sun.target.position.set(fx,fy,fz);
 const night=(Math.cos((dayT/360)*Math.PI*2+Math.PI)+1)/2;const k=started?clamp((night-.62)*2.6,0,1):0; // الليل
 sun.intensity=2.05-k*1.75;hemi.intensity=.55-k*.3;FLORA.fill.value=.14*(1-k*.85);R.toneMappingExposure=1-k*.45;scene.fog.color.set(0xb7c4c9).lerp(NIGHT,k);scene.background.copy(scene.fog.color);skyMat.color.setScalar(1-k*.85);skyDome.position.copy(cam.position);
 seasonStep(dt,night>.62&&started?1:0);grassField.update(BUILD?BUILD.x:cam.position.x,BUILD?BUILD.z:cam.position.z);waterN.offset.x=performance.now()/90000%1;waterN.offset.y=performance.now()/60000%1;
 if(!document.hidden)draw3d()}
// إذا المضيف صغّر اللعبة، العالم يبقى يشتغل عند الباقين
let bg=performance.now();setInterval(()=>{const now=performance.now();if(document.hidden&&started){let left=Math.min(1,(now-bg)/1000);while(left>.01){tick(Math.min(.05,left));left-=.05}last=now}bg=now},200);
$('name').value=S.name;
$('go').onclick=()=>{const n=$('name').value.trim()||S.name||'فارس';S.name=n.slice(0,14);started=true;audio();$('start').style.display='none';
 me.x=S.x??VILLAGES[0].x+2;me.z=S.z??VILLAGES[0].z+9;if(S.x==null){yaw=Math.PI/2*0+Math.PI;say('هلا '+S.name+'. ما عندك لا فلس ولا سلاح. المختار يدلّك على الشغل.')}
 syncMe();me.hp=clamp(S.hp||me.max,20,me.max);syncTroops();hud();save()};
setInterval(()=>{if(started&&alive(me)){S.x=+me.x.toFixed(1);S.z=+me.z.toFixed(1)}save()},3000);
requestAnimationFrame(frame);
