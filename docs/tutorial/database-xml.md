# Panduan lengkap `setting/database.xml` & bridging SIMRS Khanza

Halaman ini merangkum seluruh grup pengaturan **bridging** di satu file, `setting/database.xml`, sekaligus aturan mana yang wajib dienkripsi dan mana yang ditulis apa adanya. Hasilnya: Anda bisa mengisi file itu sekali, lalu memastikan VClaim, SATUSEHAT, lab, dan bank benar-benar tersambung tanpa menebak tag.

!!! warning "File ini berisi rahasia"
    `setting/database.xml` yang sudah terisi kunci asli **jangan** dimasukkan ke Git, dibagikan ke chat, atau ditempel ke halaman publik ini. Semua nilai di bawah adalah contoh. Yang boleh didokumentasikan hanya nama tag dan pola formatnya.

## 1. Apa itu bridging dan kenapa lewat `database.xml`

**Bridging** adalah jembatan otomatis agar SIMRS Khanza bertukar data langsung dengan sistem luar: BPJS, Kemenkes, lab, radiologi, dan bank. Semua alamat serta kunci aksesnya dikumpulkan di satu file, `setting/database.xml`. Ada pembeda penting: sebagian nilai wajib dienkripsi dengan `EnkripsiAES`, sedangkan alamat `URL` dan kode wilayah ditulis polos.

```mermaid
flowchart LR
    KH["SIMRS Khanza Client\n(baca setting/database.xml)"] -->|"Decrypt EnkripsiAES\n(hanya key & password)"| BRIDGE["Modul Bridging"]
    BRIDGE -->|"VClaim, Mobile JKN, Aplicare,\nApotek, i-Care, PCare"| BPJS["Server BPJS Kesehatan"]
    BRIDGE -->|"FHIR, Auth, RME, SISRUTE,\nSIRS, SITB"| KEM["Server Kemenkes\n(SATUSEHAT & Pelaporan)"]
    BRIDGE -->|"Cek NIK / Asuransi"| DUK["Dukcapil & Inhealth"]
    BRIDGE -->|"LIS, PACS, TTE, Bank"| LAB["Alat Lab/Radiologi,\nE-Sign/Sertisign & SFTP"]
```

## 2. Peta lengkap grup bridging di `database.xml`

Tabel ini berasal dari pemeriksaan langsung terhadap `setting/database.xml` dan `src/fungsi/koneksiDB.java` di repositori `mas-elkhanza/SIMRS-Khanza`. Kolom tengah menunjukkan tag kunci, dua kolom terakhir memisahkan mana yang dienkripsi dan mana yang polos.

