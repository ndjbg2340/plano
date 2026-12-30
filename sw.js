/* Service worker de la app instalable: guarda la app en el celular para que abra sin señal.
   Solo guarda los archivos de la app; los datos de la parcela y las medidas viven en el almacenamiento de la página. */
const VERSION='048e0b62';
const CACHE='plano-'+VERSION;
const ARCHIVOS=["./", "./index.html", "./fonts/archivo-latin.woff2", "./fonts/barlow-semi-condensed-400.woff2", "./fonts/barlow-semi-condensed-500.woff2", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-192.png", "./icons/icon-maskable-512.png", "./manifest.webmanifest"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS.map(u=>new Request(u,{cache:'reload'})))));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('plano-')&&k!==CACHE).map(k=>caches.delete(k)))));
});
self.addEventListener('message',e=>{if(e.data==='actualizar')self.skipWaiting()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(x=>x||fetch(r)));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true})).then(x=>x||fetch(r)));
});
