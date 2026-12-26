# Panduan Bridging Antrean Online Mobile JKN

Bridging Mobile JKN di RSU Budi Asta bekerja **dua arah**. BPJS tidak pernah menyentuh SIMRS langsung: BPJS memanggil webservice `api-bpjsfktl` di VPS kami, webservice itu menulis ke database Khanza, lalu service Java `KhanzaHMSServiceMobileJKN` mengirim balik status antrean ke BPJS. Karena itu pengerjaannya saya urutkan dalam tiga tahap: **siapkan VPS**, **atur kunci di PC petugas**, lalu **cek menu JKN di SIMRS Khanza**.

```mermaid
flowchart LR
    A["Aplikasi Mobile JKN"] -->|"GET /auth, lalu POST"| B["VPS: api-bpjsfktl/"]
    B -->|"INSERT / UPDATE / DELETE"| C[("DB SIMRS Khanza")]
    C -->|"SELECT"| D["Enam menu SIMRS desktop"]
    C -->|"statuskirim = Belum"| E["KhanzaHMSServiceMobileJKN"]
    E -->|"/antrean/add, /batal,\n/updatewaktu"| F["API BPJS antreanrs"]
    D -->|"baca langsung: menu 1, 2, 5, 6"| F
    D -->|"tulis lokal: menu 3, 4"| C
```

`api-bpjsfktl` saja tidak cukup. Service Java harus ikut berjalan dan memakai database yang sama. Kalau service mati, tombol di menu SIMRS tetap mengubah status lokal, tetapi **BPJS belum menerima apa pun**.

---

## Langkah 1: Siapkan webservice di panel VPS

Tujuan tahap ini adalah memastikan BPJS bisa memanggil webservice RS di `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/`.

### 1a. Buka panel satu, buka File Manager, pastikan folder `api-bpjsfktl`

![File Manager panel VPS memperlihatkan folder api-bpjsfktl](../images/bridging-panel-vps.png)

1. Buka **panel satu** di `panelsatu.simkeskhanza.com:8090`, lalu buka **File Manager** untuk akun `rsubudiasta.simkeskhanza.com`.
2. Lihat kolom **CURRENT PATH**. Di RSU Budi Asta path-nya `/home/rsubudiasta.simkeskhanza.com/public_html/webapps`. Folder `api-bpjsfktl` yang ada di path inilah yang diakses publik lewat `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/`.
3. Pada foto, folder `api-bpjsfktl` sudah ada dengan izin `drwxr-xr-x` dan tanggal ubah `Dec 22 18:00`. Di folder yang sama juga ada dua arsip, `api-bpjsfktl.zip` (`Dec 9`) dan `api-bpjsfktl99.zip` (`Nov 30`). **Jangan tertukar:** yang dipanggil BPJS adalah **folder `api-bpjsfktl`**, bukan kedua file `.zip` itu. Arsipnya hanya cadangan.
4. Klik dua kali folder `api-bpjsfktl`, lalu aktifkan **Show Hidden Files** (Tampilkan Berkas Tersembunyi) di toolbar. Tanpa ini, berkas `.htaccess` tidak terlihat.
5. Pastikan nama folder persis **`api-bpjsfktl`** dengan tanda hubung, bukan `apibpjsfktl`. Nama ini ikut menentukan URL yang didaftarkan ke BPJS, jadi jangan diganti.
6. Di dalam folder pastikan ada tiga berkas ini:

| Berkas | Tugasnya |
|---|---|
| `index.php` | Pintu semua request dan daftar endpoint |
| `conf.php` | Koneksi ke database Khanza dan pengambilan akun BPJS |
| `.htaccess` | Mengubah alamat seperti `/ambilantrean` menjadi `index.php?url=ambilantrean` |

Kalau folder belum ada, unggah arsip lewat tombol **Upload**, klik **Extract**, lalu pastikan hasil ekstraknya menjadi folder `api-bpjsfktl` berisi ketiga berkas di atas. Setelah itu lanjut ke 1b untuk mengedit `conf.php` dan 1c untuk memeriksa `index.php`.

### 1b. Edit `conf.php` untuk koneksi database

Buka `conf.php` lewat File Manager (Edit/Code Editor), lalu samakan empat baris di bagian atas dengan database Khanza yang dipakai SIMRS:

```php
define('DB_HOST', 'localhost'); // ganti sesuai host database Khanza
define('DB_USER', 'root');      // user database
define('DB_PASS', '');          // password database
define('DB_NAME', 'sik');       // nama database
```