| Grup Bridging | Tag XML Utama | Wajib Enkripsi (`EnkripsiAES`) | Tulis Teks Polos (Tanpa Enkripsi) |
| :--- | :--- | :--- | :--- |
| **BPJS VClaim (RS)** | `URLAPIBPJS`, `CONSIDAPIBPJS`, `SECRETKEYAPIBPJS`, `USERKEYAPIBPJS` | `CONSID*`, `SECRETKEY*`, `USERKEY*` | `URLAPIBPJS`, `DIAGNOSARUJUKANMASUKAPIBPJS`, `JADIKANBOOKINGSURATKONTROL*` |
| **BPJS Aplicare (Kamar)** | `URLAPIAPLICARE`, `CONSIDAPIAPLICARE`, `SECRETKEYAPIAPLICARE`, `USERKEYAPIAPLICARE` | `CONSID*`, `SECRETKEY*`, `USERKEY*` | `URLAPIAPLICARE` |
| **BPJS Mobile JKN (RS)** | `URLAPIMOBILEJKN`, `CONSIDAPIMOBILEJKN`, `SECRETKEYAPIMOBILEJKN`, `USERKEYAPIMOBILEJKN` | `CONSID*`, `SECRETKEY*`, `USERKEY*` | `URLAPIMOBILEJKN`, `ADDANTRIANAPIMOBILEJKN` |
| **BPJS Apotek Online** | `URLAPIAPOTEKBPJS`, `CONSIDAPIAPOTEKBPJS`, `SECRETKEYAPIAPOTEKBPJS`, `USERKEYAPIAPOTEKBPJS`, `KODEPPKAPOTEKBPJS` | `CONSID*`, `SECRETKEY*`, `USERKEY*`, `KODEPPKAPOTEKBPJS` | `URLAPIAPOTEKBPJS`, `JADIKANPIUTANGAPOTEKBPJS`, `AKTIFKANRESEPITERDOKTER` |
| **BPJS i-Care & SmartClaim** | `URLAPIICARE`, `URLAPISMARTCLAIM`, plus masing-masing `CONSID*`, `SECRETKEY*`, `USERKEY*` | `CONSID*`, `SECRETKEY*`, `USERKEY*` | `URLAPIICARE`, `URLAPISMARTCLAIM` |
| **BPJS PCare & JKN FKTP** | `URLAPIPCARE`, `URLMOBILEJKNFKTP`, `USERPCARE`, `PASSPCARE`, `USERMOBILEJKNFKTP`, `PASSMOBILEJKNFKTP` | `CONSID*`, `SECRETKEY*`, `USERKEY*`, `USER*`, `PASS*` | `URLAPIPCARE`, `URLMOBILEJKNFKTP`, `ADDANTRIANAPIMOBILEJKNFKTP`, `DIVREGPCARE`, `KACABPCARE` |
| **SATUSEHAT Kemenkes** | `URLAUTHSATUSEHAT`, `URLFHIRSATUSEHAT`, `URLRMESATUSEHAT`, `URLAPPLINKSATUSEHAT`, `IDSATUSEHAT`, `CLIENTIDSATUSEHAT`, `SECRETKEYSATUSEHAT` | `IDSATUSEHAT`, `CLIENTIDSATUSEHAT`, `SECRETKEYSATUSEHAT` | Semua `URL*SATUSEHAT`, `IDORGBPJSSATUSEHAT`, `KELURAHAN/KECAMATAN/KABUPATEN/PROPINSI/KODEPOSSATUSEHAT` |
| **SISRUTE, SIRS, SITB, Corona** | `URLAPISISRUTE`, `URLAPISIRS`, `URLAPISITT`, `URLAPICORONA` + `ID*` & `PASS*` | `IDSISRUTE`, `PASSSISRUTE`, `IDSIRS`, `PASSSIRS`, `IDSITT`, `PASSSITT`, `IDCORONA`, `PASSCORONA` | Semua `URL*`, `KABUPATENSITT` |
| **Dukcapil (Nasional & DKI)** | `URLDUKCAPIL`, `USERDUKCAPIL`, `PASSDUKCAPIL`, `URLDUKCAPILJAKARTA` | `USERDUKCAPIL`, `PASSDUKCAPIL`, `USERDUKCAPILJAKARTA`, `PASSDUKCAPILJAKARTA` | `URLDUKCAPIL*`, `IPUSERDUKCAPIL`, `VAR1DUKCAPILJAKARTA`, `VAR2DUKCAPILJAKARTA` |
| **Inhealth** | `URLAPIINHEALTH`, `TOKENINHEALTH` | `TOKENINHEALTH` | `URLAPIINHEALTH` |
| **LIS Lab & PACS Radiologi** | `WSLICA`, `MEDQLAB`, `SOFTMEDIX`, `SYSMEX`, `ELIMS`, `SMARTLAB`, `VANSLAB`, `SLIMS`, `FUJI`, `CARESTREAM`, `ORTHANC` | `KEY*`, `CONSID*`, `SECRETKEY*`, `USER*`, `PAS*`, `PASS*`, `HOST*`, `DATABASE*`, `PORT*` (termasuk `PORTORTHANC`) | `HOSTWSLICA`, `URLAPIMEDQLAB`, `URLAPISOFTMEDIX`, `URLCARESTREAM`, `URLORTHANC` |
| **TTE (E-Sign / Sertisign)** | `URLAPIESIGN`, `SFTPFILEESIGN*`, `URLAPISERTISIGN`, `APIKEYSERTISIGN` | `USERNAMEAPIESIGN`, `PASSAPIESIGN`, `SFTPFILEESIGN*`, `APIKEYSERTISIGN` | `URLAPIESIGN`, `URLAKSESFILEESIGN`, `URLAPISERTISIGN`, `URLDOKUMENSERTISIGN` |
| **Bank Mandiri & Parkir** | `SFTPMANDIRI*`, `HOSTDUTAPARKING`..`PASDUTAPARKING` | Seluruh tag `SFTPMANDIRI*` & `*DUTAPARKING` | Tidak ada (semua dienkripsi) |

