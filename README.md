# 🎨 WebCraft Pro v2.0

**Veb-ilova yaratuvchi professional platforma** - Ko'p sahifali responsive veb-ilovalarni kod yozmasdan yaratish!

![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-success)

---

## ✨ Asosiy Xususiyatlar

### 🎯 Drag & Drop Interface
- **26+ tayyor element** - Matn, tugma, rasm, video, forma va boshqalar
- **Visual editor** - Real-time ko'rinish bilan ishlash
- **Responsive dizayn** - Desktop, tablet va mobil uchun moslashuvchan

### 📄 Ko'p Sahifali Loyihalar
- **Bir nechta sahifalar** yarating
- **Sahifalar o'rtasida** osongina navigatsiya
- Har bir sahifa **mustaqil elementlarga** ega

### 🎨 Professional Elementlar
- **Navigatsiya:** Navbar, Footer, Hero, Tabs, Accordion
- **Media:** Video (YouTube), Gallery, Carousel, Icon
- **Formalar:** Input, Textarea, Select, Checkbox, Login, Register
- **Kontent:** Card, Product, Testimonial, FAQ, Counter, Social
- **Maxsus:** AI Chat, Map, Chart

### 🔧 Qulayliklar
- **Undo/Redo** - O'zgarishlarni bekor qilish va qaytarish
- **Zoom & Grid** - Aniq joylashish uchun
- **Terminal** - Buyruqlar orqali boshqarish
- **Export** - HTML, JSON, yoki nusxalash

### 🌐 API Integratsiyalari
- **SheetDB** - Google Sheets bilan ma'lumotlar bazasi
- **ImgBB** - Rasm hosting
- **OpenAI** - AI chat va yordamchi
- **Google Maps** - Xarita elementlari

---

## 🚀 Boshlash

### 1️⃣ Loyihani Ochish

```bash
# Brauzerda ochish
index.html faylini ikki marta bosing

# Yoki HTTP server orqali
python3 -m http.server 8000
# Keyin: http://localhost:8000
```

### 2️⃣ Birinchi Ilova Yaratish

1. **Chap paneldan element tanlang** (masalan, "Heading")
2. **Canvas ga torting** yoki bosing
3. **O'ng panelda** xususiyatlarni o'zgartiring
4. **Yana elementlar qo'shing** va joylang
5. **Export** tugmasini bosing va HTML faylni yuklab oling!

---

## 📁 Loyiha Strukturasi

```
/coude/
├── index.html              # 🏠 Asosiy fayl (ochish uchun)
├── style.css               # 🎨 Global stillar
├── ARCHITECTURE.md         # 📚 To'liq dokumentatsiya
│
├── core/                   # 🧠 Asosiy mantiq
│   ├── app.js              # Asosiy ilova
│   └── config.js           # Konfiguratsiya
│
├── utils/                  # 🔧 Yordamchi funksiyalar
│   └── helpers.js          # Toast, Modal, Utilities
│
├── modules/                # 📦 Modullar
│   ├── canvas/             # Canvas boshqaruvi
│   ├── toast/              # Bildirishnomalar
│   └── terminal/           # Terminal
│
├── elements/               # 🎯 26+ Element
│   ├── button/
│   ├── image/
│   ├── video/
│   └── ...
│
└── api/                    # 🌐 API integratsiyalari
    ├── sheetdb-api.js
    ├── imgbb-api.js
    └── openai-api.js
```

📖 **To'liq arxitektura:** [ARCHITECTURE.md](ARCHITECTURE.md) faylini o'qing

---

## 🎮 Klaviatura Yorliqlari

| Yorliq | Amal |
|--------|------|
| `Ctrl + S` | Loyihani saqlash |
| `Ctrl + Z` | Orqaga qaytish (Undo) |
| `Ctrl + Y` | Oldinga qaytish (Redo) |
| `Ctrl + D` | Nusxa olish (Duplicate) |
| `Delete` | O'chirish |
| `Escape` | Tanlovni bekor qilish |

---

## 💡 Terminal Buyruqlari

Terminal panelni ochish: `Terminal` tugmasini bosing yoki `Ctrl + ~`

```bash
help      # Yordam
clear     # Tozalash
list      # Elementlar ro'yxati
count     # Elementlar soni
zoom      # Zoom darajasi
export    # Export modal ochish
version   # Versiya ma'lumoti
```

---

## 🔌 API Sozlash