| Baris | Cara mengisinya |
|---|---|
| `DB_HOST` | Isi `localhost` kalau database ada di VPS yang sama dengan webserver. Kalau database di server lain, isi IP atau host database dan pastikan MySQL/MariaDB mengizinkan koneksi dari VPS ini. |
| `DB_USER` | User database Khanza. |
| `DB_PASS` | Password database Khanza. |
| `DB_NAME` | Nama database Khanza, di contoh repo `sik`. |

Dua hal yang **tidak** diisi di `conf.php`:

- **Username dan password BPJS.** `conf.php` mengambilnya dari tabel `password_asuransi` lewat `aes_decrypt`, dan diisi melalui menu **Setup Password BPJS** di SIMRS Khanza.
- **Isi `setting/database.xml`.** Webservice PHP ini memakai konstanta `conf.php` sendiri, sama sekali tidak membaca `database.xml`.

Pastikan juga ekstensi PHP **`mysqli`** aktif di VPS, karena `conf.php` memakai `mysqli_connect`. Setelah menyimpan, uji akses diLangkah 1d.

### 1c. Cek `index.php` dan `.htaccess`

Untuk alamat RSU Budi Asta, **`index.php` tidak perlu diubah**. Folder ini tidak menyimpan IP atau domain VPS secara hardcode, dan `.htaccess` sudah mengarahkan semua request ke `index.php?url=$1`.

Yang perlu dipastikan di sisi webserver:

- **Apache:** aktifkan `mod_rewrite` dan izinkan `.htaccess` lewat `AllowOverride All` atau minimal `FileInfo`.
- **Nginx:** `.htaccess` tidak dibaca, jadi tambahkan aturan rewrite ke `index.php?url=...` di konfigurasi Nginx. `index.php` juga memakai `apache_request_headers()`, jadi pastikan fungsi itu tersedia di PHP-FPM atau disesuaikan dengan pembaca header dari `$_SERVER`.

Endpoint yang dilayani `index.php`:

| Endpoint | Fungsi |
|---|---|
| `GET /auth` | Ambil token dengan header `x-username` dan `x-password` |
| `POST /statusantrean` | Cek status antrean |
| `POST /ambilantrean` | Pasien ambil antrean |
| `POST /checkinantrean` | Pasien checkin |
| `POST /batalantrean` | Pasien batal antrean |
| `POST /sisaantrean` | Sisa kuota antrean |
| `POST /jadwaloperasirs` | Jadwal operasi RS |
| `POST /jadwaloperasipasien` | Jadwal operasi pasien |
| `POST /pasienbaru` | Daftarkan pasien baru |
| `POST /ambilantreanfarmasi` | Ambil antrean farmasi |
| `POST /statusantreanfarmasi` | Cek status antrean farmasi |

Cara login ke webservice ini: `GET /auth` memakai `x-username` dan `x-password`, lalu membalas token JWT (kunci sementara). Semua `POST` setelahnya wajib membawa `x-username` dan `x-token`. Salah user atau token membalas kode `201`.

### 1d. Uji alamat lalu daftarkan ke BPJS

Buka alamat di browser dan bandingkan dengan hasil pemeriksaan di RSU Budi Asta:

| Yang dicek | Hasil yang benar |
|---|---|
| DNS `rsubudiasta.simkeskhanza.com` | Mengarah ke `103.165.41.58` |
| `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/` | HTTP `200`, halaman sambutan **RUMAH SAKIT UMUM BUDI ASTA 2026** |
| Tanpa `/` di akhir alamat | Redirect `301` ke versi dengan `/` |
| `.../webapps/api-bpjsfktl/auth` tanpa header | HTTP `201`, JSON `Username dan Password wajib diisi..!!` |

Balasan `201` pada `/auth` itu **normal** untuk request tanpa kredensial. Artinya route, `.htaccess`, rewrite, validasi login, dan koneksi database awal sudah bekerja.

**Yang didaftarkan ke BPJS** adalah URL dasar yang diakhiri `/`:

```text
https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/
```

Bukan `.../auth` dan bukan `.../ambilantrean`. Endpoint login token tetap `.../webapps/api-bpjsfktl/auth`. Sebelum menganggap selesai, konfirmasikan tiga hal ke PIC BPJS: dukungan skema `https://domain:5000`, whitelist `103.165.41.58` atau domain tersebut, dan kesamaan username/password di `password_asuransi` dengan kredensial yang diserahkan. HTTP `200` hanya membuktikan endpoint bisa diakses dari internet, bukan sudah diterima BPJS.

---

## Langkah 2: Atur kunci API di PC petugas (`setting/database.xml`)

