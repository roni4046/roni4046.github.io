# Panduan Khusus Task ID Mobile JKN

Task ID 1 sampai 7 adalah cap waktu untuk tiap tahap layanan yang dikirim SIMRS ke server antrean BPJS. Saya memakai menu **Task ID Mobile JKN** di RSU Budi Asta untuk memeriksa apakah tahapan itu terkirim berurutan, lengkap, dan waktunya masuk akal.

![Layar Task ID Mobile JKN dengan histori pengiriman](../images/task-id-jkn.png)

## Arti Task ID 1 sampai 7

| Task ID | Keterangan | Waktu dikirim |
| :---: | :--- | :--- |
| 1 | Mulai waktu tunggu admisi | Pasien mulai antre pendaftaran |
| 2 | Akhir waktu tunggu / mulai layanan admisi | Pasien dipanggil petugas pendaftaran |
| 3 | Akhir layanan admisi / mulai tunggu poli | Pasien selesai administrasi dan menunggu poli |
| 4 | Akhir waktu tunggu poli / mulai layanan poli | Pasien dipanggil masuk ruang dokter |
| 5 | Akhir layanan poli | Dokter selesai memeriksa pasien |
| 6 | Akhir waktu tunggu farmasi / mulai layanan farmasi | Resep mulai diproses petugas farmasi |
| 7 | Obat selesai dibuat | Obat siap diserahkan kepada pasien |

## Alur pasien baru dan pasien lama

**Pasien BARU, tanpa obat:** 1 - 2 - 3 - 4 - 5
**Pasien BARU, dengan obat:** 1 - 2 - 3 - 4 - 5 - 6 - 7
**Pasien LAMA, tanpa obat:** 3 - 4 - 5
**Pasien LAMA, dengan obat:** 3 - 4 - 5 - 6 - 7

```mermaid
flowchart LR
    A[Pasien datang] --> B{Pasien baru?}
    B -- Ya --> C[Task 1: ambil nomor antrean]
    C --> D[Task 2: dipanggil pendaftaran]
    D --> E[Task 3: selesai administrasi, tunggu poli]
    B -- Tidak --> E
    E --> F[Task 4: dipanggil masuk dokter]
    F --> G[Task 5: pemeriksaan selesai]
    G --> H{Ada resep?}
    H -- Ya --> I[Task 6: resep diproses]
    I --> J[Task 7: obat siap]
    H -- Tidak --> K[Selesai]
    J --> K
```

## Aturan yang tidak boleh dilanggar

- **Pasien lama tidak mengirim Task 1 dan 2.** Kunjungan lama sudah punya data admisi, jadi mulai dari Task 3 saat check-in.
- **Pasien baru wajib lewat Task 1 dan 2.** Tanpa keduanya, server BPJS tidak melihat proses pendaftaran.
- **Task 5 mengurangi sisa antrean poli.** Kalau Task 5 tidak terkirim, jumlah antrean di BPJS bisa tetap penuh walaupun pasien sudah diperiksa.
- **Task 4 adalah waktu pemanggilan pasien ke poli**, bukan waktu selesai periksa.
- **Timestamp harus berurutan dan memakai Unix timestamp milidetik.** Kalau nilainya berurutan terbalik atau masih dalam detik, antrean bisa ditolak.

## Pemetaan di SIMRS Khanza

| Proses di Khanza | Task ID |
| :--- | :---: |
| Ambil nomor antrean pasien baru | 1 |
| Panggil pendaftaran | 2 |
| Mutasi berkas / mulai tunggu poli | 3 |
| Berkas diterima / mulai pelayanan poli | 4 |
| Status sudah periksa | 5 |
| Validasi resep | 6 |
| Penyerahan obat | 7 |

## Cara membaca layar

Kolom yang tampil: `No.RM`, `Nama Pasien`, `No.HP`, `No.Kartu`, `NIK`, `Tanggal`, `Poliklinik`, `Dokter`, `Waktu RS`, `Waktu`, `Task Name`, `Task ID`.

