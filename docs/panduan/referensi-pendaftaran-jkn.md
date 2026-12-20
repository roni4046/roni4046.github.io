# Panduan Menu Referensi Pendaftaran Mobile JKN

Menu ini dipakai untuk memeriksa pasien yang sudah mengambil antrean lewat Mobile JKN, lalu menentukan statusnya: check-in, batal check-in, atau batal pendaftaran. Saya juga memakainya untuk menelusuri riwayat pendaftaran lewat filter tanggal dan kata kunci.

![Layar Referensi Pendaftaran Mobile JKN di RSU Budi Asta](../images/referensi-pendaftaran-jkn.png)

!!! note "Tentang foto ini"
    Foto ini sudah saya sensor dengan menutup kolom data pribadi pasien. Nilai yang tertutup tidak saya tuliskan ulang di halaman ini, dan tidak saya jadikan contoh.

## Fungsi menu ini

Singkatnya, menu ini membantu petugas memastikan antrean online yang diambil pasien di Mobile JKN benar-benar tercatat di SIMRS Khanza dan statusnya sesuai kenyataan di lapangan.

| Kebutuhan | Yang dilakukan di menu ini |
|---|---|
| Cek pasien yang sudah mengambil antrean online | Buka daftar referensi pendaftaran, lalu lihat baris pasien bersangkutan |
| Validasi kedatangan pasien | Klik **Checkin** saat pasien benar-benar tiba dan diperiksa petugas |
| Batal check-in | Klik **Belum** untuk mengembalikan status pasien ke belum check-in |
| Batal pendaftaran | Klik **Batal** untuk memindahkan pendaftaran ke log pembatalan |
| Telusuri riwayat | Isi rentang **Tanggal** dan **Key Word**, lalu baca daftar yang muncul |
| Cetak daftar | Klik **Cetak** bila petugas memerlukan salinan |

## Kapan saya membuka menu ini

- Ada pasien yang mengaku sudah daftar lewat Mobile JKN dan bertanya kode antreannya.
- Petugas pendaftaran perlu memvalidasi kedatangan pasien sebelum masuk poli.
- Ada pembatalan, baik karena pasien membatalkan check-in maupun membatalkan pendaftaran.
- Saya diminta menelusuri riwayat antrean pada tanggal tertentu, misalnya saat ada komplain.

## Membaca layar

Kolom yang terlihat pada gambar: `No.Rawat`, `No.RM`, `Nama Pasien`, `No.HP`, `No.Kartu`, `NIK`, `Tanggal`, `Poliklinik`, `Dokter`, `Jam Praktek`, `Jenis Kunjungan`, `Nomor Referensi`, `Status`, dan `Validasi Checkin`.

| bagian | Artinya |
|---|---|
| **Nomor Referensi** | Kode pendaftaran antrean Mobile JKN yang dipakai pasien |
| **Status** | Menunjukkan `Checkin` bila pasien sudah divalidasi petugas |
| **Jenis Kunjungan** | Pada gambar terlihat `1 (Rujukan FKTP)` dan `3 (kontrol)` |
| **Jam Praktek** | Jadwal dokter yang tercatat saat pasien mengambil antrean |
| **Tanggal s.d.** | Rentang tanggal yang ditampilkan, pada gambar 17-12-2026 sampai 20-12-2026 |
| **Key Word** | Kolom pencarian, misalnya nomor.rawat atau nama pasien |
| **Record** | Jumlah baris hasil, pada gambar 7 |

Teks sumber yang Anda berikan sebelumnya juga menyebut kolom `No.Booking`. Kolom itu tidak terlihat pada gambar karena lebar jendela, jadi saya cantumkan sebagai catatan, bukan sebagai hal yang saya verifikasi di layar.

## Tombol aksi

| Tombol di layar | Istilah yang Anda pakai | Efek |
|---|---|---|
| **Checkin** | Check-in | Mencatat jam validasi kedatangan pasien |
| **Belum** | Batal check-in | Mengembalikan status menjadi belum check-in |
| **Batal** | Batal daftar | Memindahkan pendaftaran ke log pembatalan |
| **Cetak** | Cetak daftar | Mencetak daftar yang sedang tampil |
| **Keluar** | Menutup jendela | Menutup menu tanpa mengubah data |

Perlu dibedakan: **Belum** membatalkan status check-in, sedangkan **Batal** membatalkan pendaftarannya. Dua tombol ini sering tertukar.

## Langkah kerja saya

1. Ketik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza. Dari enam ikon yang muncul, klik **Referensi Pendaftaran Mobile JKN**.
2. Tentukan rentang **Tanggal** sesuai hari yang mau diperiksa.
3. Isi **Key Word** bila mencari satu pasien. Kosongkan bila mau melihat seluruh daftar.
4. Cari baris pasien dan cek **Jenis Kunjungan**, **Dokter**, **Jam Praktek**, dan **Nomor Referensi**.
5. Lihat kolom **Status**. Nilai `Checkin` berarti pasien sudah divalidasi.
6. Klik **Checkin** bila pasien datang dan belum divalidasi.
7. Klik **Belum** bila status check-in perlu dibatalkan, misalnya karena pasien belum tiba.
8. Klik **Batal** bila pendaftaran benar-benar dibatalkan. Setelah itu saya cek menu [Batal Pendaftaran](menu-jkn-mobile.md#4-batal-pendaftaran-mobile-jkn) untuk memastikan status kirimnya sukses.
9. Klik **Cetak** bila daftar dibutuhkan dalam bentuk cetakan.
10. Tutup dengan **Keluar**.

## Jebakan yang saya perhatikan

- **Belum dan Batal tertukar.** Batal check-in tidak sama dengan batal pendaftaran.
- **Lupa mengatur tanggal.** Daftar bisa kosong atau menampilkan hari yang salah bila rentang tanggal tidak diisi.
- **Status `Checkin` tanpa pasien hadir.** Ini bisa membuat antrean poli terlihat terisi padahal pasien tidak datang.
- **Data pribadi terekspos.** Menu ini menampilkan NIK, No.Kartu, No.HP, dan No.RM. Hak akses saya batasi ke pendaftaran, rekam medis, dan IT, serta tidak menyalin data ini ke catatan publik.
- **Mengira daftar sudah otomatis valid.** Menu ini membantu pengecekan, bukan pengganti konfirmasi ke pasien.

## Checklist harian

- [ ] Rentang tanggal sesuai hari yang diperiksa
- [ ] Pasien yang datang sudah berstatus `Checkin`
- [ ] Batal check-in memakai tombol **Belum**
- [ ] Batal pendaftaran memakai tombol **Batal**
- [ ] Riwayat bisa ditemukan lewat kata kunci bila ada komplain
- [ ] Tidak ada data pribadi yang disalin ke catatan publik

## Batas bukti

Fungsi dan kalimat pada bagian awal saya susun ulang dari keterangan yang Anda berikan. Nama kolom, nilai status, tombol, dan rentang tanggal berasal dari gambar yang Anda kirim. Rincian `MobileJKNReferensiPendaftaran.java`, tabel `referensi_mobilejkn_bpjs`, dan kolom `No.Booking` berasal dari teks sumber pada percakapan sebelumnya, bukan dari pemeriksaan kode di instalasi. Pencarian web tidak tersedia pada sesi ini, jadi saya tidak menambahkan aturan dari sumber luar yang belum saya verifikasi.

Terkait: [Enam menu JKN di SIMRS Khanza](menu-jkn-mobile.md), [Panduan khusus Task ID Mobile JKN](task-id-mobile-jkn.md), dan [panduan database.xml & bridging](../tutorial/database-xml.md).
