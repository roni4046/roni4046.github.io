# Perbandingan CLEAN v4 vs Original (catatan lengkap)

Catatan lengkap hasil perbandingan **firmware original MIUI V12.5.4.0.RKSIDXM** dengan hasil build ulang **CLEAN v4** untuk **Redmi Note 10 5G** (`camellia` / `camellian`, Indonesia, Android 11). Isinya mencakup ukuran file, struktur folder, 100 path yang dihapus, aplikasi yang dipertahankan, perubahan `vbmeta`, script flash, dan hasil verifikasi build.

Ringkasnya: lihat [Redmi Note 10 5G (camellian): Original & CLEAN v4](redmi-note-10-5g-camellian-firmware.md). Untuk langkah pemasangan: [Cara flash CLEAN v4 dengan MiFlash 2020](cara-flash-clean-v4-miflash2020.md).

## Istilah singkat

| Istilah | Arti |
|---|---|
| `super.img` | Satu berkas besar berisi partisi `system`, `product`, dan `vendor`. |
| `cust.img` | Partisi khusus aplikasi mitra dan daftar rekomendasi untuk wilayah Indonesia. |
| `vbmeta.img` | Berkas tanda tangan firmware. Angkanya disebut *flag*; flag `3` mematikan pemeriksaan tanda tangan dan *verity* (pemeriksaan keutuhan isi) agar isi yang diubah bisa jalan di bootloader unlocked. |
| Bootloader unlocked | Mode HP yang mengizinkan firmware modifikasi. |
| Bootloop | HP hanya menampilkan logo terus dan tidak masuk menu utama. |

## Kesimpulan singkat

- v4 adalah salinan firmware original dengan struktur folder yang sama persis.
- Yang berubah hanya isi `super.img` dan `cust.img`, tiga berkas `vbmeta`, daftar CRC/MD5, dan script `flash_all`.
- Isi bootloader, modem, dan partisi lain tidak berubah.
- Sebanyak **100 path** dihapus: 53 di `system`, 10 di `product` bawaan v2, 1 tambahan v4 (YouTube), dan 36 di `cust`.
- **Updater OTA tidak dihapus.** APK-nya utuh sama dengan original; notifikasi update dimatikan lewat tiga baris blokir server di `/system/etc/hosts`.
- Semua aplikasi system yang sempat dihapus di v3 dan dilaporkan memicu bootloop dikembalikan utuh di v4: Updater, Catatan, Kalender MIUI, Kalender AOSP, Pemindai, dan Kompas.
- Status stabil di perangkat berasal dari laporan pengguna setelah flash v4, bukan dari uji flash fisik di sesi pembuatan catatan ini.

## Ukuran folder dan berkas utama

Hasil hitung ulang langsung dari kedua folder (dalam byte):

| Berkas / folder | Original | CLEAN v4 | Selisih |
|---|---:|---:|---:|
| `super.img` | 5.785.690.996 | 4.828.714.820 | -956.976.176 (16,54%) |
| `cust.img` | 514.760.996 | 48.050.500 | -466.710.496 (90,67%) |
| `userdata.img` | 1.324.311.128 | 1.324.311.128 | 0 (isi sama) |
| **Total folder** | 7.770.202.921 | 6.346.514.969 | -1.423.687.952 (18,32%) |

Dalam GiB (`1 GiB = 1.073.741.824 byte`): `super.img` original 5,388 GiB, v4 4,497 GiB; total folder original 7,237 GiB, v4 5,911 GiB.

- Hampir semua penghematan berasal dari `super.img` dan `cust.img`.
- `userdata.img` di folder v4 isinya sama persis dengan original. Bedanya ada di script: v4 **tidak menulis** berkas itu, melainkan mengosongkan (*erase*) partisi `userdata`, lalu isinya dibuat ulang otomatis saat boot pertama.
- Folder v4 bertambah berkas catatan (`DAFTAR_APLIKASI_DIHAPUS.txt`, `README_CLEAN_v4.txt`, dan catatan perbandingan ini). Berkas catatan tidak ikut memengaruhi proses flash.

