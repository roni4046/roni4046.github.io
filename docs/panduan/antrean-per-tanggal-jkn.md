# Panduan Menu Antrean Per Tanggal Mobile JKN

Menu **Antrean Per Tanggal Mobile JKN** saya pakai untuk melihat status pasien yang terdaftar lewat Mobile JKN, sekaligus pasien yang didaftarkan manual lewat Bridging Antrean. Status yang saya baca berasal langsung dari server BPJS, bukan dari tabel pembatalan di database SIMRS.

![Layar Antrean Per Tanggal Mobile JKN di RSU Budi Asta](../images/antrean-per-tanggal-jkn.png)

## Fungsi menu ini

Singkatnya, menu ini menjawab tiga pertanyaan: siapa yang sudah daftar, dari mana pendaftarannya, dan apa status layanannya menurut BPJS.

| Pertanyaan | Yang saya lihat di layar |
|---|---|
| Siapa yang sudah daftar? | Baris daftar dengan rentang tanggal tertentu |
| Dari mana pendaftarannya? | Kolom **Sumber Data**: `Mobile JKN` atau `Bridging Antrean` |
| Bagaimana statusnya? | Panel ringkasan **Belum**, **Selesai**, dan perhitungan **SEP Terbit** |
| Pasien belum dilayani? | Masuk hitungan **Belum** pada panel |
| Pasien batal? | Dibaca dari status di server BPJS, bukan dari data batal lokal SIMRS |

## Kenapa ada pasien "Bridging Antrean"

Tidak semua pasien bisa memakai Mobile JKN. Ada yang tidak memiliki telepon, tidak punya pendamping, sehingga tidak bisa memasang aplikasi Mobile JKN. Untuk pasien ini, pendaftaran antrean dilakukan manual lewat **Bridging Antrean**. Di layar, baris mereka tetap muncul dengan **Sumber Data = Bridging Antrean**, jadi masih terhitung dalam antrean BPJS.

Ini penting: jangan menganggap pasien tanpa Mobile JKN sebagai pasien tanpa antrean. Mereka tetap tercatat, hanya jalur pendaftarannya yang berbeda.

## Membaca layar

Kolom yang terlihat pada gambar: `Kode Booking`, `Tanggal`, `Kode Poli`, `Kode Dokter`, `Jam Praktek`, `NIK`, `Noka`, `No. HP`, `RM`, `Jenis Kunjungan`, `No. Ref`, `Sumber Data`, `Peserta`, `No. Antrean`, dan `Estimasi Dilayani`.

| Bagian layar | Artinya |
|---|---|
| **Sumber Data** | `Mobile JKN` untuk pasien yang daftar lewat aplikasi, `Bridging Antrean` untuk pendaftaran manual |
| **Kode Booking** | Kode antrean yang dipakai pasien |
| **No. Ref** | Nomor referensi pendaftaran |
| **Kode Poli / Kode Dokter** | Poli dan dokter tujuan antrean |
| **Peserta** | Status kepesertaan pada contoh bernilai `Ya` |
| **Tanggal s.d.** | Rentang tanggal data yang ditampilkan, pada gambar 17-12-2026 sampai 20-12-2026 |
| **Record** | Jumlah baris, pada gambar 9 |

Panel hitung cepat pada gambar:

| Penanda | Nilai | Artinya |
|---|---:|---|
| Total Belum | 0 | Belum ada antrean yang tertunda pada rentang ini |
| Total Selesai | 9 | Sembilan antrean sudah selesai |
| SEP Terbit | 9.0 | SEP yang sudah diterbitkan |
| JKN Belum / Selesai | 0.0 / 2.0 | Antrean JKN, dua di antaranya selesai |
| Non JKN Belum / Selesai | 0.0 / 0.0 | Tidak ada antrean non-JKN pada contoh |
| MJKN Belum / Selesai | 0.0 / 7.0 | Antrean Mobile JKN, tujuh di antaranya selesai |

