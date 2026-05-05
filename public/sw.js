self.addEventListener("install", function (event) {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});

self.addEventListener("sync", function (event) {
  if (event.tag === "background-sync") {
    event.waitUntil(doBackgroundSync());
  }
});

function doBackgroundSync() {
  return fetch("/api/sync")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      // Background sync completed
    })
    .catch(function (error) {
      // Background sync failed
    });
}
