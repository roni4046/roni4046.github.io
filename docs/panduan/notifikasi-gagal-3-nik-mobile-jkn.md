# Notifikasi Gagal Login Mobile JKN: Perangkat Sudah Dipakai Lebih dari 3 NIK

Disusun 25 Desember 2026 dari catatan kasus lapangan, tangkapan layar pop-up aplikasi yang dipublikasikan Campusnesia, laporan Jamkeswatch Bekasi (2021), serta jawaban Care Center 165 yang dilaporkan pengguna.

**Ringkasan satu kalimat:** Pesan *"Perangkat Anda sudah digunakan untuk Login oleh lebih dari 3 (Tiga) NIK yang berbeda"* berarti HP itu sudah terikat ke 3 NIK/akun Mobile JKN lain, bukan salah password dan bukan akun hilang; lepaskan ikatan dengan logout lalu login salah satu dari 3 NIK itu di HP pemiliknya, dan bila masih diblokir hubungi **165** sambil menyebut kode referensi di pop-up.

## Gejala persis di layar

Pop-up muncul **saat menekan Masuk**, sebelum masuk ke beranda, dan mencantumkan tiga NIK yang tercatat di perangkat itu:

> Perangkat Anda sudah digunakan untuk Login oleh lebih dari 3 (Tiga) Nomor Induk Kependudukan (NIK) yang berbeda :
> - 3318xxxxxxxxxxxx (NIK pertama)
> - 3318xxxxxxxxxxxx (NIK kedua)
> - 3318xxxxxxxxxxxx (NIK ketiga)
>
> Mohon Hubungi Call Centre BPJS Kesehatan di 165 untuk info lebih lanjut.
>
> Tombol: **Kembali** (di bawahnya ada kode referensi permintaan, misalnya `10290137-GVA8I7JT7K`)

![Tangkapan layar pop-up batas 3 NIK di aplikasi Mobile JKN, dengan NIK dan kode referensi ditutup](../images/mobile-jkn-notifikasi-3-nik.png)

