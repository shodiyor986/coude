/* ============================================
   WebCraft Pro — utils/helpers.js
   ============================================
   BU FAYL VAZIFASI:
   1. Toast bildirishnomalarni ko'rsatish
   2. Modal oynalarni boshqarish
   3. Fayl yuklab olish (export)
   4. Matn formatlash va validatsiya
   5. Utility funksiyalar (debounce, throttle, etc)
   
   BOG'LANISH:
   - Barcha modullar tomonidan ishlatiladi
   - core/app.js dan chaqiriladi
   - DOM manipulatsiya uchun yordamchi funksiyalar
   ============================================ */

// ===== TOAST NOTIFICATIONS =====
const ToastManager = {
  container: null,
  
  init() {
    this.container = document.getElementById('toastContainer');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toastContainer';
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  
  show(message, type = 'info', duration = 3000) {
    if (!this.container) this.init();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = this.getIcon(type);
    toast.innerHTML = `
      <i class="${icon}" style="color:var(--${type === 'success' ? 'success' : type === 'error' ? 'error' : 'accent'});font-size:16px"></i>
      <span>${message}</span>
    `;
    
    this.container.appendChild(toast);
    
    // Auto remove
    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },
  
  getIcon(type) {
    const icons = {
      success: 'fas fa-check-circle',
      error: 'fas fa-times-circle',
      warning: 'fas fa-exclamation-triangle',
      info: 'fas fa-info-circle'
    };
    return icons[type] || icons.info;
  }
};

// Global function for toast
window.showToast = (message, type, duration) => {
  ToastManager.show(message, type, duration);
};

// ===== MODAL MANAGEMENT =====
const ModalManager = {
  openModals: [],
  
  open(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.display = 'flex';
    this.openModals.push(modalId);
    
    // Add click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        this.close(modalId);
      }
    });
  },
  
  close(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.display = 'none';
    this.openModals = this.openModals.filter(id => id !== modalId);
  },
  
  closeAll() {
    this.openModals.forEach(id => this.close(id));
  }
};

window.openModal = (modalId) => ModalManager.open(modalId);
window.closeModal = (modalId) => ModalManager.close(modalId);


// ===== FILE DOWNLOAD =====
const FileDownloader = {
  download(filename, content, mimeType = 'text/html') {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },
  
  downloadHTML(filename, html) {
    this.download(filename, html, 'text/html');
  },
  
  downloadJSON(filename, data) {
    const json = JSON.stringify(data, null, 2);
    this.download(filename, json, 'application/json');
  },
  
  downloadCSV(filename, data) {
    this.download(filename, data, 'text/csv');
  }
};

window.downloadFile = (filename, content, mimeType) => {
  FileDownloader.download(filename, content, mimeType);
};

// ===== CLIPBOARD =====
const ClipboardHelper = {
  async copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Nusxalandi ✓', 'success');
      return true;
    } catch (err) {
      console.error('Clipboard error:', err);
      showToast('Nusxalash amalga oshmadi', 'error');
      return false;
    }
  },
  
  async paste() {
    try {
      return await navigator.clipboard.readText();
    } catch (err) {
      console.error('Clipboard error:', err);
      return null;
    }
  }
};

window.copyToClipboard = (text) => ClipboardHelper.copy(text);
window.pasteFromClipboard = () => ClipboardHelper.paste();

// ===== DEBOUNCE & THROTTLE =====
function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit = 100) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

window.debounce = debounce;
window.throttle = throttle;


// ===== STRING UTILITIES =====
const StringHelper = {
  slugify(text) {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-');
  },
  
  capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  },
  
  truncate(text, length = 50, suffix = '...') {
    if (text.length <= length) return text;
    return text.substring(0, length) + suffix;
  },
  
  escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },
  
  unescapeHTML(html) {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  },
  
  generateId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
};

window.slugify = (text) => StringHelper.slugify(text);
window.generateId = (prefix) => StringHelper.generateId(prefix);

