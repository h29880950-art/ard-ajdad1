// الأسلحة: موديلات بتفاصيل، مسكة بأصابع، تنشين وارتداد وتلقيم، وأصوات قوية
(()=>{
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const tex=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
const env=tex(256,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7fa8d8');gr.addColorStop(.48,'#e8eef5');gr.addColorStop(.52,'#8a7452');gr.addColorStop(1,'#2e261c');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#fff';for(const[x,y,r]of[[40,24,11],[150,34,7],[215,20,5]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}});env.mapping=THREE.EquirectangularReflectionMapping;
const grainT=tex(512,128,(g,w,h)=>{g.fillStyle='#7a4320';g.fillRect(0,0,w,h);for(let i=0;i<150;i++){g.strokeStyle=`rgba(${Math.random()<.7?'40,16,4':'190,120,60'},${.12+Math.random()*.3})`;g.lineWidth=.7+Math.random()*2.5;const y=Math.random()*h,a=Math.random()*6;g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/55+a)*4+Math.sin(x/17+a)*1.2);g.stroke()}});grainT.repeat.set(1.6,7);
const std=o=>new THREE.MeshStandardMaterial({envMap:env,...o});
const MAT={blued:std({color:lin(0x3a3f49),metalness:.92,roughness:.3}),steel:std({color:lin(0xdfe5ec),metalness:1,roughness:.17}),dark:std({color:lin(0x16171a),metalness:.6,roughness:.45}),
 brass:std({color:lin(0xd0a447),metalness:1,roughness:.28}),wood:std({map:grainT,roughness:.38,metalness:.05,envMapIntensity:.45}),leather:std({color:lin(0x3b2415),roughness:.75}),
 skin:std({color:lin(0xc48b64),roughness:.62,envMapIntensity:.25}),nail:std({color:lin(0xd9a58c),roughness:.35}),sleeve:std({color:lin(0xf1eee4),roughness:.95,envMapIntensity:.2})};
const mesh=(g,geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
const tube=(g,r1,r2,len,mat,x,y,z,s=20)=>{const m=mesh(g,new THREE.CylinderGeometry(r1,r2,len,s),mat,x,y,z);m.rotation.x=-Math.PI/2;return m};
// كبسولة بين نقطتين (للأصابع والذراع)
function cap(g,a,b,r1,r2,mat){const d=b.clone().sub(a),L=d.length(),m=mesh(g,new THREE.CylinderGeometry(r2,r1,L,10,1,true),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());mesh(g,new THREE.SphereGeometry(r1,10,8),mat,a.x,a.y,a.z);mesh(g,new THREE.SphereGeometry(r2,10,8),mat,b.x,b.y,b.z)}
const chain=(g,pts,r,mat=MAT.skin)=>{for(let i=0;i<pts.length-1;i++)cap(g,V3(...pts[i]),V3(...pts[i+1]),r*(1-i*.1),r*(1-(i+1)*.1),mat)};
// شكل جانبي مدور الحواف: u للأمام، v للأعلى
function side(g,pts,th,mat,bev=.006){const sh=new THREE.Shape();sh.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const p=pts[i];if(p.length===4)sh.quadraticCurveTo(...p);else sh.lineTo(...p)}
 const geo=new THREE.ExtrudeGeometry(sh,{depth:Math.max(.001,th-bev*2),bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:4,curveSegments:14});geo.translate(0,0,-(th-bev*2)/2);geo.rotateY(Math.PI/2);return mesh(g,geo,mat)}
// ===== الأيدين =====
// يد يمين على القبضة: النقطة (0,0,0) وسط القبضة
function rightHand(g){const h=new THREE.Group();g.add(h);
 cap(h,V3(.034,-.012,.03),V3(.028,.008,-.025),.028,.026,MAT.skin);
 for(let i=0;i<3;i++){const y=-.006-i*.0215,z=-.024+i*.006;chain(h,[[.03,y,z],[.004,y-.006,z-.028],[-.028,y-.004,z-.006],[-.024,y,z+.02]],.0112-i*.0004)}
 chain(h,[[.03,.017,-.026],[.026,.008,-.066],[.004,.004,-.082],[-.01,.006,-.074]],.011);
 chain(h,[[.022,.01,.036],[-.008,.034,.016],[-.028,.03,-.02]],.0135);
 arm_(h,V3(.04,-.018,.052),V3(.2,-.17,.36));return h}
// يد يسار حاضنة الخشب من جوه
function leftHand(g){const h=new THREE.Group();g.add(h);
 cap(h,V3(-.03,-.05,.032),V3(-.012,-.042,-.03),.027,.025,MAT.skin);
 for(let i=0;i<4;i++){const z=-.045+i*.026;chain(h,[[-.012,-.046,z],[.024,-.036,z],[.04,-.006,z],[.031,.016,z]],.0108-Math.abs(i-1.5)*.0006)}
 chain(h,[[-.034,-.038,.02],[-.04,-.004,-.006],[-.033,.016,-.04]],.0132);
 arm_(h,V3(-.045,-.062,.05),V3(-.24,-.2,.34));return h}
function arm_(g,wrist,elbow){const cuff=wrist.clone().lerp(elbow,.3);cap(g,wrist,cuff,.026,.034,MAT.skin);cap(g,cuff,elbow,.042,.062,MAT.sleeve);const t=mesh(g,new THREE.TorusGeometry(.04,.007,8,20),MAT.sleeve,cuff.x,cuff.y,cuff.z);t.quaternion.setFromUnitVectors(V3(0,0,1),elbow.clone().sub(wrist).normalize())}
// ===== الموديلات =====
function brno(){const g=new THREE.Group();
 side(g,[[-.34,-.125],[-.33,.012],[-.2,.03,-.1,.012],[-.045,.03],[.05,.048],[.42,.05],[.5,.047],[.5,.012],[.3,.004],[.13,-.004],[.075,-.04],[.035,-.038],[.012,-.006],[-.05,-.016],[-.09,-.075,-.16,-.072],[-.33,-.125]],.052,MAT.wood,.013);
 side(g,[[-.352,-.128],[-.342,.012],[-.33,.012],[-.33,-.125]],.05,MAT.dark,.003); // كعب الأخمص
 side(g,[[.42,.052],[.72,.058],[.73,.05],[.72,.04],[.5,.036],[.42,.036]],.042,MAT.wood,.009);
 tube(g,.024,.024,.24,MAT.blued,0,.064,-.08);tube(g,.0125,.0165,.82,MAT.blued,0,.068,-.6);tube(g,.0165,.0165,.03,MAT.blued,0,.068,-1.0);tube(g,.007,.007,.004,MAT.dark,0,.068,-1.017);
 for(const z of[-.46,-.68]){side(g,[[-z-.018,-.0],[-z-.018,.082],[-z+.018,.082],[-z+.018,0]],.056,MAT.blued,.004)}
 // النيشان الخلفي والأمامي
 mesh(g,new THREE.BoxGeometry(.026,.012,.07),MAT.blued,0,.091,-.23);for(const s of[-1,1])mesh(g,new THREE.BoxGeometry(.008,.016,.008),MAT.dark,s*.0085,.103,-.2);
 mesh(g,new THREE.BoxGeometry(.016,.012,.03),MAT.blued,0,.083,-.98);mesh(g,new THREE.BoxGeometry(.004,.025,.005),MAT.dark,0,.098,-.98);for(const s of[-1,1])side(g,[[.968,.083],[.972,.11],[.98,.115],[.992,.083]],.003,MAT.blued,.001).position.x=s*.011;
 // الترباس
 const bolt=new THREE.Group();bolt.position.set(0,.064,.0);g.add(bolt);tube(bolt,.0145,.0145,.2,MAT.steel,0,0,-.0);tube(bolt,.019,.017,.035,MAT.blued,0,0,.105);
 cap(bolt,V3(.012,0,.055),V3(.062,-.022,.062),.0075,.0065,MAT.steel);mesh(bolt,new THREE.SphereGeometry(.014,16,12),MAT.steel,.068,-.025,.063);
 // الزناد وحارسه والمخزن
 const tg=mesh(g,new THREE.TorusGeometry(.032,.0045,8,24,Math.PI),MAT.blued,0,-.012,-.052);tg.rotation.set(0,Math.PI/2,Math.PI);cap(g,V3(0,-.004,-.05),V3(0,-.03,-.042),.004,.003,MAT.steel);
 side(g,[[.085,-.035],[.19,-.024],[.19,-.004],[.085,-.008]],.034,MAT.blued,.004);
 // الحمالة
 const curve=new THREE.CatmullRomCurve3([V3(-.028,-.08,.27),V3(-.05,-.14,0),V3(-.045,-.12,-.3),V3(-.03,-.0,-.55)]);mesh(g,new THREE.TubeGeometry(curve,30,.008,8),MAT.leather);
 const r=rightHand(g);r.position.set(.002,-.012,.028);const l=leftHand(g);l.position.set(0,.028,-.38);
 return{g,bolt,right:r,left:l,muzzle:V3(0,.068,-1.03),hip:[.135,-.175,-.4,0,.045,0],ads:[0,-.1135,-.46,0,0,0]}}
function sword(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);
 side(b,[[.07,.022],[.45,.02,.72,.08],[.88,.125,.99,.215],[.95,.1,.82,.038],[.62,-.028,.07,-.02]],.011,MAT.steel,.0045);
 side(b,[[.11,.008],[.45,.006,.72,.068],[.72,.058],[.45,-.008,.11,-.006]],.0135,MAT.blued,.001);
 side(b,[[.05,-.066],[.078,-.068],[.082,.07],[.054,.072]],.03,MAT.brass,.006);for(const y of[-.068,.072])mesh(b,new THREE.SphereGeometry(.014,14,10),MAT.brass,0,y,-.066);
 tube(b,.017,.019,.14,MAT.leather,0,0,.025);for(let i=0;i<6;i++){const t=mesh(b,new THREE.TorusGeometry(.0188,.0022,6,18),MAT.brass,0,0,-.028+i*.022);t.rotation.x=.25}
 mesh(b,new THREE.SphereGeometry(.026,18,14),MAT.brass,0,-.004,.11);
 const r=rightHand(g);r.position.set(0,.022,.02);return{g,right:r,hip:[.2,-.22,-.45,.55,.32,-.25],muzzle:V3(0,0,-1)}}
