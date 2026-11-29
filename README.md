# 300 Days — Vintage Pink Scrapbook

Website anniversary statis (HTML/CSS/JS murni, tanpa framework, tanpa backend). Semua data penyunting diatur dari satu file: `js/config.js`.

## 1. Jalankan secara lokal

Karena modul JS pakai `type="module"`, buka file lewat **server statis**, bukan langsung `file://`.

Pilih salah satu:

- VS Code: install extension "Live Server" → klik kanan `index.html` → "Open with Live Server".
- Python: `python3 -m http.server 8080` lalu buka `http://localhost:8080`.
- Node: `npx serve .`

## 2. Edit konten — semua di `js/config.js`

| Yang mau diubah | Field di `config.js` |
|---|---|
| Nama pasangan | `partnerName` |
| Nama panggilan | `nickname` |
| Tanggal jadian | `anniversaryStartDate` (format `YYYY-MM-DD`) |
| Passcode login | `passcode` |
| Musik BGM | `music.url` (link mp3/ogg) dan `music.title` |
| Tanggal buka kapsul waktu | `timeCapsule.openDate` |
| Isi surat kapsul waktu | `timeCapsule.greeting`, `paragraphs`, `closing`, `signature` |
| Daftar & isi kupon gacha | array `coupons` (boleh tambah/kurang/ubah) |
| Foto puzzle | `puzzle.image` (kosongkan untuk pakai pola dekoratif bawaan) |

## 3. Menambahkan foto kenangan

Edit array `memories` di `config.js`. Tiap entri:

```js
{ id: "m6", title: "Judul", date: "2026-05-01", image: "assets/images/memories/nama-file.jpg", story: "Cerita singkatnya..." }
```

Taruh file fotonya di `assets/images/memories/`. Kalau `image` dikosongkan (`""`), otomatis dipakai placeholder scrapbook (ikon kamera) — tidak akan pernah muncul ikon broken image.

## 4. Mengganti musik

- Lewat URL: isi `music.url` dengan link file audio publik.
- Lewat file lokal: taruh file di `assets/audio/`, lalu isi `music.url: "assets/audio/nama-file.mp3"`.
- Musik tidak autoplay — pengguna harus menekan tombol play dulu (sesuai kebijakan browser).

## 5. Kupon

Tambah/kurangi/ubah isi array `coupons`. Setiap perangkat hanya bisa gacha 1x per hari (berdasarkan tanggal lokal perangkat). Catatan jujur: ini pembatasan sisi klien — bisa saja dilewati lewat developer tools atau menghapus LocalStorage browser. Untuk kado pribadi/romantis ini sudah cukup; jangan andalkan untuk sistem yang butuh keamanan sungguhan.

## 6. Deploy ke Vercel

1. Push folder ini ke repo GitHub (atau upload langsung lewat Vercel CLI/dashboard).
2. Di Vercel, buat project baru dari repo ini dengan setting:
   - **Framework Preset:** Other
   - **Build Command:** (kosongkan)
   - **Output Directory:** `.`
   - **Install Command:** (kosongkan)
3. Deploy. Tidak ada proses build, semua file statis langsung disajikan.

## Struktur proyek

```
index.html
css/style.css
js/
  config.js      -> semua data yang bisa diedit
  storage.js     -> helper LocalStorage terpusat
  auth.js        -> login/logout (hanya kunci tampilan, bukan autentikasi aman)
  navigation.js  -> tab switching SPA
  countdown.js   -> relationship counter & countdown kapsul waktu
  music.js       -> mini BGM player
  gacha.js       -> daily gacha (1x/hari per perangkat)
  coupons.js     -> dompet kupon (AVAILABLE/USED)
  puzzle.js      -> jigsaw 3x3 tap-to-swap
  app.js         -> menghubungkan semuanya ke DOM
assets/
  images/memories/     -> taruh foto kenangan di sini
  images/decorations/  -> (opsional) aset dekorasi tambahan
  audio/               -> (opsional) file musik lokal
  favicon.png
```

## Catatan keamanan

Login di sini hanya mengunci **tampilan** di sisi browser. Karena ini website statis, siapapun yang membuka source code bisa melihat passcode di `config.js`. Jangan pakai untuk data yang benar-benar rahasia.

## Testing yang sudah dilakukan

Diuji otomatis dengan Playwright (Chromium) pada lebar 360px, 390px, 430px, tablet (768px), dan desktop (1280px): login salah/benar, status login bertahan setelah refresh, logout tidak menghapus kupon, satu kali gacha per hari, dompet kupon menyimpan status setelah refresh, puzzle swap & progress, kapsul waktu tetap terkunci sebelum waktunya, tidak ada horizontal overflow, dan tidak ada error JavaScript di console (selain kegagalan memuat CDN font/confetti saat diuji di lingkungan tanpa akses internet keluar — ini akan berfungsi normal begitu dideploy).
