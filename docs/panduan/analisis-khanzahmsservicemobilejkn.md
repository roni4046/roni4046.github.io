# Panduan Analisis `KhanzaHMSServiceMobileJKN`: JAR Lama vs GitHub, API Mobile JKN, dan Task ID BPJS

**Ringkasan satu kalimat:** `KhanzaHMSServiceMobileJKN.jar` (5 April 2023) dengan sumber `master` GitHub per 26 Desember 2026 **identik secara logika**, kecuali satu baris estimasi waktu antrean pasien Non-JKN (`no_reg * 10` menit menjadi `no_reg * 5` menit); service ini adalah **pengirim keluar** antrean dan Task ID ke BPJS lewat `URLAPIMOBILEJKN`, bukan penerima callback.

Tanggal analisa: 26 Desember 2026. Sumber: dekompilasi JAR yang dilampirkan pengguna + `master` GitHub `mas-elkhanza/SIMRS-Khanza` commit `48d1a00` + salinan lokal repo. Tidak ada panggilan ke server BPJS produksi; semua temuan bersifat **statis** (dari kode).

---

## 1. Identitas dua artefak

| Aspek | JAR lama (lampiran) | GitHub `master` |
|---|---|---|
| Berkas | `KhanzaHMSServiceMobileJKN.jar` | `KhanzaHMSServiceMobileJKN/` |
| Ukuran | 160.848 byte, 29 entri class | 10 file `.java` + `frmUtama.form` + `setting/database.xml` + `nbproject/` |
| Tanggal | 5 Apr 2023, 09:36:18 WIB (entri ZIP) | `frmUtama.java` terakhir diubah `5abdbc0` (16 Agu 2024); `.form` di `f38eed8` (6 Okt 2026) |
| Manifest | `Created-By: 15.0.1+9-18 (Oracle)`, `Main-Class: khanzahmsservicemobilejkn.KhanzaHMSServiceMobileJKN`, `Class-Path: lib/...` | `javac.source=1.8`, `javac.target=1.8`, `dist.jar=${dist.dir}/KhanzaHMSServiceMobileJKN.jar` |
| Bytecode | Java 8 (versi mayor 52), walau manifest dibuat JDK 15 | Sumber 1.8 |
| Konfigurasi | **Tidak ada** `setting/database.xml` di dalam JAR | Ada contoh, tapi **tidak ikut terkompilasi** ke JAR |

Konsekuensi penting: JAR hanya berisi program; alamat BPJS dan kredensial dibaca saat jalan dari `setting/database.xml` di folder kerja service. Jadi JAR lama yang sama bisa dipakai dengan konfigurasi dev atau produksi tergantung file eksternal itu.

---

## 2. Cara kerja secara keseluruhan

```mermaid
flowchart LR
  A["Pasien di Mobile JKN"] -->|"booking / check-in / batal"| B["Callback VPS RS<br/>api-bpjsfktl/index.php"]
  B --> C[("MySQL Khanza<br/>referensi_mobilejkn_bpjs<br/>_batal / _taskid<br/>reg_periksa, mutasi_berkas,<br/>pemeriksaan_ralan, resep_obat")]
  C -->|"dibaca tiap 10 menit"| D["KhanzaHMSServiceMobileJKN.jar"]
  D -->|"POST + x-cons-id / x-timestamp / x-signature / user_key"| E["URLAPIMOBILEJKN<br/>API Antrean RS BPJS"]
  F["Form desktop BPJSCekKartu, dll."] -->|"/antrean/add langsung"| E
  G["Dialog BPJSTaskIDMobileJKN<br/>BPJSCekKodeBooking"] -->|"/antrean/getlisttask + decrypt"| E
  G --> H["Tampilkan taskname, taskid,<br/>waktu & wakturs dari BPJS"]
```

