const CACHE='brightpath-v2';
const ROOT=new URL('./',self.registration.scope);
const CORE=['./','./index.html','./offline.css','./offline.js','./manifest.webmanifest','./brightpath-icon.svg','./philippines-learning-landscape.svg','./icons/brightpath-192.png','./icons/brightpath-512.png'].map(path=>new URL(path,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('brightpath-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response}).catch(()=>event.request.mode==='navigate'?caches.match(new URL('./index.html',ROOT).href):Response.error())))});
