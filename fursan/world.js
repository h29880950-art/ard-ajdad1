// العالم: أرض، نهر، مدن، قرى، قلاع، معسكرات
const W=300;
const walls=[];
const wallAt=(x,z,w,d)=>{const o={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2};walls.push(o);return o};
function collide(p,r=.4){for(const w of walls){const cx=clamp(p.x,w.x0,w.x1),cz=clamp(p.z,w.z0,w.z1),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;if(d2>=r*r)continue;
 if(d2>1e-6){const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}else{const a=[p.x-w.x0,w.x1-p.x,p.z-w.z0,w.z1-p.z],m=Math.min(...a),i=a.indexOf(m);if(i===0)p.x=w.x0-r;else if(i===1)p.x=w.x1+r;else if(i===2)p.z=w.z0-r;else p.z=w.z1+r}}
 p.x=clamp(p.x,-W,W);p.z=clamp(p.z,-W,W)}
const CITIES=[{id:'baghdad',n:'بغداد',x:0,z:0,f:0},{id:'mosul',n:'الموصل',x:-90,z:-210,f:1},{id:'basra',n:'البصرة',x:130,z:200,f:2}];
const VILLAGES=[{id:'v1',n:'قرية النخيل',x:-120,z:40},{id:'v2',n:'قرية الطين',x:110,z:-60},{id:'v3',n:'قرية العين',x:-40,z:190},{id:'v4',n:'قرية الجبل',x:100,z:-220}];
const CASTLES=[{id:'c1',n:'قلعة الأخيضر',x:-210,z:-90,guards:8},{id:'c2',n:'قلعة الأسود',x:220,z:-150,guards:11},{id:'c3',n:'قلعة العقاب',x:-200,z:200,guards:14}];
const CAMPS=[{x:-160,z:-20,n:5},{x:170,z:30,n:6},{x:20,z:-140,n:5},{x:40,z:120,n:4},{x:-110,z:-150,n:6},{x:215,z:110,n:7}];
const FOREST={x:-70,z:95},MINE={x:175,z:-245};
const FACTIONS=[{n:'إمارة بغداد',c:0x1f6b45,hex:'#2e9b63',lord:'الأمير حيدر'},{n:'إمارة الموصل',c:0x8c2a2a,hex:'#c24444',lord:'الأمير سنجار'},{n:'إمارة البصرة',c:0x24508c,hex:'#4a82d0',lord:'الأمير مهند'}];
const RIVER={z:72,w:14},BRIDGES=[-120,0,120];
const SPOTS=[]; // أماكن التفاعل {x,z,r,kind,...}
const flags={},trees=[],rocks=[],fields=[],FLORA={wind:{value:0}},CHIM=[];

// ===== التضاريس: تلال بالبرية، ومستوية يم المدن والطرق والنهر =====
const ROADS=[[0,0,0,-60],[0,-60,-90,-130],[-90,-130,-90,-210],[0,-60,100,-60],[100,-60,110,-220],[0,0,-120,0],[-120,0,-120,40],[0,0,0,190],[0,190,-40,190],[0,120,130,200],[-120,40,-120,95],[-120,95,-200,200],[-120,0,-210,-90],[100,-60,220,-150],[110,-60,120,95],[120,95,130,200],[-90,-210,100,-220]];
const FLATS=[...CITIES.map(c=>[c.x,c.z,56]),...CASTLES.map(c=>[c.x,c.z,34]),...VILLAGES.map(c=>[c.x,c.z,30]),...CAMPS.map(c=>[c.x,c.z,13]),[MINE.x,MINE.z,18]];
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function segD(x,z,[a,b,c,d]){const vx=c-a,vz=d-b,t=clamp(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz),0,1);return Math.hypot(x-a-vx*t,z-b-vz*t)}
function rawH(x,z){let m=smooth((Math.abs(z-RIVER.z)-11)/22);for(const[fx,fz,r]of FLATS){m=Math.min(m,smooth((Math.max(Math.abs(x-fx),Math.abs(z-fz))-r)/22));if(!m)break}
 if(m)for(const r of ROADS){m=Math.min(m,.12+.88*smooth((segD(x,z,r)-4)/18))}
 let h=m*(2.6+3.2*Math.sin(x*.041+1.3)*Math.cos(z*.037)+2*Math.sin(x*.017-z*.023)+.7*Math.sin(x*.13)*Math.sin(z*.11));
 const out=Math.max(Math.abs(x),Math.abs(z))-W+6;if(out>0)h+=out*(.34+.13*Math.sin(x*.019+1)*Math.cos(z*.023)+.05*Math.sin((x+z)*.047));return h}
