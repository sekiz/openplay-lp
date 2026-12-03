// Hero sahneleri ve arayüz metinleri (iki dil yan yana). a: bildirim iğnesinin 1440×810 tasarım alanındaki yeri.
export const SCENES = [
 {
  "id": "race",
  "flat": false,
  "a": [
   1080,
   300
  ],
  "ic": 0,
  "en": {
   "tab": "Rewards",
   "game": "Coast Rally",
   "event": "Ada · Sprint badge",
   "message": "Added to inventory.",
   "copy": "Ada crossed the finish line. The Sprint badge is in her inventory and in the studio panel at the same moment.",
   "panel": "Ada’s inventory",
   "field": "Sprint badge",
   "value": "1 item",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Ödüller",
   "game": "Kıyı Rallisi",
   "event": "Ada · Sprint rozeti",
   "message": "Envantere eklendi.",
   "copy": "Ada finişi geçti. Sprint rozeti aynı anda hem envanterinde hem stüdyo panelinde.",
   "panel": "Ada’nın envanteri",
   "field": "Sprint rozeti",
   "value": "1 adet",
   "studio": "Örnek Stüdyo"
  },
  "fg": {
   "x": 0,
   "y": 489.5,
   "w": 320,
   "h": 320
  }
 },
 {
  "id": "camp",
  "flat": false,
  "a": [
   1060,
   400
  ],
  "ic": 1,
  "en": {
   "tab": "Cloud save",
   "game": "Mountain Trail",
   "event": "Mountain camp",
   "message": "Progress saved.",
   "copy": "Ada reached the camp. Her progress is saved, so she can pick up where she left off on another device.",
   "panel": "Ada’s cloud save",
   "field": "Last checkpoint",
   "value": "Mountain camp",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Bulut kaydı",
   "game": "Dağ Rotası",
   "event": "Dağ kampı",
   "message": "İlerleme kaydedildi.",
   "copy": "Ada kampa ulaştı. İlerlemesi kaydedildi; başka bir cihazda kaldığı yerden devam edebilir.",
   "panel": "Ada’nın bulut kaydı",
   "field": "Son kayıt noktası",
   "value": "Dağ kampı",
   "studio": "Örnek Stüdyo"
  },
  "fg": {
   "x": 0,
   "y": 503.5,
   "w": 320,
   "h": 306.5
  }
 },
 {
  "id": "arcade",
  "flat": false,
  "a": [
   1050,
   478
  ],
  "ic": 2,
  "en": {
   "tab": "Leaderboards",
   "game": "Orbit Pinball",
   "event": "Ada · Personal best",
   "message": "Moved up from 5th to 3rd.",
   "copy": "Ada beat her personal best and moved from 5th to 3rd on the leaderboard.",
   "panel": "Leaderboard",
   "field": "Ada",
   "value": "3rd place",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Skor tabloları",
   "game": "Yörünge Pinball",
   "event": "Ada · Kişisel rekor",
   "message": "5. sıradan 3. sıraya yükseldi.",
   "copy": "Ada kişisel rekorunu kırdı. Skor tablosunda 5. sıradan 3. sıraya yükseldi.",
   "panel": "Skor tablosu",
   "field": "Ada",
   "value": "3. sıra",
   "studio": "Örnek Stüdyo"
  },
  "fg": {
   "x": 1115,
   "y": 500,
   "w": 325,
   "h": 310
  }
 },
 {
  "id": "town",
  "flat": true,
  "a": [
   1015,
   350
  ],
  "ic": 3,
  "en": {
   "tab": "Store",
   "game": "Harbor Market",
   "event": "Ada · Baker’s cart",
   "message": "Bought for 80 Coins.",
   "copy": "Ada bought the baker’s cart for 80 Coins. The purchase and her new balance show up in the studio panel.",
   "panel": "Ada’s purchases",
   "field": "Baker’s cart",
   "value": "80 Coins",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Mağaza",
   "game": "Liman Pazarı",
   "event": "Ada · Fırıncı tezgâhı",
   "message": "80 Akçe’ye satın alındı.",
   "copy": "Ada fırıncı tezgâhını 80 Akçe’ye aldı. Satın alma ve yeni bakiyesi stüdyo panelinde görünüyor.",
   "panel": "Ada’nın satın almaları",
   "field": "Fırıncı tezgâhı",
   "value": "80 Akçe",
   "studio": "Örnek Stüdyo"
  }
 },
 {
  "id": "gate",
  "flat": true,
  "a": [
   1230,
   470
  ],
  "ic": 4,
  "en": {
   "tab": "Accounts",
   "game": "Outer Gate",
   "event": "Ada · Account linked",
   "message": "Guest progress kept.",
   "copy": "Ada started as a guest and linked her account at the gate. Everything she had earned stayed with her.",
   "panel": "Ada’s account",
   "field": "Sign-in method",
   "value": "Google linked",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Hesaplar",
   "game": "Dış Kapı",
   "event": "Ada · Hesap bağlandı",
   "message": "Misafir ilerlemesi korundu.",
   "copy": "Ada misafir olarak başladı, hesabını kapıda bağladı. O ana kadar kazandığı her şey onunla kaldı.",
   "panel": "Ada’nın hesabı",
   "field": "Giriş yöntemi",
   "value": "Google bağlandı",
   "studio": "Örnek Stüdyo"
  }
 },
 {
  "id": "run",
  "flat": true,
  "a": [
   1105,
   290
  ],
  "ic": 5,
  "en": {
   "tab": "Real-time",
   "game": "Night Run",
   "event": "Night Run · Live",
   "message": "4 players connected.",
   "copy": "Four players are running the same rooftops. Positions and chat reach every one of them in real time.",
   "panel": "Live session",
   "field": "Connected players",
   "value": "4",
   "studio": "Sample Studio"
  },
  "tr": {
   "tab": "Gerçek zamanlı",
   "game": "Gece Koşusu",
   "event": "Gece Koşusu · Canlı",
   "message": "4 oyuncu bağlı.",
   "copy": "Dört oyuncu aynı çatılarda koşuyor. Konumlar ve sohbet hepsine gerçek zamanlı ulaşıyor.",
   "panel": "Canlı oturum",
   "field": "Bağlı oyuncular",
   "value": "4",
   "studio": "Örnek Stüdyo"
  }
 }
];

