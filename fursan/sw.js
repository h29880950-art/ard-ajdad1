// الشبكة أولاً حتى توصل التحديثات، والنسخة المحفوظة إذا ماكو نت
const C='fursan',FILES=['./','index.html','core.js','world.js','chars.js','combat.js','rp.js','net.js','manifest.webmanifest','../three.min.js','../peerjs.min.js','../GLTFLoader.js','../SkeletonUtils.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
