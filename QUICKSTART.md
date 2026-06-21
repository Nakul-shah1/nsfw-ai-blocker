# Quick Start Guide

Get the NSFW AI Blocker extension up and running in 5 minutes!

## 1️⃣ Installation (2 minutes)

### Quick Method: Load Unpacked

```bash
# 1. Clone the repository
git clone https://github.com/Nakul-shah1/nsfw-ai-blocker.git
cd nsfw-ai-blocker

# 2. Open Chrome and go to:
chrome://extensions/

# 3. Enable "Developer mode" (top-right toggle)

# 4. Click "Load unpacked"

# 5. Select the nsfw-ai-blocker folder

# ✅ Extension is now loaded!
```

### Alternative: Using web-ext

```bash
# Install dependencies
npm install

# Run development server (auto-reload)
npm run dev
```

## 2️⃣ First Setup (1 minute)

1. **Click the extension icon** (🚫) in your toolbar
2. **Click "Settings"** button
3. Adjust these basic options:
   - **Sensitivity**: Keep at Medium (default)
   - **Block Action**: Choose Blur (default) or Remove
4. **Save** - Settings are automatically saved!

## 3️⃣ Test It Out (2 minutes)

### Test Websites
These sites are safe for testing:
- [Lorem Picsum](https://picsum.photos) - Placeholder images
- [Unsplash](https://unsplash.com) - Open images
- [Pexels](https://www.pexels.com) - Stock photos

### Verify Blocking
1. Visit one of the test sites
2. Look for images that should be blurred/removed
3. Open DevTools (F12) → Console
4. You should see logs like: `[NSFW Blocker] Processing image...`

## 4️⃣ Configuration Walkthrough

### General Settings ⚙️
| Setting | Options | Use Case |
|---------|---------|----------|
| **Enable/Disable** | On/Off | Quick toggle |
| **Block Action** | Blur / Remove | Personal preference |
| **GPU Acceleration** | On/Off | For old devices |

### Sensitivity Control 🎚️
| Level | Effect | Best For |
|-------|--------|----------|
| **Low (0.3)** | Catches obvious content | Conservative users |
| **Medium (0.6)** | Balanced (default) | Most users |
| **High (0.8)** | Catches borderline | Strict mode |

### Whitelist Domains ✓
Add trusted sites where you don't want filtering:
```
Example domains to whitelist:
- github.com (mostly code)
- medium.com (articles)
- stack overflow.com (technical)
```

### Keyword Blocking 🔍
Block entire sites by keywords in URL/title/content:
```
Examples:
- "adult" → Blocks sites with "adult" in URL
- "xxx" → Blocks xxx sites
- "dating" → Blocks dating sites
```

### Password Protection 🔐
Optional: Protect settings with a password
1. Go to Security tab
2. Enable "Password Protection"
3. Set a password (minimum 4 characters)
4. Confirm password
5. Users will need password to open settings

## 5️⃣ How to Use

### Daily Usage
- **Extension works automatically** - No user action needed
- Click the icon to see quick status
- Adjust sensitivity anytime

### Common Tasks

**Whitelist a domain:**
1. Click extension → Settings
2. Whitelist Domains tab
3. Enter domain (e.g., `example.com`)
4. Click "Add Domain"

**Block a site by keyword:**
1. Click extension → Settings
2. Keyword Blocking tab
3. Enter keyword
4. Click "Add Keyword"

**Change sensitivity:**
1. Click extension → Settings
2. Sensitivity tab
3. Drag slider or click preset
4. Changes apply immediately

**Enable password protection:**
1. Click extension → Settings
2. Security tab
3. Toggle "Enable Password Protection"
4. Set password
5. Click "Save Password"

## 🎮 Tips & Tricks

### Speed Up Processing
- Increase sensitivity (less processing needed)
- Enable WebGPU (if device supports it)
- Whitelist resource-heavy sites

### Better Detection
- Lower sensitivity (catches more content)
- Keep WebGPU enabled
- Have good image quality

### Save Bandwidth
- Enable "Remove" action (instead of blur)
- Whitelist video streaming sites
- Clear cache regularly

### Privacy
- All processing happens on your device
- No data is sent to servers
- Check "Settings → About" for details

## 🐛 Troubleshooting

### Extension not working?
```javascript
// Check in DevTools Console:
chrome.runtime.sendMessage({action: 'checkEnabled'}, r => console.log(r))
```

### Images still showing NSFW?
1. Check if sensitivity is too high (lower the value)
2. Verify extension is enabled (click icon)
3. Try refreshing the page
4. Check if domain is whitelisted

### High memory usage?
1. Try "Remove" action instead of "Blur"
2. Whitelist memory-heavy sites
3. Reduce sensitivity level
4. Disable GPU acceleration

### WebGPU not working?
1. Check Chrome version (90+)
2. Enable in `chrome://flags/` if needed
3. Update GPU drivers
4. Try clearing browser cache

## 📚 Need Help?

### Documentation
- **README.md** - Full feature overview
- **ARCHITECTURE.md** - Technical details
- **ML_GUIDE.md** - Machine learning info
- **SETUP.md** - Advanced setup

### Getting Support
- 🐛 [Report Issues](https://github.com/Nakul-shah1/nsfw-ai-blocker/issues)
- 💬 [GitHub Discussions](https://github.com/Nakul-shah1/nsfw-ai-blocker/discussions)
- 📧 Email: support@nsfw-blocker.dev

## ⚙️ Development

### Run in Development Mode
```bash
npm install
npm run dev
```

### Build for Distribution
```bash
npm run build
# Creates dist/nsfw-ai-blocker-1.0.0.zip
```

### Check for Errors
```bash
npm run lint
```

## 📋 Checklist

After installation, verify:
- [ ] Extension icon visible in toolbar
- [ ] Popup opens when clicking icon
- [ ] Settings page loads correctly
- [ ] Images are blocked/blurred on test sites
- [ ] Settings are saved correctly
- [ ] GPU acceleration works (if supported)

## 🚀 Next Steps

1. **Explore Settings**: Try all the customization options
2. **Test Features**: Visit test sites and verify blocking
3. **Customize**: Add domains to whitelist, adjust sensitivity
4. **Spread Word**: Share this extension with others
5. **Contribute**: Help improve the project on GitHub

## ❓ FAQ

**Q: Will this slow down my browser?**
A: Minimal impact. WebGPU makes it very fast.

**Q: Does it work on mobile?**
A: Yes! Install on Edge Canary for Android.

**Q: Is my data safe?**
A: Yes, all processing happens locally on your device.

**Q: Can I customize the AI model?**
A: Yes, advanced users can follow ML_GUIDE.md

**Q: How do I uninstall?**
A: Go to `chrome://extensions/` → Find extension → Click Uninstall

---

**Ready to get started?** Follow the 5-step installation above!

**Questions?** Check the full [README.md](README.md)

**Want to contribute?** See [SETUP.md](SETUP.md) for development guide.

**Happy blocking! 🚫**
