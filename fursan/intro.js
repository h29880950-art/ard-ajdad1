// القائمة الرئيسية والمقدمة السينمائية (ترسم داخل اللعبة) ويه موسيقى
(()=>{
let music=null;
function startMusic(){audio();const out=AC.createGain();out.gain.value=0;out.gain.linearRampToValueAtTime(.9,AC.currentTime+2);out.connect(AC.destination);
 const tone=(f,t,d,v,type='triangle',cut=2400)=>{const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(fl);fl.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)};
 const drum=(t,v)=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(42,t+.25);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(out);o.start(t);o.stop(t+.55)};
 // مقام حجاز على ري
 const H=[293.7,311.1,370,392,440,466.2,523.3,587.3],tune=[0,1,2,3,4,3,2,1,4,5,4,3,2,3,1,0,4,6,7,6,5,4,2,3,4,3,2,1,2,1,0,0];
 let beat=0,next=AC.currentTime+.1;const B=.46;
 const id=setInterval(()=>{while(next<AC.currentTime+.4){const t=next;if(beat%8===0)tone(73.4,t,B*8,.16,'sawtooth',320),tone(110,t,B*8,.07,'sawtooth',420);if([0,3,4,6].includes(beat%8))drum(t,beat%8?.28:.5);if(beat%2)tone(1800,t,.05,.02,'square',6000);if(beat>=8){const n=H[tune[(beat-8)%tune.length]];tone(n,t,B*.95,.13);tone(n*2.003,t,.18,.035)}beat++;next+=B}},100);
 music={stop(){clearInterval(id);out.gain.cancelScheduledValues(AC.currentTime);out.gain.setValueAtTime(out.gain.value,AC.currentTime);out.gain.linearRampToValueAtTime(0,AC.currentTime+1.2);setTimeout(()=>out.disconnect(),1400)}}}

const P=(x,y,z)=>({x,y,z});const mix=(a,b,t)=>P(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);
const FIELD={x:-78,z:6};let actors=[],horse=null,rider=null,T=0,shot=-1,on=false;
const SHOTS=[
 {d:6,a:[P(-120,48,150),P(0,3,20)],b:[P(-40,30,100),P(0,4,0)],text:'بلاد الرافدين…',sub:'أرض بين نهرين، وما تهدأ'},
 {d:5.5,a:[P(30,9,34),P(0,3,-10)],b:[P(8,4.5,26),P(-6,2,-6)],text:'مدن عامرة وأسواق',sub:'بغداد · الموصل · البصرة'},
 {d:8,a:[P(FIELD.x-13,5,FIELD.z+9),P(FIELD.x,1,FIELD.z)],b:[P(FIELD.x+5,2.2,FIELD.z+8),P(FIELD.x,1.2,FIELD.z)],text:'لكن الفتنة شعلت',sub:'والسيف صار هو الحكم',battle:true},
 {d:6,a:[P(FIELD.x+22,1.3,FIELD.z-12),P(FIELD.x+18,2,FIELD.z-18)],b:[P(FIELD.x+15,2.4,FIELD.z-13),P(FIELD.x+18,2,FIELD.z-18)],text:'وإنت؟ لا فلس ولا سيف',sub:'تبدي من الصفر… وتوصل للعرش',knight:true},
 {d:5,a:[P(70,40,80),P(0,8,0)],b:[P(0,26,120),P(0,10,0)],text:'⚔️ فرسان الرافدين',sub:'',title:true}];
function spawn(){const mk=(look,gear,x,z,h,team)=>{const c=makeChar(look);equip(c,{...gear,team});actors.push({c,x,z,h,team,sp:0,atk:null,cd:rand(0,.8),seed:rand(0,9)})};
 for(const side of[-1,1])for(let i=0;i<7;i++){const sword=i%3!==2;mk(side<0?{m:'m05',outfit:'lamellar'}:{m:'m09',outfit:'bandit'},{weapon:sword?'sword':'spear',armor:side<0?'mail':'padded',shield:sword,hat:side<0,hood:side>0},FIELD.x+side*(7+rand(-1,1.5)),FIELD.z+(i-3)*1.5+rand(-.3,.3),side<0?Math.PI/2:-Math.PI/2,side<0?0x8a2a22:0x2a2420)}}
