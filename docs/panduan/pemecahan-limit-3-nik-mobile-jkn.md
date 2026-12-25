# Pemecahan Limit 3 NIK Mobile JKN: Reset Pabrik dan Flash Ulang

Disusun 25 Desember 2026 dari hasil uji coba langsung di RSU Budi Asta pada **Redmi Note 4X** dan **Redmi Note 10 5G**, sebagai lanjutan dari [Notifikasi gagal login Mobile JKN (batas 3 NIK per HP)](notifikasi-gagal-3-nik-mobile-jkn.md).

**Ringkasan satu kalimat:** Karena ikatan perangkat tersimpan di server BPJS, logout atau hapus aplikasi tidak cukup; **reset pabrik** sudah terbukti memutus ikatan itu (uji coba lebih dari 30 pasien pada Redmi Note 4X), dan **flash ulang** berhasil mengembalikan HP Redmi Note 10 5G yang terkena limit ke akun pemiliknya, dengan catatan flash hanya untuk teknisi IT.

## Kenapa solusi ini bisa berhasil

Hasil pengamatan lapangan: saat aplikasi Mobile JKN dipasang dan dipakai login, aplikasi membaca **identitas perangkat** (IMEI, MAC, dan identitas lain) lalu server BPJS mencatat ikatan perangkat itu ke NIK yang login. Batas tiga NIK dihitung dari **catatan di server**, bukan dari akun yang sedang tampil di layar. Itulah sebabnya:

- **Logout biasa tidak cukup.** Keluar dari akun hanya mengakhiri sesi di aplikasi; catatan perangkat di server tetap ada.
- **Hapus aplikasi lalu pasang lagi tetap gagal.** Identitas perangkat yang dikirim ke server tidak berubah, jadi BPJS tetap mengenali HP yang sama.
- **Reset pabrik dan flash ulang berhasil.** Keduanya mengembalikan HP ke kondisi seperti baru: menghapus data aplikasi, Android ID, token/ID instalasi, dan akun Google/Play yang dipakai saat pertama kali login, serta menyegarkan identitas perangkat tingkat sistem yang dibaca aplikasi. Server BPJS lalu membaca perangkat sebagai **perangkat baru**, sehingga kuota 3 NIK kembali kosong.

!!! note "Batas penjelasan"
    IMEI fisik tetap sama sebelum dan sesudah reset pabrik atau flash. Yang paling mungkin berubah adalah identitas perangkat tingkat sistem/aplikasi (Android ID, ID instalasi/token, dan akun Play yang dipakai saat login pertama), bukan nomor IMEI itu sendiri. BPJS belum mempublikasikan rumus deteksi perangkatnya secara resmi, jadi penjelasan ini ditarik dari hasil uji coba yang berhasil berulang, bukan dari dokumentasi resmi BPJS.

```mermaid
flowchart LR
  A["HP terkena limit 3 NIK"] --> B{"Bisa reset pabrik?"}
  B -- "Ya" --> C["Cadangkan data, lalu reset pabrik<br/>â†’ login Play â†’ instal & login JKN"]
  B -- "Tidak / butuh teknisi" --> D["Flash ulang dengan firmware cocok<br/>MiFlash 2020, clean all"]
  C --> E["Server BPJS membaca perangkat baru<br/>kuota 3 NIK kembali"]
  D --> E
  B -- "Data tidak boleh hilang" --> F["Hubungi Care Center 165<br/>dengan kode referensi pop-up"]
```

## Solusi 1: Reset pabrik (paling mudah, sudah diuji)

**Hasil uji pada Redmi Note 4X:** setelah reset pabrik penuh, HP tersebut berhasil dipakai login **lebih dari 30 pasien berbeda** di RSU Budi Asta sebelum akhirnya terkena limit lagi. Saat limit muncul kembali, cukup **reset pabrik lagi** lalu ulangi dari awal.

**Langkah:**
1. **Cadangkan dulu** foto, kontak, WhatsApp, dan data lain yang penting. Reset pabrik menghapus semua isi HP, termasuk aplikasi dan akun yang tersimpan.
2. Buka `Setelan > Tentang ponsel > Reset pabrik` (atau *Hapus semua data*), lalu konfirmasi. Tunggu sampai HP menyala di **menu awal** seperti baru beli.
3. Di menu awal, **login ke Play Store** (pada uji coba dipakai akun Google lain), lalu instal **Mobile JKN** resmi dari Play Store.
4. Buka aplikasi dan login akun yang hendak dipakai. Bila sebelumnya terkena batas 3 NIK, ikatan lama sudah terputus sehingga login bisa berlangsung.
5. **Setelah selesai membantu pasien, logout** dari akun tersebut sebelum login pasien berikutnya. Bila sudah terkena limit lagi, ulangi dari langkah 1.

