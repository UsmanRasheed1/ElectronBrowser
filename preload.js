const { contextBridge } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Add any APIs you want to expose to the renderer process here
});

// Function to inject CSS with better timing and error handling
function injectCSS() {
  try {
    // Wait a bit longer for the page to fully load
    setTimeout(() => {
      const style = document.createElement('style');
      style.id = 'electron-browser-styles';
      style.textContent = `
        /* Only hide browser-specific UI elements, not website content */
        #urlbar, #urlbar-container, .urlbar-input-container,
        .toolbar, .toolbar-primary, .toolbar-secondary,
        .browser-toolbar, .nav-bar, .titlebar-buttonbox-container,
        .titlebar-placeholder, .titlebar-spacer,
        .tabbrowser-tabs, .tab-background, .tab-line,
        .tabbrowser-tab, .tab-content, .tab-label,
        .tab-icon-image, .tab-icon-sound, .tab-icon-overlay,
        .tab-close-button, .tab-close-icon,
        .tabbrowser-arrowscrollbox, .scrollbutton-up, .scrollbutton-down,
        .tab-drop-indicator, .tab-drop-indicator-bar,
        .tabbrowser-tab[selected="true"] .tab-background,
        .tabbrowser-tab[selected="true"] .tab-line,
        .tabbrowser-tab[selected="true"] .tab-label,
        .tabbrowser-tab[selected="true"] .tab-icon-image,
        .tabbrowser-tab[selected="true"] .tab-icon-sound,
        .tabbrowser-tab[selected="true"] .tab-icon-overlay,
        .tabbrowser-tab[selected="true"] .tab-close-button,
        .tabbrowser-tab[selected="true"] .tab-close-icon,
        .tabbrowser-tab[selected="true"] .tab-drop-indicator,
        .tabbrowser-tab[selected="true"] .tab-drop-indicator-bar {
          display: none !important;
        }
        
        /* Ensure the page takes full height */
        html, body {
          height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          overflow: hidden !important;
        }
        
        /* Make sure the main content area is visible */
        body > *:not(script):not(style) {
          height: 100vh !important;
          width: 100vw !important;
        }
      `;
      
      // Remove any existing styles to avoid conflicts
      const existingStyle = document.getElementById('electron-browser-styles');
      if (existingStyle) {
        existingStyle.remove();
      }
      
      document.head.appendChild(style);
      console.log('Electron Browser CSS injected successfully');
    }, 1000); // Wait 1 second for page to load
  } catch (error) {
    console.error('Error injecting CSS:', error);
  }
}

// Inject CSS when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(injectCSS, 1000);
});

// Also inject CSS when the page is fully loaded
window.addEventListener('load', () => {
  setTimeout(injectCSS, 2000);
}); 