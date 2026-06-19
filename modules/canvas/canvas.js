/* ============================================
   WebCraft Pro — modules/canvas/canvas.js
   ============================================
   BU FAYL VAZIFASI:
   1. Canvas (ish maydoni) boshqaruvi
   2. Grid va snap funksiyalari
   3. Canvas zoom va pan operatsiyalari
   4. Canvas eksport va import
   
   BOG'LANISH:
   - core/app.js dan chaqiriladi
   - Canvas DOM elementi bilan ishlaydi
   ============================================ */

const CanvasModule = {
  canvas: null,
  wrapper: null,
  config: {
    defaultWidth: 1280,
    defaultHeight: 720,
    gridSize: 20,
    snapToGrid: false,
    minZoom: 0.25,
    maxZoom: 3
  },
  
  init() {
    this.canvas = document.getElementById('canvas');
    this.wrapper = document.getElementById('canvasWrapper');
    
    if (!this.canvas || !this.wrapper) {
      console.error('Canvas elements not found');
      return;
    }
    
    this.setupCanvasEvents();
    console.log('✓ Canvas module initialized');
  },
  
  setupCanvasEvents() {
    // Drag and drop
    this.canvas.addEventListener('dragover', (e) => this.handleDragOver(e));
    this.canvas.addEventListener('dragleave', (e) => this.handleDragLeave(e));
    this.canvas.addEventListener('drop', (e) => this.handleDrop(e));
    
    // Click events
    this.canvas.addEventListener('click', (e) => this.handleClick(e));
    
    // Prevent default context menu
    this.canvas.addEventListener('contextmenu', (e) => {
      if (!e.target.closest('.canvas-element')) {
        e.preventDefault();
      }
    });
  },
  
  handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    this.canvas.classList.add('drag-over');
  },
  
  handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      this.canvas.classList.remove('drag-over');
    }
  },
  
  handleDrop(e) {
    e.preventDefault();
    this.canvas.classList.remove('drag-over');
    
    // This will be handled by WebCraftApp
    const event = new CustomEvent('canvasDrop', {
      detail: {
        x: e.clientX,
        y: e.clientY,
        dataTransfer: e.dataTransfer
      }
    });
    this.canvas.dispatchEvent(event);
  },
  
  handleClick(e) {
    if (e.target === this.canvas || e.target.closest('.canvas-empty-hint')) {
      const event = new CustomEvent('canvasClick', { detail: { originalEvent: e } });
      this.canvas.dispatchEvent(event);
    }
  },


  // ===== GRID FUNCTIONS =====
  toggleGrid(enabled) {
    if (enabled) {
      this.canvas.classList.add('grid-enabled');
    } else {
      this.canvas.classList.remove('grid-enabled');
    }
  },
  
  snapToGrid(x, y) {
    if (!this.config.snapToGrid) return { x, y };
    
    const gridSize = this.config.gridSize;
    return {
      x: Math.round(x / gridSize) * gridSize,
      y: Math.round(y / gridSize) * gridSize
    };
  },
  
  // ===== CANVAS SIZE =====
  setSize(width, height = null) {
    this.canvas.style.width = width + 'px';
    if (height) {
      this.canvas.style.minHeight = height + 'px';
    }
  },
  
  getSize() {
    return {
      width: this.canvas.offsetWidth,
      height: this.canvas.offsetHeight
    };
  },
  
  // ===== ZOOM FUNCTIONS =====
  setZoom(zoom) {
    const clampedZoom = Math.max(this.config.minZoom, Math.min(this.config.maxZoom, zoom));
    this.canvas.style.transform = `scale(${clampedZoom})`;
    return clampedZoom;
  },
  
  getZoom() {
    const transform = this.canvas.style.transform;
    if (!transform) return 1;
    const match = transform.match(/scale\(([\d.]+)\)/);
    return match ? parseFloat(match[1]) : 1;
  },
  
  zoomIn(step = 0.1) {
    const currentZoom = this.getZoom();
    return this.setZoom(currentZoom + step);
  },
  
  zoomOut(step = 0.1) {
    const currentZoom = this.getZoom();
    return this.setZoom(currentZoom - step);
  },
  
  resetZoom() {
    return this.setZoom(1);
  },
  
  // ===== CANVAS COORDINATES =====
  getRelativePosition(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const zoom = this.getZoom();
    
    return {
      x: (clientX - rect.left) / zoom,
      y: (clientY - rect.top) / zoom
    };
  },
  
  // ===== CANVAS STATE =====
  clear() {
    const elements = this.canvas.querySelectorAll('.canvas-element');
    elements.forEach(el => el.remove());
  },
  
  isEmpty() {
    return this.canvas.querySelectorAll('.canvas-element').length === 0;
  },
  
  // ===== EXPORT CANVAS =====
  toHTML() {
    const clone = this.canvas.cloneNode(true);
    
    // Remove empty hint
    const hint = clone.querySelector('.canvas-empty-hint');
    if (hint) hint.remove();
    
    // Remove resize handles and selections
    clone.querySelectorAll('.resize-handle').forEach(el => el.remove());
    clone.querySelectorAll('.canvas-element').forEach(el => {
      el.classList.remove('selected');
      el.style.outline = 'none';
    });
    
    return clone.innerHTML;
  },
  
  getCanvasData() {
    const elements = [];
    this.canvas.querySelectorAll('.canvas-element').forEach(el => {
      elements.push({
        id: el.id,
        html: el.innerHTML,
        style: el.style.cssText,
        position: {
          x: parseInt(el.style.left),
          y: parseInt(el.style.top),
          width: parseInt(el.style.width),
          height: parseInt(el.style.height)
        }
      });
    });
    
    return {
      size: this.getSize(),
      zoom: this.getZoom(),
      elements
    };
  }
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => CanvasModule.init());
} else {
  CanvasModule.init();
}

// Export for global access
window.CanvasModule = CanvasModule;