Tujuan tahap ini adalah mengatur arah **keluar**, dari SIMRS Khanza ke API BPJS. File yang diedit ada di folder instalasi SIMRS Khanza pada PC petugas, tepatnya `setting/database.xml`. Buka dengan Notepad seperti pada foto di bawah.

![Contoh isi database.xml di PC petugas](../images/bridging-database-xml.png)

Lima baris yang terlihat pada foto:

| Entry | Isi | Keterangan |
|---|---|---|
| `URLAPIMOBILEJKN` | `https://apijkn.bpjs-kesehatan.go.id/antreanrs` | Teks biasa. Pakai URL produksi, bukan `antreanrs_dev`, dan **bukan URL VPS** |
| `SECRETKEYAPIMOBILEJKN` | Kredensial terenkripsi dari BPJS | Di foto sengaja ditutup hitam. Nilainya disimpan terenkripsi oleh Khanza, dibaca `koneksiDB.java` lewat `EnkripsiAES` |
| `CONSIDAPIMOBILEJKN` | Cons ID terenkripsi dari BPJS | Sama, jangan ditulis sebagai teks biasa |
| `USERKEYAPIMOBILEJKN` | User key terenkripsi dari BPJS | Sama, jangan ditulis sebagai teks biasa |
| `ADDANTRIANAPIMOBILEJKN` | `yes` | Sesuai foto. `yes` memicu pembuatan antrean otomatis saat registrasi pasien; bukan syarat untuk menerima booking Mobile JKN |

Aturan yang paling sering tertukar: **`URLAPIMOBILEJKN` tetap menunjuk ke API BPJS**, sedangkan URL VPS di Langkah 1 adalah alamat yang dipakai BPJS untuk memanggil kita. Keduanya berbeda arah.

Kalau nanti memakai dua menu FKTP, isi juga `URLMOBILEJKNFKTP` dengan `https://apijkn.bpjs-kesehatan.go.id/antreanfktp` beserta kredensial FKTP-nya (`CONSIDMOBILEJKNFKTP`, `SECRETKEYMOBILEJKNFKTP`, `USERKEYMOBILEJKNFKTP`, `USERMOBILEJKNFKTP`, `PASSMOBILEJKNFKTP`). Di RSU Budi Asta sebagai rumah sakit umum, dua menu FKTP wajar kosong.

Perhatikan juga adanya **banyak salinan `database.xml`**: di client SIMRS, di `KhanzaHMSServiceMobileJKN/setting/database.xml`, dan di service FKTP. Samakan salinan yang benar-benar dipakai proses yang berjalan. Setelah menyimpan perubahan, jalankan ulang aplikasi atau service terkait agar nilai baru terbaca.

---

## Langkah 3: Cek menu JKN di SIMRS Khanza

Buka SIMRS Khanza di PC petugas. Di **Menu Utama**, ketik `jkn` pada kolom **Tampilkan Menu**. Enam ikon akan muncul seperti pada foto ini.

![Enam menu JKN di Menu Utama SIMRS Khanza](../images/bridging-menu-jkn.png)

| Menu | Yang saya cek | Panggil BPJS langsung? |
|---|---|---|
| **Task ID Mobile JKN** | Urutan Task ID 1-7 dan 99 lewat `/antrean/getlisttask` per booking | Ya |
| **Antrean Per Tanggal Mobile JKN** | Kolom **Status** dari server BPJS lewat `/antrean/pendaftaran/tanggal/{tgl}` | Ya |
| **Referensi Pendaftaran Mobile JKN** | Daftar booking lokal, tombol Checkin / Belum / Batal | Tidak, tulis database lokal saja |
| **Batal Pendaftaran Mobile JKN** | Log batal lokal dan **Status Kirim** | Tidak, baca database lokal saja |
| **Referensi Poli Mobile JKN FKTP** | Kode poli FKTP | Ya, `/ref/poli/tanggal/{tgl}` |
| **Referensi Dokter Mobile JKN FKTP** | Jadwal dan kuota dokter FKTP | Ya, `/ref/poli/tanggal/{tgl}`, lalu `/ref/dokter/kodepoli/{kodepoli}/tanggal/{tgl}` |

Empat menu pertama yang saya pakai harian; dua menu FKTP dibiarkan kosong. Untuk memastikan bridging benar-benar jalan:

1. Buka **Antrean Per Tanggal Mobile JKN**, pilih tanggal hari ini, lalu lihat kolom **Status**. Ini diambil langsung dari server BPJS, jadi menjadi patokan akhir.
2. Buka **Referensi Pendaftaran Mobile JKN** untuk melihat booking yang masuk dari Mobile JKN, dan **Batal Pendaftaran Mobile JKN** untuk melihat `Status Kirim`.
3. Buka **Task ID Mobile JKN** bila perlu menelusuri waktu antrean atau Task ID 99.
4. Kalau `Status Kirim` berbunyi `Sudah` tetapi kolom Status di Antrean Per Tanggal belum berubah, jangan anggap BPJS sudah memproses pembatalan atau antreannya.