// شبكة ارتفاعات جاهزة حتى الحساب يكون سريع
const GS=4,GE=W+160,GN=Math.round(GE*2/GS),HG=new Float32Array((GN+1)*(GN+1));
for(let j=0;j<=GN;j++)for(let i=0;i<=GN;i++)HG[j*(GN+1)+i]=rawH(-GE+i*GS,-GE+j*GS);
function HT(x,z){const fx=clamp((x+GE)/GS,0,GN-.001),fz=clamp((z+GE)/GS,0,GN-.001),i=fx|0,j=fz|0,u=fx-i,v=fz-j,k=j*(GN+1)+i,a=HG[k],b=HG[k+1],c=HG[k+GN+1],d=HG[k+GN+2];return u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)}
const gMat=new THREE.MeshStandardMaterial({vertexColors:true,map:img('grass'),roughness:1,envMapIntensity:.25});
{const dry=img('dry'),rockT=img('cobble');gMat.onBeforeCompile=s=>{s.uniforms.dryT={value:dry};s.uniforms.rockT={value:rockT};
  s.vertexShader='attribute vec2 blend;varying vec2 vB;varying vec2 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB=blend;vW=position.xz;');
  s.fragmentShader='uniform sampler2D dryT;uniform sampler2D rockT;varying vec2 vB;varying vec2 vW;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec3 gr=mapTexelToLinear(texture2D(map,vW*.21)).rgb*.75+mapTexelToLinear(texture2D(map,vW*.031)).rgb*.45;
   vec3 dr=mapTexelToLinear(texture2D(dryT,vW*.17)).rgb;vec3 rk=mapTexelToLinear(texture2D(rockT,vW*.12)).rgb*.7;
   vec3 gc=mix(gr,dr,clamp(vB.x,0.,1.));gc=mix(gc,rk,clamp(vB.y,0.,1.));gc=mix(vec3(dot(gc,vec3(.3,.59,.11))),gc,.74);diffuseColor.rgb*=gc*vec3(.7,.66,.57);`)}}
{const n=GN,g=new THREE.PlaneGeometry(GE*2,GE*2,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[],bl=[],c=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=HT(x,z);p.setY(i,h);const slope=Math.hypot(HT(x+3,z)-HT(x-3,z),HT(x,z+3)-HT(x,z-3))/6;
  const patch=Math.sin(x*.052+2)*Math.sin(z*.047)+Math.sin(x*.013-z*.017);let dry=smooth((patch-.55)*1.4);for(const[fx,fz,r]of FLATS)dry=Math.max(dry,1-smooth((Math.hypot(x-fx,z-fz)-r*.45)/(r*.45)));
  const rock=Math.max(smooth((slope-.38)*4),smooth((h-22)/14));bl.push(dry,rock);
  c.setHSL(0,0,.93+Math.sin(x*.09)*Math.cos(z*.08)*.07);if(h>40){const s_=smooth((h-40)/16);c.setRGB(1+s_*1.1,1+s_*1.2,1+s_*1.35)}col.push(c.r,c.g,c.b)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('blend',new THREE.Float32BufferAttribute(bl,2));g.computeVertexNormals();
 const m=new THREE.Mesh(g,gMat);m.receiveShadow=true;scene.add(m)}
// الطرق: تنلف على الأرض
function road(x1,z1,x2,z2,w=4.2){const d=Math.hypot(x2-x1,z2-z1),n=Math.ceil(d/3),nx=-(z2-z1)/d,nz=(x2-x1)/d,pos=[],uv=[],col=[],idx=[];
 for(let i=0;i<=n;i++){const t=i/n;for(let k=0;k<4;k++){const s=[-w/2-.6,-w*.3,w*.3,w/2+.6][k],x=x1+(x2-x1)*t+nx*s,z=z1+(z2-z1)*t+nz*s;pos.push(x,HT(x,z)+.045,z);uv.push(s/4,t*d/4);col.push(1,1,1,k===0||k===3?0:1)}}
 for(let i=0;i<n;i++)for(let k=0;k<3;k++){const a=i*4+k,b=a+4;idx.push(a,a+1,b,a+1,b+1,b)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,mat(0xc8ad86,'dirt',{vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));m.receiveShadow=true;scene.add(m)}
ROADS.forEach(r=>road(...r));
// النهر والجسور
const waterN=img('water_n',1,false);waterN.repeat.set(46,3);
const water=add(new THREE.PlaneGeometry(GE*2,RIVER.w+5),new THREE.MeshStandardMaterial({color:lin(0x27474a),normalMap:waterN,normalScale:new THREE.Vector2(.4,.4),roughness:.06,metalness:.65,envMapIntensity:1.3,transparent:true,opacity:.9}),0,.06,RIVER.z,scene,false);water.rotation.x=-Math.PI/2;
{let last=-W-20;for(const bx of[...BRIDGES,W+20+3]){const a=last,b=bx-3;wallAt((a+b)/2,RIVER.z,b-a,RIVER.w-2);last=bx+3}
 for(const bx of BRIDGES){box(6,.14,RIVER.w+5,0xb09878,bx,.1,RIVER.z,scene,'cobble');for(const s of[-3,3]){box(.45,.9,RIVER.w+5,0xc4baa8,bx+s,.55,RIVER.z,scene,'stone');for(const e of[-9.5,-3,3,9.5]){box(.75,1.35,.75,0xc4baa8,bx+s,.68,RIVER.z+e,scene,'stone');add(new THREE.ConeGeometry(.55,.4,4),mat(0x9a9284,'stone'),bx+s,1.55,RIVER.z+e).rotation.y=.785}}}
 for(let i=0;i<340;i++){const x=rand(-W,W),side=i%2?1:-1,z=RIVER.z+side*rand(9,11.5);if(BRIDGES.some(b=>Math.abs(x-b)<5))continue;const r=add(new THREE.DodecahedronGeometry(rand(.2,.7),0),mat(0x8c877c,'cobble',{flatShading:true}),x,.05,z,scene,false);r.rotation.set(rand(0,3),rand(0,3),0);r.scale.y=.55}}
// ===== قطع بناء =====
function crenels(x,y,z,len,long,d,c,tex){for(let i=-len/2+.6;i<len/2;i+=1.7)for(const s of[-1,1])box(long?.85:.45,.75,long?.45:.85,c,long?x+i:x+s*(d/2-.22),y,long?z+s*(d/2-.22):z+i,scene,tex)}
function wallSeg(x,z,w,d,h,c=0xd9d2c2,tex='stone'){box(w,h,d,c,x,h/2,z,scene,tex);wallAt(x,z,w,d);const long=w>d,len=long?w:d,th=long?d:w;
 box(long?w:w+.5,.35,long?d+.5:d,c,x,h+.17,z,scene,tex);box(long?w:w+.3,.7,long?d+.3:d,0xbdb5a4,x,.35,z,scene,tex);crenels(x,h+.72,z,len,long,th+.5,c,tex)}
function tower(x,z,h=8,c=0xd9d2c2){cyl(2.3,2.8,h,c,x,h/2,z,scene,'stone',20);for(let a=0;a<14;a++){const t=a*.449,m=box(.35,.7,.6,0xbdb5a4,x+Math.cos(t)*2.55,h-.35,z+Math.sin(t)*2.55,scene,'stone');m.rotation.y=-t}
 cyl(2.85,2.85,1,c,x,h+.45,z,scene,'stone',20);add(new THREE.ConeGeometry(3.25,3.8,20),mat(0xa06a52,'tiles'),x,h+2.85,z);cyl(.05,.05,1.2,0x3a2a1a,x,h+5.2,z);
 for(const y of[h*.4,h*.72])for(let a=0;a<4;a++){const t=a*1.571+.4,rr=2.8-.5*y/h,m=box(.16,.95,.16,0x0d0b08,x+Math.cos(t)*rr,y,z+Math.sin(t)*rr);m.rotation.y=-t}wallAt(x,z,4.4,4.4)}
function flag(x,z,y,color){cyl(.07,.07,3.2,0x4a3520,x,y+1.6,z,scene,'wood');const g=new THREE.PlaneGeometry(2.4,1.3,10,2);g.translate(1.2,0,0);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:lin(color),map:TEX.cloth,side:THREE.DoubleSide,roughness:.9}));m.position.set(x,y+2.5,z);scene.add(m);(flags.all=flags.all||[]).push(m);return m}
function enclosure(cx,cz,r,h,gates){for(const[side,dx,dz]of[['N',0,-1],['S',0,1],['W',-1,0],['E',1,0]]){const x=cx+dx*r,z=cz+dz*r,horiz=!!dz,open=gates.includes(side)?8:0;
  if(open){const l=r-open/2;for(const s of[-1,1])wallSeg(horiz?x+s*(open/2+l/2):x,horiz?z:z+s*(open/2+l/2),horiz?l:2,horiz?2:l,h);for(const s of[-1,1])tower(horiz?x+s*(open/2+2):x,horiz?z:z+s*(open/2+2),h+3);
   // قوس البوابة
   const sh=new THREE.Shape(),a=open/2,top=h+1;sh.moveTo(-a,3);sh.quadraticCurveTo(-a,h-.6,0,h);sh.quadraticCurveTo(a,h-.6,a,3);sh.lineTo(a,top);sh.lineTo(-a,top);const geo=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false});geo.translate(0,0,-1);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/2,uv.getY(i)/2);
   const arch=add(geo,mat(0xd9d2c2,'stone'),x,0,z);if(!horiz)arch.rotation.y=Math.PI/2;crenels(x,top+.4,z,open,horiz,2.2,0xd9d2c2,'stone')}
  else wallSeg(x,z,horiz?r*2:2,horiz?2:r*2,h)}
 for(const a of[-1,1])for(const b of[-1,1])tower(cx+a*r,cz+b*r,h+2.5)}
// سقف مائل بواجهتين
function roof(x,y,z,w,d,h,tex,c){const L=Math.hypot(d/2+.55,h),a=Math.atan2(h,d/2+.55);for(const s of[-1,1]){const m=add(boxGeo(w+.9,.16,L,1.5),mat(c,tex),x,y+h/2,z+s*(d/4+.28));m.rotation.x=s*a}
 const sh=new THREE.Shape();sh.moveTo(-d/2,0);sh.lineTo(d/2,0);sh.lineTo(0,h*d/(d+1.1));const geo=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:false});const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/2.5,uv.getY(i)/2.5);
 for(const s of[-1,1]){const g=add(geo,mat(0xf2ead8,'plaster'),x+s*w/2-.1,y,z);g.rotation.y=Math.PI/2;box(.22,h*d/(d+1.1),.14,0x3b2716,x+s*(w/2+.02),y+h*.42,z,scene,'wood')}box(w+1,.16,.3,0x3b2716,x,y+h+.05,z,scene,'wood')}
function windowAt(x,y,z,face){box(.85,.95,.1,0x14100c,x,y,z);box(.06,.95,.14,0x4a3018,x,y,z,scene,'wood');box(.85,.06,.14,0x4a3018,x,y,z,scene,'wood');box(1.05,.12,.22,0x4a3018,x,y-.54,z+face*.04,scene,'wood');box(1.05,.12,.18,0x4a3018,x,y+.54,z,scene,'wood');for(const s of[-1,1]){const m=box(.36,.95,.07,0x6e4a2a,x+s*.66,y,z+face*.05,scene,'wood')}}
// بيت بهيكل خشب وسقف قرميد
function house(x,z,w=6,d=5,door=1,kind='mud'){const h=kind==='brick'?4.4:3.2,f=z+door*(d/2+.03),B=0x3b2716;box(w+.15,.7,d+.15,0xbfb8a8,x,.35,z,scene,'stone');box(w,h-.7,d,kind==='brick'?0xd8b49a:0xf4ecd8,x,.7+(h-.7)/2,z,scene,kind==='brick'?'brick':'plaster');
 for(const sx of[-1,1])for(const sz of[-1,1])box(.24,h-.7,.24,B,x+sx*w/2,.7+(h-.7)/2,z+sz*d/2,scene,'wood');
 for(const sz of[-1,1]){const zz=z+sz*(d/2+.02);box(w+.2,.2,.18,B,x,h-.05,zz,scene,'wood');box(w,.14,.14,B,x,.75,zz,scene,'wood');if(kind==='brick')box(w,.2,.2,B,x,2.55,zz,scene,'wood');
  for(const t of[-.28,.28]){box(.16,h-.7,.1,B,x+w*t*(kind==='brick'?.62:.55),.7+(h-.7)/2,zz,scene,'wood')}for(const s of[-1,1]){const br=box(.13,1.5,.08,B,x+s*(w/2-.55),1.45,zz,scene,'wood');br.rotation.z=s*.62}}
 box(1.3,2.25,.12,0x5a3a20,x,1.12,f,scene,'wood');for(const s of[-1,1])box(.18,2.4,.22,B,x+s*.74,1.2,f,scene,'wood');box(1.75,.22,.28,B,x,2.38,f,scene,'wood');box(1.8,.18,.8,0xbfb8a8,x,.09,f+door*.4,scene,'stone');add(new THREE.SphereGeometry(.05,8,6),mat(0x2a2a2a,null,{metalness:.8,roughness:.4}),x+.42,1.1,f+door*.09);
 for(const s of[-1,1])windowAt(x+s*(w/2-1.15),1.75,f,door);if(kind==='brick')for(const t of[-1,0,1])windowAt(x+t*(w/2-1.2),3.45,f,door);
 roof(x,h,z,w,d,d*.42,'tiles',0xc08a6a);CHIM.push({x:x+w*.28,y:h+d*.3+1.2,z:z-d*.12});box(.7,2,.7,0xa89c8a,x+w*.28,h+d*.3,z-d*.12,scene,'stone');box(.85,.18,.85,0x8a8072,x+w*.28,h+d*.3+1.05,z-d*.12,scene,'stone');wallAt(x,z,w,d)}
// كوخ فلاحين بسقف قش
function hut(x,z){const w=4.4,d=3.6,h=2.3;box(w,.4,d,0xa8a090,x,.2,z,scene,'stone');box(w-.1,h,d-.1,0x9a7a56,x,h/2+.2,z,scene,'wood');for(const sx of[-1,1])for(const sz of[-1,1])box(.22,h+.2,.22,0x3b2716,x+sx*(w/2-.05),h/2+.1,z+sz*(d/2-.05),scene,'wood');
 roof(x,h+.2,z,w,d,1.9,'thatch',0xd8c090);box(1,1.85,.1,0x2e1e10,x,1.1,z+d/2,scene,'wood');windowAt(x+1.35,1.5,z+d/2,1);wallAt(x,z,w,d);
 for(let i=0;i<4;i++){const l=cyl(.13,.13,1.1,0x6b4a2a,x-w/2-.45,.14+(i>2?.24:0),z-.6+(i%3)*.28+(i>2?.14:0),scene,'bark',8);l.rotation.z=Math.PI/2}cyl(.34,.3,.8,0x8a6a44,x+w/2+.45,.4,z+1,scene,'wood',14)}
function stall(x,z,color,face=1){for(const a of[-1.5,1.5])for(const b of[-.9,.9])cyl(.07,.08,2.5,0x5a3a20,x+a,1.25,z+b,scene,'wood',8);const g=new THREE.PlaneGeometry(3.7,2.6,6,6);g.rotateX(-Math.PI/2);{const q=g.attributes.position;for(let k=0;k<q.count;k++){const u=q.getX(k)/1.85,v=q.getZ(k)/1.3;q.setY(k,-.14*(1-u*u)*(1-v*v)-.02*Math.abs(Math.sin(u*9))*(v*face>.9?5:0))}g.computeVertexNormals()}
 const aw=add(g,mat(color,'cloth',{side:THREE.DoubleSide}),x,2.55,z);aw.rotation.x=face*.2;for(const a of[-1.5,1.5])cyl(.05,.05,2.3,0x5a3a20,x+a,2.5,z,scene,'wood',8).rotation.x=Math.PI/2+face*.2;
 box(3.1,.95,.9,0x8a6440,x,.48,z+face*.7,scene,'wood');box(3.3,.1,1.05,0x5a3a20,x,1,z+face*.7,scene,'wood');for(let i=0;i<22;i++){const c=[0xa82a1a,0xc88a20,0x5a7a2a,0x6a3414][(i/6|0)%4];add(new THREE.SphereGeometry(.1,8,6),mat(c,null,{roughness:.6}),x-1.3+(i%6)*.2+(i/6|0)*.55,1.13+((i*7)%3)*.02,z+face*(.55+(i%2)*.22))}
 for(const[dx,dz]of[[1.95,0],[2.15,.8]]){cyl(.34,.34,.8,0x8a6440,x+dx,.4,z+dz,scene,'wood',14);for(const y of[.15,.65])cyl(.36,.36,.06,0x2a2a2a,x+dx,y,z+dz,scene,null,14)}for(let i=0;i<3;i++){const sk=add(new THREE.SphereGeometry(.35,10,8),mat(0xb89a68,'cloth'),x-2+i*.1,.28+(i>1?.35:0),z-.4+i*.45*(i<2?1:.5));sk.scale.set(1,.85,1)}wallAt(x,z+face*.7,3,.9)}
function palm(x,z,s=1){trees.push({x,z,h:3.2*s,pine:false})}
function tree(x,z,s=1,pine=Math.random()<.5){trees.push({x,z,h:(pine?2:2.6)*s,pine});wallAt(x,z,.6,.6)}
function well(x,z){cyl(1.1,1.1,.9,0xb8a888,x,.45,z,scene,'stone',18);cyl(.85,.85,.06,0x23505a,x,.92,z);for(const s of[-1,1])cyl(.09,.09,2.4,0x5a3a20,x+s,1.2,z);box(2.4,.14,.14,0x5a3a20,x,2.4,z,scene,'wood');wallAt(x,z,2,2);SPOTS.push({x,z,r:2.6,kind:'well'})}
const vendor=(x,z,h,look,female)=>SPOTS.push({x,z,r:0,kind:'npc',h,look,female});
const spot=(x,z,kind,label,data={})=>SPOTS.push({x,z,r:2.8,kind,label,...data});

// ===== المدن =====
for(const c of CITIES){const{x,z}=c,F=FACTIONS[c.f],r=38;enclosure(x,z,r,6,['N','S','E','W']);
 const pl=add(new THREE.PlaneGeometry(r*2-2,r*2-2),mat(0xb8ae9c,'cobble',{polygonOffset:true,polygonOffsetFactor:-1}),x,.02,z,scene,false);pl.rotation.x=-Math.PI/2;{const u=pl.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*18,u.getY(i)*18)}
 // القصر
 box(16,7,9,0xd9d2c2,x,3.5,z-29,scene,'stone');wallAt(x,z-29,16,9);roof(x,7,z-29,16,9,4,'tiles',0x9a5a48);for(const s of[-9.5,9.5])tower(x+s,z-27,10);for(let i=-6;i<=6;i+=3)for(const y of[2.2,5])if(Math.abs(i)>1||y>3)windowAt(x+i,y,z-24.45,1);
 box(2.6,4,.2,0x6a4426,x,2,z-24.4,scene,'wood');for(const s of[-5,5])flag(x+s,z-24,4,F.c);
 spot(x,z-22,'lord','🏛️ ديوان '+F.lord,{city:c});vendor(x+1.8,z-23,0,'lord');
 // السوق
 stall(x-12,z-8,0xc0392b);stall(x-12,z+2,0x2e7d5b);stall(x-12,z+12,0xd4a017);
 spot(x-12,z-5.5,'market','🧺 سوق البضائع',{city:c});vendor(x-12,z-8,0,'trader');vendor(x-12,z+2,0,'woman',true);
 spot(x-12,z+4.5,'food','🍞 الخباز');spot(x-12,z+14.5,'clothier','🧵 البزاز (ملابس)');vendor(x-12,z+12,0,'trader');
 // الحداد
 stall(x+13,z-10,0x4a4a52);box(1.1,.9,1.1,0x3a3a40,x+15.5,.45,z-7);box(.9,.3,.4,0x55565e,x+15.5,1.05,z-7);const fire=add(new THREE.BoxGeometry(.8,.2,.8),new THREE.MeshBasicMaterial({color:0xff6a1a}),x+17,1,z-10);cyl(.8,.9,.9,0x8a7a66,x+17,.45,z-10,scene,'stone');wallAt(x+16.5,z-9,2.5,3);
 spot(x+13,z-7.5,'smith','⚒️ الحداد (سلاح ودروع)');vendor(x+13,z-10,0,'smith');
 // المقهى/الخان
 house(x+22,z+8,11,8,1,'brick');spot(x+22,z+14,'tavern','🍵 الخان (تأجير مقاتلين وأكل)',{city:c});vendor(x+24,z+13,0,'trader');for(const s of[-3,3]){cyl(.6,.6,.08,0x8a6a44,x+22+s*1.4,.8,z+16,scene,'wood');cyl(.07,.07,.8,0x5a3a20,x+22+s*1.4,.4,z+16)}
 // الاسطبل
 for(const s of[0,4,8])box(.15,2.6,5,0x7a5a38,x+12+s,1.3,z+27,scene,'wood');box(9,.2,6,0xffffff,x+16,2.8,z+27,scene,'thatch');wallAt(x+16,z+29.5,9,.4);for(const s of[2,6])box(1.4,.8,1,0xffffff,x+12+s,.4,z+28.6,scene,'thatch');
 spot(x+16,z+22.5,'stable','🐎 الاسطبل',{px:x+14,pz:z+26.5});
 // بيوت
 for(const[a,b,w]of[[-27,-24,8],[-27,-12,7],[-28,4,8],[-27,18,7],[-26,29,9],[-13,28,7],[28,-24,8],[27,-12,6],[29,-2,6],[-15,-27,6],[16,-27,6]])house(x+a,z+b,w,6,b<0?1:-1,(a+b)%2?'mud':'brick');
 well(x+2,z+6);for(const[a,b]of[[-6,-18],[6,-18],[-6,18],[6,18],[-19,-19],[19,19],[-20,22],[32,24],[31,-32],[-32,-31]])palm(x+a,z+b);
 }
// ===== القرى =====
for(const v of VILLAGES){const{x,z}=v;for(const[a,b]of[[-14,-10],[-5,-15],[9,-13],[16,-2],[-17,5]])hut(x+a,z+b);house(x-2,z-4,8,6,1);
 spot(x-2,z+1.5,'elder','👳 المختار',{village:v});vendor(x-3.5,z,0,'elder');stall(x+9,z+3,0x2e7d5b);spot(x+9,z+5.5,'market','🧺 دكان القرية',{city:v});vendor(x+9,z+3,0,'woman',true);well(x-9,z+4);
 // مزرعة حنطة
 for(let i=0;i<9;i++)for(let j=0;j<5;j++)fields.push({x:x-9+i*1.6,z:z+12+j*1.6});spot(x-2,z+15,'harvest','🌾 احصد الحنطة');SPOTS[SPOTS.length-1].r=8;
 for(const[a,b]of[[-20,-18],[20,-14],[22,14],[-21,18],[2,-22]])palm(x+a,z+b)}
// ===== القلاع =====
for(const c of CASTLES){const{x,z}=c;enclosure(x,z,22,7.5,['S']);box(12,10,8,0xcfc8b8,x,5,z-15,scene,'stone');box(12.8,.5,8.8,0xbdb5a4,x,10.2,z-15,scene,'stone');wallAt(x,z-15,12,8);crenels(x,10.8,z-15,12.8,true,8.8,0xcfc8b8,'stone');for(const s of[-1,1]){tower(x+s*6,z-18,11)}for(const s of[-3,3])for(const y of[5.5,8])box(.25,1.1,.1,0x0d0b08,x+s,y,z-10.95);box(2.4,3.6,.2,0x4a3018,x,1.8,z-10.9,scene,'wood');
 flags[c.id]=[flag(x-4,z-12,9,0x222222),flag(x+4,z-12,9,0x222222),flag(x,z+2,0,0x222222)];spot(x,z+2,'throne','🚩 '+c.n,{castle:c});}
// ===== معسكرات =====
for(const c of CAMPS){for(const[a,b]of[[-5,-3],[5,-2],[0,-7]]){const t=add(new THREE.ConeGeometry(2.3,2.8,9),mat(0x8a7458,'cloth',{flatShading:true}),c.x+a,1.4,c.z+b);t.rotation.y=a;wallAt(c.x+a,c.z+b,2.6,2.6)}
 for(let a=0;a<7;a++)add(new THREE.DodecahedronGeometry(.25),mat(0x7a7064),c.x+Math.cos(a)*.8,.15,c.z+Math.sin(a)*.8);add(new THREE.ConeGeometry(.4,.9,7),new THREE.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.9}),c.x,.5,c.z,scene,false)}
// ===== غابة ومنجم =====
for(let i=0;i<55;i++){const a=Math.random()*7,r=4+Math.sqrt(Math.random())*30;tree(FOREST.x+Math.cos(a)*r,FOREST.z+Math.sin(a)*r,.9+Math.random()*.6)}
spot(FOREST.x,FOREST.z,'chop','🪓 اگطع حطب');SPOTS[SPOTS.length-1].r=30;
for(let i=0;i<14;i++){const a=i*.45+2.4,r=9+Math.random()*3,s=2.4+Math.random()*2.4,x=MINE.x+Math.cos(a)*r,z=MINE.z+Math.sin(a)*r,m=add(new THREE.DodecahedronGeometry(s),mat(0x8a7a6a,'stone',{flatShading:true}),x,s*.5,z);m.rotation.set(i,i*2,0);wallAt(x,z,s*1.5,s*1.5)}
for(let i=0;i<12;i++)add(new THREE.DodecahedronGeometry(.35),mat(0x7a4a32,null,{metalness:.6,roughness:.45}),MINE.x+rand(-4,4),.2,MINE.z+rand(-4,4));
spot(MINE.x,MINE.z,'mine','⛏️ اكسر الحديد');SPOTS[SPOTS.length-1].r=7;

// ===== غابات وحشيش وورود (بالجملة) =====
{const clear=(x,z,pad=0)=>Math.abs(z-RIVER.z)>11&&!CITIES.some(c=>Math.abs(x-c.x)<46+pad&&Math.abs(z-c.z)<46+pad)&&!CASTLES.some(c=>Math.abs(x-c.x)<28+pad&&Math.abs(z-c.z)<28+pad)&&!VILLAGES.some(c=>Math.abs(x-c.x)<23+pad&&Math.abs(z-c.z)<23+pad)&&!CAMPS.some(c=>Math.hypot(x-c.x,z-c.z)<11)&&Math.hypot(x-MINE.x,z-MINE.z)>14&&!ROADS.some(r=>segD(x,z,r)<3.6);
 for(let k=0;k<46;k++){const cx=rand(-W,W),cz=rand(-W,W),pine=HT(cx,cz)>3||Math.random()<.35;for(let i=0;i<16;i++){const x=cx+rand(-15,15),z=cz+rand(-15,15);if(clear(x,z,3))tree(x,z,rand(.85,1.5),pine)}}
 const decor=[];for(let i=0;i<900;i++){const a=Math.random()*7,r=W+rand(2,90),x=clamp(Math.cos(a)*r*1.3,-W-90,W+90),z=clamp(Math.sin(a)*r*1.3,-W-90,W+90);if(Math.max(Math.abs(x),Math.abs(z))>W&&HT(x,z)<46)decor.push({x,z,h:rand(2,3.5),pine:true})}
 const all=[...trees,...decor],oaks=all.filter(t=>!t.pine),pines=all.filter(t=>t.pine);
 const O=new THREE.Object3D(),CL=new THREE.Color();const inst=(geo,m,list,set,shadow=true,depth)=>{if(!list.length)return;const I=new THREE.InstancedMesh(geo,m,list.length);list.forEach((t,i)=>{O.position.set(0,0,0);O.rotation.set(0,0,0,'XYZ');O.scale.set(1,1,1);const c=set(t,i);O.updateMatrix();I.setMatrixAt(i,O.matrix);if(c)I.setColorAt(i,CL.setHSL(...c))});I.castShadow=shadow;I.receiveShadow=true;if(depth)I.customDepthMaterial=depth;scene.add(I);return I};
 const sway=m=>{m.onBeforeCompile=s=>{s.uniforms.wind=FLORA.wind;s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph=instanceMatrix[3][0]*.31+instanceMatrix[3][2]*.23;transformed.x+=sin(wind*1.6+ph)*.055*uv.y;transformed.z+=cos(wind*1.1+ph)*.03*uv.y;\n#endif')};return m};
 const card=(map,cut)=>[sway(new THREE.MeshStandardMaterial({map,alphaTest:cut,side:THREE.DoubleSide,roughness:.85,envMapIntensity:.4})),new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:cut})];
 const trunk=mat(0x8a7a68,'bark');
 inst(new THREE.CylinderGeometry(.14,.34,1,8),trunk,oaks,t=>{O.position.set(t.x,HT(t.x,t.z)+t.h*.6,t.z);O.scale.set(t.h/2.6,t.h*1.25,t.h/2.6)});
 inst(new THREE.CylinderGeometry(.06,.3,1,8),trunk,pines,t=>{O.position.set(t.x,HT(t.x,t.z)+t.h*1.3,t.z);O.scale.set(1,t.h*2.6,1)});
 const leaf=img('leaf',1,true,'png'),[lm,ld]=card(leaf,.4),lv=[];FLORA.leaf=lm;const leafGeo=new THREE.PlaneGeometry(1,1);
 oaks.forEach(t=>{const y=HT(t.x,t.z),n=Math.max(Math.abs(t.x),Math.abs(t.z))>W?5:13;for(let k=0;k<n;k++){const a=k*2.4+t.x,u=k/n,r=(1-Math.abs(u-.45))*t.h*.55;lv.push({x:t.x+Math.cos(a)*r*(.4+(k%3)*.3),y:y+t.h*(.75+u*.9),z:t.z+Math.sin(a)*r*(.4+(k%3)*.3),s:t.h*rand(.8,1.15),a})}});
 inst(leafGeo,lm,lv,l=>{O.position.set(l.x,l.y,l.z);O.scale.setScalar(l.s);O.rotation.set(rand(-.3,.3),l.a*1.7,rand(-.35,.35),'YXZ');return[.22+Math.random()*.06,.25,.72+Math.random()*.25]},true,ld);
 // صنوبر: صورة شجرة كاملة بأغصان متهدلة على ألواح متقاطعة
 const needle=canvasTex(256,512,g=>{g.lineCap='round';g.strokeStyle='#3b2a18';g.lineWidth=7;g.beginPath();g.moveTo(128,512);g.lineTo(128,30);g.stroke();
  for(let y=26;y<462;y+=9){const u=(y-20)/442,W_=(10+112*u)*(1-.22*((y/36)%1));for(const s of[-1,1]){const w=W_*rand(.7,1.06),ex=128+s*w,ey=y+18+u*22+rand(-6,8),L=18;
    g.strokeStyle='#33291a';g.lineWidth=2.5;g.beginPath();g.moveTo(128,y);g.quadraticCurveTo(128+s*w*.55,y+4,ex,ey);g.stroke();
    for(let k=0;k<L;k++){const t=k/L,px=128+s*w*t,py=y+(ey-y)*t*t;for(let n=0;n<3;n++){g.strokeStyle=`hsl(${92+Math.random()*34},${20+Math.random()*18}%,${12+Math.random()*16+t*9}%)`;g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(px+s*rand(2,11),py+rand(-5,13));g.stroke()}}}}
  for(let k=0;k<90;k++){g.strokeStyle=`hsl(${100+Math.random()*25},26%,${16+Math.random()*14}%)`;g.lineWidth=2;const x=128+rand(-9,9),y=rand(12,60);g.beginPath();g.moveTo(x,y);g.lineTo(x+rand(-7,7),y+rand(4,14));g.stroke()}});
 const[pm,pd]=card(needle,.42);FLORA.pine=pm;pm.userData.tree=true;
 const br=new THREE.PlaneGeometry(1,1,1,1);br.translate(0,.5,0);{const nr=br.attributes.normal,q=br.attributes.position;for(let i=0;i<nr.count;i++)nr.setXYZ(i,q.getX(i)*.6,.75,.45)}
 const pl=[];pines.forEach(t=>{const far=Math.max(Math.abs(t.x),Math.abs(t.z))>W,n=far?2:4,y=HT(t.x,t.z),H=t.h*2.9;for(let k=0;k<n;k++)pl.push({x:t.x,y:y+t.h*.75,z:t.z,a:k*Math.PI/n+t.x,H})});
 inst(br,pm,pl,b=>{O.position.set(b.x,b.y,b.z);O.rotation.set(0,b.a,0);O.scale.set(b.H*.5,b.H,1);return[.3,.12,.82+((b.x*7.3)%1+1)%1*.16]},true,pd);
 // حنطة
 const wheat=canvasTex(64,128,g=>{for(let i=0;i<22;i++){const x=6+Math.random()*52,t=10+Math.random()*30;g.strokeStyle='#b89434';g.lineWidth=2;g.beginPath();g.moveTo(x+Math.random()*8-4,128);g.lineTo(x,t);g.stroke();g.fillStyle='#e0bc55';g.beginPath();g.ellipse(x,t,3,10,0,0,7);g.fill()}});
 const wl=[];fields.forEach(f=>{for(let k=0;k<4;k++)wl.push({x:f.x+rand(-.6,.6),z:f.z+rand(-.6,.6),a:k*.8})});
 const blade=new THREE.PlaneGeometry(.8,1);blade.translate(0,.5,0);FLORA.wheat=card(wheat,.4)[0];inst(blade,FLORA.wheat,wl,b=>{O.position.set(b.x,HT(b.x,b.z),b.z);O.rotation.y=b.a},false);
 // صخور وشجيرات
 const rl=[];for(let i=0;i<420;i++){const x=rand(-W,W),z=rand(-W,W);if(clear(x,z))rl.push({x,z,s:Math.pow(Math.random(),3)*1.3+.12})}
 inst(new THREE.DodecahedronGeometry(1,0),mat(0x8b887e,'cobble',{flatShading:true}),rl,r=>{O.position.set(r.x,HT(r.x,r.z)+r.s*.2,r.z);O.rotation.set(rand(0,3),rand(0,3),rand(0,3));O.scale.set(r.s,r.s*.65,r.s)});
 const bl=[];for(let i=0;i<1300;i++){const x=rand(-W,W),z=rand(-W,W);if(clear(x,z))for(let k=0;k<3;k++)bl.push({x:x+rand(-.4,.4),z:z+rand(-.4,.4)})}
 inst(leafGeo,lm,bl,b=>{const s=rand(.5,1.1);O.position.set(b.x,HT(b.x,b.z)+s*.38,b.z);O.rotation.set(0,rand(0,6),0);O.scale.setScalar(s);return[.24+Math.random()*.06,.3,.55+Math.random()*.2]},false)}
// حشيش كثيف يتحرك ويه الهوا ويمشي ويه اللاعب
const grassField=(()=>{const tx=canvasTex(128,128,g=>{for(let i=0;i<34;i++){const x=12+Math.random()*104,h=40+Math.random()*84;g.strokeStyle=`hsl(${68+Math.random()*26},${30+Math.random()*25}%,${34+Math.random()*22}%)`;g.lineWidth=2+Math.random()*2.5;g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+Math.random()*10-5,128-h*.6,x+Math.random()*34-17,128-h);g.stroke()}});
 const N=mobile?2600:9000,RAD=mobile?24:36,geo=new THREE.PlaneGeometry(.75,.55);geo.translate(0,.25,0);{const n=geo.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0)}
 const m=new THREE.MeshStandardMaterial({map:tx,alphaTest:.35,side:THREE.DoubleSide,roughness:1,envMapIntensity:.3}),time={value:0};
 m.onBeforeCompile=s=>{s.uniforms.time=time;s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.27;transformed.x+=sin(time*1.7+ph)*.11*uv.y*uv.y;');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);geometryNormal=normal;')};
 const I=new THREE.InstancedMesh(geo,m,N);I.receiveShadow=true;I.frustumCulled=false;scene.add(I);FLORA.grass=m;const O=new THREE.Object3D(),CL=new THREE.Color(),h=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
 let lx=1e9,lz=1e9,dense=1;const bare=(x,z)=>Math.abs(z-RIVER.z)<10||CITIES.some(c=>Math.abs(x-c.x)<40&&Math.abs(z-c.z)<40)||CASTLES.some(c=>Math.abs(x-c.x)<23&&Math.abs(z-c.z)<23)||VILLAGES.some(c=>Math.hypot(x-c.x,z-c.z)<12)||ROADS.some(r=>segD(x,z,r)<2.7);
 return{mesh:I,thin(k){dense=k;lx=1e9},update(px,pz){time.value=performance.now()/1000;if(Math.hypot(px-lx,pz-lz)<6)return;lx=px;lz=pz;const step=RAD*2/Math.sqrt(N),i0=Math.floor((px-RAD)/step),j0=Math.floor((pz-RAD)/step),side=Math.ceil(Math.sqrt(N));let n=0;
   for(let i=0;i<side&&n<N;i++)for(let j=0;j<side&&n<N;j++){const a=i0+i,b=j0+j,x=(a+h(a,b))*step,z=(b+h(b,a+7))*step;if(h(a+1,b+2)>dense||bare(x,z))continue;const fade=clamp((RAD-Math.hypot(x-px,z-pz))/8,0,1);if(!fade)continue;
    const s=(.3+h(a+3,b)*.62)*fade;O.position.set(x,HT(x,z)-.03,z);O.rotation.set(0,h(a,b+5)*6,0);O.scale.setScalar(s);O.updateMatrix();I.setMatrixAt(n,O.matrix);I.setColorAt(n,CL.setHSL(.17+h(b,a)*.09,.28,.48+h(a+9,b)*.2));n++}
   I.count=n;I.instanceMatrix.needsUpdate=true;if(I.instanceColor)I.instanceColor.needsUpdate=true}}})();
function placeName(x,z){for(const c of CITIES)if(Math.abs(x-c.x)<40&&Math.abs(z-c.z)<40)return c.n;for(const c of CASTLES)if(Math.abs(x-c.x)<24&&Math.abs(z-c.z)<24)return c.n;for(const v of VILLAGES)if(Math.hypot(x-v.x,z-v.z)<26)return v.n;if(CAMPS.some(c=>Math.hypot(x-c.x,z-c.z)<24))return'⚠️ منطقة قطاع طرق';if(Math.hypot(x-FOREST.x,z-FOREST.z)<34)return'الغابة';if(Math.hypot(x-MINE.x,z-MINE.z)<18)return'المنجم';return'البرية'}
// ===== دمج القطع الثابتة حتى اللعبة تصير أخف =====
{const groups=new Map(),keep=new Set(flags.all||[]);keep.add(skyDome);keep.add(water);
 for(const o of[...scene.children]){if(!o.isMesh||o.isInstancedMesh||keep.has(o)||o.material.transparent||o.geometry.attributes.color||o.geometry.attributes.blend)continue;
  const k=o.material.uuid+'|'+o.castShadow+'|'+Math.floor(o.position.x/90)+'|'+Math.floor(o.position.z/90);(groups.get(k)||groups.set(k,[]).get(k)).push(o)}
 for(const list of groups.values()){if(list.length<2)continue;const parts=list.map(o=>{o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);return g}),out=new THREE.BufferGeometry();
  for(const[name,size]of[['position',3],['normal',3],['uv',2]]){const a=new Float32Array(parts.reduce((n,g)=>n+g.attributes.position.count*size,0));let at=0;for(const g of parts){if(g.attributes[name])a.set(g.attributes[name].array,at);at+=g.attributes.position.count*size}out.setAttribute(name,new THREE.BufferAttribute(a,size))}
  const m=new THREE.Mesh(out,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=true;scene.add(m);for(const o of list)scene.remove(o);parts.forEach(g=>g.dispose())}}
