// Sistem dizini: 36 sistem, 5 başlık. Ad ve açıklamalar iki dilde yan yana durur.
// at: sistemin sitede anlatıldığı yer ([sayfa, çapa]); kw: aramada eşleşen ek sözcükler.
export const groups = [
 {
  "id": "player",
  "icon": "i-user",
  "en": {
   "name": "Player",
   "desc": "Sign-in, accounts and lasting progress"
  },
  "tr": {
   "name": "Oyuncu",
   "desc": "Giriş, hesap ve kalıcı ilerleme"
  }
 },
 {
  "id": "economy",
  "icon": "i-store",
  "en": {
   "name": "Economy",
   "desc": "Items, currencies and sales"
  },
  "tr": {
   "name": "Ekonomi",
   "desc": "Eşya, para birimi ve satış"
  }
 },
 {
  "id": "social",
  "icon": "i-chart",
  "en": {
   "name": "Social",
   "desc": "Services that involve more than one player"
  },
  "tr": {
   "name": "Sosyal",
   "desc": "Birden çok oyuncuyu ilgilendiren servisler"
  }
 },
 {
  "id": "content",
  "icon": "i-layers",
  "en": {
   "name": "Content",
   "desc": "The game world and server-side rules"
  },
  "tr": {
   "name": "İçerik",
   "desc": "Oyun dünyası ve sunucudaki kurallar"
  }
 },
 {
  "id": "tools",
  "icon": "i-code",
  "en": {
   "name": "Developer tools",
   "desc": "SDKs, extensions and operations"
  },
  "tr": {
   "name": "Geliştirici araçları",
   "desc": "SDK, genişletme ve operasyon"
  }
 }
];

