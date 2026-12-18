# Update database SIMRS Khanza secara aman

Tutorial ini memandu Anda memperbarui database `sik.sql` SIMRS Khanza secara aman dengan metode **Schema Comparison + Controlled Migration** (membandingkan struktur lama dan baru terlebih dahulu, lalu membuat skrip perubahan bertahap tanpa menimpa data pasien yang sudah ada).

!!! warning "Jangan jalankan langsung di database produksi"
    Selalu buat backup penuh dan uji skrip di database staging lebih dulu. Situs ini publik, jadi jangan menempelkan kata sandi, token, atau data pasien asli ke dalam halaman atau ke kolom chat.

## Gambaran alur

```mermaid
flowchart LR
    A["Database A: Produksi Lama\n(backup-produksi.sql)"] --> CMP["Analisa di OpenBot\n(Bandingkan Struktur, Objek, Data)"]
    B["Database B: Vendor Baru\n(sik-github-baru.sql)"] --> CMP
    CMP --> MIG["Skrip SQL Migrasi Terkontrol\n(ALTER, CREATE, UPDATE aman)"]
    MIG --> STG["Uji di Database Staging\n(Tiruan Produksi)"]
    STG -->|"Lolos tanpa error"| C["Database C: Produksi Terbarui\n(Struktur Baru + Data Lama Aman)"]
```

---

## Tahap 1: Siapkan Folder Kerja & Backup Data Produksi (Database A)

Buat satu folder khusus di komputer Anda agar semua file rapi dalam satu tempat, misalnya `D:\Update-SIMRS-Khanza\`. Di dalamnya, simpan dua subfolder atau dua file terpisah supaya mudah dibedakan.

1. **Buat Struktur Folder:**

    ```text
    Update-SIMRS-Khanza/
    ├── 01-lama-produksi/
    │   └── backup_sik_produksi.sql
    └── 02-baru-github/
        └── sik_github_terbaru.sql
    ```

2. **Backup Penuh Database Produksi (Ubuntu Server):**

    Jangan hanya menyalin struktur; pastikan isi data, *stored procedure*, *function*, *trigger*, dan *event* ikut tercadangkan. Jalankan perintah ini di server Ubuntu:

    ```bash
    mysqldump -u root -p --routines --triggers --events --single-transaction sik > backup_sik_produksi.sql
    ```

    * **`--routines --triggers --events`:** Memastikan logika otomatis di dalam database ikut terbawa.
    * **`--single-transaction`:** Menjaga data tetap konsisten saat backup berjalan tanpa mengunci layanan terlalu lama.

3. **Salin Hasil Backup:** Pindahkan file `backup_sik_produksi.sql` ke folder `01-lama-produksi/` di komputer kerja Anda. Simpan juga satu salinan cadangan di lokasi terpisah sebagai pegangan darurat (*rollback*).

---

## Tahap 2: Download `sik.sql` Terbaru dari GitHub (Database B)

1. Buka repositori resmi [SIMRS-Khanza di GitHub](https://github.com/mas-elkhanza/SIMRS-Khanza).
2. Cari file `sik.sql` di daftar file utama, atau klik tombol **Code** lalu pilih **Download ZIP** jika ingin mengambil satu paket lengkap (termasuk `webapps` dan pembaruan aplikasi Java).
3. Ambil file `sik.sql` terbaru tersebut, ubah namanya menjadi `sik_github_terbaru.sql` (agar tidak tertukar dengan backup), lalu simpan di folder `02-baru-github/` di dalam folder `Update-SIMRS-Khanza` yang sama.

---

## Tahap 3: Buka di OpenBot dan/atau VS Code

Karena file `sik.sql` berukuran besar dan berisi ribuan tabel, OpenBot tidak perlu menerima tempelan teks SQL di kolom chat. Cukup beri izin akses ke folder tersebut.

* **Cara di OpenBot:**
  1. Buka pengaturan agen Anda (**Settings**), lalu masuk ke bagian **Folders**.
  2. Tambahkan folder induk `Update-SIMRS-Khanza` (atau salin folder tersebut ke dalam folder `Shared` OpenBot).
  3. Mulai atau lanjutkan chat di pesan berikutnya agar agen langsung bisa membaca isi kedua folder SQL tersebut.
* **Cara di VS Code (opsional untuk meninjau hasil skrip):**
  1. Buka VS Code, klik **File** lalu **Open Folder...** (atau **Add Folder to Workspace...** jika sudah ada proyek terbuka).
  2. Pilih folder `Update-SIMRS-Khanza`. Anda bisa melihat kedua subfolder di panel kiri untuk memeriksa skrip SQL hasil analisa OpenBot nanti.

---

## Tahap 4: Prompt untuk Meminta OpenBot Menganalisa & Membuat Skrip Update

Salin dan tempel prompt di bawah ini ke OpenBot setelah folder ditambahkan. Anda cukup menyesuaikan nama folder atau nama file jika berbeda.

```text
Saya sudah menambahkan folder Update-SIMRS-Khanza yang berisi dua database SQL SIMRS Khanza:
1. Database A (Produksi lama): 01-lama-produksi/backup_sik_produksi.sql
2. Database B (Vendor terbaru dari GitHub): 02-baru-github/sik_github_terbaru.sql

