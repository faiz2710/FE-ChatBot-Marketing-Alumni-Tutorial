# ALTO Admin — Chatbot Marketing Alumni Tutorial (Frontend)

![React](https://img.shields.io/badge/react-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/react_router-7-CA4245?logo=reactrouter&logoColor=white)
![Framer Motion](https://img.shields.io/badge/framer_motion-14-0055FF?logo=framer&logoColor=white)
![Status](https://img.shields.io/badge/status-UI_only-orange)

Dashboard admin untuk mengelola AI Chatbot WhatsApp milik **Alumni Tutorial (ALTO)**. Chatbot ini dipakai tim marketing untuk menjawab pertanyaan calon siswa secara otomatis: daftar program bimbel, promo musiman, FAQ, sampai link pendaftaran.

Repo ini baru berisi **frontend / tampilan saja**. Semua data masih statis dan belum tersambung ke API, backend, maupun gateway WhatsApp asli.

## Status

| Bagian | Status |
| --- | --- |
| UI dashboard & routing | Selesai |
| Modal, filter, search, toggle (state lokal) | Selesai |
| Integrasi API / backend | Belum |
| Gateway WhatsApp (Baileys) | Belum |
| Auth beneran (login masih tampilan) | Belum |

## Halaman

- **Login** (`/login`) — form masuk admin, masih UI preview.
- **Overview** (`/dashboard`) — ringkasan status koneksi WhatsApp, master switch AI (dengan konfirmasi sebelum mematikan bot), dan akses cepat ke Knowledge Base.
- **Knowledge Base** (`/knowledge-base`) — kelola tiga sumber jawaban chatbot:
  - Program Bimbel (nama program, jenjang, fasilitas, paket & biaya, jadwal)
  - Promo Musiman (diskon, syarat & ketentuan, masa berlaku)
  - FAQ & Link Daftar (pertanyaan, jawaban, kategori)
- **Sessions** (`/sessions`) — daftar percakapan WhatsApp dengan filter status: Escalated, Active, Paused, dan Semua, plus pencarian nomor/nama.
- **WhatsApp** (`/whatsapp`) — status gateway, QR code untuk pairing, dan info sesi perangkat.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (via `@tailwindcss/vite`)
- **React Router 7** — routing + layout bertingkat
- **Framer Motion 14** — transisi halaman dan animasi komponen
- **Lucide React** — ikon
- **Oxlint** — linting

## Struktur Folder

```
Client/
├─ public/                  # aset statis (logo, favicon, ikon)
├─ src/
│  ├─ assets/               # gambar yang di-import komponen
│  ├─ components/
│  │  ├─ layout/            # DashboardLayout: sidebar, navbar, profil
│  │  └─ ui/                # MotionPrimitives: PageTransition, BentoCard, Modal, StatusBadge, dll
│  ├─ context/              # UiPreviewContext: state UI global (status bot, status WA)
│  ├─ pages/                # Login, Overview, KnowledgeBase, Sessions, WhatsApp
│  ├─ App.jsx               # definisi route + transisi antar halaman
│  ├─ main.jsx              # entry point
│  └─ index.css             # Tailwind + utility kustom (alto-shadow, dll)
├─ index.html
└─ vite.config.js
```

## Menjalankan

```bash
cd Client
npm install
npm run dev       # dev server Vite
npm run build     # build produksi ke Client/dist
npm run lint      # oxlint
```

Default dev server: `http://localhost:5173`.

## Rencana Selanjutnya

1. Sambungkan form & tabel ke REST API (CRUD program, promo, FAQ).
2. Implementasi auth admin yang sebenarnya.
3. Integrasi gateway WhatsApp untuk QR pairing dan status koneksi real-time.
4. Ganti data statis di halaman Sessions dengan data percakapan asli.
5. Hubungkan master switch AI ke backend supaya benar-benar menghentikan balasan bot.
