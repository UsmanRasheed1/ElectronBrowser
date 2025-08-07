// Renderer process script
// This file can be used for any client-side functionality

console.log('Electron Browser Renderer Process Started');

// You can add any client-side functionality here
// For example, handling keyboard shortcuts, custom UI interactions, etc.

// Example: Add keyboard shortcuts
document.addEventListener('keydown', (event) => {
  // F11 for fullscreen toggle
  if (event.key === 'F11') {
    // This would need to be handled through IPC to the main process
    console.log('F11 pressed - toggle fullscreen');
  }
  
  // Ctrl+R for refresh
  if (event.ctrlKey && event.key === 'r') {
    console.log('Ctrl+R pressed - refresh page');
  }
});

// Example: Handle page load events
window.addEventListener('load', () => {
  console.log('Page loaded successfully');
});

// Example: Handle page errors
window.addEventListener('error', (event) => {
  console.error('Page error:', event.error);
}); 