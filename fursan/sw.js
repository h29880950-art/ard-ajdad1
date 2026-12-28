// الشبكة أولاً حتى توصل التحديثات، والنسخة المحفوظة إذا ماكو نت
const C='fursan4',FILES=['./','index.html','core.js','world.js','chars.js','combat.js','rp.js','inv.js','net.js','manifest.webmanifest','../three.min.js','../peerjs.min.js','../GLTFLoader.js','../SkeletonUtils.js','tex/bark.jpg','tex/brick.jpg','tex/brick_b.jpg','tex/cobble.jpg','tex/cobble_n.jpg','tex/dirt.jpg','tex/dry.jpg','tex/grass.jpg','tex/leaf.png','tex/o_bandit.jpg','tex/o_gambeson.jpg','tex/o_lamellar.jpg','tex/o_leather.jpg','tex/o_mail.jpg','tex/o_peasant.jpg','tex/o_peasant2.jpg','tex/rock_n.jpg','tex/sky.jpg','tex/stone.jpg','tex/stone_n.jpg','tex/water_n.jpg','tex/wood.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
