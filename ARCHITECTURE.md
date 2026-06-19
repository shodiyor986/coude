# WebCraft Pro - Arxitektura Dokumentatsiyasi

## 📋 Umumiy Ma'lumot

WebCraft Pro - bu modulli arxitektura bilan qurilgan veb-ilova yaratuvchi platforma. Har bir modul o'z vazifasiga ega va mustaqil ishlaydi, ammo boshqa modullar bilan integratsiya qilingan.

**Versiya:** 2.0  
**Til:** JavaScript (Vanilla JS)  
**Arxitektura:** Modular MVC Pattern  
**Ma'lumotlar bazasi:** LocalStorage (Browser)

---

## 🏗️ Loyiha Strukturasi

```
/projects/sandbox/coude/
│
├── index.html                 # Asosiy HTML fayl (Entry Point)
├── style.css                  # Global CSS stillari
│
├── api/                       # API integratsiyalari
│   ├── google-maps-api.js
│   ├── google-api.js
│   ├── imgbb-api.js
│   ├── openai-api.js
│   └── sheetdb-api.js
│
├── assets/                    # Statik resurslar
│   ├── fonts/                 # Shriftlar
│   ├── icons/                 # Ikonkalar
│   └── images/                # Rasmlar
│
├── core/                      # Asosiy ilova mantiq
│   ├── app.js                 # ⭐ Asosiy ilova (State, Events, Core Logic)
│   ├── config.js              # Konfiguratsiya sozlamalari
│   ├── billing.js             # To'lov tizimi
│   └── bot.js                 # Bot funksiyalari
│
├── elements/                  # UI Elementlari (26 ta element)
│   ├── accordion/
│   │   ├── accordion.html
│   │   ├── accordion.css
│   │   └── accordion.js
│   ├── ai-chat/
│   ├── button/
│   ├── card/
│   ├── carousel/
│   ├── chart/
│   ├── container/
│   ├── counter/
│   ├── faq/
│   ├── footer/
│   ├── form-checkbox/
│   ├── form-input/
│   ├── form-select/
│   ├── form-textarea/
│   ├── gallery/
│   ├── heading/
│   ├── hero/
│   ├── image/
│   ├── login/
│   ├── map/
│   ├── navbar/
│   ├── product-card/
│   ├── register/
│   ├── social-icons/
│   ├── tabs/
│   ├── testimonial/
│   ├── text/
│   ├── video/
│   └── element-base.js        # Base class barcha elementlar uchun
│
├── modules/                   # Asosiy modullar
│   ├── canvas/
│   │   ├── canvas.html
│   │   ├── canvas.css         # ✓ Canvas stillari
│   │   └── canvas.js          # ✓ Canvas boshqaruvi (Grid, Zoom, Drag-drop)
│   ├── left-panel/
│   │   ├── left-panel.html
│   │   ├── left-panel.css
│   │   └── left-panel.js
│   ├── right-panel/
│   │   ├── right-panel.html
│   │   ├── right-panel.css
│   │   └── right-panel.js
│   ├── modal/
│   │   ├── modal.html
│   │   ├── modal.css
│   │   └── modal.js
│   ├── terminal/
│   │   ├── terminal.html
│   │   ├── terminal.css       # ✓ Terminal stillari
│   │   └── terminal.js        # ✓ Terminal (Buyruqlar, History)
│   └── toast/
│       ├── toast.html
│       ├── toast.css          # ✓ Toast stillari
│       └── toast.js           # ✓ Toast bildirishnomalar
│
├── properties/                # Xususiyatlar panellari
│   ├── ai-prop/
│   ├── animation-prop/
│   ├── button-prop/
│   ├── common/
│   ├── image-prop/
│   ├── login-prop/
│   ├── map-prop/
│   ├── product-prop/
│   ├── video-prop/
│   └── prop-base.js
│
├── templates/                 # Tayyor shablonlar
│   ├── blog.html
│   ├── contact.html
│   ├── ecommerce.html
│   ├── landing.html
│   └── portfolio.html
│
├── utils/                     # Utility funksiyalar
│   ├── drag-drop.js
│   ├── export.js
│   ├── helpers.js             # ✓ Yordamchi funksiyalar
│   ├── history.js
│   ├── resize.js
│   ├── storage.js
│   └── validators.js
│
└── ARCHITECTURE.md            # Bu fayl
```

