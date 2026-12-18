# Build ulang SIMRS Khanza dengan VS Code + GitHub Copilot Agent

Panduan ini membantu Anda membangun ulang aplikasi SIMRS Khanza versi lama memakai *source code* terbaru dari GitHub. Hasilnya: kode aplikasi yang mutakhir, dengan struktur folder dan pola distribusi yang tetap cocok dengan instalasi yang sudah berjalan di rumah sakit.

!!! warning "Jangan pakai database produksi untuk uji coba"
    Selalu uji di database salinan (*staging*). Jangan memasukkan data pasien asli ke layanan AI tanpa dasar perlindungan data dan kewenangan yang sah. Periksa dulu setiap perintah terminal yang diusulkan agen sebelum menyetujuinya.

## Gambaran alur

```mermaid
flowchart LR
    LAMA["1. SIMRS_KHANZA_LAMA\n(Cetak biru struktur, config, launcher)"] --> AGENT["GitHub Copilot Agent\n(VS Code Workspace)"]
    GH["2. SIMRS_KHANZA_GITHUB\n(Source code terbaru mas-elkhanza)"] --> AGENT
    AGENT -->|"Tahap 1: Analisis & Perbandingan"| HASIL["3. SIMRS_KHANZA_HASIL_REBUILD\n(Kode baru + struktur lama)"]
    HASIL -->|"Clean, Build & Uji Database Salinan"| VALID{"Validasi Akhir\n& Uji Modul"}
```

## Ketentuan Paling Penting

1. **Acuan Kode:** *Source code* terbaru mengikuti repositori GitHub resmi SIMRS Khanza.
2. **Kompatibilitas Struktur:** Struktur folder hasil rebuild harus tetap kompatibel dengan SIMRS Khanza versi lama yang sudah berhasil di-build.
3. **Konsistensi Aset:** Nama folder, nama file, ekstensi file, format konfigurasi, *library* (pustaka pendukung), dan pola distribusi harus dipertahankan.
4. **Fitur Terjaga:** Fitur lama yang masih digunakan rumah sakit tidak boleh hilang.
5. **Keamanan Data:** Database dan data pasien harus tetap aman (selalu uji di database salinan).
6. **Validasi Nyata:** Hasil akhir harus benar-benar berhasil di-build dan diuji jalan, bukan hanya menghasilkan kode sumber.

---

## 1. Siapkan Link dan Peralatan yang Dibutuhkan

