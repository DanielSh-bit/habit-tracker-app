const CACHE_NAME = "levelup-cache-v165";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js?v=165",
  "./levelup-game.css?v=165",
  "./levelup-game.js?v=165",
  "./levelup-reminders.js?v=165",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./intro.mp4",
  "./day-complete-dragon.mp4"
];

self.addEventListener("install", function(event) {
  self.skipWaiting();

  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function(event) {
  event.respondWith(
    fetch(event.request)
      .then(function(response) {
        return response;
      })
      .catch(function() {
        return caches.match(event.request);
      })
  );
});

self.addEventListener("push", function(event) {
  let data = {
    title: "LevelUp",
    body: "יש לך עדכון חדש",
    url: "./"
  };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (error) {
      data.body = event.data.text();
    }
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "LevelUp", {
      body: data.body || "יש לך עדכון חדש",
      icon: "./icon-512.png",
      badge: "./icon-192.png",
      tag: typeof data.tag === "string" ? data.tag : undefined,
      data: {
        url: data.url || "./"
      }
    })
  );
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();

  const targetUrl = event.notification.data && event.notification.data.url
    ? event.notification.data.url
    : "./";

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(function(clientList) {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }

      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});


