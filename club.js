// ملهى ليالي بغداد: أضوية، ساحة رقص، DJ، دبچة، وكاونتر
(()=>{
const CX=14,CZ=12,W_=14,D=11,H=3.8;
const hide=[];
const wall=(x,z,w,d,h,c=0x2a1a3e,y=0)=>{const m=box(w,h,d,c,x,y+h/2,z);if(!y)wallBox(x,z,w,d);return m};
const glow=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
const neon=(w,h,d,c,x,y,z)=>{const m=box(w,h,d,0xffffff,x,y,z);m.material=glow(c);m.castShadow=false;return m};
box(W_,.06,D,0x1a1420,CX,.09,CZ);
// الباب جهة السوق (شمال)
for(const s of[-1,1]){wall(CX+s*4.25,CZ-D/2,5.5,.3,H);wall(CX+s*W_/2,CZ,.3,D,H);neon(.1,2.8,.12,0xff2bd6,CX+s*1.5,1.4,CZ-D/2-.18)}
wall(CX,CZ-D/2,3,.3,H-2.8,0x2a1a3e,2.8);neon(3.1,.1,.12,0xff2bd6,CX,2.85,CZ-D/2-.18);
wall(CX,CZ+D/2,W_,.3,1.1);hide.push(wall(CX,CZ+D/2,W_,.3,H-1.1,0x2a1a3e,1.1));
hide.push(box(W_+.6,.3,D+.6,0x140c22,CX,H+.15,CZ));
neon(W_+.7,.08,.08,0x25e6ff,CX,H+.33,CZ-D/2-.32);
sign('🎶 ملهى ليالي بغداد',CX,H+1.2,CZ-D/2-.2).scale.set(6,1.5,1);
// ساحة الرقص
const tiles=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++){const m=neon(.98,.04,.98,0x333333,CX-2.5+i,.15,CZ-1+j);tiles.push(m)}
// كرة الديسكو
const ball_=new THREE.Mesh(new THREE.IcosahedronGeometry(.26,2),new THREE.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:.15,flatShading:true,emissive:0x555566}));ball_.position.set(CX,3.4,CZ+.5);scene.add(ball_);
// الـ DJ والسماعات
box(2.8,1,.8,0x15151c,CX,.5,CZ+4.3);wallBox(CX,CZ+4.3,2.8,.8);neon(2.6,.08,.04,0x25e6ff,CX,.7,CZ+3.88);
for(const s of[-.7,.7]){cyl(.28,.28,.05,0x333338,CX+s,1.04,CZ+4.3,scene,20);cyl(.08,.08,.06,0xd4d4d8,CX+s,1.05,CZ+4.3)}
for(const s of[-1,1]){box(.9,1.9,.7,0x101014,CX+s*2.5,.95,CZ+4.6);wallBox(CX+s*2.5,CZ+4.6,.9,.7);for(const y of[.55,1.35]){const m=cyl(.28,.28,.06,0x3a3a44,CX+s*2.5,y,CZ+4.23,scene,20);m.rotation.x=Math.PI/2}}
// الكاونتر وقناني العصير
box(.8,1.05,4.6,0x4a2a18,CX+4.9,.53,CZ-.4);box(.95,.1,4.8,0x1c1c22,CX+4.9,1.1,CZ-.4);wallBox(CX+4.9,CZ-.4,.8,4.6);neon(.04,.08,4.4,0xff2bd6,CX+4.47,.75,CZ-.4);
for(let i=0;i<14;i++){cyl(.07,.07,.34,[0xd9343a,0xf2a23a,0x3ab06a,0x3a7bd5][i%4],CX+6.6,1.65,CZ-2.4+i*.3)}box(.3,.08,4.4,0x2a2a32,CX+6.65,1.45,CZ-.4);
// طاولات وكراسي
for(const z of[-2.6,.4,3.2]){const x=CX-5.4,t=CZ+z;cyl(.55,.55,.06,0x1c1c22,x,.95,t,scene,24);cyl(.05,.05,.9,0x8a8f96,x,.47,t);wallBox(x,t,.8,.8);for(const s of[-.9,.9]){box(.5,.1,.5,0x6a1b4d,x,.5,t+s);box(.5,.6,.1,0x6a1b4d,x,.82,t+s*1.25)}}
const lights=[[0xff2bd6,-3,0],[0x25e6ff,3,0],[0xffb020,0,3]].map(([c,x,z])=>{const l=new THREE.PointLight(c,1.1,11);l.position.set(CX+x,3.2,CZ+z);scene.add(l);return l});
// شيل العشب اللي طالع من الأرضية
{const m4=new THREE.Matrix4(),v=new THREE.Vector3(),zero=new THREE.Matrix4().makeScale(0,0,0);scene.children.forEach(m=>{if(!m.isInstancedMesh)return;for(let i=0;i<m.count;i++){m.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);if(v.y<1&&Math.abs(v.x-CX)<W_/2+.5&&Math.abs(v.z-CZ)<D/2+.5)m.setMatrixAt(i,zero)}m.instanceMatrix.needsUpdate=true})}
G.rooms.push({x:CX,z:CZ,w:W_,d:D,roof:hide});G.dots.push([CX,CZ,'#c2189b','🎶']);
// ===== الناس =====
const at=(o,x,z,r=0)=>{const p=person(o);p.g.position.set(x,0,z);p.g.rotation.y=r;return p};
const dj=at({n:'شبابي',shirt:0x2b2b30,pants:0x3f5d82,head:'hair'},CX,CZ+5,Math.PI);
const bar=at({n:'أفندي بغدادي',shirt:0xf4f1ea,coat:0x3a3f4b,pants:0x2e323c,head:'sidara'},CX+5.9,CZ-.4,-Math.PI/2);
const crowd=[[{n:'أسود الرافدين',shirt:0x0a7a3d,pants:0xf2f2f2,head:'hair'},-1.8,.2,.6],[{n:'دشداشة بيضة',robe:0xf1eee4,head:'red'},1.7,.5,-.7],[{n:'ملابس شغل',shirt:0x2f5f8a,pants:0x39332c,head:'cap'},.3,2,2.9]]
 .map(([o,x,z,r],i)=>({p:at(o,CX+x,CZ+z,r),r,i}));
