# KampusMarket — UAS Praktikum Pemrograman Mobile

Aplikasi marketplace mobile berbasis **React Native + Expo** yang mengambil data produk dari **DummyJSON API**. Proyek ini dibuat untuk memenuhi UAS Praktikum Pemrograman Mobile.

## Identitas

- Nama: **Fauzan Yusa Adicandra**
- NPM: **233510211**
- Kelas: **6B**
- Mata kuliah: **Praktikum Pemrograman Mobile**
- Studi kasus: **KampusMarket — marketplace jual-beli barang mahasiswa**

## Fitur utama

1. Login dan registrasi dengan validasi nama, email, password, serta konfirmasi password.
2. Login demonstrasi yang benar-benar melakukan `POST` ke DummyJSON API.
3. Protected navigation: tab utama hanya tersedia setelah login.
4. Bottom tab navigation: Home, Wishlist, Keranjang, dan Profil.
5. Katalog produk memakai `FlatList` dua kolom.
6. Pencarian real-time dengan debounce agar tetap ringan.
7. Filter kategori dan pengurutan produk.
8. Detail produk dengan carousel gambar, harga, diskon, rating, stok, garansi, pengiriman, retur, dan ulasan.
9. Wishlist persisten menggunakan AsyncStorage.
10. Keranjang persisten dengan pengaturan kuantitas, perhitungan total, dan checkout simulasi.
11. Loading skeleton, pull-to-refresh, retry, error state, serta cache produk ketika internet bermasalah.
12. Dark mode persisten.
13. Animasi, gradient, haptic feedback, toast notification, dan responsive Flexbox layout.

## Akun demo lokal

- Email: `fauzan@kampusmarket.id`
- Password: `Kampus123`

Di halaman login tersedia tombol **Isi akun demo milik Fauzan**. Tersedia juga tombol **Login Demo melalui DummyJSON API**.

## Cara menjalankan di Windows + Expo Go

Pastikan Node.js, npm, Git, VS Code, dan Expo Go sudah tersedia.

```bash
cd KampusMarket-Fauzan
npm install
npx expo start
```

Setelah QR code muncul:

1. Hubungkan laptop dan HP pada jaringan Wi-Fi yang sama.
2. Buka Expo Go di HP.
3. Scan QR code dari terminal/browser Expo.

Saat koneksi LAN bermasalah:

```bash
npx expo start --tunnel
```

Untuk membersihkan cache Metro:

```bash
npx expo start -c
```

## Struktur proyek

```text
KampusMarket-Fauzan/
├── App.js
├── app.json
├── assets/
└── src/
    ├── components/
    ├── context/
    ├── hooks/
    ├── navigation/
    ├── screens/
    ├── services/
    ├── theme/
    └── utils/
```

## API

- Produk: `GET https://dummyjson.com/products?limit=0`
- Detail: `GET https://dummyjson.com/products/:id`
- Demo login: `POST https://dummyjson.com/user/login`

Harga API berbentuk USD. Untuk kebutuhan presentasi antarmuka Indonesia, aplikasi menggunakan kurs simulasi tetap `1 USD = Rp16.000`. Kurs ini bukan kurs keuangan aktual.

## Catatan keamanan

Registrasi lokal dan penyimpanan sesi dibuat sebagai simulasi pembelajaran menggunakan AsyncStorage. Implementasi produksi harus memakai backend, hash password, token aman, secure storage, dan validasi server.
