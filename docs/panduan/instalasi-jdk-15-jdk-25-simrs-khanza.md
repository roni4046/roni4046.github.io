# Panduan Instalasi JDK 15 dan JDK 25 untuk SIMRS Khanza

Untuk petugas IT / admin SIMRS Khanza di PC petugas yang perlu menjalankan **SIMRS Khanza versi lama (JDK 15)** dan **versi terbaru (JDK 25)** di satu komputer, tanpa saling mengganggu, dan mudah dibedakan dari ikon default program Windows.

**Ringkasan satu kalimat:** pasang satu JDK 15 dan satu JDK 25 dari **vendor yang berbeda**, samakan `JAVA_HOME` dan `Path` dengan JDK yang dipakai, tutup aplikasi yang masih berjalan, lalu jalankan launcher `.bat` versi yang diinginkan.

---

## Unduhan langsung (GitHub Release)

Kelima installer berikut sudah disimpan sebagai aset [GitHub Release `jdk-khanza-15-25`](https://github.com/roni4046/roni4046.github.io/releases/tag/jdk-khanza-15-25) karena ukurannya melebihi batas 100 MB per berkas repositori. Semua tautan di bawah adalah **unduhan langsung**, tanpa akun login.

| Versi & vendor | Berkas | Ukuran (byte) | SHA256 | Unduhan langsung |
|---|---|---:|---|---|
| **Oracle OpenJDK 15.0.1+9** (64-bit) | `jdk15.0.1+9-windows-amd64.exe` | 167.464.600 | `736CD1E22378ADF5FC8664C9E9245F4793AE0F8FE43DD848CA361EE5D71F5553` | [Unduh EXE](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/jdk15.0.1%2B9-windows-amd64.exe) |
| **BellSoft Liberica JDK 15 Full** (64-bit) | `bellsoft.jdk15.0.1+9-windows-amd64.msi` | 273.137.664 | `4EE62F8CCA4C97F20FF064375D6117947B07128C19CBE8CC1A5477DC170792CD` | [Unduh MSI 64-bit](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/bellsoft.jdk15.0.1%2B9-windows-amd64.msi) |
| **BellSoft Liberica JDK 15 Full** (32-bit) | `bellsoft.jdk15.0.1+9-windows-i586.msi` | 241.274.880 | `960770833D1E33EFEF22711180894352D749B2E52FF90EB55978206913116577` | [Unduh MSI 32-bit](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/bellsoft.jdk15.0.1%2B9-windows-i586.msi) |
| **Oracle JDK 25.0.5.0.2** (64-bit) | `jdk-25.0.5.0.2_windows-x64_bin.exe` | 193.703.096 | `61F1B42231BD6172A1444B3BFF2C2B40462DF751970DBA386ED4119086F7CA8A` | [Unduh EXE](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/jdk-25.0.5.0.2_windows-x64_bin.exe) |
| **BellSoft Liberica JDK 25.0.5.0.3+5** (64-bit) | `bellsoft-jdk25.0.5.0.3+5-windows-amd64.msi` | 246.771.712 | `F86BDC0D45B9D14AE2BAA836950BA4B01C6800B30BF9FFA62F7F4FD1603F53EE` | [Unduh MSI](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/bellsoft-jdk25.0.5.0.3%2B5-windows-amd64.msi) |

**Cek keutuhan berkas setelah unduh:**
1. Pastikan nama berkas tepat sesuai tabel (akhiran `.exe` atau `.msi`, bukan `.zip` atau nama terpotong), lalu cocokkan ukurannya lewat *Properties* di Windows.
2. Untuk cek lebih teliti, jalankan di folder berkas tersebut:
   ```cmd
   certutil -hashfile "nama-berkas.exe" SHA256
   ```
   Bandingkan hasilnya dengan SHA256 di tabel.
3. PC produksi umumnya 64-bit, jadi pilih berkas `windows-amd64` / `windows-x64`. Berkas `windows-i586` hanya untuk Windows 32-bit.

> **Catatan nama berkas:** GitHub mengganti spasi pada nama aset Release dengan titik, sehingga dua berkas BellSoft JDK 15 di Release bernama `bellsoft.jdk15...` (bukan `bellsoft jdk15...`). Isi dan SHA256-nya sama persis dengan berkas asli.

---

## 1. Aturan utama (wajib dibaca)

| Aturan | Penjelasan |
|---|---|
| **Satu vendor untuk satu versi Java** | Kalau JDK 15 sudah dipilih BellSoft, jangan pasang JDK 15 Oracle juga. Berlaku pula untuk JDK 25. |
| **Bedakan vendor antara JDK 15 dan JDK 25** | Tujuannya agar ikon default file `.jar` di Windows berbeda, sehingga sekilas terlihat mana yang akan dibuka JDK 15 dan mana yang JDK 25. |
| **Satu default program `.jar` pada satu waktu** | Windows hanya mengaitkan satu JDK sebagai default untuk `.jar`. Untuk versi lain, pakai **klik kanan → Open with → Choose another app**, atau ganti default lewat *Properties → Opens with → Change*. |
| **Tutup aplikasi sebelum mengganti versi** | Ganti default program **tidak mengubah jendela yang sudah terbuka**. `antrianloket.jar` dan launcher SIMRS yang masih jalan harus ditutup dulu, lalu dibuka kembali lewat `.bat`. |
| **`JAVA_HOME` dan `Path` harus satu versi dengan JDK yang dipakai** | `Aplikasi.bat` memakai `%JAVA_HOME%\bin\java.exe`, sedangkan `AntrianLoket.bat` memakai `java` dari `Path`. Kalau keduanya menunjuk ke versi yang berbeda dari `.jar` yang dijalankan, aplikasi bisa crash dan membuat berkas `hs_err_pid*.log`. |
| **Jalankan lewat `.bat`, bukan klik langsung `khanza.jar`** | `Aplikasi.bat` mengunci `-Djava.library.path` ke folder `lib` aplikasi yang berisi pustaka JavaFX sesuai versi build. Klik langsung `.jar` membiarkan Windows mencari pustaka itu di `Path`, sehingga bisa mengambil `glass.dll` dari JDK versi lain. |

---

## 2. Perbandingan JDK 15 vs JDK 25 untuk SIMRS Khanza

| Aspek | JDK 15 (SIMRS lama) | JDK 25 (SIMRS terbaru) |
|---|---|---|
| Digunakan untuk | SIMRS Khanza versi lama (mis. build April 2023 dan sebelumnya) | SIMRS Khanza versi terbaru / cabang `master` GitHub |
| Versi bytecode | Java 15 | Java 25 (`javac.source/target=25`) |
| Vendor yang tersedia di Release ini | Oracle OpenJDK 15 atau BellSoft Liberica JDK 15 Full | Oracle JDK 25 atau BellSoft Liberica JDK 25 |
| Dukungan resmi Oracle | Arsip, sudah tidak mendapat patch keamanan | LTS, update gratis hingga September 2028 |
| Ikon default Windows | Ikon Oracle (jika pakai Oracle) | Ikon BellSoft (jika pakai BellSoft), agar mudah dibedakan |
| Lokasi instalasi standar | `C:\Program Files\Java\jdk-15...` (Oracle) atau `C:\Program Files\BellSoft\...` (BellSoft) | `C:\Program Files\Java\jdk-25...` (Oracle) atau `C:\Program Files\BellSoft\...` (BellSoft) |
| Path `lib` dependensi | Rujuk folder `Lib` sesuai `project.properties` | Sama, rujuk folder `lib` dari paket build SIMRS |

---

## 3. Pasangan yang direkomendasikan

| Versi SIMRS | JDK | Berkas dari Release ini | Ikon Windows |
|---|---|---|---|
| **Lama** | Oracle OpenJDK 15 | `jdk15.0.1+9-windows-amd64.exe` | Oracle |
| **Terbaru** | BellSoft Liberica JDK 25 | `bellsoft-jdk25.0.5.0.3+5-windows-amd64.msi` | BellSoft |

**Alternatif terbalik (juga ikon beda):**
- Lama: `bellsoft.jdk15.0.1+9-windows-amd64.msi` (ikon BellSoft)
- Terbaru: `jdk-25.0.5.0.2_windows-x64_bin.exe` (ikon Oracle)

**Hindari:**
- Dua vendor pada versi yang sama, misalnya BellSoft JDK 15 **dan** Oracle JDK 15.
- Pasangan dengan ikon sama, misalnya Oracle 15 + Oracle 25, atau BellSoft 15 + BellSoft 25, karena sulit dibedakan sekilas.

---

## 4. Panduan instalasi (Windows)

### 4.1 Sebelum memulai
1. Login sebagai **Administrator** di Windows.
2. **Tutup semua aplikasi SIMRS Khanza** yang sedang berjalan, termasuk `antrianloket.jar`, `Aplikasi.bat`, dan layanan antrean terkait.
3. Siapkan satu file installer JDK 15 dan satu file installer JDK 25 dari [Release `jdk-khanza-15-25`](https://github.com/roni4046/roni4046.github.io/releases/tag/jdk-khanza-15-25), dengan **vendor berbeda**.

### 4.2 Langkah instalasi
Berlaku untuk installer `.msi` maupun `.exe`; ulangi untuk versi JDK kedua dengan vendor yang berbeda.

1. Klik dua kali file installer JDK yang sudah diunduh.
2. Klik **Next** pada layar selamat datang.
3. Centang **I accept the terms in the License Agreement** → **Next**.
4. **Pilih fitur:** biarkan default. Untuk SIMRS, pastikan **JRE / Java runtime** dan **Development Tools** tercentang (ini yang menyediakan `java.exe` dan `javac.exe`).
5. **Pilih lokasi instalasi:** disarankan biarkan default (`C:\Program Files\Java\...` untuk Oracle atau `C:\Program Files\BellSoft\...` untuk BellSoft). Catat lokasinya untuk pengecekan nanti.
6. Klik **Next** → **Install** → tunggu selesai → **Finish**.
7. Ulangi untuk versi JDK lain memakai installer dari **vendor yang berbeda**.

### 4.3 Verifikasi instalasi
Buka *Command Prompt* (`cmd`), lalu jalankan:

```cmd
java -version
javac -version
where java
```

Versi yang tampil di `java -version` biasanya adalah yang terakhir dipasang (yang masuk `Path`). Untuk mengecek JDK tertentu secara langsung, pakai path lengkap:

```cmd
"C:\Program Files\Java\jdk-25.x.x\bin\java.exe" -version
"C:\Program Files\BellSoft\Liberica JDK 25\bin\java.exe" -version
```

---

## 5. Cara menjalankan SIMRS lama dan baru bergantian (inti panduan)

Karena dua JDK berasal dari vendor berbeda, ikon default file `.jar` di Windows akan berbeda. Ikon hanya penanda visual: yang menentukan versi saat aplikasi jalan adalah **`JAVA_HOME`, `Path`, dan launcher `.bat`**.

!!! warning "Jangan klik langsung `khanza.jar` saat `Path` masih memuat JDK versi lain"
    `khanza.jar` versi terbaru adalah bytecode Java 25 dan memakai pustaka JavaFX 25 dari folder `lib` aplikasi. Bila dijalankan langsung dengan JDK 25 sementara `C:\Program Files\BellSoft\LibericaJDK-15-Full\bin` ada di `Path`, JDK 25 akan memuat `glass.dll` dan `prism_*.dll` milik JDK 15, lalu crash dengan `EXCEPTION_ACCESS_VIOLATION` dan berkas `hs_err_pid*.log`. Selalu jalankan lewat `.bat` yang mengunci folder `lib`, atau samakan `JAVA_HOME`/`Path` sepenuhnya.

### Langkah 1: Siapkan folder SIMRS

```text
D:\SIMRS\Lama\antrianloket.jar     (atau khanza.jar versi lama, JDK 15)
D:\SIMRS\Baru\khanza.jar           (atau SIMRSKhanza.jar versi terbaru, JDK 25)
```

Letakkan juga launcher `.bat` yang biasa dipakai (misalnya `Aplikasi.bat`, `AntrianLoket.bat`) di folder instalasi SIMRS masing-masing.

### Langkah 2: Samakan `JAVA_HOME` dan `Path` dengan JDK yang dipakai

Cara paling aman tanpa mengubah pengaturan sistem Windows tiap kali pindah versi: buat **launcher `.bat` sendiri** yang men-set `JAVA_HOME` dan `Path` secara lokal, lalu memanggil `Aplikasi.bat` dari folder SIMRS.

```cmd
@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-25.0.5.0.3"
set "PATH=%JAVA_HOME%\bin;%PATH%"
call "D:\C\Programs\KhanzaHMSWindows-20261206T030502Z-1-002\KhanzaHMSWindows12\Aplikasi.bat"
```

Untuk SIMRS versi lama (JDK 15), ganti dua baris atas menjadi:

```cmd
set "JAVA_HOME=C:\Program Files\BellSoft\LibericaJDK-15-Full"
set "PATH=%JAVA_HOME%\bin;%PATH%"
```

Lalu panggil `Aplikasi.bat` dari folder SIMRS lama. Sesuaikan path dengan lokasi instalasi JDK dan folder SIMRS di PC Anda. Cek dulu di `cmd` dengan `echo %JAVA_HOME%` dan `java -version` sebelum menjalankan.

Bila lebih suka mengubah pengaturan sistem: buka *System Properties → Environment Variables*, lalu atur `JAVA_HOME` dan awali `Path` dengan `%JAVA_HOME%\bin` sesuai JDK yang dipakai. **Keluarkan** folder `bin` JDK versi lain dari `Path` saat memakai JDK 25 supaya `glass.dll` versi lama tidak ikut terbaca.

### Cara edit `Aplikasi.bat` untuk SIMRS terbaru (JDK 25)

Ini perbaikan langsung bila **aplikasi SIMRS tidak terbuka** dan muncul berkas `hs_err_pid*.log` (crash `EXCEPTION_ACCESS_VIOLATION` / `NoSuchMethodError`). `Aplikasi.bat` bawaan hanya membaca `JAVA_HOME` sistem, jadi bila `JAVA_HOME` masih menunjuk ke JDK 15, SIMRS versi terbaru (bytecode Java 25) gagal jalan.

1. Tutup semua jendela SIMRS Khanza dan `antrianloket.jar` yang masih terbuka.
2. Buka `Aplikasi.bat` di folder instalasi SIMRS terbaru (misalnya `D:\C\Programs\...\KhanzaHMSWindows12\Aplikasi.bat`) dengan *Notepad*.
3. Ganti **seluruh isinya** dengan teks di bawah, lalu simpan dengan nama `Aplikasi.bat` (bukan `Aplikasi.bat.txt`).
4. Klik dua kali `Aplikasi.bat` untuk menjalankan SIMRS.

```bat
@echo off
setlocal
cd /d "%~dp0"

rem === Kunci ke JDK 25 untuk SIMRS Khanza versi terbaru ===
set "JAVA_HOME=C:\Program Files\Java\jdk-25.0.5.0.3"
set "PATH=%JAVA_HOME%\bin;%PATH%"

if not exist "%JAVA_HOME%\bin\java.exe" (
    echo JDK 25 tidak ditemukan di %JAVA_HOME%\bin\java.exe
    echo Sesuaikan baris JAVA_HOME di file ini dengan lokasi instalasi JDK 25 Anda.
    pause
    exit /b 1
)

if not exist "%~dp0khanza.jar" (
    echo File khanza.jar tidak ditemukan di folder aplikasi.
    pause
    exit /b 1
)

rem -Djava.library.path mengunci pustaka JavaFX 25 dari folder lib aplikasi,
rem supaya tidak mengambil glass.dll dari JDK 15 yang mungkin masih ada di Path.
"%JAVA_HOME%\bin\java.exe" -Djava.library.path="%~dp0lib" -Xss2m -Xms32m -Xmx1024m -jar "%~dp0khanza.jar" %*
set "APP_EXIT=%ERRORLEVEL%"
if not "%APP_EXIT%"=="0" (
    echo Aplikasi berhenti dengan kode %APP_EXIT%.
    pause
)
exit /b %APP_EXIT%
```

**Yang diperbaiki:** baris `set "JAVA_HOME=..."` mengarah ke JDK 25 yang terpasang (sesuaikan bila folder instalasi Anda berbeda), baris `set "PATH=..."` mendahulukan `bin` JDK 25 hanya selama `.bat` ini berjalan, dan `-Djava.library.path="%~dp0lib"` memaksa pustaka JavaFX 25 diambil dari folder `lib` aplikasi, bukan dari folder JDK 15. Opsi `-Xss2m -Xms32m -Xmx1024m` serta pengecekan `khanza.jar` tetap seperti bawaan.

### Langkah 3: Pilih default program (Choose default, opsional sebagai penanda)

1. Klik kanan file `.jar` yang ingin dijalankan → **Open with** → **Choose another app**.
2. Pilih JDK yang sesuai:
   - **SIMRS versi lama → JDK 15** (Oracle OpenJDK 15 / BellSoft Liberica 15).
   - **SIMRS versi terbaru → JDK 25** (BellSoft Liberica 25 / Oracle JDK 25).
3. Centang **Always use this app to open .jar files** agar menjadi *default program* (ikon `.jar` ikut berubah).
4. Klik **OK**.

Cara alternatif menukar default: klik kanan sembarang `.jar` → **Properties** → bagian **Opens with** → **Change** → pilih JDK → **Apply** → **OK**.

### Langkah 4: Tutup `antrianloket.jar` yang sudah terbuka, lalu klik `.bat`

Ini bagian yang sering terlewat setelah *Choose default*:

1. **Tutup `antrianloket.jar`** dan jendela SIMRS Khanza lain yang masih terbuka (juga launcher `.bat` yang masih berjalan). Windows hanya membaca *default program* dan `Path` saat aplikasi diluncurkan, jadi jendela lama tetap memakai JDK lama walaupun pengaturan sudah diganti.
2. **Klik launcher `.bat` dari Langkah 2** (atau `Aplikasi.bat` setelah `JAVA_HOME`/`Path` disesuaikan) untuk menjalankan SIMRS Khanza versi pilihan, misalnya **versi lama dengan JDK 15**.
3. Pastikan aplikasi benar-benar tampil dan bisa dipakai sebelum meninggalkan PC.

### Langkah 5: Kembali ke SIMRS Khanza versi terbaru (cara terbalik)

Lakukan urutan yang sama secara terbalik:

1. **Tutup** SIMRS Khanza versi lama / `antrianloket.jar` yang sedang berjalan.
2. Ganti `JAVA_HOME` dan `Path` ke **JDK 25** lewat launcher `.bat` atau Environment Variables.
3. Bila memakai *Choose default* sebagai penanda: klik kanan `.jar` → **Open with** → **Choose another app** → pilih **JDK 25** → centang **Always use this app to open .jar files** → **OK**.
4. **Klik lagi launcher `.bat`** untuk menjalankan **SIMRS Khanza versi terbaru** memakai JDK 25.

```mermaid
flowchart TD
  A["Tutup antrianloket.jar<br/>dan SIMRS yang masih terbuka"] --> B["Set JAVA_HOME &amp; Path<br/>ke JDK versi pilihan"]
  B --> C["Klik launcher .bat<br/>jalankan SIMRS versi pilihan"]
  C --> D{"Mau pindah versi?"}
  D -- "Ya, ke versi terbaru" --> E["Tutup aplikasi berjalan"]
  E --> F["Set JAVA_HOME &amp; Path ke JDK 25<br/>opsional: Choose another app"]
  F --> C
  D -- "Ya, ke versi lama" --> G["Tutup aplikasi berjalan"]
  G --> H["Set JAVA_HOME &amp; Path ke JDK 15<br/>opsional: Choose another app"]
  H --> C
  D -- "Tidak" --> I["Selesai"]
```

> **Kenapa harus tutup dulu?** `JAVA_HOME`, `Path`, dan *Open with* hanya dibaca saat proses dimulai. Proses Java yang sudah berjalan tidak otomatis berpindah ke JDK lain hanya karena pengaturan Windows diubah.

---

## 6. Cara cek versi Java yang terpasang

```cmd
echo %JAVA_HOME%
where java
java -version
dir "C:\Program Files\Java\"
dir "C:\Program Files\BellSoft\"
```

Ketiga baris pertama harus menunjuk **satu versi JDK yang sama** dengan SIMRS yang akan dijalankan. Bila tidak, perbarui `JAVA_HOME` dan `Path` seperti Langkah 2 sebelum membuka `.bat`.

---

## 7. Troubleshooting

| Masalah | Penyebab mungkin | Solusi |
|---|---|---|
| `.jar` tidak bisa dibuka / tidak ada respons | Tidak ada JDK terpasang, atau asosiasi `.jar` rusak | Pasang JDK 15 atau 25, lalu atur *default program* lewat **Properties → Opens with → Change**. |
| SIMRS lama error `unsupported class version` | `.jar` lama (Java 15) dibuka JDK 25, atau sebaliknya | Tutup aplikasi, pilih JDK 15 untuk versi lama dan JDK 25 untuk versi baru lewat **Open with**, lalu jalankan ulang `.bat`. |
| Default sudah diganti, tapi SIMRS yang muncul tetap versi lama | `antrianloket.jar` atau `.bat` lama masih berjalan | Tutup semua jendela SIMRS/`antrianloket.jar`, lalu klik `.bat` lagi. |
| Ikon `.jar` sama untuk keduanya | Kedua JDK berasal dari vendor yang sama | Pasang salah satu versi dengan vendor lain (Oracle vs BellSoft). |
| Tidak bisa unduh Oracle JDK 15 dari arsip | Halaman arsip Oracle butuh akun | Pakai [Oracle OpenJDK 15 EXE](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/jdk15.0.1%2B9-windows-amd64.exe) atau [BellSoft Liberica JDK 15 MSI](https://github.com/roni4046/roni4046.github.io/releases/download/jdk-khanza-15-25/bellsoft.jdk15.0.1%2B9-windows-amd64.msi) dari Release ini. |
| `JAVA_HOME` atau `Path` salah | Keduanya masih menunjuk ke JDK lama setelah instalasi baru, atau beda versi satu sama lain | Samakan `JAVA_HOME` dan `Path` dengan JDK yang dipakai lewat launcher `.bat` dari Langkah 2; cek dengan `echo %JAVA_HOME%`, `where java`, dan `java -version`. |
| **SIMRS tidak terbuka**, muncul `hs_err_pid*.log`, `EXCEPTION_ACCESS_VIOLATION`, `com.sun.glass.ui.win.WinApplication._runLoop`, atau `NoSuchMethodError` | JDK 25 memuat `glass.dll` / `prism_*.dll` dari folder `bin` JDK 15 karena `JAVA_HOME`/`Path` menunjuk ke JDK 15, atau `khanza.jar` diklik langsung tanpa `-Djava.library.path` dari `Aplikasi.bat` | Ikuti [Cara edit `Aplikasi.bat` untuk SIMRS terbaru (JDK 25)](#cara-edit-aplikasibat-untuk-simrs-terbaru-jdk-25): kunci `JAVA_HOME`/`Path` ke JDK 25 dan jalankan lewat `.bat`, **jangan klik langsung `khanza.jar`**. |

---

## 8. Checklist sebelum selesai

- [ ] Unduhan cocok nama, ukuran, dan SHA256 dengan tabel di atas
- [ ] JDK 15 terpasang (satu vendor saja: Oracle **atau** BellSoft)
- [ ] JDK 25 terpasang (satu vendor saja: Oracle **atau** BellSoft)
- [ ] Vendor JDK 15 berbeda dari vendor JDK 25 (ikon `.jar` berbeda)
- [ ] `echo %JAVA_HOME%`, `java -version`, `javac -version`, dan `where java` bisa dijalankan dan menunjuk satu versi yang sama
- [ ] File `.jar` SIMRS lama dan baru tersedia di folder masing-masing
- [ ] Uji: tutup `antrianloket.jar`, set `JAVA_HOME`/`Path` ke JDK 15 lewat launcher `.bat`, klik `.bat`, SIMRS lama berjalan
- [ ] Uji balik: tutup SIMRS lama, set `JAVA_HOME`/`Path` ke JDK 25 lewat launcher `.bat`, klik `.bat`, SIMRS terbaru berjalan tanpa `hs_err_pid*.log`
- [ ] Catat lokasi instalasi kedua JDK untuk referensi berikutnya

---

## 9. Sumber referensi & panduan terkait

- [GitHub Release `jdk-khanza-15-25` (semua installer)](https://github.com/roni4046/roni4046.github.io/releases/tag/jdk-khanza-15-25)
- Oracle Java Archive: https://www.oracle.com/java/technologies/downloads/archive/
- Oracle Java SE Downloads (JDK 25): https://www.oracle.com/java/technologies/downloads/#java25
- BellSoft Liberica JDK Downloads: https://bell-sw.com/pages/downloads/
- Eclipse Temurin / Adoptium: https://adoptium.net/
- Repositori SIMRS Khanza: https://github.com/mas-elkhanza/SIMRS-Khanza
- [`nbproject/project.properties` (`javac.source/target=25`)](https://github.com/mas-elkhanza/SIMRS-Khanza/blob/master/nbproject/project.properties)
- [Panduan Rilis & Versi SIMRS / SIMKES Khanza](panduan-rilis-versi-simrs-khanza.md)
- [Pemasangan sisi client: Java 25 & `setting/database.xml`](../pemasangan/client.md)

---

**Catatan:** Panduan ini berfokus pada pemasangan JDK di Windows untuk menjalankan `.jar` SIMRS Khanza. Build ulang kode sumber memerlukan NetBeans + Ant dan folder `lib` berisi pustaka `.jar` terpisah, yang dibahas di [Panduan Rilis & Versi SIMRS / SIMKES Khanza](panduan-rilis-versi-simrs-khanza.md#6-cara-update-build-ulang-simrs-khanza-dari-github).
