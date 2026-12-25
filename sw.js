/* 무지개 놀이터 서비스 워커: 오프라인에서도 놀 수 있게 파일을 저장해요 */
const VERSION = 'rainbow-202612260101';
const CORE = ['./', './index.html', './math.html', './hangul.html', './hangul-strokes.js', './brain.html', './arcade.html', './logic.html', './coding.html', './english.html', './science.html', './music.html', './studio.html', './studio-db.js', './coloring-art.js', './dots-data.js', './common.css', './common.js', './voice.js', './chars.js',
  './img/chars/fairy.png', './img/chars/mermaid.png', './img/chars/genie.png', './img/chars/wizard.png',
  './img/chars/elf.png', './img/chars/vampire.png', './img/chars/hero.png', './img/chars/phantom.png',
  './img/chars/robot.png', './img/chars/pixelmon.png', './img/chars/ghost.png', './img/chars/alien.png',
  './img/chars/blue_dragon.png', './img/chars/vermilion_bird.png', './img/chars/black_tortoise.png', './img/chars/white_tiger.png',
  './img/chars/unicorn.png', './img/chars/pegasus.png', './img/chars/nine_tail_fox.png', './img/chars/qilin.png',
  './img/chars/gold_dragon.png', './img/chars/phoenix.png', './img/chars/angel.png', './img/chars/cosmic_whale.png',
  './img/coloring/cat.png', './img/coloring/puppy.png', './img/coloring/dino.png', './img/coloring/unicorn.png',
  './img/coloring/rocket.png', './img/coloring/cake.png', './img/coloring/princess.png', './img/coloring/rainbow_garden.png',
  './img/coloring/bunny.png', './img/coloring/panda.png', './img/coloring/mermaid.png', './img/coloring/castle.png',
  './img/coloring/firetruck.png', './img/coloring/train.png', './img/coloring/icecream.png', './img/coloring/butterfly.png',
  './img/coloring/penguin.png', './img/coloring/koala.png', './img/coloring/fairy.png', './img/coloring/dragon.png',
  './img/coloring/airplane.png', './img/coloring/police.png', './img/coloring/cupcake.png', './img/coloring/flower.png',
  './img/coloring/elephant.png', './img/coloring/giraffe.png', './img/coloring/lion.png', './img/coloring/bear.png',
  './img/coloring/ship.png', './img/coloring/house.png', './img/coloring/whale.png', './img/coloring/donut.png',
  './img/coloring/fox.png', './img/coloring/owl.png', './img/coloring/turtle.png', './img/coloring/octopus.png',
  './img/coloring/pegasus.png', './img/coloring/wizard.png', './img/coloring/robot.png', './img/coloring/alien.png',
  './img/coloring/dolphin.png', './img/coloring/shark.png', './img/coloring/helicopter.png', './img/coloring/excavator.png',
  './img/coloring/bus.png', './img/coloring/balloon.png', './img/coloring/pizza.png', './img/coloring/snowman.png',
  './img/coloring/tp_heart.png', './img/coloring/tp_star.png', './img/coloring/tp_ribbon.png', './img/coloring/tp_cloud.png',
  './img/coloring/tp_berry.png', './img/coloring/tp_music.png', './img/coloring/tp_flower.png', './img/coloring/tp_candy.png',
  './img/coloring/tp_princess.png', './img/coloring/tp_gem.png', './img/coloring/tp_rainbow.png', './img/coloring/tp_moon.png',
  './img/coloring/tp_kitty.png', './img/coloring/tp_bunny.png', './img/coloring/tp_mermaid.png', './img/coloring/tp_ice.png',
  './layout.css', './layout.js', './fit.js', './audio/list.json', './audio/en/list.json', './qr.png', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const isFont = url.hostname.endsWith('googleapis.com') || url.hostname.endsWith('gstatic.com');
  if (url.origin !== location.origin && !isFont) return;
  // 저장된 것을 먼저 주고, 뒤에서 새 버전을 받아 둬요 (stale-while-revalidate)
  e.respondWith(caches.open(VERSION).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: url.origin === location.origin });
    const fetching = fetch(e.request).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached);
    return cached || fetching;
  }));
});