// ===== حركات الرقص =====
function dance(p,kind,t){const b=Math.sin(t*Math.PI*4),half=Math.sin(t*Math.PI*2);
 if(kind==='dabke'){ // دبچة: إيد بإيد، ورفسة كل أربع ضربات
  p.arms.forEach((a,i)=>{a.rotation.set(.1,0,(i?1:-1)*(.75+.06*b));p.elbows[i].rotation.x=-.25});
  const kick=Math.floor(t*2)%4===3?Math.abs(half):0;p.legs[1].rotation.x=-kick*.9;p.knees[1].rotation.x=kick*.5;p.legs[0].rotation.x=0;p.knees[0].rotation.x=Math.abs(b)*.25;p.g.position.y=Math.abs(b)*.05}
 else{p.arms.forEach((a,i)=>{const s=i?1:-1,up=(i?half:-half);a.rotation.set(-1.1-up*.55,0,s*(.55+.3*b));p.elbows[i].rotation.x=-1.1+up*.4});
  p.legs.forEach((l,i)=>{l.rotation.x=-Math.max(0,(i?1:-1)*half)*.25;p.knees[i].rotation.x=Math.max(0,(i?1:-1)*half)*.55});p.g.position.y=Math.abs(b)*.06}}
const rest=p=>{p.arms.forEach((a,i)=>{a.rotation.set(0,0,(i?1:-1)*.09);p.elbows[i].rotation.x=-.18});p.legs.forEach((l,i)=>{l.rotation.x=0;p.knees[i].rotation.x=0});p.g.position.y=0};
let mine=null,oldView=0,start={x:0,z:0};
function stop(){if(!mine)return;mine=null;G.X.dance=null;rest(P);if(S.view!==oldView)S.view=oldView}
function go(k){if(G.mounted())return say('انزل من الحصان أول');G.holster?.();if(!mine)oldView=S.view;mine=k;G.X.dance=k;S.view=1;start={x:S.x,z:S.z};say('امشي حتى توگف')}
const beat=()=>performance.now()/1000*(TRACKS[track].bpm/60)/2;
const seen=new Set();
const view0=view;view=(dt,m)=>{view0(dt,m);const t=beat();
 if(mine){if(Math.hypot(S.x-start.x,S.z-start.z)>.35||G.isDown?.()||S.jail>0||G.mounted())stop();else dance(P,mine,t)}
 for(const o of G.others()){const e=others.get(String(o.id));if(!e)continue;if(o.dance&&!o.down){dance(e.p,o.dance,t);seen.add(o.id)}else if(seen.delete(o.id))rest(e.p)}
 if(Math.hypot(S.x-CX,S.z-CZ)>45)return;
 crowd.forEach(c=>{dance(c.p,track===1?'dabke':'dance',t+c.i*(track===1?0:.37));c.p.g.rotation.y=c.r+(track===1?0:Math.sin(t*.8+c.i*2)*.7)});
 dj.arms.forEach((a,i)=>{a.rotation.x=-1+Math.sin(t*6.28+i*3)*.15;dj.elbows[i].rotation.x=-.6});dj.g.position.y=Math.abs(Math.sin(t*6.28))*.03;
 ball_.rotation.y+=dt*.8;const n=Math.floor(t*2);if(n!==last){last=n;tiles.forEach((m,i)=>m.material.color.setHSL(((i*7+n*3)%11)/11,.9,(i+n)%3?.28:.55))}
 lights.forEach((l,i)=>{l.intensity=.7+.8*Math.abs(Math.sin(t*3.14*2+i*2.1));l.position.x=CX+Math.sin(t*1.7+i*2.1)*4})};
