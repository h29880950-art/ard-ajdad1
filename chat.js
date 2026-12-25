// الشات: T يفتح، Enter يرسل. الأدمن يمسح ويسد ويعطي ميوت
(()=>{
const css=document.createElement('style');css.textContent=`#chat{position:fixed;left:12px;top:30%;width:min(70vw,320px);z-index:4;direction:rtl;pointer-events:none;font-size:13px;color:#fff}
#chat .log{display:flex;flex-direction:column;gap:3px;max-height:34vh;overflow:hidden;justify-content:flex-end}#chat .m{background:#000a;border-radius:6px;padding:4px 8px;word-break:break-word;align-self:flex-start;transition:opacity .5s}#chat .m b{color:#ffc933;margin-left:6px}
#chat input{display:none;width:100%;margin-top:5px;padding:9px;background:#10141bf2;color:#fff;border:1px solid #ffffff44;border-radius:6px;pointer-events:auto;user-select:text}#chat.open input{display:block}#chat.open .m{opacity:1!important}`;document.head.append(css);
const root=document.createElement('div');root.id='chat';const log=document.createElement('div');log.className='log';const inp=document.createElement('input');inp.maxLength=90;inp.placeholder='اكتب واضغط Enter (Esc للسد)';root.append(log,inp);document.body.append(root);
G.X.chat=[];
const locked=()=>!!G.X.chatLock||G.others().some(o=>o.chatLock);
function show(name,m){const e=document.createElement('div');e.className='m';const b=document.createElement('b');b.textContent=String(name||'لاعب').slice(0,14)+':';e.append(b,document.createTextNode(String(m).slice(0,90)));e.at=Date.now();log.append(e);while(log.children.length>8)log.firstChild.remove()}
function send(){const m=inp.value.trim().slice(0,90);inp.value='';if(!m)return;if(S.muted)return say('🔇 إنت ماخذ ميوت من الأدمن');if(locked()&&!S.adm)return say('🔒 الشات مسدود من الأدمن');
 G.X.chat=[...G.X.chat.slice(-9),{id:pid+Date.now(),m}];show(S.name||'أنا',m)}
function open(){if(!started)return;document.exitPointerLock?.();for(const k in keys)keys[k]=0;root.className='open';inp.focus()}
function close(){root.className='';inp.blur()}
G.chat=open;G.el('button','','💬',$('tools')).onclick=()=>root.className?close():open();
inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){send();close()}else if(e.key==='Escape')close()});inp.addEventListener('keyup',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(e.code==='KeyT'&&e.target.tagName!=='INPUT'&&started){e.preventDefault();open()}});
const seen=new Set(),known=new Set();
setInterval(()=>{for(const o of G.others()){if(!Array.isArray(o.chat))continue;const first=!known.has(o.id);known.add(o.id);
  for(const c of o.chat.slice(-10)){if(!c||typeof c.id!=='string'||seen.has(c.id))continue;seen.add(c.id);if(!first)show(o.name,c.m)}}
 for(const e of log.children)e.style.opacity=Date.now()-e.at>14000?0:1},300);
G.chatCmd=c=>{if(c.t==='chatclear'){log.replaceChildren();G.X.chat=[];say('🧹 الأدمن مسح الشات');return true}
 if(c.t==='mute'){S.muted=!!c.v;save();say(c.v?'🔇 الأدمن عطاك ميوت (شات وصوت)':'🔊 انفك الميوت');return true}
 if(c.t==='chatnote'){show('الإدارة',c.v?'🔒 انسد الشات':'🔓 انفتح الشات');return true}return false};
})();
