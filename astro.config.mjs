import { defineConfig } from 'astro/config';

// Yayın adresi: SITE_URL ortam değişkeniyle verilir; verilmezse şu anki yayın adresi kullanılır.
// Kendi alan adına geçince SITE_URL'i ayarlayın ya da aşağıdaki adresi değiştirin.
// canonical, hreflang, sitemap, RSS, robots.txt ve llms.txt adresleri bundan üretilir.
const site = process.env.SITE_URL || 'https://openplay-lp.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr'], // src/i18n/index.js içindeki listeyle aynı tutun
    routing: { prefixDefaultLocale: false },
  },
});
