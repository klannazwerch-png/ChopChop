// Sorgt dafür, dass Chop Chop auch ohne Empfang startet.
const CACHE='chopchop-v3';
const FB='https://www.gstatic.com/firebasejs/13.5.1/';
const PDF='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const FONTS=['https://fonts.googleapis.com/','https://fonts.gstatic.com/'];
const APP=['./','ki.js','manifest.json','icon-180.png','icon-512.png','icon-round-192.png','icon-round-512.png',
  FB+'firebase-app.js',FB+'firebase-auth.js',FB+'firebase-firestore.js',
  PDF+'pdf.min.js',PDF+'pdf.worker.min.js'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('chopchop-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
// Sofort aus dem Speicher antworten; eigene Dateien im Hintergrund erneuern (neue Version beim nächsten Öffnen).
self.addEventListener('fetch',e=>{
  const req=e.request,url=req.url;
  const own=url.startsWith(self.registration.scope);
  const lib=[FB,PDF,...FONTS].some(p=>url.startsWith(p));
  if(req.method!=='GET'||!(own||lib))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const key=req.mode==='navigate'?'./':req;
    const hit=await c.match(key,{ignoreVary:true});
    if(hit&&!own)return hit;
    const net=fetch(req,own?{cache:'no-cache'}:{}).then(async r=>{
      if(r.ok)await c.put(key,r.clone());
      return r;
    });
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