function mikwar(){const g=new THREE.Group();tube(g,.0165,.0215,.66,MAT.wood,0,0,-.25);for(let i=0;i<7;i++){const t=mesh(g,new THREE.TorusGeometry(.0215,.0035,6,18),MAT.leather,0,0,.04-i*.019)}mesh(g,new THREE.SphereGeometry(.026,14,10),MAT.wood,0,0,.082);
 const geo=new THREE.SphereGeometry(.078,40,30),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.035*Math.sin(x*90)*Math.sin(y*80)+.025*Math.sin(z*120+x*60);p.setXYZ(i,x*k,y*k,z*k)}geo.computeVertexNormals();
 mesh(g,geo,std({color:lin(0x17171a),roughness:.28,metalness:.35}),0,0,-.62);tube(g,.03,.022,.05,MAT.blued,0,0,-.55);
 const r=rightHand(g);r.position.set(0,.02,0);return{g,right:r,hip:[.22,-.24,-.42,.62,.28,-.2],muzzle:V3(0,0,-.7)}}
// مسدس طارق العراقي
function tariq(){const g=new THREE.Group(),sl=new THREE.Group(),mag=new THREE.Group();g.add(sl,mag);
 side(sl,[[-.05,.022],[-.042,.062],[.165,.062],[.172,.022]],.032,MAT.blued,.005);tube(sl,.0085,.0085,.02,MAT.dark,0,.046,-.178);for(let i=0;i<6;i++)mesh(sl,new THREE.BoxGeometry(.034,.03,.0025),MAT.dark,0,.042,.036-i*.007);
 mesh(sl,new THREE.BoxGeometry(.005,.011,.008),MAT.dark,0,.068,-.155);for(const s of[-1,1])mesh(sl,new THREE.BoxGeometry(.007,.012,.008),MAT.dark,s*.008,.068,.038);
 side(g,[[-.045,.022],[.16,.022],[.152,.004],[.05,-.004],[.028,-.012],[.004,-.11],[-.062,-.104],[-.035,-.012]],.028,MAT.blued,.005);
 side(g,[[-.03,-.012],[.018,-.014],[-.002,-.096],[-.052,-.092]],.034,MAT.wood,.004);
 const tg=mesh(g,new THREE.TorusGeometry(.023,.0035,8,20,Math.PI),MAT.blued,0,0,-.05);tg.rotation.set(0,Math.PI/2,Math.PI);
 side(mag,[[-.058,-.108],[.006,-.114],[.004,-.126],[-.062,-.119]],.03,MAT.dark,.003);
 const r=rightHand(g);r.position.set(.001,-.052,.026);return{g,slide:sl,mag,right:r,muzzle:V3(0,.046,-.19),hip:[.12,-.13,-.36,0,.05,0],ads:[0,-.0735,-.34,0,0,0]}}
