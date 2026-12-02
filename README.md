# DesaVerse 3D — Architecture Edition 2.2

Project Grafika Komputer: visualisasi arsitektur interaktif Kopdes Merah Putih, SPPG dan sekolah. Revisi dari versi 1.0.1; sekolah, jalan, sawah, pepohonan, kendaraan dan konsep kawasan dipertahankan. UI kini berbentuk workstation arsitektur dengan panel tetap, viewport tersendiri, tipografi sederhana, tanpa gradient atau kartu mengambang.

## Jalankan di Visual Studio Code

1. Ekstrak ZIP dan buka folder `DesaVerse3D-Architecture` melalui **File > Open Folder**.
2. Klik kanan `index.html` > **Open with Live Server** (extension Live Server, Ritwick Dey). Jika sebelumnya membuka versi lama, hentikan server lama dahulu dan tekan Ctrl+F5 di browser.
3. Alternatif: jika Node.js tersedia, buka terminal VS Code, jalankan `npm run dev`, kemudian buka `http://localhost:5173`.
4. Tanpa extension atau Node.js, buka `DesaVerse-Offline.html` langsung di Chrome/Edge. Tidak memerlukan npm install, CDN, internet atau API key.
5. Setelah mengedit file sumber, jalankan `npm run build` untuk memperbarui versi offline.

## Kontrol

- Orbit: drag untuk rotasi, scroll untuk zoom, drag kanan/Shift+drag untuk geser.
- Jelajah: WASD/panah untuk jalan, Shift untuk berlari, drag untuk menoleh, Esc kembali ke Orbit.
- Denah: proyeksi ortografis, atap otomatis disembunyikan.
- Potongan atap: buka interior. Klik nama ruang di panel kanan atau lantai ruang untuk fokus otomatis.
- Tur edukasi: 12 tahap, tombol sebelumnya/berikutnya; panah distribusi merupakan ilustrasi.
- Mode malam, jeda, kecepatan animasi, reset, screenshot, fullscreen tetap tersedia.
- Canvas default: geometri 3D diproyeksikan dan digambar oleh CPU. WebGL 2 opsional melalui tombol Renderer; bila layar kosong, kembali ke Canvas atau hapus `?renderer=webgl` dari URL. Kecepatan Canvas bergantung perangkat.

## Revisi arsitektur

Kopdes: ukuran inti 30 x 20 m; gudang bahan pokok terbuka di belakang, gerai 17 x 6 m di depan, klinik 3,5 x 10 m, gudang pupuk 4 x 6 m, area LPG, apotek/simpan pinjam, loading. Fasad merah-putih, ventilasi tinggi, deretan bukaan, kanopi, atap merah, model rak dan ranjang pemeriksaan. Posisi, tinggi, ukuran ruang selain tiga ukuran rujukan, dan detail interior merupakan interpretasi berdasarkan gambar paparan Agrinas 18 November 2025 (lihat docs/REFERENSI.md).

SPPG: model inti 20 x 20 m, ruang gas tambahan di sisi kanan, atap limasan metal abu-biru, dinding aksen biru, kanopi masuk/keluar. Denah direkonstruksi dari DED BGN 2025 lembar 64, tampak lembar 65–66, atap lembar 68. Terdapat 30 zona yang dapat dipilih dan beberapa sub-zona lantai untuk membentuk ruang tak beraturan. Zona tidur staf, toilet, kerja SPPI, konsultasi gizi, lobby, gudang janitor, gudang kering/basah, susu, cuci bahan, penerimaan, gudang alat, persiapan, produksi/rice cooking, simpan hasil, packing, simpan/cuci food tray, loading, locker pria/wanita, distribusi dan ruang gas. Peralatan disederhanakan dari Lampiran 3 dan 4 (lembar 92–107).

Sekolah: model dan kedua ruang dari versi sebelumnya tetap digunakan.

## Struktur

- `index.html` — antarmuka utama
- `src/data.js` — koordinat dan metadata denah, alur tur
- `src/world.js` — geometri bangunan, interior dan lingkungan
- `src/engine.js` — rendering WebGL/Canvas, kamera dan mesh
- `src/main.js` — interaksi, pemilihan, navigasi dan animasi
- `src/style.css` — desain workstation
- `server.mjs`, `build.mjs`, `package.json` — server, build, skrip pemeriksaan
- `DesaVerse-Offline.html` — aplikasi mandiri
- `docs/` — sumber, gambar rujukan PDF, screenshot versi baru

## Pengujian dan batasan

`npm run check` dan `npm run build` berhasil. HTML offline diuji dengan Chromium headless / Canvas: masterplan, pemilihan Kopdes (7 zona utama), SPPG (30 zona), denah, ruang produksi, mode jelajah/W, malam, tur 2/12, sekolah (2 ruang), reset; tanpa error JavaScript. Pada lingkungan uji Canvas sekitar 9–10 FPS. WebGL 2 dan Live Server di komputer pengguna belum diuji. Model memakai material datar/low-poly. Renderer Canvas menggunakan pengurutan poligon sederhana; artefak sambungan dan clipping mungkin muncul terutama dekat dinding. Collision hanya dinding. Luas yang ditampilkan untuk satu sub-zona persegi panjang tidak selalu merupakan luas keseluruhan ruang berbentuk L. Denah dan bukaan pintu disederhanakan; bukan gambar konstruksi, BIM, verifikasi sanitasi, atau sertifikasi BGN. Detail fondasi, rangka, listrik, plumbing, gas dan limbah tidak dimodelkan secara teknis. Lokasi sekolah dan tapak bersifat ilustratif.

## Revisi 2.1 — perbaikan logistik
- Truk merah menghubungkan loading Kopdes dengan loading masuk SPPG di depan gedung; tidak lagi melintas di sisi belakang dekat toilet.
- Truk hijau menghubungkan pintu distribusi SPPG dengan titik penerimaan sekolah. Kedua kendaraan berhenti di luar dinding, barang dipindahkan secara konseptual oleh petugas.
- Jalur parkir, indikator aktivitas, dan label ruangan anti-tumpang tindih. Model sekolah dan denah bangunan dipertahankan.
- Jalur adalah rancangan simulasi, bukan verifikasi radius putar kendaraan atau rekayasa lalu lintas resmi.


## Revisi 2.2 — tata rak Kopdes dan clean code
- Gerai toko Kopdes diubah menjadi tiga gondola rak utama: kiri, tengah, dan kanan, agar sirkulasi pengunjung lebih jelas.
- Gudang bahan pokok diubah dari kumpulan rak kecil terpisah menjadi beberapa rak panjang bergaya gudang, ditambah palet di sisi kiri dan kanan.
- Generator interior Kopdes dirapikan dengan fungsi khusus `populateKopdesStore`, `populateKopdesWarehouse`, `longRackX`, dan `longRackZ` agar kode lebih bersih dan mudah dipelihara.
- Sekolah, SPPG, alur kendaraan, dan fitur navigasi tidak dihapus.
