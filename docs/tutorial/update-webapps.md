# Update folder webapps SIMRS Khanza (Reverse Rsync)

Pada metode **Reverse Rsync** ini, folder `webapps` terbaru dari GitHub (`webapps2`) menjadi **tujuan (TARGET)** yang dipertahankan kodenya, sedangkan folder `webapps` produksi lama menjadi **sumber (SOURCE)** untuk mengisi ulang `conf/`, `index.php`, berkas pasien, dan file lokal tanpa menimpa kode PHP terbaru.

!!! warning "Backup dulu, jalankan di luar jam sibuk"
    Pastikan cadangan folder `webapps` produksi tersedia sebelum mulai, dan lakukan penukaran folder saat layanan sedang sepi. Situs ini publik, jadi jangan menulis kata sandi database atau data pasien ke halaman ini.

## Gambaran alur

```mermaid
flowchart LR
    OLD["SOURCE: /var/www/html/webapps\n(Produksi Lama: conf, index.php, berkas pasien)"] -->|"rsync --ignore-existing\n(hanya isi yang belum ada di target)"| NEW["TARGET: /var/www/html/webapps2\n(GitHub Baru: conf & index.php sudah dihapus)"]
    NEW -->|"1. Kode PHP baru tetap utuh\n2. conf, index.php & berkas lama masuk"| SWAP["Tukar Nama Folder\nwebapps -> webapps3\nwebapps2 -> webapps"]
```

## Mengapa Logika Ini Berhasil?

* **Kode Baru Tetap Aman:** Flag `--ignore-existing` menyuruh `rsync` melewatkan file yang namanya sudah ada di `webapps2`, sehingga file PHP hasil perbaikan terbaru dari GitHub tidak akan tertimpa oleh file PHP lama.
* **Langsung Konek Tanpa Setting Ulang:** Karena `conf/` dan `index.php` di `webapps2` dihapus lebih dulu, kedua bagian tersebut dianggap "belum ada" oleh `rsync`, lalu otomatis terisi penuh dari `webapps` produksi lama beserta seluruh folder upload (foto pasien, berkas rawat, surat, dan file custom lainnya).

---

## Langkah 1: Backup & Cek Nama Folder Produksi

Cek isi `/var/www/html` untuk memastikan folder aktif bernama `webapps`, lalu buat cadangan aman di luar `/var/www/html`.

```bash
ls -la /var/www/html
sudo mkdir -p /var/www/backup_simrs
sudo cp -a /var/www/html/webapps /var/www/backup_simrs/webapps_backup_$(date +%Y%m%d_%H%M%S)
```

---

## Langkah 2: Download `webapps` Terbaru & Ubah Nama Jadi `webapps2`

Ambil hanya folder `webapps` dari GitHub SIMRS Khanza (tanpa mengunduh seluruh repositori yang besar), lalu letakkan di `/var/www/html/webapps2`.

```bash
sudo apt update && sudo apt install git rsync -y

cd /tmp
rm -rf simrs-update
git clone --depth 1 --filter=blob:none --sparse https://github.com/mas-elkhanza/SIMRS-Khanza.git simrs-update
cd simrs-update
git sparse-checkout set webapps

sudo mv /tmp/simrs-update/webapps /var/www/html/webapps2
rm -rf /tmp/simrs-update
```

*(Jika Anda mengunduh manual dalam bentuk ZIP, ekstrak lalu salin folder `webapps` ke `/var/www/html/` dan ubah namanya menjadi `webapps2`).*

---

## Langkah 3: Hapus `index.php` dan Folder `conf` di `webapps2`

Hapus kedua komponen ini di folder target (`webapps2`) agar nanti diisi oleh `conf/` dan `index.php` dari `webapps` produksi lama.

```bash
sudo rm -f /var/www/html/webapps2/index.php
sudo rm -rf /var/www/html/webapps2/conf
```

---

## Langkah 4: Buat Skrip `rsync` (Produksi Lama -> `webapps2`)

Simpan skrip ini di `/var/www/backup_simrs/reverse_rsync_webapps.sh`. Skrip sudah diperbaiki dari bug sintaks sebelumnya, melakukan simulasi (`--dry-run`) terlebih dahulu, dan mencatat log perubahan.

```bash
sudo nano /var/www/backup_simrs/reverse_rsync_webapps.sh
```

Masukkan isi berikut:

