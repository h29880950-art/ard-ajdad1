// أشكال بشر حقيقية (Microsoft Rocketbox، ترخيص MIT) تتحرك وية هيكل اللعبة
(()=>{
const MODEL={'دشداشة بيضة':'m19','دشداشة رصاصي':'m21','دشداشة جوزي':'m15','ملابس شغل':'m05','شبابي':'m09','شرطة':'pol','شيخ العشيرة':'m21','أفندي بغدادي':'bus','زي كردي':'m05','أسود الرافدين':'m10','عباية عراقية':'f06','مسعف':'ems'};
// أهل القرية بلا اسم لبس: نختار حسب شكلهم
function pick(o){if(MODEL[o.n])return MODEL[o.n];if(o.head==='abaya')return'f06';if(o.robe!=null)return o.head==='black'?'m21':o.head==='red'?'m19':'m15';
 return o.shirt===0x55603a?'pol':o.shirt===0xf6f6f6?'doc':o.shirt===0xe8e4da?'bus2':o.shirt===0xb8352a?'m10':'m07'}
const loader=new THREE.GLTFLoader(),texL=new THREE.TextureLoader(),cache={};
const tex=(k,n,ext)=>{const t=texL.load('models/'+k+'_'+n+'.'+ext);t.flipY=false;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
function model(k){return cache[k]||(cache[k]=new Promise((ok,no)=>loader.load('models/'+k+'.glb',g=>{const mats={};g.scene.traverse(m=>{if(!m.isMesh)return;const part=m.material.name.split('_').pop();
   if(!mats[part]){const alpha=part==='opacity';mats[part]=new THREE.MeshStandardMaterial({skinning:true,map:tex(k,part+'_color',alpha?'png':'jpg'),roughness:part==='head'?.62:.85,metalness:0,alphaTest:alpha?.45:0,side:alpha||part==='keffiyeh'?THREE.DoubleSide:THREE.FrontSide})}
   m.material=mats[part];m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false});ok(g.scene)},undefined,e=>{delete cache[k];no(e)})))}
const Q=()=>new THREE.Quaternion(),V=()=>new THREE.Vector3(),live=[];
// العظم : [المفصل اللي يحركه، العظم التالي حتى نعدل وقفته]
function rig(root){const bones={};root.traverse(b=>{if(b.isBone||b.name.startsWith('Bip01'))bones[b.name.replace(/_/g,' ')]=b});
 root.updateMatrixWorld(true);const list=[],pos=b=>b.getWorldPosition(V());
 for(const[side,i,sx]of[['R',0,-1],['L',1,1]])for(const[name,child,dir,joints]of[['UpperArm','Forearm',[sx*.07,-1,0],['arms']],['Forearm','Hand',[sx*.03,-1,.04],['arms','elbows']],['Thigh','Calf',[0,-1,0],['legs']],['Calf','Foot',[0,-1,-.02],['legs','knees']]]){
  const b=bones['Bip01 '+side+' '+name],c=bones['Bip01 '+side+' '+child];if(!b||!c)continue;
  const d=pos(c).sub(pos(b)).normalize(),align=Q().setFromUnitVectors(d,V().fromArray(dir).normalize()),rest=b.getWorldQuaternion(Q());
  list.push({b,i,joints,base:align.multiply(rest),parentRest:b.parent.getWorldQuaternion(Q()),want:Q(),parentBone:null})}
 for(const e of list)e.parentBone=list.find(o=>o.b===e.b.parent)||null;return list}
const tmp=Q(),inv=Q();
function drive(e){const{p,list}=e;for(const r of list){tmp.set(0,0,0,1);for(const j of r.joints)tmp.multiply(p[j][r.i].quaternion);r.want.copy(tmp).multiply(r.base);
  inv.copy(r.parentBone?r.parentBone.want:r.parentRest).invert();r.b.quaternion.copy(inv).multiply(r.want)}}
function dressUp(p){const k=pick(p.o),old=[];p.g.traverse(m=>{if(m.isMesh&&m!==p.carry)old.push(m)});
 model(k).then(scene_=>{const root=THREE.SkeletonUtils.clone(scene_);
  // الطول الحقيقي والرجلين على الأرض
  const box=new THREE.Box3();root.updateMatrixWorld(true);root.traverse(b=>{if(b.isBone)box.expandByPoint(b.getWorldPosition(V()))});
  const h=(k==='f06'?1.72:1.82),s=h*.93/(box.max.y-box.min.y);
  const list=rig(root),holder=new THREE.Group();holder.scale.setScalar(s);holder.position.y=-box.min.y*s;holder.add(root);p.g.add(holder);
  old.forEach(m=>m.visible=false);const e={p,list,holder};live.push(e);drive(e)}).catch(()=>{})}
// أسماء اللبس تطابق الشكل الجديد
{const R_={'دشداشة رصاصي':'دشداشة وعگال','دشداشة جوزي':'ثوب وعرقچين','ملابس شغل':'ملابس شغل (سترة)','زي كردي':'يلك'};for(const b of $('skins').children)if(R_[b.textContent])b.textContent=R_[b.textContent]}
window.dressUp=dressUp;(window.PEOPLE||[]).forEach(dressUp);
const render=R.render.bind(R);R.render=(s,c)=>{if(s===scene)for(let i=live.length-1;i>=0;i--){const e=live[i];if(!e.p.g.parent){live.splice(i,1);continue}if(e.p.g.visible)drive(e)}render(s,c)};
})();