// كلاشنكوف
function ak(){const g=new THREE.Group(),mag=new THREE.Group(),sl=new THREE.Group();g.add(mag,sl);
 side(g,[[-.36,-.085],[-.35,.02],[-.07,.042],[-.06,-.002],[-.14,-.028],[-.34,-.095]],.046,MAT.wood,.012);
 side(g,[[-.07,.002],[-.07,.056],[.22,.062],[.23,.002]],.048,MAT.blued,.006);
 side(g,[[-.04,.004],[.006,.004],[-.035,-.1],[-.082,-.092]],.034,MAT.wood,.008);
 side(g,[[.23,.012],[.23,.05],[.45,.048],[.45,.014]],.05,MAT.wood,.012);side(g,[[.24,.066],[.24,.092],[.43,.088],[.43,.066]],.036,MAT.wood,.009);
 tube(g,.011,.012,.55,MAT.blued,0,.042,-.49);tube(g,.009,.009,.27,MAT.blued,0,.076,-.4);tube(g,.015,.013,.05,MAT.blued,0,.042,-.775);
 mesh(g,new THREE.BoxGeometry(.012,.07,.016),MAT.blued,0,.072,-.71);mesh(g,new THREE.BoxGeometry(.004,.022,.004),MAT.dark,0,.116,-.71);for(const s of[-1,1])mesh(g,new THREE.BoxGeometry(.006,.02,.012),MAT.blued,s*.011,.112,-.71);
 for(const s of[-1,1])mesh(g,new THREE.BoxGeometry(.008,.02,.016),MAT.dark,s*.009,.112,-.2);mesh(g,new THREE.BoxGeometry(.026,.052,.03),MAT.blued,0,.08,-.2);
 side(mag,[[.08,.004],[.15,.004],[.18,-.08,.255,-.15],[.2,-.19],[.11,-.11,.08,.004]],.028,MAT.dark,.006);
 const tg=mesh(g,new THREE.TorusGeometry(.027,.004,8,20,Math.PI),MAT.blued,0,0,-.042);tg.rotation.set(0,Math.PI/2,Math.PI);
 cap(sl,V3(.026,.045,-.06),V3(.056,.045,-.06),.006,.007,MAT.steel);
 const r=rightHand(g);r.position.set(.002,-.04,.045);const l=leftHand(g);l.position.set(0,.05,-.33);
 return{g,slide:sl,mag,right:r,left:l,muzzle:V3(0,.042,-.81),hip:[.135,-.17,-.4,0,.05,0],ads:[0,-.121,-.4,0,0,0]}}
// شوزن (صچم) بمضخة
function shotgun(){const g=new THREE.Group(),pump=new THREE.Group();g.add(pump);
 side(g,[[-.36,-.1],[-.35,.018],[-.08,.04],[-.03,.02],[-.03,-.012],[-.1,-.05],[-.34,-.108]],.048,MAT.wood,.013);
 side(g,[[-.04,-.01],[-.04,.056],[.16,.056],[.17,-.01]],.048,MAT.blued,.007);
 tube(g,.016,.016,.62,MAT.blued,0,.044,-.47);tube(g,.013,.013,.5,MAT.dark,0,.012,-.41);tube(g,.009,.009,.004,MAT.dark,0,.044,-.782);
 mesh(g,new THREE.SphereGeometry(.006,10,8),MAT.brass,0,.064,-.765);
 tube(pump,.028,.028,.17,MAT.wood,0,.012,-.4);for(let i=0;i<7;i++)mesh(pump,new THREE.TorusGeometry(.028,.0022,6,18),MAT.dark,0,.012,-.46+i*.02);
 const tg=mesh(g,new THREE.TorusGeometry(.028,.004,8,20,Math.PI),MAT.blued,0,-.01,-.03);tg.rotation.set(0,Math.PI/2,Math.PI);
 const r=rightHand(g);r.position.set(.002,-.028,.05);const l=leftHand(pump);l.position.set(0,.022,-.4);
 return{g,pump,right:r,left:l,muzzle:V3(0,.044,-.79),hip:[.135,-.165,-.4,0,.05,0],ads:[0,-.0705,-.42,0,0,0]}}
// خنجر
function khanjar(){const g=new THREE.Group(),b=new THREE.Group();g.add(b);
 side(b,[[.06,.022],[.19,.02,.27,.075],[.315,.14],[.24,.095,.17,.022],[.13,-.018,.06,-.02]],.01,MAT.steel,.004);
 side(b,[[.045,-.038],[.068,-.04],[.07,.042],[.047,.044]],.026,MAT.brass,.005);tube(b,.015,.017,.1,MAT.leather,0,0,.005);mesh(b,new THREE.SphereGeometry(.023,16,12),MAT.brass,0,0,.062);
 const r=rightHand(g);r.position.set(0,.02,0);return{g,right:r,hip:[.19,-.19,-.4,.5,.3,-.2],muzzle:V3(0,0,-.4)}}
