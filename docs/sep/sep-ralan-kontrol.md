# SEP Rawat Jalan Kontrol

Buat SEP untuk kunjungan kontrol. Ciri khasnya ada tiga yang harus konsisten: **No.SDP/SPRI berisi SKDP/SKOP kontrol**, **Tujuan kunjungan = 2. Konsul Dokter**, dan **Assemen Pelayanan = 5. Tujuan Kontrol**.

![Form SEP rawat jalan kontrol](../images/sep/sep-07.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 1** di Asal Rujukan, **RUJUKAN PPK 1** di No.Rujukan, **SKOP KONTROL** di No.SDP/SPRI, **KONSUL DOKTER** di Tujuan kunjungan, dan **TUJUAN KONTROL** di Assemen Pelayanan.

## Kapan dipakai

- Pasien datang untuk kontrol lanjutan dengan surat kontrol (SKDP/SKOP).
- Ada nomor SKDP kontrol yang bisa dicantumkan di No.SDP/SPRI.
- Kunjungan bukan prosedur dan bukan rawat inap.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `1. Faskes 1` | Rujukan awal dari faskes pertama |
| No.Rujukan | `1201070925P001565` | Nomor rujukan asal |
| No.SDP/SPRI | `1201R0040925K002901` | SKOP/SKDP kontrol, wajib diisi |
| Tgl.Rujuk / Tgl.SEP | `13-09-2025` / `30-09-2025` | Ikuti tanggal asli |
| PPk Rujukan | `12010701` | Kode faskes pengirim |
| Diagnosis Awal | `E45` protein-energy malnutrition | Diagnosa yang dikontrol |
| Poli Tujuan | `ANA` ANAK | Poli kontrol |
| Dokter DPJP | `264370` DR. NOVYAN LEKMONO | Dokter yang melakukan kontrol |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `2. Konsul Dokter` | Khusus kunjungan kontrol |
| Assemen Pelayanan | `5. Tujuan Kontrol` | Harus sinkron dengan Tujuan kunjungan |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 1. Faskes 1** dan isi **No.Rujukan** sesuai rujukan asal.
4. Isi **No.SDP/SPRI** dengan nomor SKOP/SKDP kontrol.
5. Isi **Tgl.Rujuk** dan **Tgl.SEP**, lalu pilih **PPk Rujukan**.
6. Isi **Diagnosis Awal** dan pilih **Poli Tujuan** tempat kontrol berlangsung.
7. Pilih **Dokter DPJP** yang menangani kontrol dan cek **DPJP Layanan** bila tersedia.
8. Set **Jns Pelayanan = 2. Rawat Jalan** dan **Jns Kelas = 3. Kelas 3**.
9. Ubah **Tujuan kunjungan** menjadi `2. Konsul Dokter`.
10. Ubah **Assemen Pelayanan** menjadi `5. Tujuan Kontrol`.
11. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Tujuan kunjungan masih `0. Normal`.** Untuk SEP kontrol harus `2. Konsul Dokter`.
- **Assemen Pelayanan tidak diubah.** Kalau dibiarkan kosong, SEP kontrol tidak konsisten dengan tujuan kunjungan.
- **SKDP kontrol tidak dicantumkan.** No.SDP/SPRI menjadi bukti bahwa kunjungan memang kontrol lanjutan.

## Cek sebelum Simpan

- [ ] No.SDP/SPRI berisi nomor SKOP/SKDP kontrol
- [ ] Tujuan kunjungan = `2. Konsul Dokter`
- [ ] Assemen Pelayanan = `5. Tujuan Kontrol`
- [ ] Jns Pelayanan = `2. Rawat Jalan`
- [ ] Poli Tujuan sesuai poli kontrol

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Istilah SKOP dan SKDP mengikuti penamaan di sumber; cocokkan dengan surat kontrol pasien.

Terkait: [SEP ralan post ranap](sep-ralan-post-ranap.md) dan [SEP kontrol HD](sep-kontrol-hd.md).
