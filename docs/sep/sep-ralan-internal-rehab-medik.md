# SEP Rawat Jalan Internal (Rehab Medik)

Buat SEP ralan untuk pasien yang dirujuk internal ke Rehabilitasi Medik. Ciri khasnya: **Poli Tujuan = IRM (REHABILITASI MEDIK)** dan **Assemen Pelayanan** memakai pilihan `1. Poli spesialis tidak tersedia pada hari ...` dengan catatan **PILIH 1 ATAU 2**.

![Form SEP ralan internal rehab medik](../images/sep/sep-06.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 1** di Asal Rujukan, **RUJUKAN PPK 1** di No.Rujukan, **KUNJUNGAN NORMAL** di Tujuan kunjungan, dan **PILIH 1 ATAU 2** di Assemen Pelayanan.

## Kapan dipakai

- Pasien dirujuk ke poli Rehabilitasi Medik dari faskes pertama.
- Layanan rehab medik tidak tersedia setiap hari, sehingga perlu pilihan assemen pelayanan yang sesuai.
- SEP dibuat sebagai rawat jalan.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `1. Faskes 1` | Rujukan dari faskes pertama |
| No.Rujukan | `1201010725P004135` | Nomor rujukan faskes pertama |
| Tgl.Rujuk / Tgl.SEP | `26-07-2025` / `30-09-2025` | Ikuti tanggal asli |
| No.SDP/SPRI | diisi kode faskes pada contoh | Sesuaikan bila ada SDP/SPRI |
| PPk Rujukan | `12010101` Tegalrejo | Kode faskes pengirim |
| Diagnosis Awal | `M53.0` Cervicocranial syndrome | Diagnosa rujukan |
| Poli Tujuan | `IRM` REHABILITASI MEDIK | Poli tujuan internal |
| Dokter DPJP | `28868` dr Zuwidahulusana, Sp.KFR | Dokter rehab medik |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `0. Normal` | Kunjungan normal |
| Assemen Pelayanan | `1. Poli spesialis tidak tersedia pada hari ...` | Pilih `1` atau `2` sesuai kondisi |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 1. Faskes 1** dan isi **No.Rujukan** dari surat rujukan.
4. Isi **Tgl.Rujuk** dan **Tgl.SEP** sesuai tanggal asli.
5. Pilih **PPk Rujukan** dengan kode faskes pengirim, pada contoh `12010101` Tegalrejo.
6. Isi **Diagnosis Awal**, lalu pilih **Poli Tujuan = IRM / REHABILITASI MEDIK**.
7. Pilih **Dokter DPJP** rehab medik dan cek **DPJP Layanan** bila tersedia.
8. Set **Jns Pelayanan = 2. Rawat Jalan** dan **Jns Kelas = 3. Kelas 3**.
9. Biarkan **Tujuan kunjungan = 0. Normal**.
10. Di **Assemen Pelayanan**, pilih nilai yang diawali `1. Poli spesialis tidak tersedia pada hari ...`. Sesuai catatan gambar, pilih **1 atau 2** tergantung kondisi layanan di rumah sakit Anda.
11. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Assemen Pelayanan dikosongi.** Untuk kasus ini kolom tersebut justru menjadi penentu, jadi wajib dipilih.
- **Pilihan nomor 1 dan 2 tertukar.** Gambar memberi catatan eksplisit PILIH 1 ATAU 2; cocokkan dengan aturan yang berlaku di faskes Anda.
- **Poli Tujuan dibiarkan poli umum.** SEP internal rehab medik harus memakai kode IRM.

## Cek sebelum Simpan

- [ ] Asal Rujukan dan No.Rujukan sesuai surat rujukan
- [ ] Poli Tujuan = IRM / REHABILITASI MEDIK
- [ ] Assemen Pelayanan sudah dipilih (1 atau 2)
- [ ] Jns Pelayanan = `2. Rawat Jalan`
- [ ] Tujuan kunjungan `0. Normal`

## Batas bukti

Nilai dan catatan PILIH 1 ATAU 2 berasal dari anotasi pada tangkapan layar Anda. Makna lengkap tiap angka Assemen Pelayanan mengikuti ketentuan BPJS Kesehatan yang berlaku; panduan ini tidak menggantikan referensi resmi tersebut.

Terkait: [SEP ralan rujukan PPK 1](sep-ralan-rujukan-ppk1.md) dan [SEP kontrol HD](sep-kontrol-hd.md).
