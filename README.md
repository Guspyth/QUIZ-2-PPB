# 🍜 KantinKu — Aplikasi Pemesanan Makanan Kantin

Aplikasi mobile pemesanan makanan kantin berbasis **React Native + Expo**, dibuat sebagai tugas Quiz 2 PPB (Pemrograman Platform Berbasis Mobile).

---

## ✨ Fitur Utama

| Fitur | Keterangan |
|---|---|
| 🔐 **Autentikasi** | Login menggunakan FakeStoreAPI (`/auth/login`) |
| 🍽️ **List Menu** | Menampilkan produk dari FakeStoreAPI dengan filter kategori & pencarian |
| 🛒 **Keranjang** | Tambah/hapus item, atur jumlah, lihat total pesanan |
| 💳 **Perhitungan Total** | Subtotal + pajak 11% + grand total dalam Rupiah |
| 📋 **Riwayat Pesanan** | History semua transaksi lengkap dengan detail item |
| 👤 **Profil** | Informasi akun user dari FakeStoreAPI |
| 🌙 **Dark Mode** | Mendukung dark/light mode otomatis |

---

## 🛠️ Teknologi

- **React Native** 0.85 + **Expo** SDK 56
- **Expo Router** — file-based navigation
- **FakeStore API** — `https://fakestoreapi.com`
- **React Context API** — state management (Auth, Cart, Orders)
- Semua file menggunakan ekstensi **`.jsx`** (bukan `.tsx`)

---

## 📁 Struktur Project

```
src/
├── app/
│   ├── _layout.jsx       # Root layout + tab navigator
│   ├── index.jsx         # Screen: Menu (home)
│   ├── cart.jsx          # Screen: Keranjang
│   ├── history.jsx       # Screen: Riwayat Pesanan
│   ├── profile.jsx       # Screen: Profil User
│   └── login.jsx         # Screen: Login
├── context/
│   ├── AuthContext.jsx   # Auth state (login/logout)
│   ├── CartContext.jsx   # Cart state (add/remove/update)
│   └── OrderContext.jsx  # Orders state (history)
├── constants/
│   └── theme.js          # Warna & spacing
└── global.css            # CSS variables (web)
```

---

## 🚀 Cara Menjalankan

### 1. Clone repository

```bash
git clone https://github.com/<username>/Quiz-2-PPB.git
cd Quiz-2-PPB
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan aplikasi

```bash
# Expo Go (scan QR dengan HP)
npx expo start

# Android emulator
npx expo start --android

# iOS simulator
npx expo start --ios

# Web browser
npx expo start --web
```

---

## 🔑 Akun Demo

Gunakan akun dari FakeStoreAPI:

| Username | Password |
|---|---|
| `mor_2314` | `83r5^_` |
| `johnd` | `m38rmF$` |
| `kevinryan` | `kev02937@` |

---

## 📱 Screenshot Fitur

### Login Screen
- Form username & password
- Validasi error dari API
- Tampilkan/sembunyikan password

### Menu Screen
- Grid 2 kolom produk dari FakeStoreAPI
- Filter 5 kategori (Semua, Pakaian Pria/Wanita, Elektronik, Perhiasan)
- Search real-time
- Pull to refresh
- Tombol tambah ke keranjang dengan animasi feedback

### Cart Screen
- Daftar item dengan gambar, nama, harga
- Atur qty (+/−) atau hapus item
- Perhitungan: Subtotal → Pajak 11% → Grand Total
- Konfirmasi & proses pesanan

### History Screen
- Statistik: total pesanan, item, nilai belanja
- List semua transaksi berurutan
- Tap untuk lihat detail modal (item per pesanan)

### Profile Screen
- Avatar dengan inisial nama
- Info lengkap dari API (nama, email, telepon, alamat)
- Statistik akun
- Tombol logout dengan konfirmasi

---

## 👨‍💻 Dibuat oleh

Nama: Agus Nurfajri 
NIM: 242310032  
Mata Kuliah: Pemrograman Platform Berbasis Mobile (PPB)  
Jurusan Teknologi Informasi

---

> Data produk, harga, dan akun menggunakan **FakeStoreAPI** untuk keperluan demonstrasi.  
> Harga ditampilkan dalam Rupiah (× 15.000 dari harga USD FakeStoreAPI).
