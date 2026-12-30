/* WeatherApp service worker: офлайн-оболочка + последний ответ погодных API. */
"use strict";
const SHELL = "weather-shell-v1";
const DATA = "weather-data-v1";
const SHELL_FILES = ["/", "/index.html", "/style.css", "/app.js", "/manifest.webmanifest", "/icon.svg"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL)
      .then((c) => c.addAll(SHELL_FILES))
      .then(() => self.skipWaiting())
      .catch(() => {}) /* без сети установка всё равно завершается */
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== DATA).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const isApi = /open-meteo\.com|rainviewer\.com|bigdatacloud\.(com|net)/.test(url.hostname);
  if (isApi) {
    // API: сеть, успех — обновить кэш данных; офлайн — последний успешный ответ
    e.respondWith(
      fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(DATA).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() =>
        caches.match(e.request).then((hit) => hit || Response.error())
      )
    );
    return;
  }
  if (url.origin === location.origin) {
    // оболочка: из кэша сразу, обновление в фоне
    e.respondWith(
      caches.match(e.request).then((hit) => {
        const fetching = fetch(e.request).then((res) => {
          const copy = res.clone();
          caches.open(SHELL).then((c) => c.put(e.request, copy)).catch(() => {});
          return res;
        }).catch(() => hit);
        return hit || fetching;
      })
    );
  }
});
