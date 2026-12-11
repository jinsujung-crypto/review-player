// 설치 버튼용 최소 서비스워커: 캐시하지 않고 항상 네트워크에서 최신을 받음(v57: 페이지·version.json은 브라우저 캐시도 건너뜀)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.mode==='navigate'||/version\.json/.test(r.url)){e.respondWith(fetch(r.url,{cache:'no-store',credentials:'same-origin'}).catch(()=>fetch(r)));return}
  e.respondWith(fetch(r))});
