/* Service worker ShigotoGo: jaringan dulu, cache sebagai cadangan offline. Tidak menyentuh audio, Firebase, atau Worker. */
var CACHE="shigotogo-v2";
self.addEventListener("install",function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(["favicon.png","apple-touch-icon.jpg","splash-light.jpg","splash-dark.jpg"])}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||r.headers.has("range")||/\.mp3$/i.test(u.pathname))return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&res.ok){var c=res.clone();caches.open(CACHE).then(function(ch){ch.put(r,c)})}
    return res;
  }).catch(function(){return caches.match(r).then(function(m){return m||caches.match("./")})}));
});