function mp5(){const g=new THREE.Group(),mag=new THREE.Group(),sl=new THREE.Group();g.add(mag,sl);
 side(g,[[-.08,.012],[-.08,.066],[.2,.066],[.2,.012]],.044,MAT.dark,.008);side(g,[[-.25,-.05],[-.25,.05],[-.21,.05],[-.21,-.05]],.036,MAT.dark,.006);for(const y of[.02,.052])tube(g,.006,.006,.14,MAT.blued,0,y,.145);
 side(g,[[-.04,.012],[.006,.012],[-.028,-.092],[-.072,-.084]],.032,MAT.dark,.008);side(g,[[.2,.014],[.2,.056],[.33,.05],[.33,.018]],.052,MAT.dark,.014);
 tube(g,.01,.01,.14,MAT.blued,0,.044,-.39);tube(g,.015,.015,.035,MAT.blued,0,.044,-.46);const ring=mesh(g,new THREE.TorusGeometry(.016,.0035,8,20),MAT.blued,0,.092,-.34);mesh(g,new THREE.BoxGeometry(.008,.02,.01),MAT.blued,0,.072,-.34);mesh(g,new THREE.BoxGeometry(.022,.022,.02),MAT.blued,0,.082,.05);
 side(mag,[[.075,.012],[.12,.012],[.135,-.07,.18,-.15],[.135,-.165],[.09,-.09,.075,.012]],.024,MAT.blued,.005);cap(sl,V3(-.024,.05,-.2),V3(-.048,.05,-.2),.006,.007,MAT.blued);
 const r=rightHand(g);r.position.set(.002,-.03,.042);const l=leftHand(g);l.position.set(0,.052,-.27);return{g,slide:sl,mag,right:r,left:l,muzzle:V3(0,.044,-.48),hip:[.13,-.16,-.38,0,.05,0],ads:[0,-.092,-.36,0,0,0]}}
function m4(){const g=new THREE.Group(),mag=new THREE.Group(),sl=new THREE.Group();g.add(mag,sl);
 side(g,[[-.36,-.08],[-.355,.045],[-.24,.045],[-.2,.02],[-.22,-.01],[-.31,-.085]],.04,MAT.dark,.008);tube(g,.016,.016,.14,MAT.blued,0,.034,.15);
 side(g,[[-.08,.004],[-.08,.062],[.2,.062],[.2,.004]],.046,MAT.dark,.006);side(g,[[-.045,.006],[0,.006],[-.03,-.095],[-.074,-.088]],.032,MAT.dark,.007);
 tube(g,.03,.03,.24,MAT.dark,0,.038,-.32,8);for(let i=0;i<8;i++)mesh(g,new THREE.TorusGeometry(.031,.0028,6,16),MAT.blued,0,.038,-.22-i*.029);tube(g,.009,.009,.22,MAT.blued,0,.038,-.55);tube(g,.014,.014,.045,MAT.blued,0,.038,-.68);
 side(g,[[.5,.045],[.515,.112],[.53,.112],[.545,.045]],.012,MAT.blued,.002);mesh(g,new THREE.BoxGeometry(.018,.016,.19),MAT.blued,0,.076,-.02);for(const s of[-1,1])mesh(g,new THREE.BoxGeometry(.008,.04,.02),MAT.dark,s*.012,.102,.05);
 side(mag,[[.07,.006],[.135,.006],[.155,-.07,.175,-.135],[.11,-.15],[.09,-.08,.07,.006]],.026,MAT.blued,.004);cap(sl,V3(0,.07,.09),V3(0,.07,.12),.008,.008,MAT.dark);
 const r=rightHand(g);r.position.set(.002,-.034,.044);const l=leftHand(g);l.position.set(0,.05,-.33);return{g,slide:sl,mag,right:r,left:l,muzzle:V3(0,.038,-.71),hip:[.135,-.17,-.4,0,.05,0],ads:[0,-.11,-.38,0,0,0]}}
function sniper(){const g=new THREE.Group(),mag=new THREE.Group(),sl=new THREE.Group();g.add(mag,sl);
 side(g,[[-.4,-.11],[-.39,.035],[-.2,.045],[-.08,.03],[.36,.036],[.36,.004],[.1,-.008],[-.03,-.014],[-.08,-.085],[-.14,-.082],[-.12,-.03],[-.38,-.12]],.05,std({color:lin(0x39402f),roughness:.6}),.012);
 tube(g,.022,.022,.26,MAT.blued,0,.056,-.08);tube(g,.012,.017,.72,MAT.blued,0,.056,-.57);tube(g,.02,.02,.08,MAT.dark,0,.056,-.95);
 tube(g,.022,.022,.24,MAT.dark,0,.115,-.08);tube(g,.033,.025,.07,MAT.dark,0,.115,-.235);tube(g,.025,.03,.055,MAT.dark,0,.115,.07);for(const z of[-.14,.0])mesh(g,new THREE.BoxGeometry(.02,.04,.024),MAT.blued,0,.084,z);
 for(const s of[-1,1])cap(g,V3(s*.012,.01,-.34),V3(s*.07,-.1,-.42),.007,.006,MAT.blued);side(mag,[[.05,-.005],[.13,-.005],[.125,-.075],[.055,-.075]],.03,MAT.dark,.004);
 cap(sl,V3(.015,.055,.02),V3(.06,.035,.03),.007,.006,MAT.steel);mesh(sl,new THREE.SphereGeometry(.013,12,10),MAT.steel,.064,.033,.031);
 const r=rightHand(g);r.position.set(.002,-.03,.075);const l=leftHand(g);l.position.set(0,.03,-.3);return{g,slide:sl,mag,right:r,left:l,muzzle:V3(0,.056,-1),hip:[.14,-.18,-.42,0,.05,0],ads:[0,-.115,-.36,0,0,0]}}
const BUILD={brno,tariq,ak,shotgun,sword,mik:mikwar,khanjar,mp5,m4,sniper};
const GUNS={brno:{mag:5,cool:1.15,dmg:50,range:60,kick:1,up:.05,reload:2.4,rate:1,vol:1,help:'البرنو: كليك للرمي · كليك يمين للتنشين · R تلقيم'},
 tariq:{mag:8,cool:.28,dmg:24,range:40,kick:.55,up:.02,reload:1.4,rate:1.45,vol:.65,help:'مسدس طارق: خفيف وسريع · R تلقيم'},
 ak:{mag:30,cool:.11,dmg:16,range:60,kick:.38,up:.012,reload:2.2,rate:1.18,vol:.8,auto:true,spread:.012,help:'الكلاشنكوف: ضل ضاغط يرمي رشاش · R تلقيم'},
 shotgun:{mag:6,cool:.95,dmg:11,range:25,kick:1.3,up:.065,reload:2.6,rate:.72,vol:1.1,pellets:8,spread:.055,help:'الشوزن: قوي من قريب · R تلقيم'}};
 GUNS.mp5={mag:30,cool:.09,dmg:13,range:40,kick:.3,up:.009,reload:1.9,rate:1.55,vol:.6,auto:true,spread:.018,help:'MP5: رشاش خفيف · R تلقيم'};
