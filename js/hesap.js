/* Lexonomi — ücretsiz hesaplama araçları (AAÜT, kanuni faiz, adli süre, harç) */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const num = el => +String(el.value).replace(/\./g, '').replace(/,/g, '.').replace(/[^\d.]/g, '') || 0;
  const tl = n => n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL';
  const grp = n => Math.round(n).toLocaleString('tr-TR');
  const money = el => el && el.addEventListener('blur', () => { const v = num(el); el.value = v ? v.toLocaleString('tr-TR', { maximumFractionDigits: 2 }) : ''; });
  const fmtD = d => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
  const GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

  /* ---- AAÜT 2026–2027: nispi vekâlet ücreti (Üçüncü Kısım dilimleri) ---- */
  if ($('hAaut')) {
    const BR = [[800000, .16], [800000, .15], [1600000, .14], [2400000, .11], [3200000, .08], [4000000, .05], [4800000, .03], [Infinity, .02]];
    const v = $('hAaut'), sonuc = $('hAautSonuc'); money(v);
    const run = () => {
      const deger = num(v); let kalan = deger, t = 0; const rows = [];
      BR.forEach(([dilim, oran]) => { if (kalan <= 0) return; const p = Math.min(kalan, dilim); t += p * oran; rows.push(`<tr><td>${grp(p)} TL</td><td>%${Math.round(oran * 100)}</td><td>${tl(p * oran)}</td></tr>`); kalan -= dilim; });
      let ucret = Math.max(t, 62000), not = t < 62000 && deger > 0 ? 'Nispi tutar maktu alt sınırın altında kaldığı için asliye mahkemesi maktu ücreti (62.000 TL) uygulanır.' : '';
      if (sonuc.value === 'sulh') { ucret = ucret / 2; not = (not ? not + ' ' : '') + 'Sulh, kabul veya feragat hâlinde ücretin yarısı.'; }
      $('hAautOut').textContent = deger ? tl(ucret) : '—';
      $('hAautNote').textContent = not || 'Dayanak: 2026–2027 Avukatlık Asgari Ücret Tarifesi, Üçüncü Kısım.';
      $('hAautRows').innerHTML = rows.join('') + (deger ? `<tr class="t"><td colspan="2">Toplam (nispi)</td><td>${tl(t)}</td></tr>` : '');
    };
    v.addEventListener('input', run); sonuc.addEventListener('change', run); run();
  }

  /* ---- Yasal (adi kanuni) faiz: 3095 s. Kanun m.1 ---- */
  if ($('hFaizA')) {
    const DONEM = [[new Date(2006, 0, 1), .09], [new Date(2024, 5, 1), .24]];   // 01.01.2006 %9 · 01.06.2024 %24 (CB Kararı 8485)
    const a = $('hFaizA'), b = $('hFaizB'), c = $('hFaizC'); money(a);
    const day = 864e5;
    const run = () => {
      const ana = num(a), s = new Date(b.value + 'T00:00:00'), e = new Date(c.value + 'T00:00:00');
      const rows = []; let top = 0;
      if (ana && !isNaN(s) && !isNaN(e) && e >= s) {
        DONEM.forEach(([bas, oran], i) => {
          const bit = i + 1 < DONEM.length ? new Date(DONEM[i + 1][0] - day) : new Date(8.64e15);
          const x = new Date(Math.max(s, bas)), y = new Date(Math.min(e, bit));
          if (y < x) return;
          const g = Math.round((y - x) / day) + 1, f = Math.round(ana * oran * g / 365 * 100) / 100; top += f;
          rows.push(`<tr><td>${fmtD(x)} – ${fmtD(y)}</td><td>${g} gün</td><td>%${Math.round(oran * 100)}</td><td>${tl(f)}</td></tr>`);
        });
      }
      $('hFaizOut').textContent = rows.length ? tl(ana + top) : '—';
      $('hFaizNote').textContent = rows.length ? `Anapara ${tl(ana)} + faiz ${tl(top)}` : 'Anapara ve tarihleri girin (bitiş, başlangıçtan önce olamaz).';
      $('hFaizRows').innerHTML = rows.join('');
    };
    [a, b, c].forEach(x => x.addEventListener('input', run)); run();
  }

  /* ---- Adli süre (HMK): tebliğden itibaren süre, adli tatil ve tatil günleri ---- */
  if ($('hSure')) {
    const SABIT = ['01-01', '04-23', '05-01', '05-19', '07-15', '08-30', '10-29'];
    const t = $('hSure'), tur = $('hSureTur');
    const tatilMi = d => d.getDay() === 0 || d.getDay() === 6 || SABIT.includes(`${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`);
    const run = () => {
      const d = new Date(t.value + 'T12:00:00'); if (isNaN(d)) { $('hSureOut').textContent = '—'; return; }
      const steps = [`Tebliğ: ${fmtD(d)}`];
      const gun = +tur.value; d.setDate(d.getDate() + gun);
      steps.push(`${gun === 7 ? '1 hafta' : gun === 14 ? '2 hafta' : gun + ' gün'} sonra: ${fmtD(d)} ${GUN[d.getDay()]}`);
      const y = d.getFullYear(), a = new Date(y, 6, 20, 12), b = new Date(y, 7, 31, 12);
      if (d >= a && d <= b) { d.setTime(b.getTime()); d.setDate(d.getDate() + 7); steps.push(`Son gün adli tatile (20 Temmuz – 31 Ağustos) denk geliyor; tatilin bitiminden itibaren bir hafta uzar: ${fmtD(d)} (HMK m.104)`); }
      let kaydi = false; while (tatilMi(d)) { d.setDate(d.getDate() + 1); kaydi = true; }
      if (kaydi) steps.push(`Hafta sonu veya resmî tatile denk geldiği için izleyen ilk iş gününe kayar: ${fmtD(d)} (HMK m.93)`);
      $('hSureOut').textContent = `${fmtD(d)} ${GUN[d.getDay()]}`;
      $('hSureSteps').innerHTML = steps.map(s => `<li>${s}</li>`).join('');
    };
    t.addEventListener('input', run); tur.addEventListener('change', run); run();
  }

  /* ---- Peşin karar ve ilam harcı (492 s. Harçlar Kanunu, nispi) ---- */
  if ($('hHarc')) {
    const v = $('hHarc'); money(v);
    const run = () => {
      const d = num(v), tam = d * 0.06831, pesin = tam / 4;
      $('hHarcOut').textContent = d ? tl(pesin) : '—';
      $('hHarcTam').textContent = d ? tl(tam) : '—';
      $('hHarcKalan').textContent = d ? tl(tam - pesin) : '—';
    };
    v.addEventListener('input', run); run();
  }
})();
