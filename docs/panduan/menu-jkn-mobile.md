# Enam Menu JKN di SIMRS Khanza (Catatan RSU Budi Asta)

Saya mengetik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza, lalu muncul enam ikon. Empat saya pakai untuk memantau antrean Mobile JKN di RSU Budi Asta. Dua lainnya khusus klinik atau puskesmas (FKTP), jadi di rumah sakit umum biasanya kosong.

![Menu Utama SIMRS Khanza dengan pencarian jkn](../images/menu-jkn.png)

## Peta enam menunya

```mermaid
flowchart TB
    MENU["Ketik jkn di Menu Utama\nRSU Budi Asta"] --> RS["4 menu RS / FKRTL\nPakai URLAPIMOBILEJKN"]
    MENU --> FKTP["2 menu FKTP\nPakai URLMOBILEJKNFKTP"]
    RS --> M1["1. Task ID Mobile JKN\nWaktu layanan per tahap"]
    RS --> M2["2. Antrean Per Tanggal\nBPJS vs SEP terbit"]
    RS --> M3["3. Referensi Pendaftaran\nCheckin / Belum / Batal"]
    RS --> M4["4. Batal Pendaftaran\nLog batal & status kirim"]
    FKTP --> M5["5. Referensi Poli FKTP\nKode poli & subspesialis"]
    FKTP --> M6["6. Referensi Dokter FKTP\nJam praktek & kapasitas"]
```

## Ringkasan cepat

| No | Menu di layar | Yang saya lakukan di RSU Budi Asta |
| :---: | :--- | :--- |
| 1 | Task ID Mobile JKN | Cek apakah tahapan layanan sudah masuk ke BPJS, bandingkan **Waktu RS** dengan **Waktu** server |
| 2 | Antrean Per Tanggal Mobile JKN | Cocokkan jumlah antrean BPJS (MJKN, JKN, Non-JKN) dengan **SEP Terbit** |
| 3 | Referensi Pendaftaran Mobile JKN | Ubah status booking jadi **Checkin**, **Belum**, atau **Batal**, lalu cetak bila perlu |
| 4 | Batal Pendaftaran Mobile JKN | Audit harian: pembatalan sudah terkirim ke BPJS atau masih menggantung |
| 5 | Referensi Poli Mobile JKN FKTP | Saya tidak pakai, ini kode poli untuk klinik/puskesmas |
| 6 | Referensi Dokter Mobile JKN FKTP | Saya tidak pakai, ini jadwal dan kuota dokter FKTP |

## 1. Task ID Mobile JKN

Kolom yang tampil: `No.Rawat`, `No.RM`, `Nama Pasien`, `No.HP`, `No.Kartu`, `NIK`, `Tanggal`, `Poliklinik`, `Dokter`, `Waktu RS`, `Waktu`, `Task Name`, `Task ID`.

Cara saya memakainya: lihat berurutan apakah pendaftaran, tunggu poli, layan poli, dan farmasi sudah tercatat. Kalau **Waktu RS** jauh berbeda dari **Waktu** BPJS, saya telusuri lagi apakah pengiriman Task ID terputus di tahap itu.

## 2. Antrean Per Tanggal Mobile JKN

Kolom yang tampil: `Kode Booking`, `Tanggal`, `Kode Poli`, `Kode Dokter`, `Jam Praktek`, `NIK`, `Noka`, `No. HP`, `RM`, `Jenis Kunjungan`, `No. Ref`, `Sumber Data`, `Peserta`, `No. Antrean`, `Estimasi Dilayani`, `Created Time`, `Status`.

Panel hitung cepatnya berisi `MJKN Belum/Selesai`, `JKN Belum/Selesai`, `Non JKN Belum/Selesai`, `Total Belum/Selesai`, `SEP Terbit`, dan tombol **Cek Kode Booking**.

Kebiasaan saya: buka menu ini tiap hari, lalu bandingkan angka antrean dengan **SEP Terbit**. Selisih yang besar saya artikan sebagai antrean yang belum ditutup atau SEP yang belum diterbitkan. Tombol **Cek Kode Booking** saya pakai kalau ada pasien yang mengadu bookingnya tidak terbaca.

## 3. Referensi Pendaftaran Mobile JKN

Kolom yang tampil: `No.Rawat`, `No.RM`, `Nama Pasien`, `No.HP`, `No.Kartu`, `NIK`, `Tanggal`, `Poliklinik`, `Dokter`, `Jam Praktek`, `Jenis Kunjungan`, `Nomor Referensi`, `Status`, `Validasi Checkin`, `No.Booking`.

Aksi yang tersedia:

| Tombol | Efek |
|---|---|
| **Checkin** | Mencatat jam validasi checkin pasien |
| **Belum** | Mengembalikan status ke belum checkin |
| **Batal** | Memindahkan baris ke log pembatalan |
| **Cetak** | Cetak daftar ke HTML, WPS, Excel, CSV, atau Jasper |

