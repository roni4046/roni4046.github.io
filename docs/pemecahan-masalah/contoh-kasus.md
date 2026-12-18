# Contoh isian kasus: tombol Simpan tidak merespons

!!! info "Ini contoh ilustratif"
    Kasus di bawah **bukan kejadian nyata**. Isinya hanya untuk menunjukkan cara mengisi [template](template-kasus.md). Jangan menganggap langkahnya sebagai solusi resmi untuk semua kondisi.

## Ringkasan

| Item | Isi |
|---|---|
| Tanggal kejadian | 2026-12-18 |
| Waktu | 08.15 |
| Modul | Pendaftaran |
| Dampak | Pasien baru belum bisa didaftarkan sekitar 20 menit |
| Prioritas | Sedang |
| Versi aplikasi | `<diisi>` |
| Status | Sudah selesai |

## Gejala

Petugas di unit pendaftaran melaporkan tombol Simpan tidak merespons saat form pendaftaran diisi. Pesan yang muncul:

```text
Gagal menyimpan data, silakan coba lagi
```

## Pemeriksaan yang dilakukan

1. Mencoba refresh halaman, hasilnya tetap sama.
2. Mencoba dari komputer lain di unit yang sama, hasilnya tetap sama.
3. Mencoba modul lain, modul lain masih berfungsi.
4. Menanyakan apakah ada perubahan sebelum kejadian: ada pembaruan aplikasi pada hari sebelumnya.

## Penyebab

Diduga terkait proses penyimpanan pada aplikasi setelah pembaruan. Penyebab pastinya perlu diverifikasi dari log oleh admin sistem.

## Langkah perbaikan

1. Menghubungi admin sistem sesuai prosedur internal.
2. Admin memeriksa log aplikasi pada rentang waktu kejadian.
3. Admin melakukan tindakan perbaikan sesuai temuan log.
4. Petugas diminta mengisi ulang form dan menyimpan kembali.

## Cara memastikan sudah pulih

Petugas mendaftarkan satu pasien uji coba dengan data contoh, lalu memastikan data tersimpan dan bisa dilihat kembali.

## Pencegahan

- Jadwalkan pembaruan aplikasi di luar jam pelayanan.
- Lakukan uji coba singkat setelah pembaruan sebelum petugas masuk kerja.

## Catatan tambahan

Catat versi aplikasi sebelum dan sesudah pembaruan di halaman [Gambaran sistem](../lingkungan/gambaran-sistem.md).
