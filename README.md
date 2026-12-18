# Docs IT Support SIMRS Khanza

Situs dokumentasi statis untuk catatan kerja dan tutorial pemecahan masalah SIMRS Khanza. Dibangun dengan MkDocs Material dan diterbitkan otomatis ke GitHub Pages.

**Alamat situs:** https://roni4046.github.io

## Isi

- Panduan kerja dan alur penanganan gangguan
- Format laporan masalah
- Gambaran lingkungan sistem
- Template dan contoh catatan kasus
- Checklist harian dan backup
- Tautan referensi resmi

## Menulis

Semua konten ada di folder `docs/`. Tambah atau edit file Markdown, lalu commit ke branch `main`. GitHub Actions akan membangun dan menerbitkan situs otomatis.

Panduan lengkap ada di halaman [Cara pakai](docs/panduan/cara-pakai.md).

## Jalankan di komputer sendiri

Butuh Python 3.11 atau lebih baru.

```bash
pip install -r requirements.txt
mkdocs serve
```

Buka alamat yang muncul di terminal, biasanya `http://127.0.0.1:8000`.

Untuk membuat hasil build tanpa server:

```bash
mkdocs build --strict
```

Hasilnya ada di folder `site/`.

## Aturan penting

Situs ini **publik**. Jangan menulis data pasien, NIK, nomor BPJS, kata sandi, token, atau informasi sensitif lainnya di file mana pun di repository ini.
