// 설치 버튼용 최소 서비스워커: 캐시하지 않고 항상 네트워크에서 최신을 받음
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request))});
