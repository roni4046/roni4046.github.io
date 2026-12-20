# Panduan Menu Batal Pendaftaran Mobile JKN

Menu ini menampilkan catatan pendaftaran antrean yang dibatalkan, beserta alasannya dan status pengirimannya ke BPJS. Di RSU Budi Asta saya memakainya untuk audit harian: memastikan pembatalan tidak berhenti di database lokal, melainkan sudah sampai ke server BPJS.

![Layar Batal Pendaftaran Mobile JKN](../images/batal-pendaftaran-jkn.png)

## Fungsi menu ini

Singkatnya, layar ini adalah **daftar pembatalan yang sudah tercatat di SIMRS**, bukan hasil tanya langsung ke server BPJS saat menu dibuka. Sumber bacanya adalah tabel lokal `referensi_mobilejkn_bpjs_batal` yang digabung dengan data pasien.

| Yang saya cek | Artinya |
|---|---|
| **Nama Pasien / No.RM** | Pasien yang pendaftarannya dibatalkan |
| **No.Rawat Batal** | Nomor rawat yang dibatalkan |
| **Nomor Referensi** | Kode pendaftaran antrean yang dibatalkan |
| **Tanggal Batal** | Waktu pembatalan dicatat |
| **Keterangan** | Alasan batal, isinya berbeda tergantung siapa yang membatalkan |
| **Status Kirim** | `Sudah` bila pembatalan sudah terkirim ke BPJS, `Belum` bila belum |

Pada gambar tampil empat baris dengan rentang tanggal 01-12-2026 sampai 20-12-2026. Dua baris berstatus `Sudah` dan dua baris masih `Belum`.

## Dua jalur pembatalan

Ada dua cara pembatalan masuk ke daftar ini. Keduanya diawali dengan `Status Kirim = Belum`, yang berarti belum dikirim ke BPJS.

```mermaid
flowchart LR
    P["Pasien batal di Mobile JKN\nsebelum check-in"] -->|"POST batalantrean"| API["api-bpjsfktl/index.php\ndi server web RS"]
    A["Petugas di Khanza\n tombol Batal pada Referensi Pendaftaran"] -->|"keterangan tetap Dibatalkan Oleh Admin"| DB
    API -->|"keterangan bebas + statuskirim Belum"| DB[("DB lokal SIMRS\nreferensi_mobilejkn_bpjs_batal")]
    DB -->|"dibaca menu ini tanpa panggil API"| UI["Layar Batal Pendaftaran"]
    DB -->|"baris Belum, sapu 6 hari ke belakang"| SVC["Service Mobile JKN\nKhanzaHMSServiceMobileJKN"]
    SVC -->|"POST /antrean/batal + Task ID 99 ke /antrean/updatewaktu"| BPJS["Server BPJS"]
    BPJS -->|"code 200"| SVC
    SVC -->|"UPDATE statuskirim Sudah"| DB
```

| Dibatalkan oleh | Keterangan yang ditulis | Status Kirim awal |
|---|---|---|
| **Pasien lewat Mobile JKN** | Teks bebas dari pasien, misalnya `pasien tidak hadir`, `telat datang`, `ada perlu`, `pasien batal hadir` | `Belum` |
| **Admin atau petugas di Khanza** | Teks tetap `Dibatalkan Oleh Admin` | `Belum` |

Perhatikan: **Status Kirim bukan penanda siapa yang membatalkan.** `Sudah` dan `Belum` hanya menunjukkan apakah pembatalan sudah dikirim ke BPJS. Untuk mengetahui asalnya, saya melihat kolom **Keterangan**.

Pada gambar, semua keterangan berupa kalimat bebas seperti `pasien tidak hadir`, `telat datang`, dan `ada perlu`. Pola itu mengarah ke pembatalan yang dikirim pasien lewat Mobile JKN. Bila yang membatalkan petugas dari desktop Khanza, keterangannya seharusnya `Dibatalkan Oleh Admin`.

## Task ID 99

