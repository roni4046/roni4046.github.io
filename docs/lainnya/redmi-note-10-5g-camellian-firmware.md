# Redmi Note 10 5G (camellian): Firmware Original dan CLEAN v4

Catatan gabungan saya untuk **Redmi Note 10 5G** (kode perangkat `camellia` / `camellian`, wilayah Indonesia) pada MIUI **V12.5.4.0.RKSIDXM**, Android 11: firmware original resmi, hasil build ulang **CLEAN v4** yang lebih ringan tanpa aplikasi bawaan berlebih, serta cara flash keduanya lewat MiFlash 2020.

!!! warning "Bootloader wajib unlocked, jangan pernah lock"
    Kedua paket ini memerlukan bootloader **unlocked**. Untuk CLEAN v4, **jangan pilih `clean all and lock`** dan **jangan jalankan `flash_all_lock.bat`**, karena vbmeta sudah diubah (flag 3). Mengunci bootloader dengan paket modifikasi berisiko bootloop berat atau hard brick.

## Tautan unduh

| Paket | Keterangan | Tautan |
|---|---|---|
| **Firmware original (resmi)** | Fastboot full ROM, 4 GB, MD5 `5390f3f07c6d1fc9545cd7dd39d2ded6` | [Halaman resmi V12.5.4.0.RKSIDXM](https://xmfirmwareupdater.com/miui/camellian/stable/V12.5.4.0.RKSIDXM/) · [Download fastboot](https://xmfirmwareupdater.com/go/r41265-lBDGS5csdI/) |
| **CLEAN v4 (build ulang)** | Arsip RAR 3.311.985.548 byte, dibagi 2 karena batas GitHub Release di bawah 2 GiB per file | [Bagian 1 (.001)](https://github.com/roni4046/roni4046.github.io/releases/download/camellian-clean-v4/camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.001) · [Bagian 2 (.002)](https://github.com/roni4046/roni4046.github.io/releases/download/camellian-clean-v4/camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.002) |
| **Halaman Release** | Kedua bagian arsip CLEAN v4 | [Release camellian-clean-v4](https://github.com/roni4046/roni4046.github.io/releases/tag/camellian-clean-v4) |
| **Catatan lengkap 1: perbandingan** | Ukuran, 100 path yang dihapus, perubahan image, script, dan verifikasi | [Perbandingan CLEAN v4 vs Original](perbandingan-clean-v4-original.md) |
| **Catatan lengkap 2: cara flash** | Driver, fastboot, opsi MiFlash 2020, boot pertama, dan pemecahan masalah | [Cara flash CLEAN v4 dengan MiFlash 2020](cara-flash-clean-v4-miflash2020.md) |
| **CLEAN v2 (arsip lokal)** | Dasar sebelum v4, tidak diunggah ke Release | Tersimpan lokal sebagai `..._global_CLEAN_v2.zip` (3.803.740.834 byte) |

## Cara unduh, gabungkan, dan ekstrak CLEAN v4 dengan WinRAR

Arsip CLEAN v4 berukuran 3.311.985.548 byte (3,08 GiB), di atas batas 2 GiB per berkas GitHub Release. Karena itu arsipnya dibagi menjadi **dua bagian biner** yang harus **digabungkan dulu menjadi satu `.rar` utuh** sebelum dibuka WinRAR. Siapkan ruang kosong sekitar 12 GB di PC selama proses.

1. **Unduh kedua bagian ke satu folder kosong.** Klik [Bagian 1 (.001)](https://github.com/roni4046/roni4046.github.io/releases/download/camellian-clean-v4/camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.001) dan [Bagian 2 (.002)](https://github.com/roni4046/roni4046.github.io/releases/download/camellian-clean-v4/camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.002), lalu simpan keduanya di folder yang sama dengan path pendek tanpa spasi, misalnya `D:\mi\clean_v4_part`. **Jangan mengganti nama** kedua berkas dan jangan memindahkan salah satunya.
2. **Cek ukuran tiap bagian** sebelum lanjut: `.001` tepat **1.660.944.384 byte** dan `.002` tepat **1.651.041.164 byte**. Bila ukurannya kurang, unduhan terputus; unduh ulang bagian itu sampai ukurannya cocok. Pastikan tidak ada berkas sementara `.crdownload` yang tertinggal.
3. **Gabungkan dalam urutan yang benar** (`.001` dulu, lalu `.002`) lewat *Command Prompt* di folder tersebut. Perintah `copy /b` menyambung kedua potongan biner apa adanya tanpa menambah karakter:

   ```cmd
   cd /d D:\mi\clean_v4_part
   copy /b "camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.001"+"camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar.002" "camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar"
   ```

   Hasilnya satu berkas `camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar` sebesar **3.311.985.548 byte**.
4. **Cek hash hasil gabungan** agar pasti tidak ada bit yang rusak atau tertukar:

   ```cmd
   certutil -hashfile "camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4.rar" SHA256
   ```

   Hasil yang diharapkan: `9BE84A6D69E55D7301CDD56FEA7A25C89D3A7DD4D24482182CBC95D9A4BA9155`. Bila berbeda, jangan diekstrak; unduh ulang bagian yang bermasalah lalu gabungkan lagi.
5. **Buka berkas `.rar` gabungan dengan WinRAR.** Klik kanan berkas `.rar` itu, pilih **Extract To** (atau tombol *Extract To* di bilah WinRAR), lalu arahkan ke folder tujuan berpath pendek tanpa spasi, misalnya `D:\mi\v4`. Centang juga **Test** di WinRAR bila ingin memeriksa integritas arsip sebelum ekstrak. Tunggu sampai selesai.
6. **Pastikan hasil ekstrak benar.** Di dalam `D:\mi\v4` harus ada `flash_all.bat`, `misc.txt`, dan folder `images` berisi `super.img`, `cust.img`, dan `vbmeta.img`. Itu **folder induk** yang dipilih di MiFlash, bukan folder `images`.

!!! warning "Kesalahan umum saat menggabungkan"
    - **Jangan klik dua kali `.001` atau `.002`** dan mengira WinRAR akan menyatukannya otomatis. Nama `.rar.001` dan `.rar.002` adalah potongan biner hasil pembagian, bukan format *split archive* RAR standar (`.r00`, `.r01`, atau `.part1.rar`), jadi WinRAR tidak mengenalinya sebagai satu arsip.
    - **Jangan mengekstrak `.002` sendiri**; itu bukan arsip terpisah.
    - **Jangan menjalankan `copy /b` dengan urutan terbalik** (`.002` lalu `.001`). Arsip tidak akan bisa dibuka.
    - **Jangan langsung memilih folder hasil ekstrak di dalam folder ber-spasi atau terlalu dalam**, karena script flash bisa gagal membaca path.

## Identitas firmware original

| Field | Nilai |
|---|---|
| Versi MIUI | `V12.5.4.0.RKSIDXM`, Stable |
| Codename | `camellian_id_global` (Redmi Note 10 5G, Indonesia) |
| Tanggal build | 15 April 2022 (`20220415.0000.00`) |
| Android | 11.0, kernel 4.14.186, security patch Maret 2022 |
| Tipe update | Virtual A/B, full ROM fastboot |
| Changelog | Pembaruan Android Security Patch Maret 2022 |
| Berkas lokal | `camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_5390f3f07c.zip.tgz` (4.727.614.642 byte), MD5 cocok dengan `5390f3f07c6d1fc9545cd7dd39d2ded6` |

Halaman resmi juga menyediakan paket incremental (dari V12.5.3.0.RKSIDXM, 60 MB) dan recovery (2 GB). Untuk pemasangan dari PC lewat MiFlash, pakai yang **fastboot**.

## Original vs CLEAN v4

CLEAN v4 mempertahankan struktur folder yang sama persis dengan original. Yang berubah hanya isi `super.img`, `cust.img`, tiga file `vbmeta`, daftar `crclist.txt` / `sparsecrclist.txt` / `md5sum.xml`, dan script `flash_all`. Bootloader, modem, dan 22 berkas lain di folder `images` sama persis (MD5 cocok).

| Ukuran | Original | CLEAN v4 | Selisih |
|---|---:|---:|---:|
| `super.img` | 5.785.690.996 byte | 4.828.714.820 byte | -956.976.176 (16,54%) |
| `cust.img` | 514.760.996 byte | 48.050.500 byte | -466.710.496 (90,67%) |
| `userdata.img` | 1.324.311.128 byte | 1.324.311.128 byte | isi sama, tidak ditulis saat flash bersih |
| Total folder | 7.770.202.921 byte | 6.346.514.969 byte | -1.423.687.952 (18,32%) |

**Yang dihapus (100 path)**

- **System (53 path):** iklan MSA, GetApps/MiPicks, ThemeManager, browser dan musik MIUI, video MIUI, cuaca, App Vault, CleanMaster, YellowPage, MiDrop, Facebook bawaan, SystemAppUpdater, aplikasi uji pabrik dan logger diagnostik, serta FileExplorerGlobal. DocumentsUI tetap ada supaya unggah berkas dari aplikasi lain masih jalan.
- **Product (11 path):** Drive, Duo, Photos, Podcasts, Videos, YTMusic, GoogleOne, Wellbeing, AndroidAutoStub, POCOCOMMUNITY_OVERSEA, dan **YouTube** (tambahan khusus v4). Aplikasi Google inti seperti Play Store, GmsCore, WebView, dan Gboard tetap utuh.
- **Cust (36 path):** 17 aplikasi mitra wilayah Indonesia (Amazon, Booking, Facebook, LinkedIn, Genshin Impact, Netflix, TikTok/Trill, Tokopedia, MangaToon, Trendyol, dan lain-lain) beserta 19 berkas daftar rekomendasi dan tanda tangan `.sig`.

Daftar 100 path lengkap ada di [Perbandingan CLEAN v4 vs Original](perbandingan-clean-v4-original.md).

**Yang sengaja dipertahankan:** Settings, MiuiSystemUI, MiuiHome/MiLauncher, SecurityCenter, Kamera, Galeri, jam alarm, telepon dan jaringan (MtkTeleService, InCallUI, MMS, Bluetooth, NFC), penyedia data, serta layanan Google inti. Folder `vendor` di dalam `super` dan semua image bootloader/modem tidak diubah.

## Kenapa v4, bukan v2 atau v3

```mermaid
flowchart LR
    A[Original resmi] --> B[v2: debloat besar]
    B --> C[v3: hapus Updater, Catatan, Kalender, Kompas, Pemindai, YouTube]
    C -- "dilaporkan bootloop" --> D[v4: kembali ke v2 + hapus YouTube + blokir OTA]
    D --> E[Updater dan aplikasi system v3 dikembalikan utuh]
```

Di v3, penghapusan Updater OTA (`com.android.updater`), Catatan, Kalender MIUI/AOSP, Pemindai, dan Kompas bertepatan dengan laporan bootloop pada perangkat. Penyebab tunggalnya tidak terbukti karena tidak ada logcat dari HP, jadi v4 mengembalikan semuanya utuh. APK `Updater.apk` di v4 byte-identical dengan original; Settings, SecurityCenter, MiuiHome, dan MiuiSystemUI memang membaca paket `com.android.updater`.

## Cara notifikasi update dimatikan

Alih-alih menghapus Updater, v4 menambahkan tiga baris ke `/system/etc/hosts` (mode `0644`, label SELinux `system_file` tetap):

```text
127.0.0.1 update.miui.com
127.0.0.1 update.intl.miui.com
127.0.0.1 bigota.d.miui.com
```

Dua host pertama terbaca dari dalam APK Updater, sedangkan `bigota.d.miui.com` adalah host berkas ROM. Efeknya: pemeriksaan versi baru gagal jaringan, tidak ada notifikasi OTA, menu versi MIUI tetap bisa dibuka, dan login akun Xiaomi maupun layanan Google tidak terblokir. Bila Xiaomi mengganti alamat server di masa depan, blokir ini bisa tidak berlaku lagi.

## Cara flash dengan MiFlash 2020 (ringkasan)

Langkah lengkap dari pasang driver, masuk fastboot, pilih opsi, sampai boot pertama dan pemecahan masalah ada di [Cara flash CLEAN v4 dengan MiFlash 2020](cara-flash-clean-v4-miflash2020.md).

Alat yang dipakai: [Xiaomi Flash Tool 20200314](xiaomi-flash-tool.md) dan, bila PC belum mengenali HP di mode Fastboot, [Minimal ADB and Fastboot Tool](minimal-adb-fastboot.md). Keduanya perlu driver fastboot yang terlihat di Device Manager sebagai **Android Bootloader Interface**.

1. **Siapkan:** PC Windows, MiFlash 2020, kabel data USB-C (bukan charge only), baterai di atas 50%, dan backup data penting. Ekstrak RAR v4 penuh ke folder berpath pendek tanpa spasi, misalnya `D:\mi\v4`. Tanda folder benar: ada `flash_all.bat`, folder `images`, dan `misc.txt`.
2. **Masuk Fastboot:** matikan HP total, tahan **Volume Down + Power** sampai layar fastboot Mi muncul, lalu colokkan USB-C langsung ke port belakang PC (tanpa hub).
3. **Pilih folder di MiFlash:** klik `select`, arahkan ke **folder induk v4** (bukan folder `images`), lalu klik `refresh` sampai nomor HP muncul.
4. **Pilih opsi:** centang **`clean all`** untuk pemasangan bersih. **Jangan pilih `clean all and lock`**. Opsi `save user data` hanya untuk update yang menjaga data, bukan untuk pemasangan v4 pertama.
5. **Klik `flash` dan tunggu:** `flash_all.bat` meng-erase `userdata`, lalu menulis partisi termasuk `super.img` (4,83 GB). Bagian super bisa terlihat diam lama, itu normal. Jangan cabut kabel. Berbeda dari original, `userdata.img` **tidak ditulis**, jadi menghindari error *writing userdata* yang paling sering muncul di MiFlash.
6. **Boot pertama:** 5 sampai 10 menit di logo MIUI itu normal karena `userdata` dibentuk ulang. Bila HP tetap di fastboot setelah MiFlash selesai, cabut kabel lalu tahan Power sekitar 10 detik. Bila logo berulang lebih dari 20 menit, ulangi `clean all` dengan kabel/port stabil, jangan kunci bootloader.

**Cepat cek masalah**

| Gejala | Penanganan |
|---|---|
| `refresh` tidak menemukan HP | Pasang ulang driver ADB/fastboot, cek `Android Bootloader Interface` di Device Manager, ganti kabel data atau port USB belakang |
| Error *product mismatch* | Folder yang dipilih salah perangkat/versi; paket ini hanya untuk `camellia`/`camellian` |
| Progress diam di `super.img` | Normal untuk 4,83 GB; tunggu sampai selesai atau ada pesan error tertulis |
| `flash_all_lock` | Sengaja dimatikan di v4; jangan dipakai dan jangan mengunci bootloader |

Terkait: [Perbandingan CLEAN v4 vs Original](perbandingan-clean-v4-original.md) · [Cara flash CLEAN v4 dengan MiFlash 2020](cara-flash-clean-v4-miflash2020.md) · [Xiaomi Flash Tool 20200314](xiaomi-flash-tool.md) · [Minimal ADB and Fastboot Tool](minimal-adb-fastboot.md).
