// iCent service worker. Меняйте V при каждом обновлении файла index.html
const V='icent-v3',SHELL=['./','index.html','manifest.webmanifest','icent-180.png','icent-192.png','icent-512.png','privacy.html'];
// если какого-то файла из списка ещё нет в репозитории, обновление всё равно установится
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return; // Supabase, Google и MQTT идут напрямую
  // сначала сеть (с проверкой свежести), кэш только если нет интернета; ошибки (404) в кэш не кладём
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});