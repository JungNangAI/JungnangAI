const CACHE='upmujeon-v6';
const SHELL=['./','./index.html','./guide.html','./changelog.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).catch(()=>{})).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  let url; try{ url=new URL(req.url);}catch(_){return;}
  if(url.origin!==self.location.origin) return; // Supabase·폰트 등은 그대로
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{try{if(r.ok){const c=r.clone();caches.open(CACHE).then(ch=>ch.put(req,c));}}catch(_){}return r;}).catch(()=>caches.match(req,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(r=> r || fetch(req).then(resp=>{try{if(resp.ok){const c=resp.clone();caches.open(CACHE).then(ch=>ch.put(req,c));}}catch(_){}return resp;}).catch(()=>r)));
});