---

## 🔑 Asosiy Fayllar va Ularning Vazifalari

### 1️⃣ **index.html** - Asosiy HTML Fayl
**Vazifa:**
- Barcha CSS va JavaScript fayllarni import qilish
- DOM strukturasini yaratish (Navbar, Panels, Canvas, Modals)
- Entry point bo'lib xizmat qilish

**Bog'lanishlar:**
- `style.css` - Global stillar
- `core/app.js` - Asosiy ilova mantiq
- `utils/helpers.js` - Yordamchi funksiyalar
- Barcha modullar (canvas, toast, terminal, etc.)

**Muhim qismlar:**
```html
<!-- Navbar: Yuqori panel (logo, tugmalar, menyu) -->
<header class="navbar">...</header>

<!-- Main Container: 3 panel layout -->
<div class="main-container">
  <aside class="panel-left">...</aside>     <!-- Elementlar -->
  <main class="canvas-container">...</main>  <!-- Canvas -->
  <aside class="panel-right">...</aside>     <!-- Xususiyatlar -->
</div>

<!-- Overlays: Code, Preview, Data, Pages -->
<div class="view-overlay" id="codeView">...</div>

<!-- Modals: API, Export, User Menu -->
<div class="modal-overlay" id="apiModal">...</div>
```

---

### 2️⃣ **style.css** - Global CSS Stillari
**Vazifa:**
- CSS o'zgaruvchilarni aniqlash (ranglar, o'lchamlar, fontlar)
- Global stillar (reset, scrollbar, selection)
- Layout stillari (navbar, panels, canvas)
- Responsive dizayn (mobil, tablet)
- Animatsiyalar

