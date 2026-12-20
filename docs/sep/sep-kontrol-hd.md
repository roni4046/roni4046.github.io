# SEP Kontrol Hemodialisa (HD)

Buat SEP kontrol untuk pasien hemodialisa. Ini bukan kontrol biasa: **Tujuan kunjungan = 1. Prosedur**, **Flag Prosedur = 1. Prosedur dan Terapi Berkelanjutan**, dan **Penunjang = 12. HEMODIALISA** harus diisi bertiga.

![Form SEP kontrol hemodialisa](../images/sep/sep-08.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 1** di Asal Rujukan, **NOMOR RUJUKAN** di No.Rujukan, **SKDP KONTROL HD** di No.SDP/SPRI, lalu tiga penanda berurutan di bagian kanan: **PROSEDUR**, **PROSEDUR DAN TERAPI BERKELANJUTAN**, dan **HEMODIALISA**.

## Kapan dipakai

- Pasien rutin menjalani hemodialisa dan datang sesuai jadwal kontrol.
- Ada SKDP kontrol khusus HD yang tercantum di No.SDP/SPRI.
- Poli tujuan adalah HD / Hemodialisa.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `1. Faskes 1` | Rujukan awal dari faskes pertama |
| No.Rujukan | `120209014092V001156` | Nomor rujukan, wajib diisi |
| No.SDP/SPRI | `1201R0040925K004453` | SKDP kontrol HD |
| Tgl.Rujuk / Tgl.SEP | `09-09-2025` / `30-09-2025` | Ikuti tanggal asli |
| PPk Rujukan | `12020901` Brambang | Kode faskes pengirim |
| Diagnosis Awal | `N18.5` chronic kidney disease, stage 5 | Diagnosa HD |
| Poli Tujuan | `HD` Hemodialisa | Poli tujuan |
| Dokter DPJP | `31472` Ardiana Dinrisari, M.Sc.Sp.PD | Dokter penangani |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `1. Kelas 1` | Sesuai contoh, cek kelas pasien |
| Tujuan kunjungan | `1. Prosedur` | Bukan konsul dokter |
| Flag Prosedur | `1. Prosedur dan Terapi Berkelanjutan` | Wajib untuk HD berulang |
| Penunjang | `12. HEMODIALISA` | Penanda layanan HD |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 1. Faskes 1** dan isi **No.Rujukan**.
4. Isi **No.SDP/SPRI** dengan SKDP kontrol HD.
5. Isi **Tgl.Rujuk**, **Tgl.SEP**, lalu pilih **PPk Rujukan** sesuai faskes pengirim.
6. Isi **Diagnosis Awal** dan pilih **Poli Tujuan = HD / Hemodialisa**.
7. Pilih **Dokter DPJP** dan cek **DPJP Layanan** bila tersedia.
8. Set **Jns Pelayanan = 2. Rawat Jalan** dan **Jns Kelas** sesuai kelas pasien; contoh memakai `1. Kelas 1`.
9. Ubah **Tujuan kunjungan** menjadi `1. Prosedur`.
10. Di **Flag Prosedur**, pilih `1. Prosedur dan Terapi Berkelanjutan`.
11. Di **Penunjang**, pilih `12. HEMODIALISA`.
12. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Tiga kolom HD tidak konsisten.** Kalau Tujuan kunjungan sudah `1. Prosedur` tetapi Flag Prosedur atau Penunjang kosong, SEP berisiko ditolak.
- **Memakai pola SEP kontrol biasa.** Kontrol HD bukan `2. Konsul Dokter` dan bukan `5. Tujuan Kontrol`.
- **Kelas diasumsikan kelas 3.** Contoh memakai kelas 1, jadi cek kelas rawat pasien sebelum menyimpan.

## Cek sebelum Simpan

- [ ] No.SDP/SPRI berisi SKDP kontrol HD
- [ ] Poli Tujuan = HD / Hemodialisa
- [ ] Tujuan kunjungan = `1. Prosedur`
- [ ] Flag Prosedur = `1. Prosedur dan Terapi Berkelanjutan`
- [ ] Penunjang = `12. HEMODIALISA`

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Kode penunjang dan flag prosedur mengikuti daftar pada layar; cocokkan dengan versi SIMRS Khanza dan ketentuan BPJS di instalasi Anda.

Terkait: [SEP ralan HD faskes 2](sep-ralan-hd-faskes-2.md) dan [SEP ralan kontrol](sep-ralan-kontrol.md).
