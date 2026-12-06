// Single source of truth for repeated content. Components loop over these at build time,
// so the browser receives plain static HTML (no client-side rendering).

export const SITE_URL = 'https://akystuk.github.io/versalo/';

export const seo = {
  title: 'Translate Your Shopify Store into 30 Languages | Versalo',
  description:
    'One click translates products, collections, pages and checkout into 30 languages, with SEO-ready URLs. Starter plan $19/month, 14-day free trial.',
  ogTitle: 'Sell in 30 languages by Friday — Versalo',
  ogDescription:
    'Translate your whole Shopify store into 30 languages in one click. SEO-ready, always in sync. Starter plan $19/month.',
  ogImage: `${SITE_URL}og.png`,
  ogImageAlt: 'Versalo — Sell in 30 languages by Friday',
};

export const plan = {
  name: 'Starter',
  price: 19,
  currency: 'USD',
  period: 'month',
  badge: 'Everything included',
  features: ['All 30 languages', 'Unlimited automatic updates', 'SEO-ready translated URLs', 'Manual edits for any line'],
  note: '14-day free trial. No card needed to start.',
};

export const heroTicks = ['14-day free trial', 'Cancel anytime', 'Setup in 2 minutes'];

export const week = [
  { day: 'MON', title: 'Install', text: 'Add Versalo from the Shopify App Store.' },
  { day: 'TUE', title: 'Translate', text: 'Tick your languages, press one button.' },
  { day: 'WED', title: 'Review', text: 'Tweak any line in a side-by-side editor.' },
  { day: 'THU', title: 'Publish', text: 'Local URLs and hreflang go live.' },
  { day: 'FRI', title: 'Sell', text: 'Your first order from Osaka lands.', highlight: true },
];

export type LangCode = 'EN' | 'DE' | 'FR' | 'JA';

/** Hero product card, one entry per preview tab. Also serialised to JSON for public/app.js. */
export const products: Record<LangCode, { url: string; title: string; price: string; desc: string; cta: string }> = {
  EN: { url: 'my-shop.com/products/tote', title: 'Organic cotton tote bag', price: '$29.00', desc: 'Roomy, washable, made to last. Fits a laptop and the weekly shop.', cta: 'Add to cart' },
  DE: { url: 'my-shop.com/de/products/tote', title: 'Tragetasche aus Bio-Baumwolle', price: '27,00 €', desc: 'Geräumig, waschbar, langlebig. Passt für Laptop und Wocheneinkauf.', cta: 'In den Warenkorb' },
  FR: { url: 'my-shop.com/fr/products/tote', title: 'Sac cabas en coton bio', price: '27,00 €', desc: 'Spacieux, lavable, conçu pour durer. Pour l’ordinateur comme pour les courses.', cta: 'Ajouter au panier' },
  JA: { url: 'my-shop.com/ja/products/tote', title: 'オーガニックコットンのトートバッグ', price: '¥4,300', desc: 'たっぷり入って洗える、長く使えるトート。ノートPCも週末の買い物も。', cta: 'カートに追加' },
};
export const defaultLang: LangCode = 'DE';

/** The 30 languages, written natively. `dir` only for right-to-left scripts. */
export const languages: { code: string; name: string; dir?: 'rtl' }[] = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'it', name: 'Italiano' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'pt', name: 'Português' },
  { code: 'sv', name: 'Svenska' },
  { code: 'da', name: 'Dansk' },
  { code: 'no', name: 'Norsk' },
  { code: 'fi', name: 'Suomi' },
  { code: 'cs', name: 'Čeština' },
  { code: 'hu', name: 'Magyar' },
  { code: 'ro', name: 'Română' },
  { code: 'hr', name: 'Hrvatski' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'uk', name: 'Українська' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'zh-Hans', name: '简体中文' },
  { code: 'zh-Hant', name: '繁體中文' },
  { code: 'th', name: 'ไทย' },
  { code: 'vi', name: 'Tiếng Việt' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Bahasa Melayu' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'he', name: 'עברית', dir: 'rtl' },
];
