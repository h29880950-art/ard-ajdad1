// الطبيعة: أربع فصول، مطر الشتا، طيور، ومي النهر العاكس، وأصوات المكان
const SEASONS=[{n:'الربيع',ic:'🌸',ground:[.96,.99,.9],leaf:[.92,1,.82],grass:[.86,.9,.72],wheat:[.62,1,.45],cut:.4},
 {n:'الصيف',ic:'☀️',ground:[1.14,1.04,.82],leaf:[1,1,.9],grass:[1.3,1.12,.7],wheat:[1,1,1],cut:.4},
 {n:'الخريف',ic:'🍂',ground:[1.3,.86,.6],leaf:[2.6,.95,.25],grass:[1.75,1,.5],wheat:[.95,.82,.6],cut:.45},
 {n:'الشتا',ic:'🌧️',ground:[.72,.8,.8],leaf:[1,.72,.5],grass:[.75,.82,.72],wheat:[.55,.5,.38],cut:.68}];
const season=()=>((S.day||1)-1)%4;
let lastSeason=-1,sT=0;
// ===== مطر =====
const RN=mobile?500:1400,rainGeo=new THREE.BufferGeometry(),rainP=new Float32Array(RN*6);for(let i=0;i<RN;i++){const x=rand(-22,22),y=rand(0,18),z=rand(-22,22);rainP.set([x,y,z,x+.04,y-.55,z],i*6)}rainGeo.setAttribute('position',new THREE.BufferAttribute(rainP,3));
const rain=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0xaac4e0,transparent:true,opacity:.45,depthWrite:false}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
// ===== طيور =====
const birds=[];{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.25,-.75,0,-.1,0,0,-.12, 0,0,.25,0,0,-.12,.75,0,-.1],3));const m=new THREE.MeshBasicMaterial({color:0x1c1a18,side:THREE.DoubleSide});
 for(let i=0;i<14;i++){const b=new THREE.Mesh(g,m);b.userData={a:i*.45,r:16+i%5*4,h:17+i%4*2,cx:i<7?0:-90,cz:i<7?20:110,s:.12+i%3*.02};scene.add(b);birds.push(b)}}
// ===== دخان المداخن =====
const smokeTex=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,.7)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const smoke=[];for(let i=0;i<(mobile?24:64);i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeTex,color:0xb9b4ac,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);smoke.push(s)}
let chimNear=[],chimT=0;
function smokeStep(dt){if((chimT-=dt)<0){chimT=1;const c=cam.position;chimNear=CHIM.concat(...[...objs].filter(([b])=>b.p>=1).map(([b,o])=>(o.g.userData.chim||[]).map(q=>{const v=new THREE.Vector3(q.x,q.y,q.z);o.g.localToWorld(v);return v}))).filter(q=>Math.hypot(q.x-c.x,q.z-c.z)<110).sort((a,b)=>(a.x-c.x)**2+(a.z-c.z)**2-(b.x-c.x)**2-(b.z-c.z)**2).slice(0,smoke.length/8)}
 const t=performance.now()/1000;smoke.forEach((s,i)=>{const q=chimNear[i/8|0];s.visible=!!q;if(!q)return;const u=(t*.16+(i%8)/8)%1;s.position.set(q.x+u*u*2.4+Math.sin(t*.8+i)*.15*u,q.y+u*3.6,q.z+u*u*1.1);s.scale.setScalar(.5+u*2.1);s.material.opacity=Math.sin(Math.PI*u)*.34;s.material.color.setScalar(.72*Math.max(.25,sun.intensity/2))})}
const BANK=`float cv(vec2 p){float rd=abs(p.y-${RIVER.z}.)+1.5*sin(p.x*.13)+.8*sin(p.x*.31+2.);return 1.5*(1.-smoothstep(0.,1.,(rd-4.5)/4.5));}`,WLVL=-.22;
water.position.y=WLVL;water.scale.y=(RIVER.w+10)/(RIVER.w+5);
water.material.onBeforeCompile=s=>{s.vertexShader='varying vec2 vP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xz;');
 s.fragmentShader='varying vec2 vP;\n'+BANK+'\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\nfloat dp=cv(vP)-.22;gl_FragColor.a=clamp(dp*1.7+.2,0.,.93)*step(0.,dp);')};
// ===== مي النهر العاكس (من مكتبة three.js) =====
let mirror=null;
function setupWater(){if(mobile||!THREE.Water)return;const n=img('water_n',1,false);mirror=new THREE.Water(new THREE.PlaneGeometry((W+80)*2,RIVER.w+10),{textureWidth:512,textureHeight:512,waterNormals:n,sunDirection:sun.position.clone().normalize(),sunColor:0xfff0d0,waterColor:0x1d4a40,distortionScale:1.1,fog:true});
 const M=mirror.material,a='gl_FragColor = vec4( outgoingLight, alpha );';if(M.fragmentShader.includes(a)){M.transparent=true;M.depthWrite=false;M.fragmentShader=BANK+'\n'+M.fragmentShader.replace(a,`float dp=cv(worldPosition.xz)-.22;
  float fm=smoothstep(.16,.01,dp)*(.5+.5*sin(worldPosition.x*3.1+time*2.2)*sin(worldPosition.z*4.3-time*1.7));
  vec3 wc=mix(outgoingLight*.75+vec3(.05,.08,.045),outgoingLight,smoothstep(.1,.8,dp));
  gl_FragColor=vec4(mix(wc,vec3(.75,.78,.72),fm*.55),clamp(dp*1.6+.22,0.,.94)*step(0.,dp));`)}
 mirror.material.uniforms.size.value=5;mirror.rotation.x=-Math.PI/2;mirror.position.set(0,WLVL,RIVER.z);scene.add(mirror);water.visible=false}
