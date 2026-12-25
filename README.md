# 🤖 BotVault

**Personal Bot Portfolio & Archive**

BotVault adalah website portofolio pribadi yang digunakan untuk mendokumentasikan, mengarsipkan, dan menampilkan berbagai proyek bot yang telah saya kembangkan, baik untuk WhatsApp, Telegram, maupun platform lainnya.

Website ini dibuat sebagai tempat untuk menyimpan dokumentasi proyek, memperkenalkan fitur bot, serta menampilkan perjalanan dan hasil eksplorasi saya dalam dunia pemrograman.

---

## ✨ Features

- **Bot Collection** — Menampilkan seluruh proyek bot dalam satu tempat.
- **Bot Details** — Menyediakan informasi lengkap mengenai setiap bot.
- **Search & Filter** — Memudahkan pencarian bot berdasarkan nama atau platform.
- **Screenshot Gallery** — Menampilkan dokumentasi visual berupa screenshot setiap bot.
- **Project Status** — Menampilkan status pengembangan proyek, seperti Active, Development, dan Archived.
- **Responsive Design** — Tampilan yang menyesuaikan berbagai ukuran layar.
- **Developer Profile** — Halaman informasi singkat mengenai pengembang.

---

## 📂 Project Collection

| Project | Platform | Category | Status |
|---|---|---|---|
| MoneyMate Bot | Telegram | Personal Finance | 🟢 Active |
| WhatsApp Utility Bot | WhatsApp | Utility & Automation | 🟢 Active |

*Daftar proyek akan terus bertambah seiring dengan pengembangan bot baru.*

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Website functionality |
| JSON | Bot data management |
| GitHub Pages | Website hosting |

---

## 📁 Project Structure

```text
BotVault/
├── index.html
├── bot.html
├── about.html
│
├── data/
│   └── bots.json
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   └── detail.js
│
├── assets/
│   └── images/
│       ├── moneymate/
│       └── whatsapp-utility/
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/USERNAME/BotVault.git
```

### 2. Open Project

```bash
cd BotVault
```

### 3. Run Website

Buka file `index.html` menggunakan browser atau jalankan melalui ekstensi **Live Server** di Visual Studio Code.

---

## ➕ Adding a New Bot

Seluruh informasi bot dikelola melalui file:

```text
data/bots.json
```

Tambahkan objek bot baru ke dalam array JSON.

Contoh:

```json
{
  "id": "my-new-bot",
  "name": "My New Bot",
  "shortName": "NewBot",
  "platform": "Discord",
  "category": "Utility",
  "language": "JavaScript",
  "status": "Development",
  "createdAt": "2026-12-25",
  "icon": "⚡",
  "accent": "blue",
  "description": "Deskripsi singkat mengenai bot.",
  "summary": "Ringkasan fungsi bot.",
  "features": [
    "Feature pertama",
    "Feature kedua"
  ],
  "commands": [
    {
      "command": ".help",
      "description": "Menampilkan bantuan."
    }
  ],
  "stack": [
    "JavaScript",
    "Node.js"
  ],
  "notes": "Catatan tambahan mengenai proyek.",
  "images": [
    {
      "src": "assets/images/my-new-bot/foto-1.png",
      "caption": "Tampilan utama bot"
    },
    {
      "src": "assets/images/my-new-bot/foto-2.png",
      "caption": "Contoh fitur bot"
    }
  ],
  "github": "",
  "demo": ""
}
```

---

## 🖼️ Adding Screenshots

Screenshot setiap bot disimpan di dalam folder:

```text
assets/images/
```

Contoh:

```text
assets/images/
└── my-new-bot/
    ├── foto-1.png
    └── foto-2.png
```

Tambahkan lokasi gambar pada properti `images` di `data/bots.json`.

Format gambar yang dapat digunakan antara lain PNG, JPG, dan JPEG.

---

## 🌐 Deployment

BotVault menggunakan **GitHub Pages** untuk hosting website secara gratis.

Cara publikasi:

1. Upload seluruh isi project ke repository GitHub.
2. Buka **Settings** pada repository.
3. Pilih menu **Pages**.
4. Pada bagian Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`.
6. Klik **Save**.

Setelah proses deployment selesai, website dapat diakses melalui URL GitHub Pages yang disediakan.

---

## 🔒 Security

BotVault merupakan website statis berbasis frontend.

Jangan menyimpan atau mengunggah informasi sensitif seperti:

- API Token
- Access Token
- Bot Credentials
- Password
- Private API Keys

Pastikan seluruh informasi sensitif tetap tersimpan di lingkungan server atau konfigurasi privat masing-masing proyek bot.

---

## 👨‍💻 About the Developer

Dibuat dan dikembangkan secara mandiri sebagai bagian dari perjalanan belajar dan eksplorasi di bidang pemrograman, otomasi, dan pengembangan bot.

BotVault akan terus berkembang seiring bertambahnya proyek, eksperimen, dan ide baru.

---

<p align="center">

**Built with ☕ and curiosity.**

*One bot at a time.*

</p>