Pada gambar ada jendela `cmd.exe` yang menampilkan permintaan ke `https://apijkn.bpjs-kesehatan.go.id/antrean/antrean/pendaftaran/tanggal/2026-12-17`. Ini bukti bahwa daftar diambil langsung dari server antrean BPJS untuk tanggal yang diminta.

## Status dari server BPJS, bukan dari database lokal

Ini aturan yang saya pegang: untuk menyatakan pasien sudah dilayani, belum dilayani, atau batal, saya melihat status yang datang dari server BPJS. Saya tidak memakai status batal yang tercatat di database lokal SIMRS sebagai kebenaran akhir.

Bedanya penting. Data lokal bisa saja sudah berubah tetapi pengiriman ke BPJS gagal. Sebaliknya, pembatalan yang berhasil di server BPJS tetap harus saya percaya walaupun catatan lokal belum sempat diperbarui.

## Langkah kerja saya

1. Ketik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza. Dari enam ikon yang muncul, klik **Antrean Per Tanggal Mobile JKN**.
2. Tentukan rentang **Tanggal** yang akan diperiksa.
3. Baca panel ringkasan: **Total Belum**, **Total Selesai**, dan **SEP Terbit**.
4. Bandingkan angka antrean dengan **SEP Terbit**. Selisih besar saya tandai untuk ditelusuri.
5. Lihat kolom **Sumber Data** untuk membedakan pasien Mobile JKN dan pasien Bridging Antrean.
6. Untuk pasien tanpa HP dan tanpa pendamping, pastikan baris Bridging Antreannya tetap ada dan tidak terlewat dari hitungan.
7. Cek status pasien dari data yang datang dari server BPJS. Jangan hanya mengandalkan status batal lokal.
8. Bila perlu mencari satu pasien, gunakan **Cek Kode Booking** yang tersedia pada panel sesuai keterangan panduan sebelumnya.
9. Tutup jendela dengan **Keluar** setelah pemeriksaan selesai.

## Jebakan yang saya perhatikan

- **Mengira pasien tanpa Mobile JKN tidak punya antrean.** Mereka masuk lewat Bridging Antrean dan tetap wajib dihitung.
- **Memakai status batal lokal sebagai acuan.** Status akhir tetap yang ada di server BPJS.
- **Lupa mengatur rentang tanggal.** Angka di panel bisa menyesatkan bila tanggalnya salah.
- **SEP Terbit tidak dibandingkan.** Selisih antara antrean selesai dan SEP bisa menandakan antrean yang belum ditutup atau SEP yang belum diterbitkan.
- **Data pribadi terekspos.** Menu ini menampilkan NIK, Noka, dan No.HP. Hak akses saya batasi ke petugas pendaftaran, rekam medis, dan IT.

## Checklist harian

- [ ] Rentang tanggal sesuai hari yang diperiksa
- [ ] Total Selesai dan SEP Terbit sudah dibandingkan
- [ ] Pasien Bridging Antrean tetap terhitung dalam daftar
- [ ] Status sudah dilayani, belum dilayani, dan batal dibaca dari server BPJS
- [ ] Tidak ada NIK, Noka, atau nomor HP yang disalin ke catatan publik

## Batas bukti

Keterangan fungsi menu, alasan pasien tanpa HP memakai Bridging Antrean, dan aturan status dari server BPJS berasal dari penjelasan yang Anda berikan. Kolom layar, angka panel, dan endpoint pada jendela `cmd.exe` berasal dari gambar yang Anda kirim. Rincian `BPJSAntreanPerTanggal.java`, endpoint `GET /antrean/pendaftaran/tanggal/{tgl}`, tabel `bridging_sep`, dan tombol **Cek Kode Booking** berasal dari teks sumber pada percakapan sebelumnya, bukan dari pemeriksaan kode di instalasi.

Terkait: [Panduan khusus Task ID Mobile JKN](task-id-mobile-jkn.md), [Referensi pendaftaran Mobile JKN](referensi-pendaftaran-jkn.md), dan [Enam menu JKN](menu-jkn-mobile.md#2-antrean-per-tanggal-mobile-jkn).
