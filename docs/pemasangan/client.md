# Pemasangan sisi client (komputer petugas)

Komputer client menjalankan aplikasi desktop Khanza untuk input data harian.

!!! warning "Jangan tempel kata sandi asli di sini"
    Nilai di dalam `setting/database.xml` sudah dienkripsi. Jangan pernah menuliskan kata sandi atau IP asli ke halaman publik ini. Pakai contoh seperti `<diisi>` bila perlu mendokumentasikan.

## 1. Pasang Java 25 (JDK 25)

Pada repositori resmi terbaru `mas-elkhanza/SIMRS-Khanza`, konfigurasi kompilasi (`nbproject/project.properties`) sudah menggunakan target **Java 25** (`javac.source=25` dan `javac.target=25`).

* Unduh **JDK 25** dari [halaman unduhan Bell-Soft Java 25](https://bell-sw.com/pages/downloads/?version=java-25&vtabs=true), pilih installer untuk Windows (misalnya BellSoft Liberica JDK 25), lalu jalankan file instalasinya. Boleh juga memakai Oracle JDK 25 atau OpenJDK 25 selama versinya 25.
* Di Windows, atur *Environment Variables* (pengaturan jalur program sistem): buat variabel `JAVA_HOME` mengarah ke folder instalasi JDK 25, lalu tambahkan `%JAVA_HOME%\bin` ke variabel `Path`.
* Cek di Command Prompt/Terminal dengan `java -version` untuk memastikan versi 25 sudah aktif. *(Catatan: jika Anda memakai paket rilis Khanza versi lama sebelum pembaruan terbaru, versinya mungkin masih memakai Java 8 atau 11; cocokkan dengan rilis yang Anda pakai).*
* Bila di satu PC perlu menjalankan **SIMRS versi lama (JDK 15)** dan **versi terbaru (JDK 25)** bergantian, ikuti [Panduan instalasi JDK 15 & JDK 25](../panduan/instalasi-jdk-15-jdk-25-simrs-khanza.md) yang menyediakan installer unduhan langsung dan langkah menukar default program `.jar`.

## 2. Siapkan Folder Aplikasi & Pendukung

* Unduh **hasil build Khanza yang sudah jadi** dari [folder Google Drive](https://drive.google.com/drive/folders/0ByL--Jg6bdF7RG1NSlVTT2ZPODg). Kalau isinya arsip `.zip`, ekstrak dulu; kalau berupa folder, unduh lalu salin ke komputer client. Pastikan hasil build sesuai dengan versi yang dipakai server.
* Salin folder aplikasi Khanza (hasil build `.jar` beserta folder `lib`, `report`, `setting`, dan lainnya) ke komputer client, misalnya ke `C:\Khanza\`.
* Pastikan font **Tahoma** terpasang agar tata letak formulir tidak berantakan, dan pasang driver printer (kasir/label/dokumen) sesuai meja layanan.

## 3. Atur Koneksi Server di `setting/database.xml`

File `setting/database.xml` ikut tersalin dari folder hasil unduhan di langkah 2 (ada di dalam folder `setting`). File ini menyimpan alamat `HOST` (IP Server Ubuntu), `DATABASE` (`sik`), `PORT` (`3306`), `USER`, `PAS` (kata sandi), serta `HOSTHYBRIDWEB` dan `PORTWEB` (`80`).

Isi di dalam file ini **dienkripsi** (diubah jadi kode acak seperti `5k7+C7EnUw9nUv2Nix+DBA==`), jadi jangan mengetik IP atau kata sandi secara polos.

### Enkripsi teks dengan KhanzaPengenkripsiTeks.jar

1. Buka file `KhanzaPengenkripsiTeks.jar` dari folder aplikasi (klik dua kali). Pastikan Java dari langkah 1 sudah terpasang.
2. Ketik nilai yang ingin disembunyikan di kolom **Teks**, misalnya alamat IP server `192.168.100.250`, lalu klik **Generate**.
3. Salin kode yang muncul di kolom **Hasil Enkripsi**, misalnya `MU5E9tvF9rbPdLkAbs+BBQ==`.

![Jendela Khanza Pengenkripsi Teks](images/khanza-pengenkripsi-teks.png)

### Isi file `database.xml`

1. Buka `setting/database.xml` dengan editor teks, misalnya Notepad.
2. Tempel hasil enkripsi ke dalam `entry key` yang bersesuaian, seperti `HOST`, `PORT`, `USER`, `PAS`, `HOSTHYBRIDWEB`, dan `USERHYBRIDWEB`.
3. Simpan, lalu pastikan file tetap berada di folder `setting`.

![Contoh isi file database.xml](images/database-xml.png)

!!! warning "Gambar di atas hanya contoh"
    IP, nama pengguna, dan hasil enkripsi pada kedua gambar itu ilustrasi. Jangan memakai nilai tersebut di rumah sakit, dan jangan memasukkan kata sandi atau IP asli ke situs publik ini.

## 4. Uji Jaringan & Jalankan Aplikasi

* Pastikan client terhubung ke jaringan lokal yang sama dengan server (`ping IP_SERVER` berhasil).
* Jalankan file aplikasi utama (`.jar` atau skrip peluncur `.bat`/`.sh`), lalu masuk menggunakan akun petugas yang terdaftar di database.

---

Kembali ke [ringkasan pemasangan](index.md) atau lihat [pemasangan sisi server](server.md).
