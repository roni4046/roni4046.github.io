# Cara pakai dokumentasi ini

Dokumentasi ini bukan buku tebal. Ini adalah catatan kerja yang dipakai saat ada masalah di SIMRS Khanza.

## Mencari informasi

- Gunakan **kolom cari** di bagian atas halaman untuk mencari kata kunci, misalnya `login`, `cetak`, `backup`.
- Buka **Daftar kasus** untuk melihat catatan yang sudah ada berdasarkan kategori.
- Kalau belum ada, ikuti [alur penanganan gangguan](alur-support.md), lalu tulis kasus baru.

## Menambah atau mengubah halaman

Semua isi ada di folder `docs/` pada repository GitHub. Cara paling mudah lewat browser:

1. Buka halaman yang mau diubah di GitHub.
2. Klik **Edit** (ikon pensil).
3. Tulis perubahan dengan Markdown.
4. Isi pesan commit, misalnya `tambah kasus gagal login`.
5. Klik **Commit changes**.

Setelah itu GitHub Pages akan membangun ulang situs dalam beberapa menit.

!!! tip "Belum biasa pakai Markdown?"
    Markdown adalah cara menulis teks dengan tanda sederhana. `#` untuk judul, `-` untuk daftar, dan tiga backticks untuk kode. Contohnya bisa dilihat di [template kasus](../pemecahan-masalah/template-kasus.md).

## Aturan penulisan

| Lakukan | Jangan |
|---|---|
| Pakai judul yang menyebut gejala | Judul umum seperti "Masalah" |
| Cantumkan tanggal dan versi aplikasi | Menulis "kemarin" tanpa tanggal |
| Sertakan langkah perbaikan | Hanya menulis "sudah diperbaiki" |
| Ganti data sensitif dengan placeholder | Menempelkan screenshot berisi data pasien |
| Tulis dampak ke pelayanan | Mengabaikan dampak ke antrian / pendaftaran |

## Struktur folder

```text
docs/
  index.md                  Beranda
  panduan/                  Cara kerja dan format laporan
  lingkungan/               Gambaran sistem dan akses
  pemecahan-masalah/        Catatan kasus
  checklist/                Daftar pemeriksaan rutin
  referensi/                Tautan resmi
```