GUNS.m4={mag:30,cool:.095,dmg:17,range:70,kick:.32,up:.01,reload:2.1,rate:1.28,vol:.75,auto:true,spread:.008,help:'M4: رشاش دقيق · R تلقيم'};
GUNS.sniper={mag:5,cool:1.6,dmg:90,range:110,kick:1.4,up:.07,reload:2.8,rate:.85,vol:1.15,help:'القناصة: كليك يمين للمنظار · R تلقيم'};
const MELEE={sword:{n:'السيف',dmg:34,range:3},mik:{n:'المكوار',dmg:20,range:3},khanjar:{n:'الخنجر',dmg:26,range:2.3}};

// ===== مشهد السلاح (ينرسم فوگ العالم حتى ما يدخل بالحيطان) =====
const vs=new THREE.Scene(),vc=new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.02,10);
const vh=new THREE.HemisphereLight(0xfff4dd,0x6a5238,.75),vd=new THREE.DirectionalLight(0xffe2b0,1.1),vf=new THREE.PointLight(0xffb45a,0,4);vd.position.set(-.5,1,.6);vs.add(vh,vd,vf);
const render0=R.render.bind(R);let W=null,eq=null;
R.render=(s,c)=>{render0(s,c);if(s===scene&&W&&S.view===0&&started){vc.aspect=innerWidth/innerHeight;vc.updateProjectionMatrix();R.autoClear=false;R.clearDepth();render0(vs,vc);R.autoClear=true}};
// وميض السبطانة
const flashT=tex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,0,64,64,62);gr.addColorStop(0,'rgba(255,255,230,1)');gr.addColorStop(.25,'rgba(255,200,90,.9)');gr.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=gr;g.beginPath();for(let i=0;i<14;i++){const a=i/14*6.283,r=i%2?26:62;g.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}g.fill()});
const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:flashT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));flash.visible=false;vs.add(flash);
const smokeM=()=>new THREE.SpriteMaterial({map:flashT,color:0x999999,transparent:true,opacity:.35,depthWrite:false}),fx=[];
function smoke(pos){for(let i=0;i<7;i++){const s=new THREE.Sprite(smokeM());s.position.copy(pos);s.scale.setScalar(.04);vs.add(s);fx.push({m:s,v:V3((Math.random()-.5)*.08,.05+Math.random()*.1,-Math.random()*.15),life:.9,max:.9,grow:.22,fade:.35})}}
function shell(pos){const g=new THREE.Group();tube(g,.0075,.0078,.055,MAT.brass,0,0,0,10);g.position.copy(pos);vs.add(g);fx.push({m:g,v:V3(.55+Math.random()*.2,.6,.1),g:-2.6,spin:14,life:.9})}

// ===== الأصوات =====
let shotBuf=null,comp=null;
const out=()=>{if(!comp){comp=AC.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=6;comp.connect(master)}return comp};
function buildShot(){const sr=AC.sampleRate,n=sr*2|0,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),dry=new Float32Array(n);let l1=0,l2=0;
 for(let i=0;i<n;i++){const t=i/sr,w=Math.random()*2-1;l1+=(w-l1)*.28;l2+=(w-l2)*.055;const crack=w*Math.exp(-t*90)*1.8,blast=l1*Math.exp(-t*16)*3.2,thump=Math.sin(6.283*(48*t+9*(1-Math.exp(-t*22))))*Math.exp(-t*11)*1.5,tail=l2*Math.exp(-t*2.6)*1.3*Math.min(1,t*30);dry[i]=Math.tanh((crack+blast+thump+tail)*1.9)}
 let e=0;for(let i=0;i<n;i++){e+=((i>=sr*.13?dry[i-(sr*.13|0)]*.3:0)+(i>=sr*.29?dry[i-(sr*.29|0)]*.17:0)+(i>=sr*.52?dry[i-(sr*.52|0)]*.09:0)-e)*.12;d[i]=Math.max(-1,Math.min(1,dry[i]*.95+e))}return b}
let shotOut=null;
const outShot=()=>{if(!shotOut){const c=AC.createDynamicsCompressor();c.threshold.value=-10;c.ratio.value=6;shotOut=AC.createGain();shotOut.gain.value=.42;shotOut.connect(c);c.connect(master);shotOut.in=shotOut}return shotOut};
function play(buf,vol,rate=1,cut=18000,delay=0){const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=buf;s.playbackRate.value=rate;f.type='lowpass';f.frequency.value=cut;g.gain.value=vol;s.connect(f);f.connect(g);g.connect(outShot());s.start(AC.currentTime+delay)}
function burst(dur,f0,f1,q,vol,delay=0,type='bandpass',attack=.002){const sr=AC.sampleRate,b=AC.createBuffer(1,Math.ceil(sr*dur),sr),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+delay;s.buffer=b;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(out());s.start(t)}
const click=(d,p=1,v=.5)=>{burst(.035,3200*p,2200*p,3,v,d);burst(.06,900*p,600*p,6,v*.7,d+.008)};
const ting=(d,f,v,len=.35)=>[1,2.76,5.4].forEach((k,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+d;o.frequency.value=f*k;g.gain.setValueAtTime(v/(i+1),t);g.gain.exponentialRampToValueAtTime(.001,t+len/(i+1));o.connect(g);g.connect(out());o.start(t);o.stop(t+len)});
function sndShot(vol=1,cut=18000,delay=0,k='brno'){audio();if(!AC)return;shotBuf=shotBuf||buildShot();const G_=GUNS[k]||GUNS.brno;play(shotBuf,vol*G_.vol,G_.rate*(.95+Math.random()*.08),cut,delay)}
const sndSwing=k=>{audio();if(!AC)return;const blade=k!=='mik';burst(k==='khanjar'?.2:.3,blade?700:240,blade?4200:900,1.6,blade?.55:.7,.08,'bandpass',k==='khanjar'?.08:.12)};
const sndHit=k=>{if(!AC)return;if(k!=='mik'){ting(.2,1400,.18,.5);burst(.09,2500,900,1,.6,.2)}else{burst(.16,320,90,1,1.4,.22,'lowpass');burst(.05,1500,700,2,.5,.22)}};

