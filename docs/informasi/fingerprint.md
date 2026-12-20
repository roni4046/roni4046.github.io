# Instalasi Sidik Jari BPJS Kesehatan (Fingerprint)

Panduan instalasi scanner sidik jari, driver Windows, aplikasi, konfigurasi koneksi, dan perekaman data peserta bagi FKRTL / Rumah Sakit.

!!! note "Sumber halaman"
    Disalin dari [RADAR TIREG 7: Instalasi Sidik Jari](https://radar.tireg7.net/informasi/fingerprint), terakhir diperbarui di sumber pada **17 October 2026**. Cek kembali tautan dan versi aplikasi di sumber bila ada perubahan.

## 1. Spesifikasi perangkat & sistem operasi

### A. Scanner yang didukung

1. Fingerspot iSafe flexcode 4500
2. Digital Persona U.are.U 4500
3. Fingerspot fastcode 5100
4. Digital Persona U.are.U 5100

### B. Spesifikasi minimal PC

- **Sistem operasi:** Windows 11 64-bit.
- **RAM:** minimal 4 GB.

## 2. Unduhan driver & aplikasi

### A. Driver scanner (Windows 64-bit)

Colokkan alat fingerprint ke USB, lalu unduh dan pasang [Driver Win 64-bit (Google Drive)](https://drive.google.com/open?id=1UlPhv1Fxi4-BBSjCdmq4Sc47zBZ2rH5W).

!!! warning "Jangan pakai driver bawaan CD penjualan"
    Wajib memakai driver dari BPJS Kesehatan. Bila driver bawaan sudah terpasang, **uninstall** sampai tuntas, restart komputer, lalu pasang ulang paket driver di atas.

Tutorial langkah demi langkah: [video panduan instalasi driver & aplikasi](https://www.youtube.com/watch?v=RrQOL3W9eck&t=211s).

### B. Paket aplikasi

Unduh dan pasang [Aplikasi Sidik Jari BPJS Kesehatan v2.2 (.msi)](https://roni4046.github.io/downloads/Aplikasi%20Sidik%20Jari%20BPJS%20Kesehatan%202.2.msi). File ini disimpan langsung di folder `downloads/` repositori dokumentasi, jadi tautannya bukan lagi Google Drive.

## 3. Konfigurasi awal & login

### A. Pengaturan koneksi web service (first run)

1. Pastikan scanner tercolok dan terdeteksi.
2. Jalankan **Aplikasi Sidik Jari BPJS Kesehatan**.
3. Saat pertama kali dibuka, muncul kotak dialog konfigurasi koneksi:

![Kotak dialog konfigurasi awal](../images/fp-config-dialog.png)

4. Isi parameter:

   - **Mesin Sidik Jari:** beri centang `[✓]`.
   - **URL Web Service:**

```text
https://fp.bpjs-kesehatan.go.id/finger-rest/
```

![Konfigurasi parameter terisi](../images/fp-config-filled.png)

!!! note "Hak akses administrator"
    Konfigurasi ini normalnya cukup sekali. Bila dialog muncul terus setiap aplikasi dibuka, jalankan sebagai administrator (*klik kanan > Run as Administrator*).

### B. Login aplikasi

![Layar login aplikasi sidik jari](../images/fp-login.png)

Login memakai username dan password fingerprint dari BPJS Kesehatan.

## 4. Perekaman & verifikasi sidik jari

### A. Mendaftarkan / collect sidik jari peserta baru

1. Cari peserta berdasarkan **NOKA** atau **NIK**.
2. Bila muncul notifikasi *"Peserta belum terdaftar fingerprint"*, klik **Tambah Data Sidik Jari**.
3. Pilih tangan dan jari yang didaftarkan.
4. Tempelkan jari ke scanner, ulangi **4 kali** sampai empat kotak indikator hijau penuh, lalu simpan.

### B. Verifikasi peserta terdaftar

1. Input NOKA/NIK, tempelkan jari yang sudah terdaftar.
2. Bila cocok, sistem menampilkan data kepesertaan aktif.
3. Bila tidak cocok, muncul pesan *"Sidik jari tidak dikenal"*.

### C. Integrasi dengan VClaim / Bridging VClaim

1. Pastikan aplikasi sidik jari **terbuka dan sudah login** di komputer yang sama.
2. Saat membuat SEP di VClaim atau Bridging VClaim, masukkan NOKA/NIK yang sama.
3. Pastikan verifikasi di aplikasi fingerprint berhasil, baru klik simpan SEP.

### D. Panduan tambahan

- [Video tutorial perekaman & verifikasi](https://www.youtube.com/watch?v=E00M34spNrU)
- [User manual aplikasi sidik jari (Google Drive)](https://drive.google.com/open?id=1fzUbXlFzYz7ivF0jyAZOMD4OIBDTlMyn)

## 5. Penanganan masalah

| Gejala | Solusi |
| :--- | :--- |
| Dialog konfigurasi muncul terus | Jalankan aplikasi sebagai Administrator agar pengaturan tersimpan permanen |
| Scanner tidak terdeteksi / lampu sensor mati | Colok langsung ke port USB utama (hindari hub tanpa daya), cek Device Manager untuk driver 64-bit tanpa tanda seru kuning, uninstall driver bawaan lalu pasang ulang driver BPJS |

## 6. Saluran konsultasi

Hubungi Staf TI Wilayah BPJS Kesehatan yang menangani cabang faskes untuk pendampingan teknis modul **Biometrik / Fingerprint**.

Terkait: [Instalasi FRISTA](frista.md) dan [pengajuan user & pakta integritas](pakta-integritas.md).