function spawnKnight(){horse=makeHorse('ashhab');horse.g.position.set(FIELD.x+18,HT(FIELD.x+18,FIELD.z-18),FIELD.z-18);horse.g.rotation.y=.7;rider=makeChar(LOOKS[5]);equip(rider,{weapon:'scimitar',armor:'lamellar',shield:true,cape:true,team:0x8a2a22})}
function stepActors(dt){for(const a of actors){const foe=actors.filter(o=>o.team!==a.team).reduce((p,o)=>!p||Math.hypot(o.x-a.x,o.z-a.z)<Math.hypot(p.x-a.x,p.z-a.z)?o:p,null),dx=foe.x-a.x,dz=foe.z-a.z,d=Math.hypot(dx,dz);a.h=Math.atan2(dx,dz);
  if(d>1.7){a.sp=4.2;a.x+=dx/d*a.sp*dt;a.z+=dz/d*a.sp*dt;a.atk=null}else{a.sp=0;if(!a.atk&&(a.cd-=dt)<0){a.atk={dir:'RLU'[Math.random()*3|0],p:'w',t:0};a.cd=rand(.1,.6)}}
  if(a.atk){a.atk.t+=dt/(a.atk.p==='w'?.45:.22);if(a.atk.p==='w'&&a.atk.t>=1){a.atk.p='s';a.atk.t=0;const y=HT(a.x,a.z)+1.3;if(Math.random()<.6){SFX.clang(.5);burst(a.x+dx*.5,y,a.z+dz*.5,'spark',10)}else SFX.hit(.4)}else if(a.atk.p==='s'&&a.atk.t>1.5)a.atk=null}
  if(a.sp&&Math.random()<dt*8)burst(a.x,HT(a.x,a.z)+.1,a.z,'dust',2);a.c.g.position.set(a.x,HT(a.x,a.z),a.z);a.c.g.rotation.y=a.h;animate(a.c,dt,{speed:a.sp,fwd:1,atk:a.atk})}}
function clear(){for(const a of actors)removeChar(a.c);actors=[];if(horse){scene.remove(horse.g);removeChar(rider);horse=rider=null}}
function cine(dt){T+=dt;let t=T,i=0;while(i<SHOTS.length&&t>SHOTS[i].d){t-=SHOTS[i].d;i++}if(i>=SHOTS.length)return end();const s=SHOTS[i],u=t/s.d;
 if(i!==shot){shot=i;const c=$('cap');c.className=s.title?'title':'';c.innerHTML='';el('h1',null,s.text,c);if(s.sub)el('p',null,s.sub,c);c.style.animation='none';c.offsetWidth;c.style.animation='';if(s.title){ring(146,2.5,.2);ring(220,2.5,.12)}}
 const e=u*u*(3-2*u),p=mix(s.a[0],s.b[0],e),l=mix(s.a[1],s.b[1],e),g=HT(p.x,p.z);cam.position.set(p.x,Math.max(p.y+HT(l.x,l.z),g+1),p.z);cam.lookAt(l.x,l.y+HT(l.x,l.z),l.z);window.cineFocus=l;
 $('fade').style.opacity=Math.max(0,1-Math.min(t,s.d-t)/.55);
 if(i>=1&&!actors.length&&i<4)spawn();if(i===2)stepActors(dt);else if(i<2)for(const a of actors){a.c.g.position.set(a.x,HT(a.x,a.z),a.z);a.c.g.rotation.y=a.h;animate(a.c,dt,{speed:0})}
 if(i>=2&&i<4&&!horse)spawnKnight();if(horse){gait(horse,dt,0);const y=HT(horse.g.position.x,horse.g.position.z);horse.g.position.y=y;rider.g.position.set(horse.g.position.x,y+.72,horse.g.position.z);rider.g.rotation.y=horse.g.rotation.y;animate(rider,dt,{ride:.1,atk:{dir:'U',p:'w',t:Math.min(1,u*2.5)}})}
 civilians(dt);stepBits(dt)}
function play(){if(on||started)return;on=true;T=0;shot=-1;startMusic();$('splash').style.display='none';$('start').style.display='none';$('intro').style.display='block';document.body.classList.add('cine');window.CINE=cine}
function end(){if(!on)return;on=false;window.CINE=null;window.cineFocus=null;clear();music?.stop();music=null;$('intro').style.display='none';$('fade').style.opacity=0;document.body.classList.remove('cine');menu()}
function menu(){$('splash').style.display='none';$('start').style.display='flex'}
window.intro={play,end};
// ===== القائمة الرئيسية =====
const has=S.x!=null;$('go').textContent=has?'▶ كمّل اللعب':'⚔️ ابدأ لعبة جديدة';
if(has){$('newgame').style.display='';$('newgame').onclick=()=>{if(confirm('لعبة جديدة؟ تنمسح شخصيتك الحالية بالكامل.')){resetting=true;try{localStorage.removeItem(SAVE)}catch(e){}location.reload()}}}
const lookLabel=()=>$('lookn').textContent=LOOKS[S.look??0].n,pick=d=>{S.look=((S.look??0)+d+LOOKS.length)%LOOKS.length;lookLabel();portrait(LOOKS[S.look],$('lookimg'))};
lookLabel();portrait(LOOKS[S.look??0],$('lookimg'));$('lprev').onclick=()=>pick(-1);$('lnext').onclick=()=>pick(1);
$('replay').onclick=play;$('help').onclick=()=>{const u=$('helplist');u.style.display=u.style.display==='block'?'none':'block'};
$('splash').onclick=play;$('skip').onclick=end;addEventListener('keydown',e=>{if(on&&(e.code==='Escape'||e.code==='Space'||e.code==='Enter')){e.preventDefault();end()}});
if(!window.PEER_OPTS){$('start').style.display='none';$('splash').style.display='flex'}
})();
