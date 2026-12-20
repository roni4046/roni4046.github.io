# SEP Rawat Jalan IGD

Buat SEP ralan untuk pasien yang pulang setelah dirawat di IGD. Ciri khasnya: **Jns Pelayanan = 2. Rawat Jalan**, **Poli Tujuan = IGD**, dan **Asal Rujukan = 2. Faskes 2 (RS)**.

![Form SEP rawat jalan IGD](../images/sep/sep-03.png)

!!! note "Cara membaca gambar"
    Anotasi sumber menunjukkan **FASKES 2** di Asal Rujukan dan **KUNJUNGAN NORMAL** di Tujuan kunjungan. Perhatikan pula No.SDP/SPRI dan Poli Tujuan IGD.

## Kapan dipakai

- Pasien masuk IGD, mendapat pelayanan gawat darurat, lalu pulang (tidak dirawat).
- SEP dibuat untuk klaim rawat jalan dengan poli tujuan IGD.
- Rujukan berasal dari internal rumah sakit.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| No.Rawat | `2025/10/01/0002194` | Nomor kunjungan otomatis |
| Peserta | PBI JAMINAN KESEHATAN | Status peserta dari VClaim |
| Asal Rujukan | `2. Faskes 2 (RS)` | Internal RS, bukan puskesmas |
| No.Rujukan | kosong pada contoh | Isi bila ada nomor rujukan internal |
| No.SDP/SPRI | `1201R0040925K005394` | Nomor SDP/SPRI ralan |
| PPk Rujukan | `1201R004` RS TK III DR SOETARTO | Kode faskes pengirim |
| Diagnosis Awal | `R50.9` Fever, unspecified | Diagnosa IGD |
| Poli Tujuan | `IGD` INSTALASI GAWAT DARURAT | Ini yang membedakan dari ralan poli biasa |
| Dokter DPJP | `60489` FITRI WIRASTAMI | Dokter IGD |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas lumrah untuk ralan BPJS |
| Tujuan kunjungan | `0. Normal` | Kunjungan normal |
| DPJP Layanan | `104809` FITRI WIRASTAMI | Cek bila kolom tersedia |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek data pasien yang muncul dari **No.Rawat**.
3. Pilih **Asal Rujukan = 2. Faskes 2 (RS)**.
4. Isi **No.SDP/SPRI** dengan nomor SDP/SPRI ralan yang berlaku.
5. Isi **No.Rujukan** bila rumah sakit mengeluarkan nomor rujukan internal; pada contoh kolom ini kosong.
6. Isi **PPk Rujukan** dan **Diagnosis Awal** sesuai kasus IGD.
7. Pilih **Poli Tujuan = IGD / INSTALASI GAWAT DARURAT**.
8. Pilih **Dokter DPJP** dan cek **DPJP Layanan** bila tersedia.
9. Set **Jns Pelayanan = 2. Rawat Jalan**, **Jns Kelas = 3. Kelas 3**, dan **Tujuan kunjungan = 0. Normal**.
10. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Poli Tujuan dibiarkan default.** Untuk SEP IGD harus dipilih IGD, bukan poli umum.
- **Kelas diisi kelas rawat.** Ini ralan, jadi pakai kelas 3 seperti contoh.
- **Lupa mengisi SDP/SPRI.** No.SDP/SPRI tetap diperlukan walaupun No.Rujukan kosong.

## Cek sebelum Simpan

- [ ] Poli Tujuan = IGD
- [ ] Jns Pelayanan = `2. Rawat Jalan`
- [ ] No.SDP/SPRI terisi
- [ ] Tujuan kunjungan `0. Normal`
- [ ] DPJP sesuai dokter yang menangani di IGD

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Cocokkan lagi dengan versi SIMRS Khanza di instalasi Anda.

Terkait: [SEP rawat inap asal IGD](sep-ranap-asal-igd.md) dan [SEP ralan faskes 2](sep-ralan-faskes-2.md).