Task ID 99 adalah penanda khusus untuk pembatalan. Service latar belakang mengirimnya ke `/antrean/updatewaktu` bersamaan dengan perintah batal ke `/antrean/batal`. Jadi Task 99 bukan tahap layanan 1 sampai 7 seperti pada antrean biasa, melainkan penanda bahwa antrean dibatalkan.

Selama pembatalan belum dikirim, baris tetap berstatus `Belum`. Setelah BPJS membalas dengan kode `200`, service mengubahnya menjadi `Sudah`.

## Kenapa ada baris yang masih "Belum"

Berdasarkan materi yang Anda berikan, ada dua kemungkinan:

1. **Lewat dari jendela sapuan service.** Service hanya memindai mundur 6 hari bila rentang tanggalnya dibiarkan default hari ini. Pada 20-12-2026, data 09-12-2026 sudah 11 hari lalu, sehingga tidak tersapu otomatis.
2. **BPJS tidak membalas `200`.** Bisa jadi `kodebooking` sudah terlewat hari atau tidak cocok di server BPJS.

Karena itu saya tidak langsung menganggap `Belum` sebagai kesalahan petugas. Saya cek dulu umur data dan balasan dari service.

## Cara saya mengaudit

1. Ketik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza. Dari enam ikon yang muncul, klik **Batal Pendaftaran Mobile JKN**.
2. Tentukan rentang **Tanggal** yang mau diperiksa. Perhatikan bahwa baris lama bisa terlewat dari sapuan otomatis service.
3. Gunakan **Key Word** bila mencari satu pasien.
4. Baca kolom **Keterangan** untuk mengetahui asal pembatalan: teks bebas berarti dari pasien, `Dibatalkan Oleh Admin` berarti dari petugas.
5. Lihat **Status Kirim**. Yang masih `Belum` perlu ditelusuri, apakah karena lewat dari sapuan atau karena BPJS menolak.
6. Cek log respons layanan di `KhanzaHMSServiceMobileJKN` atau `KhanzaHMSServiceMobileJKNERM` di server untuk melihat balasan BPJS.
7. Jangan menghapus baris hanya karena statusnya masih `Belum`. Penghapusan di menu ini hanya membersihkan data lokal dan tidak mengirim apa pun ke BPJS.

## Jebakan yang saya perhatikan

- **Mengira `Sudah` berarti dibatalkan petugas.** Tidak. `Sudah` berarti sudah terkirim ke BPJS, siapa pun yang membatalkan.
- **Mengira `Belum` berarti batal gagal.** Bisa jadi data sudah terlalu lama untuk disapu service.
- **Menghapus baris lokal.** Tombol hapus hanya menghapus catatan di database lokal, bukan membatalkan atau memulihkan antrean di BPJS.
- **Menyalin keterangan dan nomor pasien ke catatan publik.** Menu ini memuat data pribadi, jadi hak akses saya batasi ke petugas pendaftaran, rekam medis, dan IT.

## Checklist harian

- [ ] Rentang tanggal sudah mencakup hari yang diaudit
- [ ] Keterangan dibaca untuk membedakan batal pasien dan batal petugas
- [ ] Baris berstatus `Belum` sudah ditelusuri penyebabnya
- [ ] Balasan BPJS dicek di log service bila status tetap `Belum`
- [ ] Tidak ada baris yang dihapus hanya karena statusnya `Belum`
- [ ] Tidak ada data pasien yang disalin ke catatan publik

## Batas bukti

Fungsi menu, alur dua jalur pembatalan, Task 99, dan penjelasan `Sudah`/`Belum` berasal dari materi yang Anda berikan. Kolom layar dan nilai pada gambar berasal dari tangkapan layar Anda. Saya belum memeriksa source code di instalasi RSU Budi Asta, jadi cocokkan kembali dengan versi SIMRS Khanza yang dipakai sebelum menjadikannya rujukan teknis.

Terkait: [Referensi pendaftaran Mobile JKN](referensi-pendaftaran-jkn.md), [Antrean per tanggal Mobile JKN](antrean-per-tanggal-jkn.md), dan [Panduan khusus Task ID 1-7](task-id-mobile-jkn.md).