| Bagian layar | Artinya |
|---|---|
| **Waktu RS** | Cap waktu dari SIMRS Khanza di komputer RSU Budi Asta |
| **Waktu** | Cap waktu yang tercatat di server BPJS |
| **Task Name** | Uraian tahap, misalnya "mulai waktu tunggu admisi" atau "akhir waktu layanan farmasi" |
| **Task ID** | Nomor tahap 1 sampai 7 |
| **Tanggal s.d.** | Rentang tanggal histori pengiriman, pada gambar 09-12-2026 sampai 18-12-2026 |
| **Key Word** | Pencarian cepat, misalnya nomor RM atau nama pasien |
| **Record** | Jumlah baris yang tampil, pada gambar 255 |

Pada gambar juga terlihat jendela `cmd.exe` yang memperlihatkan permintaan ke `https://apijkn.bpjs-kesehatan.go.id/antrean/antrean/getlisttask` dengan isi `kodebooking`, `taskid`, dan `waktu`. Itu bukti bahwa menu ini menarik riwayat langsung dari server antrean BPJS.

## Pemeriksaan yang saya lakukan

1. Ketik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza. Dari enam ikon yang muncul, klik **Task ID Mobile JKN**, lalu tentukan rentang **Tanggal** yang mau diperiksa.
2. Cari pasien lewat **Key Word** bila sedang menang satu kasus.
3. Lihat urutan **Task ID**. Pasien baru harus 1,2,3,4,5 dan lanjut 6,7 bila ada resep. Pasien lama mulai di 3.
4. Cocokkan **Waktu RS** dengan **Waktu** di server BPJS. Selisih kecil wajar, selisih besar perlu ditelusuri.
5. Pastikan **Task 5** ada untuk setiap pasien yang sudah selesai diperiksa, supaya sisa antrean poli berkurang.
6. Kalau ada resep, cek **Task 6** dan **Task 7** sampai obat siap diserahkan.
7. Simpan temuan ke laporan harian tanpa menuliskan NIK, No.Kartu, atau No.HP asli.

## Jebakan yang sering saya temui

- **Pasien lama dikirim Task 1 dan 2.** Ini bukan kesalahan fatal di tampilan, tetapi tidak sesuai aturan BPJS dan bisa menggandakan data admisi.
- **Task 5 tidak masuk.** Antrean poli terlihat masih penuh padahal dokter sudah selesai.
- **Task 6 dan 7 terlewat.** Pasien sudah menerima obat, tetapi server BPJS masih mencatat resep diproses.
- **Timestamp dalam detik.** Format yang diminta milidetik, jadi angkanya harus 13 digit.
- **Urutan mundur.** Task 4 terkirim sebelum Task 3 membuat riwayat tidak valid.

## Hak akses dan data sensitif

Menu ini menampilkan NIK, No.Kartu, No.HP, dan No.RM. Saya batasi hanya untuk petugas pendaftaran, rekam medis, dan IT. Jangan menyalin data pasien dari layar ini ke catatan publik atau grup chat.

## Checklist harian

- [ ] Rentang tanggal sudah sesuai hari yang diperiksa
- [ ] Pasien baru punya Task 1 dan 2
- [ ] Pasien lama mulai di Task 3
- [ ] Task 5 terkirim untuk pasien yang sudah selesai periksa
- [ ] Task 6 dan 7 ada bila pasien mendapat resep
- [ ] Waktu RS dan Waktu BPJS tidak jauh berbeda
- [ ] Tidak ada NIK atau nomor kartu yang disalin ke catatan publik

## Batas bukti

Aturan Task ID 1 sampai 7, alur pasien baru/lama, dan pemetaan proses Khanza berasal dari teks yang Anda berikan, dengan sumber dokumentasi alur WS Antrean BPJS. Tampilan layar dan endpoint `getlisttask` berasal dari gambar yang Anda kirim. Saya belum memeriksa kode implementasi di instalasi RSU Budi Asta, jadi cocokkan lagi dengan versi SIMRS Khanza yang dipakai sebelum menjadikannya rujukan teknis.

Terkait: [Enam menu JKN di SIMRS Khanza](menu-jkn-mobile.md) dan [Antrean Per Tanggal Mobile JKN](menu-jkn-mobile.md#2-antrean-per-tanggal-mobile-jkn).
