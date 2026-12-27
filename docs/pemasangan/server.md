# Pemasangan sisi server (Ubuntu)

Server bertugas menyimpan semua data rumah sakit di satu tempat pusat.

Belum ada Ubuntu Server-nya? Mulai dari [Download & install Ubuntu Server (26.04.1 LTS)](ubuntu-server-download-install.md), lalu lanjut ke langkah di halaman ini.

!!! warning "Sesuaikan dengan kondisi rumah sakitmu"
    Alamat IP, nama database, dan akun di bawah ini adalah contoh. Koordinasikan dengan kebijakan jaringan dan keamanan rumah sakit sebelum menerapkannya. Jangan menulis kata sandi asli ke situs publik ini.

## 1. Tetapkan IP Server Statis

Beri Ubuntu alamat IP tetap di jaringan lokal (misalnya `192.168.1.10`) agar alamat server tidak berubah saat listrik mati atau server dimulai ulang.

## 2. Pasang Web Server, Database, dan phpMyAdmin

Install `apache2` (pelayan halaman web), `mariadb-server` (mesin penyimpan data), `php` (bahasa pengolah halaman web), dan `phpmyadmin` (tampilan web untuk melihat isi database).

```bash
sudo apt update
sudo apt install apache2 mariadb-server php php-mysqli php-mbstring php-xml libapache2-mod-php phpmyadmin -y
```

Saat pemasangan `phpmyadmin`, pilih `apache2` dengan tombol Spasi lalu Enter. Setelah selesai, buka lewat browser di `http://IP_SERVER/phpmyadmin`.

## 3. Buat Database `sik` dan Impor `sik.sql`

* Masuk ke MariaDB (`sudo mysql -u root -p`), lalu buat wadah data bernama `sik`:

  ```sql
  CREATE DATABASE sik CHARACTER SET latin1 COLLATE latin1_swedish_ci;
  ```

* Masukkan cetak biru tabel bawaan (`sik.sql`) dari folder master Khanza ke database `sik`. Karena ukuran `sik.sql` besar, cara paling cepat dan aman adalah lewat terminal (phpMyAdmin sering terhenti karena batas ukuran unggahan):

  ```bash
  sudo mysql -u root -p sik < /path/ke/sik.sql
  ```

## 4. Buka Akses Jaringan & Firewall

Secara bawaan, database hanya mau menerima akses dari server itu sendiri (`127.0.0.1`). Agar komputer petugas bisa masuk:

* Edit `/etc/mysql/mariadb.conf.d/50-server.cnf`, beri tanda `#` di depan baris `bind-address = 127.0.0.1`, lalu jalankan `sudo systemctl restart mariadb`.
* Buat akun database khusus client di dalam MariaDB (hindari memakai user tanpa kata sandi di jaringan):

  ```sql
  GRANT ALL PRIVILEGES ON sik.* TO 'user_client'@'%' IDENTIFIED BY 'password_kuat';
  FLUSH PRIVILEGES;
  ```

* Izinkan jalur port database (`3306`) dan web (`80`) di firewall Ubuntu:

  ```bash
  sudo ufw allow 3306/tcp
  sudo ufw allow 80/tcp
  sudo ufw reload
  ```

## 5. Pasang Folder `webapps`

Salin folder `webapps` dari paket Khanza ke `/var/www/html/webapps`, sesuaikan pengaturan koneksi databasenya (`conf/conf.php`) agar mengarah ke database `sik`, lalu beri izin baca-tulis untuk web server (`sudo chown -R www-data:www-data /var/www/html/webapps`).

---

Berikutnya: [Pemasangan sisi client](client.md). Kembali ke [ringkasan pemasangan](index.md).
