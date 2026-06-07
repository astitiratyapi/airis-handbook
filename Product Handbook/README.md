# AIRIS Product Handbook

Interactive web handbook untuk transfer knowledge produk AIRIS PACS.

## 🚀 Quick Start

```bash
# Buka langsung di browser (tidak perlu build tool)
open index.html

# Atau pakai local server (recommended)
npx serve .
# → http://localhost:3000
```

## 📁 Struktur Project

```
airis-handbook/
├── index.html                  # Entry point
├── src/
│   ├── styles/
│   │   ├── tokens.css          # ⭐ Design tokens (warna, spacing, dll)
│   │   ├── base.css            # Reset & typography
│   │   ├── layout.css          # Sidebar, main layout, responsive
│   │   └── components.css      # Semua komponen UI
│   ├── data/
│   │   └── chapters.js         # ⭐ Konten semua chapter (edit di sini)
│   └── app.js                  # Routing & rendering logic
└── README.md
```

## ✏️ Cara Update Konten

Semua konten ada di `src/data/chapters.js`. Struktur per chapter:

```js
{
  id: 'nama-chapter',           // URL hash (#nama-chapter)
  num: '01',                    // Nomor chapter
  tag: 'core',                  // intro | story | core | support | appendix
  tagLabel: 'Core Module',      // Label yang ditampilkan
  title: 'Judul Chapter',
  desc: 'Deskripsi singkat...',
  sections: [
    {
      title: 'Judul Seksi',
      body: 'Teks paragraf...',
      
      // Optional: tambahkan elemen khusus
      callout: {
        type: 'info',           // info | decision | tip
        label: 'Label',
        text: 'Isi callout...'
      },
      features: [
        { icon: '📋', name: 'Nama Fitur', desc: 'Deskripsi...' }
      ],
      stakeholders: [
        { emoji: '🩻', role: 'Role', desc: 'Deskripsi...' }
      ],
      swatches: [
        { color: '#3B82F6', label: 'accent-blue' }
      ],
      glossary: [
        { term: 'PACS', def: 'Definisi...' }
      ]
    }
  ]
}
```

## 🤖 Cara Pakai dengan Claude Code

### Tambah chapter baru
```
"Tambahkan chapter baru dengan id 'matching-worklist', num '08', 
tag 'core', dengan 2 section. Section pertama tentang overview 
matching worklist..."
```

### Update konten section
```
"Di chapter ai-modules, section 'Kapabilitas AI saat ini', 
tambahkan fitur baru: icon 🦴, name 'Bone density analysis', 
desc 'Estimasi densitas tulang otomatis dari radiograph'"
```

### Tambah tipe komponen baru
```
"Tambahkan tipe komponen 'timeline' di sections, dengan array 
steps: [{date, title, desc}]. Update renderSection() di app.js 
dan tambahkan CSS-nya di components.css"
```

### Ganti warna branding
```
"Update tokens.css: ganti --accent-blue dari #3B82F6 ke #2563EB 
dan sesuaikan --accent-blue-dim dan --accent-blue-glow"
```

## 🎨 Design System

Warna utama AIRIS (light mode):

| Token              | Hex       | Penggunaan                    |
|--------------------|-----------|-------------------------------|
| `--bg-base`        | `#FFFFFF` | Background halaman            |
| `--bg-surface`     | `#F8F9FA` | Sidebar, card background      |
| `--bg-elevated`    | `#F1F3F5` | Input, code block             |
| `--accent-blue`    | `#1B51D8` | Link, active state, highlight |
| `--accent-orange`  | `#E86A1A` | Aksen sekunder, badge support |
| `--accent-purple`  | `#6B3FA0` | Callout decision, badge story |
| `--accent-green`   | `#46B740` | Callout tip, badge intro      |
| `--accent-yellow`  | `#E6D728` | Aksen tambahan                |
| `--text-primary`   | `#0F1117` | Heading, important text       |
| `--text-secondary` | `#4B5563` | Body text                     |
| `--text-muted`     | `#9CA3AF` | Subtitle, metadata            |

Font: **Plus Jakarta Sans** (body + mono)

## 📦 Deploy

```bash
# Vercel (recommended — zero config)
vercel

# Netlify drag & drop
# Upload folder ini ke app.netlify.com

# GitHub Pages
# Push ke repo, enable Pages di Settings
```

## 🔮 Pengembangan Lanjutan

Prioritas berikutnya yang bisa ditambahkan:
- [ ] Search full-text konten (bukan hanya nav)
- [ ] Progress tracker per chapter (berapa yang sudah dibaca)
- [ ] Dark/light mode toggle (saat ini dark only)
- [ ] Export PDF per chapter
- [ ] Embed screenshot AIRIS di setiap chapter
- [ ] Integrasi Figma embed untuk design story