// ===== NUMBER UTILITIES =====
const NumberHelper = {
  clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  },
  
  round(value, decimals = 0) {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },
  
  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
  
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
};

window.clamp = (value, min, max) => NumberHelper.clamp(value, min, max);

// ===== DATE/TIME UTILITIES =====
const DateHelper = {
  formatDate(date = new Date(), format = 'DD.MM.YYYY') {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    
    return format
      .replace('DD', day)
      .replace('MM', month)
      .replace('YYYY', year)
      .replace('HH', hours)
      .replace('mm', minutes);
  },
  
  timeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    const intervals = {
      yil: 31536000,
      oy: 2592000,
      hafta: 604800,
      kun: 86400,
      soat: 3600,
      daqiqa: 60,
      soniya: 1
    };
    
    for (let [name, value] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / value);
      if (interval >= 1) {
        return `${interval} ${name} oldin`;
      }
    }
    
    return 'Hozir';
  }
};

window.formatDate = (date, format) => DateHelper.formatDate(date, format);
window.timeAgo = (date) => DateHelper.timeAgo(date);


// ===== DOM UTILITIES =====
const DOMHelper = {
  createElement(tag, className = '', attributes = {}) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    Object.entries(attributes).forEach(([key, value]) => {
      el.setAttribute(key, value);
    });
    return el;
  },
  
  removeElement(selector) {
    const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  },
  
  toggleClass(element, className) {
    if (!element) return;
    element.classList.toggle(className);
  },
  
  hasClass(element, className) {
    if (!element) return false;
    return element.classList.contains(className);
  },
  
  getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
      height: rect.height
    };
  }
};

// ===== COLOR UTILITIES =====
const ColorHelper = {
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  },
  
  rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },
  
  lighten(color, percent) {
    const rgb = this.hexToRgb(color);
    if (!rgb) return color;
    
    const amount = Math.round(2.55 * percent);
    return this.rgbToHex(
      Math.min(255, rgb.r + amount),
      Math.min(255, rgb.g + amount),
      Math.min(255, rgb.b + amount)
    );
  },
  
  darken(color, percent) {
    return this.lighten(color, -percent);
  }
};

window.hexToRgb = (hex) => ColorHelper.hexToRgb(hex);
window.rgbToHex = (r, g, b) => ColorHelper.rgbToHex(r, g, b);

// ===== VALIDATION =====
const Validator = {
  isEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },
  
  isURL(url) {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  },
  
  isEmpty(value) {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim().length === 0;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
  },
  
  isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  },
  
  isInteger(value) {
    return Number.isInteger(Number(value));
  },
  
  inRange(value, min, max) {
    return value >= min && value <= max;
  }
};

window.isEmail = (email) => Validator.isEmail(email);
window.isURL = (url) => Validator.isURL(url);
window.isEmpty = (value) => Validator.isEmpty(value);


// ===== LOCAL STORAGE HELPER =====
const StorageHelper = {
  set(key, value) {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },
  
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error('Storage get error:', e);
      return defaultValue;
    }
  },
  
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('Storage remove error:', e);
      return false;
    }
  },
  
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('Storage clear error:', e);
      return false;
    }
  },
  
  has(key) {
    return localStorage.getItem(key) !== null;
  }
};

window.storage = StorageHelper;

// ===== LOADING INDICATOR =====
const LoadingManager = {
  container: null,
  
  show(message = 'Yuklanmoqda...') {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'loading-overlay';
      this.container.innerHTML = `
        <div class="loading-content">
          <div class="loading-spinner"></div>
          <p class="loading-message">${message}</p>
        </div>
      `;
      document.body.appendChild(this.container);
    }
    this.container.style.display = 'flex';
  },
  
  hide() {
    if (this.container) {
      this.container.style.display = 'none';
    }
  },
  
  updateMessage(message) {
    if (this.container) {
      const messageEl = this.container.querySelector('.loading-message');
      if (messageEl) messageEl.textContent = message;
    }
  }
};

