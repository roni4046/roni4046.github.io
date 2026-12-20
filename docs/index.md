# Docs IT SIMRS Khanza

Catatan kerja dan tutorial pemecahan masalah untuk tim IT Support yang mendampingi SIMRS Khanza. Isi halaman ini ditulis oleh orang yang menjalankan sistem di lapangan, bukan oleh vendor, jadi fokusnya pada hal yang benar-benar dibutuhkan saat ada gangguan.

!!! warning "Jangan tulis data pasien di sini"
    Situs ini **publik**. Jangan pernah memasukkan data pasien, NIK, nomor BPJS, kata sandi, token, alamat IP sensitif, atau nama petugas tanpa izin. Gunakan contoh nama seperti `User A` atau `RS Contoh`.

## Mulai dari mana

| Kebutuhan | Buka |
|---|---|
| Lihat profil & CV penulis | [Profil Roni Saputra](profil.md) |
| Pasang SIMRS Khanza dari awal | [Panduan pemasangan](pemasangan/index.md) |
| Baru pakai dokumentasi ini | [Cara pakai](panduan/cara-pakai.md) |
| Ada gangguan sekarang | [Alur penanganan](panduan/alur-support.md) dan [format laporan](panduan/standar-laporan.md) |
| Mau mencari kasus yang pernah terjadi | [Daftar kasus](pemecahan-masalah/index.md) |
| Mau menambah catatan baru | [Template kasus](pemecahan-masalah/template-kasus.md) |
| Mau update database ke versi baru | [Tutorial update database](tutorial/update-database.md) |
| Mau update folder webapps | [Tutorial update webapps](tutorial/update-webapps.md) |
| Mau build ulang aplikasi dengan bantuan AI | [Tutorial Copilot Agent](tutorial/rebuild-dengan-copilot.md) |
| Mau mengisi kunci bridging di `database.xml` | [Panduan database.xml & bridging](tutorial/database-xml.md) |
| Mau urus akses & validasi BPJS | [Akses dev & Trustmark](informasi/akses-server-development.md), [Akun Trustmark](informasi/pendaftaran-akun-trustmark.md), [FRISTA](informasi/frista.md), [Fingerprint](informasi/fingerprint.md), [Pakta integritas](informasi/pakta-integritas.md) |
| Mau cek rutin harian | [Checklist harian](checklist/harian.md) |

## Cara kerja singkat

```mermaid
flowchart LR
    A[Laporan masuk] --> B[Catat gejala]
    B --> C[Cek dampak]
    C --> D{Cek kasus lama}
    D -- Ada --> E[Ikuti langkah]
    D -- Tidak ada --> F[Diagnosa]
    E --> G[Verifikasi]
    F --> G
    G --> H[Tulis catatan baru]
```

## Prinsip dokumentasi

1. **Satu gangguan, satu halaman.** Mudah dicari nanti.
2. **Tulis versi sistem dan tanggal kejadian.** Tanpa itu, catatan cepat usang.
3. **Tulis langkah yang benar-benar dijalankan**, bukan teori.
4. **Sembunyikan rahasia.** Ganti nilai sensitif dengan `<diisi saat kejadian>`.

Sumber resmi SIMRS Khanza ada di [halaman tautan](referensi/tautan.md).
