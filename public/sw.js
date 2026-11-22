const CACHE_NAME = "smart-swim-health-v1";
const APP_SHELL = [
  "/",
  "/auth",
  "/pain-tracker",
  "/recovery-journal",
  "/injury-education",
  "/manifest.json"
];
const EXTERNAL_ASSETS = [
  "https://media.post.rvohealth.io/wp-content/uploads/2023/08/400x400_Sleeper_Stretch_Sleeper_Stretch.gif",
  "https://i.ytimg.com/vi/Pg0JvLSfWwM/maxresdefault.jpg",
  "https://digitaldentistrynm.com/wp-content/uploads/2019/08/doorway-stretches.jpg",
  "https://workoutguru.fit/wp-content/uploads/2023/10/child-pose-male-video-exercise-guide-tips-2-1536x864.jpg",
  "https://samarpanphysioclinic.com/wp-content/uploads/2019/02/Neck-tilt-side-to-side.gif",
  "https://fitnessprogramer.com/wp-content/uploads/2021/07/Rotating-Neck-Stretch.gif",
  "https://images.ctfassets.net/yixw23k2v6vo/39MBSncaS8H8Jpl4CLUDcZ/0a45e20d6313a125ccc094c790159d9a/CHIN_TUCK.jpg",
  "https://bodyworksprime.com/wp-content/uploads/neck-flexion.jpg",
  "https://gymvisual.com/img/p/9/1/4/5/9145.gif",
  "https://media.tenor.com/LPwFzdwK9AEAAAAM/cat-cow-stretch.gif",
  "https://fitnessprogramer.com/wp-content/uploads/2021/02/Piriformis-Stretch.gif",
  "https://liftmanual.com/wp-content/uploads/2023/04/pigeon-hip-stretch.gif",
  "https://cdn.jefit.com/assets/img/exercises/gifs/908.gif",
  "https://1.bp.blogspot.com/-wVHDJ8nFnrE/XstqWIG4m-I/AAAAAAAAD0c/WRDNcCAOXOcCZzfGXjSojde5K7J25LcKQCLcBGAsYHQ/s1600/butterfly.gif",
  "https://cdn-prod.medicalnewstoday.com/content/images/articles/326/326922/a-gif-of-a-figure-4-stretch.gif",
  "https://www.spotebi.com/wp-content/uploads/2015/03/quad-stretch-exercise-illustration.gif",
  "https://gymvisual.com/img/p/1/8/3/3/8/18338.gif"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then((cache) => Promise.all(EXTERNAL_ASSETS.map((asset) =>
        fetch(asset, { mode: "no-cors" })
          .then((response) => cache.put(asset, response))
          .catch(() => undefined)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);
  const isExternalAsset = EXTERNAL_ASSETS.includes(requestUrl.href);
  if (requestUrl.origin !== self.location.origin && !isExternalAsset) return;

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || (networkResponse.status !== 200 && networkResponse.type !== "opaque")) {
          return networkResponse;
        }

        const responseCopy = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseCopy));
        return networkResponse;
      }).catch(() => {
        if (event.request.mode === "navigate") return caches.match("/");
        return Response.error();
      });
    })
  );
});
