# Akses Server Development dan Trustmark BPJS Kesehatan

Panduan mengajukan akses ke server pengujian (*development*) dan katalog Trustmark BPJS Kesehatan. Formulir ini wajib dikirim sebelum kredensial uji coba (*Consumer ID Tester*) dan hak akses server development dibuka untuk SIMRS, SIMKlinik, VClaim, PCare, Antrean Online, Apotek, dan sejenisnya.

!!! note "Sumber halaman"
    Disalin dari [RADAR TIREG 7: Akses Server Development dan Trustmark](https://radar.tireg7.net/informasi/akses-server-development-dan-trustmark), terakhir diperbarui di sumber pada **25 November 2026**. Cek kembali tautan dan ketentuan di sumber bila ada perubahan.

## Alur singkat

```mermaid
flowchart LR
    A[Unduh & isi form pakai kop faskes] --> B[Tanda tangan + stempel, tanpa materai]
    B --> C[Scan ke PDF, kirim via PIC BPJS cabang]
    C --> D[IP Publik masuk whitelist firewall BPJS]
    D --> E[Uji koneksi ke server dev & Trustmark]
```

## Formulir pengajuan resmi

Unduh [Form_Pengajuan_Akses_Bridging_SIM.docx](https://bpjskesehatano365-my.sharepoint.com/:w:/g/personal/herdiyanto_setiyawan_bpjs-kesehatan_go_id/IQDQOLQinApiQY2wfXWrczQwAWM0iTMSLhrE_0_NXqf9TE4).

## 1. Petunjuk penting pengisian formulir

- **Wajib pakai kop faskes.** Cetak pada lembar berkop surat resmi fasilitas kesehatan pemohon.
- **Wajib stempel faskes.** Setelah ditandatangani Pimpinan/Kepala Faskes, bubuhi stempel resmi.
- **Tidak perlu materai.** Cukup tanda tangan dan stempel.

## 2. Rincian isian formulir

### A. Bagian fasilitas kesehatan (wajib diisi)

| Isian | Keterangan |
| :--- | :--- |
| Nama faskes | Nama resmi sesuai perjanjian kerja sama (PKS) |
| Kode PPK | Kode faskes terdaftar di BPJS, misalnya `0123R001` untuk RS atau `0123B001` untuk Klinik/FKTP |
| Tipe fasilitas | Puskesmas, Klinik, Rumah Sakit, atau Lainnya |
| IP Publik Utama | IP statis faskes untuk *IP Whitelist* firewall server BPJS |
| IP Publik Backup | Opsional, untuk koneksi redundan |

### B. Bagian vendor / system integrator (wajib jika ada)

- Nama Vendor / SI dan nama aplikasi/sistem yang dipakai.
- IP Publik Dev Vendor dan IP Publik Dev Backup Vendor (opsional).

### C. Lembar pernyataan dan komitmen

Berisi komitmen menjaga kerahasiaan data medis peserta dan tata cara penggunaan bridging. Ditandatangani oleh:

- Pemohon / Kepala Faskes: tanda tangan, nama jelas, tanggal, stempel faskes.
- Vendor / System Integrator, bila ada.

## 3. Alur pengiriman dokumen

1. Cetak formulir memakai kop faskes, isi lengkap, tanda tangani, dan stempel.
2. Pindai (*scan*) menjadi **PDF** yang jelas.
3. Kirim ke PIC BPJS Kesehatan Kantor Cabang setempat dengan format pesan telegram berikut:

```text
Nama Fasilitas Kesehatan:
Kode PPK:
Tipe Fasilitas: Puskesmas / Klinik / Rumah Sakit / Lainnya:
IP Publik Utama:
IP Publik Backup (Opsional):
Nama Vendor/SI:
Nama Aplikasi/Sistem:
IP Publik Dev Vendor:
IP Publik Dev Backup Vendor:
```

## 4. Dampak bila formulir tidak dikirim

Tanpa pengajuan dan persetujuan resmi, IP publik faskes/vendor tidak masuk whitelist, sehingga koneksi ke server dev ditolak (*connection refused / timeout*) dan **semua layanan di bawah tidak bisa diakses**:

| Layanan | Alamat |
| :--- | :--- |
| Server API Development BPJS | [https://apijkn-dev.bpjs-kesehatan.go.id/](https://apijkn-dev.bpjs-kesehatan.go.id/) (VClaim, PCare, Antrean Faskes, Farmasi/Apotek, I-Care, dll.) |
| Katalog & pengujian Trustmark | [https://dvlp.bpjs-kesehatan.go.id:8888/trust-mark](https://dvlp.bpjs-kesehatan.go.id:8888/trust-mark) |

## 5. Pengecekan mandiri IP Publik Outbound

Bila formulir sudah diproses tapi koneksi masih gagal, cek alamat **IP Publik Outbound** yang benar-benar dipakai.

### A. Penyebab umum gagal konek

1. **IP publik dinamis.** Berubah setelah modem/router restart atau masa sewa IP habis, jadi tidak sama lagi dengan IP yang terdaftar.
2. **Multi-WAN / Multi-ISP.** Trafik keluar lewat jalur ISP cadangan yang belum didaftarkan.
3. **Jalur berbeda.** Server SIMRS dan laptop tim IT memakai koneksi berbeda, sehingga IP publiknya tidak sama.

### B. Titik pengecekan

| Kebutuhan akses | Cek dari mana |
| :--- | :--- |
| Katalog web service & portal Trustmark | Laptop/PC lokal tim IT yang membuka portal lewat browser |
| Web service / API bridging SIMRS | Langsung dari Server SIMRS / Server Backend yang mengirim request, bukan laptop pribadi |

### C. Cara cek IP publik

Lewat browser: [ifconfig.me](https://ifconfig.me), [ipinfo.io](https://ipinfo.io), [icanhazip.com](https://icanhazip.com), [myip.com](https://myip.com), atau [whatismyipaddress.com](https://whatismyipaddress.com).

Lewat terminal server:

```bash
curl ifconfig.me
curl icanhazip.com
curl ipinfo.io/ip
```

PowerShell di server Windows:

```powershell
(Invoke-WebRequest -Uri "https://icanhazip.com").Content.Trim()
```

### D. Tindak lanjut hasil pengecekan

- **IP dinamis:** minta ISP berlangganan IP statis. Bila belum bisa, ajukan pembaruan IP ke BPJS setiap kali berubah.
- **Multi-ISP:** minta administrator jaringan membuat aturan *policy-based routing / static route* agar trafik ke `apijkn-dev.bpjs-kesehatan.go.id` dan `dvlp.bpjs-kesehatan.go.id` keluar lewat IP yang sudah terdaftar.
- **IP laptop beda dengan server:** daftarkan IP laptop sebagai IP Publik Backup, atau sambungkan laptop ke jaringan/VPN internal yang sama dengan server SIMRS.

### E. Uji konektivitas langsung

- **Browser:** buka kedua tautan di bagian 4. Bila halaman login atau respon XML/JSON muncul, whitelist sudah aktif.
- **Terminal Server SIMRS:**

```bash
curl -v https://apijkn-dev.bpjs-kesehatan.go.id/
curl -v https://dvlp.bpjs-kesehatan.go.id:8888/trust-mark
```

- **Indikator:** HTTP status atau TLS/SSL handshake sukses berarti diizinkan; *connection timed out* atau *connection refused* berarti trafik belum lolos whitelist atau routing outbound belum sesuai.

Terkait: [Pendaftaran akun Trustmark](pendaftaran-akun-trustmark.md) dan [panduan database.xml](../tutorial/database-xml.md).
