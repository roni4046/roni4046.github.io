# Flash HP Xiaomi dengan Xiaomi Flash Tool

Catatan pengetahuan saya tentang pemasangan firmware resmi (stock ROM) pada HP Xiaomi memakai **Xiaomi Flash Tool 20200314**, juga dikenal sebagai Mi Flash Tool 20200314. Alat ini berjalan di Windows secara portable, dipakai untuk mengembalikan HP ke pengaturan awal, memperbarui firmware, atau menangani gangguan perangkat lunak. Khusus untuk HP Xiaomi berchip Qualcomm.

**Sumber dan unduhan:** [xiaomi flashtoll](https://xiaomiflashtool.com/download/xiaomi-flash-tool-20200314/) (berkas `MiFlash20200314.zip`, 90,74 MB, Windows 32-bit dan 64-bit).

## Alur singkat

1. Unduh `MiFlash20200314.zip`, ekstrak, lalu buka `XiaoMiFlash.exe`. Tidak perlu dipasang seperti aplikasi biasa.
2. Masukkan HP ke mode Fastboot, lalu hubungkan ke komputer dengan kabel USB. Driver USB yang dibutuhkan (ADB, MTP/RNDIS, dan Qualcomm USB Serial) sudah ikut di dalam paket alat ini.
3. Muat folder firmware resmi yang sudah diekstrak ke dalam XiaoMiFlash.
4. Pilih mode sesuai kebutuhan sebelum menekan **Flash**:
    - `save user data`: memasang firmware tanpa menghapus data pengguna.
    - `clean all`: menghapus data pengguna, bootloader tetap terbuka.
    - `clean all and lock`: menghapus data sekaligus mengunci bootloader.
5. Klik tombol **Flash** dan tunggu sampai proses selesai. Jangan cabut kabel saat sedang berjalan.

## Yang perlu dijaga

- Firmware harus cocok persis dengan tipe HP; jangan memakai paket ROM untuk model lain.
- Cadangkan foto, kontak, dan data penting dulu, terutama bila memilih `clean all` atau `clean all and lock`.
- Unduh alat dan firmware hanya dari sumber yang dipercaya, dan jangan menuliskan nomor IMEI atau data pribadi HP ke catatan publik ini.
- Halaman unduhan di atas dikelola pihak ketiga, bukan situs resmi Xiaomi Corporation.

Terkait: [Minimal ADB and Fastboot Tool](minimal-adb-fastboot.md) bila komputer belum mendeteksi HP di mode Fastboot.
