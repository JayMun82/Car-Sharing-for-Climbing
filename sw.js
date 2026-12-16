// 이 저장소는 더 이상 쓰지 않습니다. 새 주소: https://jaymun82.github.io/Santayo/
// 예전 방문자에게 캐시된 구버전 앱이 뜨지 않도록, 기존 캐시를 지우고 스스로 등록을 해제합니다.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch (e) {}
    try {
      await self.registration.unregister();
    } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => c.navigate('https://jaymun82.github.io/Santayo/').catch(() => {}));
    } catch (e) {}
  })());
});