**Asosiy CSS O'zgaruvchilar:**
```css
:root {
  --bg-base: #0a0c10;           /* Asosiy fon */
  --accent: #4f7bff;            /* Aksent rang */
  --text-primary: #e8ecf4;      /* Asosiy matn */
  --panel-width: 280px;         /* Panel kengligi */
  --navbar-height: 56px;        /* Navbar balandligi */
  --font-ui: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

---

### 3️⃣ **core/app.js** - Asosiy Ilova Mantiq
**Vazifa:**
- Global state (holat) boshqaruvi
- Event listenerlarni bog'lash
- Elementlarni render qilish va boshqarish
- Undo/Redo funksiyalari (history)
- Sahifalar (pages) boshqaruvi
- LocalStorage bilan ishlash

**State Struktura:**
```javascript
state: {
  projectName: 'Mening Loyiham',
  currentPage: 'page-1',
  elements: [],              // Canvas elementlari
  pages: [],                 // Sahifalar ro'yxati
  selected: null,            // Tanlangan element ID
  tool: 'select',            // Aktiv tool
  zoom: 1,                   // Canvas zoom darajasi
  gridEnabled: false,        // Grid ko'rsatish
  history: [],               // Undo/redo uchun
  historyIndex: -1
}
```

**Asosiy Metodlar:**
- `init()` - Ilovani ishga tushirish
- `addElement(type, x, y, w, h)` - Element qo'shish
- `renderElement(element)` - Elementni render qilish
- `selectElement(id)` - Elementni tanlash
- `deleteSelected()` - Tanlangan elementni o'chirish
- `saveProject()` - Loyihani saqlash
- `loadProject()` - Loyihani yuklash

**Bog'lanishlar:**
- `utils/helpers.js` - Yordamchi funksiyalar
- `modules/canvas/canvas.js` - Canvas moduli
- `modules/toast/toast.js` - Toast bildirishnomalar

---

### 4️⃣ **utils/helpers.js** - Yordamchi Funksiyalar
**Vazifa:**
- Toast bildirishnomalar
- Modal oynalarni boshqarish
- Fayl yuklab olish (download)
- Clipboard (nusxalash/joylashtirish)
- String, Number, Date utilities
- DOM manipulation
- Validation funksiyalari
- Local Storage helper
- Animation utilities

**Global Funksiyalar:**
```javascript
showToast(message, type, duration)    // Toast ko'rsatish
copyToClipboard(text)                 // Nusxalash
downloadFile(filename, content)       // Fayl yuklab olish
debounce(func, wait)                  // Debounce
throttle(func, limit)                 // Throttle
slugify(text)                         // URL slug yaratish
formatDate(date, format)              // Sana formatlash
isEmail(email)                        // Email validatsiya
```

**Export:**
```javascript
window.Helpers = {
  Toast, Modal, File, Clipboard,
  String, Number, Date, DOM,
  Color, Validator, Storage,
  Loading, Array, Object,
  Image, Animation, Browser
}
```

---

### 5️⃣ **modules/canvas/canvas.js** - Canvas Moduli
**Vazifa:**
- Canvas (ish maydoni) boshqaruvi
- Grid funksiyalari
- Zoom va pan operatsiyalari
- Drag and drop event handling
- Canvas eksport va import

**Asosiy Metodlar:**
```javascript
init()                              // Modulni ishga tushirish
toggleGrid(enabled)                 // Grid yoqish/o'chirish
snapToGrid(x, y)                    // Grid ga snap qilish
setSize(width, height)              // Canvas o'lchamini o'zgartirish
setZoom(zoom)                       // Zoom darajasini o'rnatish
zoomIn(step)                        // Zoom in
zoomOut(step)                       // Zoom out
getRelativePosition(clientX, clientY) // Nisbiy koordinatalar
toHTML()                            // Canvas ni HTML ga eksport
```

---

### 6️⃣ **modules/toast/toast.js** - Toast Moduli
**Vazifa:**
- Toast bildirishnomalarni ko'rsatish
- 4 xil toast turi: success, error, warning, info
- Auto-dismiss funksiyasi
- Toast queue boshqaruvi

**Metodlar:**
```javascript
show(message, type, duration)       // Toast ko'rsatish
success(message)                    // Success toast
error(message)                      // Error toast
warning(message)                    // Warning toast
info(message)                       // Info toast
dismiss(toast)                      // Toast yopish
clear()                             // Barcha toastlarni o'chirish
```

---

### 7️⃣ **modules/terminal/terminal.js** - Terminal Moduli
**Vazifa:**
- Terminal panelni boshqarish
- Buyruqlarni ishga tushirish
- Command history (ArrowUp/Down)
- Output ko'rsatish

**Buyruqlar:**
```bash
help      # Yordam
clear     # Terminal tozalash
list      # Elementlar ro'yxati
count     # Elementlar soni
zoom      # Zoom darajasi
export    # Export modal ochish
version   # Versiya ma'lumoti
```

---

## 🔄 Ma'lumotlar Oqimi (Data Flow)

```
User Action (Click, Drag, Type)
        ↓
Event Listener (index.html)
        ↓
WebCraftApp Method (core/app.js)
        ↓
Update State
        ↓
Render/Update DOM
        ↓
Save to LocalStorage
        ↓
Show Toast Notification
```

---

## 🎨 Elementlar Tizimi

Har bir element o'z papkasida joylashgan va 3 ta fayldan iborat:

1. **{element}.html** - Element HTML strukturasi
2. **{element}.css** - Element maxsus stillari
3. **{element}.js** - Element mantiq va interaktivlik

**Elementlar Ro'yxati (26 ta):**

### Asosiy (6 ta)
- text, heading, button, image, divider, container

### Media (4 ta)
- video, icon, gallery, carousel

### Navigatsiya (5 ta)
- navbar, footer, hero, tabs, accordion

### Forma (6 ta)
- input, textarea, select, checkbox, login, register

### Kontent (5 ta)
- card, product-card, testimonial, faq, counter, social-icons, chart, map, ai-chat

---

## 🔌 API Integratsiyalari

### 1. **SheetDB API** (`api/sheetdb-api.js`)
- Google Sheets bilan ishlash
- Ma'lumotlarni o'qish va yozish
- Login/Register formalarini ulash

### 2. **ImgBB API** (`api/imgbb-api.js`)
- Rasmlarni yuklash
- Rasm URL olish
- Image hosting

### 3. **OpenAI API** (`api/openai-api.js`)
- AI chat funksiyalari
- GPT-3.5/GPT-4 integratsiyasi
- AI yordamchi

### 4. **Google Maps API** (`api/google-maps-api.js`)
- Xarita elementlari
- Joylashuv ko'rsatish

---

## 📦 LocalStorage Struktura

```javascript
{
  "wcp_project": {
    "name": "Mening Loyiham",
    "currentPage": "page-1",
    "pages": [
      {
        "id": "page-1",
        "name": "Asosiy sahifa",
        "elements": [...]
      }
    ],
    "elements": [...],
    "zoom": 1,
    "gridEnabled": false
  },
  "wcp_imgbb": "ImgBB API key",
  "wcp_openai": "OpenAI API key",
  "wcp_sheetdb": "SheetDB URL"
}
```

---

## 🚀 Yangi Funksiyalar (v2.0)

### ✅ Sahifalar (Pages)
- Ko'p sahifali ilovalar yaratish
- Sahifalar o'rtasida o'tish
- Har bir sahifa o'z elementlariga ega

### ✅ Yangi Varoq Qo'shish
```javascript
// Yangi sahifa qo'shish
const newPage = {
  id: generateId('page'),
  name: 'Yangi sahifa',
  elements: []
};
WebCraftApp.state.pages.push(newPage);
```

### ✅ AI Bilan Ishlash
- AI Chat elementi
- OpenAI integratsiyasi
- AI yordamida kod generatsiya

---

## 🎯 AI Platformalari Uchun Ko'rsatmalar

### Davom Ettirish Uchun:

**1-Bosqich: Loyihani Yuklash**
```bash
# Loyiha papkasiga o'tish
cd /projects/sandbox/coude