| Kebutuhan | Fungsi | Tautan Resmi |
| :--- | :--- | :--- |
| **Repo Resmi SIMRS Khanza** | Mengambil *source code* utama terbaru | [mas-elkhanza/SIMRS-Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza) |
| **Build Lama SIMRS Khanza** | Referensi struktur folder aplikasi jadi | [Google Drive SIMRS Khanza](https://drive.google.com/drive/folders/0ByL--Jg6bdF7RG1NSlVTT2ZPODg) |
| **Dokumentasi Resmi** | Panduan & referensi teknis Khanza | [Wiki SIMRS Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza/wiki) |
| **Visual Studio Code** | Editor kode utama tempat kerja | [Download VS Code](https://code.visualstudio.com/) |
| **GitHub Copilot** | Ekstensi AI coding & Agent Mode | [GitHub Copilot Marketplace](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) |
| **Git for Windows** | Alat untuk mengunduh & mengelola repo | [Download Git for Windows](https://git-scm.com/downloads/win) |
| **Java Development Kit (JDK)** | Mesin pengompilasi & penjalan Java | [Download Eclipse Temurin](https://adoptium.net/) |

*Catatan versi JDK:* Pilih versi JDK sesuai konfigurasi project lama dan terbaru (periksa `nbproject/project.properties` di repositori: rilis terbaru `mas-elkhanza/SIMRS-Khanza` menargetkan **JDK 25**, sedangkan versi lama umumnya memakai **JDK 8** atau **JDK 11**).

---

## 2. Install dan Persiapkan VS Code

1. Install **Visual Studio Code**.
2. Install **Git for Windows**.
3. Install ekstensi **GitHub Copilot** dan paket Java di VS Code.
4. Login ke akun GitHub Anda di dalam VS Code.
5. Aktifkan **GitHub Copilot Chat** dan pastikan fitur **Agent Mode** tersedia.
6. Pastikan **Java Development Kit (JDK)** sudah terpasang sesuai kebutuhan project.

**Daftar ekstensi VS Code yang diperlukan:**

* `GitHub Copilot`
* `GitHub Copilot Chat`
* `Extension Pack for Java`
* `Debugger for Java`
* `Project Manager for Java`

*Referensi resmi:* [Panduan GitHub Copilot Agent Mode](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode?tool=visualstudio) dan [Ringkasan VS Code AI Agents](https://code.visualstudio.com/docs/agents/overview).

---

## 3. Siapkan Tiga Folder Kerja Project

Buat satu folder induk di komputer, misalnya `D:\PROJECT_SIMRS\`, dengan tiga subfolder terpisah:

```text
D:\PROJECT_SIMRS\
├── SIMRS_KHANZA_LAMA\           # Aplikasi versi lama yang sudah berhasil di-build
├── SIMRS_KHANZA_GITHUB\         # Source code terbaru dari GitHub
└── SIMRS_KHANZA_HASIL_REBUILD\  # Folder kosong untuk hasil rebuild
```

### A. Folder `SIMRS_KHANZA_LAMA`

* **Jika sudah punya instalasi lama:** Salin **seluruh folder aplikasi** (jangan hanya file `.jar`). Pastikan folder konfigurasi (`setting`), folder library (`lib`), file launcher (`.bat`/`.sh`/`.exe`), resource, laporan (`report`), dan file pendukung lainnya ikut disalin.
* **Jika belum punya:**
  1. Buka Google Drive SIMRS Khanza pada tabel di atas.
  2. Unduh paket aplikasi build jadi.
  3. Ekstrak seluruh isinya ke `SIMRS_KHANZA_LAMA`.
  4. Periksa kelengkapan file dan foldernya.

### B. Folder `SIMRS_KHANZA_GITHUB`

Buka terminal di VS Code, lalu jalankan:

```powershell
cd D:\PROJECT_SIMRS
git clone https://github.com/mas-elkhanza/SIMRS-Khanza.git SIMRS_KHANZA_GITHUB
```

Jika folder sudah pernah di-clone sebelumnya, periksa perubahan lokal terlebih dahulu sebelum memperbarui *(jangan jalankan `git pull` jika ada ubahan lokal yang belum diamankan)*:

```bash
git status
git pull
```

### C. Folder `SIMRS_KHANZA_HASIL_REBUILD`

Buat folder kosong bernama `SIMRS_KHANZA_HASIL_REBUILD` untuk tempat kerja Copilot. Folder lama dan folder GitHub harus tetap utuh sebagai referensi.

---

## 4. Buka Ketiga Folder di Workspace VS Code

1. Buka **Visual Studio Code**.
2. Klik menu **File**, lalu pilih **Add Folder to Workspace...**.
3. Tambahkan `SIMRS_KHANZA_LAMA`.
4. Tambahkan `SIMRS_KHANZA_GITHUB`.
5. Tambahkan `SIMRS_KHANZA_HASIL_REBUILD`.
6. Simpan Workspace (**File** -> **Save Workspace As...**) agar mudah dibuka kembali.

| Nama Folder | Peran di Workspace |
| :--- | :--- |
| `SIMRS_KHANZA_LAMA` | Cetak biru struktur folder & acuan kompatibilitas (hanya dibaca) |
| `SIMRS_KHANZA_GITHUB` | Sumber *source code* terbaru dari GitHub (hanya dibaca) |
| `SIMRS_KHANZA_HASIL_REBUILD` | Lokasi seluruh pengerjaan & hasil *rebuild* |

---

## 5. Aktifkan GitHub Copilot Agent Mode

1. Klik ikon **Copilot** di VS Code untuk membuka **Copilot Chat**.
2. Ubah mode chat dari *Ask* menjadi **Agent**.
3. Pilih model AI yang tersedia.
4. Pastikan Copilot memiliki akses membaca ketiga folder di Workspace.
5. Aktifkan **izin eksekusi manual** untuk perintah terminal agar Anda bisa memeriksa setiap perintah sebelum dijalankan.

---

## 6. Master Prompt Utama untuk GitHub Copilot Agent

Salin seluruh instruksi di bawah ini ke **Copilot Chat (Agent Mode)**:

```text
MASTER PROMPT REBUILD SIMRS KHANZA TERBARU MENGGUNAKAN GITHUB COPILOT AGENT

Anda adalah Senior Software Engineer, Java Developer, Software Architect, Database Engineer, dan Quality Assurance Engineer.

Saya ingin Anda membangun ulang aplikasi SIMRS Khanza versi lama menggunakan source code terbaru dari repository GitHub resmi.

SUMBER PROJECT
Terdapat tiga folder utama:
1. SIMRS_KHANZA_LAMA: Berisi aplikasi SIMRS Khanza lama yang sudah berhasil di-build dan memiliki struktur folder yang sudah digunakan.
2. SIMRS_KHANZA_GITHUB: Berisi source code SIMRS Khanza dari repository resmi https://github.com/mas-elkhanza/SIMRS-Khanza
3. SIMRS_KHANZA_HASIL_REBUILD: Folder khusus untuk menyimpan hasil pembangunan ulang.

TUJUAN UTAMA
Bangun ulang aplikasi SIMRS Khanza berdasarkan source code GitHub terbaru dengan tetap mempertahankan struktur folder, nama file, ekstensi file, konfigurasi, dan pola distribusi aplikasi yang kompatibel dengan versi lama.

PRIORITAS:
- Source code mengacu pada GitHub terbaru.
- Struktur folder mengacu pada aplikasi lama.
- Kompatibilitas file dan konfigurasi tetap dipertahankan.
- Seluruh fitur lama yang masih diperlukan tetap berfungsi.
- Hasil akhir dapat di-build dan dijalankan.

TAHAP 1: ANALISIS SELURUH PROJECT
Lakukan pemeriksaan menyeluruh terhadap:

A. SIMRS_KHANZA_LAMA
1. Scan seluruh direktori.
2. Catat seluruh folder dan subfolder.
3. Catat seluruh nama file.
4. Catat ekstensi setiap file.
5. Identifikasi file Java.
6. Identifikasi file JAR.
7. Identifikasi file XML.
8. Identifikasi file properties.
9. Identifikasi file konfigurasi.
10. Identifikasi file launcher.
11. Identifikasi folder library.
12. Identifikasi resource gambar, suara, laporan, dan dokumen.
13. Identifikasi seluruh modul aplikasi.

B. SIMRS_KHANZA_GITHUB
1. Scan repository secara menyeluruh.
2. Identifikasi semua project dan subproject.
3. Identifikasi struktur source code terbaru.
4. Identifikasi perubahan class Java.
5. Identifikasi perubahan package.
6. Identifikasi perubahan library.
7. Identifikasi perubahan database.
8. Identifikasi perubahan konfigurasi.
9. Identifikasi fitur baru.
10. Identifikasi fitur lama yang diubah atau dihapus.

C. Buat tiga laporan:
- ANALISIS_PROJECT_LAMA.md
- ANALISIS_PROJECT_GITHUB.md
- PERBANDINGAN_PROJECT.md

Jangan mengubah file apa pun sebelum analisis selesai.

TAHAP 2: STRUKTUR FOLDER WAJIB DIPERTAHANKAN
Project SIMRS_KHANZA_LAMA adalah acuan struktur hasil akhir.

WAJIB mempertahankan:
1. Nama folder utama.
2. Nama subfolder.
3. Struktur direktori.
4. Nama file utama.
5. Ekstensi file.
6. Lokasi file konfigurasi.
7. Lokasi library.
8. Lokasi resource.
9. Lokasi file laporan.
10. Lokasi file launcher.
11. Lokasi file database.
12. Struktur folder distribusi aplikasi.

Jangan mengubah struktur folder tanpa alasan teknis yang jelas.
Jangan mengganti ekstensi file secara sembarangan.
Jangan mengganti format konfigurasi.
Jangan menghapus folder lama yang masih digunakan.
Jika GitHub memiliki folder atau file tambahan, sesuaikan penempatannya dengan struktur project lama.
Jika ada perubahan arsitektur yang tidak dapat diakomodasi tanpa mengubah struktur, jelaskan terlebih dahulu dan minta persetujuan.

Buat laporan:
- STRUKTUR_PROJECT_LAMA.txt
- STRUKTUR_PROJECT_GITHUB.txt
- STRUKTUR_PROJECT_HASIL_REBUILD.txt
- LAPORAN_KOMPATIBILITAS.md

TAHAP 3: BACKUP DAN PERLINDUNGAN DATA
1. Jangan pernah mengubah folder SIMRS_KHANZA_LAMA secara langsung.
2. Jangan mengubah folder SIMRS_KHANZA_GITHUB.
3. Semua perubahan dilakukan pada SIMRS_KHANZA_HASIL_REBUILD.
4. Buat backup sebelum setiap perubahan besar.
5. Lindungi file konfigurasi.
6. Lindungi file database.
7. Lindungi file upload.
8. Lindungi dokumen medis.
9. Jangan menimpa database produksi.
10. Gunakan database pengujian.

TAHAP 4: REBUILD SOURCE CODE
Gunakan source code GitHub sebagai referensi utama.

Lakukan:
1. Pembaruan source code Java.
2. Pembaruan class yang sudah diperbaiki.
3. Pembaruan library sesuai dependensi.
4. Pembaruan konfigurasi project.
5. Penyesuaian package.
6. Penyesuaian resource.
7. Penyesuaian koneksi database.
8. Penyesuaian file build.
9. Perbaikan error kompilasi.
10. Penyesuaian seluruh modul.

Pastikan implementasi terbaru tetap kompatibel dengan struktur project lama.
Jangan sekadar menyalin file.
Lakukan pemeriksaan dependensi dan hubungan antarclass.
Jangan membuat implementasi fiktif untuk menggantikan fitur yang belum ditemukan.

TAHAP 5: PEMBARUAN MODUL SIMRS
Periksa seluruh modul yang tersedia di repository, termasuk:
1. Modul utama SIMRS Khanza.
2. Modul pendaftaran pasien.
3. Modul rawat jalan.
4. Modul rawat inap.
5. Modul IGD.
6. Modul rekam medis.
7. Modul farmasi.
8. Modul apotek.
9. Modul laboratorium.
10. Modul radiologi.
11. Modul kasir.
12. Modul billing.
13. Modul antrian loket.
14. Modul antrian poli.
15. Modul antrian apotek.
16. Modul laporan.
17. Modul manajemen pengguna.
18. Modul integrasi BPJS jika tersedia.
19. Modul pendukung lainnya.

Jangan mengasumsikan semua modul memiliki project atau folder yang sama. Identifikasi berdasarkan repository aktual.
Pertahankan fitur lama yang masih digunakan.

TAHAP 6: DATABASE
1. Identifikasi database yang digunakan.
2. Pelajari struktur database lama.
3. Pelajari perubahan database terbaru.
4. Bandingkan tabel.
5. Bandingkan kolom.
6. Bandingkan relasi.
7. Identifikasi perubahan query.
8. Identifikasi perubahan stored procedure jika ada.
9. Buat skrip migrasi jika diperlukan.
10. Uji migrasi menggunakan database salinan.

Jangan menghapus data pasien, transaksi, rekam medis, dan riwayat pelayanan.
Jangan menjalankan perubahan database produksi secara otomatis.

TAHAP 7: BUILD APLIKASI
Periksa teknologi build yang digunakan oleh masing-masing project.
Jangan mengasumsikan semua project menggunakan metode build yang sama.

Periksa:
- Java Development Kit
- NetBeans compatibility
- Apache Ant
- Maven jika digunakan
- File build.xml
- File pom.xml jika tersedia
- Library eksternal
- Manifest
- Konfigurasi classpath
- Resource aplikasi

Lakukan:
1. Clean.
2. Build.
3. Perbaiki error.
4. Build ulang.
5. Periksa file JAR.
6. Periksa launcher.
7. Periksa dependensi runtime.
8. Periksa resource.
9. Uji aplikasi.

TAHAP 8: PENGUJIAN APLIKASI
Uji fungsi utama:
- Login
- Hak akses
- Pendaftaran pasien
- Pencarian pasien
- Rawat jalan
- Rawat inap
- IGD
- Rekam medis
- Farmasi
- Laboratorium
- Radiologi
- Kasir
- Billing
- Antrian
- Pelaporan
- Cetak dokumen
- Koneksi database
- Integrasi eksternal

Pastikan setiap modul benar-benar berfungsi.
Jangan menyatakan berhasil jika hanya berhasil dikompilasi.
Lakukan pengujian dengan data dummy atau database pengujian yang telah disiapkan.

TAHAP 9: VALIDASI STRUKTUR AKHIR
Bandingkan SIMRS_KHANZA_LAMA dengan SIMRS_KHANZA_HASIL_REBUILD.
Pastikan:
1. Folder utama tetap kompatibel.
2. Subfolder penting tersedia.
3. Nama file utama konsisten.
4. Ekstensi file dipertahankan.
5. Konfigurasi tetap kompatibel.
6. Library tersedia.
7. Resource tersedia.
8. Launcher tetap dapat digunakan.
9. Tidak ada file penting yang hilang.
10. Tidak ada modul penting yang terhapus.

File yang memang sudah tidak digunakan boleh ditangani setelah dampaknya dianalisis dan disetujui.

TAHAP 10: HASIL AKHIR
Simpan seluruh hasil pada SIMRS_KHANZA_HASIL_REBUILD.
Siapkan:
1. Source code terbaru.
2. Struktur folder kompatibel versi lama.
3. File hasil build.
4. File JAR.
5. Library.
6. File konfigurasi.
7. File launcher.
8. Database dan skrip migrasi.
9. Dokumentasi instalasi.
10. Laporan perbandingan source code.
11. Laporan kompatibilitas struktur.
12. Laporan pengujian.

ATURAN KERJA GITHUB COPILOT AGENT
- Kerjakan secara bertahap.
- Analisis sebelum melakukan perubahan.
- Tampilkan rencana kerja.
- Berikan laporan progres.
- Jangan menghapus file penting.
- Jangan mengubah folder sumber.
- Jangan menimpa database produksi.
- Jangan melakukan migrasi tanpa persetujuan.
- Jangan mengklaim fitur berhasil tanpa pengujian.
- Periksa hasil setiap perubahan.
- Jika menemukan error, analisis penyebab dan perbaiki.
- Jika tidak yakin, berhenti dan minta persetujuan.

TARGET AKHIR
Menghasilkan SIMRS KHANZA versi terbaru berdasarkan GitHub dengan struktur folder dan pola distribusi yang kompatibel dengan SIMRS Khanza versi lama.
Aplikasi harus berhasil di-build, dapat dijalankan, database terhubung, fitur utama berfungsi, dan seluruh hasil perubahan terdokumentasi.
```

---

## 7. Berikan Perintah Lanjutan Satu per Satu

Setelah mengirim Master Prompt di atas, jangan langsung menyuruh Agent membangun semuanya sekaligus. Kirim 6 perintah berikut secara berurutan setelah masing-masing tahap selesai:

1. **Perintah 1: Analisis (kirim pertama kali)**

    ```text
    Mulai lakukan analisis menyeluruh terhadap SIMRS_KHANZA_LAMA dan SIMRS_KHANZA_GITHUB. Jangan mengubah file. Buat laporan perbandingan struktur folder, file, dependensi, modul, dan database. Tampilkan rencana rebuild yang mempertahankan struktur folder lama.
    ```

2. **Perintah 2: Persiapan**

    ```text
    Berdasarkan hasil analisis, siapkan folder SIMRS_KHANZA_HASIL_REBUILD. Salin struktur project lama ke folder tersebut tanpa mengubah folder sumber. Buat backup dan laporan file yang akan diperbarui.
    ```

3. **Perintah 3: Implementasi**

    ```text
    Mulai implementasikan pembaruan source code dari GitHub ke project hasil rebuild. Pertahankan struktur folder lama, nama file penting, ekstensi, konfigurasi, dan kompatibilitas launcher. Kerjakan secara bertahap per modul dan laporkan setiap perubahan.
    ```

4. **Perintah 4: Perbaikan**

    ```text
    Periksa seluruh error kompilasi, dependensi, konfigurasi, koneksi database, dan resource. Perbaiki error berdasarkan penyebabnya. Jangan menghapus fitur lama untuk sekadar membuat build berhasil.
    ```

5. **Perintah 5: Build**

    ```text
    Lakukan Clean and Build seluruh project yang relevan. Periksa hasil JAR, library, konfigurasi, launcher, dan resource. Pastikan aplikasi benar-benar dapat dijalankan. Laporkan project yang berhasil dan gagal dibangun.
    ```

6. **Perintah 6: Finalisasi**

    ```text
    Lakukan validasi akhir antara struktur SIMRS_KHANZA_LAMA dan SIMRS_KHANZA_HASIL_REBUILD. Buat laporan kompatibilitas, daftar perubahan, hasil pengujian, dan dokumentasi instalasi. Jangan menyatakan selesai jika masih terdapat error yang belum diselesaikan.
    ```

---

## 8. Checklist Hasil Akhir

Gunakan daftar ini untuk memastikan seluruh proses benar-benar tuntas:

- [ ] Copilot berhasil membaca folder lama (`SIMRS_KHANZA_LAMA`)
- [ ] Copilot berhasil membaca *source code* GitHub (`SIMRS_KHANZA_GITHUB`)
- [ ] Laporan perbandingan struktur selesai dibuat
- [ ] Folder lama tidak berubah sama sekali
- [ ] Folder hasil rebuild (`SIMRS_KHANZA_HASIL_REBUILD`) sudah dibuat
- [ ] Nama folder dan file penting tetap kompatibel
- [ ] Library dan dependensi sudah diperiksa
- [ ] Database sudah diuji pada database salinan *(staging)*
- [ ] Semua project yang diperlukan berhasil di-build
- [ ] File `.jar` berhasil dibuat
- [ ] Launcher berhasil dijalankan
- [ ] Login dan koneksi database berhasil diuji
- [ ] Modul pelayanan berhasil diuji
- [ ] Laporan akhir dan dokumentasi tersedia

---

## 9. Catatan Penting Sebelum Digunakan di Rumah Sakit

* **Gunakan Database Salinan:** Selalu uji aplikasi dan skrip migrasi pada salinan database, bukan database produksi.
* **Privasi Data Pasien:** Jangan memasukkan data pasien asli ke layanan AI tanpa dasar perlindungan data dan kewenangan yang sah.
* **Tinjau Kode & Perintah:** Periksa kode yang dihasilkan AI dan jangan menyetujui perintah terminal yang menghapus file atau database tanpa membacanya terlebih dahulu.
* **Backup & Uji Bridging:** Lakukan *backup* penuh sebelum implementasi di server operasional, dan uji ulang integrasi BPJS, SATUSEHAT, serta perangkat eksternal.
* **Patuhi Lisensi:** Perhatikan ketentuan lisensi SIMRS Khanza (*Aladdin Free Public License*) yang tercantum di repositori resminya.

---

## 10. Rekomendasi Pengaturan Copilot

Untuk proyek sebesar SIMRS Khanza, gunakan **Agent Mode dengan izin manual** (*manual approval*) agar setiap perubahan lintas file dan eksekusi perintah terminal tetap berada di bawah kendali Anda.

**Prinsip Utama:** Jangan meminta Copilot menulis ulang seluruh aplikasi dari nol. Gunakan `SIMRS_KHANZA_LAMA` sebagai cetak biru struktur, `SIMRS_KHANZA_GITHUB` sebagai sumber pembaruan, dan `SIMRS_KHANZA_HASIL_REBUILD` sebagai ruang pengerjaan agar aplikasi terbarui tanpa merusak kompatibilitas instalasi yang sudah berjalan.

---

**Mulai dari sini:** siapkan tiga folder kerja, tempel Master Prompt, lalu kirim Perintah 1 sampai 6 satu per satu. Referensi tambahan: [GitHub Copilot Agent Mode Docs](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode?tool=visualstudio), [VS Code Agentic Coding Tutorial](https://code.visualstudio.com/docs/agents/agents-tutorial), dan [Source Code SIMRS Khanza](https://github.com/mas-elkhanza/SIMRS-Khanza). Terkait: [panduan pemasangan](../pemasangan/index.md) dan [update database](update-database.md).