function noMirror(){if(!mirror)return;scene.remove(mirror);mirror=null;water.visible=true}
setupWater();
// ===== أصوات المكان =====
let amb=null,chirp=0,cricket=0,crowd=0;
function loopNoise(type,f,q){const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start(0,Math.random());return{g,fl}}
function tweet(v){const t=AC.currentTime,base=rand(2400,4200);for(let i=0;i<2+(Math.random()*4|0);i++){const o=AC.createOscillator(),g=AC.createGain(),a=t+i*rand(.09,.14);o.frequency.setValueAtTime(base*rand(.85,1.15),a);o.frequency.exponentialRampToValueAtTime(base*rand(1.1,1.5),a+.07);g.gain.setValueAtTime(.001,a);g.gain.exponentialRampToValueAtTime(v,a+.015);g.gain.exponentialRampToValueAtTime(.001,a+.09);o.connect(g);g.connect(AC.destination);o.start(a);o.stop(a+.1)}}
function ambience(dt,night){if(!AC||AC.state!=='running')return;if(!amb)amb={wind:loopNoise('lowpass',420,.7),river:loopNoise('bandpass',900,.6),rain:loopNoise('highpass',2600,.4),crowd:loopNoise('bandpass',480,2.5)};
 const t=performance.now()/1000,winter=season()===3,at=BUILD||me,town=Math.max(0,1-Math.min(...CITIES.map(c=>dist(c,at)),...(S.manor?[dist(S.manor,at)+(S.manor.pop?0:40)]:[]))/45),set=(n,v)=>amb[n].g.gain.setTargetAtTime(v,AC.currentTime,.4);
 set('wind',(winter?.09:.035)*(1+Math.sin(t*.37)*.5+Math.sin(t*.91)*.3)+clamp((HT(at.x,at.z)-5)*.006,0,.05));set('river',Math.max(0,1-Math.abs(at.z-RIVER.z)/32)*.13);set('rain',winter?.075:0);set('crowd',town*(1-night)*.05*(1+Math.sin(t*5.3)*.5*Math.sin(t*1.7)));
 if(!night&&!winter&&town<.6&&(chirp-=dt)<0){chirp=rand(.8,5)/(season()===0?2:1);tweet(rand(.012,.035))}
 if(night&&!winter&&(cricket-=dt)<0){cricket=rand(.5,1.4);for(let i=0;i<4;i++)setTimeout(()=>ring(4300,.035,.012),i*55)}
 if(town>.45&&!night&&(crowd-=dt)<0){crowd=rand(1.5,6);const k=Math.random();if(k<.4){ring(2100,.3,.015);setTimeout(()=>ring(2100,.3,.012),420)}else if(k<.7)noise(rand(350,600),.1,.07,5);else{ring(rand(180,240),.5,.012)}}}
function seasonStep(dt,night){const q=season(),P=SEASONS[q];
 if(q!==lastSeason){const first=lastSeason<0;lastSeason=q;gMat.color.setRGB(...P.ground);FLORA.leaf.color.setRGB(...P.leaf);for(const m of[].concat(FLORA.pine))m.color.setRGB(...(q===3?[.8,.9,.9]:[1,1,1]));for(const m of[].concat(FLORA.grass))m.color.setRGB(...P.grass);FLORA.wheat.color.setRGB(...P.wheat);FLORA.leaf.alphaTest=P.cut;rain.visible=q===3;if(!first&&started)say(P.ic+' دخل '+P.n)}
 const w=q===3?1:0;sun.intensity*=1-w*.55;hemi.intensity*=1+w*.3;if(w){scene.fog.color.lerp(tmpFog.set(0x77828c),.55*(1-night));scene.background.copy(scene.fog.color);skyMat.color.multiplyScalar(.6)}
 scene.fog.density=BUILD?.0014:w?.0065:.0034;
 if(rain.visible){const c=cam.position;rain.position.set(c.x,HT(c.x,c.z),c.z);const p=rainGeo.attributes.position;for(let i=0;i<RN;i++){let y=p.getY(i*2)-dt*16;if(y<.5)y+=18;p.setY(i*2,y);p.setY(i*2+1,y-.55)}p.needsUpdate=true}
 const t=performance.now()/1000;FLORA.wind.value=t;for(const b of birds){const u=b.userData,a=u.a+t*u.s;b.visible=!night&&q!==3;b.position.set(u.cx+Math.cos(a)*u.r,u.h+Math.sin(t*.7+u.a)*1.5,u.cz+Math.sin(a)*u.r);b.rotation.y=-a;b.rotation.z=Math.sin(t*6+u.a*3)*.35;b.scale.x=1-Math.abs(Math.sin(t*6+u.a*3))*.35}
 smokeStep(dt);
 if(mirror){const U=mirror.material.uniforms;U.time.value+=dt*.6;U.sunDirection.value.copy(sun.position).sub(sun.target.position).normalize();U.sunColor.value.setRGB(1,.94,.82).multiplyScalar(sun.intensity/2)}
 ambience(dt,night>.5)}
const tmpFog=new THREE.Color();