---

## Cara kerja di balik layar

### Apa yang berubah di database pada tiap kejadian

| Kejadian dari Mobile JKN | Route di `api-bpjsfktl` | Yang berubah di DB Khanza | Muncul di menu |
|---|---|---|---|
| **Pasien belum terdaftar** | `ambilantrean` balas `202 Data pasien ini tidak ditemukan`, lalu BPJS panggil `POST /pasienbaru` | `INSERT pasien` + `set_no_rkm_medis` | Belum ada antrean, pasien bisa lanjut ambil antrean |
| **Ambil antrean** | `POST /ambilantrean` | `INSERT referensi_mobilejkn_bpjs` (`status='Belum'`, `validasi='0000-00-00 00:00:00'`, `statuskirim='Belum'`) + `INSERT reg_periksa` | Menu 3 Referensi Pendaftaran, lalu dibaca Menu 1 dan 2 |
| **Checkin** | `POST /checkinantrean` | `UPDATE referensi_mobilejkn_bpjs SET status='Checkin', validasi=now()` + `UPDATE reg_periksa SET jam_reg=current_time()` | Menu 3 berubah `Checkin` |
| **Batal dari pasien** | `POST /batalantrean` | `UPDATE referensi_mobilejkn_bpjs SET status='Batal', validasi=now()` + `DELETE reg_periksa` + `INSERT referensi_mobilejkn_bpjs_batal` (`statuskirim='Belum'`) | Menu 3 status `Batal`, Menu 4 Batal Pendaftaran |
| **Batal dari admin Menu 3** | Tidak ada route, murni tombol di desktop | `UPDATE referensi_mobilejkn_bpjs SET status='Batal'` + `INSERT ..._batal` (`Dibatalkan Oleh Admin`, `statuskirim='Belum'`). `reg_periksa` **tidak dihapus** | Menu 4 mencatat, lalu service kirim batal ke BPJS |

Syarat `ambilantrean` supaya diterima: nomor kartu 13 digit, NIK 16 digit, tanggal tidak mundur, jam praktek cocok dengan tabel `jadwal`, kuota belum penuh, poli dan dokter cocok lewat `maping_poli_bpjs` dan `maping_dokter_dpjpvclaim`, pasien ditemukan di `pasien` memakai NIK + nomor kartu, `nomorreferensi` yang sama tidak masih `Belum`/`Checkin`, dan pasien belum punya `reg_periksa` di tanggal, poli, serta dokter yang sama. Bila lolos, balas `200` berisi `kodebooking`, `nomorantrean`, `angkaantrean`, `estimasidilayani`, dan sisa kuota.

Checkin cuma jalan bila booking masih `Belum` dan waktunya dalam rentang sekitar satu jam sebelum sampai sesudah jam mulai. Batal dari pasien cuma jalan bila booking masih `Belum`, tanggal tidak mundur, dan belum `Checkin`.

Data master yang harus siap di database Khanza: `password_asuransi`, `maping_poli_bpjs`, `maping_dokter_dpjpvclaim`, `jadwal`, serta tabel antrean Mobile JKN dari `sik.sql` seperti `referensi_mobilejkn_bpjs`, `referensi_mobilejkn_bpjs_batal`, dan `referensi_mobilejkn_bpjs_taskid`.

### Service pengirim balik ke BPJS

`KhanzaHMSServiceMobileJKN` membaca baris lokal yang `statuskirim='Belum'`:

- Dari `referensi_mobilejkn_bpjs`, kirim `POST /antrean/add`. Setelah BPJS membalas `200` atau `208`, baris ditandai `Sudah`.
- Dari `referensi_mobilejkn_bpjs_batal`, kirim `POST /antrean/batal`, ditandai `Sudah`, lalu kirim **Task ID 99** ke `/antrean/updatewaktu`.
- Task ID 3 sampai 7 dan antrean farmasi juga ditangani di service ini.

Ada satu celah pada query `/antrean/add`: filter hanya memakai `statuskirim='Belum'`, tanpa filter `status='Belum'`. Jadi bila pasien batal sebelum service sempat mengirim booking, service tetap bisa mencoba `/antrean/add` untuk booking yang statusnya sudah `Batal`. Ini temuan dari kode sumber, belum diuji langsung ke BPJS.

