# SEP Rawat Inap Asal IGD

Buat SEP rawat inap saat pasien datang lewat IGD dan akhirnya dirawat. Ciri khasnya: **Jns Pelayanan = 1. Rawat Inap**, **Asal Rujukan = 2. Faskes 2 (RS)**, dan **No.SDP/SPRI** berisi SPRI rawat inap.

![Form SEP rawat inap asal IGD](../images/sep/sep-01.png)

!!! note "Cara membaca gambar"
    Panah di gambar diberikan oleh sumber panduan. Titik pentingnya: **FASKES 2** di kolom Asal Rujukan, **NOMOR RAWAT** di No.Rawat, **SPRI RANAP** di No.SDP/SPRI, dan **KUNJUNGAN NORMAL** di Tujuan kunjungan.

## Kapan dipakai

- Pasien masuk lewat IGD, lalu diputuskan rawat inap.
- Rujukan berasal dari dalam rumah sakit (faskes 2), bukan dari puskesmas.
- Ada surat SPRI/SDP dari IGD yang dipakai sebagai dasar SEP.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `2. Faskes 2 (RS)` | Sumber: IGD/internal RS |
| No.Rawat | `2025/09/26/000378` | Nomor kunjungan pasien, diisi otomatis |
| No.Rujukan | `2025/09/000378` | Nomor rujukan internal RS |
| Tgl.Rujuk / Tgl.SEP | `26-09-2025` | Sama tanggalnya dengan kejadian |
| No.SDP/SPRI | `1201R0040925K004532` | SPRI ranap, jangan kosong |
| PPk Rujukan | `1201R004` RS TK III DR SOETARTO | Kode faskes pengirim |
| Diagnosis Awal | `003.4` | Sesuai diagnosa dokter IGD |
| Dokter DPJP | `22694` ANTON TRI PRASETIYO, Sp.OG | Dokter penanggung jawab rawat inap |
| Jns Pelayanan | `1. Rawat Inap` | Pembeda utama SEP ranap |
| Jns Kelas | `2. Kelas 2` | Sesuai kelas rawat pasien |
| Tujuan kunjungan | `0. Normal` | Bukan kontrol, bukan prosedur |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, lalu pilih tab **Input SEP**.
2. Isi atau cek **No.Rawat** dan tanggal lahir pasien. Data pasien akan muncul otomatis dari registrasi.
3. Di kolom **Asal Rujukan**, pilih `2. Faskes 2 (RS)`.
4. Isi **No.Rujukan** dengan nomor rujukan internal RS, lalu cek **Tgl.Rujuk** dan **Tgl.SEP**.
5. Isi **No.SDP/SPRI** dengan nomor SPRI dari IGD. Ini yang sering terlewat pada SEP ranap.
6. Pilih **PPk Rujukan** dan **Diagnosis Awal** sesuai kasus.
7. Pilih **Dokter DPJP** yang bertanggung jawab di bangsal. Cek juga **DPJP Layanan** bila kolom ini tersedia.
8. Setel **Jns Pelayanan = 1. Rawat Inap** dan **Jns Kelas** sesuai kelas rawat.
9. Biarkan **Tujuan kunjungan = 0. Normal** dan **Laka Lantas = 0. Bukan KLL** bila tidak ada kasus kecelakaan lalu lintas.
10. Klik **Simpan**, lalu **Cetak** SEP.

## Jebakan yang sering terjadi

- **Kelas tertukar.** Rawat inap memakai kelas rawat asli pasien, bukan kelas 3 seperti kebanyakan SEP ralan.
- **SPRI kosong.** Kalau No.SDP/SPRI dikosongi, SEP ranap asal IGD bisa ditolak saat verifikasi.
- **DPJP tidak sesuai bangsal.** DPJP harus dokter yang menangani pasien di rawat inap, bukan dokter IGD yang pertama menerima.

## Cek sebelum Simpan

- [ ] Asal Rujukan sudah `2. Faskes 2 (RS)`
- [ ] No.SDP/SPRI/SPRI ranap terisi
- [ ] Jns Pelayanan `1. Rawat Inap` dan kelas sesuai rawat
- [ ] DPJP sesuai dokter bangsal
- [ ] Tujuan kunjungan `0. Normal`

## Batas bukti

Nilai pada tabel dan anotasi gambar berasal dari tangkapan layar yang Anda kirim. Tata cara klik mengikuti susunan kolom pada layar tersebut; penamaan menu bisa berbeda antarversi SIMRS Khanza, jadi cocokkan dengan layar di instalasi Anda.

Terkait: [SEP rawat inap asal poli](sep-ranap-asal-poli.md) dan [SEP ralan IGD](sep-ralan-igd.md).
