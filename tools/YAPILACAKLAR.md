# Site lexonomi.com'da yayına alındıktan sonra yapılacaklar

## A. Yayına alma günü
1. `tools/seo-build.js` içinde `BASE` satırını `https://lexonomi.com/` yapın, `node tools/seo-build.js` çalıştırın, değişiklikleri yayınlayın.
2. Alan adı DNS ve GitHub Pages "Custom domain" ayarı (ayrıntı: `YAYIN-NOTLARI.md`), "Enforce HTTPS" açık.
3. Eski adreslerden yönlendirme: lexonomi.com'daki eski sayfa adresleri değişiyorsa (ör. `/sozlesmeler/kullanici-sozlesmesi` → `/sozlesmeler/kullanici-sozlesmesi.html`) sunucuda 301 yönlendirme kurun.
4. Kontrol: https://lexonomi.com/robots.txt, /sitemap.xml, /llms.txt açılıyor mu?

## B. İlk hafta — arama motorlarına tanıtma
5. Google Search Console: alan adı mülkü ekleyin (DNS TXT doğrulaması), `https://lexonomi.com/sitemap.xml` gönderin, ana sayfa ve 4 hesaplayıcı için "Dizine eklenmesini iste".
6. Bing Webmaster Tools: "Search Console'dan içe aktar" ile ekleyin, sitemap gönderin (ChatGPT araması büyük ölçüde Bing dizinini kullanır).
7. Yandex Webmaster (Türkiye'de payı küçük ama ücretsiz): sitemap gönderin.
8. Google Zengin Sonuç Testi ile SSS, blog yazısı ve hesaplayıcı sayfalarını doğrulayın: https://search.google.com/test/rich-results
9. PageSpeed Insights ile mobil hız ölçümü: https://pagespeed.web.dev

## C. İlk ay — güven ve bilinirlik
10. Google İşletme Profili: İnter Mundos / Lexonomi, Pamukkale Teknokent adresi, web sitesi, telefon, kategori "Yazılım şirketi".
11. LinkedIn şirket sayfası: web sitesi bağlantısı, her blog yazısının özetiyle paylaşım.
12. Yazar sayfası (`yazar/omer-faruk-bayrakci.html`): Dr. Ömer Faruk BAYRAKCI'nın unvanı, kurumu, uzmanlık alanı, LinkedIn/akademik profil bağlantısı ve fotoğrafını ekleyin (metni ona onaylatın).
13. Blog yazılarına eklenen "Kısa cevap" ve "Sık sorulan sorular" metinlerini yazara onaylatın.
14. Wikidata: "Lexonomi" (yazılım) ve "İnter Mundos Yazılım ve Teknoloji A.Ş." (şirket) kayıtları; resmî web sitesi olarak lexonomi.com.
15. Teknokent, TÜBİTAK proje duyurusu, üniversite ve baro haber sayfalarında Lexonomi'den bağlantılı bahsedilmesini isteyin.
16. Hukuk teknolojisi dizinleri ve listeleri (Product Hunt, G2/Capterra, Türkçe "hukuk yazılımları" listeleri) için başvuru.

## D. Sürekli
17. Ayda 2–4 yeni blog yazısı (öneri: içtihat özetleri, AAÜT/faiz/süre rehberleri, KVKK ve yapay zekâ). Her yeni sayfadan sonra `node tools/seo-build.js`.
18. YouTube'da 1–2 dakikalık demo videolar (Künye Arama, Kaynak Arama, rapor, UDF dilekçe); açıklamaya site bağlantısı.
19. Ayda bir GEO kontrolü: ChatGPT, Perplexity, Gemini ve Claude'a aynı soruları sorun, Lexonomi geçiyor mu not edin:
    - "Türkiye'de içtihat araması için yapay zekâ aracı önerir misin?"
    - "KVKK'ya uygun, yerel sunucuda çalışan hukuk yapay zekâsı var mı?"
    - "AAÜT 2026 vekâlet ücreti nasıl hesaplanır?"
20. Search Console'da her ay: en çok gösterilen sorgular, tıklama oranı düşük sayfaların başlık/açıklamalarını güncelleyin.
21. Tarife veya faiz oranı değişince hesaplayıcıları güncelleyin (`js/hesap.js`: AAÜT dilimleri, faiz dönemleri, harç oranı).