let last=-1;
// ===== الموسيقى (تنعزف باللعبة) =====
const TRACKS=[{n:'چوبي عراقي',bpm:128,drum:'D.T..T.kD.T.T.k.',scale:[0,1,4,5,7,8,11,12],mel:[4,4,5,4,3,2,3,4,null,4,5,6,5,4,3,null,2,3,4,3,2,1,2,0,null,0,1,2,1,0,0,null]},
 {n:'دبچة',bpm:112,drum:'D..DT...D.D.T.kk',scale:[0,2,3,5,7,8,10,12],mel:[0,null,2,3,4,null,4,3,2,null,3,2,1,null,0,null,4,null,4,5,6,null,5,4,3,null,4,3,2,1,0,null]},
 {n:'ريمكس سهرة',bpm:124,drum:'D.h.T.h.D.h.T.hk',scale:[0,3,5,7,10,12,15,17],mel:[0,null,null,0,2,null,3,null,0,null,null,4,3,null,2,null,0,null,null,0,5,null,4,null,3,null,2,null,3,2,0,null]}];
let track=0,step=0,next=0,bus=null,filt=null,noiseB=null,off=false;
function hit(t,f0,f1,dur,v,type='sine'){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(bus);o.start(t);o.stop(t+dur)}
function nz(t,f,dur,v){const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;q.type='bandpass';q.frequency.value=f;q.Q.value=1.4;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(q);q.connect(g);g.connect(bus);s.start(t);s.stop(t+dur)}
setInterval(()=>{if(!started||!AC)return;const dx=Math.abs(S.x-CX),dz=Math.abs(S.z-CZ),inside=dx<W_/2&&dz<D/2,d=Math.hypot(Math.max(0,dx-W_/2),Math.max(0,dz-D/2));
 if(!bus){bus=AC.createGain();bus.gain.value=0;filt=AC.createBiquadFilter();filt.type='lowpass';bus.connect(filt);filt.connect(master);noiseB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=noiseB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 const vol=off?0:inside?.32:d<9?.1*(1-d/9):0;bus.gain.setTargetAtTime(vol,AC.currentTime,.25);filt.frequency.setTargetAtTime(inside?12000:420,AC.currentTime,.2);
 if(!vol){next=0;return}const T=TRACKS[track],sl=60/T.bpm/4;if(next<AC.currentTime)next=AC.currentTime+.05;
 while(next<AC.currentTime+.35){const c=T.drum[step%16];
  if(c==='D')hit(next,130,42,.22,.9);if(c==='T'){nz(next,2400,.09,.7);hit(next,420,220,.07,.25)}if(c==='k')nz(next,3600,.05,.4);if(c==='h')nz(next,8000,.04,.25);
  if(step%4===0){if(track===2)hit(next,120,45,.2,.7);hit(next,[55,55,65,49][(step>>4)%4]*2,[55,55,65,49][(step>>4)%4]*2,sl*3,.28,'triangle')}
  if(step%2===0){const m=T.mel[(step/2)%T.mel.length];if(m!=null){const f=294*2**(T.scale[m]/12);hit(next,f,f*.997,sl*1.8,.11,'sawtooth');hit(next,f*1.006,f*1.003,sl*1.8,.07,'square')}}
  next+=sl;step++}},100);
// ===== التفاعل =====
function djMenu(){G.panel('🎧 الـ DJ',[...TRACKS.map((t,i)=>[(i===track&&!off?'▶️ ':'🎵 ')+t.n,[['شغّلها',()=>{track=i;off=false;step=0;G.close();say('🎵 '+t.n)}]]]),['',[[off?'🔊 شغّل الموسيقى':'🔇 طفّي الموسيقى',()=>{off=!off;djMenu()}]]]])}
const DRINKS=[['ماء',500],['لبن',1000],['عصير رمان',1500],['استكان چاي',750]];
function barMenu(){G.panel('🥤 الكاونتر',DRINKS.map(([k,p])=>[k+' · '+fmt(p),[['اطلب',()=>{if(!pay(p))return;if(k==='استكان چاي'){S.warm=100;S.water=Math.min(100,(S.water||0)+10);say('☕ چاي مهيّل، عافيتك')}else{put(k);say('بالحقيبة: '+k)}save();hud(true)}]]]))}
const acts0=actions;actions=()=>{const A=acts0();if(G.isDown?.())return A;const add=(label,fn)=>A.unshift({label,fn,ok:true});
 if(Math.abs(S.x-CX)<W_/2&&Math.abs(S.z-CZ)<D/2){if(mine)add('🛑 وگّف الرقص',stop);else{add('🕺 ادبچ',()=>go('dabke'));add('💃 ارقص',()=>go('dance'))}}
 if(near(CX+4,CZ-.4,1.8))add('🥤 اطلب من الكاونتر',barMenu);if(near(CX,CZ+3.2,1.7))add('🎧 اختار الأغنية',djMenu);return A};
})();
