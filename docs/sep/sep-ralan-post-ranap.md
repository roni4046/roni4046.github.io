# SEP Rawat Jalan Post Rawat Inap

Buat SEP ralan untuk pasien yang baru selesai rawat inap dan kontrol ke poli. Ciri khasnya: **Asal Rujukan = 2. Faskes 2 (RS)**, ada **No.Rujukan internal**, dan **Poli Tujuan** mengikuti poli tujuan kontrol, misalnya BEDAH.

![Form SEP rawat jalan post ranap](../images/sep/sep-04.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 2** di Asal Rujukan, **SEP RANAP** di baris No.Rujukan, **SKDP RANAP** di No.SDP/SPRI, dan **KUNJUNGAN NORMAL** di Tujuan kunjungan. Judul gambar: SEP RALAN POST RANAP.

## Kapan dipakai

- Pasien pulang dari rawat inap lalu jadwal kontrol ke poli.
- SEP dibuat sebagai rawat jalan, bukan rawat inap.
- Rujukan masih internal rumah sakit (faskes 2).

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `2. Faskes 2 (RS)` | Internal RS |
| No.Rujukan | `1201R0040925V005869` | Nomor rujukan internal |
| Tgl.Rujuk / Tgl.SEP | `30-09-2025` | Bisa sama dengan tanggal kontrol |
| No.SDP/SPRI | `1201R0040925K004019` | SKDP/SPRI post ranap |
| PPk Rujukan | `1201R004` RS TK III DR SOETARTO | Faskes pengirim |
| Diagnosis Awal | `L02.9` le and carbuncle, unspecified | Diagnosa saat kontrol |
| Poli Tujuan | `BEDAH` | Poli tujuan kontrol |
| Dokter DPJP | `458822` DENY AGUS VUDIARTO | Dokter yang menangani |
| Jns Pelayanan | `2. Rawat Jalan` | Karena pasien sudah pulang |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `0. Normal` | Kunjungan normal pada contoh ini |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 2. Faskes 2 (RS)**.
4. Isi **No.Rujukan** dengan nomor rujukan internal yang diterbitkan saat pasien pulang.
5. Isi **No.SDP/SPRI** dengan SKDP/SPRI post ranap.
6. Pilih **PPk Rujukan**, **Diagnosis Awal**, dan **Poli Tujuan** sesuai poli kontrol.
7. Pilih **Dokter DPJP** dan cek **DPJP Layanan** bila tersedia.
8. Set **Jns Pelayanan = 2. Rawat Jalan** dan **Jns Kelas = 3. Kelas 3**.
9. Biarkan **Tujuan kunjungan = 0. Normal** sesuai contoh.
10. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Masih memakai Jns Pelayanan rawat inap.** Pasien sudah pulang, jadi harus `2. Rawat Jalan`.
- **No.Rujukan terisi nomor lama waktu masuk bangsal.** Pakai nomor rujukan yang diterbitkan saat pulang/kontrol.
- **Poli Tujuan tidak diganti.** Sesuaikan dengan poli yang dikunjungi pasien, misalnya BEDAH pada contoh.

## Cek sebelum Simpan

- [ ] Jns Pelayanan = `2. Rawat Jalan`
- [ ] No.Rujukan dan No.SDP/SPRI terisi
- [ ] Poli Tujuan sesuai poli kontrol
- [ ] Tujuan kunjungan `0. Normal`
- [ ] DPJP sesuai dokter yang menangani

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Penamaan kolom bisa sedikit beda antarversi SIMRS Khanza.

Terkait: [SEP ralan kontrol](sep-ralan-kontrol.md) dan [SEP rawat inap asal poli](sep-ranap-asal-poli.md).
