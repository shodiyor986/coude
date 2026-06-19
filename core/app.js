/* ============================================
   WebCraft Pro — core/app.js
   ============================================
   BU FAYL VAZIFASI:
   1. Asosiy ilova state (holat) boshqaruvi
   2. Elementlar ro'yxati va ularni render qilish
   3. Event listenerlarni bog'lash
   4. Barcha modullarni integratsiya qilish
   5. Loyihani saqlash va yuklash
   
   BOG'LANISH:
   - utils/helpers.js - yordamchi funksiyalar
   - utils/storage.js - localStorage boshqaruvi
   - modules/canvas/canvas.js - canvas operatsiyalari
   - modules/left-panel/left-panel.js - elementlar paneli
   - modules/right-panel/right-panel.js - xususiyatlar paneli
   ============================================ */

// ===== GLOBAL STATE =====
const WebCraftApp = {
  state: {
    // Loyiha ma'lumotlari
    projectName: 'Mening Loyiham',
    currentPage: 'page-1',
    
    // Elementlar va sahifalar
    elements: [],
    pages: [
      { id: 'page-1', name: 'Asosiy sahifa', elements: [] }
    ],
    
    // Tanlangan element
    selected: null,
    
    // Tool va vizual sozlamalar
    tool: 'select',
    zoom: 1,
    gridEnabled: false,
    
    // History (undo/redo)
    history: [],
    historyIndex: -1,
    
    // Drag state
    dragType: null,
    dragOffset: { x: 0, y: 0 },
    resizing: null,
    isDraggingElement: false,
    
    // Element counter
    elementCounter: 0,
    
    // Panel visibility
    leftPanelOpen: true,
    rightPanelOpen: true,
  },


  // ===== ELEMENT DEFINITIONS =====
  elementDefinitions: [
    {
      category: 'Asosiy',
      items: [
        { type: 'text', icon: 'fas fa-font', label: 'Matn' },
        { type: 'heading', icon: 'fas fa-heading', label: 'Sarlavha' },
        { type: 'button', icon: 'fas fa-hand-pointer', label: 'Tugma' },
        { type: 'image', icon: 'fas fa-image', label: 'Rasm' },
        { type: 'divider', icon: 'fas fa-minus', label: 'Ajratgich' },
        { type: 'container', icon: 'fas fa-square', label: 'Konteyner' },
      ]
    },
    {
      category: 'Media',
      items: [
        { type: 'video', icon: 'fas fa-video', label: 'Video' },
        { type: 'icon', icon: 'fas fa-star', label: 'Ikonka' },
        { type: 'gallery', icon: 'fas fa-th-large', label: 'Galereya' },
        { type: 'carousel', icon: 'fas fa-film', label: 'Karusel' },
      ]
    },
    {
      category: 'Navigatsiya',
      items: [
        { type: 'navbar', icon: 'fas fa-bars', label: 'Navbar' },
        { type: 'footer', icon: 'fas fa-shoe-prints', label: 'Footer' },
        { type: 'hero', icon: 'fas fa-newspaper', label: 'Hero' },
        { type: 'tabs', icon: 'fas fa-layer-group', label: 'Tablar' },
        { type: 'accordion', icon: 'fas fa-chevron-down', label: 'Accordion' },
      ]
    },
    {
      category: 'Forma',
      items: [
        { type: 'input', icon: 'fas fa-keyboard', label: 'Input' },
        { type: 'textarea', icon: 'fas fa-align-left', label: 'Textarea' },
        { type: 'select', icon: 'fas fa-caret-square-down', label: 'Select' },
        { type: 'checkbox', icon: 'fas fa-check-square', label: 'Checkbox' },
        { type: 'login', icon: 'fas fa-sign-in-alt', label: 'Login' },
        { type: 'register', icon: 'fas fa-user-plus', label: 'Ro\'yxat' },
      ]
    },


    {
      category: 'Kontent',
      items: [
        { type: 'card', icon: 'fas fa-id-card', label: 'Karta' },
        { type: 'product', icon: 'fas fa-shopping-cart', label: 'Mahsulot' },
        { type: 'testimonial', icon: 'fas fa-quote-left', label: 'Fikr' },
        { type: 'faq', icon: 'fas fa-question-circle', label: 'FAQ' },
        { type: 'counter', icon: 'fas fa-tachometer-alt', label: 'Hisoblagich' },
        { type: 'social', icon: 'fas fa-share-alt', label: 'Ijtimoiy' },
        { type: 'chart', icon: 'fas fa-chart-bar', label: 'Grafik' },
        { type: 'map', icon: 'fas fa-map-marker-alt', label: 'Xarita' },
        { type: 'aichat', icon: 'fas fa-robot', label: 'AI Chat' },
      ]
    }
  ],

  // ===== INITIALIZATION =====
  init() {
    console.log('🚀 WebCraft Pro ishga tushmoqda...');
    
    // Load saved project
    this.loadProject();
    
    // Setup event listeners
    this.setupEventListeners();
    
    // Load left panel (elements)
    this.loadLeftPanel();
    
    // Check empty canvas
    this.checkEmptyCanvas();
    
    // Show toast
    if (typeof showToast === 'function') {
      showToast('WebCraft Pro tayyor! 🚀', 'success');
    }
    
    console.log('✓ WebCraft Pro muvaffaqiyatli yuklandi');
  },


  // ===== SETUP EVENT LISTENERS =====
  setupEventListeners() {
    // Navbar buttons
    document.getElementById('toggleLeftPanel')?.addEventListener('click', () => this.toggleLeftPanel());
    document.getElementById('toggleRightPanel')?.addEventListener('click', () => this.toggleRightPanel());
    document.getElementById('closeLeftPanel')?.addEventListener('click', () => this.closeLeftPanel());
    document.getElementById('closeRightPanel')?.addEventListener('click', () => this.closeRightPanel());
    
    // Logo and project name
    document.getElementById('logoBtn')?.addEventListener('click', () => this.newProject());
    document.getElementById('projectName')?.addEventListener('change', (e) => this.updateProjectName(e.target.value));
    
    // View switcher
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => this.switchView(btn.dataset.view));
    });
    
    // Action buttons
    document.getElementById('saveBtn')?.addEventListener('click', () => this.saveProject());
    document.getElementById('exportBtn')?.addEventListener('click', () => this.openExportModal());
    document.getElementById('publishBtn')?.addEventListener('click', () => this.publishProject());
    document.getElementById('apiSettingsBtn')?.addEventListener('click', () => this.openApiSettings());
    document.getElementById('userMenuBtn')?.addEventListener('click', () => this.showUserMenu());
    
    // Toolbar buttons
    document.getElementById('undoBtn')?.addEventListener('click', () => this.undo());
    document.getElementById('redoBtn')?.addEventListener('click', () => this.redo());
    document.getElementById('deleteBtn')?.addEventListener('click', () => this.deleteSelected());
    document.getElementById('duplicateBtn')?.addEventListener('click', () => this.duplicateSelected());
    document.getElementById('gridBtn')?.addEventListener('click', () => this.toggleGrid());
    document.getElementById('toggleTerminalBtn')?.addEventListener('click', () => this.toggleTerminal());
    
    // Tool buttons
    document.querySelectorAll('[data-tool]').forEach(btn => {
      btn.addEventListener('click', () => this.setTool(btn.dataset.tool));
    });
    
    // Zoom controls
    document.getElementById('zoomInBtn')?.addEventListener('click', () => this.zoomIn());
    document.getElementById('zoomOutBtn')?.addEventListener('click', () => this.zoomOut());
    document.getElementById('resetZoomBtn')?.addEventListener('click', () => this.resetZoom());
    
    // Canvas size
    document.getElementById('canvasSizeSelect')?.addEventListener('change', (e) => this.changeCanvasSize(e.target.value));
    
    // Element search
    document.getElementById('elementSearch')?.addEventListener('input', (e) => this.filterElements(e.target.value));
    
    // Canvas events
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.addEventListener('dragover', (e) => this.onCanvasDragOver(e));
      canvas.addEventListener('dragleave', (e) => this.onCanvasDragLeave(e));
      canvas.addEventListener('drop', (e) => this.onCanvasDrop(e));
      canvas.addEventListener('click', (e) => this.onCanvasClick(e));
    }
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => this.closeModal(btn.dataset.modal));
    });
    
    document.querySelectorAll('.overlay-close').forEach(btn => {
      btn.addEventListener('click', () => this.closeOverlay(btn.dataset.close));
    });
    
    // Context menu
    document.addEventListener('click', () => this.hideContextMenu());
    
    // Prevent context menu on canvas elements
    document.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.canvas-element')) {
        e.preventDefault();
      }
    });
  },


  // ===== LEFT PANEL (ELEMENTLAR) =====
  loadLeftPanel() {
    const container = document.getElementById('elementsContainer');
    if (!container) return;
    
    let html = '';
    this.elementDefinitions.forEach(category => {
      html += `<div class="element-category">
        <span class="category-title">${category.category}</span>
        <div class="elements-grid">`;
      
      category.items.forEach(item => {
        html += `<div class="element-card" 
          draggable="true" 
          data-type="${item.type}"
          title="${item.label}">
          <i class="${item.icon}"></i>
          <span>${item.label}</span>
        </div>`;
      });
      
      html += `</div></div>`;
    });
    
    container.innerHTML = html;
    
    // Add drag listeners
    container.querySelectorAll('.element-card').forEach(card => {
      card.addEventListener('dragstart', (e) => this.onElementDragStart(e, card.dataset.type));
      card.addEventListener('click', () => this.addElementAtCenter(card.dataset.type));
    });
  },

  filterElements(query) {
    const q = query.toLowerCase().trim();
    const cards = document.querySelectorAll('.element-card');
    const categories = document.querySelectorAll('.element-category');
    
    cards.forEach(card => {
      const label = card.querySelector('span').textContent.toLowerCase();
      const type = card.dataset.type;
      card.style.display = (!q || label.includes(q) || type.includes(q)) ? '' : 'none';
    });
    
    categories.forEach(cat => {
      const visible = [...cat.querySelectorAll('.element-card')].some(c => c.style.display !== 'none');
      cat.style.display = visible ? '' : 'none';
    });
  },


  // ===== PANEL TOGGLE =====
  toggleLeftPanel() {
    const panel = document.getElementById('leftPanel');
    const icon = document.getElementById('leftPanelIcon');
    panel?.classList.toggle('collapsed');
    this.state.leftPanelOpen = !panel?.classList.contains('collapsed');
    if (icon) {
      icon.className = this.state.leftPanelOpen ? 'fas fa-chevron-left' : 'fas fa-chevron-right';
    }
  },

  closeLeftPanel() {
    const panel = document.getElementById('leftPanel');
    const icon = document.getElementById('leftPanelIcon');
    panel?.classList.add('collapsed');
    this.state.leftPanelOpen = false;
    if (icon) icon.className = 'fas fa-chevron-right';
  },

  toggleRightPanel() {
    const panel = document.getElementById('rightPanel');
    const icon = document.getElementById('rightPanelIcon');
    panel?.classList.toggle('collapsed');
    this.state.rightPanelOpen = !panel?.classList.contains('collapsed');
    if (icon) {
      icon.className = this.state.rightPanelOpen ? 'fas fa-chevron-right' : 'fas fa-chevron-left';
    }
  },

  closeRightPanel() {
    const panel = document.getElementById('rightPanel');
    const icon = document.getElementById('rightPanelIcon');
    panel?.classList.add('collapsed');
    this.state.rightPanelOpen = false;
    if (icon) icon.className = 'fas fa-chevron-left';
  },

  // ===== DRAG & DROP =====
  onElementDragStart(e, type) {
    this.state.dragType = type;
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('text/plain', type);
    
    const ghost = document.getElementById('dragGhost');
    const def = this.elementDefinitions.flatMap(c => c.items).find(i => i.type === type);
    if (ghost && def) {
      ghost.innerHTML = `<i class="${def.icon}"></i> ${def.label}`;
      ghost.style.display = 'block';
      setTimeout(() => { ghost.style.display = 'none'; }, 0);
    }
  },

  onCanvasDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    document.getElementById('canvas')?.classList.add('drag-over');
  },

  onCanvasDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      document.getElementById('canvas')?.classList.remove('drag-over');
    }
  },


  onCanvasDrop(e) {
    e.preventDefault();
    document.getElementById('canvas')?.classList.remove('drag-over');
    
    const type = e.dataTransfer.getData('text/plain') || this.state.dragType;
    if (!type) return;
    
    const canvas = document.getElementById('canvas');
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const zoom = this.state.zoom;
    const x = Math.round((e.clientX - rect.left) / zoom);
    const y = Math.round((e.clientY - rect.top) / zoom);
    
    const size = this.getDefaultSize(type);
    const posX = Math.max(0, x - size.w / 2);
    const posY = Math.max(0, y - size.h / 2);
    
    this.addElement(type, posX, posY, size.w, size.h);
    this.state.dragType = null;
  },

  onCanvasClick(e) {
    if (e.target === document.getElementById('canvas') || e.target.closest('.canvas-empty-hint')) {
      this.deselectAll();
    }
    this.hideContextMenu();
  },

  // ===== ELEMENT MANAGEMENT =====
  addElement(type, x, y, w, h) {
    const id = `el-${++this.state.elementCounter}`;
    const element = {
      id,
      type,
      x,
      y,
      w,
      h,
      zIndex: this.state.elements.length + 1,
      props: this.getDefaultProps(type)
    };
    
    this.state.elements.push(element);
    this.renderElement(element);
    this.selectElement(id);
    this.checkEmptyCanvas();
    this.saveToHistory();
    
    if (typeof showToast === 'function') {
      showToast(`${type} qo'shildi`, 'success');
    }
  },

  addElementAtCenter(type) {
    const canvas = document.getElementById('canvas');
    if (!canvas) return;
    
    const size = this.getDefaultSize(type);
    const x = Math.max(0, canvas.offsetWidth / 2 - size.w / 2);
    const y = Math.max(0, 60 + (this.state.elements.length * 20));
    
    this.addElement(type, x, y, size.w, size.h);
  },


  getDefaultSize(type) {
    const sizes = {
      text: { w: 300, h: 80 },
      heading: { w: 400, h: 60 },
      button: { w: 150, h: 44 },
      image: { w: 300, h: 200 },
      divider: { w: 400, h: 20 },
      container: { w: 350, h: 200 },
      video: { w: 400, h: 220 },
      icon: { w: 60, h: 60 },
      gallery: { w: 320, h: 180 },
      carousel: { w: 400, h: 200 },
      navbar: { w: 600, h: 56 },
      footer: { w: 600, h: 60 },
      hero: { w: 600, h: 220 },
      tabs: { w: 400, h: 160 },
      accordion: { w: 350, h: 120 },
      input: { w: 280, h: 70 },
      textarea: { w: 280, h: 120 },
      select: { w: 200, h: 70 },
      checkbox: { w: 200, h: 40 },
      login: { w: 280, h: 240 },
      register: { w: 280, h: 280 },
      card: { w: 220, h: 260 },
      product: { w: 200, h: 280 },
      testimonial: { w: 340, h: 140 },
      faq: { w: 340, h: 140 },
      counter: { w: 160, h: 100 },
      social: { w: 200, h: 60 },
      chart: { w: 350, h: 200 },
      map: { w: 380, h: 220 },
      aichat: { w: 280, h: 160 },
    };
    return sizes[type] || { w: 280, h: 120 };
  },

  getDefaultProps(type) {
    const props = {};
    
    if (type === 'image') {
      props.url = `https://picsum.photos/300/200?random=${Date.now()}`;
      props.fit = 'cover';
    }
    
    if (type === 'video') {
      props.videoUrl = '';
      props.youtubeId = '';
      props.controls = true;
      props.autoplay = false;
      props.loop = false;
    }
    
    if (type === 'button') {
      props.text = 'Tugma';
      props.action = 'none';
      props.link = '';
      props.newTab = false;
      props.alertMsg = 'Salom!';
    }
    
    return props;
  },


  renderElement(element) {
    const canvas = document.getElementById('canvas');
    if (!canvas) return;
    
    // Remove old element if exists
    const old = document.getElementById(element.id);
    if (old) old.remove();
    
    // Create new element
    const div = document.createElement('div');
    div.id = element.id;
    div.className = 'canvas-element';
    div.style.cssText = `
      left: ${element.x}px;
      top: ${element.y}px;
      width: ${element.w}px;
      height: ${element.h}px;
      z-index: ${element.zIndex || 1};
      position: absolute;
    `;
    
    // Set HTML content based on type
    div.innerHTML = this.getElementHTML(element);
    
    // Add event listeners
    div.addEventListener('mousedown', (e) => {
      if (e.button === 0 && this.state.tool === 'select') {
        this.selectElement(element.id);
        this.startDragElement(e, element.id);
      }
    });
    
    div.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.selectElement(element.id);
      this.showContextMenu(e.clientX, e.clientY);
    });
    
    canvas.appendChild(div);
  },

  getElementHTML(element) {
    const templates = {
      text: `<p style="font-family:Arial,sans-serif;font-size:14px;color:#333;line-height:1.6;padding:4px">Matn yozing...</p>`,
      heading: `<h2 style="font-family:Arial,sans-serif;font-size:28px;font-weight:700;color:#111;padding:4px">Sarlavha matni</h2>`,
      button: `<button style="background:#4f7bff;color:#fff;border:none;padding:10px 24px;border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;width:100%;height:100%">${element.props?.text || 'Tugma'}</button>`,
      image: `<img src="${element.props?.url || 'https://picsum.photos/300/200'}" style="width:100%;height:100%;object-fit:${element.props?.fit || 'cover'};display:block" alt="Rasm">`,
      divider: `<hr style="border:none;border-top:2px solid #e2e8f0;margin:8px 0">`,
      container: `<div style="width:100%;height:100%;background:#f8fafc;border:2px dashed #cbd5e0;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:12px">Konteyner</div>`,
      // Add more templates as needed...
    };
    
    return templates[element.type] || `<div style="padding:20px;text-align:center;color:#64748b;font-size:13px">${element.type}</div>`;
  },


  // ===== SELECTION =====
  selectElement(id) {
    // Deselect all
    document.querySelectorAll('.canvas-element').forEach(el => {
      el.classList.remove('selected');
      el.querySelectorAll('.resize-handle').forEach(h => h.remove());
    });
    
    this.state.selected = id;
    const element = this.state.elements.find(e => e.id === id);
    if (!element) return;
    
    const div = document.getElementById(id);
    if (!div) return;
    
    div.classList.add('selected');
    this.addResizeHandles(div, element);
    this.showPropertiesPanel(element);
  },

  deselectAll() {
    this.state.selected = null;
    document.querySelectorAll('.canvas-element').forEach(el => {
      el.classList.remove('selected');
      el.querySelectorAll('.resize-handle').forEach(h => h.remove());
    });
    
    const propsEmpty = document.getElementById('propsEmpty');
    if (propsEmpty) propsEmpty.style.display = 'flex';
    
    const container = document.getElementById('propertiesContainer');
    const oldPanel = container?.querySelector('.props-panel');
    if (oldPanel) oldPanel.remove();
  },

  addResizeHandles(div, element) {
    const positions = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
    positions.forEach(pos => {
      const handle = document.createElement('div');
      handle.className = `resize-handle ${pos}`;
      handle.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        this.startResize(e, element, pos);
      });
      div.appendChild(handle);
    });
  },

  startResize(e, element, position) {
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = element.w;
    const startH = element.h;
    const startLeft = element.x;
    const startTop = element.y;
    
    const onMove = (me) => {
      const dx = (me.clientX - startX) / this.state.zoom;
      const dy = (me.clientY - startY) / this.state.zoom;
      const div = document.getElementById(element.id);
      
      if (position.includes('e')) element.w = Math.max(40, startW + dx);
      if (position.includes('s')) element.h = Math.max(30, startH + dy);
      if (position.includes('w')) {
        element.w = Math.max(40, startW - dx);
        element.x = startLeft + dx;
      }
      if (position.includes('n')) {
        element.h = Math.max(30, startH - dy);
        element.y = startTop + dy;
      }
      
      if (div) {
        div.style.width = element.w + 'px';
        div.style.height = element.h + 'px';
        div.style.left = element.x + 'px';
        div.style.top = element.y + 'px';
      }
    };
    
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      this.saveToHistory();
    };
    
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  },


  startDragElement(e, id) {
    if (this.state.tool !== 'select') return;
    
    const element = this.state.elements.find(el => el.id === id);
    if (!element) return;
    
    const div = document.getElementById(id);
    if (!div) return;
    
    const rect = div.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    
    const onMove = (me) => {
      const canvas = document.getElementById('canvas');
      if (!canvas) return;
      
      const cr = canvas.getBoundingClientRect();
      const nx = Math.max(0, (me.clientX - cr.left - offsetX) / this.state.zoom);
      const ny = Math.max(0, (me.clientY - cr.top - offsetY) / this.state.zoom);
      
      element.x = Math.round(nx);
      element.y = Math.round(ny);
      
      div.style.left = element.x + 'px';
      div.style.top = element.y + 'px';
    };
    
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      this.saveToHistory();
    };
    
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  },

  // ===== PROPERTIES PANEL =====
  showPropertiesPanel(element) {
    const container = document.getElementById('propertiesContainer');
    if (!container) return;
    
    const propsEmpty = document.getElementById('propsEmpty');
    if (propsEmpty) propsEmpty.style.display = 'none';
    
    const oldPanel = container.querySelector('.props-panel');
    if (oldPanel) oldPanel.remove();
    
    const panel = document.createElement('div');
    panel.className = 'props-panel';
    
    panel.innerHTML = `
      <div class="section-label" style="margin-bottom:12px">
        <i class="fas fa-info-circle"></i> ${element.type.toUpperCase()} elementi
      </div>
      <div class="prop-group">
        <label>X pozitsiya</label>
        <input type="number" class="prop-input" data-prop="x" value="${Math.round(element.x)}">
      </div>
      <div class="prop-group">
        <label>Y pozitsiya</label>
        <input type="number" class="prop-input" data-prop="y" value="${Math.round(element.y)}">
      </div>
      <div class="prop-group">
        <label>Kenglik</label>
        <input type="number" class="prop-input" data-prop="w" value="${Math.round(element.w)}">
      </div>
      <div class="prop-group">
        <label>Balandlik</label>
        <input type="number" class="prop-input" data-prop="h" value="${Math.round(element.h)}">
      </div>
      <div class="prop-group">
        <label>Qatlam (z-index)</label>
        <input type="number" class="prop-input" data-prop="zIndex" value="${element.zIndex || 1}">
      </div>
      <div style="margin-top:20px; border-top:1px solid var(--border); padding-top:16px; display:flex; gap:8px">
        <button class="btn-secondary" style="flex:1" onclick="WebCraftApp.duplicateSelected()">
          <i class="fas fa-copy"></i> Nusxa
        </button>
        <button class="btn-danger" style="flex:1" onclick="WebCraftApp.deleteSelected()">
          <i class="fas fa-trash"></i> O'chir
        </button>
      </div>
    `;
    
    container.appendChild(panel);
    
    // Add event listeners
    panel.querySelectorAll('[data-prop]').forEach(input => {
      input.addEventListener('change', (e) => {
        const prop = e.target.dataset.prop;
        const value = parseInt(e.target.value);
        this.updateElementProp(element.id, prop, value);
      });
    });
  },

  updateElementProp(id, prop, value) {
    const element = this.state.elements.find(e => e.id === id);
    if (!element) return;
    
    element[prop] = value;
    
    const div = document.getElementById(id);
    if (div) {
      if (prop === 'x') div.style.left = value + 'px';
      if (prop === 'y') div.style.top = value + 'px';
      if (prop === 'w') div.style.width = value + 'px';
      if (prop === 'h') div.style.height = value + 'px';
      if (prop === 'zIndex') div.style.zIndex = value;
    }
    
    this.saveToHistory();
  },


  // ===== DELETE / DUPLICATE =====
  deleteSelected() {
    if (!this.state.selected) return;
    
    const div = document.getElementById(this.state.selected);
    if (div) div.remove();
    
    this.state.elements = this.state.elements.filter(e => e.id !== this.state.selected);
    this.state.selected = null;
    
    this.checkEmptyCanvas();
    this.saveToHistory();
    
    if (typeof showToast === 'function') {
      showToast("Element o'chirildi", 'info');
    }
    
    this.hideContextMenu();
    this.deselectAll();
  },

  duplicateSelected() {
    if (!this.state.selected) return;
    
    const element = this.state.elements.find(e => e.id === this.state.selected);
    if (!element) return;
    
    this.addElement(element.type, element.x + 20, element.y + 20, element.w, element.h);
    this.hideContextMenu();
  },

  // ===== ZOOM =====
  zoomIn() {
    this.setZoom(Math.min(this.state.zoom + 0.1, 3));
  },

  zoomOut() {
    this.setZoom(Math.max(this.state.zoom - 0.1, 0.25));
  },

  resetZoom() {
    this.setZoom(1);
  },

  setZoom(zoom) {
    this.state.zoom = Math.round(zoom * 10) / 10;
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.style.transform = `scale(${this.state.zoom})`;
    }
    const zoomLevel = document.getElementById('zoomLevel');
    if (zoomLevel) {
      zoomLevel.textContent = Math.round(this.state.zoom * 100) + '%';
    }
  },

  // ===== CANVAS SIZE =====
  changeCanvasSize(width) {
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.style.width = width + 'px';
    }
  },

  // ===== GRID =====
  toggleGrid() {
    this.state.gridEnabled = !this.state.gridEnabled;
    const canvas = document.getElementById('canvas');
    const gridBtn = document.getElementById('gridBtn');
    
    if (canvas) {
      canvas.classList.toggle('grid-enabled', this.state.gridEnabled);
    }
    if (gridBtn) {
      gridBtn.classList.toggle('active', this.state.gridEnabled);
    }
  },

  // ===== TOOL =====
  setTool(tool) {
    this.state.tool = tool;
    document.querySelectorAll('[data-tool]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tool === tool);
    });
    
    const wrapper = document.getElementById('canvasWrapper');
    if (wrapper) {
      wrapper.style.cursor = tool === 'hand' ? 'grab' : 'default';
    }
  },


  // ===== HISTORY (UNDO/REDO) =====
  saveToHistory() {
    const snapshot = JSON.stringify(this.state.elements.map(e => ({ ...e })));
    this.state.history = this.state.history.slice(0, this.state.historyIndex + 1);
    this.state.history.push(snapshot);
    this.state.historyIndex = this.state.history.length - 1;
    this.saveToLocalStorage();
  },

  undo() {
    if (this.state.historyIndex <= 0) {
      if (typeof showToast === 'function') {
        showToast("Orqaga qaytish mumkin emas", 'info');
      }
      return;
    }
    this.state.historyIndex--;
    this.restoreFromSnapshot(JSON.parse(this.state.history[this.state.historyIndex]));
  },

  redo() {
    if (this.state.historyIndex >= this.state.history.length - 1) {
      if (typeof showToast === 'function') {
        showToast("Oldinga qaytish mumkin emas", 'info');
      }
      return;
    }
    this.state.historyIndex++;
    this.restoreFromSnapshot(JSON.parse(this.state.history[this.state.historyIndex]));
  },

  restoreFromSnapshot(elements) {
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.querySelectorAll('.canvas-element').forEach(e => e.remove());
    }
    
    this.state.elements = elements;
    this.state.elementCounter = elements.length;
    elements.forEach(el => this.renderElement(el));
    this.checkEmptyCanvas();
  },

  // ===== CHECK EMPTY CANVAS =====
  checkEmptyCanvas() {
    const hint = document.getElementById('canvasEmptyHint');
    if (hint) {
      hint.style.display = this.state.elements.length === 0 ? 'flex' : 'none';
    }
  },

  // ===== CONTEXT MENU =====
  showContextMenu(x, y) {
    const menu = document.getElementById('contextMenu');
    if (menu) {
      menu.style.display = 'block';
      menu.style.left = x + 'px';
      menu.style.top = y + 'px';
    }
  },

  hideContextMenu() {
    const menu = document.getElementById('contextMenu');
    if (menu) {
      menu.style.display = 'none';
    }
  },


  // ===== TERMINAL =====
  toggleTerminal() {
    const panel = document.getElementById('terminalPanel');
    if (panel) {
      panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    }
  },

  // ===== VIEW SWITCHING =====
  switchView(view) {
    // Hide all overlays
    document.querySelectorAll('.view-overlay').forEach(v => v.style.display = 'none');
    
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === view);
    });
    
    // Show selected view
    if (view === 'code') {
      const codeView = document.getElementById('codeView');
      if (codeView) {
        codeView.style.display = 'flex';
        this.updateCodeEditor();
      }
    } else if (view === 'preview') {
      const previewView = document.getElementById('previewView');
      if (previewView) {
        previewView.style.display = 'flex';
        this.updatePreview();
      }
    } else if (view === 'data') {
      const dataView = document.getElementById('dataView');
      if (dataView) dataView.style.display = 'flex';
    } else if (view === 'pages') {
      const pagesView = document.getElementById('pagesView');
      if (pagesView) {
        pagesView.style.display = 'flex';
        this.loadPagesView();
      }
    }
  },

  closeOverlay(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (overlay) overlay.style.display = 'none';
    
    // Reset active nav button to design
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.view === 'design');
    });
  },

  updateCodeEditor() {
    const htmlEditor = document.getElementById('htmlEditor');
    if (htmlEditor) {
      htmlEditor.value = this.generateHTML();
    }
  },

  updatePreview() {
    const iframe = document.getElementById('previewFrame');
    if (iframe) {
      iframe.srcdoc = this.generateHTML();
    }
  },

  generateHTML() {
    const canvas = document.getElementById('canvas');
    if (!canvas) return '';
    
    const canvasHTML = canvas.innerHTML
      .replace(/<div class="canvas-empty-hint"[^>]*>[\s\S]*?<\/div>/g, '')
      .replace(/class="canvas-element[^"]*"/g, 'style="position:absolute"')
      .replace(/class="resize-handle[^"]*"/g, 'style="display:none"');
    
    return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${this.state.projectName}</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:Arial,sans-serif; background:#fff; min-height:100vh; position:relative; }
  </style>
</head>
<body style="position:relative;width:1280px;min-height:720px">
${canvasHTML}
</body>
</html>`;
  },


  // ===== PAGES (YANGI FUNKSIYA) =====
  loadPagesView() {
    const pagesList = document.getElementById('pagesList');
    if (!pagesList) return;
    
    let html = '';
    this.state.pages.forEach(page => {
      html += `<div class="page-item ${page.id === this.state.currentPage ? 'active' : ''}" 
        data-page-id="${page.id}">
        <i class="fas fa-file-alt"></i>
        <span>${page.name}</span>
      </div>`;
    });
    
    pagesList.innerHTML = html;
    
    // Add click listeners
    pagesList.querySelectorAll('.page-item').forEach(item => {
      item.addEventListener('click', () => {
        this.switchPage(item.dataset.pageId);
      });
    });
  },

  switchPage(pageId) {
    // Save current page elements
    const currentPage = this.state.pages.find(p => p.id === this.state.currentPage);
    if (currentPage) {
      currentPage.elements = [...this.state.elements];
    }
    
    // Load new page
    this.state.currentPage = pageId;
    const newPage = this.state.pages.find(p => p.id === pageId);
    if (newPage) {
      this.state.elements = [...newPage.elements];
      
      // Clear and re-render canvas
      const canvas = document.getElementById('canvas');
      if (canvas) {
        canvas.querySelectorAll('.canvas-element').forEach(e => e.remove());
      }
      
      this.state.elements.forEach(el => this.renderElement(el));
      this.checkEmptyCanvas();
      
      // Update page name display
      const currentPageName = document.getElementById('currentPageName');
      if (currentPageName) {
        currentPageName.textContent = newPage.name;
      }
    }
    
    this.loadPagesView();
  },

  // ===== MODALS =====
  openExportModal() {
    const modal = document.getElementById('exportModal');
    if (modal) modal.style.display = 'flex';
  },

  openApiSettings() {
    const modal = document.getElementById('apiModal');
    if (modal) modal.style.display = 'flex';
  },

  showUserMenu() {
    const modal = document.getElementById('userMenuModal');
    if (modal) modal.style.display = 'flex';
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = 'none';
  },


  // ===== PROJECT MANAGEMENT =====
  newProject() {
    if (this.state.elements.length > 0) {
      if (!confirm("Hozirgi loyihani o'chirib yangi boshlaysizmi?")) return;
    }
    
    this.state.projectName = 'Mening Loyiham';
    this.state.elements = [];
    this.state.pages = [{ id: 'page-1', name: 'Asosiy sahifa', elements: [] }];
    this.state.currentPage = 'page-1';
    this.state.selected = null;
    this.state.elementCounter = 0;
    this.state.history = [];
    this.state.historyIndex = -1;
    
    const canvas = document.getElementById('canvas');
    if (canvas) {
      canvas.querySelectorAll('.canvas-element').forEach(e => e.remove());
    }
    
    const projectNameInput = document.getElementById('projectName');
    if (projectNameInput) {
      projectNameInput.value = this.state.projectName;
    }
    
    this.checkEmptyCanvas();
    
    if (typeof showToast === 'function') {
      showToast("Yangi loyiha boshlandi", 'info');
    }
  },

  saveProject() {
    this.saveToLocalStorage();
    if (typeof showToast === 'function') {
      showToast("Loyiha saqlandi ✓", 'success');
    }
  },

  publishProject() {
    this.updatePreview();
    if (typeof showToast === 'function') {
      showToast("Ko'rinish rejimi ochildi!", 'success');
    }
    this.switchView('preview');
  },

  updateProjectName(name) {
    this.state.projectName = name;
    const terminalProjectName = document.getElementById('terminalProjectName');
    if (terminalProjectName) {
      terminalProjectName.textContent = name;
    }
    this.saveToLocalStorage();
  },

  // ===== STORAGE =====
  saveToLocalStorage() {
    try {
      const data = {
        name: this.state.projectName,
        currentPage: this.state.currentPage,
        pages: this.state.pages,
        elements: this.state.elements,
        zoom: this.state.zoom,
        gridEnabled: this.state.gridEnabled,
      };
      localStorage.setItem('wcp_project', JSON.stringify(data));
    } catch (e) {
      console.error('Save error:', e);
    }
  },

  loadProject() {
    try {
      const saved = localStorage.getItem('wcp_project');
      if (!saved) return;
      
      const data = JSON.parse(saved);
      this.state.projectName = data.name || 'Mening Loyiham';
      this.state.pages = data.pages || [{ id: 'page-1', name: 'Asosiy sahifa', elements: [] }];
      this.state.currentPage = data.currentPage || 'page-1';
      this.state.zoom = data.zoom || 1;
      this.state.gridEnabled = data.gridEnabled || false;
      
      // Load current page elements
      const currentPage = this.state.pages.find(p => p.id === this.state.currentPage);
      if (currentPage) {
        this.state.elements = currentPage.elements || [];
      }
      
      // Update UI
      const projectNameInput = document.getElementById('projectName');
      if (projectNameInput) {
        projectNameInput.value = this.state.projectName;
      }
      
      if (this.state.elements.length > 0) {
        this.state.elements.forEach(el => this.renderElement(el));
        this.state.elementCounter = this.state.elements.length;
      }
      
      this.checkEmptyCanvas();
    } catch (e) {
      console.error('Load error:', e);
    }
  },


  // ===== KEYBOARD SHORTCUTS =====
  handleKeyboard(e) {
    // Ignore if typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    
    if (e.ctrlKey || e.metaKey) {
      if (e.key === 's') {
        e.preventDefault();
        this.saveProject();
      } else if (e.key === 'z') {
        e.preventDefault();
        this.undo();
      } else if (e.key === 'y') {
        e.preventDefault();
        this.redo();
      } else if (e.key === 'd') {
        e.preventDefault();
        this.duplicateSelected();
      }
    } else {
      if (e.key === 'Delete') {
        this.deleteSelected();
      } else if (e.key === 'Escape') {
        this.deselectAll();
      }
    }
  }
};

// ===== EXPORT FOR GLOBAL ACCESS =====
window.WebCraftApp = WebCraftApp;

// ===== AUTO INIT ON DOM READY =====
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => WebCraftApp.init());
} else {
  WebCraftApp.init();
}
