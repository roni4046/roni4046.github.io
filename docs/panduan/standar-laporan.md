# Format laporan masalah

Laporan yang bagus menghemat waktu. Isi bagian yang diketahui saja, tulis `tidak diketahui` untuk yang belum jelas.

## Template laporan

```text
Judul: <gejala singkat>
Waktu kejadian: <tanggal jam>
Pelapor: <unit / peran, bukan data pribadi sensitif>
Modul yang terdampak: <pendaftaran / farmasi / rawat jalan / lain>
Dampak: <siapa tidak bisa bekerja, sejak kapan>
Pesan error persis: <salinan teks error>
Sudah dicoba: <langkah yang sudah dilakukan>
Status saat ini: <masih gangguan / sudah pulih>
```

## Contoh isian

```text
Judul: Tombol Simpan tidak merespons di form pendaftaran
Waktu kejadian: 2026-12-18 08.15
Pelapor: Unit Pendaftaran
Modul yang terdampak: Pendaftaran
Dampak: Pasien baru belum bisa didaftarkan selama ± 20 menit
Pesan error persis: "Gagal menyimpan data, silakan coba lagi"
Sudah dicoba: Refresh halaman, coba browser lain, cek koneksi jaringan
Status saat ini: Masih gangguan
```

## Yang sering terlewat

- **Jam kejadian**, padahal ini penting untuk cocokkan dengan log.
- **Versi aplikasi**, supaya tahu apakah masalah sudah diperbaiki di versi baru.
- **Apakah masalah muncul di semua komputer atau hanya satu.** Ini membedakan masalah server dan masalah client.
- **Perubahan terakhir**, misalnya ada update, restart server, atau perubahan jaringan.

!!! warning "Sebelum mengirim laporan"
    Hapus atau tutupi data pasien, NIK, nomor BPJS, dan kata sandi dari foto layar.
