// نسخة التطبيق: تثبيت + سيرفر واحد يدخله الكل (10 لاعبين) (اتصال مباشر عبر PeerJS)
(()=>{
const me={},players=new Map(),conns=new Map();let peer=null,host=null,isHost=false,listener=()=>{},last=0;
const status=t=>{const e=document.getElementById('roomState');if(e)e.textContent=t};
const show=()=>(window.modPeers?.([...players.values()]),listener([...players].map(([id,presence])=>({id,presence}))));
// سيرفر واحد للكل: أول واحد يفتح اللعبة يصير هو المضيف، والباقين يدخلون عليه
const ID='ardajdad-server-main',MAX=10;let seen=0,timer=0,sent=0;
function relay(){if(!isHost)return;sent=Date.now();const all=[...players];if(me.id)all.push([peer.id,me]);for(const c of conns.values())if(c.open)c.send({all:all.filter(([id])=>id!==c.peer)})}
const room={presence(p){Object.assign(me,JSON.parse(JSON.stringify(p)),window.modExtra);if(isHost)relay();else if(host?.open)host.send({me})},onPeers(f){listener=f;show()}};
window.claude={use:async n=>n==='room'?room:null};
window.netPeer=()=>peer;
function reset(){clearTimeout(timer);const old=peer;peer=host=null;isHost=false;conns.clear();players.clear();old?.destroy();show()}
const opts=()=>window.PEER_OPTS||{};
function retry(msg,ms){reset();status(msg);timer=setTimeout(start,ms??1000+Math.random()*3000)}
function start(){reset();status('دا أتصل بالسيرفر...');isHost=true;const p=peer=new Peer(ID,opts());
 p.on('open',()=>status('متصل بالسيرفر ✅'));
 p.on('error',e=>{if(p!==peer)return;if(e.type==='unavailable-id')join();else retry('ماكو اتصال، دا أعيد المحاولة...',4000)});
 p.on('disconnected',()=>{if(p===peer&&!p.destroyed)p.reconnect()});
 p.on('connection',c=>{c.on('open',()=>{if(p!==peer)return;if(conns.size>=MAX-1){c.send({full:true});setTimeout(()=>c.close(),500);return}conns.set(c.peer,c);
   c.on('data',d=>{if(d&&d.me){players.set(c.peer,d.me);show();if(Date.now()-sent>100)relay()}})});
  c.on('close',()=>{if(conns.delete(c.peer)){players.delete(c.peer);show()}})})}
function join(){reset();const p=peer=new Peer(opts());
 p.on('error',()=>{if(p===peer)retry('دا أعيد المحاولة...')});
 p.on('open',()=>{const h=host=p.connect(ID,{serialization:'json'});seen=Date.now();
  h.on('open',()=>status('متصل بالسيرفر ✅'));
  h.on('data',d=>{if(p!==peer||!d)return;seen=Date.now();if(d.full){retry('السيرفر مليان (10 لاعبين)، دا أنتظر مكان...',10000);return}
   if(Array.isArray(d.all)){players.clear();for(const[id,v]of d.all)players.set(id,v);show()}});
  h.on('close',()=>{if(p===peer)retry('المضيف طلع، دا أعيد الاتصال...')})})}
setInterval(()=>{if(isHost)relay();else if(host&&Date.now()-seen>12000)retry('انقطع الاتصال، دا أعيد...')},2000);
addEventListener('DOMContentLoaded',()=>{const box=document.createElement('div');box.id='roomState';box.style.cssText='color:#1f6f78;font-weight:bold';document.getElementById('start').before(box);start()});
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;const b=document.getElementById('bApp');if(b){b.style.display='';b.onclick=()=>{ask.prompt();b.style.display='none'}}});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
