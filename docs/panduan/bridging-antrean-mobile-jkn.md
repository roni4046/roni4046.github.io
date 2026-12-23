# Panduan Bridging Antrean Online Mobile JKN

Bridging Mobile JKN di RSU Budi Asta bekerja **dua arah**. Aplikasi Mobile JKN tidak pernah menyentuh SIMRS langsung: BPJS memanggil webservice `api-bpjsfktl` di VPS kami, webservice itu menulis ke database Khanza, lalu service Java `KhanzaHMSServiceMobileJKN` mengirim balik status antrean ke BPJS. `api-bpjsfktl` saja tidak cukup, kedua sisi harus berjalan dan memakai database yang sama.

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

Kalau service Java mati, tombol di menu SIMRS tetap bisa mengubah status di database lokal, tetapi **BPJS belum menerima apa pun**. Karena itu `statuskirim = Sudah` baru setengah cerita; kebenaran akhir ada di kolom **Status** pada menu Antrean Per Tanggal yang ditarik dari server BPJS.

## Alamat webservice RS yang dipakai

Ini alamat yang dipanggil BPJS untuk masuk ke rumah sakit kami:

```text
https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/
```

| Yang dicek | Hasil |
|---|---|
| DNS `rsubudiasta.simkeskhanza.com` | Mengarah ke `103.165.41.58` |
| HTTPS port `5000` | Aktif, sertifikat valid atas nama host tersebut, server LiteSpeed |
| `GET .../webapps/api-bpjsfktl/` | HTTP `200`, halaman sambutan **RUMAH SAKIT UMUM BUDI ASTA 2026** |
| Alamat tanpa `/` di belakang | Redirect `301` ke versi dengan `/` |
| `GET .../webapps/api-bpjsfktl/auth` tanpa header | HTTP `201`, JSON `Username dan Password wajib diisi..!!` |

Balasan `201` pada `/auth` itu **normal** untuk request tanpa kredensial. Artinya route, `.htaccess`, rewrite, validasi login, dan koneksi database awal sudah bekerja. `index.php` tidak perlu diubah untuk alamat ini, dan `conf.php` juga tidak perlu diubah selama database Khanza yang dipakai memang benar.

**Yang wajib dipastikan ke BPJS:**

1. Daftarkan **URL dasar** di atas, yang diakhiri `/`, bukan `.../auth` dan bukan `.../ambilantrean`. Endpoint login token tetap `.../webapps/api-bpjsfktl/auth`.
2. Tanyakan ke PIC BPJS apakah skema `https://domain:5000` didukung. Contoh di repo SIMRS Khanza hanya menunjukkan HTTP dan port umum.
3. Pastikan `103.165.41.58` atau domain tersebut sudah masuk **whitelist BPJS**. HTTP `200` hanya membuktikan endpoint bisa diakses dari internet, bukan sudah diterima BPJS.
4. Pastikan username dan password BPJS di tabel `password_asuransi` sama dengan yang diserahkan ke BPJS. Pengecekan ini butuh kredensial asli.

## Arah keluar: `setting/database.xml`

File ini mengatur pengiriman dari SIMRS ke API BPJS. Ada banyak salinan `database.xml` (client SIMRS, `KhanzaHMSServiceMobileJKN`, service FKTP), jadi samakan salinan yang dipakai proses yang berjalan.

| Key | Isi | Bentuk di file |
|---|---|---|
| `URLAPIMOBILEJKN` | `https://apijkn.bpjs-kesehatan.go.id/antreanrs` | Teks biasa |
| `CONSIDAPIMOBILEJKN`, `SECRETKEYAPIMOBILEJKN`, `USERKEYAPIMOBILEJKN` | Kredensial antrean RS dari BPJS | Terenkripsi, dibaca `koneksiDB.java` lewat `EnkripsiAES` |
| `ADDANTRIANAPIMOBILEJKN` | `yes` / `no` | Teks biasa. `yes` memicu pembuatan antrean otomatis saat registrasi, bukan syarat menerima booking Mobile JKN |
| `URLMOBILEJKNFKTP` | `https://apijkn.bpjs-kesehatan.go.id/antreanfktp` | Teks biasa |
| `CONSIDMOBILEJKNFKTP`, `SECRETKEYMOBILEJKNFKTP`, `USERKEYMOBILEJKNFKTP` | Kredensial FKTP | Terenkripsi |
| `USERMOBILEJKNFKTP`, `PASSMOBILEJKNFKTP` | User dan password Basic auth FKTP | Terenkripsi |