# Fayllarni ko'rish
ls -la
```

**2-Bosqich: Hozirgi Holatni Tekshirish**
```javascript
// index.html ochilgan
// style.css to'liq yozilgan
// core/app.js asosiy mantiq tayyor
// utils/helpers.js yordamchi funksiyalar tayyor
// modules/canvas, toast, terminal tayyor
```

**3-Bosqich: Keyingi Qadamlar**
- `core/config.js` yaratish
- `api/sheetdb-api.js` yaratish
- `api/imgbb-api.js` yaratish
- `api/openai-api.js` yaratish
- `elements/` papkasidagi elementlarni yaratish
- `properties/` papkasidagi xususiyatlar panellarini yaratish

**4-Bosqich: Test va Deploy**
```bash
# Serverda test qilish
python3 -m http.server 8000

# Brauzerda ochish
http://localhost:8000
```

---

## 📝 Kod Standartlari

### Naming Conventions:
- **Fayllar:** kebab-case (`my-file.js`)
- **Klasslar:** PascalCase (`MyClass`)
- **Funksiyalar:** camelCase (`myFunction`)
- **O'zgaruvchilar:** camelCase (`myVariable`)
- **Konstantalar:** UPPER_SNAKE_CASE (`MY_CONSTANT`)

### Kod Strukturasi:
```javascript
/* ============================================
   Fayl Nomi - Qisqa Tavsif
   ============================================
   BU FAYL VAZIFASI:
   1. ...
   2. ...
   
   BOG'LANISH:
   - ...
   ============================================ */

// ===== CONSTANTS =====
// ===== STATE =====
// ===== METHODS =====
// ===== EXPORT =====
```

---

## 🐛 Debugging

### Console Logs:
```javascript
console.log('✓ Module initialized');  // Success
console.error('✗ Error occurred');     // Error
console.warn('⚠ Warning message');     // Warning
console.info('ℹ Info message');        // Info
```

### Browser DevTools:
- **Elements:** DOM strukturasini ko'rish
- **Console:** Log va xatolarni ko'rish
- **Network:** API requestlarni kuzatish
- **Application:** LocalStorage ma'lumotlarini ko'rish

---

## 📚 Resurslar

- **Font Awesome Icons:** https://fontawesome.com/icons
- **Google Fonts:** https://fonts.google.com/
- **Picsum Photos:** https://picsum.photos/ (test rasmlari)

---

## 👨‍💻 Muallif

**WebCraft Pro v2.0**  
Modulli arxitektura bilan qurilgan veb-ilova yaratuvchi platforma.

**Yaratilgan sana:** 2024  
**Texnologiyalar:** HTML5, CSS3, Vanilla JavaScript

---

## 📄 Litsenziya

Bu loyiha o'quv maqsadida yaratilgan.

---

**Oxirgi yangilanish:** 2024
