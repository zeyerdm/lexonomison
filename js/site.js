/* Lexonomi — ortak üst bar, altbilgi, ikonlar ve etkileşimler (tüm sayfalarda aynı) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const APP = 'https://app.lexonomi.com/';

  /* İkon kütüphanesi */
  const ICONS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="lx" viewBox="218 122 200 166"><circle cx="238" cy="249" r="13" fill="currentColor"/><circle cx="398" cy="250" r="13" fill="currentColor"/><path d="M262 245 C 270 241, 278 236, 285 233 C 320 216, 346 192, 353 162 C 357 143, 349 130, 338 137 C 322 148, 300 192, 293 226 C 288 252, 299 271, 323 275 C 342 279, 362 270, 378 257" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 22.5zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v17h5.5a2.5 2.5 0 0 1 2.5 2.5z"/></symbol>
  <symbol id="i-scale" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z"/></symbol>
  <symbol id="i-doc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14l2 2 4-4"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></symbol>
  <symbol id="i-server" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/></symbol>
  <symbol id="i-card" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M3 3l18 18"/></symbol>
  <symbol id="i-chip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></symbol>
  <symbol id="i-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></symbol>
  <symbol id="i-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></symbol>
  <symbol id="i-flask" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3M7 15h10"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></symbol>
  <symbol id="i-calc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/></symbol>
  <symbol id="i-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
  <symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></symbol>
  <symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></symbol>
  <symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></symbol>
