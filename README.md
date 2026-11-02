# Portofolio Muhammad Raihan Akbar

Website portofolio interaktif dengan ID card lanyard yang bisa ditarik, halaman detail project, timeline, sertifikat, dan **chatbot AI (Raihan AI)** di pojok kanan bawah.

Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa `npm install`. Chatbot memakai satu serverless function di `api/chat.js`.

## Struktur folder

```
portfolio-raihan/
├── index.html          ← kerangka halaman
├── css/style.css       ← semua tampilan (warna ada di bagian :root paling atas)
├── js/
│   ├── data.js         ← ⭐ SEMUA ISI WEBSITE ADA DI SINI, versi Indonesia (juga dipakai chatbot)
│   ├── data.en.js      ← terjemahan bahasa Inggris untuk isi data.js
│   ├── i18n.js         ← fitur pilih bahasa: kamus teks antarmuka ID/EN + tombol ID | EN
│   ├── app.js          ← render section, routing detail project, animasi
│   ├── lanyard.js      ← fisika tali + ID card
│   ├── chatbot.js      ← widget chat + jawaban cadangan offline
│   └── icons.js        ← ikon SVG
│   ├── sections.js     ← organisasi (kartu + panel kegiatan), prestasi, sertifikat, lightbox
├── api/chat.js         ← backend chatbot (Vercel serverless function)
└── assets/
    ├── dokumentasi/<kegiatan>/NN.webp (+ NN-thumb.webp)
    ├── sertifikat/<id>.webp (+ -thumb.webp)
    ├── kartu/          ← kartu HIMTI, Asisten Lab (depan & belakang), Komunita
    └── foto-raihan.webp, CV
```

## Mengubah isi

Cukup edit **`js/data.js`**. Website dan chatbot otomatis ikut berubah. Yang masih perlu kamu lengkapi (cari tulisan `TODO`):

1. **GitHub**: isi `links.github` dan `links.githubLabel`. Selama masih kosong, tombol GitHub disembunyikan.
2. **Sertifikat**: isi `issuer`, `year`, `link`, dan `image` (misal `assets/sertifikat-python.jpg`). Kalau `image` diisi, gambar asli sertifikat akan tampil.
3. **Project**: isi `repo` kalau kodenya ada di GitHub (tombol *View Code* muncul otomatis), dan tambahkan metrik hasil (akurasi, F1, dll.) di `result`.
4. **Tambah project baru**: salin satu objek di `projects`, ganti `slug`, isi teksnya. Untuk `cover` pakai `"nlp"` atau `"chat"`.

### Menambah dokumentasi, sertifikat, atau kepanitiaan

- **Foto baru**: simpan sebagai `assets/dokumentasi/<kegiatan>/08.webp` dan `08-thumb.webp` (lebar ±640px), lalu tambahkan `["08", "Keterangan foto"]` di `gallery` pada `data.js`.
- **Kepanitiaan HIMTI baru**: tambahkan objek di `committees` (otomatis muncul di panel kartu HIMTI). Isi `gallery` dengan nama folder fotonya, dan `cert` kalau ada sertifikat.
- **Kegiatan Aslab/Komunita baru**: tambahkan objek di `activities` milik organisasi tersebut di `organizations`.
- **Sertifikat baru**: simpan gambarnya di `assets/sertifikat/<id>.webp` + `<id>-thumb.webp`, lalu tambahkan di `certificates` dengan `cat` salah satu dari `pelatihan`, `kepanitiaan`, `lomba`, `seminar`, `komunitas`.
- **Lomba baru**: tambahkan di `awards`.
- **Baris tabel rekap**: tambahkan di `recap` (kolom `sort` berformat `YYYY-MM` untuk urutan tanggal).
- **Link baru**: tambahkan di `linkGroups`. **Frame baru**: tambahkan di `frames` (hanya situs yang mengizinkan di-embed, misalnya Google Maps atau PDF sendiri).

Catatan privasi: nomor ID dan tanggal lahir di kartu Komunita sudah disamarkan. Di foto bersama TI Peduli, wajah anak-anak sudah disamarkan (blur).

Foto di ID card ada di `assets/foto-raihan.webp` (latar merah pas foto sudah dihapus). Ganti file itu kalau mau pakai foto lain.

> CV di `assets/` adalah file asli yang mencantumkan alamat rumah dan nomor HP. Kalau website-nya publik, pertimbangkan versi CV tanpa alamat lengkap. Cek juga nomor HP di CV: `+62 956…` sepertinya salah ketik (nomor seluler Indonesia diawali `+62 8`).

## Coba di komputer sendiri

Buka `index.html` langsung di browser. Semua fitur jalan; chatbot otomatis memakai **mode jawaban cepat** (berbasis data, tanpa AI).

Untuk mencoba chatbot AI-nya secara lokal:

```bash
npm i -g vercel
vercel dev
```

## Deploy ke Vercel (gratis) + aktifkan chatbot AI

