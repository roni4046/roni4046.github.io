# Panduan Lengkap Download & Install Ubuntu Server (Terbaru, Desember 2026)

**Inti:** Version terbaru di [ubuntu.com/download/server](https://ubuntu.com/download/server) adalah **Ubuntu 26.04.1 LTS (Resolute Raccoon)** untuk server produksi, dan **Ubuntu 26.10 (Stonking Stingray)** untuk yang ingin fitur paling baru. Unduh ISO `live-server-amd64`, verifikasi SHA256, tulis ke USB 8 GB dengan Rufus/Etcher/Disks, lalu ikuti layar installer Subiquity.

Disusun 27 Desember 2026 dari dokumentasi resmi Canonical (live, bukan ingatan). Istilah singkat: **ISO** = berkas citra instalasi; **LTS** = versi dengan dukungan keamanan panjang; **UEFI** = cara boot modern pengganti BIOS; **LVM** = partisi yang mudah diperbesar; **LUKS** = enkripsi disk; **Netplan** = pengaturan jaringan Ubuntu Server.

---

## 1. Pilih versi

| Versi | Status | Dukungan | Kernel | Ukuran ISO amd64 | Cocok untuk |
|---|---|---|---|---|---|
| **26.04.1 LTS** (Resolute Raccoon) | **LTS terbaru**, rilis poin Agu 2026 | 5 tahun gratis, hingga 15 tahun dengan Ubuntu Pro | Linux 7.0 | ~2,7 GB (halaman unduh menulis 3 GB) | Server produksi, SIMRS, database, VPS |
| **26.10** (Stonking Stingray) | Versi terbaru (interim), Okt 2026 | 9 bulan, hingga Juli 2027 | Linux 7.3 | 2,8 GB amd64 / 2,9 GB arm64 | Lab, uji fitur baru, OpenSSL 4 / OpenSSH 10.5 |
| 24.04.5 LTS / 22.04.5 LTS | LTS sebelumnya, masih didukung | Sesuai jadwal LTS | - | - | Kompatibilitas aplikasi lama |

**Rekomendasi:** pakai **26.04.1 LTS**. Versi 26.10 membawa perubahan besar (OpenSSL 4, OpenSSH 10.5, `uutils coreutils` berbasis Rust, ROCm 10.0), jadi lebih cocok untuk pengujian daripada mesin produksi yang menjalankan aplikasi lama.

Fitur utama 26.04.1 LTS: kernel 7.0, jalur ganda untuk stack container (tradisional dengan pembaruan mayor reguler atau *stable track* untuk versi komponen konsisten), Valkey 9, PostgreSQL 18, MySQL dan MariaDB sebagai dukungan jangka panjang, serta DocumentDB.

---

## 2. Syarat sistem dan persiapan

| Kebutuhan | Minimal resmi di halaman unduh | Rekomendasi tutorial resmi |
|---|---|---|
| Prosesor | 64-bit: amd64 (Intel/AMD), arm64, ppc64el, s390x | amd64 untuk PC/server umum |
| RAM | **1,5 GB** | **2 GB atau lebih** |
| Disk kosong | **5 GB** | 20 GB ke atas, apalagi jika pakai LVM/LUKS atau database |
| Media | Port USB atau DVD | **USB 8 GB atau lebih** (data di USB akan hilang) |

Sebelum mulai:
1. **Backup data** di komputer/target. Installer bisa menghapus partisi dan isi disk, terutama opsi *Use an entire disk*.
2. Siapkan kabel jaringan (LAN dengan DHCP paling mudah) atau tahu IP statik, gateway, dan DNS bila server tanpa DHCP.
3. Siapkan nama host, nama pengguna, password kuat, dan (untuk server) kunci publik SSH bila ingin login tanpa password.
4. Cek dukungan boot USB/UEFI di BIOS/firmware mesin.

---

## 3. Cara download dari `ubuntu.com/download/server`

1. Buka [https://ubuntu.com/download/server](https://ubuntu.com/download/server).
2. Di bagian **Ubuntu 26.04.1 LTS**, klik **Download** pada baris **Intel or AMD 64-bit architecture** (3 GB).
3. Browser menuju halaman *Thank you for downloading Ubuntu Server 26.04.1 LTS*. Bila unduhan tidak mulai otomatis, klik **download now**.
4. Simpan ISO di folder biasa (mis. `Downloads`), **jangan** langsung di USB. Tunggu sampai selesai 100%.

**Tautan langsung dan alternatif resmi**

| Kebutuhan | Tautan |
|---|---|
| ISO 26.04.1 LTS amd64 (langsung) | [ubuntu-26.04.1-live-server-amd64.iso](https://releases.ubuntu.com/26.04.1/ubuntu-26.04.1-live-server-amd64.iso) |
| Torrent 26.04.1 LTS amd64 | [ubuntu-26.04.1-live-server-amd64.iso.torrent](https://releases.ubuntu.com/26.04/ubuntu-26.04.1-live-server-amd64.iso.torrent) |
| Direktori daftar berkas + `SHA256SUMS` | [releases.ubuntu.com/26.04/](https://releases.ubuntu.com/26.04/) |
| Unduhan 26.10 terbaru | [Halaman thank-you 26.10 amd64](https://ubuntu.com/download/server/thank-you?version=26.10&architecture=amd64&latest=true) |
| ARM64, IBM POWER, IBM Z, RISC-V, netboot, mirror | [Alternative downloads](https://ubuntu.com/download/alternative-downloads) · [ARM](https://ubuntu.com/download/server/arm) |

**Jebakan kecil di situs resmi:** di halaman `/download/server`, tautan berlabel *"Torrent for Server 26.10"* sebenarnya mengarah ke berkas torrent **26.04.1**. Gunakan tabel di atas agar tidak tertukar.

---

## 4. Verifikasi file unduhan (wajib untuk produksi)

Unduh juga `SHA256SUMS` dan `SHA256SUMS.gpg` dari [releases.ubuntu.com/26.04/](https://releases.ubuntu.com/26.04/) lalu taruh satu folder dengan ISO.

Nilai resmi untuk **ubuntu-26.04.1-live-server-amd64.iso** (dari `SHA256SUMS`, 27 Agu 2026):

```text
cc8a95cde20f6ced61a322420de00f10cc3c90ced545daa46cb9c1a117f1d927 *ubuntu-26.04.1-live-server-amd64.iso
```

**Cara cepat (Linux / macOS):**

```bash
sha256sum -c SHA256SUMS 2>&1 | grep OK
# atau satu baris tanpa SHA256SUMS:
echo "cc8a95cde20f6ced61a322420de00f10cc3c90ced545daa46cb9c1a117f1d927 *ubuntu-26.04.1-live-server-amd64.iso" | sha256sum --check
```

Output yang diharapkan: `ubuntu-26.04.1-live-server-amd64.iso: OK`.

**Windows (PowerShell):**

```powershell
Get-FileHash .\ubuntu-26.04.1-live-server-amd64.iso -Algorithm SHA256
```

Bandingkan hasilnya dengan hash di atas (huruf besar/kecil tidak masalah).

**Verifikasi tanda tangan GPG (opsional, paling kuat):**

```bash
gpg --keyid-format long --verify SHA256SUMS.gpg SHA256SUMS
```

Bila muncul `Can't check signature: No public key`, ambil kunci yang disebut dari server kunci Ubuntu, misalnya kunci CD Image resmi yang didokumentasikan Canonical:

```bash
gpg --keyid-format long --keyserver hkp://keyserver.ubuntu.com --recv-keys 0x46181433FBB75451 0xD94AA3F0EFE21092
gpg --keyid-format long --verify SHA256SUMS.gpg SHA256SUMS
```

`Good signature` berarti berkas `SHA256SUMS` benar-benar ditandatangani Canonical. Peringatan *"not certified with a trusted signature"* itu normal bila kunci belum ditandatangani sendiri. Panduan resmi: [How to verify your Ubuntu download](https://ubuntu.com/tutorials/tutorial-how-to-verify-ubuntu).

---

## 5. Buat USB bootable

USB minimal 8 GB. **Semua isi USB akan dihapus.**

### Windows: Rufus (paling umum)

Sumber: [Create a bootable USB stick](https://documentation.ubuntu.com/desktop/en/latest/how-to/create-a-bootable-usb-stick/) · unduhan resmi: [rufus.ie](https://rufus.ie/) · tautan langsung versi terbaru saat panduan ini disusun: [rufus-4.16.exe](https://github.com/pbatard/rufus/releases/download/v4.16/rufus-4.16.exe) (4.16, 17 Nov 2026, Windows x64).

1. Unduh Rufus terbaru dari [rufus.ie](https://rufus.ie/), jalankan (izinkan pembaruan online bila ditanya).
2. Colok USB, pilih perangkat yang tepat di kolom **Device**.

   ![Contoh tampilan Rufus dengan Partition scheme GPT dan Target system UEFI (non CSM)](../images/ubuntu-rufus-main.png)

   *Gambar resmi Rufus; ISO pada gambar hanya contoh tampilan, bukan ISO Ubuntu 26.04.1.*

3. Di **Boot selection**, klik **SELECT** (bukan DOWNLOAD), pilih ISO Ubuntu yang sudah diunduh.

   ![Klik SELECT pada Boot selection untuk memilih berkas ISO Ubuntu](../images/ubuntu-rufus-iso-selected.png)

   *Tangkapan layar dari dokumentasi Canonical.*

4. Untuk PC modern: **Partition scheme = GPT**, **Target system = UEFI (non-CSM)**. Ini juga solusi bila USB gagal boot di mesin yang menonaktifkan legacy/CSM.
5. Klik **START**. Saat muncul pemberitahuan *ISOHybrid image*, pilih **Write in ISO Image mode**.

   ![Dialog ISOHybrid image di Rufus, pilih Write in ISO Image mode](../images/ubuntu-rufus-isohybrid.png)

6. Konfirmasi peringatan penghapusan data, tunggu sampai status **READY**, lalu **CLOSE**.

   ![Status READY setelah Rufus selesai menulis ISO ke USB](../images/ubuntu-rufus-ready.png)

### Linux: GNOME Disks atau `dd`

- **Disks (paling aman):** buka aplikasi *Disks*, pilih USB di sidebar (bukan disk sistem), menu ⋮ → **Restore Disk Image…** → pilih ISO → **Start Restoring…** → selesai, klik **Eject**.

  ![Dialog Restore Disk Image di GNOME Disks](../images/ubuntu-disks-restore.png)

- **Terminal `dd` (hati-hati, salah target bisa merusak sistem):**

```bash
lsblk --scsi                       # cari nama USB, misalnya sda
sudo umount /dev/sda*              # ganti sda dengan nama USB Anda
sudo dd if=~/Downloads/ubuntu-26.04.1-live-server-amd64.iso of=/dev/sda bs=4M conv=fsync status=progress
```

Periksa dua kali argumen `if=` (file ISO) dan `of=` (perangkat USB, **tanpa angka partisi** seperti `sda1`).

### macOS: balenaEtcher atau `dd`

Etcher: unduh [etcher.balena.io](https://etcher.balena.io/), pilih **Flash from file** → ISO, **Select target** → USB, **Flash!**. Untuk `dd`, gunakan `diskutil list`, `diskutil unmountDisk /dev/diskN`, lalu `sudo dd if=Downloads/ubuntu-26.04.1-live-server-amd64.iso of=/dev/rdiskN bs=4m` dan `diskutil eject /dev/diskN`.

### Jebakan Ventoy 2026

Dokumentasi resmi Canonical memperingatkan: **Ventoy 1.1.11 (April 2026) memiliki bug yang membuat Ubuntu gagal terpasang dengan benar**. Pakai rilis Ventoy lain atau Rufus/Etcher/Disks.

---

## 6. Boot dari USB

1. Colok USB ke mesin target, nyalakan, tekan tombol boot menu saat logo awal muncul: biasanya `F12`, `Esc`, `F2`, atau `F10` (tergantung pabrikan).
2. Pilih perangkat USB, utamanya entri **UEFI: <nama USB>**.
3. Muncul layar *Welcome!* dengan pilihan bahasa, berarti boot berhasil.

   ![Layar Welcome / Language selection saat boot dari USB](../images/ubuntu-installer-language.png)

   *Tangkapan layar dari dokumentasi resmi Subiquity Canonical.*

Navigasi installer: panah `↑`/`↓`, `Tab`/`Shift+Tab`, `Space` atau `Enter` untuk memilih, `Esc` untuk kembali. Tombol global: `F1` bantuan, `Ctrl+Z` atau `F2` masuk shell, `Ctrl+L` menggambar ulang layar, `Ctrl+T` mode warna/Unicode. Sumber: [Operating the server installer](https://canonical-subiquity.readthedocs-hosted.com/en/latest/tutorial/operate-server-installer.html).

```mermaid
flowchart TD
  A[Download ISO 26.04.1 LTS] --> B[Verifikasi SHA256 / GPG]
  B --> C[Tulis ke USB 8 GB+]
  C --> D[Boot USB lewat menu UEFI]
  D --> E[Bahasa, Refresh, Keyboard]
  E --> F[Network, Proxy, Mirror]
  F --> G[Storage: entire disk / LVM / LUKS / custom]
  G --> H[Identity: user + hostname + password]
  H --> I[SSH + Snaps]
  I --> J[Install + security updates + Restart]
  J --> K[apt update, ufw, SSH, unattended-upgrades]
```

---

## 7. Instalasi layar per layar (Subiquity)

Sumber: [Screen-by-screen installer walk-through](https://canonical-subiquity.readthedocs-hosted.com/en/latest/tutorial/screen-by-screen.html) dan [Configuring storage](https://canonical-subiquity.readthedocs-hosted.com/en/latest/howto/configure-storage.html). Semua tangkapan layar di bagian ini berasal dari dokumentasi resmi Subiquity Canonical.

| Layar | Pilihan yang disarankan |
|---|---|
| **Language selection** | Pilih bahasa installer & sistem; `English` paling netral untuk server |
| **Refresh** (bila ada) | Pilih **Update to the latest installer** agar dapat perbaikan bug; installer akan restart di titik yang sama |
| **Keyboard** | Pilih tata letak keyboard; bila ragu gunakan *Identify keyboard* |
| **Zdev** | Khusus s390x, lewati di amd64 |
| **Network** | Kabel LAN biasanya otomatis DHCP. Untuk IP statik, buka interface → **Edit** → isi alamat/prefix, gateway, DNS (Netplan). Bila DHCP gagal, instalasi tetap bisa lanjut tanpa jaringan |
| **Proxy** | Kosongkan kecuali jaringan memang butuh proxy |
| **Mirror** | Biarkan deteksi otomatis (geolokasi), atau ganti ke mirror lokal bila lebih cepat |
| **Storage** | Lihat rincian di bawah |
| **Identity** | Isi **Your name**, **Your server's name** (hostname), **Pick a username**, **Choose a password**. User ini otomatis admin `sudo`; password tetap wajib walau nanti pakai kunci SSH |
| **SSH** | Centang **Install OpenSSH server** bila server dikelola jarak jauh. Bila mengimpor kunci dari GitHub/Launchpad, **autentikasi password otomatis dimatikan** |
| **Featured Server Snaps** | Pilih **Done** bila belum butuh layanan tambahan (bisa dipasang nanti lewat `apt` atau `snap`) |
| **Installation logs** | Tunggu proses selesai termasuk pemasangan update keamanan, lalu pilih **Restart Now**; cabut USB saat diminta/setelah reboot |

### Pilihan Storage

- **Use an entire disk** (paling sederhana): menghapus seluruh isi disk pilihan. Bisa centang **Set up this disk as an LVM group**, dan opsional **Encrypt the volume with LUKS** dengan passphrase yang harus dimasukkan setiap boot. Cocok untuk server baru.
- **Custom storage layout**: untuk partisi manual, RAID software (level 0/1/5/6/10), LVM volume group, atau multi-disk.
- **UEFI**: bootloader GRUB masuk ke EFI System Partition (ESP) minimal **538 MiB**, dipasang otomatis saat disk dipilih sebagai boot device; ESP harus ter-mount di `/boot/efi`.
- **Batasan installer**: tidak bisa **mengedit** tabel partisi yang sudah ada (hanya memakai partisi lama atau memformat ulang seluruh disk), tidak mengatur parameter lanjutan LVM/RAID, serta tidak mendukung iSCSI mount atau subvolume BTRFS. Untuk kebutuhan itu, buka shell installer (`Ctrl+Z`) lalu siapkan partisi/volume terlebih dahulu.

### Tangkapan layar layar penting

**Network** atur DHCP atau IP statik lewat tombol **Edit** pada interface:

![Layar Network connections di installer Ubuntu Server](../images/ubuntu-installer-network.png)

**Storage** menampilkan ringkasan partisi sebelum tombol **Done**:

![Layar Storage configuration di installer Ubuntu Server](../images/ubuntu-installer-storage.png)

**Identity** menentukan nama, hostname, username, dan password admin pertama:

![Layar Profile setup / Identity di installer Ubuntu Server](../images/ubuntu-installer-identity.png)

**SSH** mengaktifkan OpenSSH server untuk pengelolaan jarak jauh:

![Layar SSH Setup di installer Ubuntu Server](../images/ubuntu-installer-ssh.png)

**Installation complete** muncul setelah proses dan update keamanan selesai, lalu pilih **Restart Now**:

![Layar Installation complete di installer Ubuntu Server](../images/ubuntu-installer-complete.png)

---

## 8. Konfigurasi awal setelah reboot

Login dengan username dan password dari layar **Identity**, lalu jalankan:

```bash
# 1. Pastikan paket mutakhir
sudo apt update
sudo apt upgrade -y

# 2. Cek jaringan dan nama mesin
ip a
ip route
hostnamectl
timedatectl set-timezone Asia/Jakarta

# 3. Firewall: izinkan SSH DULU sebelum mengaktifkan ufw
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

**Aturan penting:** `ufw` default-nya **nonaktif** dan tanpa aturan. Kalau mengaktifkan `ufw` sebelum mengizinkan port SSH, Anda bisa terkunci dari luar. Batasi SSH ke jaringan tertentu bila memungkinkan:

```bash
sudo ufw allow proto tcp from 192.168.1.0/24 to any port 22
sudo ufw --dry-run allow http     # uji aturan tanpa menerapkan
```

**Pembaruan otomatis & Ubuntu Pro:**

```bash
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades

# Opsional: Ubuntu Pro gratis untuk pemakaian pribadi hingga 5 mesin
sudo pro attach <TOKEN>
```

**Pengerasan SSH (hanya setelah kunci publik teruji login):** ubah `/etc/ssh/sshd_config` untuk `PasswordAuthentication no`, lalu `sudo systemctl reload ssh`. Simpan sesi SSH yang sudah terbuka saat menguji sesi baru agar tidak terkunci.

**Rujukan:** [Firewall (ufw)](https://ubuntu.com/server/docs/how-to/security/firewalls) · [Automatic updates](https://canonical-ubuntu-server-documentation.readthedocs-hosted.com/en/latest/how-to/software/automatic-updates/).

---

## 9. Kendala umum dan solusinya

| Gejala | Penyebab paling mungkin | Solusi |
|---|---|---|
| USB tidak muncul di boot menu | Mode UEFI/CSM salah, USB ditulis sebagai file biasa | Tulis ulang dengan Rufus **GPT + UEFI (non-CSM)**; pilih entri `UEFI: <USB>` |
| Rufus menanya *ISOHybrid* | ISO Ubuntu mendukung USB & DVD | Pilih **Write in ISO Image mode** |
| Install gagal dari Ventoy | Bug Ventoy 1.1.11 (Apr 2026) | Pakai rilis Ventoy lain atau Rufus/Etcher/Disks |
| `sha256sum` tidak `OK` | Unduhan rusak / file salah | Unduh ulang dari `releases.ubuntu.com` atau torrent, cek ulang |
| Tidak ada jaringan saat install | DHCP gagal / kabel / VLAN | Lanjut tanpa jaringan, lalu atur `/etc/netplan/` dan `sudo netplan try` sebelum `sudo netplan apply` |
| Disk lama tidak bisa dipartisi ulang | Installer tidak bisa edit tabel partisi | Backup, lalu *Use an entire disk* atau siapkan partisi lewat shell installer (`Ctrl+Z`) |
| Lupa passphrase LUKS | Enkripsi disk aktif | Tidak ada cara reset; passphrase harus dimasukkan tiap boot, simpan di tempat aman |
| Tidak bisa SSH setelah `ufw enable` | Port 22 belum diizinkan | Dari konsol fisik/iLO/IPMI: `sudo ufw allow OpenSSH` |
| Aplikasi lama error di 26.10 | OpenSSL 4, OpenSSH 10.5, `uutils coreutils` | Pakai **26.04.1 LTS** untuk produksi, atau uji kompatibilitas dulu |

---

## 10. Checklist cepat sebelum install

- [ ] Versi dipilih: **26.04.1 LTS** (produksi) atau 26.10 (uji fitur)
- [ ] ISO amd64 diunduh lengkap dari `ubuntu.com/download/server`
- [ ] SHA256 cocok dengan `cc8a95cd...1d927` (atau sesuai `SHA256SUMS`)
- [ ] Data penting di target sudah di-backup
- [ ] USB 8 GB+ ditulis dengan Rufus/Etcher/Disks, bukan `copy-paste`
- [ ] Tahu IP statik/gateway/DNS bila tanpa DHCP
- [ ] Siap username, hostname, password, dan kunci SSH
- [ ] Setelah install: `apt update/upgrade`, `ufw allow OpenSSH` dulu baru `ufw enable`, `unattended-upgrades`

---

## 11. Sumber resmi

- [Halaman unduh Ubuntu Server](https://ubuntu.com/download/server) · [Alternative downloads](https://ubuntu.com/download/alternative-downloads)
- [Direktori rilis 26.04](https://releases.ubuntu.com/26.04/) · [`SHA256SUMS`](https://releases.ubuntu.com/26.04/SHA256SUMS) · [Catatan rilis 26.04](https://documentation.ubuntu.com/release-notes/26.04/) · [Catatan rilis 26.10](https://documentation.ubuntu.com/release-notes/26.10/)
- [How to verify your Ubuntu download](https://ubuntu.com/tutorials/tutorial-how-to-verify-ubuntu)
- [Create a bootable USB stick](https://documentation.ubuntu.com/desktop/en/latest/how-to/create-a-bootable-usb-stick/) · [Rufus](https://rufus.ie/)
- [Basic installation](https://ubuntu.com/server/docs/tutorial/basic-installation/) · [Operating the server installer](https://canonical-subiquity.readthedocs-hosted.com/en/latest/tutorial/operate-server-installer.html) · [Screen-by-screen](https://canonical-subiquity.readthedocs-hosted.com/en/latest/tutorial/screen-by-screen.html) · [Configuring storage](https://canonical-subiquity.readthedocs-hosted.com/en/latest/howto/configure-storage.html)
- [Firewall (ufw)](https://ubuntu.com/server/docs/how-to/security/firewalls)

Terkait: [Sisi server (Ubuntu)](server.md), [Ringkasan & arsitektur pemasangan](index.md), dan [Panduan lengkap database.xml & bridging](../tutorial/database-xml.md).
