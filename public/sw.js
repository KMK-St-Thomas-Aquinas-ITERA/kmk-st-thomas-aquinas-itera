console.log("Service Worker loaded");

self.addEventListener("install", function (event) {
  console.log("Service Worker installing...");
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  console.log("Service Worker activating...");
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
      console.log("Background sync completed:", data);
    })
    .catch(function (error) {
      console.log("Background sync failed:", error);
    });
}