## Struktur folder

Kedua folder memakai nama berkas yang sama di tingkat atas maupun di folder `images`. Jumlah berkas di `images` sama: **29 berkas** di original dan **29 berkas** di v4.

Yang berubah di `images`:

- `super.img`
- `cust.img`
- `vbmeta.img`, `vbmeta_system.img`, `vbmeta_vendor.img`
- `crclist.txt`, `sparsecrclist.txt`

Semua berkas lain di `images` **byte-identical** (MD5 cocok): `boot.img`, `dtbo.img`, `efuse.img`, `elf_path.txt`, `gsort.img`, `gz.img`, `lk.img`, `logo.bin`, `mcupm.img`, `md1img.img`, `MT6833_Android_scatter.txt`, `oem_misc1.img`, `pi_img.img`, `preloader_camellia.bin`, `provision.xml`, `rescue.img`, `scp.img`, `spmfw.img`, `sspm.img`, `tee.img`, dan `userdata.img`.

Perhatian kecil: ketiga `vbmeta` tetap berukuran 4.096 byte di kedua versi, tetapi isinya berbeda karena flag diubah menjadi `3`. Ukuran sama bukan berarti isi sama.

## Yang dihapus dari system (53 path)

Daftar ini menghilangkan iklan MSA, GetApps/MiPicks, tema, browser dan musik MIUI, video MIUI, cuaca, App Vault, CleanMaster, YellowPage, MiDrop, Facebook bawaan, pembaruan aplikasi system, serta aplikasi uji pabrik dan logger diagnostik.

Efek yang terasa:

- `FileExplorerGlobal` dibuang, jadi pengelola berkas bawaan MIUI tidak ada. Pemilih berkas sistem (`DocumentsUI`) tetap ada supaya unggah berkas dari aplikasi lain masih jalan.
- `MiuiBrowserGlobal` dibuang, jadi HP tidak punya browser bawaan MIUI.
- `SystemAppUpdater` dibuang, tetapi ini **bukan** Updater OTA. `SystemAppUpdater` hanya memperbarui aplikasi sistem; Updater OTA dipertahankan utuh.

??? "Daftar lengkap 53 path system yang dihapus"
```text
/system/app/AnalyticsCore
/system/app/AutoTest
/system/app/BasicDreams
/system/app/CameraTools
/system/app/DebugLoggerUI
/system/app/EasterEgg
/system/app/FactoryKitTest
/system/app/FactoryUtilService
/system/app/FileExplorerGlobal
/system/app/GFManager
/system/app/GFTest
/system/app/GooglePrintRecommendationService
/system/app/HybridAccessory
/system/app/HybridPlatform
/system/app/IdMipay
/system/app/InMipay
/system/app/LocationEM2
/system/app/MSA-Global
/system/app/MiLinkService2
/system/app/MiPicks
/system/app/MiRadio
/system/app/MiSound
/system/app/MiuiFrequentPhrase
/system/app/MiuiVideoPlayer
/system/app/MiPlayClient
/system/app/PaymentService
/system/app/PlayAutoInstallStubApp
/system/app/PowerChecker
/system/app/SystemAppUpdater
/system/app/ThemeManager
/system/app/ThemeModule
/system/app/TouchAssistant
/system/app/Traceur
/system/app/UpnpService
/system/app/WallpaperBackup
/system/app/YGPS
/system/app/btlogger
/system/app/diaglogger
/system/app/facebook-appmanager
/system/priv-app/CleanMaster
/system/priv-app/GlobalMinusScreen
/system/priv-app/MiDrop
/system/priv-app/MiuiBrowserGlobal
/system/priv-app/MiuiMusicGlobal
/system/priv-app/VoiceUnlock
/system/priv-app/Weather
/system/priv-app/YellowPage
/system/priv-app/facebook-installer
/system/priv-app/facebook-services
/system/data-app/MiBrowserGlobal
/system/data-app/MiCreditInStub
/system/system_ext/app/FM
/system/system_ext/priv-app/GoogleFeedback
```

