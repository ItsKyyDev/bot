<div align="center">

# ✦ BotVault

### Personal Bot Archive & Developer Portfolio

Tempat untuk mengarsipkan, mendokumentasikan, dan memamerkan bot yang saya kembangkan — mulai dari WhatsApp, Telegram, Discord, dan proyek lainnya.

![HTML](https://img.shields.io/badge/HTML5- struktur-orange?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-styling-blue?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Project-Personal%20Portfolio-8b5cf6)

</div>

---

## 📌 Tentang BotVault

**BotVault** adalah website portofolio pribadi yang berfungsi sebagai pusat dokumentasi proyek bot. Setiap bot memiliki halaman detail yang berisi deskripsi, fitur, daftar command, teknologi yang digunakan, status pengembangan, serta galeri screenshot.

Website ini dibuat dengan **HTML, CSS, dan JavaScript murni**. Data bot disimpan dalam file JSON sehingga informasi proyek dapat diperbarui tanpa harus mengubah struktur halaman satu per satu.

## ✨ Fitur

- **Dashboard koleksi** — menampilkan daftar bot yang pernah dibuat.
- **Pencarian dan filter** — membantu menemukan bot berdasarkan nama atau kategorinya.
- **Halaman detail** — menampilkan deskripsi, fitur, command, teknologi, dan catatan proyek.
- **Galeri screenshot** — mendukung hingga dua gambar untuk setiap bot, dengan tampilan gambar yang dapat diperbesar.
- **Status proyek** — membedakan proyek Aktif, Dalam Pengembangan, dan Diarsipkan.
- **Profil developer** — halaman informasi dan kontak.
- **Responsif** — dapat dibuka melalui desktop maupun perangkat mobile.

## 🧰 Teknologi

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman website |
| CSS3 | Tampilan, layout, dan responsivitas |
| JavaScript | Interaksi, pencarian, filter, dan pemuatan data |
| JSON | Penyimpanan data koleksi bot |
| GitHub Pages | Hosting website statis |

## 📁 Struktur Proyek

```text
BotVault/
├── index.html              # Halaman utama dan koleksi bot
├── bot.html                # Template halaman detail bot
├── about.html              # Profil developer
├── data/
│   └── bots.json           # Seluruh data bot
├── css/
│   └── style.css           # Styling website
├── js/
│   ├── main.js             # Logika halaman utama
│   └── detail.js           # Logika halaman detail dan galeri
├── assets/
│   └── images/             # Screenshot atau gambar bot
└── README.md               # Dokumentasi proyek
```

## 🚀 Menjalankan Secara Lokal

1. Clone repository atau unduh project ini sebagai ZIP.
2. Buka folder project di Visual Studio Code.
3. Pastikan ekstensi **Live Server** sudah terpasang.
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Website akan terbuka di browser.

> **Catatan:** Jalankan melalui Live Server atau web server lokal lainnya. Website mengambil data dari `data/bots.json` menggunakan `fetch()`, sehingga membuka `index.html` langsung melalui `file://` dapat membuat data tidak termuat.

## ➕ Menambahkan Bot Baru

Buka `data/bots.json`, lalu tambahkan objek bot baru ke dalam array utama. Pastikan setiap bot memiliki `id` yang unik.

Contoh template:

```json
{
  "id": "bot-baru",
  "name": "Nama Bot",
  "shortName": "Bot Baru",
  "platform": "Discord",
  "category": "Utilitas",
  "language": "JavaScript",
  "status": "Development",
  "createdAt": "2026-12-25",
  "icon": "✦",
  "accent": "blue",
  "description": "Deskripsi lengkap tentang bot.",
  "summary": "Ringkasan singkat bot.",
  "features": [
    "Fitur pertama",
    "Fitur kedua"
  ],
  "commands": [
    {
      "command": "/help",
      "description": "Menampilkan daftar bantuan."
    }
  ],
  "stack": ["JavaScript", "Node.js"],
  "notes": "Catatan tambahan.",
  "images": [
    {
      "src": "assets/images/bot-baru/foto-1.png",
      "caption": "Tampilan utama bot"
    },
    {
      "src": "assets/images/bot-baru/foto-2.png",
      "caption": "Contoh fitur bot"
    }
  ],
  "github": "",
  "demo": ""
}
```

**Panduan pengisian:**

- `id` digunakan sebagai identitas bot dan harus unik. Gunakan huruf kecil serta tanda hubung, misalnya `discord-helper`.
- `status` dapat diisi `Active`, `Development`, atau `Archived`.
- `accent` digunakan sebagai aksen warna kartu. Pilihan yang tersedia di data awal: `purple`, `green`, `blue`, dan `orange`.
- `github` dan `demo` dapat diisi URL jika tautannya tersedia. Jika belum ada, biarkan string kosong.
- Pastikan format JSON valid: gunakan tanda kutip ganda dan jangan menambahkan koma setelah properti terakhir.

## 🖼️ Menambahkan atau Mengganti Screenshot

Buat folder berdasarkan `id` bot di dalam `assets/images/`. Contoh:

```text
assets/
└── images/
    ├── moneymate/
    │   ├── dashboard.png
    │   └── transaksi.png
    └── whatsapp-utility/
        ├── demo.jpg
        └── reminder.png
```

Kemudian sesuaikan properti `images` pada bot terkait di `data/bots.json`:

```json
"images": [
  {
    "src": "assets/images/moneymate/dashboard.png",
    "caption": "Dashboard MoneyMate"
  },
  {
    "src": "assets/images/moneymate/transaksi.png",
    "caption": "Contoh pencatatan transaksi"
  }
]
```

Kamu dapat menggunakan satu atau dua gambar. Nama file dan caption bebas diubah, tetapi nilai `src` harus sama persis dengan lokasi file gambar. Gunakan path relatif dari root website.

## 🌐 Publikasi dengan GitHub Pages

1. Buat repository baru di GitHub.
2. Unggah **seluruh isi folder BotVault** ke root repository — bukan folder pembungkusnya. Pastikan `index.html` berada langsung di root.
3. Buka **Settings → Pages** pada repository.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, kemudian klik **Save**.
6. Tunggu proses deployment selesai. URL website akan muncul pada halaman GitHub Pages.

Setiap perubahan yang di-push atau diunggah ke branch dan folder sumber tersebut akan memicu pembaruan website.

## 🔒 Keamanan

Repository GitHub Pages umumnya bersifat publik. **Jangan pernah mengunggah** informasi rahasia seperti:

- Token bot, API key, access token, atau password.
- File `.env` yang berisi kredensial.
- File sesi atau kredensial login WhatsApp.
- QR login, cookie, private key, atau data pribadi pengguna.

Gunakan screenshot yang aman dan pastikan tidak menampilkan nomor telepon, chat pribadi, token, maupun informasi sensitif lainnya.

---

<div align="center">

Dibuat dengan rasa ingin tahu, eksperimen, dan proses belajar. ✨

**BotVault — Every bot has a story.**

</div>
