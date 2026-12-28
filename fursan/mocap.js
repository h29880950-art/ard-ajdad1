// حركات مصورة من ناس حقيقيين (Microsoft Rocketbox - MIT): وقوف، مشي، ركض، ركض سريع
let MOCAP=null;
fetch('anim.json').then(r=>r.json()).then(j=>{for(const k in j.clips){const c=j.clips[k],s=atob(c.q),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);c.data=new Int16Array(u.buffer)}MOCAP=j}).catch(e=>console.warn('anim',e.message));
const mqa=new THREE.Quaternion(),mqb=new THREE.Quaternion(),mqc=new THREE.Quaternion(),mqd=new THREE.Quaternion(),mv=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
function mocapRig(c){const by={};c.holder.traverse(b=>{if(b.isBone&&!by[b.name])by[b.name]=b});const list=Object.values(by);c.holder.updateMatrixWorld(true);
 const pel=by['Bip01_Pelvis'];
 c.m={by,rest:list.map(b=>[b,b.quaternion.clone()]),pel,pelPos:pel.position.clone(),h:pel.getWorldPosition(new THREE.Vector3()).y-c.g.position.y,
  // دوران أبو الحوض والعمود بالنسبة للشخصية (ثابت)
  pw:c.holder.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(pel.parent.getWorldQuaternion(new THREE.Quaternion()))}}
// نرجّع العظام لوضعها الأصلي قبل ما تنحسب الوقفة
function restPose(c){if(!c.m)return;for(const[b,q]of c.m.rest)b.quaternion.copy(q);c.m.pel.position.copy(c.m.pelPos)}
function sample(clip,i,ph,out){const n=clip.n,f=ph*n,a=Math.floor(f)%n,b=(a+1)%n,t=f-Math.floor(f),d=clip.data,B=MOCAP.bones.length,x=(a*B+i)*4,y=(b*B+i)*4,k=1/32767;
 out.set(d[x]*k,d[x+1]*k,d[x+2]*k,d[x+3]*k);mqd.set(d[y]*k,d[y+1]*k,d[y+2]*k,d[y+3]*k);return out.slerp(mqd,t)}
const LOWER=/Pelvis|Thigh|Calf|Foot|Toe/,RARM=/_R_(Clavicle|UpperArm|Forearm|Hand|Finger)/,LARM=/_L_(Clavicle|UpperArm|Forearm|Hand|Finger)/;
// تدوير عظم حول المحور العمودي للشخصية
function yawBone(c,bone,ang){if(!bone||Math.abs(ang)<.001)return;bone.parent.getWorldQuaternion(mqa);c.holder.getWorldQuaternion(mqb);mqa.premultiply(mqb.invert());mqc.setFromAxisAngle(UP,ang);bone.quaternion.premultiply(mqb.copy(mqa).invert().multiply(mqc).multiply(mqa))}
function applyMocap(c,dt,st){if(!c.m||!MOCAP)return 0;const v=st.speed||0,now=performance.now()/1000,dead=!!st.dead,fight=!!(st.atk||st.block),busy=!!(st.work||st.aim||st.carry||st.flinch>0);
 const k=Math.min(1,dt*11),W=c.mw||(c.mw={low:1,up:1,r:1,l:1,yaw:0,v:0,ph:Math.random(),lean:0,h:null});
 W.v+=(v-W.v)*Math.min(1,dt*9);const sp=W.v;
 const low=dead||st.ride||st.work||st.roll>0||(fight&&sp<.35)?0:1,up=dead||st.ride||st.roll>0||fight||busy?0:1,armed=c.want.weapon&&c.want.weapon!=='fist';
 W.low=dead?0:W.low+(low-W.low)*k;W.up=dead?0:W.up+(up-W.up)*k;W.r=dead?0:W.r+((armed?.35:1)*up-W.r)*k;W.l=dead?0:W.l+((c.want.shield?.2:1)*up-W.l)*k;
 // أي حركتين نخلط حسب السرعة
 const C=MOCAP.clips,steps=[['idle',0],['walk',1.45],['run',3.2],['sprint',5.8]];let i=0;while(i<2&&sp>steps[i+1][1])i++;const A=C[steps[i][0]],B=C[steps[i+1][0]];let t=clamp((sp-steps[i][1])/(steps[i+1][1]-steps[i][1]),0,1);if(i===0)t=clamp((sp-.1)/.8,0,1);
 const len=x=>x.speed*x.dur,stride=i===0?len(B):len(A)+(len(B)-len(A))*t,back=(st.fwd??1)<-.35;
 if(sp>.1)W.ph=(W.ph+(back?-1:1)*dt*Math.min(sp/stride,i===0?1.3:1.9)+1)%1;
 const idlePh=(now/C.idle.dur+c.ph*.137)%1,phA=i===0?idlePh:W.ph;
 MOCAP.bones.forEach((name,bi)=>{const b=c.m.by[name];if(!b)return;const w=LOWER.test(name)?W.low:RARM.test(name)?W.r:LARM.test(name)?W.l:W.up;if(w<.003)return;
  sample(A,bi,phA,mqa);if(t>0){sample(B,bi,W.ph,mqb);mqa.slerp(mqb,t)}b.quaternion.slerp(mqa,w)});
 if(W.low>.003){const P=(x,ph)=>{const n=x.n,j=Math.floor(ph*n)%n,m=(j+1)%n,f=ph*n-Math.floor(ph*n),q=x.p;return[0,1,2].map(a=>q[j*3+a]+(q[m*3+a]-q[j*3+a])*f)};
  let p=P(A,phA);if(t>0){const q=P(B,W.ph);p=p.map((a,n)=>a+(q[n]-a)*t)}mv.set(p[0],(p[1]-1)*c.m.h,p[2]).multiplyScalar(W.low/c.holder.scale.x).applyQuaternion(mqc.copy(c.m.pw).invert());c.m.pel.position.copy(c.m.pelPos).add(mv)}
 // المشي الجانبي: الحوض يلتفت باتجاه الحركة والصدر يبقى لگدام
 const fw=st.fwd??1,sd=st.side??0,want=sp>.3&&!dead&&!st.ride?clamp(Math.atan2(back?-sd:sd,Math.abs(fw)),-1.15,1.15):0;W.yaw+=(want-W.yaw)*Math.min(1,dt*8);
 const twist=st.atk?c.j.spine.quaternion.y*.7:0;yawBone(c,c.m.pel,(W.yaw+twist)*(dead?0:1));c.m.pel.updateMatrixWorld(true);yawBone(c,c.m.by['Bip01_Spine'],-W.yaw*(dead?0:1));
 // ميلان الجسم بالدوران
 const h=c.g.rotation.y,dh=W.h==null?0:Math.atan2(Math.sin(h-W.h),Math.cos(h-W.h))/Math.max(dt,.001);W.h=h;const lean=dead||st.ride?0:clamp(-dh*sp*.012,-.16,.16);W.lean+=(lean-W.lean)*Math.min(1,dt*6);c.body.rotation.z=W.lean;
 return W.low}
