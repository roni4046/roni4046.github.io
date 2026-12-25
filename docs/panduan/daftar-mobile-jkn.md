# Panduan Lengkap Mobile JKN: Download, Daftar, Nomor HP, OTP, dan Spesifikasi HP

Disusun 25 Desember 2026 dari halaman Google Play, App Store, buku panduan dan manual pengguna BPJS Kesehatan, Perpres 117/2026, serta sumber pendukung yang dicantumkan di akhir.

![Ikon aplikasi Mobile JKN BPJS Kesehatan](../images/mobile-jkn-ikon.png)

**Ringkasan satu kalimat:** Unduh gratis dari Play Store/App Store, siapkan NIK KTP yang cocok dengan Dukcapil, nomor HP **milik sendiri** yang aktif, **berpulsa** untuk SMS OTP, dan **belum pernah dipakai peserta JKN lain** (keluarga maupun kerabat), serta HP Android 10 ke atas (atau iOS 15.6 ke atas).

---

## 1. Bedakan dulu: akun aplikasi vs kepesertaan JKN

Ini yang paling sering bikin bingung. Manual resmi BPJS menyatakan: setelah berhasil mendaftar akun Mobile JKN, **status Anda belum otomatis menjadi peserta JKN**.

| Hal | Arti | Data yang dipakai |
|---|---|---|
| **Akun Mobile JKN** | Login untuk masuk ke aplikasi | NIK, nama, tanggal lahir, nomor HP, email, password, PIN |
| **Kepesertaan JKN** | Status resmi sebagai peserta BPJS Kesehatan | NIK/KK, FKTP, kelas rawat (KRIS), iuran, nomor kartu JKN |

```mermaid
flowchart LR
  A["Download aplikasi resmi"] --> B["Daftar akun Mobile JKN<br/>NIK + verifikasi wajah + OTP HP"]
  B --> C{"Sudah jadi peserta JKN?"}
  C -->|"Ya"| D["Login, aktifkan email/PIN<br/>semua fitur terbuka"]
  C -->|"Belum"| E["Menu Pendaftaran Peserta Baru<br/>KK + FKTP + kelas + iuran"]
  E --> F["Bayar iuran pertama via VA/autodebit<br/>status peserta aktif"]
  F --> D
```

![Tampilan Beranda Mobile JKN: Status Peserta Aktif dan menu Antrean Online, Info Peserta, Info Iuran, Perubahan Data, Penambahan Peserta, Menu Lainnya](../images/mobile-jkn-tampilan-1.png)

*Gambar resmi dari halaman Google Play: layar Beranda saat status peserta aktif, dengan pintasan ke Antrean Online, Info Peserta, dan Info Iuran.*

---

## 2. Cara download yang aman

