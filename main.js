const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { isBlocked } = require('./blocked-domains');

// Keep a global reference of the window object
let mainWindow;

function createWindow() {
  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      webSecurity: true,
      preload: path.join(__dirname, 'preload.js'),
      // Allow the preload script to run in all contexts
      sandbox: false,
      // Use a temporary session - no persistent data
      partition: 'temp'
    },
    // Hide the menu bar to make it look more like a dedicated browser
    autoHideMenuBar: true,
    // Optional: Set window icon
    // icon: path.join(__dirname, 'assets/icon.png'),
    show: false // Don't show until ready
  });

  // Load the target website
  mainWindow.loadURL('https://www.google.com/');

  // Show window when ready to prevent visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Handle page load errors
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('Page failed to load:', errorCode, errorDescription, validatedURL);
  });

  // Handle page load success
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Page loaded successfully');
  });

  // Handle console messages from the renderer process
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    console.log('Renderer Console:', message);
  });

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Optional: Open DevTools in development
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools();
  }
}

// This method will be called when Electron has finished initialization
app.whenReady().then(createWindow);

// Quit when all windows are closed
app.on('window-all-closed', () => {
  // On macOS it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});



// Security: Block navigation to blocked domains and prevent new window creation
app.on('web-contents-created', (event, contents) => {
  // Block navigation to blocked domains
  contents.on('will-navigate', (event, navigationUrl) => {
    if (isBlocked(navigationUrl)) {
      console.log('Blocked navigation to:', navigationUrl);
      event.preventDefault();
      // Optionally show a message to the user
      contents.executeJavaScript(`
        alert('Access to ${new URL(navigationUrl).hostname} is blocked in this application.');
      `);
    }
  });

  // Block new window creation
  contents.on('new-window', (event, navigationUrl) => {
    if (isBlocked(navigationUrl)) {
      console.log('Blocked new window to:', navigationUrl);
      event.preventDefault();
    } else {
      // Allow non-blocked URLs in the same window
      event.preventDefault();
      contents.loadURL(navigationUrl);
    }
  });

  // Block form submissions to blocked domains
  contents.on('will-navigate', (event, navigationUrl) => {
    if (isBlocked(navigationUrl)) {
      console.log('Blocked form submission to:', navigationUrl);
      event.preventDefault();
    }
  });
});

// Set application menu to null to hide the menu bar completely
Menu.setApplicationMenu(null); 