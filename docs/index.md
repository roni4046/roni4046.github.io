# Docs IT Roni

Dokumentasi ini berawal dari catatan pribadi hasil uji coba dan pengalaman kerja saya di lapangan, bukan dari materi resmi vendor. Mulanya untuk menyimpan langkah penanganan SIMRS Khanza, lalu berkembang jadi arsip pengetahuan dari berbagai pekerjaan yang saya jalani: jaringan dan MikroTik, server Ubuntu dan MariaDB, VPS, integrasi layanan BPJS dan RME SATUSEHAT, service komputer, mengajar teknik komputer, serta dasar Python dan analisis data.

Saya menulis apa yang benar-benar saya coba dan perbaiki, termasuk jalan buntu yang sempat ditemui, supaya bisa dibuka lagi saat menghadapi kasus serupa. SIMRS Khanza tetap jadi bagian besar di sini, tetapi bukan satu-satunya; topik lain akan terus saya tambahkan seiring pekerjaan dan riset berikutnya. Riwayat lengkapnya ada di [Profil & CV Roni Saputra](profil.md).

!!! warning "Jangan tulis data pasien di sini"
    Situs ini **publik**. Jangan pernah memasukkan data pasien, NIK, nomor BPJS, kata sandi, token, alamat IP sensitif, atau nama petugas tanpa izin. Gunakan contoh nama seperti `User A` atau `RS Contoh`.

## Mulai dari mana

| Kebutuhan | Buka |
|---|---|
| Lihat profil & CV penulis | [Profil Roni Saputra](profil.md) |
| Pasang SIMRS Khanza dari awal | [Panduan pemasangan](pemasangan/index.md) |
| Download & install Ubuntu Server dari ISO sampai reboot | [Panduan Ubuntu Server 26.04.1 LTS](pemasangan/ubuntu-server-download-install.md) |
| Baru pakai dokumentasi ini | [Cara pakai](panduan/cara-pakai.md) |
| Ada gangguan sekarang | [Alur penanganan](panduan/alur-support.md) dan [format laporan](panduan/standar-laporan.md) |
| Mau mencari kasus yang pernah terjadi | [Daftar kasus](pemecahan-masalah/index.md) |
| Mau menambah catatan baru | [Template kasus](pemecahan-masalah/template-kasus.md) |
| Mau update database ke versi baru | [Tutorial update database](tutorial/update-database.md) |
| Mau update folder webapps | [Tutorial update webapps](tutorial/update-webapps.md) |
| Mau build ulang aplikasi dengan bantuan AI | [Tutorial Copilot Agent](tutorial/rebuild-dengan-copilot.md) |
| Mau mengisi kunci bridging di `database.xml` | [Panduan database.xml & bridging](tutorial/database-xml.md) |
| Mau urus akses & validasi BPJS | [Akses dev & Trustmark](informasi/akses-server-development.md), [Akun Trustmark](informasi/pendaftaran-akun-trustmark.md), [FRISTA](informasi/frista.md), [Fingerprint](informasi/fingerprint.md), [Pakta integritas](informasi/pakta-integritas.md) |
| Mau unduh aplikasi, daftar akun Mobile JKN, atau urus nomor HP/OTP | [Panduan daftar Mobile JKN](panduan/daftar-mobile-jkn.md) |
| Muncul notifikasi "perangkat sudah dipakai lebih dari 3 NIK" | [Notifikasi gagal login Mobile JKN](panduan/notifikasi-gagal-3-nik-mobile-jkn.md), [Pemecahan limit 3 NIK (reset pabrik & flash)](panduan/pemecahan-limit-3-nik-mobile-jkn.md) |
| Mau pasang atau cek bridging Mobile JKN | [Bridging antrean online](panduan/bridging-antrean-mobile-jkn.md), [database.xml & bridging](tutorial/database-xml.md) |
| Mau cek kerja service antrean, Task ID, atau beda JAR lama vs GitHub | [Analisis KhanzaHMSServiceMobileJKN](panduan/analisis-khanzahmsservicemobilejkn.md) |
| Mau pantau antrean Mobile JKN | [Enam menu JKN](panduan/menu-jkn-mobile.md), [aturan Task ID 1-7](panduan/task-id-mobile-jkn.md), [referensi pendaftaran](panduan/referensi-pendaftaran-jkn.md), [antrean per tanggal](panduan/antrean-per-tanggal-jkn.md), [batal pendaftaran](panduan/batal-pendaftaran-jkn.md) |
| Mau cek delapan indikator kepatuhan RS | [Dashboard kepatuhan SIPATUH](panduan/sipatuh-kepatuhan.md) |
| Mau pasang JDK 15 & JDK 25 untuk jalankan SIMRS lama dan baru bergantian | [Instalasi JDK 15 & JDK 25](panduan/instalasi-jdk-15-jdk-25-simrs-khanza.md) |
| Mau cek rutin harian | [Checklist harian](checklist/harian.md) |
| Mau lihat hasil monitoring akreditasi RME RS Budi Asta cepat, tanpa buka Google Sheet | [Monitoring Akreditasi RME](monitoring/) |

