# Electron Browser

A simple Electron.js application that creates an embedded web browser that navigates to ChatGPT.com with a hidden URL bar.

## Features

- Embedded web browser using Electron
- Automatically navigates to Google.com on startup
- Hidden URL bar and browser UI elements
- Clean, distraction-free interface
- Cross-platform support (Windows, macOS, Linux)
- **Domain blocking system** - Blocks access to distracting websites
- **Temporary sessions** - No persistent data or cookies

## Installation

1. Make sure you have Node.js installed on your system
2. Clone or download this project
3. Open a terminal in the project directory
4. Install dependencies:

```bash
npm install
```

## Usage

### Development Mode

To run the application in development mode:

```bash
npm start
```

To run with developer tools open:

```bash
npm run dev
```

### Building for Distribution

To build the application for distribution:

```bash
npm run build
```

The built application will be available in the `dist` folder.

## Project Structure

- `main.js` - Main Electron process that creates the browser window
- `preload.js` - Preload script for security and UI customization
- `renderer.js` - Renderer process script for client-side functionality
- `index.html` - HTML template (used as fallback)
- `package.json` - Project configuration and dependencies
- `blocked-domains.js` - Configuration file for blocked domains

## Customization

### Changing the Target URL

To change the website that the browser loads, edit the `main.js` file and modify this line:

```javascript
mainWindow.loadURL('https://www.google.com/');
```

### Domain Blocking

The application includes a domain blocking system that prevents access to distracting websites. To customize the blocked domains:

1. **Edit `blocked-domains.js`** - Add or remove domains from the list
2. **Currently blocked domains include**:
   - Social media: Facebook, Instagram, Twitter, TikTok, Reddit, Discord
   - Entertainment: YouTube, Twitch, Netflix, Spotify
   - Shopping: Amazon, eBay
   - Development: GitHub, Stack Overflow

3. **To add a new blocked domain**:
   ```javascript
   // In blocked-domains.js, add to the array:
   'your-domain.com'
   ```

4. **To remove a blocked domain**:
   ```javascript
   // In blocked-domains.js, remove from the array:
   // 'github.com', // Comment out or delete this line
   ```

### Window Size

To change the window size, modify the `width` and `height` properties in `main.js`:

```javascript
mainWindow = new BrowserWindow({
  width: 1200,  // Change this
  height: 800,  // Change this
  // ... other options
});
```

### UI Customization

The preload script (`preload.js`) contains CSS that hides browser UI elements. You can modify this to show/hide different elements or add custom styling.

## Security Features

- Context isolation enabled
- Node integration disabled
- Remote module disabled
- Web security enabled
- New window creation prevented

## Troubleshooting

### Common Issues

1. **Application won't start**: Make sure all dependencies are installed with `npm install`
2. **Website not loading**: Check your internet connection and the target URL
3. **Permission errors**: Make sure you have the necessary permissions to run the application
4. **UI elements not loading properly**: This can be caused by several factors:
   - The website's Content Security Policy (CSP) blocking CSS injection
   - The preload script interfering with the website's JavaScript
   - The website using dynamic content loading that conflicts with our CSS

### Solutions for UI Issues

1. **Try the minimal preload script**: If you're experiencing UI issues, you can switch to the minimal preload script by changing the preload path in `main.js`:
   ```javascript
   preload: path.join(__dirname, 'preload-minimal.js')
   ```

2. **Disable CSS injection temporarily**: Comment out the CSS injection in `preload.js` to test if the website loads properly without it.

3. **Check the console**: Use `npm run dev` to open developer tools and check for any error messages in the console.

4. **Test with a different website**: Try changing the URL to a simple website like `https://example.com` to see if the issue is specific to the target website.

### Development

- Use `npm run dev` to open developer tools for debugging
- Check the console for any error messages
- The application logs are available in the developer tools console
- The updated preload script includes better error handling and logging

## License

MIT License - feel free to modify and distribute as needed. 