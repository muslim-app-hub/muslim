const V="p10";const CORE=["dhikr.json", "hero.webp", "quran.webp", "logo.png", "mosque.webp", "banner.webp", "mushaf.js", "player.html", "app.css", "index.html", "AmiriQuran.ttf", "Tajawal-R.ttf", "Tajawal-B.ttf", "asma.json", "pl_top.webp", "app.js", "pl_bot.webp", "lantern.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||r.headers.has("range"))return;const u=new URL(r.url);if(u.origin!==location.origin||/\.mp3$/.test(u.pathname))return;
e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match("index.html"))))});
