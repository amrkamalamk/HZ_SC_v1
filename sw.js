
const CACHE_NAME = 'horizonscope-cache-v2';
const urlsToCache = ['/', '/index.html'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

// Listener for Periodic Background Sync
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'mos-check') {
    event.waitUntil(checkMOSInBackground());
  }
});

async function checkMOSInBackground() {
  // 1. Check if any window is already open/active
  const windowClients = await clients.matchAll({ type: 'window' });
  const isAppOpen = windowClients.some(client => client.visibilityState === 'visible');
  
  // If app is open, it handles its own polling. 
  // We return early to preserve API Quota.
  if (isAppOpen) return;

  // 2. Best-effort background check
  // In a real enterprise scenario, we'd retrieve encrypted creds from IndexedDB here.
  // For this environment, we rely on the main app triggering notifications when active.
  console.log('[SW] Periodic check triggered. App is closed. Quota protected.');
}

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
