# 📖 Monitoring Hafalan 30 Juz (PWA)

Aplikasi berbasis web sederhana dan ringan untuk membantu memantau progres hafalan Al-Qur'an dengan target **1 lembar per hari**. Aplikasi ini dirancang sebagai **Progressive Web App (PWA)** sehingga dapat diinstal di perangkat Android maupun iOS tanpa melalui App Store/Play Store.

---

### 🚀 [Lihat Live Demo di Sini](https://hafiz-quran.netlify.app)

---

## ✨ Fitur Utama

- **Target Disiplin:** Membatasi input hanya satu kali per hari untuk menjaga konsistensi.
- **Visual Progress:** Cincin progres persentase global dan progres bar per Juz.
- **Onboarding Nama:** Pengisian nama pengguna di awal untuk personalisasi.
- **Sertifikat Digital:** Otomatis menghasilkan sertifikat apresiasi saat progres mencapai 100%.
- **Print-Friendly:** Fitur cetak atau simpan sertifikat ke PDF secara bersih tanpa elemen UI aplikasi.
- **PWA Ready:** Mendukung instalasi di layar utama HP dan akses offline (Service Worker).
- **Auto-Save:** Semua data tersimpan aman di `LocalStorage` browser Anda.

## 🛠️ Teknologi yang Digunakan

* **Vue.js 3:** Framework utama untuk logika reaktif.
* **Tailwind CSS:** Untuk styling antarmuka yang modern dan responsif.
* **FontAwesome:** Ikon grafis yang estetis.
* **PWA Technologies:** `manifest.json` dan `sw.js` untuk fitur instalasi aplikasi.

## 📂 Struktur Proyek

```text
├── index.html       # Struktur utama dan UI aplikasi
├── app.js           # Logika Vue.js dan pengelolaan data
├── sw.js            # Service Worker untuk fitur offline & PWA
├── manifest.json    # Konfigurasi instalasi aplikasi
└── README.md        # Dokumentasi proyek
```

## 🚀 Cara Instalasi (Local)

1.  Clone atau download repositori ini.
2.  Pastikan semua file berada dalam satu folder yang sama.
3.  Buka `index.html` menggunakan browser modern (Chrome, Edge, atau Safari).
4.  Jika ingin mengaktifkan fitur PWA sepenuhnya, aplikasi harus dijalankan melalui server HTTPS (seperti GitHub Pages).

## 📱 Cara Instal di HP

1.  Buka URL aplikasi yang sudah di-deploy (misal di GitHub Pages).
2.  **Android (Chrome):** Klik ikon titik tiga di pojok kanan atas, lalu pilih **"Instal Aplikasi"** atau **"Tambahkan ke Layar Utama"**.
3.  **iOS (Safari):** Klik tombol **Share**, lalu pilih **"Add to Home Screen"**.

## 📝 Catatan Penggunaan

* Aplikasi ini menggunakan metode **Mushaf Madinah** (total 604 halaman).
* Target dihitung per lembar (2 halaman), dimulai dari halaman 2.
* Untuk mereset seluruh progres dan nama, gunakan tombol **"Reset Progres"** di bagian bawah aplikasi.

---

**Dibuat dengan ❤️ untuk membantu para penghafal Al-Qur'an.**
```
