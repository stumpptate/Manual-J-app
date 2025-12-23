self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("manualj").then(cache =>
      cache.addAll([
        "index.html",
        "style.css",
        "manualj.js"
      ])
    )
  );
});