**Aturan yang sering tertukar:** `URLAPIMOBILEJKN` dan `URLMOBILEJKNFKTP` tetap menunjuk ke **API BPJS**, bukan ke URL VPS kami. URL VPS adalah alamat yang dipakai BPJS untuk memanggil webservice RS. Jangan menaruh kredensial mentah di XML atau membagikannya lewat tangkapan layar.

## Arah masuk: folder `api-bpjsfktl`

Nama folder persis **`api-bpjsfktl`** (pakai tanda hubung), bukan `apibpjsfktl`. Di VPS ini letaknya di `/webapps/api-bpjsfktl/` pada port `5000`. Isinya tiga berkas utama:

| Berkas | Tugas |
|---|---|
| `index.php` | Pintu semua request dan daftar endpoint |
| `conf.php` | Koneksi database dan pengambilan akun BPJS |
| `.htaccess` | Mengubah alamat seperti `/ambilantrean` jadi `index.php?url=ambilantrean` |

**`conf.php`** memakai konstanta sendiri dan **tidak membaca `database.xml`**:

```php
define('DB_HOST', 'localhost'); // ganti sesuai host database Khanza
define('DB_USER', 'root');      // user database
define('DB_PASS', '');          // password database
define('DB_NAME', 'sik');       // nama database
```

Ekstensi PHP `mysqli` harus aktif. Username dan password BPJS tidak ditulis di `conf.php`, melainkan diambil dari tabel `password_asuransi` lewat `aes_decrypt`, dan diisi melalui menu **Setup Password BPJS** di SIMRS Khanza.

**`index.php`** tidak perlu diubah hanya untuk mengganti IP atau domain. Syaratnya: Apache mengaktifkan `mod_rewrite` dan mengizinkan `.htaccess` (`AllowOverride All` atau minimal `FileInfo`). Kalau memakai Nginx, `.htaccess` tidak dibaca, jadi perlu rewrite ke `index.php?url=...` di konfigurasi Nginx dan memastikan `apache_request_headers()` tersedia di PHP-FPM.

**Cara login ke webservice ini:**

- `GET /auth` memakai header `x-username` dan `x-password`, lalu membalas token JWT (kunci sementara).
- Semua `POST` memakai header `x-username` dan `x-token`. Salah user atau token membalas kode `201`.

Endpoint yang dilayani `index.php`:

| Endpoint | Fungsi |
|---|---|
| `GET /auth` | Ambil token |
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

Data master yang harus siap di database Khanza: `password_asuransi`, `maping_poli_bpjs`, `maping_dokter_dpjpvclaim`, `jadwal`, serta tabel antrean Mobile JKN dari `sik.sql` seperti `referensi_mobilejkn_bpjs`, `referensi_mobilejkn_bpjs_batal`, dan `referensi_mobilejkn_bpjs_taskid`.

## Apa yang berubah di database pada tiap kejadian

| Kejadian dari Mobile JKN | Route di `api-bpjsfktl` | Yang berubah di DB Khanza | Muncul di menu |
|---|---|---|---|
| **Pasien belum terdaftar** | `ambilantrean` balas `202 Data pasien ini tidak ditemukan`, lalu BPJS panggil `POST /pasienbaru` | `INSERT pasien` + `set_no_rkm_medis` | Belum ada antrean, pasien bisa lanjut ambil antrean |
| **Ambil antrean** | `POST /ambilantrean` | `INSERT referensi_mobilejkn_bpjs` (`status='Belum'`, `validasi='0000-00-00 00:00:00'`, `statuskirim='Belum'`) + `INSERT reg_periksa` | Menu 3 Referensi Pendaftaran, lalu dibaca Menu 1 dan 2 |
| **Checkin** | `POST /checkinantrean` | `UPDATE referensi_mobilejkn_bpjs SET status='Checkin', validasi=now()` + `UPDATE reg_periksa SET jam_reg=current_time()` | Menu 3 berubah `Checkin` |
| **Batal dari pasien** | `POST /batalantrean` | `UPDATE referensi_mobilejkn_bpjs SET status='Batal', validasi=now()` + `DELETE reg_periksa` + `INSERT referensi_mobilejkn_bpjs_batal` (`statuskirim='Belum'`) | Menu 3 status `Batal`, Menu 4 Batal Pendaftaran |
| **Batal dari admin Menu 3** | Tidak ada route, murni tombol di desktop | `UPDATE referensi_mobilejkn_bpjs SET status='Batal'` + `INSERT ..._batal` (`Dibatalkan Oleh Admin`, `statuskirim='Belum'`). `reg_periksa` **tidak dihapus** | Menu 4 mencatat, lalu service kirim batal ke BPJS |

