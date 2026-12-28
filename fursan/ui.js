// القوائم بنمط ماونت اند بليد: شخص يحچي وياك، وخيارات بجانبه
const NPCS={market:['أبو جاسم التاجر',{m:'m07',outfit:'peasant2'},'هلا بيك! عندي من خير العراق. اشتري من الرخيص وبيع بالغالي.'],
 smith:['الأسطة كاظم الحدّاد',{m:'m05',outfit:'leather'},'الحديد ما يخون صاحبه. شتريد أصنعلك؟'],
 tavern:['أبو حيدر الخانچي',{m:'m10',outfit:'gambeson',tint:0x9a7a5a},'تفضل استريح. عندي رجال يدورون شغل وتشريب حار.'],
 lord:['صاحب الديوان',{m:'m05',outfit:'lamellar'},'ادنُ مني. الديوان يحتاج رجال يعتمد عليهم.'],
 elder:['المختار',{m:'m10',outfit:'peasant'},'يا ولدي، اللي يشتغل ما يجوع.'],
 food:['أم علي الخبّازة',{m:'f06',female:true,tint:0x9a5a4a},'الخبز طالع من التنور هسه، لو تريد تشتغل وياي؟'],
 clothier:['أبو زيد البزّاز',{m:'m07',outfit:'peasant'},'الهيبة تبدي من الهدوم.'],
 stable:['سايس الاسطبل',{m:'m05',outfit:'leather'},'الخيل معقود بنواصيها الخير. تفضل شوف.'],
 throne:['حارس القلعة',{m:'m07',outfit:'mail'},'هاي قلعتك، وأهلها بأمرك.']};
const portraits={};
function portrait(look,img,tries=0){const key=JSON.stringify(look);if(portraits[key]){img.src=portraits[key];return}
 model(look.m).then(src=>{try{thumb('weapon:club');const root=THREE.SkeletonUtils.clone(src);root.traverse(m=>{if(m.isMesh&&m.userData.part==='body'){if(look.outfit)m.material=dressed(m.material,look.outfit);if(look.tint!=null)m.material=tinted(m.material,look.tint)}});
  const waiting=[];root.traverse(m=>{if(m.isMesh){const t=m.material.map;if(t&&!(t.image&&(t.image.complete??true)&&t.image.width))waiting.push(t)}});
  if(waiting.length&&tries<40){setTimeout(()=>portrait(look,img,tries+1),250);return}
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff2dc,0x3a2a1a,1.1));const l=new THREE.DirectionalLight(0xffe2b0,1.3);l.position.set(2,3,4);sc.add(l,root);root.updateMatrixWorld(true);
  let head=null;root.traverse(b=>{if(b.isBone&&/Head$/.test(b.name))head=head||b});const h=head.getWorldPosition(new THREE.Vector3()),bb=new THREE.Box3();root.traverse(b=>{if(b.isBone)bb.expandByPoint(b.getWorldPosition(new THREE.Vector3()))});const u=(bb.max.y-bb.min.y)/1.65;
  const c=new THREE.PerspectiveCamera(30,1,.01*u,20*u);c.position.set(h.x,h.y+.02*u,h.z+1.25*u);c.lookAt(h.x,h.y-.07*u,h.z);tR.setSize(220,220);tR.render(sc,c);portraits[key]=tR.domElement.toDataURL();tR.setSize(176,100);img.src=portraits[key]}catch(e){console.warn('portrait',e.message)}}).catch(()=>{})}
const el=(t,c,txt,p)=>{const e=document.createElement(t);if(c)e.className=c;if(txt!==undefined)e.textContent=txt;if(p)p.append(e);return e};
function panel(title,rows){document.exitPointerLock?.();$('inv').style.display='none';$('adm').style.display='none';const p=$('panel'),same=p.dataset.t===title&&p.style.display==='flex',scroll=same?p.querySelector('.opts')?.scrollTop||0:0;p.dataset.t=title;p.style.display='flex';p.innerHTML='';
 const own=/^(⚔️|🧰)/.test(title),info=own?null:NPCS[near?.kind],look=info?info[1]:LOOKS[S.look??0];
 el('h2',null,title,p);const who=el('div','who',undefined,p),pic=el('img','face',undefined,who);portrait(look,pic);const say_=el('div','speech',undefined,who);el('b',null,info?info[0]:S.name,say_);el('p',null,info?'«'+info[2]+'»':'هاي حالك وحال رجالك.',say_);
 const list=el('div','opts',undefined,p);
 for(const r of rows){const d=el('div','row',undefined,list),t=el('span',null,r[0],d);if(r[2])el('small',null,r[2],t);const bs=el('span','acts',undefined,d);
  for(const[label,fn,off]of r[1]||[]){const b=el('button',null,label,bs);b.disabled=!!off;b.onclick=()=>{fn();save();hud()}}}
 list.scrollTop=scroll;const f=el('div','pfoot',undefined,p);el('span',null,'💰 '+fmt(S.gold),f);el('span',null,'⚖️ '+bagCount()+'/'+BAGMAX(),f);const c=el('button',null,'غادر ✖',f);c.onclick=closeUI}
