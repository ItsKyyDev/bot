# BotVault

BotVault adalah website arsip dan portofolio bot pribadi yang dibuat menggunakan HTML, CSS, dan JavaScript murni.

## Menjalankan website di VS Code

1. Ekstrak file ZIP, lalu buka folder `BotVault` menggunakan Visual Studio Code.
2. Pasang ekstensi **Live Server** jika belum tersedia.
3. Klik kanan file `index.html`, lalu pilih **Open with Live Server**.
4. Website akan terbuka di browser. Gunakan menu **Koleksi** dan **Tentang** untuk menjelajahi halaman.

> Jangan menjalankan website dengan membuka `index.html` melalui klik dua kali (`file://`). Website mengambil data dari `data/bots.json` menggunakan `fetch()`, sehingga membutuhkan server lokal seperti Live Server.

## Menambahkan bot baru

1. Buka file `data/bots.json`.
2. Tambahkan objek baru di dalam array JSON.
3. Pastikan nilai `id` berbeda dari bot lainnya.
4. Isi informasi bot sesuai proyek yang ingin diarsipkan.

Contoh data:

```json
{
  "id": "bot-baru-saya",
  "name": "Bot Baru Saya",
  "shortName": "Bot Baru",
  "platform": "Discord",
  "category": "Utilitas",
  "language": "JavaScript",
  "status": "Development",
  "createdAt": "2026-12-25",
  "icon": "✦",
  "accent": "blue",
  "description": "Jelaskan fungsi bot yang dibuat.",
  "summary": "Deskripsi singkat tentang bot.",
  "features": ["Fitur pertama", "Fitur kedua"],
  "commands": [
    { "command": "/help", "description": "Menampilkan daftar perintah." }
  ],
  "stack": ["JavaScript", "Node.js"],
  "notes": "Catatan tambahan jika diperlukan.",
  "github": "",
  "demo": ""
}
```

Nilai `accent` yang didukung: `purple`, `green`, `blue`, dan `orange`.

Nilai `status` yang didukung: `Active`, `Development`, dan `Archived`. Nilai tersebut digunakan sebagai penanda internal; website akan menampilkannya dalam Bahasa Indonesia sebagai **Aktif**, **Dalam Pengembangan**, dan **Diarsipkan**.

Nilai `platform` sebaiknya menggunakan nama platform, misalnya `WhatsApp`, `Discord`, atau `Telegram`. Gunakan `Other` untuk proyek dari platform lain atau yang belum dikategorikan.

## Mempublikasikan dengan GitHub Pages

1. Buat repository baru di GitHub, misalnya `BotVault`.
2. Unggah seluruh isi folder ini ke direktori utama repository. Pastikan `index.html` berada langsung di direktori utama, bukan di dalam folder bertingkat.
3. Buka **Settings → Pages** pada repository.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu simpan.
6. Tunggu proses publikasi selesai. GitHub akan menampilkan alamat website pada bagian Pages.

## Catatan keamanan

Website ini merupakan portofolio statis yang dapat dilihat publik. Jangan masukkan token bot, API key, file sesi WhatsApp, QR login, kata sandi, atau informasi rahasia lainnya ke repository. Publikasikan hanya deskripsi proyek, screenshot yang aman, dan tautan yang memang boleh dibagikan.