```bash
#!/bin/bash
set -Eeuo pipefail

# SOURCE = Produksi lama | TARGET = GitHub terbaru (webapps2)
SOURCE="/var/www/html/webapps"
TARGET="/var/www/html/webapps2"
LOGDIR="/var/www/backup_simrs/log_update"
mkdir -p "$LOGDIR"
LOG="$LOGDIR/reverse_rsync_$(date +%Y%m%d_%H%M%S).log"

if [ ! -d "$SOURCE" ]; then
    echo "ERROR: Folder sumber (produksi lama) tidak ditemukan: $SOURCE"
    exit 1
fi

if [ ! -d "$TARGET" ]; then
    echo "ERROR: Folder target (webapps terbaru) tidak ditemukan: $TARGET"
    exit 1
fi

if [ "$SOURCE" -ef "$TARGET" ]; then
    echo "ERROR: Folder sumber dan tujuan sama."
    exit 1
fi

if ! command -v rsync >/dev/null 2>&1; then
    echo "ERROR: rsync belum terpasang."
    exit 1
fi

echo "=========================================="
echo " REVERSE RSYNC SIMRS KHANZA"
echo "=========================================="
echo "SOURCE (Lama) : $SOURCE/"
echo "TARGET (Baru) : $TARGET/"
echo "LOG           : $LOG"
echo

echo "[1/2] MODE SIMULASI (belum ada file disalin)..."
rsync -avhn \
    --ignore-existing \
    --no-owner \
    --no-group \
    --itemize-changes \
    "$SOURCE/" "$TARGET/" | tee "$LOG"

echo
echo "Pastikan conf/, index.php, dan berkas pasien lama muncul di daftar atas."
read -r -p "Lanjutkan menyalin ke webapps2? (y/n): " ANSWER

if [[ "$ANSWER" != "y" && "$ANSWER" != "Y" ]]; then
    echo "Proses dibatalkan."
    exit 0
fi

echo
echo "[2/2] Menyalin konfigurasi & data lama ke webapps2..."
rsync -avh \
    --ignore-existing \
    --no-owner \
    --no-group \
    --itemize-changes \
    "$SOURCE/" "$TARGET/" | tee -a "$LOG"

echo
echo "SELESAI. Cek log di: $LOG"
```

---

## Langkah 5: Jalankan Skrip dengan `sudo`

```bash
sudo chmod +x /var/www/backup_simrs/reverse_rsync_webapps.sh
sudo /var/www/backup_simrs/reverse_rsync_webapps.sh
```

Saat simulasi berjalan, periksa output di layar: pastikan baris seperti `>f+++++++++ index.php`, `cd+++++++++ conf/`, `>f+++++++++ conf/conf.php`, serta folder berkas/foto pasien muncul, lalu ketik `y` dan tekan Enter.

---

## Langkah 6: Cek Dulu Isi Folder `conf` di `webapps2`

Setelah `rsync` selesai, pastikan folder `conf` di `webapps2` sudah berisi `conf.php` produksi sebelum menukar nama folder. Jangan lanjut kalau file itu belum ada.

```bash
ls -la /var/www/html/webapps2/conf
```

## Langkah 7: Tukar Nama Folder dan Samakan dengan `database.xml` Client

Ubah nama folder produksi lama menjadi `webapps3` sebagai cadangan, lalu ubah `webapps2` yang sudah di-*reverse rsync* menjadi `webapps`. Nama folder aktif harus tetap `webapps`, karena `setting/database.xml` di komputer petugas menyimpan nilai `HYBRIDWEB` = `webapps`. Kalau nama foldernya berbeda, fitur antrean, cetak web, dan bridging bisa salah arah.

```bash
sudo mv /var/www/html/webapps /var/www/html/webapps3
sudo mv /var/www/html/webapps2 /var/www/html/webapps
sudo chown -R www-data:www-data /var/www/html/webapps
sudo chmod -R 755 /var/www/html/webapps
```

!!! note "Kenapa tidak boleh membiarkan nama `webapps2`?"
    Aplikasi Khanza di komputer petugas membaca jalur folder dari `database.xml`, bukan menebak nama folder di server. Jadi selama server memakai `webapps2` sementara `database.xml` masih berisi `webapps`, halaman web yang dipanggil tidak akan ketemu. Dengan mengembalikan nama folder ke `webapps`, pengaturan lama tetap berlaku tanpa harus enkripsi ulang `database.xml` di setiap komputer.

## Cara Rollback Instan (Jika Ada Error Setelah Ditukar)

Jika setelah dites lewat browser atau aplikasi Khanza ada fitur web yang bermasalah, kembalikan ke folder produksi semula dalam hitungan detik:

```bash
sudo mv /var/www/html/webapps /var/www/html/webapps_gagal
sudo mv /var/www/html/webapps3 /var/www/html/webapps
```

## Komponen Penting Setelah Proses Selesai

| Komponen Penting | Status di `webapps` Baru Setelah Proses Selesai |
| :--- | :--- |
| **Kode PHP aplikasi web** | Memakai versi terbaru dari GitHub |
| **Folder `conf/` & `index.php`** | Memakai versi produksi lama (langsung terhubung ke database `sik`) |
| **Foto, berkas rawat, & file custom** | Tersalin lengkap dari produksi lama |
| **Catatan pemeriksaan** | Jika fitur web terbaru butuh variabel baru di `conf/conf.php`, cek file `conf.php` bawaan GitHub untuk menambahkan baris barunya |

---

Terkait: [Update database SIMRS Khanza](update-database.md) dan [panduan pemasangan](../pemasangan/index.md).
