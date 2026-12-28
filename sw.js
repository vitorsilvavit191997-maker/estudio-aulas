// Guarda o aplicativo no aparelho para abrir sem internet. Mude a versão a cada atualização.
var CX='estudio-aulas-v5',ARQ=['./','index.html','config.js','manifest.webmanifest','icone-192.png','icone-512.png'];
addEventListener('install',function(e){e.waitUntil(caches.open(CX).then(function(c){return c.addAll(ARQ.map(function(a){return new Request(a,{cache:'reload'})}))}).then(function(){return skipWaiting()}))});
addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('estudio-aulas-')===0&&n!==CX}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}))});
addEventListener('fetch',function(e){
 if(e.request.method!=='GET'||e.request.url.indexOf(registration.scope)!==0)return;
 e.respondWith(caches.open(CX).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(g){return g||fetch(e.request)})}));
});
