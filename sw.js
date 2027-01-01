const C='cacador-v4';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONTE='https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
 await c.addAll(BASE);
 try{const r=await fetch(FONTE);const css=await r.clone().text();await c.put(FONTE,r);
 await c.addAll([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}catch(x){}
}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cacador-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const rede=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.waitUntil(rede.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreVary:true}).then(m=>m||rede));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus():clients.openWindow('./')))});
