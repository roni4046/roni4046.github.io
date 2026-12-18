# Panduan Pemasangan SIMRS Khanza

**SIMRS Khanza** (sering disebut SIMKES Khanza atau KhanzaHMS) adalah sistem informasi manajemen rumah sakit, klinik, dan puskesmas berbasis *open-source* (kode programnya terbuka dan gratis dipakai, dilarang diperjualbelikan tanpa izin pembuatnya, Khanza.Soft Media) yang menghubungkan server database Ubuntu dengan aplikasi desktop Java di komputer petugas.

!!! warning "Nilai di halaman ini hanya contoh"
    IP `192.168.1.10`, kata sandi `password_kuat`, dan nama pengguna `user_client` adalah contoh. Ganti dengan nilai asli di lingkunganmu. Jangan pernah menulis kata sandi, token, atau data pasien ke situs publik ini.

## Arsitektur singkat

```mermaid
flowchart LR
    C["Komputer Client\n(Java 25 + setting/database.xml)"] -->|"Port 3306 (Data Pasien & RME)"| DB["Server Ubuntu: MariaDB/MySQL\n(Database sik dari sik.sql)"]
    C -->|"Port 80 (Antrean, Cetak Web, Bridging)"| WEB["Server Ubuntu: Apache + PHP\n(Folder webapps)"]
    ADM["Browser Admin IT"] -->|"http://IP_SERVER/phpmyadmin"| PMA["phpMyAdmin\n(Kelola Database via Web)"]
    PMA --> DB
```

## Apa Saja Isi SIMRS Khanza?

* **Layanan Klinis:** Pendaftaran pasien, antrean, Rekam Medis Elektronik (catatan medis digital), rawat jalan, rawat inap, IGD, laboratorium, dan radiologi.
* **Operasional & Keuangan:** Apotek/stok obat, kasir (*billing*), akuntansi, dan data kepegawaian.
* **Integrasi Eksternal (*Bridging*):** Terhubung dengan BPJS Kesehatan (VClaim, Antrean Online, PCare) dan SATUSEHAT Kemenkes.
* **Dukungan Komunitas:** Pengembangan utamanya diprakarsai oleh Windiarto dan dinaungi komunitas resmi [YASKI](https://www.yaski.or.id), dengan kode sumber di [GitHub SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza).

## Ringkasan Peran Komponen

| Komponen | Lokasi | Fungsi Utama | Alamat / Jalur Penting |
| :--- | :--- | :--- | :--- |
| **MariaDB / MySQL** | Server Ubuntu | Menyimpan data pasien & transaksi (`sik.sql`) | Port `3306` |
| **Apache + PHP + `webapps`** | Server Ubuntu | Layanan web, antrean, & bridging | `/var/www/html/webapps` (Port `80`) |
| **phpMyAdmin** | Server Ubuntu | Mengelola tabel & impor SQL lewat browser | `http://IP_SERVER/phpmyadmin` |
| **JDK 25** | Komputer Client | Mesin untuk menjalankan aplikasi desktop Java | Variabel `JAVA_HOME` & `Path` |
| **Client Khanza** | Komputer Client | Aplikasi kerja harian loket, poli, apotek, kasir | `setting/database.xml` |

## Langkah pemasangan

1. [Pemasangan sisi server (Ubuntu)](server.md)
2. [Pemasangan sisi client (komputer petugas)](client.md)
