# Checklist backup

Backup yang belum pernah dicoba pulihkan bukanlah backup. Halaman ini berisi kebiasaan yang perlu dijalankan, bukan konfigurasi teknis tertentu.

!!! warning "Sesuaikan dengan kebijakan rumah sakit"
    Frekuensi, lokasi penyimpanan, dan retensi backup harus mengikuti aturan internal serta peraturan yang berlaku. Halaman ini hanya pengingat.

## Harian

- [ ] Proses backup berjalan sesuai jadwal.
- [ ] Ada bukti bahwa file backup terbentuk (ukuran dan waktu).
- [ ] Backup tidak tersimpan hanya di server yang sama dengan aplikasi.
- [ ] Ruang penyimpanan cukup.

## Mingguan

- [ ] Coba pulihkan satu backup ke lingkungan uji.
- [ ] Pastikan hasil pemulihan bisa dibuka dan datanya terbaca.
- [ ] Catat tanggal uji pemulihan dan hasilnya.

## Bulanan

- [ ] Tinjau siapa yang punya akses ke file backup.
- [ ] Hapus backup lama sesuai aturan retensi.
- [ ] Perbarui daftar kontak yang bisa dihubungi saat terjadi insiden.

## Catatan uji pemulihan

| Tanggal | Sumber backup | Hasil | Dicatat oleh |
|---|---|---|---|
| `<diisi>` | `<diisi>` | `<berhasil / gagal>` | `<diisi>` |

## Yang perlu disiapkan sebelum insiden

- Lokasi backup terakhir yang diketahui baik.
- Langkah pemulihan yang sudah pernah dicoba.
- Orang yang berwenang melakukan pemulihan.
- Nomor kontak vendor atau pihak pendukung, sesuai kontrak internal.