**Aturan main saat meminjamkan HP untuk bantuan pasien di RSU Budi Asta:**
- Hanya dilakukan **atas persetujuan pasien**, misalnya saat pasien tidak punya HP, lupa membawa HP, atau belum bisa mendaftar JKN sendiri.
- **Pasien sendiri yang memberikan user/password dan kode OTP** untuk akunnya; petugas tidak menebak, tidak menyimpan, tidak mencatat, dan tidak membagikan kredensial itu ke pihak lain.
- Setelah pendaftaran/login selesai, **langsung logout**, lalu HP siap dipakai untuk pasien berikutnya dengan persetujuan baru.
- **Jangan pernah menulis NIK, nomor kartu BPJS, password, PIN, atau OTP pasien** ke catatan, chat, maupun dokumentasi publik.

## Solusi 2: Flash ulang HP (khusus teknisi IT)

**Hasil uji pada Redmi Note 10 5G:** HP yang terkena limit akun pasien, setelah di-flash ulang memakai panduan [Cara flash CLEAN v4 dengan MiFlash 2020 (lengkap)](../lainnya/cara-flash-clean-v4-miflash2020.md), **berhasil login kembali ke akun Mobile JKN pribadi pemiliknya (100% berhasil pada kasus ini)**.

Kapan dipakai:
- Reset pabrik dari menu HP tidak bisa dilakukan (misalnya sistem bermasalah atau sudah terlalu lama).
- Teknisi sedang menyiapkan ulang HP yang akan dipakai lagi untuk keperluan JKN.

Yang perlu disiapkan: firmware yang **benar-benar cocok dengan tipe HP**, driver [Minimal ADB and Fastboot Tool](../lainnya/minimal-adb-fastboot.md), [Xiaomi Flash Tool 2020](../lainnya/xiaomi-flash-tool.md), dan panduan lengkap [Redmi Note 10 5G (camellian): Original & CLEAN v4](../lainnya/redmi-note-10-5g-camellian-firmware.md). Pilih **`clean all`**, bukan `clean all and lock` kecuali teknisi yakin dengan status bootloader dan firmware.

!!! danger "Hanya untuk teknisi, bukan pemula"
    Flash ulang menghapus seluruh isi HP dan berisiko merusak perangkat bila firmware salah, kabel putus, atau langkah terlewat. Cadangkan data dulu, cek tipe HP dan kecocokan firmware, lalu ikuti panduan flash langkah demi langkah. Kalau ragu, pakai **Solusi 1: reset pabrik** atau hubungi **Care Center 165**.

## Perbandingan solusi

| Aspek | Logout / hapus aplikasi | Reset pabrik | Flash ulang | Hubungi 165 |
|---|---|---|---|---|
| Memutus ikatan 3 NIK di uji lapangan | â€” | âœ“ | âœ“ | âœ“ (lewat petugas) |
| Tanpa menghapus semua data HP | âœ“ | â€” | â€” | âœ“ |
| Bisa dilakukan pemula | âœ“ | âœ“ | â€” | âœ“ |
| Butuh firmware & alat khusus | â€” | â€” | âœ“ | â€” |
| Cocok bila HP tidak bisa masuk menu | â€” | â€” | âœ“ | âœ“ |

## Alur pilih solusi

1. **Coba logout dulu** bila belum pernah mencoba, atau **hubungi 165** bila ingin penjelasan resmi dan kode referensi pop-up masih tersimpan.
2. **Kalau sudah terbukti tetap diblokir** (seperti hasil uji di sini), lakukan **reset pabrik** setelah mencadangkan data. Ini solusi paling mudah dan aman untuk pemula.
3. **Kalau reset pabrik tidak bisa dilakukan** atau HP perlu disiapkan ulang total, lakukan **flash ulang** hanya bila Anda teknisi IT yang paham prosedurnya.

## Checklist sebelum dan sesudah

- [ ] Data penting sudah dicadangkan sebelum reset pabrik atau flash
- [ ] Tipe HP dan firmware sudah cocok bila memilih flash ulang
- [ ] Persetujuan pasien sudah didapat bila HP dipakai membantu pasien
- [ ] Kredensial pasien tidak dicatat, tidak disimpan, dan tidak dibagikan
- [ ] Akun sebelumnya sudah di-logout sebelum akun berikutnya login
- [ ] Setelah selesai, akun pemilik HP sendiri sudah bisa login kembali

## Tautan terkait

- [Notifikasi gagal login Mobile JKN (batas 3 NIK per HP)](notifikasi-gagal-3-nik-mobile-jkn.md) untuk teks pop-up, sumber laporan, dan prosedur awal lewat 165.
- [Panduan daftar Mobile JKN](daftar-mobile-jkn.md) untuk aturan nomor HP, OTP, dan iuran.
- [Cara flash CLEAN v4 dengan MiFlash 2020 (lengkap)](../lainnya/cara-flash-clean-v4-miflash2020.md) untuk langkah flash yang dipakai pada Redmi Note 10 5G.
- [Redmi Note 10 5G (camellian): Original & CLEAN v4](../lainnya/redmi-note-10-5g-camellian-firmware.md) untuk unduhan firmware, pembandingan, dan tautan alat flash.
