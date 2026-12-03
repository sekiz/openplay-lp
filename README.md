# OpenPlay ürün sitesi

Astro ile üretilen statik site. Ana dil İngilizce (`/`), Türkçe `/tr/` altında. Sunucu tarafı yoktur; çıktı `dist/` klasörüdür.

## Çalıştırma

```
npm install
npm run dev        # http://localhost:4321
npm run build      # önce dil denetimi, sonra derleme → dist/
npm run preview    # dist/ önizlemesi
```

Node 22.23.4 ya da üstü gerekir (`.nvmrc`).

## Yayın (Vercel / Netlify)

- Build komutu: `npm run build`
- Çıktı klasörü: `dist`
- Ortam değişkeni: `SITE_URL` = sitenin gerçek adresi. Girilmezse `https://openplay-lp.vercel.app` kullanılır (`astro.config.mjs`); kendi alan adına geçince mutlaka ayarlayın.

## Sayfalar

| Adres | İçerik | Bileşen |
|---|---|---|
| `/` | Hero (altı oyun sahnesi), platform modülleri, üç adım, dizin ve geliştirici özetleri, kapanış | `components/pages/HomePage.astro` |
| `/platform/` | Sistem dizininin tamamı: aramalı, süzülebilir 36 sistem | `components/pages/PlatformPage.astro` |
| `/developers/` | Unity / TypeScript / MCP seçici, örnek kod, rehber bağlantıları | `components/pages/DevelopersPage.astro` |
| `/blog/`, `/blog/<yazı>/` | Blog dizini ve yazılar | `components/blog/` |

Her sayfanın `/tr/` karşılığı `src/pages/[lang]/` altından üretilir.

Doğrudan açılabilen adresler:

- `/platform/#cloud-save` bir sistemi, `/platform/#economy` bir başlığı açar.
- `/developers/#unity`, `#typescript`, `#mcp` ilgili sekmeyi açar.

## Klasörler

```
src/
  layouts/Base.astro        ortak iskelet: yazı tipleri, SEO etiketleri, simgeler, betik
  components/               bölümler (Hero, Modules, HowItWorks, Directory, Developers, Cta, SiteHeader, SiteFooter…)
  components/pages/         sayfa bileşenleri
  components/blog/          blog dizini ve yazı sayfası
  data/hero.js              hero sahneleri ve hero arayüz metinleri (iki dil yan yana)
  data/systems.js           sistem dizini: 36 sistem, 5 başlık (iki dil yan yana)
  data/code.js              temsili kod örnekleri (iki dil)
  i18n/                     sözlükler ve yardımcılar
  content/blog/{en,tr}/     blog yazıları (Markdown)
  scripts/site.js           istemci betiği (hero, sekmeler, dizin, menü)
  styles/site.css           tasarımın tamamı
  styles/extra.css          çok sayfalı yapı için eklemeler (üst çubuk, özet bölümleri, sayfa geçişi)
  styles/blog.css           blog
public/assets/              hero sahne katmanları (WebP, 1440×810 tasarım alanı)
scripts/i18n-check.mjs      dil denetimi
```

## Tasarım

Renkler ve yazı tipleri `src/styles/site.css` dosyasının başında, `:root` içindedir.

| Rol | Token | Değer |
|---|---|---|
| Koyu zemin | `--night` | #13100d |
| Koyu zeminde metin | `--on-night` | #f9f0da |
| Açık zemin | `--paper` | #f9f3e6 |
| Açık zeminde metin | `--on-ivory` | #1c1915 |
| Vurgu (tek) | `--amber` | #ffb14d |
| Açık zeminde vurgu metni | `--amber-ink` | #9c5906 |

Yeşil (`--ok`) yalnızca "çevrimiçi", "eşitlendi" gibi durum etiketlerinde kullanılır.

Yazı tipleri projeyle birlikte gelir (`@fontsource-variable`), dış sunucudan yüklenmez: **Big Shoulders** (başlıklar), **Geist** (metin), **Geist Mono** (kod, kimlik, sayı).

## Diller

Metinler üç yerde durur:

1. `src/i18n/locales/en.js` ve `tr.js`: `meta` (sayfa başlığı, açıklama), `ui` (gezinme, düğmeler, alt sayfa başlıkları), `site` (bölüm metinleri; anahtarlar İngilizce metnin kısaltmasıdır), `blog`.
2. `src/data/*.js`: hero sahneleri, sistem dizini ve kod örnekleri; her kayıtta `en` ve `tr` yan yanadır.
3. `src/content/blog/<dil>/`: yazılar. Aynı dosya adı aynı yazının çevirisidir; çevirisi olmayan yazı o dilde İngilizce gösterilir ve canonical adresi İngilizce sayfadır.

Bu çeviri değil yerelleştirmedir: para birimi (Coins / Akçe), sayı biçimi (1,370 / 1.370), saat (2:32 PM / 14:32), oyun ve oyuncu adları dile göre değişir.

`npm run i18n:check` (derlemeden önce otomatik çalışır) şunları denetler: iki dilde aynı anahtarlar, boş değer, sayıların iki dilde aynı olması, bileşenlerde kullanılıp sözlükte olmayan ya da sözlükte kalıp kullanılmayan anahtarlar, veri dosyalarında eksik dil.

Yeni dil eklemek için: `locales/<kod>.js`, `i18n/index.js` içindeki `locales` ve `localeTags`, `astro.config.mjs` içindeki `i18n.locales`, veri dosyalarına `<kod>` alanları ve denetim betiği.

## Hero sahneleri

Altı sahne `src/data/hero.js` içindedir. İlk üçü katmanlıdır (`-bg`, `-sub`, `-fg`), son üçü tek parça görseldir (`-bg` ve dev başlığın önünden geçen maskeli kopya `-occ`). Katmanların yerleşimi `components/Hero.astro` içindedir; `a` alanı bildirim iğnesinin 1440×810 tasarım alanındaki yeridir.

## SEO ve GEO

- Her sayfada canonical, hreflang (en, tr, x-default), Open Graph ve Twitter etiketleri (`layouts/Base.astro`).
- Yapılandırılmış veri: Organization, WebSite, SoftwareApplication, BreadcrumbList, Blog, BlogPosting, FAQPage (`lib/seo.js`).
- `/sitemap.xml`, `/robots.txt` (yapay zekâ tarayıcılarına açık), `/rss.xml`, `/llms.txt`, `/llms-full.txt`.

## Bilinmesi gerekenler

- Panel ekranları, kod örnekleri, oyuncu adları ve sayılar temsilidir.
- Dokümantasyon henüz yayında olmadığı için "rehber" bağlantıları site içindeki ilgili yere (dizin ya da geliştirici sayfası) gider.
- Fiyat bölümü yoktur.
- Hero görselleri üretilmiş görsellerdir; haklar ajansın `Uretim-ve-haklar.md` notundaki koşullara tabidir.