Saya beri hak akses menu ini hanya ke petugas pendaftaran dan rekam medis. Perubahan status di sini langsung berdampak ke data antrean BPJS.

## 4. Batal Pendaftaran Mobile JKN

Kolom yang tampil: `No.RM`, `Nama Pasien`, `No.Rawat Batal`, `Nomor Referensi`, `Tanggal Batal`, `Keterangan`, `Status Kirim`.

Ini lembar audit saya. Saya cek **Status Kirim** supaya pembatalan tidak dibiarkan menggantung di server BPJS. Kalau ada yang gagal terkirim, saya cek kone bridging dan kirim ulang sesuai prosedur yang berlaku di instalasi.

## 5 dan 6. Dua menu FKTP yang saya tidak pakai

Di jendela gambar tertulis **SIM RUMAH SAKIT UMUM BUDI ASTA**, jadi ini fasilitas tingkat lanjut (FKRTL). Kedua menu di bawah memakai `URLMOBILEJKNFKTP`, kunci yang dipakai klinik atau puskesmas:

- **Referensi Poli Mobile JKN FKTP**: daftar `kodepoli` dan `kdsubspesialis` resmi dari server Antrean FKTP.
- **Referensi Dokter Mobile JKN FKTP**: `kodedokter`, `jampraktek`, dan `kapasitas` kuota dokter.

Selama RSU Budi Asta tidak mengonfigurasi kredensial FKTP, kedua menu ini wajar kosong. Saya tidak mengisi kode poli RS ke sini karena beda sistemnya.

## Detail teknis (dari teks sumber)

| No | Kelas di `src/bridging/` | Sumber / endpoint | Faskes |
| :---: | :--- | :--- | :--- |
| 1 | `BPJSTaskIDMobileJKN.java` | `POST /antrean/getlisttask` + tabel `referensi_mobilejkn_bpjs` | RS, `URLAPIMOBILEJKN` |
| 2 | `BPJSAntreanPerTanggal.java` | `GET /antrean/pendaftaran/tanggal/{tgl}` + `bridging_sep` | RS, `URLAPIMOBILEJKN` |
| 3 | `MobileJKNReferensiPendaftaran.java` | `referensi_mobilejkn_bpjs` + `maping_poli_bpjs` / `dpjpvclaim` | RS, database lokal |
| 4 | `MobileJKNPembatalanPendaftaran.java` | `referensi_mobilejkn_bpjs_batal` | RS, database lokal |
| 5 | `MobileJKNFKTPReferensiPoli.java` | `GET /ref/poli/tanggal/{tgl}` | FKTP, `URLMOBILEJKNFKTP` |
| 6 | `MobileJKNFKTPReferensiDokter.java` | API Dokter FKTP | FKTP, `URLMOBILEJKNFKTP` |

## Aturan main di instalasi saya

1. **Batasi hak akses.** Menu 1 sampai 4 menampilkan NIK, No.Kartu, No.HP, dan No.RM. Hak saya berikan hanya ke pendaftaran, rekam medis, dan IT.
2. **Cek alamat bridging.** Di `setting/database.xml`, `URLAPIMOBILEJKN` harus memakai endpoint produksi, bukan `-dev`, saat RSU Budi Asta sudah operasional. Panduan kuncinya ada di [database.xml & bridging](../tutorial/database-xml.md).
3. **Jangan pindahkan data pasien ke catatan publik.** Di halaman ini saya sengaja tidak menulis contoh NIK, kartu, atau nomor HP asli.

## Checklist harian saya

- [ ] Task ID: tahapan layanan terbaca berurutan dan waktu RS tidak jauh dari waktu BPJS
- [ ] Antrean Per Tanggal: angka antrean dibandingkan dengan SEP Terbit
- [ ] Referensi Pendaftaran: status Checkin sesuai pasien yang benar-benar datang
- [ ] Batal Pendaftaran: semua pembatalan punya `Status Kirim` sukses
- [ ] `URLAPIMOBILEJKN` di `database.xml` memakai endpoint produksi

## Batas bukti

Nama menu dan tampilan layar berasal dari gambar yang Anda kirim. Nama kelas, nama tabel, dan endpoint pada bagian "Detail teknis" berasal dari teks sumber yang Anda tempel; saya belum membuka `src/bridging/*.java` di instalasi Anda untuk memverifikasinya. Cocokkan dulu dengan versi SIMRS Khanza yang dipakai RSU Budi Asta sebelum menjadikannya rujukan teknis.

Terkait: [Panduan database.xml & bridging](../tutorial/database-xml.md) dan [SEP ralan rujukan PPK 1](../sep/sep-ralan-rujukan-ppk1.md).
