// يحفظ التطبيق في التلفون عشان يفتح بسرعة
const C = 'raksha-v1';
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const ours = u.origin === location.origin || u.href.startsWith('https://www.gstatic.com/firebasejs/');
  if (e.request.method !== 'GET' || !ours) return;
  e.respondWith(caches.open(C).then(async c => {
    const old = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; });
    if (old) { e.waitUntil(net.catch(() => {})); return old; }
    return net;
  }));
});
