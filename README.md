# bugrahnd.com.tr

Buğrahan Deveci'nin portfolyo sitesi. Astro (statik), vanilla CSS, neredeyse sıfır JavaScript. İngilizce `/`, Türkçe `/tr/`.

## Geliştirme

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run preview    # derlenmiş siteyi gösterir
```

## İçerik

- Projeler, deneyim, belgeler: `src/data.ts` (her metin `{tr, en}`).
- Arayüz metinleri: `src/i18n.ts`.
- Öne çıkan proje, carousel sırası, sosyal linkler: `src/site.ts`.
- Görseller: `src/assets/images/<proje>/*.webp`. Astro bunlardan responsive AVIF/WebP üretir.
  `data.ts`'te `/assets/images/<proje>/<ad>.png` yazmak aynı adlı `.webp` dosyasını seçer.
- `public/` olduğu gibi yayınlanır: Unity WebGL oyunları (`numbo/`, `tileup/`), `fetih/`, PDF'ler, videolar.

## Yayın

`main`'e push edilince `.github/workflows/deploy.yml` derleyip GitHub Pages'e yayınlar.
Cloudflare Pages'e taşınırken: derleme komutu `npm run build`, çıktı klasörü `dist`. `public/_headers` orada devreye girer.