!!! warning "Jebakan paling sering: URL masih development"
    Di repositori bawaan GitHub, `URL` masih berisi alamat uji coba/pengembang, seperti `-dev`, `dvlp`, `tanyabpjs`, `tanyakemkes`, atau `api-stag`. Saat naik ke layanan asli (**Production**), ganti **seluruh** `URL` dengan alamat resmi production dari masing-masing penyedia. Menyalin URL development ke production adalah penyebab klasik bridging "tidak merespons" padahal kunci sudah benar.

## 3. Analisa aturan emas: dienkripsi atau polos?

Daripada menghafal ratusan tag, pakai pola ini lalu cek kembali ke tabel di atas:

| Dienkripsi dengan `EnkripsiAES` | Ditulis polos |
| :--- | :--- |
| Kredensial & kunci: `CONSID*`, `SECRETKEY*`, `USERKEY*`, `USER*`, `PASS*`/`PAS*`, `TOKEN*`, `APIKEY*`, `KEY*` | Alamat: semua `URL*` dan `HOSTWSLICA` |
| Identitas layanan: `IDSATUSEHAT`, `CLIENTIDSATUSEHAT`, `ID*`/`PASS*` milik SISRUTE, SIRS, SITB, Corona | Kode wilayah: `KELURAHAN*`, `KECAMATAN*`, `KABUPATEN*`, `PROPINSI*`, `KODEPOS*` |
| Koneksi lokal & SFTP: `HOST*`, `DATABASE*`, `PORT*`, `SFTPFILEESIGN*`, `SFTPMANDIRI*`, `*DUTAPARKING` | Sakelar & penanda: `DIAGNOSARUJUKANMASUKAPIBPJS`, `JADIKAN*`, `ADDANTRIAN*`, `AKTIFKAN*`, `DIVREGPCARE`, `KACABPCARE` |
| `IDSATUSEHAT` dan `KODEPPKAPOTEKBPJS` tetap dienkripsi meski bentuknya seperti kode | `IDORGBPJSSATUSEHAT`, `IPUSERDUKCAPIL`, `VAR1/VAR2DUKCAPILJAKARTA` |

!!! note "Pola bukan pengganti tabel"
    Ada pengecualian, misalnya `KODEPPKAPOTEKBPJS` dan `IDSATUSEHAT` ikut dienkripsi, sementara `HOSTWSLICA` justru polos. Selalu cek kolom **Wajib Enkripsi** di tabel sebelum menyimpan. Daftar tag bisa berbeda antarversi Khanza.

## 4. Cara mengisi key ke `setting/database.xml`