*Sumber gambar: [Campusnesia (Okt 2026)](https://www.campusnesia.co.id/2026/10/cara-atasi-tidak-bisa-login-mobile-jkn.html), dipotong ke layar pop-upnya saja. NIK sudah ditutup merah oleh sumber; kode referensi di bawah tombol **Kembali** saya tutup agar tidak menyalin tiket orang lain.*

## Apa yang sebenarnya terjadi

| Hal | Penjelasan |
|---|---|
| **Yang dihitung** | **NIK yang tercatat/terikat pada perangkat**, bukan akun yang sedang tampil di layar. Satu NIK = satu akun Mobile JKN, sehingga ini yang sering disebut orang "batas 3 akun per HP". |
| **Kenapa bisa kejadian** | HP dipakai membantu daftar atau login akun tetangga, kerabat, atau karyawan. Campusnesia mencatat kasus HP dipakai login empat orang dalam beberapa bulan karena HP tetangga lemot atau tidak memenuhi syarat Android minimal. |
| **Kenapa logout saja sering tidak cukup** | Catatan ikatan perangkat ada di sisi server BPJS. Keluar dari akun yang sedang aktif belum tentu langsung melepaskan tiga NIK yang tercatat di pop-up. |
| **Sejak kapan** | Laporan Jamkeswatch Bekasi (Mei 2021) sudah menyebut *"1 HP maksimal hanya bisa digunakan cukup dengan 3 User"* sejak Mobile JKN **3.3.0**. Aturan ini masih dilaporkan berlaku pada 2026. |
| **Status resminya** | BPJS **belum mempublikasikan aturan ini sebagai teks baku di manual resmi**. Bukti yang ada: teks pop-up aplikasi, jawaban Care Center 165, dan laporan pengguna. Konfirmasi terakhir tetap lewat **165**. |

```mermaid
flowchart TD
  A["Tekan Masuk di Mobile JKN"] --> B{"Pop-up lebih dari 3 NIK?"}
  B -- "Tidak" --> C["Cek sebab lain:<br/>password, OTP/pulsa, nomor HP bentrok"]
  B -- "Ya" --> D["Catat 3 NIK + kode referensi di pop-up"]
  D --> E["Di HP terblokir: Lainnya > Keluar<br/>konfirmasi Setuju"]
  E --> F["Login salah satu dari 3 NIK itu<br/>di HP lain / HP pemiliknya"]
  F --> G["Kembali ke HP sendiri,<br/>login dengan NIK sendiri"]
  G --> H{"Masih muncul pop-up?"}
  H -- "Ya" --> I["Hubungi Care Center 165<br/>sebut kode referensi + 3 NIK"]
  H -- "Tidak" --> J["Login berhasil"]
```

## Cara mengatasi langkah demi langkah

Petunjuk ini mengikuti jawaban Care Center 165 yang dilaporkan [Campusnesia](https://www.campusnesia.co.id/2026/10/cara-atasi-tidak-bisa-login-mobile-jkn.html):

1. **Catat dulu isi pop-up sebelum menekan Kembali:** tiga NIK yang disebutkan dan kode referensi di bawah tombol **Kembali** (misalnya `10290137-GVA8I7JT7K`). Jangan menyalin NIK asli ke catatan publik atau mengirimkannya ke pihak yang tidak jelas.
2. **Keluar dari akun yang sedang aktif di HP yang terblokir:** buka `Lainnya > Keluar`, lalu konfirmasi **Setuju**.
3. **Login dengan salah satu dari 3 NIK yang tercantum di pop-up di HP lain**, idealnya di HP milik pemilik NIK itu masing-masing. Ini melepaskan ikatan NIK tersebut dari HP Anda. Kalau HP pemiliknya tidak mendukung aplikasi, boleh memakai HP keluarganya seperti yang dilakukan penulis laporan.
4. **Kembali ke HP Anda, lalu login dengan NIK sendiri.**
5. **Kalau pop-up masih muncul:** hubungi **Care Center 165**, sebutkan kode referensi dari pop-up dan 3 NIK yang tertera. Jalur alternatif: WhatsApp **PANDAWA 0811-8165-165** (menu perubahan/perbaikan data) atau datang ke **Kantor Cabang BPJS** membawa KTP, KK, kartu BPJS, dan HP yang dipakai.

!!! tip "Solusi lapangan yang sudah diuji bila logout tidak cukup"
    Pada uji coba langsung di RSU Budi Asta, logout dan hapus aplikasi tidak melepaskan ikatan di server BPJS, sedangkan **reset pabrik** dan **flash ulang** berhasil memutusnya. Rincian, alasan teknis, dan langkahnya ada di [Pemecahan limit 3 NIK Mobile JKN (reset pabrik & flash)](pemecahan-limit-3-nik-mobile-jkn.md).

!!! warning "Jangan beri kode OTP atau password ke siapa pun"
    Petugas BPJS resmi tidak pernah meminta kode OTP, PIN, atau password. Kode referensi di pop-up aman disebut ke Care Center 165 untuk menelusuri kasus, tetapi NIK dan kode OTP tetap data pribadi.

## Bedakan dari gagal login lainnya

| Pesan / gejala | Penyebab | Penanganan |
|---|---|---|
| *"Perangkat Anda sudah digunakan untuk Login oleh lebih dari 3 (Tiga) NIK..."* | Batas perangkat 3 NIK | Ikuti 5 langkah di atas (halaman ini) |
| Kode OTP tidak masuk | Pulsa reguler habis/masa tenggang, nomor dipakai akun lain, sinyal lemah | Isi pulsa ±Rp5.000 di SIM 1, cek nomor yang terdaftar; lihat [Panduan daftar Mobile JKN](daftar-mobile-jkn.md#7-aturan-otp-kenapa-wajib-ada-pulsa) |
| *"Nomor handphone sudah pernah digunakan oleh peserta lain"* | Nomor HP sudah terikat akun keluarga/kerabat | Pemilik akun lama ganti nomor lewat `Ubah Data Peserta`, atau hubungi 165/PANDAWA; lihat [bagian 6](daftar-mobile-jkn.md#6-aturan-nomor-hp-satu-nomor-untuk-satu-peserta-jangan-pakai-nomor-keluarga) |
| Password salah / akun terkunci | Salah ketik atau terlalu sering gagal | **Lupa Kata Sandi** dengan NIK + captcha, pilih SMS/Email/Pertanyaan Data Pribadi |

Kalau peserta tidak bisa login, antrean online juga tidak bisa diambil lewat aplikasi, jadi **tidak ada baris yang masuk ke `api-bpjsfktl` maupun menu JKN di SIMRS Khanza**. Untuk pengecekan sisi RS, lihat [Bridging antrean online Mobile JKN](bridging-antrean-mobile-jkn.md) dan [Enam menu JKN](menu-jkn-mobile.md).

## Pencegahan

- **Jangan meminjamkan HP** untuk daftar atau login akun Mobile JKN orang lain (tetangga, kerabat, karyawan), sekali pun hanya "bantu sebentar".
- Untuk anggota satu KK, **satu akun kepala keluarga** sudah cukup untuk melihat dan mengelola data keluarga, jadi tidak perlu login bergantian di HP yang sama.
- Di RS atau kantor, bila petugas membantu peserta yang HP-nya tidak kompatibel, pakai **HP petugas khusus bantuan** atau arahkan ke kanal resmi (165 / PANDAWA / kantor cabang), bukan HP pribadi yang dipakai akun sendiri.
- Sebelum meminjamkan HP untuk keperluan lain, cek `Lainnya` dan pastikan tidak ada akun Mobile JKN orang lain yang masih login.

## Checklist saat menangani kasus ini

- [ ] Teks pop-up dan 3 NIK sudah dicatat (NIK tidak ditulis di catatan publik)
- [ ] Kode referensi di bawah tombol **Kembali** sudah dicatat untuk keperluan 165
- [ ] Sudah logout lewat `Lainnya > Keluar` di HP terblokir
- [ ] Salah satu dari 3 NIK sudah di-login di HP pemiliknya
- [ ] NIK sendiri sudah dicoba login lagi di HP semula
- [ ] Bila masih gagal, sudah menghubungi **165 / PANDAWA / kantor cabang** dengan kode referensi
- [ ] Tidak ada OTP, PIN, atau password yang dibagikan

## Sumber

- [Campusnesia (Okt 2026): Cara Atasi Tidak Bisa Login Mobile JKN Karena Lebih dari 3 NIK di HP yang Sama](https://www.campusnesia.co.id/2026/10/cara-atasi-tidak-bisa-login-mobile-jkn.html) berisi teks pop-up, tangkapan layar asli, dan langkah yang diberikan Care Center 165.
- [KPonline / Jamkeswatch Bekasi (Mei 2021): Tentang Aplikasi Mobile JKN, Begini Kata Jamkeswatch Bekasi](https://www.koranperdjoeangan.com/tentang-aplikasi-mobile-jkn-begini-kata-jamkeswatch-bekasi/) menyebut batas 3 user per HP sejak versi 3.3.0, verifikasi SMS + email, serta penanganan lama lewat 1500 400 dengan tunggu reset 1×24 jam (nomor lama; kanal saat ini **165**).
- [Tecupdate (Nov 2026): Official Mobile JKN Sign In](https://www.tecupdate.com/jkn-login) mencatat batas tiga akun login per perangkat dan saran logout salah satu akun.
- [Panduan daftar Mobile JKN](daftar-mobile-jkn.md) untuk aturan nomor HP, OTP, dan iuran yang melengkapi kasus ini.

**Keterangan isi:** angka **3 NIK**, teks pop-up, dan prosedur 165 berasal dari tangkapan layar aplikasi serta laporan pengguna dan Care Center 165 di atas, bukan dari manual resmi BPJS yang dipublikasikan; laporan 2021 memakai nomor call center lama `1500 400`, sedangkan kanal resmi yang dipakai sekarang **165** dan WhatsApp **PANDAWA 0811-8165-165**.
