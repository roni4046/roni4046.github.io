# SEP Rawat Jalan Rujukan PPK 1 (Faskes Pertama)

Buat SEP ralan untuk pasien yang datang dengan rujukan dari faskes pertama (puskesmas/klinik). Ciri khasnya: **Asal Rujukan = 1. Faskes 1** dan **PPk Rujukan** wajib berisi kode faskes pengirim, misalnya `12021401` Tempel.

![Form SEP ralan rujukan PPK 1](../images/sep/sep-05.png)

!!! note "Cara membaca gambar"
    Anotasi sumber: **FASKES 1** di Asal Rujukan, **RUJUKAN PPK 1** di baris No.Rujukan, dan **KUNJUNGAN NORMAL** di Tujuan kunjungan.

## Kapan dipakai

- Pasien membawa surat rujukan dari puskesmas, klinik, atau faskes pertama lainnya.
- SEP dibuat sebagai rawat jalan di rumah sakit.
- Kode faskes pengirim tersedia dan bisa dipilih di PPk Rujukan.

## Nilai kunci di form

| Kolom | Nilai pada contoh | Catatan |
|---|---|---|
| Asal Rujukan | `1. Faskes 1` | Beda dengan SEP asal IGD/poli yang memakai faskes 2 |
| No.Rujukan | `1202140120925V005194` | Nomor rujukan dari faskes pertama |
| Tgl.Rujuk / Tgl.SEP | `27-09-2025` / `30-09-2025` | Tanggal rujukan dan tanggal SEP boleh berbeda |
| No.SDP/SPRI | kosong pada contoh | Tidak semua SEP rujukan PPK 1 memakai SPRI |
| PPk Rujukan | `12021401` Tempel | Kode faskes pertama, wajib diisi |
| Diagnosis Awal | `M13` Other arthritis | Diagnosa dari faskes/poli |
| Poli Tujuan | `ORT` ORTHOPEDI | Poli tujuan rujukan |
| Dokter DPJP | `398642` NANJAYA PUTRAMEGRA, Sp.OT | Dokter poli |
| Jns Pelayanan | `2. Rawat Jalan` | SEP ralan |
| Jns Kelas | `3. Kelas 3` | Kelas ralan |
| Tujuan kunjungan | `0. Normal` | Kunjungan normal |

## Langkah isi di SIMRS Khanza

1. Buka **Bridging > Data Binding SEP BPJS**, tab **Input SEP**.
2. Cek **No.Rawat** dan data peserta otomatis.
3. Pilih **Asal Rujukan = 1. Faskes 1**.
4. Isi **No.Rujukan** persis sesuai surat rujukan faskes pertama.
5. Isi **Tgl.Rujuk** sesuai tanggal surat rujukan dan **Tgl.SEP** sesuai tanggal penerbitan SEP.
6. Pilih **PPk Rujukan** dengan kode faskes pengirim, pada contoh `12021401` Tempel.
7. Isi **Diagnosis Awal** dan pilih **Poli Tujuan** sesuai rujukan.
8. Pilih **Dokter DPJP** poli yang menangani.
9. Set **Jns Pelayanan = 2. Rawat Jalan**, **Jns Kelas = 3. Kelas 3**, dan **Tujuan kunjungan = 0. Normal**.
10. Klik **Simpan** lalu **Cetak**.

## Jebakan yang sering terjadi

- **Asal Rujukan salah pilih faskes 2.** Ini rujukan dari luar RS, jadi harus `1. Faskes 1`.
- **PPk Rujukan kosong atau salah kode.** Kode faskes penentu validitas rujukan; cocokkan dengan surat rujukan asli.
- **No.Rujukan diketik manual salah digit.** Salah satu digit saja bisa membuat SEP gagal diverifikasi BPJS.

## Cek sebelum Simpan

- [ ] Asal Rujukan = `1. Faskes 1`
- [ ] No.Rujukan sesuai surat rujukan
- [ ] PPk Rujukan berisi kode faskes pengirim
- [ ] Poli Tujuan sesuai rujukan
- [ ] Jns Pelayanan = `2. Rawat Jalan`

## Batas bukti

Nilai dan anotasi berasal dari tangkapan layar yang Anda kirim. Kode faskes pada contoh spesifik untuk kasus tersebut; cari kode faskes yang sesuai di instalasi Anda.

Terkait: [SEP ralan internal rehab medik](sep-ralan-internal-rehab-medik.md) dan [SEP ralan faskes 2](sep-ralan-faskes-2.md).