## Membuat SEP: pilih sesuai kasus

Sepuluh kasus SEP dibedakan dari tiga hal: **asal rujukan** (faskes 1 atau faskes 2), **jenis pelayanan** (rawat inap atau rawat jalan), dan **tujuan kunjungan** (normal, kontrol, atau prosedur). Tiap halaman memuat tangkapan layar asli beserta anotasi panah dari sumber.

| Kasus | Alasan memilih | Buka |
|---|---|---|
| Rawat inap asal IGD | Pasien dirawat, rujukan dari IGD | [SEP ranap asal IGD](sep/sep-ranap-asal-igd.md) |
| Rawat inap asal poli | Pasien dirawat, rujukan dari poli | [SEP ranap asal poli](sep/sep-ranap-asal-poli.md) |
| Ralan IGD | Pasien pulang setelah pelayanan gawat darurat | [SEP ralan IGD](sep/sep-ralan-igd.md) |
| Ralan post ranap | Kontrol setelah pasien pulang dari bangsal | [SEP ralan post ranap](sep/sep-ralan-post-ranap.md) |
| Rujukan PPK 1 | Rujukan dari puskesmas/klinik | [SEP ralan PPK 1](sep/sep-ralan-rujukan-ppk1.md) |
| Internal rehab medik | Rujukan ke poli Rehabilitasi Medik | [SEP rehab medik](sep/sep-ralan-internal-rehab-medik.md) |
| Ralan kontrol | Ada SKDP/SKOP kontrol | [SEP ralan kontrol](sep/sep-ralan-kontrol.md) |
| Kontrol HD | HD rutin dari faskes pertama | [SEP kontrol HD](sep/sep-kontrol-hd.md) |
| Rujukan faskes 2 | Rujukan dari rumah sakit lain | [SEP ralan faskes 2](sep/sep-ralan-faskes-2.md) |
| Ralan HD faskes 2 | HD rutin dengan rujukan dari RS lain | [SEP ralan HD faskes 2](sep/sep-ralan-hd-faskes-2.md) |

```mermaid
flowchart TD
    A[Pasien datang] --> B{Dirawat?}
    B -- Ya --> C{Dari mana?}
    C -- IGD --> D[SEP ranap asal IGD]
    C -- Poli --> E[SEP ranap asal poli]
    B -- Tidak --> F{Asal rujukan?}
    F -- Faskes 1 --> G{Kontrol atau HD?}
    G -- Kontrol --> H[SEP ralan kontrol]
    G -- HD --> I[SEP kontrol HD]
    G -- Rehab medik --> J[SEP rehab medik]
    G -- Rujukan biasa --> K[SEP ralan PPK 1]
    F -- Faskes 2 --> L{Kontrol HD?}
    L -- Ya --> M[SEP ralan HD faskes 2]
    L -- Tidak --> N[SEP ralan faskes 2]
```

## Cara kerja singkat

```mermaid
flowchart LR
    A[Laporan masuk] --> B[Catat gejala]
    B --> C[Cek dampak]
    C --> D{Cek kasus lama}
    D -- Ada --> E[Ikuti langkah]
    D -- Tidak ada --> F[Diagnosa]
    E --> G[Verifikasi]
    F --> G
    G --> H[Tulis catatan baru]
```

## Prinsip dokumentasi

1. **Satu gangguan, satu halaman.** Mudah dicari nanti.
2. **Tulis versi sistem dan tanggal kejadian.** Tanpa itu, catatan cepat usang.
3. **Tulis langkah yang benar-benar dijalankan**, bukan teori.
4. **Sembunyikan rahasia.** Ganti nilai sensitif dengan `<diisi saat kejadian>`.

Sumber resmi SIMRS Khanza ada di [halaman tautan](referensi/tautan.md).
