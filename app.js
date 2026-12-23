// نسخة التطبيق: تثبيت + لعب مع الأصدقاء برمز غرفة (اتصال مباشر عبر PeerJS)
(()=>{
const me={},players=new Map(),conns=new Map();let peer=null,host=null,isHost=false,listener=()=>{},last=0;
const status=t=>{const e=document.getElementById('roomState');if(e)e.textContent=t};
const show=()=>listener([...players].map(([id,presence])=>({id,presence})));
const room={presence(p){Object.assign(me,JSON.parse(JSON.stringify(p)));if(isHost){const all=[...players,[peer.id,me]];for(const c of conns.values())if(c.open)c.send({all:all.filter(([id])=>id!==c.peer)})}else if(host?.open)host.send({me})},onPeers(f){listener=f;show()}};
window.claude={use:async n=>n==='room'?room:null};
function reset(){peer?.destroy();peer=host=null;isHost=false;conns.clear();players.clear();show()}
const opts=()=>window.PEER_OPTS||{};
const ERR={'unavailable-id':'الرمز مستعمل، سوّي غرفة جديدة','peer-unavailable':'ما لگيت غرفة بهذا الرمز','network':'ماكو اتصال بالإنترنت'};
function fail(e){status(ERR[e.type]||'ما صار الاتصال، جرّب مرة ثانية')}
function create(){reset();const code=Array.from({length:4},()=>'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.random()*32|0]).join('');status('دا أسوي الغرفة...');isHost=true;
 peer=new Peer('ardajdad-'+code,opts());peer.on('open',()=>status('رمز غرفتك: '+code+' (دزه لصاحبك)'));peer.on('error',fail);
 peer.on('connection',c=>{if(conns.size>=7){c.on('open',()=>c.close());return}conns.set(c.peer,c);
  c.on('data',d=>{if(d&&d.me){players.set(c.peer,d.me);show()}});c.on('close',()=>{conns.delete(c.peer);players.delete(c.peer);show()})})}
function join(code){code=code.trim().toUpperCase();if(!/^[A-Z0-9]{4}$/.test(code)){status('الرمز أربع خانات');return}reset();status('دا أدخل...');
 peer=new Peer(opts());peer.on('error',fail);peer.on('open',()=>{host=peer.connect('ardajdad-'+code,{serialization:'json'});
  host.on('open',()=>status('دخلت الغرفة '+code+' ✅'));host.on('data',d=>{if(!d||!Array.isArray(d.all))return;players.clear();for(const[id,p]of d.all)players.set(id,p);show()});
  host.on('close',()=>{players.clear();show();status('صاحب الغرفة طلع')})})}
addEventListener('DOMContentLoaded',()=>{
 const box=document.createElement('div');box.innerHTML='<p><b>ويه ربعك:</b></p><button id="mk" type="button">سوي غرفة</button> <input id="code" maxlength="4" placeholder="الرمز" aria-label="رمز الغرفة" style="width:90px;font:16px Tahoma;padding:8px;text-align:center;border:2px solid #a8763e;border-radius:10px;user-select:text;-webkit-user-select:text"> <button id="jn" type="button">دخول</button><div id="roomState" style="color:#1f6f78;font-weight:bold"></div>';
 document.getElementById('start').before(box);
 document.getElementById('mk').onclick=create;document.getElementById('jn').onclick=()=>join(document.getElementById('code').value)});
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=document.getElementById('bApp');if(b){b.style.display='';b.onclick=()=>{ask.prompt();b.style.display='none'}}});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