</svg>`;
  /* Menü, altbilgi ve ikonlar tools/seo-build.js ile HTML'e sabit yazılır; yalnızca eksikse burada eklenir */
  if (!document.getElementById('lx')) document.body.insertAdjacentHTML('afterbegin', ICONS);

  /* Üst bar: ana sitedeki menüyle birebir aynı */
  const NAV = [
    ['moduller', 'Modüller'], ['neden', 'Neden Lexonomi'], ['panel', 'Panel'], ['paketler', 'Paketler'],
    ['blog', 'Blog'], ['sss', 'SSS'], ['iletisim', 'İletişim']
  ];
  const navLinks = NAV.map(([k, t]) => `<a href="${root}${k}/index.html"${page === k ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('');
  const hdr = $('#hdr');
  if (hdr) hdr.outerHTML = `
  <header class="top" id="top">
    <div class="wrap top-inner">
      <a class="brand" href="${root}index.html" aria-label="Lexonomi ana sayfa"><svg><use href="#lx"/></svg><span>LEXONOMI</span></a>
      <nav aria-label="Ana menü">${navLinks}</nav>
      <div class="top-actions">
        <a class="btn btn-text btn-sm hide-m" href="${root}giris/index.html">Giriş Yap</a>
        <a class="btn btn-primary btn-sm hide-m" href="${root}kayit/index.html">Hesap Oluştur</a>
        <button class="burger" id="burger" aria-label="Menü" aria-expanded="false" aria-controls="drawer"><svg><use href="#i-menu"/></svg></button>
      </div>
    </div>
    <div class="drawer" id="drawer" hidden>${navLinks}
      <a class="btn btn-outline" href="${root}giris/index.html">Giriş Yap</a>
      <a class="btn btn-primary" href="${root}kayit/index.html">Hesap Oluştur</a>
    </div>
  </header>`;

  /* Altbilgi */
  const ftr = $('#ftr');
  if (ftr) ftr.outerHTML = `
  <footer class="foot">
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="brand" href="${root}index.html"><svg><use href="#lx"/></svg><span>LEXONOMI</span></a>
          <address>İnter Mundos Yazılım ve Teknoloji A.Ş.<br>Pamukkale Teknoloji Geliştirme Bölgesi, Kınıklı Mah. Hüseyin Yılmaz Cad. No: 67 İç Kapı No: 2, Pamukkale / Denizli<br><a href="tel:+908508403243">0850 840 32 43</a> · <a href="mailto:info@lexonomi.com">info@lexonomi.com</a><br>KEP: inter.mundos@hs01.kep.tr · MERSİS: 0478123270700001</address>
        </div>
        <div><h4>Ürün</h4><ul>
          <li><a href="${root}moduller/index.html">Modüller</a></li><li><a href="${root}panel/index.html">Hesap Paneli</a></li><li><a href="${root}paketler/index.html">Paketler</a></li><li><a href="${root}neden/index.html">Neden Lexonomi</a></li></ul></div>
        <div><h4>Kaynaklar</h4><ul>
          <li><a href="${root}blog/index.html">Blog</a></li><li><a href="${root}sss/index.html">Sık sorulan sorular</a></li><li><a href="${root}iletisim/index.html">İletişim</a></li></ul></div>
        <div><h4>Yasal</h4><ul>
          <li><a href="${root}sozlesmeler/kullanici-sozlesmesi.html">Kullanıcı Sözleşmesi</a></li>
          <li><a href="${root}sozlesmeler/aydinlatma-metni.html">Aydınlatma Metni</a></li>
          <li><a href="${root}sozlesmeler/veri-isleme-protokolu.html">Veri İşleme Protokolü</a></li>
          <li><a href="${root}sozlesmeler/cerez-politikasi.html">Çerez Politikası</a></li><li><a href="${root}sozlesmeler/index.html">Tüm sözleşmeler</a></li></ul></div>
      </div>
      <div class="foot-bottom"><span>© <span id="yr">2026</span> İnter Mundos Yazılım ve Teknoloji Anonim Şirketi</span><span>Lexonomi yalnızca zorunlu çerezler kullanır.</span></div>
    </div>
  </footer>`;
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* Üst bar gölgesi ve mobil menü */
  const top = $('#top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), drawer = $('#drawer');
  if (burger) burger.addEventListener('click', () => { const o = drawer.hidden; drawer.hidden = !o; burger.setAttribute('aria-expanded', o); });

  /* Görünme */
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !rm) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
    $$('.rv').forEach(el => io.observe(el));
  } else $$('.rv').forEach(el => el.classList.add('in'));

  /* Sekmeler: [data-tabs] içindeki düğmeler [data-pane] panelleri açar */
  $$('[data-tabs]').forEach(group => {
    const btns = $$('button[data-tab]', group);
    const scope = group.closest('[data-tabscope]') || document;
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      $$('[data-pane]', scope).forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
    }));
  });

  /* Ürün penceresi: sonuç seçimi ve sıralama çipleri */
  const reader = { 0: ['Danıştay 3. Dairesi', 'E.2020/1142 · K.2022/2355 · T.17.05.2022', '… 353. maddenin 1. bendi uyarınca özel usulsüzlük cezası kesilebilmesi için faturanın verilmediği hususunda <mark>somut bilgiler ihtiva eden bir tespit</mark> yapılması gerekir …'],
    1: ['Danıştay 7. Dairesi', 'E.2021/4789 · K.2022/396 · T.03.02.2022', '… özel usulsüzlük kabahatinin oluşması için fatura verilmemesi fiillerinden <mark>birinin işlenmesi yeterli</mark> görülmektedir …'],
    2: ['Danıştay VDDK', 'E.2023/9 · K.2024/534 · T.05.06.2024', '… mal teslimi kanıtlanmadan <mark>varsayıma dayalı ceza</mark> tesis edilemez …'] };
  $$('[data-res]').forEach(r => r.addEventListener('click', () => {
    $$('[data-res]').forEach(x => x.classList.toggle('on', x === r));
    const d = reader[r.dataset.res]; if (!d) return;
    $('#rdT').textContent = d[0]; $('#rdM').textContent = d[1]; $('#rdP').innerHTML = d[2];
  }));
  $$('[data-sort]').forEach(c => c.addEventListener('click', () => {
    $$('[data-sort]').forEach(x => x.classList.toggle('on', x === c));
    const list = $('#resList'); if (!list) return;
    const items = $$('[data-res]', list);
    const order = c.dataset.sort === 'guncel' ? [2, 0, 1] : c.dataset.sort === 'kelime' ? [1, 0, 2] : [0, 1, 2];
    order.forEach(i => list.appendChild(items.find(x => x.dataset.res === String(i))));
  }));

  /* AAÜT 2026–2027 (asliye, esastan karar) */
  const fmt = n => n.toLocaleString('tr-TR');
  const aIn = $('#aaut');
  if (aIn) {
    const br = [[800000, .16], [800000, .15], [1600000, .14], [2400000, .11], [3200000, .08], [4000000, .05], [4800000, .03], [Infinity, .02]];
    const calc = () => {
      const v = +aIn.value.replace(/\D/g, '') || 0; let r = v, t = 0; const parts = [];
      br.forEach(([c, p], i) => { if (r <= 0) return; const part = Math.min(r, c); parts.push(`${i === 0 ? 'İlk' : (r <= c ? 'kalan' : 'sonraki')} ${fmt(part)} × %${Math.round(p * 100)}`); t += part * p; r -= c; });
      $('#aautOut').textContent = Math.max(t, 62000).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
      $('#aautBd').textContent = (t < 62000 ? 'Maktu alt sınır uygulanır (62.000 TL)' : parts.slice(0, 3).join(' · ') + (parts.length > 3 ? ' …' : '')) + ' · Dayanak: AAÜT m.13, 3. Kısım';
    };
    aIn.addEventListener('input', () => { const v = +aIn.value.replace(/\D/g, '') || 0; aIn.value = v ? fmt(v) : ''; calc(); });
    calc();
  }

  /* Adli süre (HMK, 2 hafta; adli tatil ve hafta sonu) */
  const sIn = $('#sure');
  if (sIn) {
    const gun = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const sabit = ['01-01', '04-23', '05-01', '05-19', '07-15', '08-30', '10-29'];
    const f = d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
    const calcS = () => {
      const d = new Date(sIn.value + 'T12:00:00'); if (isNaN(d)) return;
      d.setDate(d.getDate() + 14); let note = `2 hafta → ${f(d)}`;
      const y = d.getFullYear(), a = new Date(y, 6, 20, 12), b = new Date(y, 7, 31, 12);
      if (d >= a && d <= b) { d.setTime(b.getTime()); d.setDate(d.getDate() + 7); note += ' adli tatilde; 31 Ağustos\'tan itibaren bir hafta uzar (HMK m.104)'; }
      while (d.getDay() === 0 || d.getDay() === 6 || sabit.includes(`${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)) d.setDate(d.getDate() + 1);
      $('#sureOut').textContent = `${f(d)} ${gun[d.getDay()]}`; $('#sureBd').textContent = note + ' · Dayanak: HMK m.345';
    };
    sIn.addEventListener('change', calcS); calcS();
  }

  /* Paketler: aylık / yıllık */
  $$('[data-bill]').forEach(b => b.addEventListener('click', () => {
    const y = b.dataset.bill === 'y';
    $$('[data-bill]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    $$('[data-m]').forEach(el => { el.textContent = y ? el.dataset.y : el.dataset.m; });
  }));

  /* SSS: tek açık */
  $$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.faq details').forEach(o => { if (o !== d) o.open = false; }); }));
})();


/* Tam ekran giriş: kaydırınca küçülüp çerçeveye oturur */
(() => {
  const hc = document.querySelector('.hc'); if (!hc) return;
  const top = document.getElementById('top');
  const clamp = v => Math.max(0, Math.min(1, v));
  let tick = false;
  const run = () => {
    tick = false;
    const len = hc.offsetHeight - innerHeight;
    const p = len > 0 ? clamp((scrollY - (hc.offsetTop)) / len) : 0;
    hc.style.setProperty('--p', p.toFixed(4));
    hc.style.setProperty('--p2', clamp((p - .45) / .4).toFixed(4));
    const d = document.getElementById('drawer');
    if (top) top.classList.toggle('on-hero', p < .12 && (!d || d.hidden));
  };
  const b = document.getElementById('burger'); if (b) b.addEventListener('click', () => setTimeout(run));
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run);
  run();
})();

/* İçindekiler: okunan başlığı işaretle */
(() => {
  const links = [...document.querySelectorAll('.doc-toc nav a')]; if (!links.length || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-20% 0px -70% 0px' });
  links.forEach(a => { const t = document.getElementById(a.getAttribute('href').slice(1)); if (t) io.observe(t); });
})();

/* Giriş / Hesap oluştur formları (arayüz; hesap işlemleri uygulamayla entegre edilecek) */
(() => {
  document.querySelectorAll('.pw-btn').forEach(b => b.addEventListener('click', () => {
    const i = b.previousElementSibling, show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.textContent = show ? 'Gizle' : 'Göster';
    b.setAttribute('aria-label', show ? 'Şifreyi gizle' : 'Şifreyi göster');
  }));

  const PLANS = { temel: 'Temel', uzman: 'Uzman', pro: 'Profesyonel' };
  const plan = new URLSearchParams(location.search).get('paket');
  const pn = document.getElementById('planNote');
  if (pn && PLANS[plan]) { pn.hidden = false; pn.textContent = `Seçilen paket: ${PLANS[plan]} · Önce 30 günlük ücretsiz deneme ile başlarsınız.`; }

  const sicilT = document.getElementById('sicilT'), sicil = document.getElementById('sicil');
  const SICIL = { avukat: ['Baro sicil numarası', ''], smmm: ['Oda sicil numarası', ''], bilirkisi: ['Bilirkişi sicil numarası', ''], kurum: ['Kurum / firma unvanı', ''] };
  document.querySelectorAll('input[name="meslek"]').forEach(r => r.addEventListener('change', () => { if (r.checked && sicilT) sicilT.textContent = SICIL[r.value][0]; }));

  document.querySelectorAll('[data-soon]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); const m = a.closest('form').querySelector('.auth-msg');
    m.hidden = false; m.className = 'auth-msg'; m.textContent = 'Şifre yenileme, hesap sistemi entegre edildiğinde bu sayfadan yapılabilecek.';
  }));

  document.querySelectorAll('form[data-auth]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.querySelector('.auth-msg'); let bad = null;
    f.querySelectorAll('input[required]').forEach(i => {
      const ok = i.type === 'checkbox' ? i.checked : i.checkValidity() && i.value.trim() !== '';
      i.setAttribute('aria-invalid', !ok); if (!ok && !bad) bad = i;
    });
    msg.hidden = false;
    if (bad) {
      msg.className = 'auth-msg err';
      msg.textContent = bad.type === 'checkbox' ? 'Devam etmek için sözleşmeleri onaylamanız gerekir.'
        : bad.type === 'email' ? 'Geçerli bir e-posta adresi girin.'
        : bad.type === 'password' || bad.name === 'sifre' ? 'Şifre en az 8 karakter olmalıdır.'
        : 'Lütfen zorunlu alanları doldurun.';
      bad.focus(); return;
    }
    msg.className = 'auth-msg';
    msg.textContent = 'Bu sayfa tasarım önizlemesidir; bilgileriniz hiçbir yere gönderilmedi. Giriş ve hesap oluşturma, uygulamayla entegre edildiğinde buradan çalışacak.';
  }));
  document.querySelectorAll('form[data-auth] input').forEach(i => i.addEventListener('input', () => i.removeAttribute('aria-invalid')));
})();

/* Blog kategori süzgeci */
(() => {
  const btns = [...document.querySelectorAll('.blog-filter button')]; if (!btns.length) return;
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('.blog-list .post').forEach(p => { p.hidden = !!b.dataset.cat && p.dataset.cat !== b.dataset.cat; });
  }));
})();

/* Meslek bölümü: mobilde açılır liste (masaüstünde sekmeler aynen çalışır) */
(() => {
  const sec = document.getElementById('meslekler'); if (!sec) return;
  const tabs = [...sec.querySelectorAll('[data-tab]')];
  const items = [...sec.querySelectorAll('.meslek[data-pane]')];
  items.forEach((a, i) => {
    const name = (tabs.find(t => t.dataset.tab === a.dataset.pane) || {}).textContent || '';
    const img = a.querySelector('.meslek-photo img');
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'meslek-acc'; b.setAttribute('aria-expanded', i === 0);
    b.innerHTML = `${img ? `<img src="${img.getAttribute('src')}" alt="" loading="lazy">` : ''}<span>${name}</span>`;
    a.prepend(b);
    if (i === 0) a.classList.add('open');
    b.addEventListener('click', () => {
      const open = !a.classList.contains('open');
      items.forEach(x => { x.classList.remove('open'); x.querySelector('.meslek-acc').setAttribute('aria-expanded', 'false'); });
      if (open) { a.classList.add('open'); b.setAttribute('aria-expanded', 'true'); if (a.getBoundingClientRect().top < 70) a.scrollIntoView({ block: 'start' }); }
    });
  });
})();
