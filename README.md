# Laman Hari Lahir Mama

Laman ucapan hari lahir ringkas, responsif dan boleh dibuka terus melalui pelayar web. Gambar Mama disimpan dalam folder `assets`.

## Terbitkan menggunakan GitHub Pages

Workflow penerbitan automatik sudah disediakan di `.github/workflows/pages.yml`. Untuk mengaktifkan GitHub Pages kali pertama:

1. Buka [Settings → Pages](https://github.com/danishikmal7501-boop/hari-lahir-mama/settings/pages).
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Simpan tetapan jika GitHub memaparkan butang **Save**.
4. Buka tab **Actions** dan pastikan workflow **Deploy birthday website to GitHub Pages** berjalan hingga berjaya.
5. Selepas deployment berjaya, laman boleh dibuka di https://danishikmal7501-boop.github.io/hari-lahir-mama/.

## Struktur fail

- `index.html` — kandungan dan ucapan hari lahir.
- `style.css` — reka bentuk responsif.
- `script.js` — butang kejutan dan animasi konfeti.
- `assets/mama.webp` — gambar Mama.
- `.github/workflows/pages.yml` — penerbitan automatik GitHub Pages.

Laman ini tidak menggunakan framework, pangkalan data atau library luaran.