1. **Siapkan alat enkripsi bawaan.** Jalankan aplikasi kecil pengenkripsi teks dari paket Khanza, umumnya bernama `khanzapengekripsitext` / `KhanzaPengenkripsiTeks.jar`. Cara lengkapnya ada di [pemasangan sisi client](../pemasangan/client.md#enkripsi-teks-dengan-khanzapengenkripsiteksjar).
2. **Enkripsi kredensial.** Masukkan nilai asli (Cons ID, Secret Key, User Key, Client ID, kata sandi), klik **Generate**, lalu salin hasil acaknya, misalnya `l4nh5eVYrLAER/I2A4b3Tw==`.
3. **Tempel ke XML.** Buka `setting/database.xml` dengan Notepad++ atau VS Code, lalu isi tag yang sesuai. `URL` tetap polos, kredensial memakai hasil enkripsi:

    ```xml
    <entry key="URLAPIBPJS">https://apijkn.bpjs-kesehatan.go.id/vclaim-rest</entry>
    <entry key="CONSIDAPIBPJS">HASIL_ENKRIPSI_CONSID</entry>
    <entry key="SECRETKEYAPIBPJS">HASIL_ENKRIPSI_SECRETKEY</entry>
    <entry key="USERKEYAPIBPJS">HASIL_ENKRIPSI_USERKEY</entry>
    ```

4. **Restart aplikasi.** Simpan (`Ctrl+S`), tutup lalu buka ulang SIMRS Khanza, lalu uji lewat menu terkait, misalnya cek kepesertaan atau SEP di VClaim.

## 5. Cara mendapatkan key bridging resmi

### A. BPJS Kesehatan (VClaim, Mobile JKN, Aplicare, Apotek, i-Care, PCare)

1. **Surat permohonan resmi.** Buat surat ber-kop faskes yang ditandatangani Direktur/Pimpinan, ditujukan ke **Kepala Kantor Cabang BPJS Kesehatan** setempat, untuk meminta **ConsID, Secret Key, dan User Key**.
2. **Minta tahap uji coba dulu.** Ajukan kredensial **Development/UAT** lebih dulu dan uji di database salinan. Baru ajukan **Production** setelah lulus uji. Siapkan IP publik server jika diminta *whitelist*.
3. **Ambil kredensial.** Koordinasikan dengan **PIC / DAC BPJS** di kantor cabang. `User Key` biasanya diberikan bersamaan atau diaktifkan lewat portal stakeholder BPJS.

### B. SATUSEHAT (Kemenkes RI)

1. **Pastikan faskes terdaftar.** RS wajib terdaftar di **RS Online**; Klinik/Puskesmas/Lab di **DFO (Data Fasyankes Online)**; Praktik Mandiri di **Registrasi Fasyankes Kemenkes**.
2. **Perbarui data RME.** Login memakai **email resmi institusi**, lalu lengkapi menu pendaftaran sistem RME untuk mendapatkan **Organization ID** (`IDSATUSEHAT`).
3. **Ambil kunci di portal.** Masuk ke [SATUSEHAT Platform](https://satusehat.kemkes.go.id/platform), buka menu **Akses Kode API**, lalu salin `Organization ID`, `Client ID`, dan `Secret Key`. Mulai dari tab **Sandbox**, pindah ke **Production** setelah terverifikasi.
4. **Lengkapi mapping.** Isi kode wilayah faskes (`KELURAHANSATUSEHAT`, `KECAMATANSATUSEHAT`, `KABUPATENSATUSEHAT`, `PROPINSISATUSEHAT`, `KODEPOSSATUSEHAT`) dan cocokkan NIK dokter/petugas di SIMRS Khanza.

### C. Bridging lainnya

| Layanan | Dari mana kredensialnya |
| :--- | :--- |
| **SISRUTE, SIRS, SITB** | Ajukan akun API ke admin Dinas Kesehatan setempat atau portal resmi Kemenkes masing-masing layanan |
| **Dukcapil** | Perjanjian kerja sama akses NIK ke Disdukcapil daerah atau Kemendagri, termasuk mendaftarkan `IPUSERDUKCAPIL` |
| **LIS / PACS / Inhealth / Bank / TTE** | Minta langsung ke tim teknis vendor: Sysmex/Softmedix/MedQlab, Orthanc/Fuji, Mandiri Inhealth, atau penyedia TTE seperti Sertisign/BSrE |

## 6. Checklist keamanan & verifikasi

- [ ] File `setting/database.xml` yang berisi kunci asli masuk ke `.gitignore` dan tidak pernah di-commit ke repositori publik.
- [ ] Kredensial **Production** tidak dipakai saat uji di database tiruan (*staging*).
- [ ] Hak baca folder `setting/` dibatasi hanya untuk akun petugas yang berwenang.
- [ ] `AKTIFKANTRACKSQL` aktif untuk mencatat riwayat perubahan SQL di database.
- [ ] Semua `URL` sudah diganti dari alamat development ke alamat production resmi.
- [ ] Nilai sensitif tidak ditempel ke chat, tiket, atau halaman dokumentasi publik ini.
- [ ] Setiap perubahan diuji lewat menu terkait setelah aplikasi di-restart, bukan hanya disimpan.

## 7. Sumber & batas bukti

| Jenis | Keterangan |
| :--- | :--- |
| **Bukti dari Anda** | Teks sumber menyebut hasil pemeriksaan langsung terhadap `setting/database.xml` dan `src/fungsi/koneksiDB.java` di repositori `mas-elkhanza/SIMRS-Khanza`. Tabel di halaman ini mengikuti bukti tersebut apa adanya. |
| **Prosedur eksternal** | Cara mengajukan ConsID/Secret Key (BPJS) dan Organization ID/Client ID (SATUSEHAT) berasal dari uraian yang Anda berikan, bukan dari pengecekan langsung ke portal penyedia hari ini. |
| **Analisa & rekomendasi** | Ringkasan "aturan emas" di bagian 3 dan checklist di bagian 6 disusun dari pola pada tabel plus praktik keamanan kredensial. Cocokkan daftar tag dengan file `database.xml` di instalasi Anda sebelum dipakai, karena daftar bisa berubah antarversi. |

Terkait: [pemasangan sisi client](../pemasangan/client.md), [update folder webapps](update-webapps.md), dan [tautan resmi](../referensi/tautan.md).