1. Upload folder ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com), login pakai GitHub, klik **Add New → Project**, pilih repo tadi, lalu **Deploy**. Tidak perlu setting build apa pun.
3. Buat API key gratis di [Google AI Studio](https://aistudio.google.com/apikey).
4. Di Vercel: **Project → Settings → Environment Variables**, tambahkan:
   - `GEMINI_API_KEY` = API key tadi
5. **Deployments → Redeploy**. Chatbot sekarang menjawab memakai AI.

Opsional:

| Variable | Fungsi |
|---|---|
| `GEMINI_MODEL` | Ganti model Gemini (default `gemini-flash-latest`) |
| `ANTHROPIC_API_KEY` | Pakai Claude sebagai ganti Gemini (berbayar) |
| `ANTHROPIC_MODEL` | Default `claude-haiku-4-5` |
| `AI_PROVIDER` | `gemini` atau `anthropic`, kalau kedua key diisi |

### Cara kerja chatbot

1. Pengunjung mengetik pertanyaan di bubble chat.
2. `chatbot.js` mengirim percakapan ke `/api/chat`.
3. `api/chat.js` menyusun *system prompt* dari `data.js` (grounding), lalu memanggil Gemini/Claude. API key hanya ada di server.
4. Kalau API tidak tersedia (belum ada key, kuota habis, atau dibuka lokal), chatbot otomatis memakai mesin jawaban berbasis kata kunci dari data yang sama, jadi tidak pernah "mati".

Pengaman bawaan: maksimal 600 karakter per pesan, 12 pesan terakhir, 20 permintaan per IP tiap 10 menit, dan instruksi agar AI tidak mengarang informasi.

## Form kontak

Defaultnya, tombol **Kirim Pesan** membuka aplikasi email pengunjung dengan pesan yang sudah terisi. Kalau mau pesan langsung masuk ke inbox tanpa membuka aplikasi email, daftar di [Formspree](https://formspree.io) (gratis), lalu tambahkan di `data.js`:

```js
links: {
  ...
  formEndpoint: "https://formspree.io/f/xxxxxxx"
}
```

## Fitur bahasa (ID | EN)

Tombol **ID | EN** di navbar mengganti seluruh website ke satu bahasa, tanpa campuran: menu, judul, tombol, form, tabel, isi data, sampai jawaban chatbot.

- `js/i18n.js` menentukan bahasa (`?lang=en` di URL → pilihan tersimpan di `localStorage` → bawaan Indonesia), lalu mengisi semua elemen ber-atribut `data-i18n`, `data-i18n-ph` (placeholder), `data-i18n-aria`, dan `data-i18n-html`.
- Teks yang dibuat lewat JavaScript memakai fungsi `t("kunci", { variabel })`.
- Isi data versi Inggris ada di `js/data.en.js` dan digabung otomatis ke `data.js` dengan `mergePortfolio()`.
- Saat bahasa diganti, posisi section yang sedang dibaca diingat, jadi halaman tidak loncat ke atas.
- Chatbot mengirim `lang` ke `/api/chat`, sehingga AI menjawab dalam bahasa yang dipilih.

**Menambah teks baru:** tulis kuncinya di kedua bagian `DICT.id` dan `DICT.en` di `i18n.js`. **Mengubah isi data:** ubah `data.js` (Indonesia) dan bagian yang sama di `data.en.js` (Inggris).

## Fitur tugas: tabel, form, frame, link

- **Tabel** (`#recap`): elemen `<table>` rekap 16 kegiatan dengan pencarian, filter kategori, urut per kolom (`aria-sort`), dan tombol bukti (sertifikat/foto). Di HP otomatis berubah jadi kartu.
- **Form** (`#contact`): input teks, email, `<select>`, radio, textarea dengan penghitung karakter, checkbox persetujuan, tombol reset, dan validasi per kolom.
- **Frame** (`#frames`): `<iframe>` di dalam tampilan jendela browser, berisi CV (PDF) dan peta Google Maps kampus, dimuat saat section-nya hampir terlihat.
- **Link** (`#links`): 14 tautan dalam 4 grup (profil, kampus & lab, komunitas, belajar & tools).

## Fitur interaktif

- Loading screen dan transisi saat membuka detail project
- ID card dengan fisika tali: bisa ditarik, diayun, dan **diketuk 2× untuk dibalik**
- Efek mengetik untuk peran di hero
- Navbar kaca yang menandai section aktif + menu mobile
- Filter skill dengan indikator yang bergeser
- Section Organisasi: tiga kartu bergantung tali (HIMTI, Asisten Lab, Komunita). Klik kartu untuk membuka panel "Yang saya lakukan" berisi kegiatan, dokumentasi, dan sertifikat
- Setiap kegiatan di panel punya slideshow foto otomatis
- Lightbox: geser/swipe, panah keyboard, thumbnail, dan mode slideshow otomatis
- Sertifikat dipisah per kategori (Pelatihan, Kepanitiaan, Lomba, Seminar, Komunitas) dengan detail materi pelatihan
- Section Prestasi dengan sertifikat lomba yang bisa dimiringkan (tilt 3D)
- Halaman detail tiap project (Overview, Problem, Solution, Features, Tech Stack, Process, Challenges, Result)
- Timeline yang menyala mengikuti scroll
- Popup sertifikat
- Sorotan cahaya mengikuti kursor, latar bintang, progress bar scroll
- Menghormati pengaturan *reduce motion* di perangkat

## Performa

- Animasi tali kartu berhenti total saat kartu diam dan saat tidak terlihat di layar.
- Canvas hanya menggambar ulang area tali, bukan seluruh layar. Langit bintang digambar sekali.
- Event scroll dan mouse dibatasi satu kali per frame. Efek dekoratif dijeda saat di luar layar.
- Semua foto berformat WebP dengan versi thumbnail, dan dimuat saat dibutuhkan (lazy load).
