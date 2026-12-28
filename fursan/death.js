// الموت: سقطة حسب اتجاه الضربة، السلاح يوگع، بقعة دم، وشاشة موت للاعب
const bloodGeo=new THREE.CircleGeometry(1,24),bloodMat=new THREE.MeshStandardMaterial({color:lin(0x4a0404),roughness:.25,transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const fallen=new Map();
function dieSound(v){if(!AC||v<.15)return;const t=AC.currentTime,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(rand(150,190),t);o.frequency.exponentialRampToValueAtTime(70,t+.6);f.type='bandpass';f.frequency.value=600;f.Q.value=2;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.35*v,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.65);o.connect(f);f.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.7)}
function clearFallen(u){const f=fallen.get(u);if(!f)return;scene.remove(f.g);fallen.delete(u)}
// يتنادى كل إطار لكل مقاتل ميت
function stepFallen(u){if(!u.dead){if(fallen.has(u))clearFallen(u);return 0}
 const t=(performance.now()-u.dead)/1000+(u.deadT||0);let f=fallen.get(u);
 if(!f){f={g:new THREE.Group(),thud:false};fallen.set(u,f);scene.add(f.g);dieSound(near01(u));
  if(u.weapon&&u.weapon!=='fist'){const w=weaponMesh(u.weapon),a=u.h+1.9,x=u.x+Math.sin(a)*.75,z=u.z+Math.cos(a)*.75;w.position.set(x,HT(x,z)+1,z);w.rotation.set(0,rand(0,6),0);f.g.add(w);f.w=w}
  const b=new THREE.Mesh(bloodGeo,bloodMat),d=(u.fall||-1)*1.15,x=u.x+Math.sin(u.h)*d,z=u.z+Math.cos(u.h)*d;b.rotation.x=-Math.PI/2;b.position.set(x,HT(x,z)+.035,z);b.scale.setScalar(.01);b.renderOrder=1;f.g.add(b);f.b=b}
 if(f.w){const q=Math.min(1,t/.55),y=HT(f.w.position.x,f.w.position.z);f.w.position.y=y+.05+(1-q*q)*.95;f.w.rotation.z=q*1.57}
 f.b.scale.setScalar(.01+.62*Math.min(1,Math.max(0,t-1)/5));
 if(!f.thud&&t>.85){f.thud=true;noise(110,.28,.7*near01(u),1.5);if(near01(u)>.3)burst(u.x+Math.sin(u.h)*(u.fall||-1),HT(u.x,u.z)+.15,u.z+Math.cos(u.h)*(u.fall||-1),'dust',8)}
 return t}
function sweepFallen(){const live=new Set([me,...local.values(),...remote.values()]);for(const u of fallen.keys())if(!live.has(u)||!u.dead)clearFallen(u)}
// ===== موت اللاعب =====
let dying=null;
function onMyDeath(){job=null;porter=null;me.horse=null;me.atk=me.block=null;me.useBow=bowMode=false;drawT=-1;closeUI();document.exitPointerLock?.();
 const lost=Math.floor(S.gold*.1);S.gold-=lost;dying={t:0,a:me.h+2.4};
 const who=me.hurtBy==='bandit'?'گطّاع الطرق':me.hurtBy==='guard'?'حرس القلعة':others.get(me.hurtBy)?.name||'';
 const d=$('death');d.style.display='flex';$('dwho').textContent=who?'گتلك '+who:'';$('dlost').textContent=lost?'ضاع منك '+fmt(lost):'';$('dbtn').style.display='none'}
function revive(){if(!dying)return;dying=null;$('death').style.display='none';
 if(me.dead){const c=CITIES.reduce((a,b)=>dist(a,me)<dist(b,me)?a:b);me.x=c.x+2;me.z=c.z+10;me.hp=me.max*.6;me.dead=0;S.food=Math.max(S.food,35);
  for(const u of local.values())if(u.side===pid&&!u.dead){u.x=me.x+rand(-3,3);u.z=me.z+rand(1,5)}say('صحيت في '+c.n+' بعد ما داواك الحكيم');save()}
 const f=$('fade');f.style.transition='none';f.style.opacity=1;f.offsetWidth;f.style.transition='opacity 1.6s';f.style.opacity=0;setTimeout(()=>f.style.transition='',1700)}
function stepDeath(dt){sweepFallen();if(!dying)return;if(!me.dead){revive();return}
 dying.t+=dt;const t=dying.t,left=Math.ceil(9-t);$('dleft').textContent=left>0?'تصحى بعد '+left:'';if(t>3.5)$('dbtn').style.display='';$('death').style.opacity=Math.min(1,Math.max(0,t-.9)/1.2);if(t>=9)revive()}
// الكاميرا تدور ببطء فوگ الجثة
function deathCam(){const t=dying.t,a=dying.a+t*.16,r=2.6+Math.min(2,t*.35),x=me.x+Math.sin(a)*r,z=me.z+Math.cos(a)*r,cx=me.x+Math.sin(me.h)*(me.fall||-1)*.7,cz=me.z+Math.cos(me.h)*(me.fall||-1)*.7;
 cam.position.set(x,Math.max(HT(x,z)+.5,HT(me.x,me.z)+1.2+Math.min(2.6,t*.45)),z);cam.lookAt(cx,HT(cx,cz)+.25,cz);if(cam.fov!==55){cam.fov=55;cam.updateProjectionMatrix()}}