// ===== ربط مع اللعبة =====
const bar_=document.createElement('div');bar_.style.cssText='position:fixed;right:14px;bottom:80px;z-index:3;display:none;background:#0009;color:#fff;border-radius:8px;padding:6px 14px;font-size:22px;font-weight:bold;direction:ltr;pointer-events:none';document.body.append(bar_);
// الطلقات بالمخزن تنحفظ، والاحتياط من محل السلاح
const loaded=new Proxy({},{get:(_,k)=>S.mags?.[k]??GUNS[k]?.mag,set:(_,k,v)=>{(S.mags||(S.mags={}))[k]=v;return true}});
const reserve=k=>S.ammo?.[G.ammoType?.(k)]||0;
function fill(k){const t=G.ammoType(k),n=Math.min(GUNS[k].mag-loaded[k],reserve(k));if(n>0){loaded[k]+=n;S.ammo[t]-=n;save()}}
G.magSize=k=>GUNS[k]?.mag;G.gunModel=k=>{const w=BUILD[k]();if(w.right)w.right.visible=false;if(w.left)w.left.visible=false;return w.g};
let st={trig:false,kick:0,cool:0,bolt:-1,reload:-1,swing:-1,aim:false,a:0,bob:0,raise:1,ejected:false,hitDone:false,rk:0};
const hud2=()=>{const c=GUNS[eq];bar_.style.display=c?'block':'none';if(!c)return;const t=(st.reload>=0?'⏳':loaded[eq]+' | '+reserve(eq));if(bar_.dataset.k!==eq){bar_.dataset.k=eq;bar_.innerHTML='<img alt="" style="height:34px;vertical-align:middle;margin-left:10px"><span></span>';bar_.firstChild.src=G.gunImg?.[eq]||''}bar_.lastChild.textContent=t};
setInterval(()=>{if(eq)hud2()},500);
function set(k){if(W){vs.remove(W.g);W=null}eq=k;G.onEq?.(k);G.X.weapon=k;st.aim=st.trig=false;st.cool=0;st.bolt=st.reload=st.swing=-1;st.raise=1;flash.visible=false;
 if(k){W=BUILD[k]();vs.add(W.g);MAT.sleeve.color.copy(arm.children[0].material.color)}arm.visible=!k;body(P,k);hud2()}
G.equip=k=>{if(eq===k){set(null);return say('خليت السلاح')}set(k);audio();if(AC){click(0,.7,.35);click(.16,1,.3)}say(GUNS[k]?GUNS[k].help:(MELEE[k]?.n||'السلاح')+' بإيدك: كليك للضرب')};
G.holster=()=>{if(eq)set(null)};
const menu=()=>['panel','inv','shop','bigmap','amenu','gunshop','mm'].some(i=>{const e=$(i);return e&&e.style.display&&e.style.display!=='none'});
function aimDir(){const fp=S.view===0,a=fp?yaw:P.g.rotation.y+Math.PI,p=fp?pitch:0;return V3(-Math.sin(a)*Math.cos(p),Math.sin(p),-Math.cos(a)*Math.cos(p))}
// الرصاصة: توگف بالحايط أو الأرض أو بلاعب
function ray(o0,d,range){const p=V3();let hit=null,end=range;
 for(let t=.6;t<range;t+=.25){p.copy(d).multiplyScalar(t).add(o0);hit=G.others().find(o=>!o.down&&Math.hypot(o.x-p.x,o.z-p.z)<.45&&p.y>0&&p.y<2.1);if(hit){end=t;break}if(p.y<=0||(p.y<3&&walls.some(w=>(!w.on||w.on())&&p.x>w.x0&&p.x<w.x1&&p.z>w.z0&&p.z<w.z1))){end=t;break}}
 return{hit,p:d.clone().multiplyScalar(end).add(o0)}}
function shoot(k){const c=GUNS[k],o0=V3(S.x,1.75,S.z),base=aimDir(),hits=new Map(),sp=(c.spread||0)*(st.aim?.5:1);
 for(let n=0;n<(c.pellets||1);n++){const d=base.clone();if(sp){d.x+=(Math.random()-.5)*sp*2;d.y+=(Math.random()-.5)*sp*2;d.z+=(Math.random()-.5)*sp*2;d.normalize()}
  const{hit,p}=ray(o0,d,c.range);for(let i=0;i<(c.pellets?1:4);i++)puff(p.x+(Math.random()-.5)*.2,Math.max(.05,p.y),p.z+(Math.random()-.5)*.2,hit?0x8a1010:0xb59a74,.5,.5,1.4);
  const a=d.clone().multiplyScalar(1.3).add(o0),line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.setY(a.y-.18),p]),new THREE.LineBasicMaterial({color:0xffe2a0,transparent:true,opacity:c.pellets?.35:.8}));scene.add(line);setTimeout(()=>{scene.remove(line);line.geometry.dispose()},60);
  if(hit){const h=hits.get(hit.id)||{o:hit,v:0};h.v+=c.dmg;hits.set(hit.id,h)}}
 for(const[id,{o,v}]of hits){G.send(id,'hit',v);say('صبت '+(G.label?G.label(id,o):o.name||'لاعب'))}
 G.X.shot={id:Date.now(),k}}
function fire(){const c=GUNS[eq];if(loaded[eq]<=0){click(0,1.3,.4);st.trig=false;if(!reserve(eq)){st.cool=.6;return say('خلص العتاد، اشتري من محل السلاح')}return reload()}loaded[eq]--;st.cool=c.cool;st.kick=c.kick;if(eq==='brno'){st.bolt=0;st.ejected=false}st.act=0;sndShot(1,18000,0,eq);
 st.rk+=c.up;pitch+=c.up;flash.visible=true;flash.userData.t=eq==='ak'?.04:.07;flash.material.rotation=Math.random()*6;vf.intensity=4;if(eq!=='ak'||loaded[eq]%3===0)smoke(W.g.localToWorld(W.muzzle.clone()));shoot(eq);
 if(eq==='brno'){click(.38,.8,.45);click(.5,.65,.55);click(.74,.9,.5);click(.86,1.15,.55);ting(1.05,3400,.05,.25)}
 else if(eq==='shotgun'){click(.34,.6,.6);click(.54,.75,.6);setTimeout(()=>{if(W&&eq==='shotgun')shell(W.g.localToWorld(V3(.03,.04,-.05)))},380)}
 else{shell(W.g.localToWorld(V3(.02,.06,-.03)));ting(.45,3600,.03,.18)}hud2()}
