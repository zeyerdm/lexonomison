/* ==========================================================================
   Lexonomi — SEO / GEO derleme betiği
   Kullanım:  node tools/seo-build.js
   - Üst menü, altbilgi ve ikonları her sayfanın HTML'ine sabit yazar
     (JavaScript çalıştırmayan yapay zekâ tarayıcıları da görsün diye)
   - canonical, Open Graph / Twitter etiketleri ve schema.org (JSON-LD) ekler
   - sitemap.xml, robots.txt ve llms.txt üretir
   Tekrar çalıştırmak güvenlidir: işaretli blokları yeniden yazar.
   Site lexonomi.com'a taşınınca yalnızca BASE değerini değiştirip yeniden çalıştırın.
   ========================================================================== */
const fs = require('fs'), path = require('path');

const BASE = 'https://zeyerdm.github.io/lexonomison/';   // ← lexonomi.com'a geçişte: 'https://lexonomi.com/'
const SITE = path.resolve(__dirname, '..');
const TODAY = '2026-12-01';
const ORG = {
  legal: 'İnter Mundos Yazılım ve Teknoloji Anonim Şirketi', short: 'İnter Mundos Yazılım ve Teknoloji A.Ş.',
  phone: '+90 850 840 32 43', phoneTxt: '0850 840 32 43', email: 'info@lexonomi.com', kep: 'inter.mundos@hs01.kep.tr', mersis: '0478123270700001',
  street: 'Kınıklı Mah. Hüseyin Yılmaz Cad. No: 67 İç Kapı No: 2, Pamukkale Teknoloji Geliştirme Bölgesi', city: 'Pamukkale', region: 'Denizli'
};
const AUTHORS = { 'Dr. Ömer Faruk BAYRAKCI': { name: 'Ömer Faruk Bayrakcı', prefix: 'Dr.', page: 'yazar/omer-faruk-bayrakci.html' } };
const COVERS = { 'yerel-sunucularda-yapay-zeka-ve-kvkk': 'blog-kvkk-cover.jpg', 'hukuk-meslekleri-ve-yapay-zeka': 'blog-yapay-zeka-cover.jpg', 'tbb-yapay-zeka-etik-ilkeleri': 'blog-tbb-cover.jpg' };
const SECTION = { moduller: 'Modüller', neden: 'Neden Lexonomi', panel: 'Hesap Paneli', paketler: 'Paketler', blog: 'Blog', sss: 'Sık Sorulan Sorular', iletisim: 'İletişim', sozlesmeler: 'Sözleşmeler', giris: 'Giriş Yap', kayit: 'Hesap Oluştur', hesaplama: 'Hesaplama Araçları', yazar: 'Yazarlar' };
const AYLAR = { ocak: '01', şubat: '02', mart: '03', nisan: '04', mayıs: '05', haziran: '06', temmuz: '07', ağustos: '08', eylül: '09', ekim: '10', kasım: '11', aralık: '12' };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const txt = h => h.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const trDate = s => { const m = (s || '').match(/(\d{1,2})\s+([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+(\d{4})/); if (!m) return null; const mo = AYLAR[m[2].toLocaleLowerCase('tr')]; return mo ? `${m[3]}-${mo}-${m[1].padStart(2, '0')}` : null; };
const urlOf = rel => BASE + rel.replace(/(^|\/)index\.html$/, '$1');
const block = (name, html) => `<!--lx:${name}-->${html}<!--/lx:${name}-->`;
const putBlock = (c, name, html, fallback) => {
  const re = new RegExp(`<!--lx:${name}-->[\\s\\S]*?<!--/lx:${name}-->`);
  if (re.test(c)) return c.replace(re, block(name, html));
  return fallback(c, block(name, html));
};

/* ---- Ortak parçalar (js/site.js ile aynı işaretleme) ---- */
const siteJs = fs.readFileSync(path.join(SITE, 'js/site.js'), 'utf8');
const ICONS = siteJs.match(/const ICONS = `([\s\S]*?)`;/)[1];
const NAV = [['moduller', 'Modüller'], ['neden', 'Neden Lexonomi'], ['panel', 'Panel'], ['paketler', 'Paketler'], ['blog', 'Blog'], ['sss', 'SSS'], ['iletisim', 'İletişim']];
const header = (root, page) => {
  const links = NAV.map(([k, t]) => `<a href="${root}${k}/index.html"${page === k ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('');
  return `
<header class="top" id="top">
  <div class="wrap top-inner">
    <a class="brand" href="${root}index.html" aria-label="Lexonomi ana sayfa"><svg><use href="#lx"/></svg><span>LEXONOMI</span></a>
    <nav aria-label="Ana menü">${links}</nav>
    <div class="top-actions">
      <a class="btn btn-text btn-sm hide-m" href="${root}giris/index.html">Giriş Yap</a>
      <a class="btn btn-primary btn-sm hide-m" href="${root}kayit/index.html">Hesap Oluştur</a>
      <button class="burger" id="burger" aria-label="Menü" aria-expanded="false" aria-controls="drawer"><svg><use href="#i-menu"/></svg></button>
    </div>
  </div>
  <div class="drawer" id="drawer" hidden>${links}
    <a class="btn btn-outline" href="${root}giris/index.html">Giriş Yap</a>
    <a class="btn btn-primary" href="${root}kayit/index.html">Hesap Oluştur</a>
  </div>
</header>
`;
};
const footer = root => `
<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="${root}index.html"><svg><use href="#lx"/></svg><span>LEXONOMI</span></a>
        <address>${ORG.short}<br>Pamukkale Teknoloji Geliştirme Bölgesi, Kınıklı Mah. Hüseyin Yılmaz Cad. No: 67 İç Kapı No: 2, Pamukkale / Denizli<br><a href="tel:+908508403243">${ORG.phoneTxt}</a> · <a href="mailto:${ORG.email}">${ORG.email}</a><br>KEP: ${ORG.kep} · MERSİS: ${ORG.mersis}</address>
      </div>
      <div><h4>Ürün</h4><ul>
        <li><a href="${root}moduller/index.html">Modüller</a></li><li><a href="${root}panel/index.html">Hesap Paneli</a></li><li><a href="${root}paketler/index.html">Paketler</a></li><li><a href="${root}neden/index.html">Neden Lexonomi</a></li></ul></div>
      <div><h4>Kaynaklar</h4><ul>
        <li><a href="${root}blog/index.html">Blog</a></li><li><a href="${root}hesaplama/index.html">Ücretsiz hesaplama araçları</a></li><li><a href="${root}sss/index.html">Sık sorulan sorular</a></li><li><a href="${root}iletisim/index.html">İletişim</a></li></ul></div>
      <div><h4>Yasal</h4><ul>
        <li><a href="${root}sozlesmeler/kullanici-sozlesmesi.html">Kullanıcı Sözleşmesi</a></li>
        <li><a href="${root}sozlesmeler/aydinlatma-metni.html">Aydınlatma Metni</a></li>
        <li><a href="${root}sozlesmeler/veri-isleme-protokolu.html">Veri İşleme Protokolü</a></li>
        <li><a href="${root}sozlesmeler/cerez-politikasi.html">Çerez Politikası</a></li><li><a href="${root}sozlesmeler/index.html">Tüm sözleşmeler</a></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© <span id="yr">2026</span> ${ORG.legal}</span><span>Lexonomi yalnızca zorunlu çerezler kullanır.</span></div>
  </div>
</footer>
`;

/* ---- schema.org ---- */
const orgLd = () => ({
  '@type': 'Organization', '@id': BASE + '#kurum', name: 'Lexonomi', legalName: ORG.legal, url: BASE,
  logo: { '@type': 'ImageObject', url: BASE + 'assets/icon.svg' }, email: ORG.email, telephone: ORG.phone,
  address: { '@type': 'PostalAddress', streetAddress: ORG.street, addressLocality: ORG.city, addressRegion: ORG.region, addressCountry: 'TR' },
  identifier: { '@type': 'PropertyValue', propertyID: 'MERSİS', value: ORG.mersis },
  contactPoint: { '@type': 'ContactPoint', telephone: ORG.phone, email: ORG.email, contactType: 'customer support', areaServed: 'TR', availableLanguage: 'tr' }
});
const appLd = () => ({
  '@type': 'SoftwareApplication', '@id': BASE + '#uygulama', name: 'Lexonomi', applicationCategory: 'BusinessApplication', applicationSubCategory: 'Hukuki araştırma',
  operatingSystem: 'Web', inLanguage: 'tr', url: BASE, publisher: { '@id': BASE + '#kurum' },
  description: 'Künye Arama, Kaynak Arama, Hukuki Araştırma ve Belge Düzenle hizmetlerini tek platformda birleştiren hukuk kaynakları analitiği platformu. 39 hukuk kaynağı; TBB Yapay Zeka Kullanımı Etik İlkeleri referans alınarak tasarlanmıştır.',
  featureList: ['Künye Arama', 'Kaynak Arama', 'Hukuki Araştırma', 'Belge Düzenle', 'AAÜT, faiz, harç ve adli süre hesaplayıcıları'],
  offers: [['Temel', 1500], ['Uzman', 3500], ['Profesyonel', 5000]].map(([n, p]) => ({ '@type': 'Offer', name: n + ' paket (aylık)', price: p, priceCurrency: 'TRY', url: BASE + 'paketler/' }))
});
const crumbLd = (rel, title) => {
  const parts = rel.split('/'); const items = [{ name: 'Ana Sayfa', item: BASE }];
  if (parts.length > 1) { items.push({ name: SECTION[parts[0]] || parts[0], item: BASE + parts[0] + '/' }); if (parts[1] !== 'index.html') items.push({ name: title, item: urlOf(rel) }); }
  return { '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })) };
};

/* ---- Sayfalar ---- */
const pages = ['index.html', ...fs.readdirSync(SITE).filter(d => fs.statSync(path.join(SITE, d)).isDirectory() && !['assets', 'css', 'js', 'tools', '.git'].includes(d))
  .flatMap(d => fs.readdirSync(path.join(SITE, d)).filter(f => f.endsWith('.html')).map(f => d + '/' + f))];
const sitemap = [], posts = [], report = [];

for (const rel of pages) {
  const file = path.join(SITE, rel);
  let c = fs.readFileSync(file, 'utf8');
  const root = (c.match(/<body[^>]*data-root="([^"]*)"/) || [])[1] || '';
  const page = (c.match(/<body[^>]*data-page="([^"]*)"/) || [])[1] || 'home';
  const title = txt((c.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || 'Lexonomi');
  const desc = (c.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const noindex = /<meta name="robots" content="noindex"/.test(c);
  const h1 = txt((c.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || title);
  const url = urlOf(rel);
  const slug = path.basename(rel, '.html');
  const isPost = rel.startsWith('blog/') && slug !== 'index';
  let image = BASE + 'assets/opengraph-image.png', imgW = 1200, imgH = 630, type = 'website';
  const graph = [];

  if (rel === 'index.html') { graph.push(orgLd(), { '@type': 'WebSite', '@id': BASE + '#site', name: 'Lexonomi', url: BASE, inLanguage: 'tr', publisher: { '@id': BASE + '#kurum' } }, appLd()); }
  else graph.push(crumbLd(rel, h1));

  let modified = TODAY;
  if (isPost) {
    type = 'article';
    const iso = (c.match(/<time datetime="([^"]+)"/) || [])[1] || TODAY;
    const authorTxt = txt((c.match(/class="doc-meta">[\s\S]*?<b>([\s\S]*?)<\/b>/) || [])[1] || '');
    const a = AUTHORS[authorTxt] || { name: authorTxt };
    const cat = txt((c.match(/<p class="eyebrow"><i><\/i>([\s\S]*?)<\/p>/) || [])[1] || '');
    if (COVERS[slug]) { image = BASE + 'assets/' + COVERS[slug]; imgW = 1200; imgH = 675; }
    modified = iso;
    graph.push({
      '@type': 'BlogPosting', '@id': url + '#yazi', headline: h1, description: desc, inLanguage: 'tr', url, mainEntityOfPage: url,
      image: { '@type': 'ImageObject', url: image, width: imgW, height: imgH }, datePublished: iso, dateModified: iso, articleSection: cat,
      author: { '@type': 'Person', name: a.name, honorificPrefix: a.prefix, url: a.page ? urlOf(a.page) : undefined },
      publisher: { '@type': 'Organization', name: 'Lexonomi', legalName: ORG.legal, url: BASE, logo: { '@type': 'ImageObject', url: BASE + 'assets/opengraph-image.png' } }
    });
    posts.push({ rel, url, h1, desc, iso, author: authorTxt, cat });
  } else if (rel.startsWith('yazar/')) {
    const a = Object.values(AUTHORS).find(x => x.page === rel) || {};
    graph.push({ '@type': 'ProfilePage', url, mainEntity: { '@type': 'Person', name: a.name, honorificPrefix: a.prefix, url, worksFor: { '@type': 'Organization', name: 'Lexonomi', url: BASE } } });
  } else if (rel.startsWith('hesaplama/') && slug !== 'index') {
    graph.push({ '@type': 'WebApplication', name: h1, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'tr', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'TRY' }, publisher: { '@type': 'Organization', name: 'Lexonomi', url: BASE } });
  } else if (rel === 'sss/index.html') {
    const qa = [...c.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map(m => ({ '@type': 'Question', name: txt(m[1]), acceptedAnswer: { '@type': 'Answer', text: txt(m[2]) } }));
    graph.push({ '@type': 'FAQPage', mainEntity: qa });
  } else if (rel === 'paketler/index.html') {
    graph.push(appLd());
  } else if (rel === 'blog/index.html') {
    graph.push({ '@type': 'Blog', name: 'Lexonomi Hukuk Analitiği ve İçtihat Blogu', url, inLanguage: 'tr', publisher: { '@type': 'Organization', name: 'Lexonomi', url: BASE } });
  } else if (rel.startsWith('sozlesmeler/') && slug !== 'index') {
    modified = trDate(txt((c.match(/Son güncelleme:([^<·]*)/) || [])[1] || '')) || TODAY;
    graph.push({ '@type': 'WebPage', name: h1, url, inLanguage: 'tr', dateModified: modified, publisher: { '@type': 'Organization', name: ORG.legal, url: BASE } });
  }

  if (rel !== 'sss/index.html' && /class="faq"/.test(c)) {
    const qa = [...c.matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)].map(m => ({ '@type': 'Question', name: txt(m[1]), acceptedAnswer: { '@type': 'Answer', text: txt(m[2]) } }));
    if (qa.length) graph.push({ '@type': 'FAQPage', mainEntity: qa });
  }
  const seo = `
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Lexonomi">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${esc(isPost ? h1 : title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="${imgW}">
<meta property="og:image:height" content="${imgH}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(isPost ? h1 : title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">${isPost ? `
<meta property="article:published_time" content="${modified}">
<meta name="author" content="${esc(posts[posts.length - 1].author)}">` : ''}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
`;
  c = putBlock(c, 'seo', seo, (s, b) => s.replace('</head>', b + '\n</head>'));
  c = putBlock(c, 'icons', '\n' + ICONS + '\n', (s, b) => s.replace(/(<body[^>]*>)/, '$1\n' + b));
  c = putBlock(c, 'header', header(root, page), (s, b) => s.replace('<div id="hdr"></div>', b));
  c = putBlock(c, 'footer', footer(root), (s, b) => s.replace('<div id="ftr"></div>', b));
  fs.writeFileSync(file, c);

  if (!noindex) sitemap.push({ url, lastmod: modified, pri: rel === 'index.html' ? '1.0' : isPost || rel.startsWith('hesaplama/') ? '0.8' : rel.startsWith('sozlesmeler/') ? '0.3' : '0.7' });
  report.push(`${rel.padEnd(52)} ${noindex ? 'noindex' : 'index  '} ${desc ? '' : '⚠ açıklama yok'}`);
}

/* ---- sitemap.xml / robots.txt / llms.txt ---- */
fs.writeFileSync(path.join(SITE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map(s => `  <url><loc>${s.url}</loc><lastmod>${s.lastmod}</lastmod><priority>${s.pri}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(SITE, 'robots.txt'), `# Lexonomi — arama motorları ve yapay zekâ asistanları sitenin tamamını okuyabilir
User-agent: *
Allow: /
Disallow: /giris/
Disallow: /kayit/
Disallow: /tools/

User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${BASE}sitemap.xml
`);
const L = p => BASE + p;
fs.writeFileSync(path.join(SITE, 'llms.txt'), `# Lexonomi

> Lexonomi, İnter Mundos Yazılım ve Teknoloji A.Ş. (Pamukkale Teknokent, Denizli) tarafından geliştirilen Türkçe hukuk kaynakları analitiği platformudur. Künye Arama, Kaynak Arama, Hukuki Araştırma ve Belge Düzenle hizmetlerini tek platformda birleştirir. Akademisyenler, avukatlar, bilirkişiler, kamu kurumları, müşavirler ve regülasyon uzmanları için tasarlanmıştır; TBB Yapay Zeka Kullanımı Etik İlkeleri referans alınarak tasarlanmıştır.

## Temel bilgiler
- Kapsam: 39 hukuk kaynağından oluşan güncel veritabanı — 8 yargı kaynağı (Yargıtay, Danıştay, Anayasa Mahkemesi, Uyuşmazlık Mahkemesi, BAM, BİM, ilk derece mahkemeleri, Sayıştay), 14 idari kaynak (ör. Kamu İhale Kurulu, Rekabet Kurumu, KVKK, RTÜK), 9 mevzuat türü ve 8 uluslararası kaynak (AİHM, ABAD; Almanya, Fransa, İsviçre yüksek mahkemeleri).
- Kararlar künyesiyle listelenir ve tam metniyle açılır; tüm hizmetler Türk hukuk sistematiğine uygun gerekçeli atıflar üzerinden verilir. Halüsinasyonu engellemek için 3 farklı güvenlik katmanı bulunur.
- Kişisel veriler yalnızca yerel sunucularda işlenir; verileriniz yurtdışına çıkmaz. Yerel sunucularda çalışan yerel yapay zekâ kullanılır.
- TBB'nin yapay zekâ kullanım ilkelerine uygun mimari; bir TÜBİTAK projesi olarak geliştirildi.
- Deneme: kredi kartı gerekmeden 30 gün ücretsiz — 100 arama, 20 hukuki araştırma, 10 belge düzenleme.
- Paketler (aylık): Temel 1.500 ₺, Uzman 3.500 ₺, Profesyonel 5.000 ₺. Yıllık ödeme 10 ay fiyatına 365 gün.
- Çıktı biçimleri: Word (DOCX), PDF ve UYAP (UDF).
- İletişim: ${ORG.phoneTxt} · ${ORG.email} · KEP ${ORG.kep}

## Ürün
- [Modüller](${L('moduller/')}): Künye Arama, Kaynak Arama, Hukuki Araştırma, Belge Düzenle
- [Neden Lexonomi](${L('neden/')}): yerel sunucu, yerel yapay zekâ, minimum halüsinasyon, TBB ilkelerine uyum
- [Hesap Paneli](${L('panel/')}): AAÜT vekâlet ücreti, kanuni faiz, harç ve adli süre hesaplayıcıları
- [Paketler](${L('paketler/')}): fiyatlar ve kota karşılaştırması
- [Sık sorulan sorular](${L('sss/')})

## Ücretsiz hesaplama araçları
- [AAÜT 2026–2027 vekâlet ücreti hesaplama](${L('hesaplama/aaut-vekalet-ucreti-hesaplama.html')})
- [Yasal (kanuni) faiz hesaplama](${L('hesaplama/kanuni-faiz-hesaplama.html')})
- [Adli süre hesaplama: istinaf ve temyiz son günü](${L('hesaplama/adli-sure-hesaplama.html')})
- [Karar ve ilam harcı hesaplama](${L('hesaplama/harc-hesaplama.html')})

## Blog
Yazar: [Dr. Ömer Faruk BAYRAKCI](${L('yazar/omer-faruk-bayrakci.html')})
${posts.map(p => `- [${p.h1}](${p.url}): ${p.desc} (${p.author}, ${p.iso})`).join('\n')}

## Yasal
- [Sözleşmeler ve yasal metinler](${L('sozlesmeler/')})
- [Aydınlatma Metni](${L('sozlesmeler/aydinlatma-metni.html')})
- [Çerez Politikası](${L('sozlesmeler/cerez-politikasi.html')})
`);

console.log(report.join('\n'));
console.log(`\n${pages.length} sayfa · sitemap: ${sitemap.length} adres · blog: ${posts.length} yazı · BASE: ${BASE}`);