Dua catatan pada Antrean Per Tanggal: panel total hanya menghitung status `Belum dilayani` dan `Selesai dilayani`, jadi status seperti `Batal` tetap tampil di tabel tetapi tidak masuk total. Angka `SEP Terbit` dihitung dari tabel lokal `bridging_sep` dan `bridging_sep_internal`, bukan dari hasil scan BPJS.

---

## Urutan cek saat bridging bermasalah

1. **Panel VPS:** pastikan folder `api-bpjsfktl` ada di `/webapps/`, `.htaccess` terlihat, dan `conf.php` menunjuk ke database Khanza yang benar.
2. **Alamat sambutan:** buka `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/`, harus `200` dengan sambutan RS Budi Asta. Pakai `/` di akhir agar tidak kena redirect `301`.
3. **`/auth`:** tanpa header harus balas `201` dengan pesan `Username dan Password wajib diisi..!!`. Kalau error lain, periksa `.htaccess`, `mod_rewrite`, dan `conf.php`.
4. **Akun BPJS:** di menu **Setup Password BPJS**, pastikan username dan password di `password_asuransi` sama dengan yang diserahkan ke BPJS. Uji login `/auth` dengan `x-username` dan `x-password` asli.
5. **`database.xml`:** `URLAPIMOBILEJKN` tetap ke `https://apijkn.bpjs-kesehatan.go.id/antreanrs`. Samakan salinan yang dipakai client dan service yang berjalan.
6. **Service Java:** pastikan `KhanzaHMSServiceMobileJKN` berjalan, lalu lihat baris `statuskirim='Belum'` dan log balasan BPJS.
7. **Penerimaan BPJS:** konfirmasi ke PIC BPJS soal dukungan HTTPS port `5000` dan whitelist `103.165.41.58`.
8. **Kebenaran akhir:** buka **Antrean Per Tanggal Mobile JKN** dan lihat kolom **Status**. Bila masih belum berubah, jangan anggap antrean atau pembatalan sudah diproses BPJS hanya karena `Status Kirim` lokal berbunyi `Sudah`.

## Checklist bridging

- [ ] Folder `api-bpjsfktl` ada di `/webapps/` dengan `index.php`, `conf.php`, dan `.htaccess`
- [ ] `conf.php` menunjuk ke database Khanza yang benar dan ekstensi `mysqli` aktif
- [ ] `index.php` dan `.htaccess` mengarahkan request, Apache `mod_rewrite` aktif
- [ ] URL dasar dengan `/` sudah didaftarkan ke BPJS, bukan `/auth`
- [ ] Skema `https://domain:5000` sudah dikonfirmasi didukung BPJS
- [ ] IP `103.165.41.58` atau domain sudah masuk whitelist BPJS
- [ ] Kredensial di `password_asuransi` sama dengan yang diserahkan ke BPJS
- [ ] `URLAPIMOBILEJKN` dan `URLMOBILEJKNFKTP` menunjuk ke API BPJS, bukan ke VPS
- [ ] Salinan `database.xml` di client dan service sudah sama
- [ ] `KhanzaHMSServiceMobileJKN` berjalan dan tidak ada baris `statuskirim='Belum'` yang menggantung
- [ ] Enam ikon muncul setelah mengetik `jkn` di kolom Tampilkan Menu
- [ ] Status akhir sudah dicek di menu Antrean Per Tanggal dari server BPJS

## Catatan keamanan

Karena `api-bpjsfktl` terbuka ke internet, pakai HTTPS dan batasi akses firewall bila BPJS memberikan rentang IP sumber. Jangan pernah menaruh `SECRETKEY`, `CONSID`, `USERKEY`, password `conf.php`, atau token di Git maupun tangkapan layar publik. Foto `database.xml` di halaman ini sudah saya tutup seluruh nilai kredensialnya, hanya nama `entry` dan `URLAPIMOBILEJKN` yang dibiarkan terbaca. Hak akses menu yang menampilkan NIK, No.Kartu, dan No.HP saya batasi ke pendaftaran, rekam medis, dan IT.

Terkait: [Panduan daftar Mobile JKN (sisi pasien)](daftar-mobile-jkn.md), [Enam menu JKN](menu-jkn-mobile.md), [panduan Task ID 1-7](task-id-mobile-jkn.md), [analisis service KhanzaHMSServiceMobileJKN](analisis-khanzahmsservicemobilejkn.md), [referensi pendaftaran](referensi-pendaftaran-jkn.md), [antrean per tanggal](antrean-per-tanggal-jkn.md), [batal pendaftaran](batal-pendaftaran-jkn.md), dan [database.xml & bridging](../tutorial/database-xml.md).
