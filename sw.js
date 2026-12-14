// ที่อยู่นี้เลิกใช้แล้ว: ล้างแคชเก่า ถอนตัวเอง และพาผู้ใช้ไปที่อยู่ใหม่
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    try { c.navigate('https://tiewkohkret.github.io/' + new URL(c.url).hash); } catch (_) {}
  }
})()));