window.showLoading = (message) => LoadingManager.show(message);
window.hideLoading = () => LoadingManager.hide();

// ===== ARRAY UTILITIES =====
const ArrayHelper = {
  unique(arr) {
    return [...new Set(arr)];
  },
  
  shuffle(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },
  
  chunk(arr, size) {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  },
  
  groupBy(arr, key) {
    return arr.reduce((result, item) => {
      const group = item[key];
      if (!result[group]) result[group] = [];
      result[group].push(item);
      return result;
    }, {});
  }
};

// ===== OBJECT UTILITIES =====
const ObjectHelper = {
  deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  },
  
  merge(target, ...sources) {
    return Object.assign({}, target, ...sources);
  },
  
  pick(obj, keys) {
    return keys.reduce((result, key) => {
      if (key in obj) result[key] = obj[key];
      return result;
    }, {});
  },
  
  omit(obj, keys) {
    const result = { ...obj };
    keys.forEach(key => delete result[key]);
    return result;
  }
};


// ===== IMAGE UTILITIES =====
const ImageHelper = {
  async loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  },
  
  getImageDimensions(url) {
    return this.loadImage(url).then(img => ({
      width: img.naturalWidth,
      height: img.naturalHeight
    }));
  },
  
  resizeImage(file, maxWidth, maxHeight) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > maxWidth) {
              height *= maxWidth / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width *= maxHeight / height;
              height = maxHeight;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          canvas.toBlob(resolve, 'image/jpeg', 0.9);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
};

// ===== ANIMATION UTILITIES =====
const AnimationHelper = {
  fadeIn(element, duration = 300) {
    element.style.opacity = 0;
    element.style.display = 'block';
    
    let start = null;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const opacity = Math.min(progress / duration, 1);
      
      element.style.opacity = opacity;
      
      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  },
  
  fadeOut(element, duration = 300, callback = null) {
    let start = null;
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const opacity = 1 - Math.min(progress / duration, 1);
      
      element.style.opacity = opacity;
      
      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        element.style.display = 'none';
        if (callback) callback();
      }
    };
    
    requestAnimationFrame(animate);
  },
  
  slideDown(element, duration = 300) {
    element.style.height = '0';
    element.style.overflow = 'hidden';
    element.style.display = 'block';
    
    const height = element.scrollHeight;
    let start = null;
    
    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const currentHeight = Math.min((progress / duration) * height, height);
      
      element.style.height = currentHeight + 'px';
      
      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        element.style.height = '';
        element.style.overflow = '';
      }
    };
    
    requestAnimationFrame(animate);
  }
};

// ===== BROWSER DETECTION =====
const BrowserHelper = {
  isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  },
  
  isTablet() {
    return /(tablet|ipad|playbook|silk)|(android(?!.*mobile))/i.test(navigator.userAgent);
  },
  
  isDesktop() {
    return !this.isMobile() && !this.isTablet();
  },
  
  getBrowser() {
    const ua = navigator.userAgent;
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Chrome')) return 'Chrome';
    if (ua.includes('Safari')) return 'Safari';
    if (ua.includes('Edge')) return 'Edge';
    if (ua.includes('Opera')) return 'Opera';
    return 'Unknown';
  }
};

window.isMobile = () => BrowserHelper.isMobile();
window.isDesktop = () => BrowserHelper.isDesktop();

// ===== EXPORT ALL HELPERS =====
window.Helpers = {
  Toast: ToastManager,
  Modal: ModalManager,
  File: FileDownloader,
  Clipboard: ClipboardHelper,
  String: StringHelper,
  Number: NumberHelper,
  Date: DateHelper,
  DOM: DOMHelper,
  Color: ColorHelper,
  Validator: Validator,
  Storage: StorageHelper,
  Loading: LoadingManager,
  Array: ArrayHelper,
  Object: ObjectHelper,
  Image: ImageHelper,
  Animation: AnimationHelper,
  Browser: BrowserHelper
};

console.log('✓ Helpers yuklandi');
