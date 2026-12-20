# SEP Rawat Jalan HD Rujukan Faskes 2

Buat SEP ralan hemodialisa untuk pasien yang dirujuk dari rumah sakit lain. Gabungkan dua aturan: **rujukan faskes 2** (Asal Rujukan dan PPk Rujukan memakai kode RS) dan **kontrol HD** (Poli Tujuan HD plus catatan Assemen Pelayanan PILIH 1 ATAU 2).

![Form SEP ralan HD faskes 2](../images/sep/sep-10.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 2** di Asal Rujukan, **RUJUKAN FASKES 2** di No.Rujukan, **KUNJUNGAN NORMAL** di Tujuan kunjungan, dan **PILIH 1 ATAU 2** di Assemen Pelayanan.

## Kapan dipakai

- Pasien rutin hemodialisa dan datang dengan rujukan dari RS lain.
- Poli tujuan adalah HD / Hemodialisa.
- Tidak memakai SKDP kontrol HD seperti pada SEP kontrol HD dari faskes 1.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `2. Faskes 2 (RS)` | Sumber rujukan rumah sakit |
| No.Rujukan | `1205R010250B000272` | Nomor rujukan RS pengirim |
| No.SDP/SPRI | `1205R001` RSUD Pemalang | Kode RS pengirim |
| Tgl.Rujuk / Tgl.SEP | `18-08-2025` / `28-08-2025` | Ikuti tanggal asli |
| PPk Rujukan | `1205R001` RSUD Pemalang | Sama dengan kode RS pengirim |
| Diagnosis Awal | `N18.5` chronic kidney disease, stage 5 | Diagnosa HD |
| Poli Tujuan | `HD` HEMODIALISA | Poli tujuan |
| Dokter DPJP | `31472` Ardiana Dinrisari, M.Sc.Sp.PD | Dokter penangani |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `0. Normal` | Sesuai contoh, bukan `1. Prosedur` |
| Assemen Pelayanan | `1. Poli spesialis tidak tersedia pada hari ...` | PILIH 1 ATAU 2 |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 2. Faskes 2 (RS)**.
4. Isi **No.Rujukan** dengan nomor rujukan dari RS pengirim.
5. Isi **No.SDP/SPRI** dan **PPk Rujukan** dengan kode RS pengirim, pada contoh `1205R001` RSUD Pemalang.
6. Isi **Tgl.Rujuk** dan **Tgl.SEP** sesuai data asli.
7. Isi **Diagnosis Awal** dan pilih **Poli Tujuan = HD / Hemodialisa**.
8. Pilih **Dokter DPJP** dan cek **DPJP Layanan** bila tersedia.
9. Set **Jns Pelayanan = 2. Rawat Jalan** dan **Jns Kelas = 3. Kelas 3**.
10. Biarkan **Tujuan kunjungan = 0. Normal** sesuai contoh. Berbeda dari SEP kontrol HD faskes 1 yang memakai `1. Prosedur`.
11. Di **Assemen Pelayanan**, pilih nilai yang diawali `1. Poli spesialis tidak tersedia pada hari ...`; sesuai catatan gambar, pilih **1 atau 2** sesuai kondisi faskes.
12. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Menyamakan dengan SEP kontrol HD faskes 1.** Kasus ini Tujuan kunjungan `0. Normal`, bukan `1. Prosedur`, dan tidak memakai Flag Prosedur serta Penunjang HD seperti pada panduan kontrol HD.
- **Assemen Pelayanan dikosongi.** Gambar memberi catatan PILIH 1 ATAU 2, jadi kolom ini tetap harus dipilih.
- **Kode RS pengirim tertukar.** No.SDP/SPRI dan PPk Rujukan harus memuat kode RS yang sama.

## Cek sebelum Simpan

- [ ] Asal Rujukan = `2. Faskes 2 (RS)`
- [ ] No.SDP/SPRI dan PPk Rujukan memuat kode RS pengirim
- [ ] Poli Tujuan = HD / Hemodialisa
- [ ] Tujuan kunjungan `0. Normal`
- [ ] Assemen Pelayanan sudah dipilih (1 atau 2)

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Perbedaan perlakuan antara SEP kontrol HD faskes 1 dan SEP ralan HD faskes 2 disimpulkan dari dua gambar tersebut; cocokkan dengan ketentuan bridging BPJS yang berlaku di rumah sakit Anda.

Terkait: [SEP kontrol HD](sep-kontrol-hd.md) dan [SEP ralan faskes 2](sep-ralan-faskes-2.md).