**Syarat `ambilantrean` supaya diterima:** nomor kartu 13 digit, NIK 16 digit, tanggal tidak mundur, jam praktek cocok dengan tabel `jadwal`, kuota belum penuh, poli dan dokter cocok lewat `maping_poli_bpjs` dan `maping_dokter_dpjpvclaim`, pasien dicari dari `pasien` memakai NIK + nomor kartu, `nomorreferensi` yang sama tidak masih `Belum`/`Checkin`, dan pasien belum punya `reg_periksa` di tanggal, poli, serta dokter yang sama. Bila lolos, balas `200` berisi `kodebooking`, `nomorantrean`, `angkaantrean`, `estimasidilayani`, dan sisa kuota.

**Checkin** cuma jalan bila booking masih `Belum` dan waktunya dalam rentang sekitar satu jam sebelum sampai sesudah jam mulai. **Batal dari pasien** cuma jalan bila booking masih `Belum`, tanggal tidak mundur, dan belum `Checkin`.

## Service pengirim balik ke BPJS

`KhanzaHMSServiceMobileJKN` membaca baris lokal yang `statuskirim='Belum'`:

- Dari `referensi_mobilejkn_bpjs`, kirim `POST /antrean/add`. Setelah BPJS membalas `200` atau `208`, baris ditandai `Sudah`.
- Dari `referensi_mobilejkn_bpjs_batal`, kirim `POST /antrean/batal`, ditandai `Sudah`, lalu kirim **Task ID 99** ke `/antrean/updatewaktu`.
- Task ID 3 sampai 7 dan antrean farmasi juga ditangani di service ini.

Ada satu celah pada query `/antrean/add`: filter hanya memakai `statuskirim='Belum'`, tanpa filter `status='Belum'`. Jadi bila pasien batal sebelum service sempat mengirim booking, service tetap bisa mencoba `/antrean/add` untuk booking yang statusnya sudah `Batal`. Ini temuan dari kode sumber, belum diuji langsung ke BPJS.

## Enam menu desktop: mana yang langsung ke BPJS

Ketik `jkn` di kolom **Tampilkan Menu** pada Menu Utama SIMRS Khanza. Enam ikon yang muncul tidak semuanya berbicara langsung ke BPJS.

| Menu | Class | Sumber data | Panggil BPJS langsung? |
|---|---|---|---|
| Task ID Mobile JKN | `BPJSTaskIDMobileJKN`, `BPJSCekKodeBooking` | `referensi_mobilejkn_bpjs` + `reg_periksa` | Ya, `POST /antrean/getlisttask` per booking |
| Antrean Per Tanggal Mobile JKN | `BPJSAntreanPerTanggal` | Tanggal unik dari `reg_periksa.tgl_registrasi` lokal | Ya, `GET /antrean/pendaftaran/tanggal/{tgl}` per tanggal lokal |
| Referensi Pendaftaran Mobile JKN | `MobileJKNReferensiPendaftaran` | `referensi_mobilejkn_bpjs` + `pasien` | **Tidak**, tombol Checkin/Belum/Batal hanya menulis DB lokal |
| Batal Pendaftaran Mobile JKN | `MobileJKNPembatalanPendaftaran` | `referensi_mobilejkn_bpjs_batal` + `pasien` | **Tidak**, baca log lokal, tidak menampilkan NIK, No.Kartu, atau No.HP |
| Referensi Poli Mobile JKN FKTP | `MobileJKNFKTPReferensiPoli` | `URLMOBILEJKNFKTP` | Ya, `GET /ref/poli/tanggal/{tgl}` |
| Referensi Dokter Mobile JKN FKTP | `MobileJKNFKTPReferensiDokter` | `URLMOBILEJKNFKTP` | Ya, `GET /ref/poli/tanggal/{tgl}`, lalu `GET /ref/dokter/kodepoli/{kodepoli}/tanggal/{tgl}` |

