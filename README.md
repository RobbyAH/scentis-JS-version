# <img src="https://raw.githubusercontent.com/lucide-react/lucide/main/icons/gem.svg" width="36" height="36" align="center" /> Scentis — Premium Fragrances E-Commerce

<p align="center">
  <img src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop" alt="Scentis Banner" width="100%" style="border-radius: 16px; margin-bottom: 20px;" />
</p>

<p align="center">
  <strong>Temukan aroma khas Anda dengan Scentis.</strong> Sebuah platform e-commerce parfum premium yang dirancang dengan estetika modern, performa tinggi, dan pengalaman berbelanja yang mewah serta mulus.
</p>

<p align="center">
  <a href="#fitur-utama">Fitur</a> •
  <a href="#teknologi-yang-digunakan">Teknologi</a> •
  <a href="#struktur-proyek">Struktur Proyek</a> •
  <a href="#panduan-instalasi">Instalasi</a> •
  <a href="#konfigurasi-database">Database</a> •
  <a href="#skrip-utilitas">Skrip Utilitas</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/next.js-%23000000.svg?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB" alt="React" />
  <img src="https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Prisma-39827B?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma ORM" />
  <img src="https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  <img src="https://img.shields.io/badge/Zustand-4B32C3?style=for-the-badge&logo=statuspage&logoColor=white" alt="Zustand State" />
</p>

---

## 🌟 Fitur Utama

### 🛍️ Pengalaman Belanja Premium
* **Desain Eksklusif & Elegan:** Antarmuka premium dengan animasi transisi yang mulus, didukung oleh Tailwind CSS dan ikon modern dari Lucide React.
* **Koleksi Terkategori:** Menu pencarian dan filter produk berdasarkan kategori (Men, Women, Unisex).
* **Keranjang Belanja Interaktif:** Penambahan, pengurangan, dan kalkulasi total belanja secara real-time yang dikelola dengan Zustand Store.

### 💳 Flow Checkout & Pelacakan Pesanan
* **Formulir Checkout Lengkap:** Input alamat pengiriman dan metode pengiriman dengan mudah.
* **Unggah Bukti Pembayaran:** Upload langsung foto bukti transfer untuk verifikasi admin.
* **Countdown Timer Pembayaran:** Batas waktu transfer otomatis untuk mencegah penumpukan pesanan yang belum dibayar.
* **Visual Status Pesanan:** Bar perkembangan status pesanan interaktif (Menunggu Pembayaran, Menunggu Konfirmasi, Dikonfirmasi, Dikemas, Dikirim, Sampai, Selesai, Dibatalkan).

### 🔐 Sistem Autentikasi & Otorisasi
* **Registrasi & Login:** Keamanan tingkat tinggi menggunakan **JWT (JSON Web Tokens)** & **Bcrypt** untuk enkripsi kata sandi.
* **Multi-role (User & Admin):** Pembagian hak akses yang ketat untuk mengamankan halaman dashboard admin dan halaman profil pengguna.

### 🖥️ Dashboard Admin Terpadu
* **Manajemen Produk:** CRUD (Create, Read, Update, Delete) produk parfum, kelola deskripsi, stok, harga, dan gambar.
* **Manajemen Pesanan:** Verifikasi bukti pembayaran, update status pengiriman, dan input nomor resi.
* **Manajemen Pengguna:** Lihat daftar pelanggan terdaftar dan kelola peran (Role) pengguna.
* **Manajemen Hubungi Kami:** Akses ke umpan balik (Feedback) dan pesan yang dikirimkan oleh pengunjung.

---

## 🛠️ Teknologi yang Digunakan

Aplikasi ini dibangun menggunakan tumpukan teknologi modern berkinerja tinggi:

| Teknologi | Deskripsi | Logo |
| :--- | :--- | :---: |
| **Next.js 14** | React Framework dengan App Router untuk Server-Side Rendering (SSR) & API Routes. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nextdotjs.svg" width="24" height="24" /> |
| **TypeScript** | Penulisan kode yang lebih aman dan terstruktur dengan sistem tipe statis. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/typescript.svg" width="24" height="24" /> |
| **Tailwind CSS** | Styling modern dengan pendekatan utility-first untuk desain yang responsif dan elegan. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/tailwindcss.svg" width="24" height="24" /> |
| **Prisma ORM** | Object-Relational Mapping (ORM) modern untuk komunikasi mudah dengan database MySQL. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/prisma.svg" width="24" height="24" /> |
| **MySQL** | Sistem manajemen database relasional yang tangguh untuk menyimpan data transaksi, produk, dan pengguna. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/mysql.svg" width="24" height="24" /> |
| **Zustand** | Manajemen state lokal yang ringan dan cepat untuk keranjang belanja dan status autentikasi. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/statuspage.svg" width="24" height="24" /> |
| **Bcrypt & JWT** | Autentikasi aman melalui token dan enkripsi password. | <img src="https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/jsonwebtokens.svg" width="24" height="24" /> |

