# BLACK OWL HALLOWEEN 2027
## The Hollowverse • Chapter I — The Awakening

**Website live** — https://heryanjo.github.io/BO---Halloween-2027/

GitHub Pages dibangun otomatis dari branch main melalui GitHub Actions. Repository ini berstatus public sesuai persetujuan pemilik. Semua kode, konsep gambar, prompt dan PDF dapat diakses publik.

**Untuk membuka langsung tanpa server**, klik dua kali [Buka Hollowverse.html](<Buka Hollowverse.html>) di File Explorer atau Finder. Biarkan file ini di samping folder public karena gambar dimuat dari folder tersebut. Setelah mengubah kode situs, jalankan `node scripts/offline.mjs` untuk memperbarui salinan ini.

[Buka PDF presentasi](exports/BLACK_OWL_HALLOWEEN_2027_THE_HOLLOWVERSE.pdf) untuk pemutaran mandiri. Seluruh materi adalah konsep untuk tinjauan kreatif. BLACK OWL ditulis sementara dengan huruf biasa. Logo resmi belum tersedia.

[Katalog merchandise](exports/HOLLOWVERSE_MERCHANDISE.pdf) memuat 36 mockup produk dan kemasan Mini Guardians. [Coba buka blind box di situs](https://heryanjo.github.io/BO---Halloween-2027/#merch). Untuk membuat ulang potongan gambar dari enam papan produk lokal, jalankan `node scripts/merch.mjs` lalu `node scripts/assets.mjs`.

### Windows dan macOS
Gunakan Node.js 24 dan npm. Di Windows buka PowerShell pada folder HALLOWEEN. Di macOS buka Terminal dan gunakan cd menuju folder proyek. Jalankan dua perintah berikut dari folder yang berisi package.json.

```sh
npm install
npm run dev
```

Buka alamat Local dari Vite, biasanya http://localhost:5173. Bila PowerShell membatasi npm.ps1, gunakan npm.cmd untuk kedua perintah. Instalasi pertama memerlukan akses npm. Situs mengambil font, ilustrasi, dan materi kampanye dari komputer lokal. Ctrl+C menghentikan server.

### Untuk presenter
Buka Menu di kanan atas lalu tekan Presentation di paling bawah. Panah kiri dan kanan berpindah slide. O menampilkan atau menutup ikhtisar, F mengubah layar penuh. Home dan End menuju awal atau akhir. Tombol × menutup presentasi. Esc dapat keluar dari layar penuh lebih dahulu. Pilih gambar di situs untuk membuka galeri lalu geser atau gunakan panah. Buka figur koleksi dan ketuk kartunya untuk membaca cerita.

[Panduan logo](exports/HOLLOWVERSE_BRAND_GUIDELINES.pdf) mencakup bentuk utama, simbol, huruf dan warna. [Data Oktober](src/october.js) memuat program, koleksi dan kampanye. Semua jadwal merupakan usulan.

### Penyuntingan
- [Data](src/realms.json) menyimpan nama dan kolom outlet. Isi kolom dengan nama outlet hanya setelah keputusan tim. [Narasi](src/story.js) dan [atlas](src/atlas.js) memakai urutan dunia serta objek yang sama. Pertahankan ID untuk menjaga jalur gambar.
- [Arah kreatif](docs/CREATIVE_DIRECTION.md) · [Identitas](docs/BRAND_GUIDELINES.md) · [Karakter](docs/CHARACTER_BIBLE.md) · [Atlas](docs/DECORATION_ATLAS.md) · [Catatan presenter](docs/JOURNEY.md) · [Sumber](docs/SOURCES.md).
- [Manifest](prompts/IMAGE_GENERATION_MANIFEST.json) dan [prompt](prompts/IMAGE_PROMPTS.md). Gambar PNG merupakan sumber lokal. WebP dipakai saat penayangan. Status pending berarti menunggu keputusan pemilik merek.
- Situs memakai Vite, modul JavaScript, CSS dan GSAP. Jalankan npm run build untuk membuat dist. Tidak perlu server aplikasi atau akun.
- Dengan Google Chrome lokal, jalankan npm run export untuk membuat ulang PDF. Ekspor memulai Vite sementara. Untuk Edge, setel BROWSER_CHANNEL ke msedge. Playwright memakai Chrome lokal, tanpa mengunduh browser. Jalankan node scripts/review.mjs untuk memeriksa navigasi dan tampilan.
- Jika materi berubah, jalankan npm run assets untuk menyegarkan WebP dan dokumentasi. Jika judul kampanye berubah, jalankan node scripts/plates.mjs lalu npm run assets dan npm run export. Cadangkan karya yang sudah disetujui sebelum membangun ulang. Skrip brand, panels dan objects hanya diperlukan saat mengganti gambar atau vektor sumber.

