# Panduan Rilis & Versi SIMRS / SIMKES Khanza

Disusun 26 Desember 2026 dari repositori resmi [mas-elkhanza/SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza), [Wiki](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki), [Releases](https://github.com/mas-elkhanza/SIMRS-Khanza/releases), isi langsung folder build resmi di Google Drive, dan konfigurasi build di repo.

**Ringkasan satu kalimat:** Perubahan terbaru (kode Java dan `sik.sql`) masuk dulu ke cabang `master` GitHub secara terus-menerus, sedangkan [folder `Sofware SIMRSKhanza`](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-) berisi **build resmi yang sudah dibuild dan dibungkus oleh pengembang / YASKI**; RS bisa memakai build resmi, atau memperbarui dan membangun sendiri dari repo GitHub.

---

## Unduhan: build versi 12-26 (sudah diuji)

Berkas berikut adalah versi build yang sudah saya uji sendiri, diunggah sebagai aset [GitHub Release `khanza-hms-windows-12-26`](https://github.com/roni4046/roni4046.github.io/releases/tag/khanza-hms-windows-12-26). Karena ukurannya 828.999.179 byte (~791 MB, melebihi batas 100 MB per berkas repositori), berkas tidak ikut di-commit ke repo, melainkan tersedia lewat tautan unduhan langsung di bawah.

| Sumber | Tautan | Keterangan |
|---|---|---|
| **Unduhan langsung (build sudah diuji)** | [KhanzaHMSWindows12-26.rar](https://github.com/roni4046/roni4046.github.io/releases/download/khanza-hms-windows-12-26/KhanzaHMSWindows12-26.rar) | 828.999.179 byte (~791 MB); SHA256 `8265F38C9BFAE4DD45463C1BA343A5208086D7C2A0493135780144DB9F7E98D0` |
| Google Drive (Windows) | [KhanzaHMSWindows folder](https://drive.google.com/drive/folders/1jXuvoJlvwURlDkeTCbZo_Xuj16QznJkI) | Build resmi YASKI untuk Windows, versi terbaru (Desember 2026) |

**Cara unduh dan ekstrak:**
1. Klik tautan **KhanzaHMSWindows12-26.rar** di atas. Bila browser membuka halaman Release, klik nama berkas tersebut untuk memulai unduhan. **Cek nama berkas hasil unduhan:** harus tepat `KhanzaHMSWindows12-26.rar` dan berakhiran `.rar`, bukan `.zip` atau nama yang terpotong.
2. Setelah selesai, cocokkan ukuran berkas `828.999.179 byte` (bisa dicek lewat *Properties* di Windows). Untuk cek lebih teliti, jalankan `certutil -hashfile KhanzaHMSWindows12-26.rar SHA256` dan bandingkan dengan SHA256 di tabel.
3. Simpan berkas ke folder dengan path pendek (mis. `D:\khanza\build\`) sebelum diekstrak dengan WinRAR (`Extract To`), agar tidak terkena batas panjang path Windows saat ekstraksi. **Cek nama folder hasil ekstrak:** pastikan isinya langsung berisi `khanza.jar`, `lib`, `report`, `setting`, `webapps`, dan launcher `.bat` (bukan folder berlapis atau nama yang berubah).
4. **Jangan lupa edit folder `setting` sebelum menjalankan aplikasi.** Buka `setting/database.xml`, lalu isi alamat server, database, port, user, dan password dalam bentuk terenkripsi memakai `KhanzaPengenkripsiTeks.jar`. Petunjuk lengkapnya: [Pemasangan sisi client: Atur Koneksi Server di `setting/database.xml`](https://roni4046.github.io/pemasangan/client/#3-atur-koneksi-server-di-settingdatabasexml).

---

## 1. Dua jalur update: Drive resmi vs GitHub

```mermaid
flowchart LR
  G["GitHub master<br/>src/, sik.sql, setting/, webapps/<br/>berubah terus, bisa berstatus WIP"]
  D["Drive Sofware SIMRSKhanza<br/>khanza.jar + sik.sql + lib + launcher<br/>build resmi YASKI bulanan"]
  S["Build sendiri<br/>JDK 25 + Ant/NetBeans<br/>+ 306 jar dari folder lib Drive"]
  R["Instalasi RS produksi"]
  G -->|"dibuild & dibungkus pengembang"| D
  G -->|"opsional"| S
  D --> R
  S --> R
```

| Aspek | Build resmi (Drive YASKI) | Update / build mandiri (GitHub `master`) |
|---|---|---|
| Sumber | [Folder `Sofware SIMRSKhanza`](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-) | [Repositori `mas-elkhanza/SIMRS-Khanza`](https://github.com/mas-elkhanza/SIMRS-Khanza), cabang `master` |
| Isi | `khanza.jar`, `sik.sql`, `lib`, `report`, `setting`, `webapps`, launcher `.bat`/`.sh`, JDK 25, XAMPP | Kode sumber `.java`/`.form`, `sik.sql`, `setting/`, `webapps/`, `report/`, proyek Ant/NetBeans |
| Kesiapan | Sudah dikompilasi dan dibungkus untuk dipakai RS | Sumber mentah; commit terbaru bisa belum selesai/UAT |
| Penanda versi | **Tanggal modifikasi `khanza.jar` dan `sik.sql`** di Drive | **Hash commit + tanggal commit** yang dipakai saat build |
| Cara update DB | `sik.sql` lengkap untuk instalasi bersih; untuk DB live tetap harus hati-hati | Baca diff `sik.sql`, ambil hanya perubahan skema untuk DB live |
| Cocok untuk | RS produksi yang ingin rilis stabil tiap akhir bulan | IT RS / pengembang yang ingin mengetes atau membangun perbaikan lebih cepat |

**Bukti nyata per 26 Desember 2026:** `sik.sql` di GitHub diperbarui berulang pada 25-26 Des 2026 dengan pesan commit `Belum fix, PCRA` (terakhir `2c42789`, 26 Des 21:22 WIB), sementara build di Drive masih bertanda `Dec 21`. Jadi **GitHub memang lebih baru, tetapi belum tentu stabil untuk produksi**. Drive tetap merupakan rilis resmi yang sudah dibuild YASKI; GitHub dipakai sebagai referensi perubahan dan bahan build mandiri.

---

## 2. Sumber resmi dan aturan main

| Sumber | Alamat | Peran |
|---|---|---|
| Repositori kode | [github.com/mas-elkhanza/SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza) | **Sumber perubahan terbaru** di cabang `master` (kode, `sik.sql`, konfigurasi), plus catatan rilis berversi |
| Riwayat commit | [Commits master](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/) | Melihat perubahan hari demi hari, termasuk perubahan `sik.sql` |
| Halaman rilis | [Releases](https://github.com/mas-elkhanza/SIMRS-Khanza/releases) | 16 rilis bertanda versi (2019 sampai 2026), **tanpa file build terlampir** |
| Folder induk unduhan | [Drive root (README & Wiki)](https://drive.google.com/drive/folders/0ByL--Jg6bdF7RG1NSlVTT2ZPODg) | Berisi folder build, tutorial, penelitian, dll. |
| **Folder build terbaru** | [Sofware SIMRSKhanza](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-) | **Build resmi bulanan / latest build**, ditautkan dari rilis GitHub `@SIMRS` sebagai "Untuk rilis terbaru bisa di download di ..." |
| Yayasan pembina | [yaski.or.id](https://www.yaski.or.id/) | Yayasan SIMRS Khanza Indonesia, kanal "Download Gratis" & komunitas |
| Dokumentasi komunitas | [Wiki SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki) & [Basoro: pengertian Final Release](https://basoro.id/simrs-khanza/) | Penjelasan ritme rilis & cara instalasi |

**Lisensi:** Aladdin Free Public License. Gratis dipakai rumah sakit, klinik, puskesmas, dan praktik mandiri; **dilarang memperjualbelikan atau mengambil keuntungan** dari aplikasi tanpa izin Khanza.Soft Media / pemegang HAKI Windiarto.

**Istilah rilis:**
- **Final Release:** rilis stabil tiap akhir bulan, berisi paket client + bundle server beserta database (`sik.sql`) di Drive.
- **Pre-release:** perbaikan minor sebelum rilis stabil akhir bulan (penjelasan [Basoro](https://basoro.id/simrs-khanza/)). Wiki resmi menyebut pembaruan fitur besar biasanya setiap **3 bulan**, sementara perbaikan kode di `master` berjalan terus.
- **Penanda versi:** GitHub memakai tag seperti `V2026.04.01`, tetapi **build siap pakai tidak diunggah sebagai lampiran release**. Untuk membedakan build bulanan di Drive, lihat **tanggal modifikasi `khanza.jar` dan `sik.sql`**; untuk build mandiri, catat **hash commit**.

---

## 3. Peta folder unduh resmi

```mermaid
flowchart TD
  A["README & Wiki:<br/>Drive root 0ByL--Jg6bdF7RG1NSlVTT2ZPODg"] --> B["Sofware SIMRSKhanza<br/>1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-<br/>(latest build, update in-place)"]
  B --> C["KhanzaHMSWindows"]
  B --> D["KhanzaHMSLinux"]
  B --> E["KhanzaHMSMac"]
  B --> F["PACS Gratis & Penampil Gambar"]
  B --> G["PSE Yayasan SIMRS Khanza Indonesia.pdf"]
```

| Level | Nama folder | Tautan | Isi kunci |
|---|---|---|---|
| Induk | Drive root (dari README/Wiki) | [Buka](https://drive.google.com/drive/folders/0ByL--Jg6bdF7RG1NSlVTT2ZPODg) | `Sofware SIMRSKhanza`, Tutorial, Penelitian, Unit Cost, Desain Awal |
| Build terbaru | **Sofware SIMRSKhanza** | [Buka](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-) | `KhanzaHMSWindows`, `KhanzaHMSLinux`, `KhanzaHMSMac`, PACS, PSE PDF |
| Windows | `KhanzaHMSWindows` | [Buka](https://drive.google.com/drive/folders/1jXuvoJlvwURlDkeTCbZo_Xuj16QznJkI) | `khanza.jar`, `sik.sql`, `lib` (369 jar), `Aplikasi.bat`, service `.bat`, `jdk-25_windows-x64_bin.exe`, XAMPP Windows |
| Linux | `KhanzaHMSLinux` | [Buka](https://drive.google.com/drive/folders/1CskGfpj45DyF7vxVhPR4U9pE_Fz9L30R) | `khanza.jar`, `sik.sql`, `Aplikasi.sh`, service `.sh`, `jdk-25_linux-x64_bin.deb/.rpm`, XAMPP Linux |
| Mac | `KhanzaHMSMac` | [Buka](https://drive.google.com/drive/folders/1-5mMaKFwah7Msry9fs_v-kJq1RbZWnAj) | `khanza.jar`, `sik.sql`, script `.sh`, `jdk-25_macos-aarch64/x64_bin.dmg`, XAMPP Mac |
| Pustaka build | `lib` (dalam `KhanzaHMSWindows`) | [Buka](https://drive.google.com/drive/folders/1TV8RCdlS_-bXBkPCMfufXM7vYbJWeS4z) | 369 file `.jar` untuk dependency build mandiri (lihat bagian 6) |

> Folder lama yang disebut di rilis GitHub 2019 (`1J8casyHvUVEY6Fgu8qWU5dvSC1cUT-Uc`) **sudah tidak bisa dibuka (404)** per 26 Des 2026. Jangan dipakai lagi.

---

## 4. Daftar versi bulanan / build siap pakai (Drive YASKI)

Tambahkan baris baru ke tabel ini setiap kali ada rilis bulan berikutnya. Kolom **Penanda versi** diisi tanggal `khanza.jar` dan `sik.sql` yang terlihat di Drive, karena build ini tidak memakai nomor versi tersendiri.

| Versi rilis | Penanda versi (tanggal file di Drive) | Tautan unduh | Catatan |
|---|---|---|---|
| **Desember 2026 (terkini)** | `khanza.jar` & `sik.sql`: **21 Des 2026** (Drive: `Dec 21`); launcher `.bat`/`.sh` & service: 11 Nov; JDK 25: 10 Nov | [Folder Sofware SIMRSKhanza](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-) · [Windows](https://drive.google.com/drive/folders/1jXuvoJlvwURlDkeTCbZo_Xuj16QznJkI) · [Linux](https://drive.google.com/drive/folders/1CskGfpj45DyF7vxVhPR4U9pE_Fz9L30R) · [Mac](https://drive.google.com/drive/folders/1-5mMaKFwah7Msry9fs_v-kJq1RbZWnAj) | Build langsung di folder yang sama; ambil seluruh isi folder OS, bukan hanya `khanza.jar` |
| Januari 2027 (berikutnya) | **Belum ada** | **Belum tersedia** | Isi setelah rilis Januari keluar; kemungkinan besar tetap di folder `Sofware SIMRSKhanza` yang sama dengan tanggal file yang diperbarui |

**Tautan langsung berkas inti Desember 2026** (untuk cek cepat atau unduh satu berkas):

| Sistem | `khanza.jar` | `sik.sql` (database) | Java |
|---|---|---|---|
| Windows | [khanza.jar](https://drive.google.com/file/d/1o6tWcQ-X1umr53eergeOnDvdXdCp2tLc/view) | [sik.sql](https://drive.google.com/file/d/1TduXbbdnaAPmgNOCzanK_n9R0xYoEb7z/view) | [jdk-25_windows-x64_bin.exe](https://drive.google.com/file/d/1P35kdlLfdvwLT86I1bJoIonPugNlmn_j/view) |
| Linux | [khanza.jar](https://drive.google.com/file/d/15E2mPfgC4EYLroIFXcSXPAUsH8IuPAuP/view) | [sik.sql](https://drive.google.com/file/d/10990RUqgDDcrqpnePHVZdwQS60u1vs2i/view) | [jdk-25_linux-x64_bin.deb](https://drive.google.com/file/d/18hDVuWynIGfmmYylKjQ1d4Cn5R2jdwgo/view) · [.rpm](https://drive.google.com/file/d/10-q1Lk2dJUgLfzbViZQIZq5yOzsnE0Xz/view) |
| Mac | [khanza.jar](https://drive.google.com/file/d/1s9jbvym9NCgeF_sSJIRAMK903wAOhoP-/view) | [sik.sql](https://drive.google.com/file/d/10nMHyilq3GW83Go2SisNp3rHfTJYgSPl/view) | [jdk-25_macos-aarch64_bin.dmg](https://drive.google.com/file/d/1uF1C7rew-gsUDTM5GQswkXnBiFce4cEc/view) · [x64](https://drive.google.com/file/d/10K6Iv9FDFHFhKDpIwrbiL-uC60yIGhJv/view) |

> Untuk pemasangan baru, unduh **seluruh isi folder OS** (termasuk `webapps`, `setting`, `report`, `lib`, `.bat`/`.sh`, dan `sik.sql`), bukan satu berkas saja. `sik.sql` di folder itu adalah database lengkap dengan data contoh.

---

## 5. Cara membaca perubahan terbaru di GitHub

Semua perubahan kode dan skema database terlihat di `master`, biasanya sebelum sempat dibuild ke Drive.

1. **Daftar perubahan terbaru:** buka [Commits master](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/). Baca pesan commit dulu: pesan seperti `Belum fix, PCRA` menandakan pekerjaan yang masih berjalan, bukan rilis siap pakai.
2. **Riwayat satu file (contoh `sik.sql`):** buka [Commits for sik.sql](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/sik.sql), atau dari halaman [`sik.sql`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/sik.sql) klik **History**. Klik salah satu commit untuk melihat **diff** (baris bertanda `+` ditambah, `-` dihapus).
3. **Contoh diff `sik.sql` terbaru (`2c42789`, 26 Des 2026):** karena `sik.sql` adalah dump MySQL lengkap ~13,6 MB, perubahan yang muncul biasanya berupa `KEY` / `INDEX`, `CREATE TABLE`, atau kolom baru. Commit ini menambah **11 index** tanpa mengubah data: `bridging_sep.no_kartu`, `kamar_inap.tgl_masuk`, `pemeriksaan_ralan.tgl_perawatan`, `periksa_lab.tgl_periksa`, `periksa_radiologi.tgl_periksa`, `permintaan_lab.tgl_permintaan`, `permintaan_radiologi.tgl_permintaan`, `rawat_inap_drpr.tgl_perawatan`, `rawat_inap_pr.tgl_perawatan`, `reg_periksa.tgl_registrasi`, dan `tagihan_sadewa.tgl_bayar`.
4. **Bandingkan dua titik:** buka `https://github.com/mas-elkhanza/SIMRS-Khanza/compare/<hash-lama>..master` (ganti `master` dengan hash/tag lain bila mau membandingkan dua rilis).
5. **Ambil file mentah / seluruh repo:**
   - Satu file: tombol **Raw** / **Download raw file**, atau `https://raw.githubusercontent.com/mas-elkhanza/SIMRS-Khanza/master/sik.sql`.
   - Semua file: [ZIP `master`](https://github.com/mas-elkhanza/SIMRS-Khanza/archive/refs/heads/master.zip), atau `git clone https://github.com/mas-elkhanza/SIMRS-Khanza.git`.
6. **Folder yang paling sering berubah:** `src/` (kode Java + form NetBeans `.form`), `sik.sql` (skema + data contoh), `setting/` (`database.xml`, `database.ini`), `webapps/` (API & antrean), `report/` (`.jrxml`/`.jasper`).

---

## 6. Cara update / build ulang SIMRS Khanza dari GitHub

Gunakan jalur ini bila ingin perbaikan lebih cepat dari rilis bulanan Drive, atau ingin mengompilasi sendiri. **Uji di server tes dulu sebelum menyentuh produksi.**

### 6.1 Yang harus disiapkan

| Kebutuhan | Detail dari repo | Sumber |
|---|---|---|
| **JDK 25** | `javac.source=25` dan `javac.target=25` di [`nbproject/project.properties`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/nbproject/project.properties); opsi JVM saat jalan antara lain `-Xmx2g`, `-XX:+UseCompactObjectHeaders`, `--add-opens java.base/java.lang=ALL-UNNAMED` | `jdk-25_*` di folder OS Drive; unduhan langsung & trik bergantian dengan JDK 15 ada di [Panduan instalasi JDK 15 & JDK 25](instalasi-jdk-15-jdk-25-simrs-khanza.md) |
| **NetBeans + Apache Ant** | Proyek Java SE berbasis `nbproject/` + [`build.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/build.xml); `main.class=simrskhanza.SIMRSKhanza`, hasil `dist/SIMRSKhanza.jar` | Instalasi lokal |
| **306 pustaka `.jar`** | `file.reference.*.jar` di `project.properties` menunjuk ke path absolut komputer pengembang `/Users/windiartonugroho/Lib/<nama>.jar`; **file `.jar` itu tidak ikut di-commit ke repo**. Folder [`lib`](https://drive.google.com/drive/folders/1TV8RCdlS_-bXBkPCMfufXM7vYbJWeS4z) di Drive berisi 369 jar, 304 di antaranya cocok dengan referensi repo (termasuk `jackson-databind-2.18.1.jar`, `flatlaf-2.6.jar`, `KhanzaSecurity16bit.jar`) | Drive `KhanzaHMSWindows/lib` |
| **2 jar tambahan** | `calendar-1.jar` dan `calendar-src-1.jar` **tidak ada** di folder `lib` Drive (yang ada `calendar.jar`, `calendar-src.jar`, `jcalendar-1.4.jar`); siapkan terpisah atau sesuaikan dua baris referensi di `project.properties` | Perlu dicari / disesuaikan |
| **MySQL/MariaDB + HeidiSQL + XAMPP** | Database bernama `sik`; `webapps` diletakkan di `xampp/htdocs` | Panduan [Wiki](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki) |

### 6.2 Langkah build

```mermaid
flowchart TD
  A["Clone / unduh master GitHub"] --> B["Siapkan folder lib<br/>dari Drive + 2 jar calendar"]
  B --> C["Atur file.reference.*<br/>di nbproject/project.properties"]
  C --> D["NetBeans: Clean and Build<br/>(JDK 25 + Ant)"]
  D --> E["dist/SIMRSKhanza.jar<br/>+ report, setting, suara, gambar"]
  E --> F["Salin sebagai khanza.jar<br/>+ lib + webapps + launcher"]
  F --> G["Uji di staging → produksi"]
```

1. Unduh atau clone repo ke folder kerja, misalnya `C:\khanza\SIMRS-Khanza`, lalu catat hash commit yang dipakai (mis. `2c42789`).
2. Unduh isi folder [`lib`](https://drive.google.com/drive/folders/1TV8RCdlS_-bXBkPCMfufXM7vYbJWeS4z) dari Drive. Pilih salah satu cara memetakan path:
   - **Tanpa mengubah 306 baris:** di Windows buat folder `C:\Users\windiartonugroho\Lib`, lalu salin semua jar ke sana. Path `/Users/windiartonugroho/Lib/...` di Ant dipetakan ke akar drive yang sama (`C:\Users\windiartonugroho\Lib\...`).
   - **Atau ubah path massal:** ganti `/Users/windiartonugroho/Lib/` di `nbproject/project.properties` menjadi folder `lib` Anda, mis. `C:/khanza/lib/`.
   - Lengkapi `calendar-1.jar` dan `calendar-src-1.jar`, atau hapus/sesuaikan kedua referensi itu bila build tidak membutuhkannya.
3. Buka proyek di **NetBeans** (`File > Open Project` -> folder repo), lalu pilih **Clean and Build**. Bisa juga dari command line dengan Ant (`ant clean jar` atau `ant dist`) pada folder proyek. [`manifest.mf`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/manifest.mf) sudah berisi `Add-Opens: java.base/java.lang`.
4. Hasil utama ada di `dist/SIMRSKhanza.jar`. [`build.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/build.xml) otomatis menyalin `report/*.jrxml,*.jasper`, `setting/*.xml,*.png,*.jpg`, `suara/*.mp3`, dan `gambar/*.png,*.jpg` saat build. **Catatan kecil:** di target `-post-jar`, folder `gambar/` disalin ke `${build.dir}/gambar`, bukan `${dist.dir}/gambar`, jadi salin manual `gambar/` ke `dist/` bila pakai hasil build langsung.
5. Untuk menyerupai paket resmi Drive: salin `dist/SIMRSKhanza.jar` sebagai `khanza.jar`, lalu sertakan `lib`, `report`, `setting`, `suara`, `gambar`, `webapps`, launcher `.bat`/`.sh`, dan `sik.sql`.

### 6.3 Update database RS yang sudah berjalan

- `sik.sql` di GitHub adalah **dump penuh** (~13,6 MB) berisi `DROP TABLE` / `CREATE TABLE` beserta data contoh. **Jangan mengimpornya ke database produksi**, karena data pasien dan transaksi akan tertimpa.
- Untuk DB live, ambil **hanya perubahan skema** dari diff (mis. penambahan `KEY`/`INDEX`), lalu jalankan sebagai `ALTER TABLE ... ADD INDEX ...` setelah **backup penuh** (`mysqldump`). Contoh dari commit `2c42789`: `ALTER TABLE bridging_sep ADD INDEX no_kartu (no_kartu);` dan seterusnya sesuai 11 index di bagian 5.
- Cara alternatif: bandingkan struktur DB produksi dengan `sik.sql` memakai `mysqldump --no-data` + diff atau *Compare Structure* di HeidiSQL, lalu terapkan hanya perbedaan yang diperlukan.
- Untuk **instalasi baru** (database `sik` kosong), `sik.sql` mentah dari GitHub atau Drive boleh di-import lewat HeidiSQL sesuai panduan [Wiki](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki).

### 6.4 Pasang dan periksa hasilnya

1. Ikuti alur instalasi [Wiki](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki): pasang JRE/JDK 25 dan XAMPP, import `sik.sql` (untuk instalasi bersih), taruh `webapps` di `xampp/htdocs`, jalankan `Aplikasi.bat` / `Aplikasi.sh`, `AntrianLoket.bat`, `AntrianPoli.bat`.
2. Atur koneksi client-server di `setting/database.xml` dan `setting/database.ini`: ganti `localhost` dengan IP server bila client dan server berbeda mesin, setelah mengatur hak akses user MySQL di server database.
3. `KhanzaUpdater` yang ada di repo memakai [`settingupdate/config.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaUpdater/settingupdate/config.xml) (`URLSERVERUPDATE`, `AUTOUPDATESISTEM`, `DEFAULTAPLIKASIRUN`) dan [`version.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaUpdater/settingupdate/version.xml) (`VERSION` 3.18). Ini **mekanisme updater milik masing-masing RS**, bukan penanda versi rilis bulanan YASKI.
4. Sebelum dipakai produksi: backup database + folder instalasi + `setting/`, pastikan commit yang dipilih bukan WIP, uji menu kritis (pendaftaran, antrean Mobile JKN, billing, farmasi, bridging BPJS), dan simpan hash commit agar bisa kembali ke build Drive terakhir bila ada masalah.

---

## 7. Daftar rilis berversi di GitHub

Ini penanda fitur/catatan rilis resmi, **bukan paket unduhan**. Semua tanggal berikut dari halaman [Releases](https://github.com/mas-elkhanza/SIMRS-Khanza/releases), diurutkan terbaru.

| Tanggal rilis | Tag | Judul / perubahan utama | Tautan |
|---|---|---|---|
| 2026-03-16 | `V2026.04.01` | Rilis Apotek Online BPJS, perbaikan konsumsi RAM client, CPU & RAM server, optimasi query | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/V2026.04.01) |
| 2023-01-31 | `v2023.01.31` | Menu Manajemen Barang Dapur Kering & Basah, pemisahan stok dapur, fitur `[F]` | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2023.01.31) |
| 2022-02-25 | `v2022.02.25` | Permintaan Resep Pulang, Permintaan Stok Obat Pasien, Resume Medis Multy QRCode DPJP | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2022.02.25) |
| 2022-02-15 | `v2022.02.15` | Telaah Resep & Penyerahan Resep Elektronik, antrian farmasi | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2022.02.15) |
| 2021-02-08 | `v2021-02-09` | Laboratorium Patologi Anatomi (permintaan, validasi, laporan, riwayat perawatan) | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2021-02-09) |
| 2021-01-14 | `v2021-01-14` | Relatif Value Price (RVP) Pasien BPJS, upload umpan balik, pengaturan resep via `database.xml` | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2021-01-14) |
| 2020-12-08 | `v2020-12-08` | **Rilis versi Desember 2020**: Demografi Umur Kunjungan, Dosis Radiologi, Skrining Gizi Lanjut, ODD Rawat Inap, kepegawaian | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-12-08) |
| 2020-10-04 | `v2020-10-04` | Update Keuangan & Akuntansi: rekening jurnal otomatis, billing parsial | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-10-04) |
| 2020-05-05 | `v2020-05-05` | Menu Deteksi Dini Corona | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-05-05) |
| 2020-05-02 | `v2020-05-02` | Bayar Piutang Toko / Minimarket / Koperasi | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-05-02) |
| 2020-04-28 | `v2020-04-28` | Penilaian Awal Keperawatan Rawat Jalan Gigi & Mulut | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-04-28) |
| 2020-04-25 | `v2020-04-25` | Integrasi Data Covid INACBG, SIRS Kemenkes | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-04-25) |
| 2020-04-10 | `v2020-04-11` | Fitur Toko / Minimarket / Koperasi RS/Klinik (terbatas) | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/v2020-04-11) |
| 2019-12-28 | `@SIMRS` | Perombakan fitur apotek: nomor batch & faktur, FEFO, menu hibah obat; **memuat tautan folder rilis terbaru** | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/%40SIMRS) |
| 2019-09-24 | `24.10.2019` | Menu Resume Pasien + tabel `resume_pasien` | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/24.10.2019) |
| 2019-09-18 | `18.09.2019` | Laporan Operasi + kolom Tagihan Operasi | [release](https://github.com/mas-elkhanza/SIMRS-Khanza/releases/tag/18.09.2019) |

**Arsip komunitas (bukan rilis resmi mas-elkhanza):** fork [basoro/SIMKES](https://github.com/basoro/SIMKES/releases) punya 6 paket ZIP siap pakai untuk Juni 2019 sampai Mei 2021, misalnya `SIMRS-Khanza-Master.zip` (Agustus 2020, 233,5 MB). Cocok untuk kebutuhan arsip lama, bukan versi terkini.

---

## 8. Cara cek versi yang sedang dipakai

1. **Di folder Drive:** buka folder OS yang dipakai, lihat kolom *Last modified* pada `khanza.jar` dan `sik.sql` (Desember 2026 = `Dec 21`). Bandingkan dengan tanggal file di instalasi RS.
2. **Di server/update RS:** aplikasi `KhanzaUpdater` membaca nomor versi dari `version.html` di alamat `URLSERVERUPDATE` yang diatur di `settingupdate/config.xml` (bawaan repo: `192.168.128.4/webapps/serverupdate`). Jadi angka versi di menu updater bergantung konfigurasi server masing-masing RS, bukan nomor versi global BPJS/YASKI.
3. **Di kode sumber:** cek commit terbaru di [master](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/). Per 26 Des 2026 commit terakhir `2c42789` bertanggal 26 Des 2026. Bila RS memakai build mandiri, simpan hash commit ini berdampingan dengan tanggal build.

---

## 9. Template penambahan rilis berikutnya

Saat rilis Januari (atau bulan lain) tersedia, tambahkan satu baris di tabel bagian 4 tanpa menghapus baris lama:

```markdown
| Januari 2027 | `khanza.jar` & `sik.sql`: <tanggal di Drive> | <tautan folder / tautan Januari jika dibuat terpisah> | <perubahan utama dari catatan rilis / hash commit yang dibuild> |
```

Kalau pembuat membuat folder Drive baru khusus Januari, simpan tautan folder itu di sini dan tandai folder lama sebagai rilis Desember. Kalau file hanya diperbarui di folder yang sama, simpan **tanggal file** sebagai pembeda versi dan arsipkan salinan lokal bila perlu rollback.

---

## 10. Yang belum dipastikan

- **Tautan rilis Januari belum ada** sampai pembuat/YASKI mengumumkannya; jangan menebak alamat folder.
- Folder Drive `Sofware SIMRSKhanza` bersifat **live/update in-place**, jadi tidak ada arsip publik per bulan untuk Desember 2026 dan sebelumnya di Drive resmi.
- Tahun pada label `Dec 21` / `Nov 11` di Drive tidak ditampilkan; disimpulkan sebagai 2026 dari tanggal pemeriksaan 26 Des 2026.
- Belum ada catatan perubahan resmi tertulis untuk build Desember 2026 di halaman Releases GitHub; rincian fitur hanya bisa dibaca dari riwayat commit dan perbandingan file.
- Build mandiri dari `master` **belum dijalankan langsung** di panduan ini; langkah di bagian 6 disusun dari konfigurasi build repo dan isi folder `lib` Drive. Dua referensi jar (`calendar-1.jar`, `calendar-src-1.jar`) belum ditemukan di folder `lib` Drive dan perlu disiapkan atau disesuaikan saat build pertama kali.
- Status stabilitas commit `Belum fix, PCRA` belum dikonfirmasi lewat UAT; jangan langsung dipakai di produksi tanpa pengujian.

---

## Sumber

- [Repositori resmi mas-elkhanza/SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza) (README.TXT, 26 Des 2026)
- [Commits master](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/), [riwayat `sik.sql`](https://github.com/mas-elkhanza/SIMRS-Khanza/commits/master/sik.sql), dan [commit `2c42789`](https://github.com/mas-elkhanza/SIMRS-Khanza/commit/2c42789) (26 Des 2026)
- [Halaman Releases GitHub](https://github.com/mas-elkhanza/SIMRS-Khanza/releases) & [API Releases](https://api.github.com/repos/mas-elkhanza/SIMRS-Khanza/releases)
- [Konfigurasi build: `nbproject/project.properties`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/nbproject/project.properties), [`nbproject/project.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/nbproject/project.xml), [`build.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/build.xml), [`manifest.mf`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/manifest.mf)
- [Wiki resmi SIMRS-Khanza (Home / Cara Install)](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki)
- [Folder root unduhan](https://drive.google.com/drive/folders/0ByL--Jg6bdF7RG1NSlVTT2ZPODg), [folder build Sofware SIMRSKhanza](https://drive.google.com/drive/folders/1ZHjMZc3ZeM_92zbkyq8cRJ6qSuOzsdA-), subfolder [Windows](https://drive.google.com/drive/folders/1jXuvoJlvwURlDkeTCbZo_Xuj16QznJkI), [Linux](https://drive.google.com/drive/folders/1CskGfpj45DyF7vxVhPR4U9pE_Fz9L30R), [Mac](https://drive.google.com/drive/folders/1-5mMaKFwah7Msry9fs_v-kJq1RbZWnAj), dan [folder `lib`](https://drive.google.com/drive/folders/1TV8RCdlS_-bXBkPCMfufXM7vYbJWeS4z) (dibaca langsung 26 Des 2026)
- [KhanzaUpdater/settingupdate/config.xml](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaUpdater/settingupdate/config.xml) & [version.xml](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaUpdater/settingupdate/version.xml)
- [YASKI - Yayasan SIMRS Khanza Indonesia](https://www.yaski.or.id/)
- [Basoro - SIMRS Khanza (penjelasan Final Release / Pre-release)](https://basoro.id/simrs-khanza/) & [fork basoro/SIMKES releases](https://github.com/basoro/SIMKES/releases)