---

## 📁 Struktur Proyek

Berikut adalah gambaran umum dari struktur direktori proyek Scentis:

```text
parfum/
├── app/                  # Next.js App Router (Halaman & API)
│   ├── admin/            # Halaman Dashboard Admin (Dashboard, Produk, Pesanan, User)
│   ├── api/              # API Endpoint (Auth, Products, Checkout, Orders, dll.)
│   ├── cart/             # Halaman Keranjang Belanja
│   ├── checkout/         # Halaman Checkout dan Upload Bukti Pembayaran
│   ├── products/         # Detail Produk & Katalog
│   ├── profile/          # Halaman Riwayat Pesanan & Profil User
│   └── globals.css       # Konfigurasi CSS & Tailwind
├── components/           # Komponen React Reusable (Navbar, Footer, OrderStatusBar, dll.)
├── lib/                  # Helper & Konfigurasi (Prisma Client, Auth Utils, Middleware)
├── prisma/               # Schema Database Prisma (MySQL)
├── store/                # Zustand State Stores (authStore, cartStore)
├── public/               # Aset Statis (Gambar, Logo, dll.)
├── package.json          # Manajemen Dependensi & Skrip
└── tsconfig.json         # Konfigurasi TypeScript
```

---

## 🚀 Panduan Instalasi

Ikuti langkah-langkah di bawah ini untuk menjalankan proyek ini di lingkungan lokal Anda:

### 1. Prasyarat
Pastikan Anda sudah menginstal perangkat lunak berikut:
* **Node.js** (Versi 18.x atau lebih baru)
* **MySQL Database Server** (Misalnya lewat XAMPP, Docker, atau MySQL Installer)

### 2. Kloning Repositori & Install Dependensi
Buka terminal Anda dan jalankan perintah berikut:
```bash
# Masuk ke direktori proyek
cd parfum

# Install semua paket dependensi yang dibutuhkan
npm install
```

### 3. Konfigurasi Environment Variables
Buat berkas bernama `.env` di direktori utama proyek (atau edit berkas `.env` yang sudah ada) dan sesuaikan kredensial database Anda:
```env
DATABASE_URL="mysql://username:password@localhost:3306/parfum_shop"
JWT_SECRET="masukkan-kunci-jwt-rahasia-anda-disini"
```
*Ganti `username`, `password`, dan `parfum_shop` sesuai dengan konfigurasi server MySQL Anda.*

### 4. Setup Database dengan Prisma
Jalankan perintah berikut untuk membuat tabel dan men-generate client Prisma:
```bash
# Push schema prisma ke database MySQL Anda (membuat tabel otomatis)
npx prisma db push

# Men-generate Prisma Client untuk digunakan di dalam aplikasi
npx prisma generate
```

### 5. Jalankan Aplikasi dalam Mode Pengembangan
Jalankan server lokal Anda menggunakan perintah:
```bash
npm run dev
```
Buka browser Anda dan akses halaman di **[http://localhost:3000](http://localhost:3000)**.

---

## ⚙️ Skrip Utilitas

Proyek ini dilengkapi dengan beberapa skrip utility NodeJS di root direktori untuk membantu administrasi data dengan cepat melalui terminal:

* **`node check_user.js`**: Memeriksa ketersediaan pengguna tertentu di database berdasarkan email atau nama.
* **`node update_role.js`**: Mengubah peran (Role) pengguna tertentu menjadi `ADMIN` untuk memberikan akses dashboard penuh.
* **`node check_statuses.js`**: Memeriksa status pesanan yang tercatat dalam sistem.
* **`node check_orders.js`**: Menampilkan daftar pesanan lengkap beserta total pembayaran dan statusnya.

Untuk menjalankannya, cukup jalankan perintah di bawah ini pada terminal:
```bash
node update_role.js
```

---

## 💎 Desain UI & UX Terbaik

Aplikasi Scentis menggunakan pendekatan desain modern yang terinspirasi oleh platform e-commerce fashion & kosmetik mewah:
* **Glassmorphism:** Sentuhan efek blur transparan pada beberapa kartu (cards) dan navigasi.
* **Micro-Animations:** Hover states yang hidup, efek scale pada gambar produk, dan loading skeleton yang halus.
* **Tailored Color Palette:** Kombinasi warna gelap dan emas/netral yang memberikan kesan eksklusif dan premium bagi para pembeli.

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah lisensi MIT. Silakan gunakan dan kembangkan aplikasi ini sesuai kebutuhan Anda.

---
<p align="center">Made with ❤️ for Scentis Premium Fragrances</p>
