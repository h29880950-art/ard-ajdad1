// مرسى الصيادين + نظام اقتصادي: سوق متغير، ضريبة، تحويل فلوس
(()=>{
// ===== السمچ =====
// [السعر الأساسي، الندرة، قوة السحب، أقل وزن، أعلى وزن، لون]
const FISH={'زوري':[600,35,.6,.2,.8,'#a9b7c4'],'بني':[1500,30,.85,.5,3,'#c9a44c'],'شبوط':[3500,12,1.05,1,6,'#7f9a5a'],'كطان':[6000,5,1.25,2,12,'#5d7f8f'],'بز':[20000,.7,1.55,5,30,'#8a6a9a'],'نعال عتيك':[100,10,.35,.3,.5,'#6b4a33']};
const RARE=['شبوط','كطان','بز'];
for(const[k,[p,,,,,c]]of Object.entries(FISH)){PRICE[k]=p;ICON[k]=k==='نعال عتيك'?'<div style="font-size:40px;line-height:54px">🩴</div>':ico(ell(21,24,17,10,c)+'<path d="M36 24l10-10v20z" fill="'+c+'"/>'+ell(11,21,2.5,2.5,'#111')+'<path d="M18 16q6 8 0 16" stroke="#0004" stroke-width="2" fill="none"/>')}
PRICE['سمچ']=800;

// ===== السوق المتغير =====
const DECAY=8000; // كل 8 ثواني السوق ينسى قطعة وحدة
const left=([n,t]=[0,0])=>Math.max(0,n-(Date.now()-t)/DECAY);
const supply=k=>left((S.mk||{})[k])+G.others().reduce((s,o)=>s+(Array.isArray(o.mk?.[k])?Math.min(200,left(o.mk[k])):0),0);
const hash=k=>[...k].reduce((h,c)=>h*31+c.charCodeAt(0)>>>0,7)%1000;
const wave=(k,t=Date.now())=>1+.15*Math.sin(hash(k)+Math.floor(t/240000)*1.7); // يتغير كل يوم باللعبة وهو نفسه عند الكل
const priceAt=(k,sup)=>Math.round(PRICE[k]*wave(k)*Math.max(.5,1-.012*sup)/50)*50;
const price=k=>priceAt(k,supply(k));
const TAX=.05;
function sell(k,n){n=Math.min(n,S.bag[k]||0);if(n<1)return;let gross=0,sup=supply(k);for(let i=0;i<n;i++)gross+=priceAt(k,sup+i);
 const tax=Math.round(gross*TAX);S.money+=gross-tax;S.taxDue=(S.taxDue||0)+tax;S.mk={...S.mk,[k]:[left((S.mk||{})[k])+n,Date.now()]};G.X.mk=S.mk;take(k,n);say('بعت '+n+' '+k+' بـ '+fmt(gross-tax)+' (ضريبة '+fmt(tax)+')')}
G.price=price;G.sell=sell;
setInterval(()=>{if(!started)return;G.X.mk=S.mk||{};
 if(S.taxDue>0){if(S.rank==='minister'){S.vault=(S.vault||0)+S.taxDue;S.taxDue=0}else{const m=G.others().find(o=>o.rank==='minister');if(m)G.send(m.id,'tax',S.taxDue);S.taxDue=0}save()}},20000);
const trend=k=>{const now=price(k),base=PRICE[k];return now>base*1.04?'<span style="color:#5dff9b">▲ غالي</span>':now<base*.93?'<span style="color:#ff6b6b">▼ رخيص</span>':'<span style="color:#aaa">● عادي</span>'};
const shop0=renderShop;renderShop=()=>{if(tab!=='sell')return shop0();$('items').replaceChildren();[...$('tabs').children].forEach(b=>b.className=b.dataset.t==='sell'?'sel':'');$('shopTitle').textContent='🛒 سوق الأجداد · '+fmt(S.money);
 const L=Object.entries(S.bag).filter(([k,n])=>n>0&&PRICE[k]);for(const[k,n]of L){card(k,k+' × '+n,fmt(price(k))+' للواحد',[['بيع 1',()=>sell(k,1),true],['بيع الكل',()=>sell(k,S.bag[k]),true]]);const e=document.createElement('em');e.innerHTML=trend(k)+'<br>ضريبة البيع 5%';const c=$('items').lastChild;c.insertBefore(e,c.querySelector('button'))}
 if(!L.length)$('items').textContent='ما عندك شي تبيعه. اصطاد سمچ أو احصد زرعك أو لگّط تمر.'};
function bourse(){const rows=['حنطة','طماطة','بامية','بيض','حليب غنم','حليب','تمر','زوري','بني','شبوط','كطان','بز','خبز تنور','قيمر','مرك بامية'].map(k=>[k+' · <b>'+fmt(price(k))+'</b> '+trend(k),[]]);
 G.panel('📈 بورصة السوق',[['كلما انباع الشي أكثر رخص سعره، ويرجع ويا الوقت',[]],...rows,['',[['💸 حوّل فلوس للاعب',transfer],['🔄 تحديث',bourse]]]])}
function transfer(){const L=G.others();G.panel('💸 تحويل فلوس · رصيدك '+fmt(S.money),L.length?L.map(o=>['👤 '+String(o.name||'لاعب').replace(/[<>&]/g,''),[1000,10000,100000].map(v=>[fmt(v),()=>{if(!pay(v))return;G.send(o.id,'money',v);save();hud(true);say('تحولت '+fmt(v));transfer()}])]):[['ماكو لاعبين متصلين هسه',[]]])}
G.bourse=bourse;G.el('button','','📈',$('tools')).onclick=bourse;

// ===== المكان =====
const PX=-50,SX=-45,SZ=-16.2,WOOD=0x8a5a30,DARK=0x5a3216;
box(2.9,.14,7,WOOD,PX,.16,-22.2);for(let z=-18.9;z>-25.6;z-=.45)box(2.95,.03,.06,DARK,PX,.245,z);
for(const x of[-1.4,1.4])for(const z of[-19,-21.2,-23.4,-25.5]){cyl(.11,.13,1,DARK,PX+x,.2,z);cyl(.13,.13,.08,0xd9b04a,PX+x,.74,z)}
for(const x of[-1.4,1.4])box(.05,.05,6.5,0xc9a878,PX+x,.62,-22.25);
sign('🎣 مرسى الصيادين',PX,3.4,-18.6).scale.set(5,1.25,1);for(const x of[-1.8,1.8])cyl(.09,.09,3,DARK,PX+x,1.5,-18.6);
// چرداغ السماچ
for(const x of[-2,2])for(const z of[-1.3,1.3])cyl(.1,.1,2.6,DARK,SX+x,1.3,SZ+z);
box(4.8,.14,3.4,0xc2a25a,SX,2.7,SZ);for(let i=0;i<16;i++)box(.09,.07,3.5,i%2?0xd9b96a:0xa8863e,SX-2.3+i*.31,2.82,SZ);
box(3,.8,.9,WOOD,SX,.4,SZ+.8);box(3.1,.08,1,0xdfe8ee,SX,.84,SZ+.8);wallBox(SX,SZ+.8,3.1,1);
const fishMesh=(c,s,p)=>{const g=new THREE.Group();p.add(g);ell3(.26*s,.09*s,.07*s,c,0,0,0,g);const t=add(new THREE.ConeGeometry(.09*s,.16*s,4),c,-.32*s,0,0,g);t.rotation.z=-Math.PI/2;ball(.016*s,0x111111,.18*s,.02*s,.055*s,g);return g};
Object.values(FISH).slice(0,5).forEach((f,i)=>{const m=fishMesh(new THREE.Color(f[5]).getHex(),1+i*.12,scene);m.position.set(SX-1.2+i*.6,.95,SZ+.8);m.rotation.y=1.4});
const man=person({shirt:0xf1eee4,robe:0xcfc4ac,head:'red'});man.g.position.set(SX,0,SZ-.1);
sign('حجي كاظم السماچ',SX,3.3,SZ+1.4).scale.set(3.4,.85,1);
box(.9,.5,.6,0x3f8fb5,SX+2.7,.25,SZ+.6);box(.8,.06,.5,0xdfe8ee,SX+2.7,.52,SZ+.6);wallBox(SX+2.7,SZ+.6,.9,.6);
// شبچة معلگة وقصب وفانوس
for(const x of[-1.2,1.2])cyl(.07,.07,1.9,DARK,SX-4+x,.95,SZ);for(let i=0;i<=8;i++){box(.015,1.2,.015,0xd8d0b8,SX-5.2+i*.3,1.1,SZ);if(i<6)box(2.4,.015,.015,0xd8d0b8,SX-4,.55+i*.22,SZ)}
for(let i=0;i<150;i++){const x=-68+(i*7.37)%34;if(Math.abs(x-PX)<2.6)continue;const h=.5+(i%5)*.14;cyl(.012,.028,h,i%3?0x7a9a44:0x9aa858,x,h/2,-20.3-(i%4)*.17);if(!(i%4))cyl(.04,.04,.18,0x6b4423,x,h+.05,-20.3-(i%4)*.17)}
const lamp=new THREE.PointLight(0xffd08a,.7,10);lamp.position.set(SX,2.3,SZ);scene.add(lamp);ball(.12,0xffd36b,SX,2.35,SZ+1.3);
function boatModel(){const g=group(),W=0x5e3820;box(1.1,.12,2.6,W,0,.12,0,g);for(const s of[-1,1]){const a=box(.12,.38,2.6,W,s*.58,.3,0,g);a.rotation.z=-s*.22;const n=add(new THREE.ConeGeometry(.6,1,4),W,0,.27,s*1.75,g);n.rotation.set(s*Math.PI/2,Math.PI/4,0);n.scale.z=.35;box(1.1,.07,.3,0xa87a48,0,.34,s*.75,g)}for(const s of[-1,1]){const o=cyl(.025,.025,1.8,0xa87a48,s*.95,.42,0,g);o.rotation.z=s*1.2;box(.3,.03,.14,0xa87a48,s*1.75,.12,0,g)}return g}
[[PX+2.4,-23.5,.15],[PX-2.5,-22.2,-.1]].forEach(([x,z,r])=>{const b=boatModel();b.position.set(x,0,z);b.rotation.y=r});
G.dots.push([PX,-19,'#1f8fb5','🎣']);
// سمچ ينط من الشط
const jumper=fishMesh(0xb8c4cc,1.3,scene);let jt=0,jx=PX;
setInterval(()=>{if(!started)return;if(jt<=0&&Math.random()<.25){jt=1;jx=PX-10+Math.random()*20}},1000);

// ===== المشي على الرصيف وبالبلم =====
let boat=null,rentEnd=0;
const onPier=(x,z)=>Math.abs(x-PX)<1.3&&z>-25.4;
const walk0=walk2;walk2=(dx,dz)=>{if(boat){S.x=Math.max(-68,Math.min(72,S.x+dx));S.z=Math.max(-26.6,Math.min(-21.4,S.z+dz));return}
 if(!G.mounted()){const x=S.x+dx,z=S.z+dz;if(z<-19.5){if(onPier(x,z)){S.x=x;S.z=z}else if(onPier(S.x,z))S.z=z;return}if(S.z<-19.5&&!onPier(x,S.z)){if(z>=-19.5){S.x=x;S.z=z}return}}
 walk0(dx,dz)};
function board(){if(G.mounted())return say('انزل من الحصان أول');if(Date.now()>rentEnd){if(!pay(2000))return;rentEnd=Date.now()+300000}boat=boatModel();S.x=PX+4;S.z=-23.5;say('🛶 البلم إلك 5 دقايق. وسط الشط السمچ أحسن')}
function unboard(msg){if(!boat)return;scene.remove(boat);boat=null;S.x=PX;S.z=-24;say(msg||'رجعت للرصيف')}
const die0=G.die;G.die=why=>{if(boat){scene.remove(boat);boat=null}die0(why)};
const theirs=new Map();
setInterval(()=>{G.X.boat=!!boat},300);
const view0=view;view=(dt,m)=>{view0(dt,m);
 if(boat){boat.position.set(S.x,Math.sin(performance.now()/600)*.03,S.z);if(Math.abs(Math.sin(yaw))>0)boat.rotation.y=Math.PI/2;if(S.view===0)cam.position.y-=.35;else{P.g.position.y-=.34;P.legs.forEach(l=>l.rotation.x=-1.45);P.knees.forEach(k=>k.rotation.x=1.3)}}
 else if(onPier(S.x,S.z)&&S.z<-18.8){if(S.view===0)cam.position.y+=.24;else P.g.position.y+=.24}
 const seen=new Set();for(const o of G.others()){if(!o.boat)continue;seen.add(o.id);let b=theirs.get(o.id);if(!b){b=boatModel();b.rotation.y=Math.PI/2;theirs.set(o.id,b)}b.position.set(o.x,0,o.z)}
 for(const[id,b]of theirs)if(!seen.has(id)){scene.remove(b);theirs.delete(id)}
 if(jt>0){jt-=dt*.9;const p=1-jt;jumper.visible=true;jumper.position.set(jx+p*1.6,Math.sin(p*Math.PI)*1.1-.1,-24.5);jumper.rotation.z=(.5-p)*1.8}else jumper.visible=false};

// ===== لعبة الصيد =====
const ov=document.createElement('div');ov.style.cssText='position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:8;display:none;width:min(92vw,380px);background:#14131aee;color:#fff;border:1px solid #ffffff2e;border-radius:12px;padding:12px;text-align:center;direction:rtl;touch-action:none;user-select:none';
ov.innerHTML='<b></b><div class="bars"><small>السحب</small><div class="t"><i></i></div><small>شد الخيط (لا يوصل للآخر)</small><div class="t"><i></i></div></div><button class="reel" style="width:100%;padding:16px;margin-top:8px;font-size:17px;background:#2e7d55;border-color:#2e7d55">اضغط واستمر (E أو المسافة)</button><button class="quit" style="margin-top:6px;background:#ffffff14;border-color:#ffffff22">اترك</button>';
document.body.append(ov);const css=document.createElement('style');css.textContent='.bars .t{height:12px;background:#ffffff1f;border-radius:6px;overflow:hidden;margin:3px 0}.bars i{display:block;height:100%;width:0}';document.head.append(css);
const title=ov.querySelector('b'),bars=ov.querySelector('.bars'),[bar,ten]=ov.querySelectorAll('i'),reel=ov.querySelector('.reel');
let F=null,hold=false,line=null;
const float=ball(.09,0xd93a2b,0,-9,0);float.visible=false;
reel.onpointerdown=e=>{e.preventDefault();reel.setPointerCapture?.(e.pointerId);press()};reel.onpointerup=reel.onpointercancel=()=>hold=false;ov.querySelector('.quit').onclick=()=>end('لمّيت الخيط');
function press(){hold=true;if(F?.stage==='bite'){F.stage='fight';bars.style.display='block';title.textContent='🐟 علگت! اسحبها';reel.textContent='اضغط حتى تسحب، وارفع إيدك إذا انشد الخيط'}}
addEventListener('keydown',e=>{if(!F)return;if(e.code==='KeyE'||e.code==='Space'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)press()}else if(e.code==='Escape')end('لمّيت الخيط')},true);
addEventListener('keyup',e=>{if(e.code==='KeyE'||e.code==='Space')hold=false},true);
function pick(deep,bait){const L=Object.entries(FISH).map(([k,f])=>[k,f[1]*(RARE.includes(k)?(deep?2.5:1)*(bait?1.6:1):k==='نعال عتيك'&&bait?.4:1)]);let r=Math.random()*L.reduce((s,a)=>s+a[1],0);for(const[k,w]of L)if((r-=w)<=0)return k;return 'زوري'}
function cast(){if(F)return;if(G.mounted())return say('انزل من الحصان أول');S.job='fish';const bait=S.bag['طعم']>0;if(bait)take('طعم');document.exitPointerLock?.();
 F={stage:'wait',x:S.x,z:S.z,kind:pick(!!boat,bait),wait:(bait?2:4)+Math.random()*(bait?4:6),p:25,t:0,surge:0,calm:1.5,last:performance.now()};
 ov.style.display='block';bars.style.display='none';title.textContent=bait?'🪱 رميت الصنارة ويا طعم، استنى النگرة...':'🎣 رميت الصنارة، استنى النگرة... (ويا الطعم أسرع وأحسن)';reel.textContent='استنى...';
 float.visible=true;float.position.set(S.x,.12,boat?S.z-2.2:Math.min(-22.5,S.z-3));tone(600,.2,'sine',.07,150);save();requestAnimationFrame(step)}
function end(msg){F=null;hold=false;ov.style.display='none';float.visible=false;if(msg)say(msg);save();hud(true)}
function step(now){if(!F)return;const f=F,dt=Math.min((now-f.last)/1000,.1);f.last=now;const[,,str,min,max]=FISH[f.kind],rod=S.bag['صنارة محترفة']?1.4:1;
 if(Math.hypot(S.x-f.x,S.z-f.z)>1.5)return end('تحركت وطارت السمچة');
 float.position.y=.12+Math.sin(now/300)*.02;
 if(f.stage==='wait'){if((f.wait-=dt)<=0){f.stage='bite';f.left=1.6;title.textContent='❗ نگرت! اضغط هسه';reel.textContent='اسحب!';tone(900,.12,'square',.08);tone(900,.12,'square',.08,900,.18)}}
 else if(f.stage==='bite'){float.position.y=.02+Math.sin(now/45)*.06;if((f.left-=dt)<=0)return end('راحت السمچة، ما لحگت عليها')}
 else{if(f.surge>0)f.surge-=dt;else if((f.calm-=dt)<=0){f.surge=.7;f.calm=.8+Math.random()*1.8}
  const pull=f.surge>0?2.2:1;if(hold){f.p+=dt*24*rod/Math.sqrt(str);f.t+=dt*26*str*pull/rod}else{f.p-=dt*5*str*pull;f.t-=dt*48}
  f.t=Math.max(0,f.t);title.textContent=f.surge>0?'⚠️ السمچة دتسحب بقوة!':'🐟 علگت! اسحبها';float.position.x=f.x+Math.sin(now/130)*.35*str;
  bar.style.width=Math.max(0,Math.min(100,f.p))+'%';bar.style.background='#4caf7d';ten.style.width=Math.min(100,f.t)+'%';ten.style.background=f.t>70?'#ff5252':f.t>40?'#ffc933':'#7fc8ff';
  if(f.t>=100)return end('💥 انگطع الخيط!');if(f.p<=0)return end('فلتت السمچة');
  if(f.p>=100){const kg=+(min+Math.random()**2*(max-min)).toFixed(1),k=f.kind;put(k);S.xp={...S.xp,fish:((S.xp||{}).fish||0)+1};const rec=S.fishRec?.[k]||0;if(kg>rec)S.fishRec={...S.fishRec,[k]:kg};
   tone(880,.12,'triangle');tone(1320,.25,'triangle',.12,1320,.1);return end(k==='نعال عتيك'?'🩴 طلعتلك نعال عتيك! 😅':'🎉 صدت '+k+' وزنها '+kg+' كيلو'+(kg>rec&&rec?' (رقم قياسي!)':''))}}
 requestAnimationFrame(step)}
function monger(){const owned=Object.keys(FISH).filter(k=>S.bag[k]>0);
 G.panel('🐟 حجي كاظم السماچ · '+fmt(S.money),[
  ...(owned.length?owned.map(k=>[k+' × '+S.bag[k]+' · '+fmt(price(k))+' '+trend(k),[['بيع 1',()=>{sell(k,1);save();hud(true);monger()}],['بيع الكل',()=>{sell(k,S.bag[k]);save();hud(true);monger()}]]]):[['ماكو سمچ بالحقيبة',[]]]),
  ['🪱 طعم (عندك '+(S.bag['طعم']||0)+')',[['10 قطع ('+fmt(1500)+')',()=>{if(pay(1500)){put('طعم',10);save();hud(true);monger()}}]]],
  ['🎣 صنارة محترفة: تسحب أسرع والخيط أقوى',[S.bag['صنارة محترفة']?['✅ عندك',()=>{}]:['اشتري ('+fmt(20000)+')',()=>{if(pay(20000)){put('صنارة محترفة');save();hud(true);monger()}}]]],
  ['',[['📒 دفتر الأرقام القياسية',book]]]])}
function book(){G.panel('📒 دفتر الصياد',Object.keys(FISH).filter(k=>k!=='نعال عتيك').map(k=>[k+' · '+(S.fishRec?.[k]?'أكبر صيدة '+S.fishRec[k]+' كيلو':'بعدك ما صايدها'),[]]))}

const act=actions;actions=()=>{const A=act(),a=(label,fn,ok=true)=>A.unshift({label,fn,ok});if(F)return[];
 if(S.z<-17&&!G.mounted())a('🎣 ارمِ الصنارة'+(S.bag['طعم']?' (طعم '+S.bag['طعم']+')':''),cast);
 if(near(SX,SZ+1.6,2.6))a('🐟 حجي كاظم السماچ',monger);
 if(!boat&&onPier(S.x,S.z)&&S.z<-22.5)a(Date.now()<rentEnd?'🛶 اركب البلم':'🛶 أجّر بلم 5 دقايق ('+fmt(2000)+')',board,Date.now()<rentEnd||S.money>=2000);
 if(boat)a('⚓ ارجع للرصيف',()=>unboard());
 return A};
setInterval(()=>{if(!started)return;if(boat&&Date.now()>rentEnd)unboard('⏳ خلص وكت البلم');if(!boat&&S.z<-19.5&&!onPier(S.x,S.z))S.z=-19},1000);
})();
