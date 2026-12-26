// Znovuzrození království – service worker (offline + aktualizace jen po potvrzení)
const VERSION='0.18.3';
const CACHE='znovuzrozeni-kralovstvi-'+VERSION;
const FONTS='znovuzrozeni-kralovstvi-fonty';
const IMGS='znovuzrozeni-kralovstvi-obrazky';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{
 // index.html musí být v keši, jinak se instalace nepovede a zůstane stará funkční verze
 e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r.ok)return c.put(f,r);if(f.includes('index'))throw new Error('index');}).catch(err=>{if(f.includes('index'))throw err;})))));
 // nová verze čeká, dokud hráč v aplikaci neklepne na „Aktualizovat“
});
// samooprava: když keš zmizí (smazala ji jiná hra ze stejné domény nebo telefon), znovu ji naplní
async function heal(){const c=await caches.open(CACHE);let fixed=0;
 for(const f of FILES){if(await c.match(f))continue;try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,r);fixed++;}}catch(_){}}
 return fixed;}
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting();
 if(e.data==='HEAL')e.waitUntil(heal().then(n=>{if(n>1&&e.source)e.source.postMessage('HEALED');}));});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('znovuzrozeni-kralovstvi-')&&k!==CACHE&&k!==FONTS&&k!==IMGS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 // písmo Bangers z Google Fonts – po prvním načtení funguje i offline
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open(FONTS).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok||n.type==='opaque')c.put(e.request,n.clone());return n;}).catch(()=>Response.error()))));return;}
 if(u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
 // ilustrace ze složky obrazky/ – po prvním zobrazení zůstanou v telefonu (i mezi verzemi)
 if(u.pathname.includes('/obrazky/')){
  e.respondWith(caches.open(IMGS).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n;}).catch(()=>Response.error()))));return;}
 const nav=e.request.mode==='navigate';
 e.respondWith(caches.open(CACHE).then(async c=>{
  const r=await c.match(e.request,{ignoreSearch:true})||(nav?await c.match('./index.html'):null);if(r)return r;
  try{const n=await fetch(e.request);if(n.ok&&!u.pathname.endsWith('sw.js')){c.put(nav?'./index.html':e.request,n.clone());if(nav)c.put('./',n.clone());}return n;}
  catch(_){return Response.error();}}));
});