function reload(){const c=GUNS[eq];if(!c||st.reload>=0||loaded[eq]>=c.mag||st.bolt>=0)return;if(!reserve(eq))return say('ما عندك عتاد لهذا السلاح');st.reload=0;st.aim=st.trig=false;st.cool=c.reload;audio();
 if(eq==='brno'){click(.1,.8,.5);click(.3,.65,.55);for(let i=0;i<c.mag-loaded[eq];i++){click(.65+i*.22,1.25,.4);ting(.65+i*.22,2600,.04,.12)}click(1.85,.9,.55);click(2.05,1.15,.6)}
 else if(eq==='shotgun'){for(let i=0;i<c.mag-loaded[eq];i++)click(.3+i*.3,1.1,.45);click(2.1,.6,.6);click(2.3,.75,.6)}
 else{click(.25,.75,.55);click(c.reload*.55,.9,.6);click(c.reload*.8,1.1,.55)}hud2()}
G.attack=()=>{if(!eq||!started||st.cool>0||menu()||st.reload>=0)return;audio();if(GUNS[eq])return fire();st.cool=.75;st.swing=0;st.hitDone=false;sndSwing(eq);G.X.shot={id:Date.now(),k:eq}};
function melee(){const d=aimDir();for(const o of G.others()){const dx=o.x-S.x,dz=o.z-S.z,m=Math.hypot(dx,dz);if(m<MELEE[eq]?.range&&(dx*d.x+dz*d.z)/(m||1)>.55){G.send(o.id,'hit',MELEE[eq].dmg);sndHit(eq);for(let i=0;i<5;i++)puff(o.x,1.3,o.z,0x8a1010,.4,.4,.8);say('صبت '+(G.label?G.label(o.id,o):o.name||'لاعب'));break}}}
addEventListener('contextmenu',e=>{if(GUNS[eq]&&e.target===R.domElement)e.preventDefault()});
addEventListener('mousedown',e=>{if(!eq||!started||menu())return;if(e.button===2&&GUNS[eq])st.aim=true;if(e.button===0&&e.target===R.domElement&&document.pointerLockElement===R.domElement){st.trig=true;G.attack()}});
addEventListener('mouseup',e=>{if(e.button===2)st.aim=false;if(e.button===0)st.trig=false});addEventListener('keyup',e=>{if(e.code==='KeyF')st.trig=false});addEventListener('blur',()=>st.aim=st.trig=false);
addEventListener('keydown',e=>{if(!eq||!started||e.target.tagName==='INPUT'||menu())return;if(e.code==='KeyF'&&!e.repeat){st.trig=true;G.attack()}if(e.code==='KeyR'&&GUNS[eq]){e.stopImmediatePropagation();reload()}},true);
if(matchMedia('(pointer:coarse)').matches){const mk=(t,bottom,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='position:fixed;right:84px;bottom:'+bottom+'px;width:52px;height:52px;border-radius:50%;font-size:20px;padding:0;z-index:3;display:none';b.onpointerdown=e=>{e.preventDefault();f()};document.body.append(b);return b};const a=mk('🎯',140,()=>st.aim=!st.aim),r=mk('🔄',80,reload);setInterval(()=>a.style.display=r.style.display=GUNS[eq]?'block':'none',300)}
// ===== السلاح بيد اللاعبين (منظور ثالث) =====
function body(p,k){if(p.wk===(k||null))return;if(p.wm){p.wm.parent.remove(p.wm);p.wm=null}p.wk=k||null;if(!BUILD[k])return;const w=BUILD[k]();w.right.visible=false;if(w.left)w.left.visible=false;p.wm=w.g;
 if(k==='tariq'){w.g.position.set(.2,1.36,.56);w.g.rotation.set(0,Math.PI,0);p.g.add(w.g)}else if(GUNS[k]){w.g.position.set(.19,1.2,.14);w.g.rotation.set(0,Math.PI,0);p.g.add(w.g)}else{p.elbows[1].add(w.g);w.g.position.set(0,-.3,.03);w.g.rotation.set(2.5,0,0)}}
