# Gambaran sistem

Halaman ini tempat mencatat topologi dan identitas sistem di tempat kerja. Isi dengan data yang **bukan rahasia** dan sesuai kebijakan rumah sakit.

!!! warning "Bagian yang boleh dan tidak boleh ditulis"
    Boleh: nama modul, alur kerja, versi aplikasi, daftar server per peran.
    Tidak boleh: kata sandi, kunci API, alamat IP internal yang sensitif, data pasien.

## Peran dan alur

```mermaid
flowchart TD
    U[Petugas di unit] --> K[Komputer / browser client]
    K --> A[Aplikasi SIMRS Khanza]
    A --> D[(Database)]
    A --> P[Layanan cetak / antrian]
    A --> E[Integrasi eksternal]
```

## Identitas lingkungan

Isi sendiri sesuai kondisi di lapangan.

| Item | Nilai |
|---|---|
| Nama aplikasi | SIMRS Khanza |
| Versi yang dipakai | `<diisi>` |
| Sistem operasi server | `<diisi>` |
| Database | `<diisi>` |
| Alamat akses aplikasi | `<diisi, atau internal saja>` |
| Unit yang memakai | `<diisi>` |

## Perubahan terakhir

| Tanggal | Perubahan | Dicatat oleh |
|---|---|---|
| `<diisi>` | `<diisi>` | `<diisi>` |

Menurut keterangan resmi proyek, SIMRS Khanza adalah perangkat lunak manajemen rumah sakit, klinik, dan puskesmas yang sumbernya tersedia dan dapat digunakan tanpa biaya, dengan ketentuan penggunaan tertentu. Rinciannya ada di [tautan resmi](../referensi/tautan.md). Untuk gambaran arsitektur dan langkah pemasangan lengkap, buka [Panduan Pemasangan](../pemasangan/index.md).

!!! note "Kenapa halaman ini sengaja kosong?"
    Supaya kamu mengisi sesuai lingkunganmu sendiri. Meniru konfigurasi orang lain sering menyesatkan karena tiap rumah sakit punya versi dan jaringan berbeda.
