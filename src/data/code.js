// Temsili kod örnekleri (HTML olarak, sözdizimi renkleriyle). Oyun ve kayıt adları dile göre yerelleştirilir.
export const code = {
 "howitworks0": {
  "tr": "<span class=\"tk-k\">import</span> { OpenPlay } <span class=\"tk-k\">from</span> <span class=\"tk-s\">\"@openplay/sdk\"</span>;\n\n<span class=\"tk-k\">const</span> op = <span class=\"tk-k\">new</span> <span class=\"tk-f\">OpenPlay</span>({\n  game: <span class=\"tk-s\">\"kiyi-rallisi\"</span>,\n});\n<span class=\"tk-k\">await</span> op.auth.<span class=\"tk-f\">signInAsGuest</span>();",
  "en": "<span class=\"tk-k\">import</span> { OpenPlay } <span class=\"tk-k\">from</span> <span class=\"tk-s\">\"@openplay/sdk\"</span>;\n\n<span class=\"tk-k\">const</span> op = <span class=\"tk-k\">new</span> <span class=\"tk-f\">OpenPlay</span>({\n  game: <span class=\"tk-s\">\"coast-rally\"</span>,\n});\n<span class=\"tk-k\">await</span> op.auth.<span class=\"tk-f\">signInAsGuest</span>();"
 },
 "howitworks1": {
  "tr": "<span class=\"tk-k\">var</span> player = <span class=\"tk-k\">await</span> OpenPlay.Auth.\n  <span class=\"tk-f\">SignInAsGuestAsync</span>();\n\n<span class=\"tk-k\">await</span> OpenPlay.CloudSave.\n  <span class=\"tk-f\">SaveAsync</span>(<span class=\"tk-s\">\"kayit-1\"</span>, state);",
  "en": "<span class=\"tk-k\">var</span> player = <span class=\"tk-k\">await</span> OpenPlay.Auth.\n  <span class=\"tk-f\">SignInAsGuestAsync</span>();\n\n<span class=\"tk-k\">await</span> OpenPlay.CloudSave.\n  <span class=\"tk-f\">SaveAsync</span>(<span class=\"tk-s\">\"save-1\"</span>, state);"
 },
 "developers0": {
  "tr": "<span class=\"tk-k\">var</span> player = <span class=\"tk-k\">await</span> OpenPlay.Auth.<span class=\"tk-f\">SignInAsGuestAsync</span>();\n\n<span class=\"tk-k\">await</span> OpenPlay.CloudSave.<span class=\"tk-f\">SaveAsync</span>(<span class=\"tk-s\">\"kayit-1\"</span>, state);\n<span class=\"tk-k\">var</span> items = <span class=\"tk-k\">await</span> OpenPlay.Inventory.<span class=\"tk-f\">ListAsync</span>();",
  "en": "<span class=\"tk-k\">var</span> player = <span class=\"tk-k\">await</span> OpenPlay.Auth.<span class=\"tk-f\">SignInAsGuestAsync</span>();\n\n<span class=\"tk-k\">await</span> OpenPlay.CloudSave.<span class=\"tk-f\">SaveAsync</span>(<span class=\"tk-s\">\"save-1\"</span>, state);\n<span class=\"tk-k\">var</span> items = <span class=\"tk-k\">await</span> OpenPlay.Inventory.<span class=\"tk-f\">ListAsync</span>();"
 },
 "developers1": {
  "tr": "<span class=\"tk-c\">// API anahtarı yalnızca sunucuda durur</span>\n<span class=\"tk-k\">await</span> op.rewards.<span class=\"tk-f\">grant</span>({\n  playerId, reward: <span class=\"tk-s\">\"kiyi-etabi-finisi\"</span>,\n});",
  "en": "<span class=\"tk-c\">// The API key never leaves the server</span>\n<span class=\"tk-k\">await</span> op.rewards.<span class=\"tk-f\">grant</span>({\n  playerId, reward: <span class=\"tk-s\">\"coast-stage-finish\"</span>,\n});"
 },
 "developers2": {
  "tr": "<span class=\"tk-k\">import</span> { OpenPlay } <span class=\"tk-k\">from</span> <span class=\"tk-s\">\"@openplay/sdk\"</span>;\n\n<span class=\"tk-k\">const</span> op = <span class=\"tk-k\">new</span> <span class=\"tk-f\">OpenPlay</span>({\n  game: <span class=\"tk-s\">\"kiyi-rallisi\"</span>,\n});\n<span class=\"tk-k\">await</span> op.auth.<span class=\"tk-f\">signInAsGuest</span>();",
  "en": "<span class=\"tk-k\">import</span> { OpenPlay } <span class=\"tk-k\">from</span> <span class=\"tk-s\">\"@openplay/sdk\"</span>;\n\n<span class=\"tk-k\">const</span> op = <span class=\"tk-k\">new</span> <span class=\"tk-f\">OpenPlay</span>({\n  game: <span class=\"tk-s\">\"coast-rally\"</span>,\n});\n<span class=\"tk-k\">await</span> op.auth.<span class=\"tk-f\">signInAsGuest</span>();"
 },
 "developers3": {
  "tr": "<span class=\"tk-k\">›</span> Kataloğa <span class=\"tk-s\">\"Sprint rozeti\"</span> ekle, nadirlik: nadir\n<span class=\"tk-ok\">✓ Eşya oluşturuldu: item_sprint_rozeti</span>\n\n<span class=\"tk-k\">›</span> Ada’nın envanterinde ne var?\n<span class=\"tk-ok\">✓ 4 eşya türü, 9 adet. Son eklenen: Sprint rozeti</span>",
  "en": "<span class=\"tk-k\">›</span> Add <span class=\"tk-s\">\"Sprint badge\"</span> to the catalog, rarity: rare\n<span class=\"tk-ok\">✓ Item created: item_sprint_badge</span>\n\n<span class=\"tk-k\">›</span> What is in Ada’s inventory?\n<span class=\"tk-ok\">✓ 4 item types, 9 items. Latest: Sprint badge</span>"
 }
};
