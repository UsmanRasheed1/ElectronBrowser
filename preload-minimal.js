const { contextBridge } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Add any APIs you want to expose to the renderer process here
});

// Minimal CSS injection that only hides essential browser UI
function injectMinimalCSS() {
  try {
    const style = document.createElement('style');
    style.id = 'electron-browser-minimal-styles';
    style.textContent = `
      /* Only hide the most essential browser UI elements */
      #urlbar, #urlbar-container, .urlbar-input-container,
      .toolbar, .toolbar-primary, .toolbar-secondary,
      .browser-toolbar, .nav-bar {
        display: none !important;
      }
      
      /* Ensure the page takes full height */
      html, body {
        height: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }
    `;
    
    // Remove any existing styles to avoid conflicts
    const existingStyle = document.getElementById('electron-browser-minimal-styles');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    document.head.appendChild(style);
    console.log('Minimal CSS injected successfully');
  } catch (error) {
    console.error('Error injecting minimal CSS:', error);
  }
}

// Inject CSS when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(injectMinimalCSS, 500);
});

// Also inject CSS when the page is fully loaded
window.addEventListener('load', () => {
  setTimeout(injectMinimalCSS, 1000);
}); 