## Yang dihapus dari product (11 path)

`Product` adalah bagian `super.img` yang berisi aplikasi Google dan mitra yang terpasang sebagai aplikasi sistem produk.

10 path bawaan v2:

```text
/data-app/Drive
/data-app/Duo
/data-app/Photos
/data-app/Podcasts
/data-app/Videos
/data-app/YTMusic
/data-app/POCOCOMMUNITY_OVERSEA
/app/GoogleOne
/priv-app/Wellbeing
/priv-app/AndroidAutoStub
```

Tambahan khusus v4 (satu-satunya penambahan daftar hapus v4): `/app/YouTube`.

Dampaknya: YouTube, Drive, Duo, Photos, YouTube Music, Podcasts, dan Videos tidak lagi terpasang dari pabrik. Aplikasi yang memakai layanan Google tetap berjalan, dan YouTube atau aplikasi Google lain masih bisa dipasang manual dari Play Store.

## Yang dihapus dari cust (36 path)

`Cust` berisi aplikasi mitra wilayah Indonesia dan berkas daftarnya. Yang dibuang terdiri dari **17 folder aplikasi mitra** dan **19 berkas pendukung** (daftar aplikasi `.sig` dan `vanward_applist`).

??? "Daftar lengkap 36 path cust yang dihapus"
```text
/app/customized/partner-com.amazon.appmanager_434_41_track
/app/customized/partner-com.amazon.appmanager_435_41_track
/app/customized/partner-com.amazon.appmanager_436_41_track
/app/customized/partner-com.amazon.appmanager_437_41_track
/app/customized/partner-com.amazon.appmanager_438_41_track
/app/customized/partner-com.amazon.mShop.android.shopping_41
/app/customized/partner-com.booking_85
/app/customized/partner-com.facebook.katana_91
/app/customized/partner-com.linkedin.android_44
/app/customized/partner-com.miHoYo.GenshinImpact_189
/app/customized/partner-com.netflix.mediaclient_90
/app/customized/partner-com.preff.kb.xm_145
/app/customized/partner-com.ss.android.ugc.trill_101
/app/customized/partner-com.tencent.igxiaomi_135
/app/customized/partner-com.tokopedia.tkpd_50
/app/customized/partner-mobi.mangatoon.novel_127
/app/customized/partner-trendyol.com_64
/app/vanward_applist
/cust/id/customized_applist
/cust/id/data-app_applist
/cust/id/ota_customized_applist
/cust/id/ota_recommended_applist
/cust/id/partner-com.amazon.appmanager_437_41_track.sig
/cust/id/partner-com.amazon.mShop.android.shopping_41.sig
/cust/id/partner-com.booking_85.sig
/cust/id/partner-com.facebook.katana_91.sig
/cust/id/partner-com.linkedin.android_44.sig
/cust/id/partner-com.miHoYo.GenshinImpact_189.sig
/cust/id/partner-com.netflix.mediaclient_90.sig
/cust/id/partner-com.preff.kb.xm_145.sig
/cust/id/partner-com.ss.android.ugc.trill_101.sig
/cust/id/partner-com.tencent.igxiaomi_135.sig
/cust/id/partner-com.tokopedia.tkpd_50.sig
/cust/id/partner-mobi.mangatoon.novel_127.sig
/cust/id/recommended_applist
/cust/id/sign_customized_applist
```

Hasilnya `cust.img` menyusut dari 514.760.996 byte menjadi 48.050.500 byte. Aplikasi mitra seperti Amazon, Booking, Facebook, LinkedIn, Genshin Impact, Netflix, TikTok (Trill), Tokopedia, MangaToon, dan Trendyol tidak lagi terpasang otomatis dari bawaan wilayah.

## Yang dipulihkan dari v3 dan sengaja dipertahankan

Di v3, aplikasi berikut ikut dihapus dan HP dilaporkan bootloop. Penyebab tunggalnya tidak terbukti karena tidak ada *logcat* (catatan error sistem) dari perangkat, jadi di v4 semuanya dikembalikan utuh:

| Aplikasi | Status di v4 |
|---|---|
| Updater OTA (`Updater`) | Utuh, APK byte-identical dengan original |
| Catatan / Notes | Utuh seperti original |
| Kalender MIUI (`MiCalendarGlobal`) | Utuh seperti original |
| Kalender AOSP | Utuh seperti original |
| Pemindai / Scanner (`MiuiScanner`) | Utuh seperti original |
| Kompas (`MiuiCompass`) | Utuh seperti original |

Koreksi nama paket yang penting:

- Nama paket Updater yang sebenarnya, terbaca dari manifest APK original, adalah `com.android.updater` dengan `sharedUserId android.uid.updater`. Sebutan `com.miui.updater` di chat awal tidak tepat.
- Settings, SecurityCenter, MiuiHome, dan MiuiSystemUI membaca paket `com.android.updater`. Ini bukti dari firmware mengapa Updater tidak boleh dihapus sembarangan.
- `CalendarProvider` dan `GoogleCalendarSyncAdapter` juga dipertahankan. Keduanya penyedia data dan sinkronisasi kalender, bukan aplikasi tampilan, jadi tidak menimbulkan ikon kalender tambahan.

Ringkasan lain yang tetap ada di v4:

- **Inti antarmuka:** Settings, MiuiSystemUI, MiuiHome/MiLauncher, SecurityCenter, PowerKeeper.
- **Penyedia data:** CalendarProvider, ContactsProvider, TelephonyProvider, MediaProvider, DownloadProvider, SettingsProvider, FusedLocation.
- **Telepon dan jaringan:** MtkTeleService, MtkTelecom, InCallUI, MMS, ImsService, Bluetooth, NFC.
- **Layanan Google inti:** GmsCore, Play Store (Phonesky), GoogleServicesFramework, WebView, Gboard.
- **Fungsi harian:** Kamera, Galeri, jam alarm (DeskClock), tombol tangkapan layar (MiuiScreenshot).
- Folder `vendor` di dalam `super` dan semua image bootloader/modem di luar `super` tidak masuk daftar hapus.

## Cara notifikasi update dimatikan

Alih-alih menghapus Updater, v4 menambahkan tiga baris ke `/system/etc/hosts` (mode `0644`, label SELinux `system_file` tetap). Alamat `127.0.0.1` mengarahkan server ke HP sendiri sehingga koneksi gagal:

```text
127.0.0.1 update.miui.com
127.0.0.1 update.intl.miui.com
127.0.0.1 bigota.d.miui.com
```

Asal host:

- `update.miui.com` dan `update.intl.miui.com` terbaca langsung dari APK Updater (jalur `/updates/miotaV2.php` dan `miotaV3.php`).
- `bigota.d.miui.com` adalah host berkas ROM yang dikembalikan server.

Efeknya: Updater tidak bisa memeriksa versi baru, tidak ada unduhan OTA maupun notifikasi, menu versi MIUI di Tentang ponsel tetap bisa dibuka (pemeriksaan update gagal jaringan), dan login akun Xiaomi serta layanan Google tidak terblokir.

Yang perlu disadari: ini blokir nama server, bukan penghapusan aplikasi. Bila Xiaomi mengganti alamat server di masa depan, blokir ini bisa tidak berlaku lagi. Jejak iklan di dalam aplikasi inti yang dipertahankan (misalnya Galeri dan Keamanan) tidak ikut hilang dan harus dimatikan dari pengaturan aplikasinya masing-masing.

## Perubahan teknis di dalam image

**`super.img`** (5.785.690.996 → 4.828.714.820 byte): `system_a` dan `product_a` dibangun ulang tanpa daftar hapus di atas, ditambah blokir OTA di `hosts`. `vendor` tidak diubah karena berisi driver perangkat. Layout partisi LP identik dengan original:

