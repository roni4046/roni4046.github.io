# Instalasi Face Recognition BPJS Kesehatan (FRISTA)

Panduan teknis instalasi dan konfigurasi biometrik wajah **FRISTA** bagi FKRTL / Rumah Sakit.

!!! note "Sumber halaman"
    Disalin dari [RADAR TIREG 7: Instalasi FRISTA](https://radar.tireg7.net/informasi/frista), terakhir diperbarui di sumber pada **15 December 2026**. Cek kembali tautan dan versi aplikasi di sumber bila ada perubahan.

## 1. Spesifikasi perangkat keras & sistem operasi

### A. Rekomendasi webcam

- Kamera **0,9 MP**, resolusi minimal **720p**, frame rate **30 fps**.
- *Universal mounting clip* yang pas untuk laptop, LCD, atau layar.
- Contoh yang cukup: **Logitech C270 HD WEBCAM**. Webcam 1080p ke atas lebih baik untuk akurasi dan kecepatan deteksi.

![Webcam Logitech C270 HD untuk FRISTA](../images/image1.jpg)

### B. Spesifikasi minimal PC

- **Sistem operasi:** Windows 11 64-bit.
- **RAM:** minimal 4 GB.

## 2. Unduhan & pemasangan aplikasi

Unduh dan ekstrak [frista_v3.0.2.zip](https://bpjskesehatano365-my.sharepoint.com/:u:/g/personal/herdiyanto_setiyawan_bpjs-kesehatan_go_id/IQCKAho9u3iSTYOL1y5c32MsAcKWkYDRw7K0u20Xv6eBBvs?e=sxnHn5) (versi 12 September 2024).

**Catatan v3.0.2:** kolom pencarian NIK / Nokaps tidak bisa diedit setelah verifikasi wajah.

!!! warning "Ekstraksi butuh waktu lama"
    File sumber FRISTA banyak dan besarnya besar. Tunggu sampai ekstraksi benar-benar selesai sebelum menjalankan aplikasi.

## 3. Konfigurasi awal & login

1. Jalankan **`frista.exe`** dari folder hasil ekstraksi.
2. Login memakai username dan password biometrik yang diberikan BPJS Kesehatan.

## 4. Tata laksana validasi wajah peserta

1. Masukkan **NOKA** (Nomor Kartu BPJS) atau **NIK** peserta di kolom pencarian.
2. Arahkan peserta menghadap lurus ke kamera dengan pencahayaan memadai.
3. Pastikan verifikasi wajah berhasil di FRISTA, baru simpan penerbitan SEP di VClaim atau Bridging VClaim (SIMRS).

## 5. Penanganan masalah

### Muncul "Camera tidak dapat dibuka"

1. Buka folder tempat FRISTA diekstraksi.
2. Cari dan edit **`config.conf`** dengan Notepad.
3. Isi `camera_id` berurutan `0`, `1`, `2`, `3`, lalu simpan dan buka lagi aplikasinya:

```ini
[CAMERA]
camera_id = 0
```

4. Coba satu per satu sampai kamera yang benar terbuka.

## 6. Saluran konsultasi

Hubungi Staf TI Wilayah BPJS Kesehatan yang menangani cabang faskes untuk pendampingan teknis modul **Biometrik / Fingerprint**.

Terkait: [Instalasi sidik jari](fingerprint.md) dan [pengajuan user & pakta integritas](pakta-integritas.md).
