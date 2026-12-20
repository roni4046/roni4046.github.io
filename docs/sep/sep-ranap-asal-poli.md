# SEP Rawat Inap Asal Poli

Buat SEP rawat inap saat pasien datang lewat poli, lalu masuk bangsal. Sama seperti SEP asal IGD, memakai **Asal Rujukan = 2. Faskes 2 (RS)** dan **Jns Pelayanan = 1. Rawat Inap**, bedanya ada nomor rujukan poli di No.Rujukan.

![Form SEP rawat inap asal poli](../images/sep/sep-02.png)

!!! note "Cara membaca gambar"
    Anotasi sumber menunjukkan **FASKES 2** di Asal Rujukan, **SEP RALAN** di baris No.Rujukan, **SPRI RANAP** di No.SDP/SPRI, dan **KUNJUNGAN NORMAL** di Tujuan kunjungan. Judul di bawah gambar menegaskan kasusnya: SEP RANAP ASAL POLI.

## Kapan dipakai

- Pasien berobat ke poli, lalu dokter menyarankan rawat inap.
- Rujukan masih di lingkungan rumah sakit yang sama (faskes 2).
- SEP dibuat saat proses masuk bangsal, bukan saat pasien pulang.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| No.Rawat | `2025/08/30/000216` | Nomor kunjungan, muncul otomatis |
| Asal Rujukan | `2. Faskes 2 (RS)` | Sumber rujukan poli/internal RS |
| No.Rujukan | `1201R0040925V007671` | Nomor rujukan dari poli, wajib diisi |
| Tgl.Rujuk / Tgl.SEP | `21-08-2025` / `31-08-2025` | Boleh berbeda bila SEP dibuat saat masuk bangsal |
| No.SDP/SPRI | `1201R0040925K003594` | SPRI ranap dari poli |
| PPk Rujukan | `1201R004` TK III 04.06.03 OR SOETARTO | Kode faskes pengirim |
| Diagnosis Awal | `K35.9` acute appendicitis, unspecified | Diagnosa sesuai poli |
| Dokter DPJP | `458822` DENY AGUS VUDIARTO | Dokter penanggung jawab bangsal |
| Jns Pelayanan | `1. Rawat Inap` | Menandakan SEP ranap |
| Jns Kelas | `2. Kelas 2` | Sesuai kelas rawat |
| Tujuan kunjungan | `0. Normal` | Bukan kasus kontrol |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat**, tanggal lahir, dan data peserta yang muncul otomatis.
3. Pilih **Asal Rujukan = 2. Faskes 2 (RS)**.
4. Isi **No.Rujukan** dengan nomor rujukan yang diterbitkan poli. Jangan memakai nomor kunjungan.
5. Sesuaikan **Tgl.Rujuk** dengan tanggal rujukan poli dan **Tgl.SEP** dengan tanggal SEP diterbitkan.
6. Isi **No.SDP/SPRI** dengan SPRI ranap.
7. Pilih **PPk Rujukan** dan **Diagnosis Awal** sesuai hasil pemeriksaan poli.
8. Pilih **Dokter DPJP** bangsal, lalu set **Jns Pelayanan = 1. Rawat Inap** dan kelas rawat.
9. Biarkan **Tujuan kunjungan = 0. Normal**.
10. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **No.Rujukan diisi dengan No.Rawat.** Keduanya berbeda. No.Rujukan poli ber-format kode faskes plus nomor, bukan tanggal kunjungan.
- **Tanggal rujukan dan SEP disamakan padahal beda.** Pada contoh, rujukan 21-08-2025 dan SEP 31-08-2025. Ikuti tanggal aslinya.
- **Masih memakai pola ralan.** Ini SEP ranap, jadi Jns Pelayanan harus `1. Rawat Inap` dan kelasnya kelas rawat.

## Cek sebelum Simpan

- [ ] No.Rujukan berisi nomor rujukan poli
- [ ] No.SDP/SPRI/SPRI ranap terisi
- [ ] Jns Pelayanan `1. Rawat Inap`
- [ ] DPJP sesuai dokter bangsal
- [ ] Tujuan kunjungan `0. Normal`

## Batas bukti

Nilai pada tabel dan anotasi gambar berasal dari tangkapan layar yang Anda kirim. Penamaan menu dapat berbeda antarversi SIMRS Khanza.

Terkait: [SEP rawat inap asal IGD](sep-ranap-asal-igd.md) dan [SEP ralan post ranap](sep-ralan-post-ranap.md).
