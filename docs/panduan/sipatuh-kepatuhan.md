# Dashboard Kepatuhan SIPATUH RS Budi Asta

Dashboard **SIPATUH** adalah halaman pemantauan kepatuhan dari BPJS Kesehatan yang dibuka lewat Looker Studio. Di RSU Budi Asta saya pakai untuk mengecek delapan indikator kepatuhan rumah sakit, biasanya sekali sebulan setelah data periode sebelumnya selesai ditarik.

**Link dashboard:** [SIPATUH RS Budi Asta, halaman Kepatuhan](https://datastudio.google.com/reporting/775cb96c-b294-454b-afec-c6008f653b37/page/p_x13i44bz2d?s=ne78prGYs2U#cd-0q63jkkjtd)

Tiga tangkapan layar di bawah jadi referensi. Semuanya diambil dengan filter **November 2026** dan kolom bobot **kuning (RS & KU Ranap)**.

![Tampilan utama dashboard SIPATUH dengan grafik tren dan filter bulan](../images/sipatuh-beranda.png)

![Detail indikator kepatuhan bagian atas](../images/sipatuh-indikator-atas.png)

![Detail indikator kepatuhan bagian bawah](../images/sipatuh-indikator-bawah.png)

## Ringkasan singkat

| Yang saya baca | Nilainya | Catatan |
|---|---|---|
| Total skor | **97,5 dari 100** | Delapan indikator, bobot kuning (RS & KU Ranap) |
| Indikator belum penuh | **Implementasi Rekam Medis Elektronik** | `Capaian 50`, nilai `2,5 dari 5` |
| Metrik paling mepet | **Pemanfaatan MJKN** | `90,40%`, target `90%` |
| Garis target grafik | `75` | Hanya tiga batang terakhir yang melampaui |

Singkatnya, tujuh indikator sudah penuh dan satu yang masih kurang adalah **Rekam Medis Elektronik**.

## Cara membuka dan membaca

1. Buka link dashboard di atas. Halaman yang dipakai adalah tab **Kepatuhan**, bukan tab `iCare`, `PRB`, atau tab lainnya.
2. Di panel kanan atas, atur **Pilih Bulan** ke bulan yang mau diperiksa. Gambar referensi memakai **November 2026**.
3. Perhatikan warna bobot di legend: **kuning = RS & KU Ranap**, hijau = KU Rajal. RSU Budi Asta memakai kolom **kuning**.
4. Baca delapan kartu di bawah grafik. Tiap kartu memuat nama indikator, bobot dalam persen, tanggal pembaruan, angka penunjang, `Capaian`, dan `Nilai`.
5. Klik tombol **Detail** atau tab terkait bila butuh rincian, misalnya nama dokter yang disampling atau rincian waktu tunggu per poli.

## Tren skor pada grafik

Grafik di bagian atas menampilkan satu batang per bulan, dari **Januari sampai November**. Angkanya sebagai berikut.

```chart
type: bar
title: Skor Indikator Kepatuhan RS Budi Asta (Januari sampai November 2026)
unit: poin
bulan,Skor
Januari,42.5
Februari,42.5
Maret,57.5
April,55
Mei,55
Juni,63.75
Juli,50
Agustus,68.75
September,86.25
Oktober,97.5
November,77.5
```

Dari gambar, garis merah putus-putus `Target` ada di angka **75** dan hanya tiga batang terakhir yang melampaui garis itu.

Menurut perhitungan saya, penjumlahan delapan kartu di bawahnya menghasilkan **97,5**, sama dengan angka batang **Oktober**. Batang **November** turun 20 poin menjadi **77,5**, selisihnya persis sebesar satu indikator berbobot 20%, misalnya Pengaduan atau Antrean MJKN. Filter di gambar menampilkan November 2026 sementara jumlah kartunya 97,5, jadi posisi batang 97,5 di grafik masih perlu dicek dengan mengarahkan kursor ke batang itu.

## Dari mana datanya

Delapan angka di dashboard tidak semuanya berasal dari SIMRS Khanza. Sebagian ditarik dari sistem BPJS lain, sebagian lagi diisi langsung oleh pasien atau petugas.

```mermaid
flowchart LR
    SIMRS["SIMRS Khanza RS\n(DB Lokal + Service)"] -->|"Update tempat tidur\n/rest/bed/update"| APP["Aplicare BPJS"]
    SIMRS -->|"API RS: jadwaloperasirs\n(tabel booking_operasi)"| MJKN["Server Antrean / MJKN\n(Task ID + Antrol)"]
    SIMRS -->|"POST /antrean/add,\nupdatewaktu, batal"| MJKN
    SIMRS -->|"POST /RencanaKontrol/*"| VC["VClaim BPJS (SEP & Surkon)"]
    SIMRS -->|"POST /eclaim/rekammedis/insert"| ERM["e-Rekam Medis / SmartClaim"]
    HFIS["HFIS + Audit SiBLing\n(Jadwal & Inspeksi Dokter)"] --> SIP["Dashboard SIPATUH\n(Looker Studio BPJS)"]
    SIPP["Web Portal SIPP\n(Keluhan Peserta)"] --> SIP
    KESSAN["KESSAN Mobile JKN\n(Rating / Ulasan Pasien)"] --> SIP
    APP --> SIP
    MJKN --> SIP
    VC --> SIP
    ERM --> SIP
```

## Delapan indikator dan kaitannya ke SIMRS Khanza

**RS & KU Ranap** berarti Rumah Sakit dan Klinik Utama Rawat Inap, bobot **kuning**, total `100%`. **KU Rajal** berarti Klinik Utama Rawat Jalan, bobot **hijau**, total `100%`. RSU Budi Asta memakai kolom **kuning**. Kolom terakhir menunjukkan modul atau layanan SIMRS Khanza yang berhubungan dengan sumber data indikator itu.

| # | Indikator | Bobot RS / Rajal | Update | Skor Nov 2026 | Yang dinilai | Sumber data BPJS | Kaitan SIMRS Khanza |
| :-: | :--- | :-: | :--- | :-: | :--- | :--- | :--- |
| **1** | Kesesuaian Jadwal Praktik Dokter atau Tenaga Kesehatan | **25%** / 25% | 30 Nov 2026 | `100` (**25**) | Kecocokan praktik riil dengan jadwal resmi, di gambar persentasenya `100%` | **HFIS** (acuan jadwal) + **SiBLing** (audit lapangan) | `BPJSCekReferensiJadwalHFIS.java` lewat `/jadwaldokter/...` |
| **2** | Tindak Lanjut dan Penyelesaian Pengaduan | **20%** / 20% | 4 Des 2026 | `100` (**20**) | Keluhan tiga bulan lalu, bulan lalu, yang belum selesai sesuai SLA 1-3 hari kerja, dan Top 10 tahun lalu; semuanya `0` | **SIPP** (Sistem Informasi Penanganan Pengaduan BPJS), lewat tombol `Detail` dan tab `SIPP` | Tidak ada bridging di Khanza, dikelola manual di web portal SIPP |
| **3** | Pelaksanaan Umpan Balik Peserta (Customer Feedback) | **10%** / 20% | 10 Des 2026 | `100` (**10**) | `155` responden dari target `132`, yaitu `117,42%` | **KESSAN** (Kesan Pesan Setelah Layanan di Mobile JKN / QR Code), lewat tombol `Ulasan` | Tidak ada bridging di Khanza, pasien mengisi langsung di sistem BPJS |
| **4** | Pembaruan Data Ketersediaan Tempat Tidur | **10%** / 0% | 24 Nov 2026 | `100` (**10**) | Jumlah update dalam sebulan, di gambar `31` | **Aplicare** BPJS (`URLAPIAPLICARE`) | `AplicareKetersediaanKamar.java` dan service `KhanzaHMSServiceAplicare`, `POST /rest/bed/update/{kodeppk}` |
| **5** | Pembaruan jadwal TMO terhubung sistem informasi BPJS Kesehatan | **5%** / 0% | Nov 2026 | `100` (**5**) | Input jadwal **TMO** (Tindakan Medis Operatif / operasi) tiap bulan, di gambar `2` update | **Web Service Antrean RS**, ditarik server BPJS / Mobile JKN | `api-bpjsfktl/index.php`, `case "jadwaloperasirs"`, membaca tabel `booking_operasi` |
| **6** | Pemanfaatan Sistem Antrean Terintegrasi MJKN dan Waktu Tunggu Rawat Jalan | **20%** / 20% | 18 Des 2026 | `100` (**20**) | Dua syarat sekaligus: kunjungan via MJKN `90,40%` (target `90%`) dan waktu tunggu Task ID 2-4 `0:13:04` (target `45 menit`) | **Antrean Online BPJS (Antrol / MJKN)**, rinci di tab `Antrean` dan `Laras` | `KhanzaHMSServiceMobileJKN` / `MobileJKNERM`, pantau di `BPJSTaskIDMobileJKN.java` |
| **7** | Penerbitan Surat Kontrol | **5%** / 10% | 25 Nov 2026 | `100` (**5**) | Kesesuaian `100,00%`; aturan umumnya tanggal SEP tidak lebih awal dari tanggal surat kontrol | **VClaim BPJS** (SEP vs Rencana Kontrol, tab `Surkon`) | `BPJSSuratKontrol.java`, `/RencanaKontrol/insert`, `/v2/Insert`, `/Update`, `/Delete` |
| **8** | Implementasi Rekam Medis Elektronik | **5%** / 5% | **Okt 2026** | **`50`** (**2,5**) | Kecepatan kirim data RME untuk SEP RITL dan RJTL, lebih dari atau kurang dari 7 hari; keempat kolom di gambar berisi `0` | **e-Rekam Medis / SmartClaim BPJS**, sejalan dengan integrasi RME SATUSEHAT | `SmartKlaimBPJSKirimFHIR.java` (`URLAPISMARTCLAIM`, `POST /eclaim/rekammedis/insert`) dan `SatuSehatKirimCompositionRME.java` |

## Temuan yang perlu diperhatikan

- **Jadwal praktik dokter bukan hanya HFIS.** HFIS adalah acuan jadwal, sedangkan angka `Sesuai` dan `Tidak Sesuai` berasal dari verifikasi lapangan **SiBLing**. Karena jumlah praktek yang disampling kecil, angka itu kemungkinan contoh hasil audit, bukan seluruh dokter.
- **Waktu tunggu rawat jalan memakai Task ID 2-4.** Di pedoman umum Antrol sering disebut Task ID 3-4, tetapi di dashboard tertulis tegas **Task ID 2-4**, mulai dari layanan admisi sampai pasien masuk ke dokter. Nilai RSU Budi Asta adalah **13 menit 4 detik**, jauh di bawah batas 45 menit.
- **MJKN yang paling dekat turun skor.** `90,40%` hanya unggul `0,40%` dari target `90%`. Karena bobotnya 20%, sedikit penurunan pemakaian MJKN bisa langsung memangkas skor bulan berikutnya.
- **RME baru `50` walau kolom SEP bernilai `0`.** Tanggal pembaruannya **Okt 2026**, tertinggal satu bulan dari indikator lain, dan keempat kolom (`RITL > 7 hari`, `RITL < 7 hari`, `RJTL > 7 hari`, `RJTL < 7 hari`) berisi `0`. Dua penyebab paling mungkin: pengiriman data ke endpoint e-Rekam Medis belum aktif, atau penarikan data pusat BPJS untuk November belum diperbarui.
- **Tab `iCare` dan `PRB` bukan bagian dari delapan kartu skor.** Keduanya modul pemantauan tambahan, masing-masing untuk riwayat perawatan dan Program Rujuk Balik.

## Langkah cek prioritas

1. **Kejar 2,5 poin yang hilang dari RME.** Cek apakah `URLAPISMARTCLAIM` di `setting/database.xml` lokal RSU Budi Asta sudah aktif ke server produksi e-Rekam Medis BPJS. Lalu tanyakan ke PIC BPJS (Johan Azhari / DAC cabang) mengapa data masih `Okt 2026` dan keempat kolom SEP bernilai `0`.
2. **Jaga batas aman MJKN.** Pantau rutin lewat menu **Antrean Per Tanggal Mobile JKN** dan tab `Antrean` di SIPATUH agar tidak jatuh di bawah `90%`.
3. **Periksa batang November.** Arahkan kursor ke batang `77,5` di grafik, lalu cocokkan dengan angka delapan kartu pada filter **November 2026** untuk melihat indikator berbobot 20% mana yang belum terupdate.
4. **Buka `Detail` dan `Ulasan`.** Periksa tombol `Detail` pada kartu 1 dan 2 serta tab `Laras` untuk melihat nama dokter yang disampling dan rincian waktu tunggu per poli.

## Checklist bulanan

- [ ] Filter bulan sudah sesuai periode yang diaudit
- [ ] Kolom bobot kuning (RS & KU Ranap) yang dibaca
- [ ] Delapan kartu sudah dicatat nilainya
- [ ] Indikator dengan `Capaian` di bawah 100 sudah ditelusuri
- [ ] MJKN masih di atas `90%`
- [ ] RME sudah ditanyakan ke PIC BPJS bila masih `50`
- [ ] Grafik sudah dicek untuk batang yang turun

## Catatan keamanan

Tidak ada data pasien pada tiga gambar di atas. Tetapi tautan dashboard Looker Studio SIPATUH dan kunci bridging seperti `URLAPISMARTCLAIM` serta `URLAPIMOBILEJKN` tetap internal. Jangan membagikan tautan dashboard ke pihak luar tanpa izin.

Terkait: [Enam menu JKN](menu-jkn-mobile.md), [panduan khusus Task ID 1-7](task-id-mobile-jkn.md), [antrean per tanggal Mobile JKN](antrean-per-tanggal-jkn.md), dan [batal pendaftaran Mobile JKN](batal-pendaftaran-jkn.md).
