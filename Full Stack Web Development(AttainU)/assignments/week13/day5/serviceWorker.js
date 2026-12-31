const cacheName="todoey-cache";
const cacheFiles = [
    '/',
    '/index.html',
    '/app.js'
];
self.addEventListener("install", event => {
    const cacheRequests = async () => {
    const todoeyCache = await caches.open(cacheName);
    await todoeyCache.addAll(cacheFiles);
    }
    event.waitUntill(
        cacheRequests()
    );
});
self.addEventListener("activate", event => {

})

self.addEventListener("fetch", event => {

});