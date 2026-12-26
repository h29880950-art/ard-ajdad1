// لوحة مرتبة: المال والوظيفة والمنطقة بس
(()=>{
const css=document.createElement('style');css.textContent=`#stats>#money,#stats>#bag,#stats>#sky,#stats>#online{display:none!important}
#stats{direction:rtl;padding:6px 12px!important;min-width:190px}#info div{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:5px 0;border-bottom:1px solid #ffffff14}#info div:last-child{border:0}
#info span{color:#9aa0aa;font-size:12px;white-space:nowrap}#info b{font-size:14px;white-space:nowrap}#info .cash b{color:#5dff9b;font-size:18px}
@media(pointer:coarse){#stats{min-width:140px;padding:4px 8px!important}#info b{font-size:12px}#info .cash b{font-size:14px}}`;document.head.append(css);
const info=document.createElement('div');info.id='info';$('stats').append(info);
const row=(label,cls)=>{const d=document.createElement('div');d.className=cls||'';const s=document.createElement('span'),b=document.createElement('b');s.textContent=label;d.append(s,b);info.append(d);return b};
const money=row('💵 المال','cash'),job=row('💼 الوظيفة'),area=row('📍 المنطقة');
const RANK={minister:'وزير الداخلية',deputy:'نائب الوزير',lt:'ملازم',soldier:'جندي'};
const JOB={brick:'عامل بناء',deliver:'دليفري',fish:'صياد سمچ',clean:'عامل بلدية',water:'سقّا'};
const jobName=()=>G.medName?.()||RANK[S.rank]||(S.cop?'شرطي':S.brick?JOB.brick:JOB[S.job]||(S.farm?'فلاح':'عاطل'));
function areaName(x=S.x,z=S.z){const inR=(x0,x1,z0,z1)=>x>=x0&&x<=x1&&z>=z0&&z<=z1,room=G.rooms?.findIndex(r=>Math.abs(x-r.x)<r.w/2&&Math.abs(z-r.z)<r.d/2);
 if(room===0)return'مركز الشرطة';if(room===1)return'المستشفى';if(inR(-58,-38,-19.5,-9))return'مرسى الصيادين';if(z<-17)return'الشط';
 if(inR(9.5,16.5,-15,-8.7))return'محل السلاح';if(inR(7,21,6.5,17.5))return'ملهى ليالي بغداد';if(inR(-16,1,-9,6))return'سوق الأجداد';if(inR(26,42,-14,3))return'مركز الشرطة';if(z>92)return'منطقة المزارع';
 if(inR(7,33,43,55))return'الحديقة';if(inR(40,66,43,56))return'الاسطبل';if(inR(2,75,22,80))return'داون تاون';if(inR(-70,-6,22,80))return'حي البيوت';return'القرية'}
G.area=areaName;
setInterval(()=>{money.textContent=fmt(S.money);job.textContent=jobName();area.textContent=areaName()},250);
})();