| Partisi | Ukuran (byte) |
|---|---:|
| `system_a` | 3.144.761.344 |
| `system_b` | 689.647.616 |
| `product_a` | 1.356.468.224 |
| `product_b` | 0 |
| `vendor_a` | 638.537.728 |
| `vendor_b` | 0 |

Peta partisi tidak diubah, jadi HP mengenalinya seperti original. `system_b` tetap ada; script menulis `super.img` lalu menjalankan `set_active a`, sehingga slot A yang dipakai saat boot pertama, sama seperti paket original.

**`cust.img`** (514.760.996 → 48.050.500 byte): dibangun ulang tanpa 36 path mitra dan pendukungnya.

**`vbmeta.img`, `vbmeta_system.img`, `vbmeta_vendor.img`:** flag diubah menjadi `3` (*antiverity* aktif, verifikasi dan verity dimatikan). Tanpa ini, bootloader unlocked tetap menolak `system` dan `product` yang sudah diubah. Konsekuensinya bootloader tidak boleh dikunci.

**MD5 berkas yang berubah (original → v4):**

| Berkas | MD5 original | MD5 v4 |
|---|---|---|
| `super.img` | `018726e1aadb1a57e9b4199823463cea` | `5d97eccf66d2e45ecbc1e487a019230e` |
| `cust.img` | `3cdbee311d1b008fa895404d40e50c78` | `b60e4460dceb8416f5bef080972de235` |
| `vbmeta.img` | `db6bad6c965a5837996dc5c94afc9cf2` | `62e106f0575fd2b757a8a19c4c9c63e5` |
| `vbmeta_system.img` | `ccc142a435cda1e54d63f1532977016c` | `11ac9b888c78e9a13c7f81b5b572e663` |
| `vbmeta_vendor.img` | `5627f21c680d8a372c39e7948c4934be` | `9f6ab75facff2e3b0da1bb4d3c58a7d3` |
| `crclist.txt` | `368e5a7f9a05d6771a8ee430628e0403` | `fe1081f95a055467ba36bc518bb9c644` |
| `sparsecrclist.txt` | `1ef4cab95751406c3bfd1ff74a380068` | `16126c968aec63580b2c63458c053bdb` |

`md5sum.xml`, `crclist.txt`, dan `sparsecrclist.txt` dibuat ulang untuk berkas yang berubah.

## Perbedaan script flash

| Berkas | Original | CLEAN v4 |
|---|---|---|
| `flash_all.bat` / `.sh` | Menulis `userdata.img` | Erase `userdata`, `userdata.img` **tidak ditulis** |
| `flash_all_except_data_storage.bat` / `.sh` | Dipertahankan untuk update menjaga data | Sama persis (MD5 sama), tidak mengosongkan data |
| `flash_all_lock.bat` / `.sh` | Mengunci bootloader | Dimatikan, hanya pesan error lalu `exit /B 1` |
| `build_all.sh` | Ada | Sama persis (MD5 sama) |
| `misc.txt` | Berisi device dan build number | Sama persis (MD5 sama) |

Detail `flash_all` v4: urutan `erase boot`, `erase metadata`, `erase userdata`, lalu flash `preloader`, `logo`, `tee`, `scp`, `sspm`, `lk`, `super`, `boot`, `dtbo`, `rescue`, `vbmeta`, partisi kecil A/B, `vbmeta_system`, `vbmeta_vendor`, dan `cust`. Urutan ini menghilangkan titik gagal paling sering di MiFlash, yaitu *writing userdata*.

Cara pakai yang tercatat di `README_CLEAN_v4.txt`: pasang bersih memakai `clean all` atau `flash_all.bat` (data pengguna hilang); jaga data memakai `save user data` atau `flash_all_except_data_storage.bat`; boot pertama setelah flash bersih butuh 5 sampai 10 menit.

## Kenapa v4 tidak boleh di-flash `clean all and lock`

