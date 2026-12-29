// الأونلاين: أول واحد يدخل يصير المضيف (يدير قطاع الطرق والحرس)، لحد 10 لاعبين، اتصال مباشر عبر PeerJS
(()=>{
const ID='fursan-rafidain-main',MAX=10,conns=new Map(),states=new Map();let peer=null,host=null,hosting=false,seen=0,timer=0;
const opts=()=>window.PEER_OPTS||{};
const status=t=>$('net').textContent=t+(others.size?' · 👥 '+(others.size+1):'');
let label='دا أتصل...';const st=t=>{label=t;status(t)};
// وحدة ← مصفوفة صغيرة
const pack=u=>[u.id,+u.x.toFixed(2),+u.z.toFixed(2),+u.h.toFixed(2),Math.round(u.hp),Math.round(u.max),u.side,u.kind,u.weapon,u.armor,u.shield?1:0,u.atk?[u.atk.dir,u.atk.p,+u.atk.t.toFixed(2)]:0,u.block||0,u.dead?u.fall||-1:0,+u.speed.toFixed(1),u.horse||0,u.useBow?1:0,u.aim>0||(u===me&&drawT>=0)?1:0,u.faction??null,u.seed,u.castle?.id||0,u.look??null,u===me?me.c?.emote?.k||0:0];
const mine=()=>({manor:S.manor?.b.slice(0,60).map(b=>[b.t,b.x,b.z,b.r,+b.p.toFixed(1)]),name:S.name,war:S.war,own:S.castles,faction:S.faction,u:started?[pack(me),...[...local.values()].filter(u=>dist(u,me)<130||u.side===pid).map(pack)]:[]});
function apply(){const keep=new Set();others.clear();
 for(const[id,s]of states){if(id===pid)continue;others.set(id,{manor:s.manor,name:s.name,war:s.war,own:s.own,faction:s.faction});
  // قلعة وحدة: آخر واحد احتلها هو صاحبها
  for(const c in s.own||{})if(S.castles[c]&&s.own[c]>S.castles[c]){delete S.castles[c];say('⚠️ '+s.name+' أخذ منك قلعة')}
  for(const a of s.u||[]){const[uid,x,z,h,hp,max,side,kind,weapon,armor,shield,atk,block,dead,speed,horse,useBow,aim,faction,seed,cid,look,emote]=a;keep.add(uid);
   let u=remote.get(uid);if(!u){u=newUnit({id:uid,x,z,h,side,kind,seed,owner:id,name:kind==='player'?String(s.name||'لاعب').slice(0,14):null});remote.set(uid,u)}
   Object.assign(u,{owner:id,tx:x,tz:z,th:h,hp,max,weapon:WEAPONS[weapon]?weapon:'fist',armor:ARMORS[armor]?armor:'rags',shield:!!shield,block:block||null,dead:dead?u.dead||performance.now():0,fall:dead<0?-1:1,speed,horse:HORSES[horse]?horse:null,useBow:!!useBow,aim:aim?1:0,faction,look,emote:Object.hasOwn(EMOTES,emote)?emote:null,castle:CASTLES.find(c=>c.id===cid)});
   if(atk){if(!u.atk||u.atk.p!==atk[1]||u.atk.dir!==atk[0])u.atk={dir:atk[0],p:atk[1],t:atk[2]}}else u.atk=null;
   if(u.side===id&&kind==='player'){const lk=JSON.stringify(lookFor(u));if(u.lookKey&&u.lookKey!==lk)dropView(u);u.lookKey=lk}}}
 for(const[uid,u]of remote)if(!keep.has(uid)){dropView(u);remote.delete(uid)}
 status(label)}
(function smooth(){requestAnimationFrame(smooth);for(const u of remote.values()){if(u.tx==null)continue;u.x+=(u.tx-u.x)*.25;u.z+=(u.tz-u.z)*.25;u.h+=Math.atan2(Math.sin(u.th-u.h),Math.cos(u.th-u.h))*.3;if(u.atk)u.atk.t=Math.min(u.atk.p==='w'?1:1.8,u.atk.t+.05)}})();
// أحداث: ضربة، قتل، سهم، شات
function event(e){if(!e)return;
 if(e.k==='hit'){const u=e.uid===pid?me:local.get(e.uid);if(u&&e.from&&Number.isFinite(e.dmg)&&hostile(u,{side:e.from.side}))receive(u,clamp(e.dmg,0,90),e.dir,e.from)}
 if(e.k==='adm')admRemote(e);
 if(e.k==='kill')reward({side:e.side,kind:e.kind});
 if(e.k==='arrow'&&Array.isArray(e.a))shoot(...e.a.map(Number),'x',0,true);
 if(e.k==='say')chatLine(String(e.t).slice(0,100))}
function route(e,from){if(e.to===pid)return event(e);if(e.to){const c=conns.get(e.to);if(c?.open)c.send({ev:e});return}
 if(from!==pid)event(e);for(const[id,c]of conns)if(id!==from&&c.open)c.send({ev:e})}
netSend=e=>{if(hosting)route(e,pid);else if(host?.open)host.send({ev:e});else if(e.to===pid)event(e)};
function relay(){if(!hosting)return;states.set(pid,mine());for(const[id,c]of conns)if(c.open)c.send({all:[...states].filter(([k])=>k!==id)})}
function reset(){clearTimeout(timer);const old=peer;peer=host=null;hosting=false;isAuthority=true;conns.clear();states.clear();old?.destroy();apply()}
function retry(msg,ms){reset();st(msg);timer=setTimeout(start,ms??1000+Math.random()*3000)}
function start(){reset();st('دا أتصل...');const p=peer=new Peer(ID,opts());hosting=true;
 p.on('open',()=>st('🟢 متصل (إنت المضيف)'));
 p.on('error',e=>{if(p!==peer)return;if(e.type==='unavailable-id')join();else retry('🔴 ماكو اتصال (تلعب وحدك)',5000)});
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed)p.reconnect()});
 p.on('connection',c=>{c.on('open',()=>{if(p!==peer)return;if(conns.size>=MAX-1){c.send({full:true});setTimeout(()=>c.close(),500);return}conns.set(c.peer,c);let who=null;
   c.on('data',d=>{if(!d)return;if(d.me&&typeof d.id==='string'&&d.id!==pid){who=d.id;states.set(who,d.me);if(!conns.has(who)){conns.delete(c.peer);conns.set(who,c)}apply()}if(d.ev&&who)route(d.ev,who)});
   c.on('close',()=>{conns.delete(who||c.peer);conns.delete(c.peer);if(who)states.delete(who);apply()})})})}