Tolong bantu saya melakukan proses update database dengan metode Database Schema Comparison + Controlled Migration (jangan menimpa data lama, hasil akhir harus menuju Database C yang strukturnya baru tetapi seluruh data produksi lama tetap aman).

Lakukan analisa dan buat hasilnya dalam file SQL terpisah di folder kerja ini:

1. Ekstrak & Bandingkan Kedua SQL secara menyeluruh pada 3 kelompok ini:
   - Struktur database: tabel baru/hilang, nama kolom baru/berubah, tipe data (VARCHAR, INT, DATETIME, DECIMAL, dll.), panjang kolom, NULL/NOT NULL, default value, Primary Key, Foreign Key, Index, dan Unique Constraint.
   - Database objects: Stored Procedure, Function, Trigger, View, serta Event/Scheduled Jobs.
   - Data vendor & master: tabel baru yang wajib punya isi awal, perubahan master data atau kode referensi, relasi antar tabel, serta bagian mana yang tidak boleh ditimpa karena berisi data operasional rumah sakit.

2. Susun hasil analisa menjadi laporan ringkas yang gampang dibaca (tabel perbandingan perubahan berisiko tinggi vs perubahan aman).

3. Buat file skrip migrasi SQL bertahap (terpisah sesuai urutan eksekusi yang aman):
   - 01_staging_prep.sql (persiapan jika perlu uji di database staging).
   - 02_schema_migration.sql (CREATE TABLE baru, ALTER TABLE tambah/ubah kolom, index, dan Foreign Key dengan pengecekan aman agar tidak gagal jika sudah ada).
   - 03_objects_migration.sql (DROP IF EXISTS lalu CREATE ulang View, Trigger, Function, Procedure, dan Event sesuai versi B).
   - 04_master_data_sync.sql (INSERT IGNORE atau sinkronisasi data master baru yang aman tanpa menimpa pengaturan lokal rumah sakit).

4. Jelaskan bagian mana saja yang butuh pemeriksaan manual (misalnya perubahan tipe data yang bisa memotong teks, kolom baru NOT NULL tanpa default value, atau tabel master seperti setting/akun/penjab) sebelum saya jalankan di database staging lalu produksi.
```

---

## Tahap 5: Alur Kerja 8 Langkah Setelah Skrip Jadi

Gunakan tabel ini sebagai daftar periksa (*checklist*) saat menjalankan skrip buatan OpenBot agar proses update terkendali dari awal sampai akhir.

| Tahap | Aktivitas | Tujuan | Catatan Praktis |
| :--- | :--- | :--- | :--- |
| **1** | **Full backup database lama** | Cadangan untuk *rollback* (kembali ke kondisi awal jika gagal) | Simpan `backup_sik_produksi.sql` di tempat terpisah |
| **2** | **Restore ke database staging** | Membuat tempat uji coba yang aman | Buat database tiruan bernama `sik_staging`, lalu masukkan backup lama ke sana |
| **3** | **Extract schema kedua DB** | Membaca struktur bersih A dan B | Dilakukan otomatis oleh OpenBot lewat skrip pembanding |
| **4** | **Schema comparison** | Menemukan beda tabel, kolom, index, FK, trigger, view, procedure | Fokus periksa jika ada kolom yang mengecil panjangnya atau berubah tipe |
| **5** | **Data mapping** | Menyesuaikan data lama dengan aturan struktur baru | Misalnya mengisi nilai awal jika ada kolom wajib baru (`NOT NULL`) |
| **6** | **Generate migration SQL** | Menghasilkan file `.sql` perubahan bertahap | Pastikan terpisah antara struktur, objek, dan data master |
| **7** | **Test migration di staging** | Memastikan skrip jalan mulus tanpa error | Jalankan file `02`, `03`, `04` ke `sik_staging`, lalu tes buka dengan aplikasi Khanza versi baru |
| **8** | **Deploy ke production** | Memperbarui database rumah sakit yang aktif | Lakukan di luar jam sibuk layanan, kunci sementara akses petugas, lalu jalankan skrip yang sudah lolos di staging |

## Objek Penting yang Wajib Dicek Ulang Sebelum Deploy ke Produksi

* **Perubahan Tipe & Panjang Kolom:** Jika versi baru memperkecil panjang `VARCHAR` (misal dari `100` menjadi `50`), data lama yang lebih panjang bisa terpotong atau ditolak saat `ALTER TABLE`.
* **Kolom Baru `NOT NULL` tanpa `DEFAULT`:** Di MySQL/MariaDB mode ketat (*strict mode*), menambah kolom wajib isi tanpa nilai bawaan bisa gagal jika tabel sudah terisi data.
* **Trigger & Foreign Key:** Trigger atau relasi antar tabel (*Foreign Key*) sering menjadi sumber error saat update jika urutan eksekusi pembuatan tabel baru dan perubahan kolom tidak pas.
* **Data Master Lokal:** Pastikan skrip `04_master_data_sync.sql` tidak menimpa tabel konfigurasi milik rumah sakit sendiri (seperti identitas faskes, tarif, akun akuntansi, atau data pengguna).

---

Terkait: [Panduan pemasangan](../pemasangan/index.md) dan [tautan resmi](../referensi/tautan.md).
