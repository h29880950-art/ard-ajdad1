// فويس جات: صوت مباشر بين اللاعبين (WebRTC عبر PeerJS)، يعلى ويوطى حسب المسافة
(()=>{
let stream=null,track=null,ptt=false,muted=false,held=false,bound=null,busy=false,level=null;
const calls=new Map(); // peer id -> {call,audio,at}
const peer=()=>window.netPeer?.();
const bar=document.createElement('div');bar.style.cssText='position:fixed;right:8px;top:100px;z-index:3;background:#161419dd;color:#fff;border-radius:10px;padding:6px 10px;font-size:13px;display:none;direction:rtl;max-width:180px';document.body.append(bar);
const drop=id=>{const c=calls.get(id);if(!c)return;calls.delete(id);c.audio.srcObject=null;c.call.close()};
const gate=()=>{if(track)track.enabled=!muted&&!S.muted&&(!ptt||held)};
function hook(call){drop(call.peer);const audio=new Audio();audio.autoplay=true;audio.volume=0;const c={call,audio,at:Date.now(),ok:false};calls.set(call.peer,c);
 call.on('stream',s=>{c.ok=true;audio.srcObject=s;audio.play().catch(()=>{});volumes()});
 const gone=()=>{if(calls.get(call.peer)===c)drop(call.peer)};call.on('close',gone);call.on('error',gone)}
async function start(){if(stream||busy)return;busy=true;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
 catch(e){busy=false;return say('ما گدرت أفتح المايك، وافق على إذن المايكروفون')}
 busy=false;track=stream.getAudioTracks()[0];gate();
 try{audio();const src=AC.createMediaStreamSource(stream.clone()),an=AC.createAnalyser(),buf=new Uint8Array(256);an.fftSize=256;src.connect(an);level=()=>{an.getByteTimeDomainData(buf);return Math.max(...buf.map(v=>Math.abs(v-128)))}}catch(e){}
 say('🎙️ دخلت الفويس');tick()}
function stop(){[...calls.keys()].forEach(drop);stream?.getTracks().forEach(t=>t.stop());stream=track=level=null;G.X.voice=null;G.X.talk=false;bar.style.display='none';say('طلعت من الفويس')}
function volumes(){const L=G.others();for(const[id,c]of calls){const o=L.find(o=>o.voice===id);if(!o){c.audio.volume=0;continue}
  const d=Math.hypot(o.x-S.x,o.z-S.z),radio=S.cop&&o.cop;c.audio.volume=radio?Math.max(.6,d<8?1:.6):d<8?1:d>35?0:(35-d)/27}}
function tick(){const p=peer();if(!stream||!p)return;
 if(p!==bound){bound=p;[...calls.keys()].forEach(drop);p.on('call',c=>{if(!stream)return c.close();c.answer(stream);hook(c)})}
 G.X.voice=p.open?p.id:null;G.X.cop=!!S.cop;
 const there=G.others().filter(o=>typeof o.voice==='string');
 for(const o of there){const c=calls.get(o.voice);if(c&&!c.ok&&Date.now()-c.at>10000)drop(o.voice);
  // واحد بس من الاثنين يتصل حتى ما يصير اتصالين
  if(!calls.has(o.voice)&&p.open&&p.id<o.voice){const call=p.call(o.voice,stream);if(call)hook(call)}}
 for(const id of[...calls.keys()])if(!there.some(o=>o.voice===id)&&Date.now()-calls.get(id).at>5000)drop(id);
 volumes()}
setInterval(tick,1000);
setInterval(()=>{if(!stream)return;gate();const talking=!!track?.enabled&&(level?.()||0)>8;G.X.talk=talking;
 const who=G.others().filter(o=>o.voice&&o.talk&&(calls.get(o.voice)?.audio.volume||0)>0).map(o=>'🔊 '+String(o.name||'لاعب').slice(0,14));
 bar.style.display='block';bar.textContent=[(S.muted?'🔇 ميوت من الأدمن':muted?'🔇 مكتوم':ptt&&!held?'🎙️ اضغط V وتكلم':talking?'🟢 دتتكلم':'🎙️ الفويس شغال'),'بالفويس: '+(calls.size+1),...who].join('\n');bar.style.whiteSpace='pre-line'},200);
function panel(){G.panel('🎙️ الفويس جات',stream?[
  ['اللي يمّك تسمعه عالي، والبعيد ما تسمعه. الشرطة إلهم لاسلكي',[]],
  ['المايك',[[muted?'🔇 مكتوم (افتحه)':'🎙️ مفتوح (اكتمه)',()=>{muted=!muted;gate();panel()}]]],
  ['طريقة الكلام',[[ptt?'✅ اضغط V وتكلم':'اضغط V وتكلم',()=>{ptt=true;gate();panel()}],[ptt?'مايك مفتوح':'✅ مايك مفتوح',()=>{ptt=false;gate();panel()}]]],
  ['',[['❌ اطلع من الفويس',()=>{stop();panel()}]]]
 ]:[['حتى تسولف ويه اللاعبين افتح المايك، ولازم صاحبك هم يفتحه',[]],['',[['🎙️ ادخل الفويس',async()=>{await start();panel()}]]]])}
G.voice=panel;G.el('button','','🎙️',$('tools')).onclick=panel;
const talk=v=>{held=v;gate()};
addEventListener('keydown',e=>{if(e.code==='KeyV'&&e.target.tagName!=='INPUT')talk(true)});addEventListener('keyup',e=>{if(e.code==='KeyV')talk(false)});addEventListener('blur',()=>talk(false));
if(matchMedia('(pointer:coarse)').matches){const b=document.createElement('button');b.textContent='🗣️';b.style.cssText='position:fixed;right:142px;bottom:200px;width:52px;height:52px;border-radius:50%;font-size:20px;padding:0;z-index:3;touch-action:none;display:none';document.body.append(b);
 b.onpointerdown=e=>{e.preventDefault();talk(true);b.style.background='#2e7d55'};b.onpointerup=b.onpointercancel=b.onpointerleave=()=>{talk(false);b.style.background=''};setInterval(()=>b.style.display=stream&&ptt?'block':'none',500)}
})();
