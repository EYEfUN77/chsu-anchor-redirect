// 옛 주소에 설치된 서비스 워커 정리 후 새 주소로 이동
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();for(var k of ks)await caches.delete(k);await self.registration.unregister();var cs=await self.clients.matchAll({type:'window'});cs.forEach(function(c){try{var u=new URL(c.url);c.navigate('https://anchor.eyefun.org'+u.pathname+u.search+u.hash)}catch(x){}})})())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate'){var u=new URL(e.request.url);e.respondWith(Response.redirect('https://anchor.eyefun.org'+u.pathname+u.search,301))}});
