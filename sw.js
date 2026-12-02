const CACHE_NAME = 'wuheyouhao-v58';
const urlsToCache = [
  './',
  './index.html',
  './css/style.css?v=36',
  './js/app.js?v=43',
  './data/fortunes.json',
  './audio/youhao.mp3',
  './images/crane_front_v2.jpg',
  './images/crane_back_v2.png',
  './images/fortune_card_crane_gold.jpg',
  './images/seal_tiangong.png',
  './images/icons/icon-192.png?v=5',
  './images/icons/icon-512.png?v=5',
  './images/intro_bg_panorama_v2.png',
  './images/product_xiangji_books.jpg',
  './images/product_wuhe_cards.jpg',
  './images/map_ruisui_11villages.png',
  './images/map_wuhe_satellite.png',
  './images/map_saoba_stones_new.png',
  './images/map_saoba_new_1.png',
  './images/map_saoba_new_2.png',
  './images/map_maibul_stone_new.jpg',
  './images/map_maibul_assembly_hall.jpg',
  './images/map_maibul_church.png',
  './images/map_tropic_park_new.png',
  './images/map_kiispring_new_1.png',
  './images/map_kiispring_new_2.png',
  './images/map_kiispring_new_3.jpg',
  './images/map_kiispring_new_4.jpg',
  './images/map_kiispring_new_5.jpg',
  './images/map_ruisuifarm_1.png',
  './images/map_ruisuifarm_2.png',
  './images/map_ruisuifarm_3.png',
  './images/map_ruisuifarm_4.png',
  './images/map_xiangji_1.jpg',
  './images/map_xiangji_2.jpg',
  './images/map_xiangji_3.jpg',
  './images/map_xiangji_4.jpg',
  './images/map_xiangji_5.jpg',
  './images/map_xiangji_6.jpg',
  './images/book_cover_milopazik.png',
  './images/book_cover_kuairenkuaiyu.jpg',
  './images/book_cover_lalashan_gongzuoji.png',
  './images/book_cover_lalashan_qiyuji.png',
  './images/product_wuhe_wood_tag_v2.png',
  './images/product_wuhe_wood_tag_v3.jpg',
  './images/sakizaya_crane_brand.png',
  './images/contact_info_card.png',
  './images/contact_qrcodes.png',
  './images/product_rizhaojinshan.png',
  './images/product_sanshifo_jintang.png',
  './images/product_bingsi_accessories.png',
  './images/product_wuhe_sachet.png',
  './images/puzzle_wuhe_crane.jpg',
  './images/puzzle_xiangji_stone.jpg',
  './images/puzzle_kiispring_dog.jpg',
  './images/puzzle_pond.jpg',
  './images/puzzle_waterfall.jpg',
  './images/puzzle_bird.jpg',
  './images/puzzle_xiangji_stone2.jpg',
  './images/puzzle_xiangji_stone3.jpg',
  './images/puzzle_xiangji_fayin_stone.jpg',
  './images/puzzle_kiispring_new.jpg',
  './images/puzzle_mountain_rainbow.jpg',
  './images/puzzle_wuhe_qiangong.jpg',
  './images/puzzle_yushan.png',
  './images/puzzle_shideng_yingyue.jpg',
  './images/product_wanfa_weixin_xingen.png',
  './images/puzzle_baoku_kaimen.jpg',
  './images/puzzle_horse_year_couplets.jpg',
  './images/puzzle_meizhou_mazu_seal.jpg',
  './images/puzzle_dari_rulai_zijindan.jpg',
  './images/puzzle_present_buddha_shakyamuni.jpg',
  './images/xiangji_shifu_zhiyin_poster.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(urlsToCache))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => 
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // 排除 .mp4 與影片請求，直接交由瀏覽器原生網路處理（不呼叫 e.respondWith），
  // 避免快取大型影片或干擾 Range (206 Partial Content) 拖曳播放進度
  if (url.pathname.toLowerCase().endsWith('.mp4') || e.request.destination === 'video') {
    return;
  }

  const isNavigate = e.request.mode === 'navigate' || e.request.url.includes('index.html');
  if (isNavigate) {
    e.respondWith(
      fetch(e.request)
        .then(response => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(e.request, responseClone);
            });
          }
          return response;
        })
        .catch(() => caches.match(e.request).then(cached => cached || caches.match('./index.html') || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
