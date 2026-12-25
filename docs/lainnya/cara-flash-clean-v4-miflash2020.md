# Cara flash CLEAN v4 dengan MiFlash 2020 (catatan lengkap)

Petunjuk lengkap pemasangan paket `camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4` lewat **MiFlash 2020** dengan opsi **`clean all`** melalui USB-C, pada HP yang bootloader-nya sudah **unlocked**.

Ringkasnya: [Redmi Note 10 5G (camellian): Original & CLEAN v4](redmi-note-10-5g-camellian-firmware.md). Untuk unduh, gabungkan, dan ekstrak arsipnya: lihat bagian [Cara unduh dan ekstrak CLEAN v4](redmi-note-10-5g-camellian-firmware.md#cara-unduh-gabungkan-dan-ekstrak-clean-v4-dengan-winrar). Untuk rincian perubahan firmware: [Perbandingan CLEAN v4 vs Original](perbandingan-clean-v4-original.md).

## Istilah cepat

| Istilah | Arti |
|---|---|
| Fastboot | Mode khusus HP untuk menerima flash firmware dari PC. Tandanya layar menampilkan logo Mi sedang diperbaiki (maskot MiFlash) dan tulisan `PRESS ANY KEY TO SHUTDOWN`. |
| Bootloader unlocked | HP sudah dibuka kuncinya sehingga menerima firmware modifikasi v4. Untuk paket ini bootloader wajib tetap unlocked. |
| `clean all` | Pilihan di MiFlash yang menjalankan `flash_all.bat`. Data pengguna di HP terhapus. Inilah yang dimaksud *flash all*. |
| Driver ADB/fastboot | Driver Windows agar PC mengenali HP, baik di mode Android biasa (`ADB Interface`) maupun mode fastboot (`Android Bootloader Interface`). Untuk MiFlash yang paling penting adalah driver fastboot. |

!!! warning "Baca sebelum klik Flash"
    - Pilih **`clean all`**. **Jangan pernah pilih `clean all and lock`** untuk folder v4.
    - Biarkan bootloader tetap **unlocked**. Mengunci dengan paket modifikasi ini berisiko bootloop berat atau *hard brick*.
    - `flash_all_lock.bat`/`.sh` di folder v4 memang sudah dimatikan dan hanya berisi pesan error. Itu pengaman yang disengaja.
    - `clean all` menghapus semua data pengguna: foto, aplikasi, akun yang tersimpan di HP. **Backup dulu** ke PC atau cloud.
    - Baterai di atas 50%, lebih aman di atas 80%.
    - **Jangan cabut kabel USB-C** selama flash berjalan, walau progress terlihat berhenti lama di `super.img`.

## Yang perlu disiapkan

- PC atau laptop Windows dengan **MiFlash versi 2020** terpasang: [Xiaomi Flash Tool 20200314](xiaomi-flash-tool.md).
- Driver ADB/fastboot: [Minimal ADB and Fastboot Tool](minimal-adb-fastboot.md) bila installer MiFlash belum memasangnya.
- Folder v4 **sudah diekstrak penuh**. Tanda folder benar: ada `flash_all.bat`, folder `images`, dan `misc.txt`. Di MiFlash pilih **folder induk itu**, bukan folder `images` di dalamnya.
- Kabel USB-C yang bisa transfer data (bukan *charge only*); kabel bawaan HP paling aman.
- Simpan folder firmware di path pendek tanpa spasi, misalnya `D:\mi\v4`.
- Ruang kosong di PC apabila firmware masih berbentuk arsip, karena arsip harus diekstrak lebih dulu sebelum dipilih di MiFlash.

## Pasang driver ADB / fastboot lebih dulu

Langkah ini dilakukan sekali di awal, sebelum HP masuk fastboot.

1. Pasang MiFlash 2020 seperti biasa. Jalankan installer dengan klik kanan lalu **Run as administrator** bila Windows meminta izin.
2. Installer MiFlash biasanya ikut memasang driver Xiaomi. Bila muncul pilihan **Install Driver**, terima saja.
3. Bila driver belum ada, pasang paket driver ADB/fastboot Xiaomi untuk Windows, lalu restart PC bila diminta.
4. Buka **Device Manager** Windows (klik kanan Start, pilih *Device Manager*):
   - HP menyala normal dan dicolok USB: muncul `Android ADB Interface`.
   - HP dalam mode fastboot dan dicolok USB: muncul `Android Bootloader Interface` di grup *Android Device*.

   Keduanya berasal dari paket driver yang sama.
5. Bila ada tanda segitiga kuning, driver fastboot belum benar. Jangan mulai flash dulu. Perbaikannya: cabut kabel, pasang ulang driver, restart PC, coba port USB lain di belakang casing PC (hindari hub), dan pastikan kabelnya kabel data USB-C.

USB debugging di menu Pengembang **tidak wajib** untuk flash fastboot di MiFlash. Yang wajib adalah HP dalam mode fastboot dan driver fastboot dikenali Windows. USB debugging hanya diperlukan untuk perintah ADB saat HP menyala normal.

## Masuk mode fastboot di HP

1. Matikan HP sepenuhnya. Bila HP menyangkut di logo, tahan Power sekitar 10 detik sampai benar-benar mati.
2. Tahan **Volume Down** (volume bawah), lalu sambil ditahan tekan **Power**. Tetap tahan keduanya.
3. Lepas tombol setelah layar fastboot Mi muncul.
4. Colokkan kabel USB-C dari HP ke port USB PC. Pakai port belakang PC bila desktop, jangan lewat hub USB.
5. HP tetap di layar fastboot selama proses. Jangan loncat ke menu lain.

## Pilih folder dan opsi di MiFlash 2020

1. Buka MiFlash 2020, klik tombol **`select`** (pilih folder).
2. Arahkan ke **folder v4** yang berisi `flash_all.bat` dan folder `images`. Nama lengkapnya: `camellian_id_global_images_V12.5.4.0.RKSIDXM_20220415.0000.00_11.0_global_CLEAN_v4`.
3. Klik **`refresh`**. Nama atau nomor seri HP harus muncul di daftar. Bila belum muncul, cabut lalu colok ulang USB-C, lalu refresh lagi. Bila tetap kosong, masalahnya di driver fastboot atau kabel (lihat bagian driver dan pemecahan masalah).
4. Di kiri bawah MiFlash 2020 ada tiga pilihan radio:

   | Pilihan | Untuk v4 |
   |---|---|
   | `clean all and lock` | **Jangan pernah dipilih** |
   | `clean all` | **Pilih ini** (menjalankan `flash_all.bat`) |
   | `save user data` | Hanya untuk update yang menjaga data, bukan pemasangan v4 pertama |

5. Periksa sekali lagi sebelum klik **Flash**:
   - Folder yang dipilih benar-benar v4, bukan original, v2, atau v3.
   - Opsi tercentang `clean all`.
   - HP masih di layar fastboot dan kabel USB-C tercolok rapat.

## Klik Flash dan tunggu sampai selesai

1. Klik tombol **`flash`** di MiFlash 2020.
2. MiFlash menjalankan `flash_all.bat` satu per satu: `erase boot`, `erase metadata`, `erase userdata`, lalu flash `preloader`, `logo`, `tee`, `scp`, `sspm`, `lk`, `super.img`, `boot`, `dtbo`, `rescue`, `vbmeta`, partisi kecil A/B, `vbmeta_system`, `vbmeta_vendor`, dan `cust.img`.
3. **Perhatian khusus v4:** `userdata` **tidak ditulis** dari `userdata.img`. Partisinya di-erase lalu dibentuk ulang otomatis saat boot pertama. Ini menghindari kegagalan *writing userdata* yang paling sering muncul di MiFlash.
4. `super.img` v4 berukuran 4.828.714.820 byte. Tahap ini paling lama dan progress bisa terlihat diam cukup lama. Itu normal: jangan cabut kabel, jangan tekan tombol HP, jangan matikan PC.
5. Tunggu sampai MiFlash menulis status selesai (*success*) dan progress mencapai akhir, atau HP reboot sendiri.
6. Bila HP masih di layar fastboot setelah MiFlash selesai, cabut kabel USB-C, lalu tahan **Power** sekitar 10 detik sampai HP bergetar atau layarnya berubah. Lepas kabel setelah HP mulai boot.

## Boot pertama setelah flash

- Boot pertama setelah `clean all` butuh **5 sampai 10 menit** di logo MIUI. Ini normal karena partisi `userdata` baru dibentuk dan aplikasi sistem disiapkan dari nol.
- Jangan panik dan jangan langsung flash ulang hanya karena logo lama muncul. Cabut kabel dan biarkan HP menyelesaikan boot pertama.
- Setelah masuk menu, lakukan setup awal seperti HP baru: pilih bahasa, hubungkan Wi-Fi bila perlu, masuk akun Google dan akun Xiaomi bila dipakai.
- Bila logo berulang lebih dari 20 menit padahal kabel sudah dicabut, masuk lagi ke fastboot (mati total, lalu Volume Down + Power) dan ulangi `clean all` dengan kabel serta port USB yang stabil. **Jangan memilih lock** sebagai cara perbaikan.

## Bila ada masalah

**`refresh` tidak menemukan HP**

- Driver fastboot belum terpasang benar. Buka Device Manager, cari `Android Bootloader Interface`. Bila tidak ada atau bertanda kuning, pasang ulang driver ADB/fastboot lalu restart PC.
- Kabel USB-C hanya untuk charge. Ganti kabel data bawaan HP.
- Port USB lemah atau lewat hub. Pindah ke port belakang PC.
- Urutan salah: masuk fastboot dulu, colok kabel, baru klik `refresh`.

**Error *mismatch* atau product tidak cocok**

- Folder yang dipilih salah versi atau salah perangkat. Paket ini hanya untuk `camellia`/`camellian`. Script memeriksa product dan akan berhenti bila tidak cocok; itu pengaman, jangan dipaksa.

**Berhenti lama di flash `super`**

- Normal untuk `super.img` sebesar 4,83 GB. Tunggu sampai MiFlash benar-benar selesai atau muncul error tertulis. Jangan cabut kabel hanya karena progress diam beberapa menit.

**Error saat menulis `userdata`**

- Pada `clean all` v4, `userdata` di-erase bukan ditulis, jadi error *writing userdata* lama seharusnya tidak muncul. Bila MiFlash 2020 tetap melaporkan langkah `userdata` gagal, baca pesan langkah persisnya di log MiFlash, cabut kabel, masuk fastboot lagi, refresh, lalu ulangi `clean all`. Catat nama langkah yang gagal sebagai bahan laporan, jangan lanjut ke lock.

**HP tetap di fastboot setelah flash selesai**

- Cabut USB-C, tahan Power 10 detik. HP akan boot normal.
- Bila kembali ke fastboot terus-menerus, ulangi flash `clean all`.

**Windows menolak driver**

- Pasang driver yang datang dari installer MiFlash 2020 resmi dan jalankan sebagai administrator, lalu restart PC. Hindari driver dari sumber tidak jelas.

## Checklist cepat sebelum klik Flash

- [ ] Data penting sudah dibackup (`clean all` menghapus data HP)
- [ ] Baterai di atas 50 persen
- [ ] Folder dipilih adalah folder v4 dengan `flash_all.bat` di dalamnya
- [ ] Device Manager mengenali `Android Bootloader Interface`
- [ ] HP di layar fastboot, kabel USB-C data tercolok langsung ke PC
- [ ] MiFlash sudah menampilkan HP setelah klik `refresh`
- [ ] Opsi tercentang: `clean all` (**BUKAN** `clean all and lock`)
- [ ] Bootloader HP sudah unlocked dan akan tetap unlocked
- [ ] Siap menunggu flash `super.img` dan boot pertama 5 sampai 10 menit

Terkait: [Redmi Note 10 5G (camellian): Original & CLEAN v4](redmi-note-10-5g-camellian-firmware.md) · [Perbandingan CLEAN v4 vs Original](perbandingan-clean-v4-original.md) · [Xiaomi Flash Tool 20200314](xiaomi-flash-tool.md) · [Minimal ADB and Fastboot Tool](minimal-adb-fastboot.md).
