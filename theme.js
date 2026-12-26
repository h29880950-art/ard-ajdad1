// تصميم موحد لكل القوائم (أزرق ليلي + ذهبي + زخرفة عراقية)
(()=>{
// نجمة ثمانية متكررة مثل زخرفة البلاط
const star="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='10'%3E%3Cg fill='%23e8b84a'%3E%3Cpath d='M6 2h6v6H6z'/%3E%3Cpath d='M9 .8 13.2 5 9 9.2 4.8 5z'/%3E%3C/g%3E%3Ccircle cx='9' cy='5' r='1.6' fill='%231f9e9a'/%3E%3C/svg%3E\")";
const css=document.createElement('style');css.textContent=`
:root{--bg:linear-gradient(165deg,#172238f7,#0b101cf7);--gold:#e8b84a;--tq:#1f9e9a;--line:#e8b84a3d;--soft:#ffffff0d;--txt:#f6efdc;--mut:#a9b1c3}
html body{font-family:'Segoe UI',Tahoma,system-ui,sans-serif}
html body button{font-family:inherit;border-radius:10px;border:1px solid var(--line);background:linear-gradient(#ffffff17,#ffffff08);color:var(--txt);transition:transform .08s,filter .12s,border-color .12s}
html body button:hover{border-color:var(--gold);filter:brightness(1.18)}html body button:active{transform:scale(.95)}
html body input{font-family:inherit;border-radius:10px!important;border:1px solid var(--line)!important;background:#070b14!important;color:var(--txt)!important;outline:none}html body input:focus{border-color:var(--gold)!important}
html body ::-webkit-scrollbar{width:7px;height:7px}html body ::-webkit-scrollbar-thumb{background:#e8b84a66;border-radius:8px}

/* إطار موحد للنوافذ */
html body #panel,html body #shop>div,html body #intro>div,html body #mm>div{background:var(--bg)!important;color:var(--txt)!important;border:1px solid var(--line)!important;border-radius:18px!important;box-shadow:0 0 0 4px #0b101c99,0 24px 70px #000c!important}
html body #panel::before,html body #shop>div::before,html body #intro>div::before,html body #mm>div::before{content:'';display:block;flex:none;height:10px;margin-bottom:10px;background:${star} center repeat-x;opacity:.9}
html body #panel h3,html body #shopTitle,html body #mm h3{color:var(--gold)!important;font-size:20px;text-align:center;border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:10px}

/* اللوحات: الوظائف، الشرطة، البورصة، العقار... */
html body #panel{text-align:center;padding:12px 16px 16px!important}
html body #panel div{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:7px 0!important;padding:11px 14px!important;background:var(--soft)!important;border:1px solid #ffffff14!important;border-right:3px solid var(--tq)!important;border-radius:12px!important;text-align:right;line-height:1.6}
html body #panel div>button{margin:0!important;padding:7px 16px!important}
html body #panel div:has(>button:only-child){justify-content:center}
html body #panel>button{margin:10px 4px 0!important;padding:10px 30px!important}

/* السوق */
html body #shop{background:#05080fcc!important;backdrop-filter:blur(3px)}
html body #shop>div{padding:12px 16px 16px!important;max-height:94vh}
html body #shopTitle{margin:0}
html body #tabs button{background:var(--soft)!important;border:1px solid #ffffff1c!important;border-radius:20px!important;color:var(--txt)!important;padding:9px 4px}
html body #tabs button.sel{background:linear-gradient(#f3cd6b,#d59f2e)!important;border-color:#f3cd6b!important;color:#241800!important}
html body .it{background:linear-gradient(#ffffff14,#ffffff05)!important;border:1px solid #ffffff1c!important;border-radius:14px!important;transition:transform .12s,border-color .12s}
html body .it:hover{border-color:var(--gold)!important;transform:translateY(-3px)}
html body .it small{color:#6dffa8!important}html body .it em{color:var(--mut)}
html body .it button{background:linear-gradient(#27b08a,#177a62)!important;border-color:#2fc79c!important;border-radius:20px}
html body .it button.off{background:#ffffff0f!important;border-color:#ffffff14!important;color:#7b8296}
html body #shopClose{padding:10px;background:linear-gradient(#b8483a,#8c2d24)!important;border-color:#d66a58!important}

/* شاشة البداية */
html body #intro{background:radial-gradient(circle at 50% 30%,#1b3358aa,#05070ef0)!important}
html body #intro>div{width:min(96vw,720px);max-width:720px!important;max-height:96vh;padding:12px 20px 18px!important;line-height:1.7}
html body #intro img{width:84px!important;border-radius:22px!important;border:2px solid var(--gold);box-shadow:0 8px 24px #000a}
html body #intro h1{color:var(--gold);font-size:34px;margin:2px 0;text-shadow:0 3px 0 #000a}
html body #intro .sub{color:var(--mut);font-size:14px;max-width:520px;margin:0 auto}
html body #intro .keys{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin:10px 0}
html body #intro .keys div{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--soft);border:1px solid #ffffff14;border-radius:10px;padding:4px 10px;font-size:13px}
html body #intro kbd{font:bold 11px monospace;direction:ltr;background:var(--gold);color:#241800;border-radius:5px;padding:1px 7px;box-shadow:0 2px 0 #8a6413;white-space:nowrap}
html body #intro .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin-top:8px}
html body #name{margin:0;padding:10px 16px;width:220px;font-size:15px}
html body #skins{margin:0}html body #skins button{margin:0;border-radius:20px}
html body #skins button.sel{background:var(--tq);border-color:#7ff0e8}
html body #start{font-size:20px;padding:12px 56px;margin:0!important;border-radius:30px;background:linear-gradient(#f6d272,#cd9426);border-color:#ffe39a;color:#241800;box-shadow:0 6px 0 #7a5410,0 10px 24px #0009}
html body #reset{margin:0!important;border-radius:30px;font-size:13px}
html.touch body #intro .keys{display:none}

/* الحقيبة */
html body #inv{background:#05080fcc;backdrop-filter:blur(3px)}
html body #inv .pn{background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:12px;box-shadow:0 18px 50px #000b}
html body #inv .pn::before{content:'';display:block;height:10px;margin-bottom:8px;background:${star} center repeat-x}
html body #inv .h b{color:var(--gold)}html body #inv .wb{border-radius:4px}html body #inv .wb i{background:linear-gradient(90deg,#1f9e9a,#6dffa8);border-radius:4px}
html body #inv .s{border-radius:10px;border-color:#ffffff1a;background:linear-gradient(#ffffff12,#ffffff05)}html body #inv .s:hover{border-color:var(--gold)}
html body #inv .nm{border-radius:0 0 9px 9px;background:#05080fcc}html body #inv .k{background:var(--gold);color:#241800;font-weight:bold}
html body #inv .mid input,html body #inv .mid button{background:var(--bg);border-radius:10px;border:1px solid var(--line)}
html body #ctx{background:var(--bg);border:1px solid var(--gold);border-radius:12px;box-shadow:0 12px 30px #000c}html body #ctx button{background:none;border:0}html body #ctx button:hover{background:#1f9e9a66}
html body #bar button{background:var(--bg)!important;border:1px solid var(--line)!important;border-radius:12px}
html body #bar button[style*="31, 111, 120"]{background:linear-gradient(#1f9e9a,#12635f)!important;border:2px solid var(--gold)!important}

@media(min-width:1001px){html body #inv .g{grid-template-columns:repeat(5,min(90px,calc((100vw - 250px)/10 - 8px)))}}
html body #inv{justify-content:safe center}

/* الخارطة */
html body #bigmap{background:#05080fe0;backdrop-filter:blur(3px)}
html body #bigmap canvas{border:2px solid var(--gold);border-radius:16px;box-shadow:0 20px 60px #000c}
html body #bigmap .l button{background:var(--bg);border:1px solid var(--line);border-radius:20px;text-align:right}
html body #map{border:2px solid var(--gold)!important;border-radius:14px!important;box-shadow:0 6px 18px #0008}

/* لوحات الشاشة */
html body .box:not(#shop>div):not(#intro>div){background:linear-gradient(165deg,#172238e6,#0b101ce6)!important;color:var(--txt)!important;border:1px solid var(--line)!important;border-radius:14px!important;box-shadow:0 6px 18px #0007}
html body #goal{border-right:3px solid var(--gold)!important;font-size:13px}
html body #msg{border-radius:30px!important;border-color:var(--gold)!important;padding:9px 22px}
html body #use div{background:var(--bg);border:1px solid var(--line);border-radius:30px;padding:6px 8px 6px 16px}html body #use div.on{border-color:var(--gold);box-shadow:0 0 16px #e8b84a55}
html body #use b{background:var(--gold);border-radius:50%;width:24px;height:24px;display:grid;place-content:center;padding:0}
html body #acts button{background:var(--bg);border:1px solid var(--gold);border-radius:30px}html body #acts button.off{opacity:.55;border-color:var(--line)}
html body #chat .m{background:#0b101cd9;border-right:3px solid var(--tq);border-radius:8px}
html body #fishbox{background:var(--bg)!important;border:1px solid var(--gold)!important;border-radius:18px!important}

/* القائمة الرئيسية */
html body #tools{display:none!important}
html body #quick{position:fixed;left:8px;top:76px;z-index:3;display:flex;gap:6px;direction:rtl}
html body #quick button{background:var(--bg);width:46px;height:46px;padding:0;font-size:21px;border-radius:14px;box-shadow:0 6px 16px #0007}
html body #quick button.menu{width:auto;padding:0 16px;font-size:15px;border-color:var(--gold);color:var(--gold)}
html body #mm{position:fixed;inset:0;z-index:7;display:none;align-items:center;justify-content:center;padding:12px;background:#05080fb8;backdrop-filter:blur(3px);touch-action:auto}
html body #mm>div{width:min(94vw,520px);max-height:94vh;overflow:auto;padding:12px 16px 16px;direction:rtl}
html body #mm .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:9px}
html body #mm .g button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 4px 9px;border-radius:14px;font-size:13px}
html body #mm .g i{font-style:normal;font-size:30px;line-height:36px}
html body #mm .x{display:block;margin:12px auto 0;padding:9px 34px}
@media(pointer:coarse){html body #quick button{width:40px;height:40px;font-size:18px}html body #quick button.menu{width:auto;font-size:13px;padding:0 10px}}
@media(max-width:600px){html body #items{grid-template-columns:1fr 1fr!important}html body .it{padding:9px!important}html body #shop>div{padding:10px!important}html body #tabs button{font-size:12px}
html body #quick{top:104px}html body #goal{font-size:11px}}
html body #inv .w{padding:0!important;bottom:19px;right:3px}
@media(max-height:620px){html body #intro img{display:none}html body #intro h1{font-size:26px}html body #intro .keys{grid-template-columns:repeat(4,1fr);margin:6px 0}html body #intro .keys div{font-size:12px;padding:2px 8px}html body #intro .sub{font-size:12px}}
`;document.head.append(css);
const make=(t,c,h,p)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;p.append(e);return e};
const touch=matchMedia('(pointer:coarse)').matches;if(touch)document.documentElement.classList.add('touch');

// شاشة البداية بشكل مرتب
{const card=$('intro').firstElementChild,ps=[...card.querySelectorAll('p')];
 ps[0].className='sub';const keys=document.createElement('div');keys.className='keys';
 for(const[n,k]of[['الحركة','WASD'],['النظر','ماوس'],['تفاعل','E'],['ركض','Shift'],['قفز','مسافة'],['القائمة','Tab'],['الحقيبة','I'],['الخارطة','M'],['الحصان','H'],['الشات','T'],['الكلام','V'],['الأغراض','1-5']]){const d=make('div','','',keys);make('span','',n,d);make('kbd','',k,d)}
 ps[1].replaceWith(keys);ps[2]?.remove();
 const a=make('div','row',null,card),b=make('div','row',null,card);a.append($('name'),$('skins'));b.append($('start'),$('reset'))}

// صندوق الصيد
const bars=document.querySelector('body>div>.bars');if(bars)bars.parentElement.id='fishbox';

// القائمة الرئيسية بدل الأزرار المكدسة
const NAME={'⛶':'تكبير الشاشة','📥':'ثبّت اللعبة','🎥':'الكاميرا','👕':'الملابس','🔊':'الصوت','🔇':'الصوت','👋':'سلّم','⚙️':'الأدمن','👮':'الشرطة','🍞':'اشتري أكل','✋':'نزّل السلاح','🐎':'الحصان','💼':'الوظائف','📈':'البورصة','🎙️':'الفويس','💬':'الشات','📋':'قائمة الشغل (F6)'};
const mm=make('div','',null,document.body);mm.id='mm';const card=make('div','',null,mm);make('h3','','☰ القائمة',card);const grid=make('div','g',null,card);
const close=()=>mm.style.display='none';
const key=code=>dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));
function open(){if(!started)return;document.exitPointerLock?.();for(const k in keys)keys[k]=0;grid.replaceChildren();
 const item=(i,n,f)=>{const b=make('button','',null,grid);make('i','',i,b);make('span','',n,b);b.onclick=()=>{close();f()}};
 item('🎒','الحقيبة',()=>key('KeyI'));item('🗺️','الخارطة',()=>key('KeyM'));
 for(const t of $('tools').children)if(t.style.display!=='none'){const i=t.textContent;item(i,NAME[i]||t.title||i,()=>t.click())}
 mm.style.display='flex'}
make('button','x','إغلاق',card).onclick=close;mm.onclick=e=>{if(e.target===mm)close()};
const quick=make('div','',null,document.body);quick.id='quick';quick.style.display='none';
const m=make('button','menu','☰ القائمة',quick);m.onclick=open;
for(const i of['💬','🐎'])make('button','',i,quick).onclick=()=>[...$('tools').children].find(b=>b.textContent===i)?.click();
setInterval(()=>{if(started)quick.style.display='flex'},300);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||!started||!e.isTrusted)return;
 const shown=mm.style.display==='flex';
 if(e.code==='Tab'){e.preventDefault();shown?close():open()}
 else if(shown){e.stopImmediatePropagation();if(e.code==='Escape')close()}},true);
})();
