# 🤖 Vending Machine App (React JS)

Aplikasi simulasi Vending Machine interaktif yang dibuat menggunakan **React JS**, **Vite**, dan **JSON-Server**. Aplikasi ini memungkinkan pengguna memasukkan uang, membeli produk secara real-time, serta dilengkapi panel Admin untuk manajemen stok.

## 🌟 Fitur Utama

### 🛒 User (Vending Machine)

- **Simulasi Uang:** Masukkan pecahan Rp2k - Rp50k dengan saldo real-time.
- **Validasi Cerdas:** Cek kecukupan uang dan ketersediaan stok sebelum transaksi.
- **Pengembalian Uang:** Fitur "Refund" untuk membatalkan transaksi.
- **Visualisasi Stok:** Indikator visual jika stok habis (tombol disabled/grayscale).

### ⚙️ Admin & History (Bonus Features)

- **CRUD Produk:** Tambah, Edit, dan Hapus produk via Admin Panel.
- **Validasi Form:** Menggunakan `react-hook-form` + `yup` untuk mencegah input data yang salah.
- **Riwayat Transaksi:** Mencatat setiap pembelian sukses beserta waktu transaksinya.

## 🛠 Teknologi

- **Frontend:** React JS (Vite)
- **Styling:** Tailwind CSS
- **State Management:** React Hooks (useState, useEffect)
- **HTTP Client:** Axios
- **Form Handling:** React Hook Form + Yup Resolver
- **Mock Backend:** JSON-Server

## 🚀 Cara Instalasi & Menjalankan

Ikuti langkah berikut untuk menjalankan aplikasi di komputer lokal Anda:

### 1. Clone Repository

```bash
git clone https://github.com/Azizsige/vending-machine.git
cd vending-machine
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan JSON-Server

```bash
npm run server
```

### 4. Jalankan Aplikasi React

```bash
npm run dev
```
