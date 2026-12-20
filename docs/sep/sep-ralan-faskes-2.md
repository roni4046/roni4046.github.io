# SEP Rawat Jalan Rujukan Faskes 2

Buat SEP ralan untuk pasien yang dirujuk dari rumah sakit lain (faskes 2). Ciri khasnya: **Asal Rujukan = 2. Faskes 2 (RS)** dan **PPk Rujukan / No.SDP/SPRI** memuat kode RS pengirim, misalnya RSUD Prambanan.

![Form SEP ralan rujukan faskes 2](../images/sep/sep-09.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 2** di Asal Rujukan, **RUJUKAN FASKES 2** di No.Rujukan, dan **KUNJUNGAN NORMAL** di Tujuan kunjungan. Perhatikan No.SDP/SPRI yang memuat nama RS pengirim.

## Kapan dipakai

- Pasien datang dengan rujukan dari rumah sakit lain, bukan dari puskesmas.
- Rujukan dan kode RS pengirim tercantum jelas di surat rujukan.
- SEP dibuat sebagai rawat jalan, misalnya ke poli penyakit dalam.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `2. Faskes 2 (RS)` | Sumber rujukan rumah sakit |
| No.Rujukan | `217FR0110825B000563` | Nomor rujukan dari RS pengirim |
| No.SDP/SPRI | `017R9011` RSUD PRAMBANAN | Kode RS pengirim |
| Tgl.Rujuk / Tgl.SEP | `30-08-2025` / `05-09-2025` | Ikuti tanggal asli |
| PPk Rujukan | `017R9011` RSUD PRAMBANAN | Sama dengan kode RS pengirim |
| Diagnosis Awal | `N17.9` acute renal failure, unspecified | Diagnosa rujukan |
| Poli Tujuan | `INT` PENYAKIT DALAM | Poli tujuan |
| Dokter DPJP | `31472` Ardiana Dinrisari, M.Sc.Sp.PD | Dokter poli |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `0. Normal` | Kunjungan normal |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 2. Faskes 2 (RS)**.
4. Isi **No.Rujukan** sesuai nomor rujukan dari RS pengirim.
5. Isi **No.SDP/SPRI** dan **PPk Rujukan** dengan kode RS pengirim, pada contoh `017R9011` RSUD Prambanan.
6. Isi **Tgl.Rujuk** dan **Tgl.SEP** sesuai surat rujukan dan tanggal SEP.
7. Isi **Diagnosis Awal** dan pilih **Poli Tujuan** sesuai rujukan.
8. Pilih **Dokter DPJP** dan cek **DPJP Layanan** bila tersedia.
9. Set **Jns Pelayanan = 2. Rawat Jalan**, **Jns Kelas = 3. Kelas 3**, dan **Tujuan kunjungan = 0. Normal**.
10. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Kode RS pengirim tertukar dengan kode faskes pertama.** Sumber rujukan faskes 2 berarti kode RS, bukan kode puskesmas.
- **No.Rujukan tidak sesuai surat.** Format nomor rujukan RS berbeda dengan rujukan PPK 1; salin persis dari surat.
- **Tujuan kunjungan diubah ke kontrol.** Kasus ini kunjungan normal, bukan kontrol.

## Cek sebelum Simpan

- [ ] Asal Rujukan = `2. Faskes 2 (RS)`
- [ ] No.Rujukan sesuai surat rujukan RS
- [ ] PPk Rujukan dan No.SDP/SPRI memuat kode RS pengirim
- [ ] Jns Pelayanan = `2. Rawat Jalan`
- [ ] Tujuan kunjungan `0. Normal`

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Kode RS pada contoh khusus untuk kasus tersebut; gunakan kode RS pengirim yang sesuai di kasus Anda.

Terkait: [SEP ralan HD faskes 2](sep-ralan-hd-faskes-2.md) dan [SEP ralan rujukan PPK 1](sep-ralan-rujukan-ppk1.md).
