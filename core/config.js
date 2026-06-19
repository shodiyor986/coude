/* ============================================
   WebCraft Pro — core/config.js
   ============================================
   BU FAYL VAZIFASI:
   1. Global konfiguratsiya sozlamalari
   2. API endpoint URLs
   3. Default sozlamalar
   4. Feature flags
   ============================================ */

const AppConfig = {
  // App info
  name: 'WebCraft Pro',
  version: '2.0.0',
  author: 'WebCraft Team',
  
  // Canvas defaults
  canvas: {
    defaultWidth: 1280,
    defaultHeight: 720,
    minWidth: 320,
    maxWidth: 1920,
    gridSize: 20,
    snapToGrid: false,
  },
  
  // Zoom settings
  zoom: {
    default: 1,
    min: 0.25,
    max: 3,
    step: 0.1,
  },
  
  // Panel settings
  panels: {
    leftWidth: 280,
    rightWidth: 280,
    collapsible: true,
  },
  
  // History settings
  history: {
    maxSteps: 50,
    saveInterval: 1000, // ms
  },
  
  // Toast settings
  toast: {
    defaultDuration: 3000, // ms
    maxToasts: 5,
    position: 'bottom-right',
  },
  
  // LocalStorage keys
  storage: {
    projectKey: 'wcp_project',
    settingsKey: 'wcp_settings',
    imgbbKey: 'wcp_imgbb',
    openaiKey: 'wcp_openai',
    sheetdbKey: 'wcp_sheetdb',
  },
  
  // API endpoints (placeholder URLs)
  api: {
    sheetdb: {
      baseUrl: 'https://sheetdb.io/api/v1/',
      timeout: 10000,
    },
    imgbb: {
      baseUrl: 'https://api.imgbb.com/1/',
      timeout: 30000,
    },
    openai: {
      baseUrl: 'https://api.openai.com/v1/',
      model: 'gpt-3.5-turbo',
      timeout: 30000,
    },
    googleMaps: {
      baseUrl: 'https://maps.googleapis.com/maps/api/',
    }
  },
  
  // Feature flags
  features: {
    multiPage: true,
    aiChat: true,
    dataIntegration: true,
    terminal: true,
    animations: true,
    export: true,
    templates: false, // Coming soon
    collaboration: false, // Coming soon
  },
  
  // Element defaults
  elements: {
    defaultZIndex: 1,
    minWidth: 40,
    minHeight: 30,
    snapThreshold: 5,
  },
  
  // Keyboard shortcuts
  shortcuts: {
    save: 'Ctrl+S',
    undo: 'Ctrl+Z',
    redo: 'Ctrl+Y',
    duplicate: 'Ctrl+D',
    delete: 'Delete',
    deselect: 'Escape',
    terminal: 'Ctrl+`',
  },
  
  // Responsive breakpoints
  breakpoints: {
    mobile: 480,
    tablet: 768,
    laptop: 1024,
    desktop: 1280,
  },
  
  // Animation presets
  animations: {
    fadeIn: {
      name: 'fadeIn',
      duration: '0.5s',
      timing: 'ease',
    },
    slideIn: {
      name: 'slideIn',
      duration: '0.5s',
      timing: 'ease',
    },
    bounce: {
      name: 'bounce',
      duration: '1s',
      timing: 'ease',
      iteration: 'infinite',
    },
    pulse: {
      name: 'pulse',
      duration: '1.5s',
      timing: 'ease',
      iteration: 'infinite',
    },
    spin: {
      name: 'spin',
      duration: '2s',
      timing: 'linear',
      iteration: 'infinite',
    },
  },
  
  // Default page template
  defaultPage: {
    id: 'page-1',
    name: 'Asosiy sahifa',
    elements: [],
  },
  
  // Export formats
  export: {
    html: {
      enabled: true,
      extension: '.html',
      mimeType: 'text/html',
    },
    json: {
      enabled: true,
      extension: '.json',
      mimeType: 'application/json',
    },
  },
  
  // Development mode
  dev: {
    debug: false,
    verbose: false,
    showGrid: false,
  },
};

// Freeze config to prevent modifications
Object.freeze(AppConfig);

// Export for global access
window.AppConfig = AppConfig;

console.log(`✓ ${AppConfig.name} v${AppConfig.version} Config loaded`);
