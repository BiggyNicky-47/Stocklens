importScripts('./ingredient-images.js');

const appCache = 'stocklens-shell-v17';
const shell = [
  './assets/stocklens-primary.svg',
  './','./index.html','./styles.css','./experience.css','./studio.css','./pantry.css','./launch.css','./launch.js',
  './app.js','./recipes.js','./vision.js','./devices.js','./manifest.webmanifest','./assets/launch-primary.svg',
  './assets/brand-bowl-32.png','./assets/brand-bowl-192.png','./assets/brand-bowl-512.png',
  './assets/cam-s1-white.png','./assets/kitchen.jpg',
  './ingredient-images.js','./food-library.js','./pantry-recipes.js','./stock-agent.js','./assets/tomato-eggs.jpg',
  ...Object.values(ingredientImagePaths).map(path => `./${path}`),
  './assets/tomato-chicken.jpg','./assets/spicy-tofu-eggs.jpg','./assets/spicy-salmon.jpg',
  './assets/salmon-bowl.jpg','./assets/tomato-tofu.jpg','./assets/chicken-broccoli.jpg',
  './assets/blueberry-yogurt.jpg','./assets/avocado-egg.jpg','./assets/cheese-omelet.jpg'
];
self.addEventListener('install', event=>event.waitUntil(caches.open(appCache).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate', event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) if (key.startsWith('stocklens-shell-') && key!==appCache) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
  const {request} = event;
  if (request.method!=='GET' || new URL(request.url).origin!==self.location.origin) return;
  event.respondWith(fetch(request).then(response=>{
    if(response.ok) {
      const copy=response.clone();
      event.waitUntil(caches.open(appCache).then(cache=>cache.put(request,copy)).catch(()=>{}));
    }
    return response;
  }).catch(async()=>await caches.match(request) || Response.error()));
});