export const UI = {
    tr: { nav: 'Ana gezinti', platform: 'Platform', how: 'Nasıl çalışır', dev: 'Geliştiriciler', blog: 'Blog', docs: 'Dokümantasyon', lang: 'Dil', menu: 'Menü', quick: 'Hızlı başlangıç', explore: 'Platformu keşfet', see: 'Panelde gör', pause: 'Otomatik geçişi durdur', play: 'Otomatik geçişi başlat', tablist: 'Bir oyun özelliği seç', connect: 'Oyununu bağla', unity: 'Unity SDK', ts: 'TypeScript SDK', rec: 'Panel kaydı', hero: 'OpenPlay hero önizlemesi', title: ['Oyununun', 'arkasındaki', 'altyapı.'], titleM: ['Oyununun', 'arkasındaki', 'altyapı.'] },
    en: { nav: 'Main navigation', platform: 'Platform', how: 'How it works', dev: 'Developers', blog: 'Blog', docs: 'Documentation', lang: 'Language', menu: 'Menu', quick: 'Quick start', explore: 'Explore the platform', see: 'See it in the panel', pause: 'Pause automatic rotation', play: 'Start automatic rotation', tablist: 'Choose a game feature', connect: 'Connect your game', unity: 'Unity SDK', ts: 'TypeScript SDK', rec: 'Panel record', hero: 'OpenPlay hero preview', title: ['The infrastructure', 'behind', 'your game.'], titleM: ['The infrastructure', 'behind your game.'] }
  };