### SheetDB (Ma'lumotlar bazasi)
1. [SheetDB.io](https://sheetdb.io/) ga kiring
2. Google Sheets ulang
3. API URL oling
4. **API Sozlamalari** ga kiriting

### ImgBB (Rasm Hosting)
1. [ImgBB](https://imgbb.com/) ga ro'yxatdan o'ting
2. API key oling
3. **API Sozlamalari** ga kiriting

### OpenAI (AI Chat)
1. [OpenAI Platform](https://platform.openai.com/) ga kiring
2. API key yarating
3. **API Sozlamalari** ga kiriting

---

## 📤 Export Variantlari

### 1. HTML Fayl
- Bitta HTML fayl
- Barcha stillar va kod ichida
- Har qanday serverda ishlaydi

### 2. JSON Loyiha
- Keyinchalik tahrirlash uchun
- Barcha ma'lumotlar saqlanadi
- Import/Export

### 3. Kod Nusxalash
- Clipboard ga nusxalash
- Boshqa joyga joylashtirish

---

## 🎨 Elementlar Ro'yxati

### Asosiy (6)
✅ Text, Heading, Button, Image, Divider, Container

### Media (4)
✅ Video (YouTube/MP4), Icon, Gallery, Carousel

### Navigatsiya (5)
✅ Navbar, Footer, Hero, Tabs, Accordion

### Forma (6)
✅ Input, Textarea, Select, Checkbox, Login, Register

### Kontent (9)
✅ Card, Product, Testimonial, FAQ, Counter, Social, Chart, Map, AI Chat

**Jami: 30+ element!**

---

## 🌟 Yangi Funksiyalar (v2.0)

### ✨ Ko'p Sahifali Loyihalar
- Bir loyihada bir nechta sahifa
- Sahifalar o'rtasida navigatsiya
- Har bir sahifa alohida elementlarga ega

### 🤖 AI Chat Element
- OpenAI integratsiyasi
- Real-time chat
- Customizable dizayn

### 📊 Ma'lumotlar Boshqaruvi
- SheetDB bilan Google Sheets
- CRUD operatsiyalari
- Real-time sinxronizatsiya

### 🎯 Video Element (Yangilangan)
- YouTube video ID
- MP4 URL
- Autoplay, Loop, Controls

---

## 🔧 Texnik Ma'lumotlar

**Texnologiyalar:**
- HTML5, CSS3
- Vanilla JavaScript (No frameworks!)
- LocalStorage
- REST APIs

**Brauzer Talablari:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Responsive:**
- Desktop (1280px+)
- Laptop (1024px)
- Tablet (768px)
- Mobile (375px)

---

## 📝 Foydali Havolalar

- 📚 [To'liq Dokumentatsiya](ARCHITECTURE.md)
- 🎨 [Font Awesome Icons](https://fontawesome.com/)
- 🖼️ [Picsum Photos](https://picsum.photos/)
- 🌐 [SheetDB API](https://sheetdb.io/)
- 🤖 [OpenAI API](https://platform.openai.com/)

---

## 🐛 Muammolarni Hal Qilish

### Loyiha saqlanmayapti?
- LocalStorage faol ekanligiga ishonch hosil qiling
- Brauzer Private mode emas ekanligini tekshiring
- Cache va cookies tozalang

### Elementlar ko'rinmayapti?
- F12 bosing va Console da xatolarni tekshiring
- Barcha fayllar to'g'ri yuklangan ekanligini tekshiring
- Internet aloqasini tekshiring (CDN lar uchun)

### API ishlamayapti?
- API kalitlari to'g'ri kiritilgan ekanligini tekshiring
- API quota (limit) tugagan bo'lishi mumkin
- Network tabida requestlarni kuzating

---

## 🤝 Hissa Qo'shish

Bu loyiha ochiq manba! Agar sizda yaxshilanishlar bo'lsa:

1. Fork qiling
2. O'zgarishlar kiriting
3. Pull Request yuboring

---

## 📜 Litsenziya

MIT License - erkin foydalanish mumkin!

---

## 👨‍💻 Muallif

**WebCraft Pro** - Professional veb-ilova yaratuvchi platforma

💌 Aloqa: [GitHub Issues](https://github.com/shodiyor986/coude/issues)

---

## 🎉 Keyingi Versiyada

- [ ] AI bilan kod generatsiya
- [ ] Componentlar kutubxonasi
- [ ] Animatsiyalar paneli
- [ ] Team collaboration
- [ ] Cloud saqlash
- [ ] Template marketplace

---

**⭐ Loyihani yoqtirsangiz, GitHub da star qo'ying!**

**Omad tilaymiz! 🚀**