Dua catatan pada Menu 2: panel total hanya menghitung status `Belum dilayani` dan `Selesai dilayani`, jadi status seperti `Batal` tetap tampil di tabel tetapi tidak masuk total. Angka `SEP Terbit` dihitung dari tabel lokal `bridging_sep` dan `bridging_sep_internal`, bukan dari hasil scan BPJS. Dua menu FKTP wajar kosong di RSU Budi Asta karena kami fasilitas tingkat lanjut (FKRTL) dan tidak mengisi kredensial FKTP.

## Urutan cek saat bridging bermasalah

1. **Cek DNS dan HTTPS.** Pastikan `rsubudiasta.simkeskhanza.com` mengarah ke `103.165.41.58` dan port `5000` bisa dijangkau.
2. **Cek halaman sambutan.** Buka `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/`, harus `200` dengan sambutan RS Budi Asta. Pakai `/` di akhir agar tidak kena redirect `301`.
3. **Cek `/auth`.** Tanpa header harus balas `201` dengan pesan `Username dan Password wajib diisi..!!`. Kalau error lain, periksa `.htaccess`, `mod_rewrite`, dan `conf.php`.
4. **Cek akun BPJS.** Di menu **Setup Password BPJS**, pastikan username dan password di `password_asuransi` sama dengan yang didaftarkan ke BPJS. Uji login `/auth` dengan `x-username` dan `x-password` asli.
5. **Cek arah `database.xml`.** `URLAPIMOBILEJKN` tetap ke `https://apijkn.bpjs-kesehatan.go.id/antreanrs`. Samakan salinan yang dipakai client dan service yang berjalan.
6. **Cek service Java.** Pastikan `KhanzaHMSServiceMobileJKN` berjalan, lalu lihat baris `statuskirim='Belum'` dan log balasan BPJS.
7. **Cek penerimaan BPJS.** Konfirmasi ke PIC BPJS soal dukungan HTTPS port `5000` dan whitelist `103.165.41.58`.
8. **Cek kebenaran akhir di server BPJS.** Buka **Antrean Per Tanggal Mobile JKN** dan lihat kolom **Status**. Bila masih belum berubah, jangan anggap antrean atau pembatalan sudah diproses BPJS hanya karena `Status Kirim` lokal berbunyi `Sudah`.

## Checklist bridging

- [ ] URL dasar dengan `/` sudah didaftarkan ke BPJS, bukan `/auth`
- [ ] Skema `https://domain:5000` sudah dikonfirmasi didukung BPJS
- [ ] IP `103.165.41.58` atau domain sudah masuk whitelist BPJS
- [ ] `conf.php` menunjuk ke database Khanza yang benar dan ekstensi `mysqli` aktif
- [ ] Kredensial di `password_asuransi` sama dengan yang diserahkan ke BPJS
- [ ] `URLAPIMOBILEJKN` dan `URLMOBILEJKNFKTP` menunjuk ke API BPJS, bukan ke VPS
- [ ] Salinan `database.xml` di client dan service sudah sama
- [ ] `KhanzaHMSServiceMobileJKN` berjalan dan tidak ada baris `statuskirim='Belum'` yang menggantung
- [ ] Status akhir sudah dicek di menu Antrean Per Tanggal dari server BPJS

## Catatan keamanan

Karena `api-bpjsfktl` terbuka ke internet, pakai HTTPS dan batasi akses firewall bila BPJS memberikan rentang IP sumber. Jangan pernah menaruh `SECRETKEY`, `CONSID`, `USERKEY`, password `conf.php`, atau token di Git maupun tangkapan layar publik. Hak akses menu yang menampilkan NIK, No.Kartu, dan No.HP saya batasi ke pendaftaran, rekam medis, dan IT.

Terkait: [Enam menu JKN](menu-jkn-mobile.md), [panduan Task ID 1-7](task-id-mobile-jkn.md), [referensi pendaftaran](referensi-pendaftaran-jkn.md), [antrean per tanggal](antrean-per-tanggal-jkn.md), [batal pendaftaran](batal-pendaftaran-jkn.md), dan [database.xml & bridging](../tutorial/database-xml.md).
