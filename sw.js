// Lawn Legends service worker: cache-first, so the game runs offline after the first visit.
// Bump VERSION on every release so players get the new files.
const VERSION='ll-v10';
const SHELL=['./','index.html','manifest.webmanifest','vendor/three.min.js','vendor/GLTFLoader.js','vendor/SkeletonUtils.js',
 'assets/fonts/lilita-one-latin-400-normal.woff2','assets/fonts/rubik-latin-400-normal.woff2','assets/fonts/rubik-latin-500-normal.woff2',
 'assets/fonts/rubik-latin-700-normal.woff2','assets/fonts/rubik-latin-900-normal.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// The page itself is network-first (testers always get the newest build); models, fonts and libraries are cache-first.
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const put=res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));}return res;};
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));return;}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(put)));});