| Platform | Link resmi | Developer | Versi terakhir | Ukuran |
|---|---|---|---|---|
| Android | [Google Play: app.bpjs.mobile](https://play.google.com/store/apps/details?id=app.bpjs.mobile&hl=id) | BPJS Kesehatan | 5.1.0 | ~143,83 MB (APK) sampai 162,8 MB (XAPK, tergantung build) |
| iPhone/iPad | [App Store: Mobile JKN](https://apps.apple.com/id/app/mobile-jkn/id1237601115) | BPJS Kesehatan | 5.1.0 (7 Des) | 230,9 MB |

Data Play Store per 25 Desember 2026: **100 jt+ unduhan**, **1,07 jt ulasan**, rating 4,3, gratis, rating kontak 3+ (Pemerintah), deskripsi diperbarui 21 Nov 2026, catatan rilis *"Update Mobile JKN 5.1.0 – Rapor Prolanis – Kontak Dokter – Perbaikan Bug"*.

**Langkah download (Android):**
1. Buka Google Play, cari **Mobile JKN**, atau buka langsung link di atas.
2. Cek **developer: BPJS Kesehatan** dan nama paket `app.bpjs.mobile`. Jangan tertukar dengan `Mobile JKN Faskes` (itu aplikasi untuk petugas faskes).
3. Tekan **Instal**, tunggu selesai, lalu buka aplikasi.
4. Saat diminta, izinkan **kamera** (verifikasi wajah), **SMS** (kode OTP), **notifikasi**, dan **internet**.

**Aturan keamanan download:**
- Prioritaskan Play Store atau App Store. Kalau terpaksa mengambil APK dari situs pihak ketiga, cocokkan **package name `app.bpjs.mobile`**, tanda tangan developer BPJS Kesehatan, dan hasil scan antivirus.
- Jangan pernah memasukkan NIK, password, PIN, atau **kode OTP** ke formulir/akun yang tidak jelas, termasuk yang mengaku petugas BPJS.

---

## 3. Spesifikasi HP: yang resmi vs yang disarankan

**Yang pasti dari manifest aplikasi (Play Store/App Store & pencatatan versi):**

| Item | Android | iPhone |
|---|---|---|
| Sistem operasi minimum | **Android 10 (API 29)** untuk versi 5.1.0 | **iOS 15.6** ke atas |
| Versi lama untuk HP lawas | 4.16.1 (Apr 2026) masih **Android 8.0+**, ukuran 137 MB | Tidak tercantum |
| Target Android | Android 16 (API 36) | — |
| Ukuran unduhan | 143,83 MB (APKMirror), 143,97 MB (Uptodown XAPK), 162,8 MB (APKPure XAPK) | 230,9 MB |
| Fitur perangkat | Kamera untuk verifikasi wajah, penerima SMS, internet, Play Services (Health Connect untuk fitur BUGAR) | Kamera, SMS, internet |

**RAM dan ROM: tidak ada angka resmi yang dipublikasikan BPJS.** Angka di bawah ini *rekomendasi praktis*, bukan syarat resmi:

| Komponen | Rekomendasi praktis | Alasan |
|---|---|---|
| RAM | **Minimal 2 GB**, lebih nyaman 3–4 GB | Verifikasi wajah (liveness) dan multiproses lebih stabil; sumber rekomendasi 2 GB: Radar Pena (2024) |
| Penyimpanan kosong | **Minimal 4 GB free** (APK 144 MB + data/cache + ruang update) | Update berikutnya biasanya mengunduh paket baru sebelum memasang; artikel lama 2024 menyebut 100 MB, sudah tidak relevan dengan ukuran sekarang |
| Layar | 720 × 1280 atau lebih (rekomendasi Radar Pena 2024) | Tampilan form dan verifikasi wajah lebih jelas |
| Jaringan | Internet stabil + sinyal SMS kuat | OTP dikirim lewat SMS, verifikasi data butuh online |

**Cek HP sendiri:** `Setelan > Tentang ponsel > Versi Android` dan `Setelan > Penyimpanan`. Kalau Play Store bilang *"Perangkat Anda tidak kompatibel"*, berarti Android di bawah 10 (untuk versi terbaru) atau ada pembatasan perangkat lain.

---

## 4. Aturan daftar akun Mobile JKN (untuk yang sudah jadi peserta)

Sumber: [Manual Akun Mobile JKN - BPJS Kesehatan](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/akun-mobile-jkn.html) + alur verifikasi wajah pada panduan 2025/2026.

**Siapkan:**
- e-KTP asli: **NIK 16 digit**, nama lengkap, tanggal lahir **sama persis dengan data Dukcapil**
- Nomor HP **milik sendiri** yang aktif, **berpulsa**, dan **belum terdaftar untuk akun/peserta JKN lain** (lihat bagian 6)
- Email aktif (untuk verifikasi & VA)
- Kamera depan yang berfungsi, cahaya terang

**Langkah:**
1. Buka aplikasi → **Masuk/Daftar** (pojok kiri atas) → **Daftar**.
2. Isi **NIK, Nama, Tanggal Lahir, Captcha** → **Verifikasi Data**.
3. **Verifikasi wajah** (pada versi terbaru): wajah di dalam bingkai, ikuti instruksi kedip/buka mulut/geleng; lepas masker, kacamata, topi; cahaya dari depan.
4. Isi **nomor handphone**, alamat, **email**, dan **password** → **Kirim Kode Verifikasi**.
5. Centang **Saya Setuju** pada syarat dan ketentuan → **Selanjutnya**.
6. Masukkan **kode OTP** dari SMS → **Registrasi**.
7. Jika muncul verifikasi email, masukkan kode dari email tersebut.
8. Login dengan **NIK / Nomor Kartu BPJS + password**, lalu buat/aktifkan **PIN** dan biometrik bila mau.
9. Cek: kalau menu **Pendaftaran Pelayanan (antrean)** masih terkunci, berarti verifikasi nomor HP belum selesai → ulangi verifikasi nomor HP.

> **Catatan penting:** Pendaftaran akun ini hanya membuat akun aplikasi. Kalau belum terdaftar sebagai peserta JKN, lanjut ke bagian 5.

---

## 5. Aturan daftar menjadi peserta JKN (PBPU/Mandiri)

Sumber: [Manual Administrasi Kepesertaan JKN](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/administrasi%20JKN.html), [Buku Panduan Layanan Peserta JKN](https://www.bpjs-kesehatan.go.id/uploads/information/11082025064506-5f590e4e-247b-467a-aa58-fecb6a7a2dc0.pdf), dan Perpres 117/2026.

**Dokumen & data yang disiapkan:**
- **e-KTP / Kartu Keluarga (KK)**; calon peserta wajib punya **NIK/E-KTP** (anak belum punya KTP bisa memakai Kartu Identitas Anak / akta kelahiran untuk identitas)
- **Nomor KK** dan captcha
- **Email aktif** + **nomor HP milik sendiri yang aktif, berpulsa, dan unik** (belum dipakai anggota keluarga/kerabat yang sudah terdaftar JKN) untuk OTP
- **Rekening bank mitra autodebit** (BNI, BRI, BTN, Mandiri, BCA; boleh atas nama Kepala Keluarga/anggota satu KK) atau siap membayar lewat **Virtual Account**
- WNA: paspor + surat izin kerja resmi

**Langkah di aplikasi:**
1. Beranda → **Pendaftaran Peserta Baru** → baca syarat & ketentuan → **Selanjutnya**.
2. Masukkan **nomor KK** + captcha → **Lanjut** → **Tambah** anggota yang akan didaftarkan.
3. Isi formulir data diri sesuai KTP/KK → **Simpan**.
4. Pilih **FKTP** (puskesmas/klinik/dokter perorangan) dan **kelas rawat inap** (KRIS A/B/C); sistem menampilkan iuran per jiwa dan total satu keluarga.
5. Masukkan **email dan nomor telepon** → verifikasi **OTP nomor HP**.
6. Baca persetujuan peserta → **Selanjutnya**.
7. Selesai: muncul **Virtual Account** (juga dikirim ke email) untuk bayar iuran pertama.

**Iuran PBPU/BP per orang per bulan (Perpres 117/2026, berlaku 1 Des 2026; nominal tidak naik):**

| Kelas lama | Kelas baru | Total iuran | Dibayar peserta | Bantuan pemerintah |
|---|---|---|---|---|
| Kelas 3 | **KRIS C** | Rp42.000 | Rp35.000 | Rp7.000 (khusus status aktif) |
| Kelas 2 | **KRIS B** | Rp100.000 | Rp100.000 | — |
| Kelas 1 | **KRIS A** | Rp150.000 | Rp150.000 | — |

![Tampilan Info Peserta: status Aktif, kelas rawat, tipe peserta, dan FKTP](../images/mobile-jkn-tampilan-2.png)

*Gambar resmi dari halaman Google Play: layar Info Peserta yang menampilkan status aktif, kelas, dan Faskes Tingkat Pertama.*

![Tampilan Info Iuran: total tagihan, jumlah peserta sudah bayar dan belum bayar, pengingat bayar sebelum tanggal 10](../images/mobile-jkn-tampilan-5.png)

*Gambar resmi dari halaman Google Play: layar Info Iuran dengan pengingat pembayaran sebelum tanggal 10 setiap bulan.*

**Aturan penting lain:**
- **Pembayaran iuran pertama:** paling cepat **14 hari**, paling lambat **30 hari** setelah pendaftaran (Buku Panduan Layanan Peserta JKN). Iuran bulanan jatuh tempo **paling lambat tanggal 10** bulan berjalan.
- **Satu KK:** seluruh anggota keluarga yang tercantum dalam KK wajib didaftarkan sebagai peserta JKN.
- **Penambahan anggota keluarga lewat aplikasi** hanya untuk segmen: PBPU/BP Perorangan (eksisting), BP Penyelenggara Negara (baru), PPU (baru). Pendaftaran **Bayi Baru Lahir (BBL)** lewat jalur PBI JK; iuran BBL dibayar paling lama **28 hari sejak lahir** (Perpres 117/2026).
- **Perubahan kelas rawat PBPU** bisa dilakukan setelah **1 tahun** dan berlaku untuk seluruh anggota keluarga, mulai bulan berikutnya.
- **Auto debit di aplikasi:** nomor HP yang dimasukkan harus **sama dengan nomor yang terdaftar di SMS/mobile banking**, lalu otorisasi PIN/OTP bank.

---

## 6. Aturan nomor HP: satu nomor untuk satu peserta, jangan pakai nomor keluarga

Ini penyebab paling sering pendaftaran ditolak dan OTP tidak pernah sampai.

**Aturan inti:**
- Nomor HP yang dimasukkan saat daftar adalah **nomor yang ditunjuk untuk menerima OTP**. Nomor itu wajib:
  1. **Aktif dan berpulsa**, bisa menerima SMS, bukan masa tenggang.
  2. **Milik peserta yang mendaftar**, **bukan nomor anggota keluarga atau kerabat yang statusnya sudah terdaftar JKN / sudah terhubung ke akun Mobile JKN lain**.
  3. **Unik di sistem**: satu nomor HP hanya terikat pada **satu akun peserta**.
- Kalau nomor yang dimasukkan sudah dipakai peserta lain, aplikasi menolak dengan pesan ***"Nomor handphone yang anda masukkan sudah pernah digunakan oleh peserta lain"*** atau ***"nomor HP sudah terdaftar"***.
- Penyebab bentrokan yang umum: anggota satu KK memakai nomor yang sama, nomor lama belum dilepas dari akun sebelumnya, nomor yang dikembalikan operator lalu dipakai lagi, atau pendaftaran lama yang gagal di tengah jalan tetapi nomornya sudah tercatat.
- **Tanggungan keluarga tidak perlu akun sendiri:** untuk anak/orang tua yang masih tercatat sebagai tanggungan dalam satu KK, satu akun Mobile JKN milik kepala keluarga cukup untuk melihat dan mengelola data keluarga. Jadi tidak perlu meminjam nomor mereka.
- **Batas perangkat:** muncul pesan *"Perangkat Anda sudah digunakan untuk login oleh lebih dari 3 NIK yang berbeda"* bila satu HP dipakai login lebih dari **3 NIK** (dilaporkan pengguna dan dikonfirmasi lewat Care Center 165). Teks pop-up lengkap, tangkapan layar, dan langkah pelepasannya ada di [Notifikasi gagal login Mobile JKN (batas 3 NIK per HP)](notifikasi-gagal-3-nik-mobile-jkn.md).
- **Jangan pinjam nomor orang lain** untuk OTP: kode itu kunci akun dan data kesehatan Anda.

**Kenapa ada artikel lama yang bilang "nomor HP harus sama dengan data BPJS"?**
- Panduan cabang tahun 2022 (kutipan pejabat BPJS Cabang Samarinda) menjelaskan: bila nomor HP di **masterfile kepesertaan** tidak sama dengan nomor yang dipakai daftar aplikasi, sistem tidak bisa mengirim OTP ke nomor itu, jadi data kontak harus diperbarui dulu.
- Pada praktik 2024–2026, hambatan yang jauh lebih sering adalah **nomor sudah dipakai akun peserta lain**, termasuk nomor keluarga/kerabat. Keduanya tidak bertentangan jika dirumuskan begini: **pakai nomor milik sendiri yang tercatat di data BPJS; kalau nomor itu sudah dipakai akun orang lain atau sudah mati, perbarui data kontak lewat kanal resmi lebih dulu, baru daftar dengan nomor unik milik Anda.**

**Cara mengatasi "nomor HP sudah digunakan peserta lain":**

| Kondisi | Yang dilakukan |
|---|---|
| Nomor itu memang dipakai anggota keluarga/kerabat yang masih bisa login | Pemilik akun lama membuka `Ubah Data Peserta > No Handphone`, mengganti ke nomor barunya lalu verifikasi. Setelah nomor lama terlepas dari akunnya, nomor itu bisa didaftarkan ke peserta yang berhak |
| Tidak tahu nomor itu terikat ke akun siapa | Hubungi **Care Center 165** dengan NIK, nomor kartu BPJS, dan nomor HP yang bermasalah; petugas mengecek dan membantu pemisahan data |
| Perlu verifikasi identitas / penanganan langsung | Datang ke **Kantor Cabang BPJS** bawa KTP, KK, kartu BPJS, dan HP yang dipakai; atau lewat **WhatsApp PANDAWA 0811-8165-165** (menu *Perubahan/Perbaikan Data > Nomor Handphone*; panduan cabang menyebut swafoto dengan KTP + foto KTP maksimal 3 MB) |
| Ternyata Anda sudah punya akun Mobile JKN dengan nomor lain | Jangan buat akun kedua; pakai **Lupa Kata Sandi** dengan NIK / nomor kartu BPJS |

![Tampilan Ubah Data Peserta: Ubah No. Handphone, Ubah Alamat Email, Ubah Alamat Domisili, Ubah Faskes Tingkat Pertama](../images/mobile-jkn-tampilan-3.png)

*Gambar resmi dari halaman Google Play: layar Ubah Data Peserta, tempat nomor HP lama dilepas sebelum dipakai peserta lain.*

**Cara ganti nomor HP milik sendiri yang tercatat di BPJS:**

| Kondisi | Jalur | Cara |
|---|---|---|
| Masih bisa login | **Aplikasi Mobile JKN** | `Beranda > Lainnya > Ubah Data Peserta` → pilih peserta → **No Handphone** → isi nomor baru → **Simpan** → verifikasi kode dari **email/OTP** → masukkan **PIN** |
| Tidak bisa login, nomor lama mati | **WhatsApp PANDAWA** | Simpan kontak **0811-8165-165**, chat minta ganti nomor HP, isi formulir yang dikirim petugas (siapkan KTP/KK/nomor kartu BPJS), tunggu konfirmasi |
| Alternatif resmi | **Care Center 165** atau **Kantor Cabang BPJS** | Telepon **165**, atau datang bawa KTP, KK, kartu BPJS |

> Letak tombol dan metode verifikasi bisa sedikit beda antar versi aplikasi; ikuti instruksi yang muncul di layar. PANDAWA aktif 24 jam untuk pesan, layanan petugas hari kerja Senin–Jumat pukul 08.00–16.00 (informasi halaman resmi `bpjs-kesehatan.go.id/mobilejkn`).

---

## 7. Aturan OTP: kenapa wajib ada pulsa

- Kode OTP (kode sekali pakai, biasanya 6 digit) dikirim lewat **SMS** ke nomor HP terdaftar, atau lewat **email** untuk beberapa perubahan data.
- **SMS OTP butuh pulsa reguler, bukan cuma kuota internet.** Penerima SMS dikenakan biaya oleh operator (studi kasus Cabang Denpasar 2024 menyebut **Rp800 per SMS OTP**). Bila pulsa nol / masa tenggang, operator menolak pesan otomatis dari sistem BPJS, jadi kode tidak masuk meskipun paket data masih ada.
- **Berapa minimal pulsa?** BPJS tidak mempublikasikan angka saldo minimum. Panduan media 2025–2026 menyebut **Rp2.000–Rp5.000**; [Radar Tulungagung (30 Sep 2026)](https://radartulungagung.jawapos.com/nasional/2609300034/cara-daftar-mobile-jkn-cukup-siapkan-nik-hingga-nomor-hp-aktif) menyebut **minimal Rp5.000**. **Isi Rp5.000 agar aman** (cukup untuk beberapa kali kirim ulang OTP) pada **SIM 1** yang aktif.
- Pastikan sinyal stabil, SIM tidak memblokir SMS otomatis, cek folder spam/blokir, dan masukkan kode **sebelum kedaluwarsa**.
- Beberapa panduan 2026 menyebut opsi pengiriman OTP lewat **WhatsApp**; SMS tetap jalur utama yang paling umum.
- **OTP, PIN, dan password tidak boleh dibagikan** ke siapa pun, termasuk orang yang mengaku petugas BPJS.

---

## 8. Daftar, batal, dan checkin antrean (kaitan dengan SIMRS Khanza)

Sumber: [Manual Pelayanan Program JKN](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/pelayanan%20jkn.html) + analisis alur `api-bpjsfktl` sebelumnya.

**Syarat dari sisi peserta:** status kepesertaan **aktif**, akun terverifikasi, FKTP terdaftar sudah terintegrasi dengan Aplikasi Antrean Faskes / PCare, jadwal praktik sudah diperbarui Kantor Cabang.

![Tampilan pemilihan Faskes Tingkat Pertama dan jadwal kunjungan Hari ini/Besok, poli, tenaga medis, keluhan](../images/mobile-jkn-tampilan-4.png)

*Gambar resmi dari halaman Google Play: layar pemilihan fasilitas kesehatan dan jadwal kunjungan sebelum mengambil antrean.*

| Aksi di Mobile JKN | Langkah di aplikasi | Yang terjadi di sistem RS |
|---|---|---|
| **Ambil antrean RS** | `Pendaftaran Pelayanan` → pilih FKRS, poli, tanggal (hari ini/besok), jadwal praktik → **Daftar Pelayanan** | BPJS memanggil `POST /ambilantrean` di `api-bpjsfktl` (VPS), yang menulis `referensi_mobilejkn_bpjs` + `reg_periksa` di DB Khanza |
| **Checkin** | Tombol Checkin pada kode booking | `POST /checkinantrean` → status `Checkin`, `reg_periksa.jam_reg` diisi; hanya jalan bila booking masih `Belum` dan masih dalam rentang waktu checkin |
| **Batal antrean** | Tombol **Batalkan** pada antrean aktif | `POST /batalantrean` → status `Batal`, **`reg_periksa` dihapus**, catatan masuk `referensi_mobilejkn_bpjs_batal`; hanya jalan bila belum `Checkin` |
| **Ambil antrean baru** | Tombol **Ambil Antrean Baru** | Alur `ambilantrean` lagi, dengan syarat kuota & jadwal praktik masih tersedia |

**Yang perlu diingat di sisi RS:** `api-bpjsfktl` hanya menulis/mengubah DB lokal. Pengiriman balik ke BPJS (`/antrean/add`, `/antrean/batal`, `/antrean/updatewaktu`) dilakukan oleh service `KhanzaHMSServiceMobileJKN` dari baris dengan `statuskirim='Belum'`. Kalau service itu mati, status di menu SIMRS bisa berubah tetapi BPJS belum menerima apa pun.

**Posisi halaman ini terhadap panduan JKN yang sudah ada:** panduan-panduan lama di situs ini memotret **sisi RS dan petugas** (VPS, `database.xml`, enam menu SIMRS Khanza, Task ID 1-7, serta status dari server BPJS). Halaman ini melengkapi **sisi pasien** sebelum antrean dibuat: unduh aplikasi, daftar akun, kepesertaan, nomor HP, OTP, dan iuran. Rincian sisi RS ada di [Bridging antrean online Mobile JKN](bridging-antrean-mobile-jkn.md), [Enam menu JKN](menu-jkn-mobile.md), [Task ID 1-7](task-id-mobile-jkn.md), [Referensi pendaftaran](referensi-pendaftaran-jkn.md), [Antrean per tanggal](antrean-per-tanggal-jkn.md), dan [Batal pendaftaran](batal-pendaftaran-jkn.md).

---

## 9. Panduan cepat mengatasi kendala

| Gejala | Penyebab paling sering | Solusi |
|---|---|---|
| Kode OTP tidak masuk | Pulsa reguler 0 / masa tenggang, nomor dipakai akun lain, sinyal lemah, SMS diblokir | Isi pulsa Rp5.000 di SIM 1; pastikan nomor milik sendiri dan belum terikat akun lain; matikan pemblokir SMS; cek folder spam |
| *"Nomor handphone sudah pernah digunakan oleh peserta lain"* / *"nomor HP sudah terdaftar"* | Nomor itu sudah terhubung ke akun keluarga, kerabat, atau pendaftaran lama | Jangan pakai nomor itu; minta pemilik akun lama mengganti nomornya lewat `Ubah Data Peserta`, atau hubungi **165 / PANDAWA / kantor cabang** untuk pemisahan data (lihat bagian 6) |
| "Data tidak ditemukan" / verifikasi data gagal | NIK, nama, atau tanggal lahir tidak sama dengan Dukcapil | Cocokkan persis dengan e-KTP/KK; kalau data Dukcapil yang salah, perbaiki ke Dukcapil dulu |
| Verifikasi wajah gagal | Cahaya belakang, kacamata/masker/topi, wajah di luar bingkai | Cahaya depan merata, lepas aksesoris, posisikan wajah sejajar kamera, ikuti instruksi gerak |
| Menu antrean masih terkunci | Akun belum terverifikasi penuh | Ulangi verifikasi nomor HP/email sampai tuntas |
| "Lebih dari 3 NIK pada perangkat ini" | Batas perangkat 3 NIK | [Ikuti langkah pelepasan ikatan perangkat](notifikasi-gagal-3-nik-mobile-jkn.md#cara-mengatasi-langkah-demi-langkah), lalu hubungi 165 bila masih diblokir |
| Aplikasi tidak bisa diinstal | Android di bawah 10 (versi 5.1.0) | Update Android; atau pakai versi lama 4.16.1 (Android 8.0+) dengan keterbatasan fitur/dukungan |
| Lupa password | — | Halaman login → **Lupa Kata Sandi** → isi NIK + captcha → pilih **SMS / Email / Pertanyaan Data Pribadi** |

**Kanal bantuan resmi:** Care Center **165**, WhatsApp **PANDAWA 0811-8165-165**, [SIPP / Channel Pengaduan](https://sipp.bpjs-kesehatan.go.id/sipp/), [bpjs-kesehatan.go.id](https://www.bpjs-kesehatan.go.id), email `carecenter@bpjs-kesehatan.go.id`.

---

## 10. Checklist sebelum mulai

- [ ] HP Android **10+** (atau iOS **15.6+**), ruang kosong **≥4 GB**, RAM ≥2 GB, kamera & SMS berfungsi
- [ ] Unduh dari Play Store / App Store, developer **BPJS Kesehatan**, paket `app.bpjs.mobile`
- [ ] e-KTP/KK di tangan: NIK 16 digit, nama, tanggal lahir, nomor KK cocok dengan Dukcapil
- [ ] Nomor HP **milik sendiri**, aktif, **belum dipakai peserta JKN lain** (bukan nomor keluarga/kerabat terdaftar), **pulsa ≥Rp5.000**, SIM 1, sinyal bagus
- [ ] Email aktif untuk verifikasi & Virtual Account
- [ ] Siap verifikasi wajah di tempat terang, tanpa masker/kacamata
- [ ] Pahami: daftar **akun** ≠ langsung jadi **peserta JKN**; bayar iuran pertama lewat VA/autodebit
- [ ] Jangan pernah bagikan OTP, PIN, atau password

---

## Sumber

**Resmi BPJS Kesehatan**
- [Google Play - Mobile JKN](https://play.google.com/store/apps/details?id=app.bpjs.mobile&hl=id) & [App Store - Mobile JKN](https://apps.apple.com/id/app/mobile-jkn/id1237601115)
- [Manual Akun Mobile JKN](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/akun-mobile-jkn.html)
- [Manual Administrasi Kepesertaan JKN](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/administrasi%20JKN.html)
- [Manual Pelayanan Program JKN](https://www.bpjs-kesehatan.go.id/user-manual-mobile-jkn/pelayanan%20jkn.html)
- [Buku Panduan Layanan Peserta JKN (Des 2024)](https://www.bpjs-kesehatan.go.id/uploads/information/11082025064506-5f590e4e-247b-467a-aa58-fecb6a7a2dc0.pdf)
- [Perpres 117/2026 tentang Jaminan Kesehatan](https://perpajakan.ddtc.co.id/id/sumber-hukum/peraturan-pusat/peraturan-presiden-117-tahun-2026) & [penegasan iuran tak naik, ANTARA 23 Des 2026](https://www.antaranews.com/berita/5934851/bpjs-kesehatan-pastikan-iuran-jkn-tak-naik-usai-perpres-baru-berlaku)
- [Cara Mengubah No HP Peserta (BPJS Kesehatan)](https://bpjs-kesehatan.go.id/user-manual-mobile-jkn/mobilejkn/mengubahnotelp.html)

**Data versi & spesifikasi aplikasi**
- [APKMirror - Mobile JKN 5.1.0 (Android 10+, 143,83 MB)](https://www.apkmirror.com/apk/bpjs-kesehatan/mobile-jkn/mobile-jkn-5-1-0-release/mobile-jkn-5-1-0-android-apk-download/)
- [APKPure - Mobile JKN 5.1.0 (XAPK 162,8 MB)](https://apkpure.net/mobile-jkn/app.bpjs.mobile/download)
- [Uptodown - Mobile JKN 5.1.0](https://mobile-jkn.id.uptodown.com/android)
- [AppBrain - Mobile JKN](https://www.appbrain.com/app/mobile-jkn/app.bpjs.mobile)

**Panduan pendukung (bukan pernyataan resmi BPJS)**
- [Kabar Pangandaran (Mei 2025): pesan *"nomor handphone sudah pernah digunakan oleh peserta lain"* dan 4 cara mengatasinya](https://kabarpangandaran.pikiran-rakyat.com/ekonomi-bisnis/pr-3229299213/cara-mengatasi-nomor-handphone-yang-anda-masukkan-sudah-pernah-digunakan-oleh-peserta-lain-di-jkn-mobile)
- [Kabarbaik.id (Sep 2026): nomor HP sudah terdaftar, perbaikan via PANDAWA](https://kabarbaik.id/cara-mengatasi-nomor-hp-sudah-terdaftar-di-mobile-jkn/)
- [Jurnal Efektivitas Mobile JKN, Studi Kasus Cabang Denpasar (2024): duplikasi nomor keluarga & biaya SMS OTP Rp800](https://ijespgjournal.org/index.php/shkr/article/download/105/91/258)
- [Kaltimtoday (Okt 2022): keterangan BPJS Cabang Samarinda soal nomor HP masterfile & PANDAWA](https://www.kaltimtoday.co/pernah-gagal-registrasi-aplikasi-mobile-jkn-yuk-cari-tau-solusinya)
- [Alurbantu (Jun 2026): satu nomor HP untuk banyak peserta & verifikasi yang ditolak](https://alurbantu.id/masuk-akses/satu-nomor-hp-untuk-beberapa-peserta-bpjs)
- [Radar Tulungagung (30 Sep 2026): NIK, verifikasi wajah, pulsa minimal Rp5.000](https://radartulungagung.jawapos.com/nasional/2609300034/cara-daftar-mobile-jkn-cukup-siapkan-nik-hingga-nomor-hp-aktif)
- [Liputan6 (Okt 2025): OTP tidak masuk bila tanpa pulsa](https://www.liputan6.com/hot/read/6190660/cara-daftar-jkn-mobile)
- [CNN Indonesia: ubah no HP lewat aplikasi & WhatsApp Pandawa](https://www.cnnindonesia.com/edukasi/20250130115359-561-1192673/2-cara-ubah-nomor-hp-yang-terdaftar-di-bpjs-kesehatan)
- [Kontan (Jan 2026): panduan ganti nomor HP online & offline](https://kiaton.kontan.co.id/news/ingin-ganti-nomor-hp-mobile-jkn-ini-panduan-online-dan-offline-untuk-peserta)
- [Radar Pena (Okt 2024): rekomendasi RAM 2 GB & layar 720x1280](https://radarpena.co.id/entertainment/read/195274/catat-ini-tipe-android-yang-kompatibel-untuk-install-aplikasi-jkn)
- [Campusnesia (Okt 2026): batas 3 NIK per perangkat](https://www.campusnesia.co.id/2026/10/cara-atasi-tidak-bisa-login-mobile-jkn.html)

**Yang tidak dipublikasikan resmi sebagai angka/teks baku:** minimum RAM/ROM, saldo pulsa minimum, biaya SMS OTP Rp800 (dari studi lapangan cabang 2024, bukan tarif resmi yang diumumkan BPJS), dan aturan tertulis batas 3 NIK per perangkat. Semua berlabel rekomendasi/laporan di atas; konfirmasi terakhir lewat Care Center 165.