function join(){reset();isAuthority=false;const p=peer=new Peer(opts());
 p.on('error',()=>{if(p===peer)retry('دا أعيد المحاولة...')});
 p.on('open',()=>{const h=host=p.connect(ID,{serialization:'json'});isAuthority=false;seen=Date.now();
  h.on('open',()=>st('🟢 متصل بالسيرفر'));
  h.on('data',d=>{if(p!==peer||!d)return;seen=Date.now();if(d.full)return retry('🟠 السيرفر مليان',10000);if(d.ev)event(d.ev);if(d.all){states.clear();for(const[k,v]of d.all)states.set(k,v);apply()}});
  h.on('close',()=>{if(p===peer)retry('المضيف طلع، دا أعيد...')})})}
setInterval(()=>{if(hosting)relay();else if(host?.open){host.send({id:pid,me:mine()});if(Date.now()-seen>12000)retry('انقطع الاتصال...')}},100);
start();
// تحديث تلقائي
let ver=null;const check=async()=>{try{const v=(await(await fetch('version.txt',{cache:'no-store'})).text()).trim();if(ver&&v!==ver){say('🔄 نزل تحديث، دا أعيد التشغيل...');setTimeout(()=>location.reload(),2500)}ver=ver||v}catch(e){}};check();setInterval(check,30000);
if('serviceWorker'in navigator&&!window.PEER_OPTS)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
