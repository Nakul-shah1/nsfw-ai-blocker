# NSFW AI Blocker - Setup Guide

## Prerequisites

- Node.js 14+ and npm
- Google Chrome 90+ or Microsoft Edge Canary
- Git (optional, for cloning)

## Installation Steps

### 1. Clone Repository

```bash
git clone https://github.com/Nakul-shah1/nsfw-ai-blocker.git
cd nsfw-ai-blocker
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Load Extension in Chrome

#### Option A: Developer Mode (Recommended for Testing)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the project root directory
5. The extension should appear in your extensions list

#### Option B: Using web-ext

```bash
npx web-ext run --source-dir . --target chromium
```

This automatically:
- Loads the extension
- Opens a new Chrome instance
- Auto-reloads on file changes
- Enables remote debugging

### 4. Verify Installation

1. Click the extension icon in Chrome toolbar
2. You should see the NSFW Blocker popup
3. Visit a site with images to test

## Development

### File Watching

Use `web-ext` for automatic reload during development:

```bash
npm run dev
```

### Code Structure

- `manifest.json` - Extension configuration
- `src/background/` - Service worker (global state)
- `src/content/` - Content script (page filtering)
- `src/popup/` - Quick access popup UI
- `src/options/` - Settings dashboard
- `src/ml/` - ML model integration

### Making Changes

1. Edit files in `src/` directories
2. With `web-ext`, changes auto-reload
3. Without `web-ext`, reload the extension:
   - Go to `chrome://extensions/`
   - Click the refresh icon on the extension

## Building for Release

### Create Distribution Package

```bash
npm run build
```

Output will be in `dist/` directory:
- `nsfw-ai-blocker-<version>.zip` - Chrome Web Store format

### Manual Build

```bash
zip -r extension.zip \
  manifest.json \
  src/ \
  images/ \
  -x "src/**/*.map" "src/**/*.test.js"
```

## Configuration

### Default Settings

Located in `src/background/background.js`:

```javascript
const defaults = {
  sensitivity: 0.6,      // 0.1 - 0.99
  blockAction: 'blur',   // 'blur' or 'remove'
  enabled: true,
  useWebGPU: true,
  whitelistDomains: [],
  keywordBlocklist: [],
  passwordProtected: false
};
```

### Environment Variables

Create `.env` file (optional):

```
REACT_APP_LOG_LEVEL=debug
REACT_APP_API_URL=http://localhost:3000
```

## Debugging

### View Extension Logs

1. Open `chrome://extensions/`
2. Find NSFW Blocker, click **Details**
3. Scroll down and click **Inspect views** → **service_worker.js**
4. Open DevTools (F12)
5. Check Console tab for logs

### Inspect Content Script

1. Open any webpage
2. Right-click → **Inspect** (or F12)
3. Go to **Sources** tab
4. Find `content.js` in the file tree
5. Set breakpoints and debug

### Monitor Storage

In DevTools Console:

```javascript
// View all settings
chrome.storage.sync.get(null, (data) => console.log(data));

// View specific setting
chrome.storage.sync.get(['sensitivity'], (data) => console.log(data));

// Clear all data
chrome.storage.sync.clear();
```

## Testing

### Manual Testing Checklist

- [ ] Extension loads without errors
- [ ] Popup opens when clicking icon
- [ ] Settings page loads correctly
- [ ] Image blocking works (enable, visit site, check blocking)
- [ ] Video frame extraction works
- [ ] Sensitivity slider affects detection
- [ ] Whitelist functionality works
- [ ] Keyword blocking works
- [ ] Password protection works
- [ ] GPU acceleration toggle works

### Test Sites (Use responsibly)

For testing, use:
- Lorem Picsum (placeholder images)
- Unsplash (clean images)
- GitHub (code hosting)

## Performance Optimization

### Tips for Better Performance

1. **Increase Sensitivity Threshold**: Higher value = fewer classifications
2. **Whitelist Memory-Heavy Sites**: Reduces processing
3. **Enable GPU Acceleration**: If device supports WebGPU
4. **Limit Keyword Blocklist**: Each keyword adds overhead

### Profiling

```javascript
// In content script
console.time('Image Processing');
// ... processing code ...
console.timeEnd('Image Processing');
```

## WebGPU Setup

### Check WebGPU Support

```javascript
if (navigator.gpu) {
  console.log('WebGPU supported');
  const adapter = await navigator.gpu.requestAdapter();
  console.log('GPU:', adapter?.name);
} else {
  console.log('WebGPU not supported');
}
```

### Enable WebGPU (if needed)

**Chrome**: `chrome://flags/` → Search "WebGPU" → Enable
**Edge**: `edge://flags/` → Search "WebGPU" → Enable

## Troubleshooting

### Extension Not Loading

**Error**: "Could not load manifest"
- Check `manifest.json` for JSON syntax errors
- Ensure all referenced files exist

**Solution**: Validate JSON:
```bash
npm install -g jsonlint
jsonlint manifest.json
```

### Content Script Not Running

**Problem**: Images still showing NSFW content
- Check if domain is whitelisted
- Verify extension is enabled
- Check content script permissions in `manifest.json`

**Debug**:
```javascript
// In DevTools Console on any page
chrome.runtime.sendMessage({action: 'checkEnabled'}, r => console.log(r));
```

### High Memory Usage

**Problem**: Browser slows down after enabling extension

**Solutions**:
1. Reduce sensitivity (fewer classifications)
2. Whitelist resource-heavy sites (imgur, reddit, etc.)
3. Disable GPU acceleration
4. Clear extension storage: Settings → Security → Clear Data

### WebGPU Not Activating

**Problem**: GPU acceleration not enabled despite WebGPU support

**Debug**:
```javascript
// In content script
console.log('WebGPU available:', !!navigator.gpu);
console.log('Settings:', await chrome.storage.sync.get(['useWebGPU']));
```

## Distribution

### Chrome Web Store Submission

1. Create developer account at [Chrome Web Store](https://chrome.google.com/webstore/devconsole)
2. Upload ZIP file
3. Fill in store listing details
4. Submit for review (~24-48 hours)

### GitHub Release

```bash
git tag v1.0.0
git push origin v1.0.0
# Go to GitHub Releases, create from tag
# Upload extension.zip
```

## Advanced Configuration

### Custom Model Loading

To use a different ML model, modify `src/content/content.js`:

```javascript
// Replace nsfwjs loading
const script = document.createElement('script');
script.src = 'https://path-to-your-model.js';
script.onload = async () => {
  this.model = await YourModel.load();
};
```

### Custom Icons

Replace files in `images/` directory:
- `icon-16.png` (16x16px)
- `icon-48.png` (48x48px)
- `icon-128.png` (128x128px)

## Support

- Documentation: [README.md](README.md)
- Issues: [GitHub Issues](https://github.com/Nakul-shah1/nsfw-ai-blocker/issues)
- Discussions: [GitHub Discussions](https://github.com/Nakul-shah1/nsfw-ai-blocker/discussions)

---

**Need help?** Open an issue on GitHub or check the main README.md
