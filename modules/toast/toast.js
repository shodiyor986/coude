/* ============================================
   WebCraft Pro — modules/toast/toast.js
   ============================================
   BU FAYL VAZIFASI:
   1. Toast bildirishnomalarni ko'rsatish
   2. Turli xil toast turlari (success, error, info, warning)
   3. Auto-dismiss funksiyasi
   4. Toast queue boshqaruvi
   ============================================ */

const ToastModule = {
  container: null,
  queue: [],
  maxToasts: 5,
  defaultDuration: 3000,
  
  init() {
    this.container = document.getElementById('toastContainer');
    if (!this.container) {
      this.createContainer();
    }
    console.log('✓ Toast module initialized');
  },
  
  createContainer() {
    this.container = document.createElement('div');
    this.container.id = 'toastContainer';
    this.container.className = 'toast-container';
    document.body.appendChild(this.container);
  },
  
  show(message, type = 'info', duration = null) {
    const toast = this.createToast(message, type);
    
    // Add to queue
    this.queue.push(toast);
    
    // Limit max toasts
    if (this.queue.length > this.maxToasts) {
      const oldest = this.queue.shift();
      oldest.remove();
    }
    
    // Add to DOM
    this.container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Auto dismiss
    const dismissTime = duration || this.defaultDuration;
    setTimeout(() => this.dismiss(toast), dismissTime);
    
    return toast;
  },
  
  createToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = this.getIcon(type);
    const color = this.getColor(type);
    
    toast.innerHTML = `
      <i class="${icon}" style="color:${color};font-size:16px"></i>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    `;
    
    return toast;
  },
  
  dismiss(toast) {
    toast.classList.add('hide');
    setTimeout(() => {
      toast.remove();
      this.queue = this.queue.filter(t => t !== toast);
    }, 300);
  },
  
  getIcon(type) {
    const icons = {
      success: 'fas fa-check-circle',
      error: 'fas fa-times-circle',
      warning: 'fas fa-exclamation-triangle',
      info: 'fas fa-info-circle'
    };
    return icons[type] || icons.info;
  },
  
  getColor(type) {
    const colors = {
      success: 'var(--success)',
      error: 'var(--error)',
      warning: 'var(--warning)',
      info: 'var(--accent)'
    };
    return colors[type] || colors.info;
  },
  
  success(message, duration) {
    return this.show(message, 'success', duration);
  },
  
  error(message, duration) {
    return this.show(message, 'error', duration);
  },
  
  warning(message, duration) {
    return this.show(message, 'warning', duration);
  },
  
  info(message, duration) {
    return this.show(message, 'info', duration);
  },
  
  clear() {
    this.queue.forEach(toast => toast.remove());
    this.queue = [];
  }
};

// Auto-initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ToastModule.init());
} else {
  ToastModule.init();
}

// Export for global access
window.ToastModule = ToastModule;

// Backward compatibility with helpers.js
if (!window.showToast) {
  window.showToast = (message, type, duration) => ToastModule.show(message, type, duration);
}
