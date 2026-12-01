# Lexonomi sitesi — SEO / GEO yayın notları

## Sayfa ekledikten veya metin değiştirdikten sonra
```
node tools/seo-build.js
```
Bu komut her sayfaya üst menü, altbilgi, canonical, paylaşım etiketleri ve schema.org verisini sabit yazar;
`sitemap.xml`, `robots.txt` ve `llms.txt` dosyalarını yeniden üretir. Tekrar çalıştırmak güvenlidir.

- Yeni sayfa: `<div id="hdr"></div>` ve `<div id="ftr"></div>` yer tutucularıyla oluşturun, `<body data-root="../" data-page="...">` ve `<meta name="description">` ekleyin, sonra komutu çalıştırın.
- Yeni blog yazısı: `blog/` altına koyun; `<time datetime="YYYY-AA-GG">`, `class="doc-meta"` içinde `<b>Yazar Adı</b>` ve kapak görseli (`tools/seo-build.js` içindeki `COVERS` listesine .jpg kapağı) ekleyin. Yeni yazarı `AUTHORS` listesine yazın.

## lexonomi.com'a taşıma (6. madde)
1. `tools/seo-build.js` içinde `BASE` değerini `https://lexonomi.com/` yapın ve komutu çalıştırın.
2. Site kökünde `CNAME` dosyası oluşturup içine `lexonomi.com` yazın (GitHub Pages kullanılacaksa).
3. Alan adı DNS kayıtlarını GitHub Pages'e yönlendirin (A kayıtları 185.199.108–111.153, `www` için CNAME `zeyerdm.github.io`).
4. GitHub → Settings → Pages → Custom domain: `lexonomi.com`, "Enforce HTTPS" açık.
5. Eski github.io adreslerinden yeni adrese canonical otomatik geçer; ana sitedeki (lexonomi-web-sitesi) KVKK yazısının canonical'ını da lexonomi.com adresine güncelleyin.
6. Google Search Console'a lexonomi.com'u ekleyip `https://lexonomi.com/sitemap.xml` gönderin; Bing Webmaster Tools için de aynısı.

Not: `robots.txt` yalnızca alan adının kökünde okunur. github.io alt klasöründe çalışmaz; lexonomi.com'da devreye girer.