export const systems = [
 {
  "id": "guest-sign-in",
  "group": "player",
  "icon": "i-user",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "guest anonymous login",
  "en": {
   "name": "Guest sign-in",
   "desc": "A first session with no sign-up form."
  },
  "tr": {
   "name": "Misafir girişi",
   "desc": "Üyelik formu olmadan ilk oturum."
  }
 },
 {
  "id": "email-and-password",
  "group": "player",
  "icon": "i-user",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "email password login",
  "en": {
   "name": "Email and password",
   "desc": "A classic account with an email address and a password."
  },
  "tr": {
   "name": "E-posta ve parola",
   "desc": "E-posta adresi ve parolayla klasik hesap."
  }
 },
 {
  "id": "oauth-and-google-sign-in",
  "group": "player",
  "icon": "i-user",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "oauth google sso login",
  "en": {
   "name": "OAuth and Google sign-in",
   "desc": "Sign-in with Google or another OAuth provider."
  },
  "tr": {
   "name": "OAuth ve Google ile giriş",
   "desc": "Google ya da başka bir OAuth sağlayıcısıyla giriş."
  }
 },
 {
  "id": "account-linking-and-deletion",
  "group": "player",
  "icon": "i-user",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "link account delete kimlik",
  "en": {
   "name": "Account linking and deletion",
   "desc": "A permanent account with email, Google or another OAuth provider."
  },
  "tr": {
   "name": "Hesap bağlama ve silme",
   "desc": "E-posta, Google ya da başka bir OAuth sağlayıcısıyla kalıcı hesap."
  }
 },
 {
  "id": "sessions",
  "group": "player",
  "icon": "i-bolt",
  "at": [
   "home",
   "how-it-works"
  ],
  "kw": "session",
  "en": {
   "name": "Sessions",
   "desc": "Every sign-in opens a session you can see in the player’s profile."
  },
  "tr": {
   "name": "Oturumlar",
   "desc": "Her giriş, oyuncu profilinde görebildiğin bir oturum açar."
  }
 },
 {
  "id": "characters",
  "group": "player",
  "icon": "i-badge",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "character profile",
  "en": {
   "name": "Characters",
   "desc": "Several characters under one player."
  },
  "tr": {
   "name": "Karakterler",
   "desc": "Bir oyuncuya bağlı birden çok karakter."
  }
 },
 {
  "id": "cloud-save",
  "group": "player",
  "icon": "i-cloud",
  "at": [
   "home",
   "m-player"
  ],
  "kw": "cloud save kayit progress",
  "en": {
   "name": "Cloud save",
   "desc": "Progress travels between devices."
  },
  "tr": {
   "name": "Bulut kaydı",
   "desc": "İlerleme cihazlar arasında taşınır."
  }
 },
 {
  "id": "players-screen",
  "group": "player",
  "icon": "i-panel",
  "at": [
   "home",
   "m-panel"
  ],
  "kw": "players panel dashboard",
  "en": {
   "name": "Players screen",
   "desc": "The player, the session and the first save land on the Players screen."
  },
  "tr": {
   "name": "Oyuncular ekranı",
   "desc": "Oyuncu, oturumu ve ilk kaydı Oyuncular ekranına düşer."
  }
 },
 {
  "id": "items-and-inventory",
  "group": "economy",
  "icon": "i-badge",
  "at": [
   "home",
   "m-economy"
  ],
  "kw": "items inventory catalog katalog",
  "en": {
   "name": "Items and inventory",
   "desc": "Define the item once. It shows up as the same record in rewards, in the store and in the player’s inventory."
  },
  "tr": {
   "name": "Eşyalar ve envanter",
   "desc": "Eşyayı bir kez tanımla. Ödülde, mağazada ve oyuncunun envanterinde aynı kayıt olarak görünür."
  }
 },
 {
  "id": "currencies-and-balances",
  "group": "economy",
  "icon": "i-layers",
  "at": [
   "home",
   "m-economy"
  ],
  "kw": "currency wallet balance akce sedef",
  "en": {
   "name": "Currencies and balances",
   "desc": "Every credit and debit appears in the player’s ledger, with its reason."
  },
  "tr": {
   "name": "Para birimleri ve bakiye",
   "desc": "Her kazanç ve harcama, nedeniyle birlikte oyuncunun hesap dökümünde görünür."
  }
 },
 {
  "id": "store",
  "group": "economy",
  "icon": "i-store",
  "at": [
   "home",
   "m-economy"
  ],
  "kw": "store shop offers",
  "en": {
   "name": "Store",
   "desc": "Edit offers and prices in the panel. The game reads the current list from the store."
  },
  "tr": {
   "name": "Mağaza",
   "desc": "Teklifleri ve fiyatları panelden düzenle. Oyun, güncel listeyi mağazadan okur."
  }
 },
 {
  "id": "in-app-purchases",
  "group": "economy",
  "icon": "i-store",
  "at": [
   "home",
   "m-economy"
  ],
  "kw": "iap purchase receipt",
  "en": {
   "name": "In-app purchases",
   "desc": "An in-app purchase is verified on the server before it is credited to the balance."
  },
  "tr": {
   "name": "Uygulama içi satın alma",
   "desc": "Uygulama içi satın alma, bakiyeye işlenmeden önce sunucuda doğrulanır."
  }
 },
 {
  "id": "rewards",
  "group": "economy",
  "icon": "i-reward",
  "at": [
   "home",
   "m-panel"
  ],
  "kw": "rewards grant",
  "en": {
   "name": "Rewards",
   "desc": "Grant items and currency when a condition is met, once per player if you choose."
  },
  "tr": {
   "name": "Ödüller",
   "desc": "Koşul gerçekleşince eşya ve para ver; istersen oyuncu başına bir kez."
  }
 },
 {
  "id": "social-features",
  "group": "social",
  "icon": "i-user",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "social friends",
  "en": {
   "name": "Social features",
   "desc": "Services shared by several players, built on the same player record."
  },
  "tr": {
   "name": "Sosyal özellikler",
   "desc": "Birden çok oyuncunun paylaştığı servisler, aynı oyuncu kaydı üzerinde."
  }
 },
 {
  "id": "chat",
  "group": "social",
  "icon": "i-layers",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "chat message",
  "en": {
   "name": "Chat",
   "desc": "Chat channels for players, on the same player record."
  },
  "tr": {
   "name": "Sohbet",
   "desc": "Oyuncular için sohbet kanalları, aynı oyuncu kaydı üzerinde."
  }
 },
 {
  "id": "contests",
  "group": "social",
  "icon": "i-reward",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "tournament contest event",
  "en": {
   "name": "Contests",
   "desc": "Start a timed contest and watch the rankings in the game and in the panel at the same time."
  },
  "tr": {
   "name": "Yarışmalar",
   "desc": "Süreli bir yarışma aç, sıralamayı oyunda ve panelde aynı anda izle."
  }
 },
 {
  "id": "leaderboards",
  "group": "social",
  "icon": "i-chart",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "leaderboard ranking",
  "en": {
   "name": "Leaderboards",
   "desc": "Rank players by score, in the game and in the panel."
  },
  "tr": {
   "name": "Skor tabloları",
   "desc": "Oyuncuları skora göre oyunda ve panelde sırala."
  }
 },
 {
  "id": "notifications",
  "group": "social",
  "icon": "i-bolt",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "push notification",
  "en": {
   "name": "Notifications",
   "desc": "Send an in-game event to the player’s phone."
  },
  "tr": {
   "name": "Bildirimler",
   "desc": "Oyundaki olayı oyuncunun telefonuna ilet."
  }
 },
 {
  "id": "real-time-connection",
  "group": "social",
  "icon": "i-bolt",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "realtime websocket protocol",
  "en": {
   "name": "Real-time connection",
   "desc": "Real-time connection, reconnection and limits are covered in the technical guide."
  },
  "tr": {
   "name": "Gerçek zamanlı bağlantı",
   "desc": "Gerçek zamanlı bağlantı, yeniden bağlanma ve sınırlar teknik rehberde anlatılır."
  }
 },
 {
  "id": "reconnection-and-limits",
  "group": "social",
  "icon": "i-replay",
  "at": [
   "home",
   "m-social"
  ],
  "kw": "reconnect limits",
  "en": {
   "name": "Reconnection and limits",
   "desc": "When the connection drops, the player picks up where they left off."
  },
  "tr": {
   "name": "Yeniden bağlanma ve sınırlar",
   "desc": "Bağlantı koptuğunda oyuncu kaldığı yerden devam eder."
  }
 },
 {
  "id": "relay-plugin",
  "group": "social",
  "icon": "i-plug",
  "at": null,
  "kw": "relay multiplayer plugin",
  "en": {
   "name": "Relay plugin",
   "desc": "A plugin that relays real-time messages between players."
  },
  "tr": {
   "name": "Relay eklentisi",
   "desc": "Oyuncular arasında gerçek zamanlı mesaj aktaran eklenti."
  }
 },
 {
  "id": "scenes",
  "group": "content",
  "icon": "i-layers",
  "at": null,
  "kw": "scene level",
  "en": {
   "name": "Scenes",
   "desc": "The scenes of your game world, managed as content."
  },
  "tr": {
   "name": "Sahneler",
   "desc": "Oyun dünyanın sahneleri, içerik olarak yönetilir."
  }
 },
 {
  "id": "assets-and-models",
  "group": "content",
  "icon": "i-layers",
  "at": null,
  "kw": "assets models",
  "en": {
   "name": "Assets and models",
   "desc": "The assets and models your scenes use."
  },
  "tr": {
   "name": "Varlıklar ve modeller",
   "desc": "Sahnelerinin kullandığı varlıklar ve modeller."
  }
 },
 {
  "id": "content-groups",
  "group": "content",
  "icon": "i-layers",
  "at": null,
  "kw": "content group",
  "en": {
   "name": "Content groups",
   "desc": "Sort items and content into groups, such as the Coast stage."
  },
  "tr": {
   "name": "İçerik grupları",
   "desc": "Eşya ve içeriği gruplara ayır; örneğin Kıyı etabı."
  }
 },
 {
  "id": "game-rules",
  "group": "content",
  "icon": "i-book",
  "at": null,
  "kw": "rules game logic",
  "en": {
   "name": "Game rules",
   "desc": "Game rules kept on the server, changed without shipping a new build."
  },
  "tr": {
   "name": "Oyun kuralları",
   "desc": "Sunucuda duran oyun kuralları; yeni sürüm çıkarmadan değişir."
  }
 },
 {
  "id": "server-time",
  "group": "content",
  "icon": "i-server",
  "at": null,
  "kw": "server time clock",
  "en": {
   "name": "Server time",
   "desc": "One clock for contests and saves, independent of the device."
  },
  "tr": {
   "name": "Sunucu saati",
   "desc": "Yarışmalar ve kayıtlar için cihazdan bağımsız tek saat."
  }
 },
 {
  "id": "multi-game",
  "group": "content",
  "icon": "i-panel",
  "at": [
   "home",
   "how-it-works"
  ],
  "kw": "multi game studio",
  "en": {
   "name": "Multi-game: several games in one studio",
   "desc": "Create a game under your studio. Your second game goes into the same studio."
  },
  "tr": {
   "name": "Çoklu oyun: tek stüdyoda birden çok oyun",
   "desc": "Stüdyonda bir oyun oluştur. İkinci oyununu da aynı stüdyoya eklersin."
  }
 },
 {
  "id": "unity-sdk",
  "group": "tools",
  "icon": "i-code",
  "at": [
   "developers",
   ""
  ],
  "kw": "unity csharp c# quick start",
  "en": {
   "name": "Unity SDK",
   "desc": "Connect player accounts, cloud saves and rewards to your scene. The guide takes you from installing the package to the first save."
  },
  "tr": {
   "name": "Unity SDK",
   "desc": "Oyuncu hesabını, bulut kaydını ve ödülleri sahnene bağla. Rehber seni paket kurulumundan ilk bulut kaydına kadar götürür."
  }
 },
 {
  "id": "typescript-sdk",
  "group": "tools",
  "icon": "i-code",
  "at": [
   "developers",
   ""
  ],
  "kw": "typescript javascript js web quick start",
  "en": {
   "name": "TypeScript SDK",
   "desc": "Handle sign-in and reads on the client. Leave privileged actions, such as granting rewards, to your own server: the BFF layer."
  },
  "tr": {
   "name": "TypeScript SDK",
   "desc": "İstemcide giriş ve okuma yap. Ödül vermek gibi yetkili işlemleri kendi sunucuna, BFF katmanına bırak."
  }
 },
 {
  "id": "using-mcp-and-agents-md",
  "group": "tools",
  "icon": "i-code",
  "at": [
   "developers",
   ""
  ],
  "kw": "mcp agents ai assistant",
  "en": {
   "name": "Using MCP and AGENTS.md",
   "desc": "Your assistant reads your game’s catalog and rules through MCP. A game-specific AGENTS.md gives it context."
  },
  "tr": {
   "name": "MCP ve AGENTS.md kullanımı",
   "desc": "Asistanın, oyununun kataloğunu ve kurallarını MCP ile okur. Oyuna özel AGENTS.md ona bağlamı verir."
  }
 },
 {
  "id": "plugins",
  "group": "tools",
  "icon": "i-plug",
  "at": [
   "developers",
   ""
  ],
  "kw": "plugins server logic",
  "en": {
   "name": "Plugins",
   "desc": "Write your own server logic, upload it from the panel, call it from the game."
  },
  "tr": {
   "name": "Eklentiler",
   "desc": "Kendi sunucu mantığını yaz, panelden yükle, oyundan çağır."
  }
 },
 {
  "id": "webhook-events",
  "group": "tools",
  "icon": "i-hook",
  "at": [
   "developers",
   ""
  ],
  "kw": "webhook events",
  "en": {
   "name": "Webhook events",
   "desc": "Forward events such as purchases and rewards to your own service."
  },
  "tr": {
   "name": "Webhook olayları",
   "desc": "Satın alma ya da ödül gibi olayları kendi servisine ilet."
  }
 },
 {
  "id": "bff-pattern",
  "group": "tools",
  "icon": "i-server",
  "at": [
   "developers",
   ""
  ],
  "kw": "bff backend server",
  "en": {
   "name": "BFF pattern",
   "desc": "Leave privileged actions, such as granting rewards, to your own server: the BFF layer."
  },
  "tr": {
   "name": "BFF deseni",
   "desc": "Ödül vermek gibi yetkili işlemleri kendi sunucuna, BFF katmanına bırak."
  }
 },
 {
  "id": "api-keys-and-security",
  "group": "tools",
  "icon": "i-book",
  "at": null,
  "kw": "api key security",
  "en": {
   "name": "API keys and security",
   "desc": "API keys stay on your server; the client only carries the player session."
  },
  "tr": {
   "name": "API anahtarları ve güvenlik",
   "desc": "API anahtarları sunucunda durur; istemci yalnızca oyuncu oturumunu taşır."
  }
 },
 {
  "id": "rate-limits-and-versioning",
  "group": "tools",
  "icon": "i-chart",
  "at": [
   "developers",
   ""
  ],
  "kw": "rate limit versioning api reference",
  "en": {
   "name": "Rate limits and versioning",
   "desc": "Errors, idempotency, pagination, rate limits, versioning."
  },
  "tr": {
   "name": "Hız sınırları ve sürümleme",
   "desc": "Hatalar, idempotency, sayfalama, hız sınırları, sürümleme."
  }
 },
 {
  "id": "going-live-and-hosting",
  "group": "tools",
  "icon": "i-rocket",
  "at": [
   "developers",
   ""
  ],
  "kw": "launch hosting deploy production",
  "en": {
   "name": "Going live and hosting",
   "desc": "A security and troubleshooting checklist before launch."
  },
  "tr": {
   "name": "Canlıya çıkış ve barındırma",
   "desc": "Canlıya çıkmadan önce güvenlik ve sorun giderme kontrol listesi."
  }
 }
];
