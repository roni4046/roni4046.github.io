# Alur penanganan gangguan

Tujuannya sederhana: gangguan cepat teratasi, dan pengetahuan tidak hilang saat orang yang menangani sedang cuti.

## Langkah

1. **Terima laporan.** Catat siapa pelapor, jam, dan unit yang terdampak (pendaftaran, farmasi, rawat jalan, dan sebagainya).
2. **Catat gejala persisnya.** Tulis pesan error apa adanya. Kalau perlu, minta foto layar tanpa data pasien.
3. **Ukur dampak.** Apakah sistem bisa dipakai sebagian, atau benar-benar mati? Siapa yang tidak bisa bekerja?
4. **Cek kasus lama.** Buka [Daftar kasus](../pemecahan-masalah/index.md) dan cari gejala yang mirip.
5. **Cek hal dasar dulu.** Aplikasi masih bisa dibuka? Koneksi jaringan hidup? Waktu server masih tepat?
6. **Lakukan perbaikan.** Kalau ada perubahan konfigurasi, catat nilai sebelum dan sesudahnya.
7. **Minta pelapor mencoba lagi.** Perbaikan dianggap selesai kalau pengguna bisa bekerja normal, bukan kalau error hilang di layar kita saja.
8. **Tulis catatan kasus.** Pakai [template](../pemecahan-masalah/template-kasus.md). Simpan di folder `docs/pemecahan-masalah/`.

## Prioritas

| Prioritas | Contoh kondisi | Respons |
|---|---|---|
| Tinggi | Seluruh aplikasi tidak bisa diakses, antrean berhenti | Segera, libatkan pimpinan |
| Sedang | Satu modul bermasalah, modul lain masih jalan | Tangani dalam hari yang sama |
| Rendah | Gangguan kosmetik, pertanyaan cara pakai | Masuk antrean harian |

## Saat tidak bisa selesai sendiri

- Dokumentasikan apa yang sudah dicoba.
- Siapkan informasi: versi aplikasi, versi sistem operasi, waktu kejadian, pesan error, dan dampak.
- Hubungi pihak yang lebih berwenang sesuai prosedur internal rumah sakit.

!!! note "Pemisahan informasi"
    Informasi teknis yang sensitif (kata sandi, kunci API, alamat internal) tidak boleh masuk ke situs publik ini. Simpan di tempat internal yang sesuai kebijakan rumah sakit. Lihat [Akun dan akses](../lingkungan/akun-dan-akses.md).
