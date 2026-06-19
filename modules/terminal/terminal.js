/* ============================================
   WebCraft Pro — modules/terminal/terminal.js
   ============================================
   BU FAYL VAZIFASI:
   1. Terminal panelni boshqarish
   2. Buyruqlarni ishga tushirish
   3. Terminal output ko'rsatish
   ============================================ */

const TerminalModule = {
  panel: null,
  body: null,
  input: null,
  history: [],
  historyIndex: -1,
  
  commands: {
    help: 'Mavjud buyruqlar: help, clear, list, count, zoom, export, version',
    clear: null, // Special case
    version: 'WebCraft Pro v2.0',
  },
  
  init() {
    this.panel = document.getElementById('terminalPanel');
    this.body = document.getElementById('terminalBody');
    this.input = document.getElementById('terminalInput');
    
    if (!this.panel || !this.body || !this.input) {
      console.error('Terminal elements not found');
      return;
    }
    
    this.setupEvents();
    console.log('✓ Terminal module initialized');
  },
  
  setupEvents() {
    // Enter key to execute
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this.execute();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.historyUp();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.historyDown();
      }
    });
    
    // Close button
    document.getElementById('closeTerminal')?.addEventListener('click', () => {
      this.hide();
    });
  },
  
  show() {
    if (this.panel) {
      this.panel.style.display = 'flex';
    }
  },
  
  hide() {
    if (this.panel) {
      this.panel.style.display = 'none';
    }
  },
  
  toggle() {
    if (this.panel) {
      if (this.panel.style.display === 'none') {
        this.show();
      } else {
        this.hide();
      }
    }
  },
  
  execute() {
    const command = this.input.value.trim();
    if (!command) return;
    
    // Add to history
    this.history.push(command);
    this.historyIndex = this.history.length;
    
    // Show command
    this.addLine(`$ ${command}`, 'terminal-command');
    
    // Clear input
    this.input.value = '';
    
    // Execute command
    this.runCommand(command);
    
    // Scroll to bottom
    this.body.scrollTop = this.body.scrollHeight;
  },


  runCommand(command) {
    const [cmd, ...args] = command.split(' ');
    
    switch(cmd.toLowerCase()) {
      case 'help':
        this.addLine(this.commands.help, 'terminal-info');
        break;
        
      case 'clear':
        this.clear();
        break;
        
      case 'list':
        if (window.WebCraftApp) {
          const types = window.WebCraftApp.state.elements.map(e => e.type).join(', ');
          this.addLine(`Elementlar: ${types || "Yo'q"}`, 'terminal-success');
        }
        break;
        
      case 'count':
        if (window.WebCraftApp) {
          const count = window.WebCraftApp.state.elements.length;
          this.addLine(`Elementlar soni: ${count}`, 'terminal-info');
        }
        break;
        
      case 'zoom':
        if (window.WebCraftApp) {
          const zoom = Math.round(window.WebCraftApp.state.zoom * 100);
          this.addLine(`Zoom: ${zoom}%`, 'terminal-info');
        }
        break;
        
      case 'export':
        this.addLine('Export funksiyasi ishga tushmoqda...', 'terminal-success');
        if (window.WebCraftApp) {
          window.WebCraftApp.openExportModal();
        }
        break;
        
      case 'version':
        this.addLine(this.commands.version, 'terminal-info');
        break;
        
      default:
        this.addLine(`Noma'lum buyruq: ${cmd}. "help" ni kiriting`, 'terminal-error');
    }
  },
  
  addLine(text, className = '') {
    const line = document.createElement('div');
    line.className = `terminal-line ${className}`;
    line.textContent = text;
    
    // Insert before input line
    const inputLine = this.body.querySelector('.terminal-input-line');
    if (inputLine) {
      this.body.insertBefore(line, inputLine);
    } else {
      this.body.appendChild(line);
    }
  },
  
  clear() {
    const lines = this.body.querySelectorAll('.terminal-line:not(.terminal-input-line)');
    lines.forEach(line => line.remove());
  },
  
  historyUp() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.input.value = this.history[this.historyIndex];
    }
  },
  
  historyDown() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.input.value = this.history[this.historyIndex];
    } else {
      this.historyIndex = this.history.length;
      this.input.value = '';
    }
  },
  
  log(message, type = 'info') {
    this.addLine(message, `terminal-${type}`);
    this.body.scrollTop = this.body.scrollHeight;
  }
};

// Auto-initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => TerminalModule.init());
} else {
  TerminalModule.init();
}

// Export for global access
window.TerminalModule = TerminalModule;
