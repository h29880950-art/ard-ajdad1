// الشبكة أولاً حتى توصل التحديثات، والنسخة المحفوظة إذا ماكو نت
const C='ard-ajdad',FILES=['./','index.html','app.js','mod.js','config.js','city.js','life.js','eco.js','voice.js','admin.js','chat.js','real.js','guns.js','hud.js','gunshop.js','club.js','avatar.js','GLTFLoader.js','SkeletonUtils.js','duty.js','theme.js','three.min.js','peerjs.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