const posed=(p,k,sw)=>{if(k==='tariq'){p.arms[1].rotation.set(-1.5,0,0);p.elbows[1].rotation.x=0}else if(GUNS[k]){p.arms[1].rotation.set(-.45,0,.1);p.elbows[1].rotation.x=-1.2;p.arms[0].rotation.set(-1.15,0,-.5);p.elbows[0].rotation.x=-.45}else if(k&&sw>0){p.arms[1].rotation.set(-2.6+(1-sw)*2.4,0,0);p.elbows[1].rotation.x=-.5}};
const sh=new Map();
const scope=document.createElement('div');scope.style.cssText='position:fixed;inset:0;z-index:2;display:none;pointer-events:none;background:linear-gradient(#000,#000) center/1px 100% no-repeat,linear-gradient(#000,#000) center/100% 1px no-repeat,radial-gradient(circle,transparent 0 36vmin,#000 36.4vmin)';document.body.append(scope);
const view0=view;view=(dt,m)=>{view0(dt,m);body(P,eq);if(!W)scope.style.display='none';posed(P,eq,st.swing>=0?1-st.swing/.5:0);
 for(const o of G.others()){const e=others.get(String(o.id));if(!e)continue;const k=BUILD[o.weapon]?o.weapon:null;body(e.p,k);let r=sh.get(o.id);if(!r){r={id:o.shot?.id,t:0};sh.set(o.id,r)}
  if(o.shot&&o.shot.id!==r.id){r.id=o.shot.id;r.t=.4;const d=Math.hypot(o.x-S.x,o.z-S.z);if(GUNS[o.shot.k]){if(d<120)sndShot(Math.max(.06,1-d/90),Math.max(700,16000-d*220),d/340,o.shot.k);puff(o.x,1.3,o.z,0xffc060,.3,.12,3)}else if(d<12)sndSwing(o.shot.k)}
  r.t=Math.max(0,r.t-dt);posed(e.p,k,r.t/.4)}
 if(!W)return;const fp=S.view===0;if(fp)arm.visible=false;
 if(st.trig&&GUNS[eq]?.auto&&st.cool<=0)G.attack();
 st.cool=Math.max(0,st.cool-dt);st.a+=((st.aim?1:0)-st.a)*Math.min(1,dt*11);st.kick*=Math.exp(-dt*9);st.raise=Math.max(0,st.raise-dt*3.2);const back=st.rk*Math.min(1,dt*6);st.rk-=back;pitch-=back*.75;
 const scoped=fp&&eq==='sniper'&&st.a>.6;scope.style.display=scoped?'block':'none';if(W)W.g.visible=!scoped;
 if(fp&&GUNS[eq]&&st.a>.01){cam.fov=72-(eq==='sniper'?58:27)*st.a;cam.updateProjectionMatrix();vc.fov=52-14*st.a}else{vc.fov=52;if(cam.fov<20){cam.fov=72;cam.updateProjectionMatrix()}}$('cross').style.display=fp&&st.a<.4?'block':'none';
 st.bob+=m?dt*9:0;const bx=m?Math.cos(st.bob)*.008:0,by=(m?Math.abs(Math.sin(st.bob))*.011:Math.sin(performance.now()/900)*.0025),k=1-st.a*.85;
 const h=W.hip,a=W.ads||h,mix=i=>h[i]+(a[i]-h[i])*st.a;let x=mix(0)+bx*k,y=mix(1)+by*k-st.raise*.3,z=mix(2),rx=mix(3),ry=mix(4),rz=mix(5);
 z+=st.kick*.11;y+=st.kick*.018*k;rx+=st.kick*(.13-.08*st.a)+st.raise*.7;
 if(st.act!=null&&st.act>=0){st.act+=dt;const t=st.act,pulse=(a,b)=>t>a&&t<b?Math.sin((t-a)/(b-a)*Math.PI):0;
  if(W.pump)W.pump.position.z=pulse(.3,.68)*.1;else if(W.slide)W.slide.position.z=pulse(0,.09)*(eq==='tariq'?.045:.035);if(t>.7)st.act=-1}
 if(st.reload>=0&&eq!=='brno'){st.reload+=dt;const c=GUNS[eq],t=st.reload,d=Math.min(1,t*4,(c.reload-.1-t)*4);y-=d*.035;rz+=d*.45;rx+=d*.2;
  if(W.mag)W.mag.position.y=-Math.max(0,Math.min(1,(t-.25)*5,(c.reload*.65-t)*5))*.22;if(W.pump)W.pump.position.z=t>c.reload-.6&&t<c.reload-.2?.1:0;
  if(t>c.reload){st.reload=-1;fill(eq);if(W.mag)W.mag.position.y=0;hud2()}}
 if(st.bolt>=0&&W.bolt){st.bolt+=dt;const t=st.bolt-.32,sm=v=>Math.max(0,Math.min(1,v)),up=sm(t/.12)-sm((t-.56)/.12),pull=sm((t-.14)/.14)-sm((t-.38)/.16);W.bolt.rotation.z=up*1.2;W.bolt.position.z=pull*.1;
  W.right.position.set(.002+up*.055,-.012+up*.05,.028+up*.035+pull*.1);rz+=up*.16*(1-st.a*.6);if(!st.ejected&&pull>.8){st.ejected=true;shell(W.g.localToWorld(V3(.02,.08,-.03)));}if(t>.72){st.bolt=-1;W.bolt.rotation.z=0;W.bolt.position.z=0;W.right.position.set(.002,-.012,.028)}}
 if(st.reload>=0&&eq==='brno'){st.reload+=dt;const t=st.reload,d=Math.min(1,t*4,(2.3-t)*4);y-=d*.04;rz+=d*.55;rx+=d*.18;W.bolt.rotation.z=t>.1&&t<2?1.2:0;W.bolt.position.z=t>.3&&t<1.85?.1:0;const i=t>.6&&t<1.75?Math.abs(Math.sin((t-.6)/.22*Math.PI)):0;W.right.position.set(.002+d*.05,-.012+d*.09+i*.02,.028-d*.02);
  if(t>2.3){st.reload=-1;fill('brno');W.bolt.rotation.z=0;W.bolt.position.z=0;W.right.position.set(.002,-.012,.028);hud2()}}
 if(st.swing>=0){st.swing+=dt;const t=st.swing,up=Math.min(1,t/.13),cut=Math.max(0,Math.min(1,(t-.13)/.15)),rest=Math.max(0,Math.min(1,(t-.36)/.25)),w=(1-rest);
  if(eq!=='mik'){x+=(up*.06-cut*.42)*w;y+=(up*.16-cut*.3)*w;z-=cut*.1*w;rx+=(up*.55-cut*1.9)*w;ry+=(-up*.5+cut*1.4)*w;rz+=(-up*.5+cut*.9)*w}else{x-=cut*.12*w;y+=(up*.14-cut*.2)*w;z-=cut*.16*w;rx+=(up*.9-cut*2.2)*w;rz+=cut*.2*w}
  if(!st.hitDone&&t>.24){st.hitDone=true;melee()}if(t>.62)st.swing=-1}
 W.g.position.set(x,y,z);W.g.rotation.set(rx,ry,rz);
 flash.visible=(flash.userData.t-=dt)>0;if(flash.visible){flash.position.copy(W.g.localToWorld(W.muzzle.clone()));flash.scale.setScalar(.16+Math.random()*.1)}vf.position.copy(flash.position);vf.intensity*=Math.exp(-dt*22);
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;f.v.y+=(f.g||0)*dt;f.m.position.addScaledVector(f.v,dt);if(f.spin){f.m.rotation.x+=f.spin*dt;f.m.rotation.z+=f.spin*.6*dt}if(f.grow){f.m.scale.addScalar(f.grow*dt);f.m.material.opacity=f.fade*f.life/f.max}if(f.life<=0){vs.remove(f.m);fx.splice(i,1)}}
 vd.intensity=.25+sun.intensity*.65;vh.intensity=.3+hemi.intensity*.7};
G.gun={get:()=>({eq,ammo:loaded[eq],...st})};
})();
