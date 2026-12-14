const CACHE='mesa-8477f53fce',FILES=["./","index.html","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","fonte0.woff2","fonte1.woff2","fonte2.woff2","fonte3.woff2","fonte4.woff2","fonte5.woff2","fonte6.woff2","fonte7.woff2","fonte8.woff2","fonte9.woff2","fonte10.woff2","fonte11.woff2","fonte12.woff2","fonte13.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mesa-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* outro app do mesmo endereço pode apagar este cache: repõe na próxima abertura com internet */
const ensure=()=>caches.open(CACHE).then(async c=>{if((await c.keys()).length<FILES.length)await c.addAll(FILES)}).catch(()=>{});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.waitUntil(ensure());if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