**Peran masing-masing jalur:**
- **Callback `api-bpjsfktl`** (PHP di VPS) menerima booking, check-in, dan pembatalan dari Mobile JKN, lalu menulis `referensi_mobilejkn_bpjs` / `referensi_mobilejkn_bpjs_batal`. Contoh: `index.php:554` insert booking, `index.php:747` set `status='Checkin'`, `index.php:852-861` set `status='Batal'` + insert `_batal`.
- **Service Java** membaca database lokal, mengirim antrean yang belum terkirim, lalu mengirim UPDATE Task ID sesuai progres kunjungan.
- **Form desktop** (mis. `src/bridging/BPJSCekKartu.java:7900`, `BPJSCekSKDP.java:7188`) juga memanggil `/antrean/add` langsung saat pendaftaran, jadi service berfungsi juga sebagai pengejar (backfill) bagi baris `statuskirim='Belum'`.
- **Dialog Task ID** (`src/bridging/BPJSTaskIDMobileJKN.java`, `BPJSCekKodeBooking.java`) hanya **membaca** daftar Task ID dari BPJS untuk pencocokan, bukan mengirim.

---

## 3. Jadwal dan jendela data di `frmUtama.java`

Sumber: [`frmUtama.java:181-250`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/khanzahmsservicemobilejkn/frmUtama.java#L181-L250).

| Pemicu | Yang terjadi |
|---|---|
| `01:01:01` | Log `TeksArea` dikosongkan; `Tanggal1` dan `Tanggal2` diisi tanggal hari ini |
| Tiap 10 menit, tepat detik `01` (`detik.equals("01") && nilai_menit % 10 == 0`) | Jalankan seluruh siklus kirim antrean + Task ID |
| `Tanggal1 == Tanggal2` | Untuk `/antrean/add` dan `/antrean/batal`, jendela diperluas ke **6 hari ke belakang** (`SUBDATE(Tanggal2, INTERVAL 6 DAY)` s.d. `Tanggal2`) |
| `Tanggal1 != Tanggal2` | Pakai rentang `Tanggal1` s.d. `Tanggal2` apa adanya |
| Hari kerja | `Calendar.DAY_OF_WEEK` dipetakan `AKHAD`, `SENIN`, ..., `SABTU`; dipakai query `jadwal.hari_kerja` pada jalur Non-JKN |

Koneksi DB di-refresh tiap siklus lewat `koneksi = koneksiDB.condb()` (`frmUtama.java:249`), membaca `setting/database.xml` relatif terhadap folder kerja.

---

## 4. Autentikasi dan format API BPJS

Sumber: [`ApiMobileJKN.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/fungsi/ApiMobileJKN.java), [`ApiBPJSEnc.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/fungsi/ApiBPJSEnc.java), `koneksiDB.java:350-385`.

**Header tiap request POST (JSON):**

| Header | Nilai |
|---|---|
| `Content-Type` | `application/json` |
| `x-cons-id` | `koneksiDB.CONSIDAPIMOBILEJKN()` (terenkripsi di XML, didekripsi `EnkripsiAES`) |
| `x-timestamp` | `api.GetUTCdatetimeAsString()` = `System.currentTimeMillis() / 1000` (**detik**) |
| `x-signature` | `api.getHmac(utc)` = Base64(`HmacSHA256(ConsID + "&" + utc, SecretKey)`) |
| `user_key` | `koneksiDB.USERKEYAPIMOBILEJKN()` (terenkripsi di XML) |

`URLAPIMOBILEJKN` dibaca **plaintext** dari `setting/database.xml` (`koneksiDB.java:350`). Nilai contoh di repo masih **dev**: `https://apijkn-dev.bpjs-kesehatan.go.id/antreanrs_dev`. Untuk produksi BPJS umumnya `https://apijkn.bpjs-kesehatan.go.id/antreanrs` (konfirmasi URL produksi dan kredensial ke BPJS sebelum dipakai).

**Respons:** service membaca `metadata.code` dan `metadata.message`, lalu menampilkan `respon WS BPJS : <code> <message>` ke `TeksArea`. Service **tidak mendekripsi** `response`. Sebaliknya, dialog baca Task ID memanggil `api.Decrypt(root.path("response").asText(), utc)`:
1. `ApiBPJSEnc.generateKey(Consid + Key + utc)` → SHA-256; 32 byte pertama jadi kunci AES, 16 byte pertama jadi IV.
2. `AES/CBC/PKCS5Padding` + Base64 decode (`ApiBPJSEnc.java:25-56`).
3. `ApiBPJSLZString.decompressFromEncodedURIComponent` (kompresi LZ-string).

**Perbedaan satuan waktu yang mudah bikin bug:** `x-timestamp` dalam **detik**, sedangkan field `waktu` pada `/antrean/updatewaktu` dan `estimasidilayani` pada `/antrean/add` dalam **milidetik** (`parsedDate.getTime()`).

---

## 5. Endpoint yang dipanggil service

4 path unik, **18 pemanggilan** per siklus (semua POST): 2 `/antrean/add`, 1 `/antrean/batal`, 2 `/antrean/farmasi/add`, 13 `/antrean/updatewaktu`.

| Endpoint | Jumlah | Dipakai untuk | Kode sukses di service |
|---|---:|---|---|
| `/antrean/add` | 2 | JKN (`nobooking` dari callback) dan Non-JKN (`no_rawat` sebagai `kodebooking`) | `200`, `208`, atau `message="Ok"`; lalu `statuskirim='Sudah'` |
| `/antrean/batal` | 1 | Batal booking dari `referensi_mobilejkn_bpjs_batal` | `200`; lalu `statuskirim='Sudah'` + Task ID `99` |
| `/antrean/farmasi/add` | 2 | Antrean resep JKN dan Non-JKN (`jenisresep` Racikan/Non Racikan, `nomorantrean` = 4 digit terakhir `no_resep`) | hanya dicatat di log |
| `/antrean/updatewaktu` | 13 | Kirim `kodebooking`, `taskid`, `waktu` (milidetik) | `200`; kalau bukan `200`, penanda `referensi_mobilejkn_bpjs_taskid` dihapus agar dicoba lagi |
| `/antrean/getlisttask` | 0 di service | Dipakai dialog desktop `BPJSTaskIDMobileJKN.java:430,513` dan `BPJSCekKodeBooking.java:191` | `200`, lalu `response` didekripsi |

Catatan: form desktop `BPJSCekKartu.java:7912,7955` menganggap `/antrean/add` sukses pada kode **`201`**, sedangkan service menerima `200`/`208`/`Ok`. Ini bukan kontradiksi, tapi beda toleransi pengecekan antar jalur.

---

## 6. Alur A: pasien JKN (dari booking Mobile JKN)

Sumber: [`frmUtama.java:249-660`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/khanzahmsservicemobilejkn/frmUtama.java#L249-L660). `kodebooking = referensi_mobilejkn_bpjs.nobooking`.

**Langkah 1 - Kirim antrean baru** (`frmUtama.java:254-310`)
- Query `referensi_mobilejkn_bpjs` dengan `statuskirim='Belum'`, join `reg_periksa`, `pasien`, `poliklinik`, `dokter`.
- Payload `/antrean/add`: `kodebooking`, `jenispasien="JKN"`, `nomorkartu`, `nik`, `nohp`, `kodepoli`, `namapoli`, `pasienbaru`, `norm`, `tanggalperiksa`, `kodedokter`, `namadokter`, `jampraktek`, `jeniskunjungan` (karakter pertama enum `1..4`), `nomorreferensi`, `nomorantrean`, `angkaantrean`, `estimasidilayani`, `sisakuotajkn`, `kuotajkn`, `sisakuotanonjkn`, `kuotanonjkn`, `keterangan="Peserta harap 30 menit lebih awal guna pencatatan administrasi."`.
- Kalau sukses: `update referensi_mobilejkn_bpjs set statuskirim='Sudah' where nobooking=...`.

**Langkah 2 - Batal antrean** (`frmUtama.java:328-390`)
- Query `referensi_mobilejkn_bpjs_batal` dengan `statuskirim='Belum'`.
- POST `/antrean/batal` dengan `kodebooking` + `keterangan`.
- Kalau `200`: tandai `statuskirim='Sudah'`, lalu kirim Task ID `99` lewat `/antrean/updatewaktu` dengan `waktu` dari `tanggalbatal`.

**Langkah 3 - Progres Task ID** (`frmUtama.java:407-655`)
- Query `referensi_mobilejkn_bpjs` dengan `statuskirim='Sudah'` pada rentang `Tanggal1..Tanggal2`.
- Untuk tiap Task ID, kode **menginsert dulu** ke `referensi_mobilejkn_bpjs_taskid (no_rawat, taskid, waktu)` sebagai penanda "sedang dikirim", baru POST `/antrean/updatewaktu`. Penanda dihapus kalau respons bukan `200`.

| Task ID | Sumber waktu di database Khanza | Label log di kode | Baris master |
|---:|---|---|---|
| `3` | `mutasi_berkas.dikirim` | mulai tunggu poli | 422-448 |
| `4` | `mutasi_berkas.diterima` | mulai pelayanan poli | 457-483 |
| `5` | `pemeriksaan_ralan.tgl_perawatan` + `jam_rawat` | selesai pelayanan poli | 492-518 |
| `6` | `resep_obat.tgl_perawatan` + `jam` (`status='ralan'`) | permintaan resep poli | 557-583 |
| `7` | `resep_obat.tgl_penyerahan` + `jam_penyerahan` | validasi resep poli | 592-618 |
| `99` | `select now()` bila `reg_periksa.stts='Batal'` | batal pelayanan poli | 627-653 |
| `99` | `referensi_mobilejkn_bpjs_batal.tanggalbatal` | batal pelayanan poli (dari `/antrean/batal`) | 357-381 |

Di antara Task ID `5` dan `6`, jika ada `resep_obat.no_resep`, service mengirim `/antrean/farmasi/add` (`frmUtama.java:527-551`).

---

## 7. Alur B: pasien Non-JKN / BPS Onsite

Sumber: [`frmUtama.java:665-975`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/khanzahmsservicemobilejkn/frmUtama.java#L665-L975).

- Sumber: `reg_periksa` join `poliklinik` + `jadwal` (hari kerja), `maping_dokter_dpjpvclaim`, `maping_poli_bpjs`; baris dengan `kd_pj == kodebpjs` (BPJS) dilewati karena sudah ditangani Alur A.
- `kodebooking = reg_periksa.no_rawat`, `jenispasien = "NON JKN"`, `nomorkartu`/`nik`/`nohp = "-"`.
- Estimasi waktu tunggu: `DATE_ADD(concat(tgl_registrasi,' ',jadwal.jam_mulai), INTERVAL no_reg * 5 MINUTE)` (**`* 10` di JAR lama**).
- Task ID yang dikirim sama: `3`, `4`, `5`, `/antrean/farmasi/add`, `6`, `7`, `99`, semuanya memakai `kodebooking = no_rawat`.

---

## 8. Keterkaitan dengan Task ID BPJS

Skema tabel di [`sik.sql`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/sik.sql):

```sql
CREATE TABLE `referensi_mobilejkn_bpjs_taskid` (
  `no_rawat` varchar(17) NOT NULL,
  `taskid` enum('1','2','3','4','5','6','7','99') NOT NULL,
  `waktu` datetime DEFAULT NULL,
  PRIMARY KEY (`no_rawat`,`taskid`), ...
);
```

### Fungsi service JAR JKN tiap siklus 10 menit

Service `KhanzaHMSServiceMobileJKN.jar` berjalan terus dan tiap **10 menit tepat detik `01`** (`frmUtama.java:220`) menjalankan urutan ini:

1. **Baca database produksi untuk mendeteksi seluruh progres Task ID.** Koneksi di-refresh tiap siklus lewat `koneksiDB.condb()` (`frmUtama.java:249`). Tabel sumbernya mengikuti skema [`sik.sql`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/sik.sql): `referensi_mobilejkn_bpjs`, `referensi_mobilejkn_bpjs_batal`, `referensi_mobilejkn_bpjs_taskid`, `reg_periksa`, `mutasi_berkas`, `pemeriksaan_ralan`, `resep_obat`, `poliklinik`, `dokter`, `pasien`, `jadwal`, `maping_dokter_dpjpvclaim`, dan `maping_poli_bpjs`. Dari kolom waktu di tabel itulah service **mendeteksi tahap mana yang sudah terjadi** (Task ID `3, 4, 5, 6, 7, 99`), bukan membaca kolom `taskid` lalu mengirim semua isi enum.
2. **Kirim antrean baru yang belum terkirim.** Baris `statuskirim='Belum'` dikirim ke `/antrean/add` untuk pasien JKN (`nobooking` dari callback) dan Non-JKN (`no_rawat` sebagai `kodebooking`), lalu ditandai `statuskirim='Sudah'` kalau BPJS menjawab `200`, `208`, atau `message="Ok"`.
3. **Kirim pembatalan beserta Task ID `99`.** Baris `referensi_mobilejkn_bpjs_batal` dengan `statuskirim='Belum'` dikirim ke `/antrean/batal`, lalu Task ID `99` lewat `/antrean/updatewaktu` memakai `tanggalbatal`.
4. **Kirim Task ID progres kunjungan ke API JKN BPJS tiap 10 menit.** Untuk tiap Task ID yang terdeteksi di langkah 1, service menginsert penanda ke `referensi_mobilejkn_bpjs_taskid` dulu, baru POST `/antrean/updatewaktu` dengan `waktu` milidetik; penanda dihapus kalau respons bukan `200`. Di antara Task `5` dan `6`, jika ada `resep_obat.no_resep`, service juga mengirim `/antrean/farmasi/add`.
5. **Ulangi jalur Non-JKN / BPS Onsite** dengan `kodebooking = no_rawat`, estimasi `no_reg * 5` menit (JAR lama `* 10`), dan Task ID `3, 4, 5, farmasi, 6, 7, 99`.
6. **Tampilkan hasil tiap langkah di `TeksArea`** sebagai `Menjalankan WS ...` lalu `respon WS BPJS : <code> <message>`, supaya petugas bisa melihat siklus jalan dan diterima BPJS.

Ringkasnya: **baca tabel produksi → deteksi progres Task ID → kirim antrean/batal/farmasi + Task ID ke `URLAPIMOBILEJKN` → catat penanda & log**, diulang tiap 10 menit.

Tiga fakta yang perlu dipahami operator:
1. **Task ID `1` dan `2` ada di enum database, tetapi tidak dikirim oleh service ini.** Kode service hanya mengirim `3,4,5,6,7,99`. BPJS yang menentukan nama resmi tiap ID, dan dialog `BPJSTaskIDMobileJKN` menampilkan `taskname` langsung dari BPJS lewat `/antrean/getlisttask`, jadi bukan label di kode Khanza yang jadi acuan akhir.
2. **`referensi_mobilejkn_bpjs_taskid` adalah antrean kirim + penanda dedup**, bukan log histori: insert sebelum POST, delete saat `metadata.code != "200"`. Kalau request melempar exception, baris penanda **tidak dihapus** (hanya `catch` mencetak `Notifikasi Bridging`), sehingga pengiriman ulang bergantung pada insert berikutnya; ini perlu diuji di RS sebelum mengandalkan retry otomatis.
3. **`waktu` di `/antrean/updatewaktu` milidetik epoch**, diambil dari `SimpleDateFormat("yyyy-MM-dd HH:mm:ss")` lalu `.getTime()`, jadi mengikuti zona waktu JVM tempat service berjalan.

Cara cek di aplikasi desktop: buka dialog **Task ID Mobile JKN** (`BPJSTaskIDMobileJKN.java`), pilih tanggal, cari berdasarkan `no_rawat` atau `nobooking`. Kolomnya: `No.Rawat`, `No.RM`, `Nama Pasien`, `No.HP`, `No.Kartu`, `NIK`, `Tanggal`, `Poliklinik`, `Dokter`, `Waktu RS`, `Waktu`, `Task Name`, `Task ID`. Dialog ini read-only dan sejak Des 2026/Teb 2026 memakai background thread + guard agar tidak membekukan UI (`fc5580f`, `9b29eca`, `fa786f7`).

---

## 9. Perbedaan JAR lama vs GitHub `master` (hasil perbandingan)

Metode: dekompilasi JAR dengan CFR 0.152 ke salinan di folder temp, lalu bandingkan sidik semantik terhadap `frmUtama.java` commit `48d1a00` dan terhadap commit awal pelacakan `0b01430` (14 Agu 2023).

| Penanda | JAR | `master` | Status |
|---|---:|---:|---|
| Pemanggilan endpoint `/antrean/...` | 18 | 18 | Identik |
| Pengiriman `taskid` | 13 | 13 | Identik |
| `headers.add(...)` | 72 | 72 | Identik |
| Pembacaan `koneksiDB.*()` | 37 | 37 | Identik |
| Statement SQL | 40 | 40 | Identik |
| Referensi tabel | 107 | 107 | Identik |
| Method getter di `koneksiDB` | 85 | 85 | Identik |
| Literal di `ApiMobileJKN`, `ApiBPJSEnc`, `ApiBPJSAplicare` | 8 / 3 / 8 | 8 / 3 / 8 | Identik |

**Perbedaan logika nyata, hanya satu baris:**

| Versi | Baris | Nilai |
|---|---|---|
| JAR 5 Apr 2023 & `0b01430` (14 Agu 2023) | `INTERVAL "+(Integer.parseInt(rs.getString("no_reg"))*10)+" MINUTE)` | 10 menit per nomor reg |
| `master` sejak `5abdbc0` (16 Agu 2024) | [`frmUtama.java:694`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/khanzahmsservicemobilejkn/frmUtama.java#L694) | **5 menit per nomor reg** |

Perubahan lain di folder service:
- `f38eed8` (6 Okt 2026): `frmUtama.form` mengganti `javax.swing.JTextArea` menjadi `widget.TextArea` di banyak service. Tidak mengubah logika kirim, tapi **build mandiri dari `master` butuh kelas `widget.TextArea` tersedia di classpath**, kalau tidak, generate form NetBeans bisa gagal.
- `ApiMobileJKN.java` dan `koneksiDB.java` **tidak berubah** sejak `0b01430`.
- `src/bridging/BPJSTaskIDMobileJKN.java` berubah pada Des 2025 - Feb 2026 (thread latar, guard UI, `windowOpened`), tetapi file ini bagian aplikasi desktop utama, **tidak ada di JAR service**.

Kesimpulan praktis: untuk perbaikan Task ID atau antrean yang hanya menyangkut service, **JAR April 2023 ketinggalan 1 perbaikan (estimasi 5 menit)** dan tidak punya perubahan UI form baru; untuk perbaikan dialog Task ID desktop, yang diperbarui adalah build SIMRS utama, bukan JAR service ini.

---

## 10. Cara pakai dan update mandiri

1. **Pakai build resmi YASKI (direkomendasikan untuk RS produksi):** ambil `KhanzaHMSServiceMobileJKN.jar` dari folder Drive rilis bulanan resmi, taruh di folder kerja service bersama `setting/database.xml` dan `lib/`, lalu jalankan `java -jar KhanzaHMSServiceMobileJKN.jar` (atau launcher `.bat` yang disediakan).
2. **Atau build sendiri dari GitHub `master`:** butuh JDK (sumber ditargetkan Java 8; JAR lama dibuat JDK 15), NetBeans + Ant, seluruh `lib` sesuai `Class-Path` manifest. Hasilnya `dist/KhanzaHMSServiceMobileJKN.jar`. Pastikan `widget.TextArea` ada bila memakai `.form` terbaru.
3. **Konfigurasi wajib di `setting/database.xml`** (di folder kerja, tidak ikut di JAR; lihat juga [Atur Koneksi Server di `setting/database.xml`](../pemasangan/client.md#3-atur-koneksi-server-di-settingdatabasexml)):
   - `URLAPIMOBILEJKN` = URL produksi Antrean RS BPJS, bukan `antreanrs_dev`.
   - `CONSIDAPIMOBILEJKN`, `SECRETKEYAPIMOBILEJKN`, `USERKEYAPIMOBILEJKN` = nilai **terenkripsi** dengan `EnkripsiAES` yang dipakai Khanza (sama seperti `HOST`, `USER`, `PAS`).
   - Kredensial database `HOST`, `PORT`, `DATABASE`, `USER`, `PAS` juga terenkripsi.
4. **Verifikasi setelah jalan:** di `TeksArea` harus muncul `Menjalankan WS ...` lalu `respon WS BPJS : 200 <message>` (atau `208`/`Ok` untuk `/antrean/add`). Cek tabel `referensi_mobilejkn_bpjs.statuskirim`, `referensi_mobilejkn_bpjs_batal.statuskirim`, dan sisa baris `referensi_mobilejkn_bpjs_taskid`.
5. **Whitelist:** panggil keluar ke BPJS memakai **IP publik keluar mesin yang menjalankan service**, jadi IP itu yang harus terdaftar di BPJS untuk kredensial Antrean RS. Ini berbeda dari URL callback `https://rsubudiasta.simkeskhanza.com:5000/webapps/api-bpjsfktl/` yang di-whitelist untuk panggilan masuk BPJS ke RS.

---

## 11. Risiko dan catatan keamanan

| Temuan | Dampak | Saran |
|---|---|---|
| `ApiMobileJKN.getRest()` memasang `X509TrustManager` kosong + `ALLOW_ALL_HOSTNAME_VERIFIER` (`ApiMobileJKN.java:89-104`) | HTTPS **tidak memverifikasi sertifikat**, rentan MITM | Sebaiknya pakai trust store CA standar dan verifikasi hostname saat build mandiri |
| Query SQL dirakit dengan konkatenasi string (`frmUtama.java` banyak tempat) | Risiko injeksi jika kolom sumber bisa diisi pihak luar | Batasi akses tabel sumber / validasi input di callback PHP |
| `setting/database.xml` berisi kredensial terenkripsi, tapi kunci enkripsi ada di kode `EnkripsiAES` | Enkripsi melindungi dari membaca sekilas, bukan dari orang yang punya source Khanza | Batasi izin file XML, jangan commit file produksi |
| Penanda `referensi_mobilejkn_bpjs_taskid` tidak dibersihkan saat exception | Task ID bisa tertahan hingga siklus berikutnya tergantur dedup | Pantau tabel ini saat troubleshooting Task ID tidak masuk BPJS |
| `response` terenkripsi tidak didekripsi di service | Tidak ada verifikasi isi respons selain `metadata` | Untuk audit penuh, gunakan dialog `/antrean/getlisttask` yang mendekripsi `response` |

---

## 12. Sumber kode

- [Service `frmUtama.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/khanzahmsservicemobilejkn/frmUtama.java)
- [`ApiMobileJKN.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/fungsi/ApiMobileJKN.java) · [`ApiBPJSEnc.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/fungsi/ApiBPJSEnc.java) · [`koneksiDB.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/src/fungsi/koneksiDB.java) · [`setting/database.xml`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/KhanzaHMSServiceMobileJKN/setting/database.xml)
- [Dialog `BPJSTaskIDMobileJKN.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/src/bridging/BPJSTaskIDMobileJKN.java) · [`BPJSCekKodeBooking.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/src/bridging/BPJSCekKodeBooking.java) · [`BPJSCekKartu.java`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/src/bridging/BPJSCekKartu.java)
- [Callback `api-bpjsfktl/index.php`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/api-bpjsfktl/index.php) · [`sik.sql`](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/sik.sql)
- Riwayat: [`0b01430`](https://github.com/mas-elkhanza/SIMRS-Khanza/commit/0b01430) (14 Agu 2023), [`5abdbc0`](https://github.com/mas-elkhanza/SIMRS-Khanza/commit/5abdbc0) (16 Agu 2024), [`f38eed8`](https://github.com/mas-elkhanza/SIMRS-Khanza/commit/f38eed8) (6 Okt 2026); `master` saat analisa `48d1a00` (26 Des 2026).

Terkait: [Bridging antrean online Mobile JKN](bridging-antrean-mobile-jkn.md), [Panduan khusus Task ID Mobile JKN](task-id-mobile-jkn.md), [Panduan database.xml & bridging](../tutorial/database-xml.md), dan [Atur Koneksi Server di `setting/database.xml`](../pemasangan/client.md#3-atur-koneksi-server-di-settingdatabasexml).