- Bootloader terkunci hanya menerima firmware original yang tanda tangannya cocok dengan kunci publik Xiaomi.
- `vbmeta` v4 ber-flag `3` dan tanda tangannya tidak lagi berlaku untuk kunci Xiaomi (kunci privat tidak ada di paket).
- Isi `system` dan `product` sudah diubah, jadi hash *verity* original tidak cocok lagi.
- `flash_all_lock` sengaja dimatikan sebagai pengaman. Mengunci bootloader dalam keadaan ini berisiko bootloop berat atau *hard brick*.

Aturannya tetap: bootloader wajib unlocked, dan **jangan centang `clean all and lock`** untuk folder v4.

## Verifikasi build yang sudah ada

Bersumber dari `README_CLEAN_v4.txt` dan `verify_result_v4.txt`:

- PASS `super.img` hasil buka (*expand*) sama hashnya dengan gambar rakitan bersih (`2bddbc906d7112f7`).
- PASS `cust.img` hasil buka sama dengan `cust_clean`.
- PASS layout partisi LP identik dengan original.
- PASS `system_a` dan `product_a` di `super` v4 sama dengan `system_clean.img` dan `product_clean.img`.
- PASS ketiga `vbmeta` ber-flag `3`.
- PASS semua MD5 di `md5sum.xml` (`super`, `cust`, `vbmeta`, `crclist`, `sparsecrclist`, `userdata`, `boot`).
- PASS `flash_all.bat`/`.sh` tidak menulis `userdata` dan meng-erase `userdata`.
- PASS `flash_all_lock.bat`/`.sh` berisi pengaman yang dimatikan.
- PASS struktur folder v4 mengikuti original, hanya ditambah `README_CLEAN_v4.txt` dan `DAFTAR_APLIKASI_DIHAPUS.txt`.
- `e2fsck` (pemeriksaan filesystem) `system`, `product`, dan `cust` bersih dengan exit 0; isi `hosts` terkonfirmasi setelah patch dengan mode `0644` dan label SELinux `system_file` tetap.

Pengecekan ulang saat catatan ini dibuat: inventaris nama dan ukuran semua berkas di kedua folder, hitung ulang selisih `super.img` dan `cust.img` per byte, MD5 ulang seluruh berkas `images`, serta MD5 ulang script. Hasilnya sesuai daftar perubahan di atas.

## Garis waktu singkat

```mermaid
flowchart LR
    A[Original MIUI 12.5.4.0.RKSIDXM] --> B[v2: debloat besar + perbaikan flash userdata]
    B --> C[v3: hapus YouTube, Kalender, Catatan, Kompas, Pemindai, Updater]
    C -- "dilaporkan bootloop" --> D[v4: dasar v2 + hapus YouTube + blokir 3 host OTA]
    D --> E[Updater dan aplikasi system v3 dikembalikan utuh]
```

- **Original:** firmware `camellian` MIUI 12.5.4.0.RKSIDXM untuk Indonesia.
- **v2:** debloat besar pertama (dasar daftar `system`, `product`, `cust`) ditambah perbaikan penulisan `userdata`.
- **v3:** menghapus YouTube, Kalender, Catatan, Kompas, Pemindai, dan Updater; HP dilaporkan bootloop setelah flash.
- **v4:** kembali ke dasar v2, mengembalikan semua aplikasi system v3, hanya menambah penghapusan YouTube dan blokir tiga host OTA di `hosts`. Updater diblokir jalurnya, bukan dihapus.

## Sumber dokumen

- Folder original: `D:\openbot\mi\camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global`
- Folder v4: `D:\openbot\mi\camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4`
- `README_CLEAN_v4.txt` dan `DAFTAR_APLIKASI_DIHAPUS.txt` di folder v4
- Log build dan verifikasi: `D:\openbot\mi\_cleanv4_work\verify_result_v4.txt` dan `D:\openbot\mi\_cleanv4_work\layout.json`

Terkait: [Redmi Note 10 5G (camellian): Original & CLEAN v4](redmi-note-10-5g-camellian-firmware.md) · [Cara flash CLEAN v4 dengan MiFlash 2020](cara-flash-clean-v4-miflash2020.md).
