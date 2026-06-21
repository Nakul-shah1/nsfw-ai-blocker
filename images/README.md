# Icons Guide

This directory should contain extension icons in PNG format.

## Required Icons

| Size | Filename | Usage |
|------|----------|-------|
| 16x16 | `icon-16.png` | Browser toolbar |
| 48x48 | `icon-48.png` | Extension management page |
| 128x128 | `icon-128.png` | Chrome Web Store |

## Icon Design Guidelines

### Design Requirements
- **Format**: PNG with transparency
- **Minimum resolution**: 128x128 (1:1 aspect ratio)
- **Color space**: sRGB
- **Background**: Transparent (not solid color)

### Design Suggestions

Use a simple, clear icon that represents NSFW blocking:
- ✓ Circle with slash/prohibition symbol
- ✓ Shield icon
- ✓ Warning/alert symbol
- ✗ Complex or detailed designs (won't scale well at 16x16)

### Example Icon Concepts

```
Option 1: Prohibition Symbol
┌─────────────────┐
│     ⊘ NSFW      │  (circle with diagonal line)
│   ◯⌞─ block     │
└─────────────────┘

Option 2: Shield
┌─────────────────┐
│     🛡️ AI       │
│  AI-Powered     │
│    Blocker      │
└─────────────────┘

Option 3: Warning
┌─────────────────┐
│      ⚠️ NSFW     │
│   Protected     │
│   Browsing      │
└─────────────────┘
```

## Generating Icons

### Method 1: Using Online Tools

1. Open [favicon-generator.org](https://www.favicon-generator.org/)
2. Upload your 128x128 base image
3. Generate icons for all sizes
4. Download the PNG files

### Method 2: Using ImageMagick

```bash
# Create base image (you need a base design first)
convert -size 128x128 xc:transparent base.png

# Resize to different sizes
convert base.png -resize 16x16 icon-16.png
convert base.png -resize 48x48 icon-48.png
convert base.png -resize 128x128 icon-128.png
```

### Method 3: Using Python PIL

```python
from PIL import Image

# Load or create 128x128 image
img = Image.open('base-design.png')

# Create resized versions
img.resize((16, 16)).save('icon-16.png')
img.resize((48, 48)).save('icon-48.png')
img.resize((128, 128)).save('icon-128.png')
```

### Method 4: Using SVG → PNG

```bash
# Convert SVG to PNG with ImageMagick
convert -density 300 icon.svg -resize 128x128 icon-128.png
convert -density 300 icon.svg -resize 48x48 icon-48.png
convert -density 300 icon.svg -resize 16x16 icon-16.png
```

## Color Palette Suggestion

```
Primary: #667eea (Purple)
Secondary: #764ba2 (Dark Purple)
Accent: #f44336 (Red - for warning)
Neutral: #333 (Dark Gray)
Light: #f5f5f5 (Light Gray)
```

## SVG Template

Create an SVG and convert to PNG:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <!-- Background circle -->
  <circle cx="64" cy="64" r="60" fill="#667eea"/>
  
  <!-- Prohibition symbol -->
  <circle cx="64" cy="64" r="40" fill="none" stroke="white" stroke-width="6"/>
  <line x1="40" y1="88" x2="88" y2="40" stroke="white" stroke-width="6"/>
  
  <!-- NSFW text (optional) -->
  <text x="64" y="110" text-anchor="middle" fill="#667eea" font-size="10" font-weight="bold">
    NSFW BLOCKER
  </text>
</svg>
```

## Placeholder Generation

If you don't have custom icons, you can use placeholder data URLs:

```javascript
// In manifest.json, use data URLs temporarily
"icons": {
  "16": "data:image/svg+xml,...",
  "48": "data:image/svg+xml,...",
  "128": "data:image/svg+xml,...",
}
```

But this is **not recommended for distribution**.

## File Placement

```
nsfw-ai-blocker/
├── images/
│   ├── icon-16.png      ← Place here
│   ├── icon-48.png      ← Place here
│   ├── icon-128.png     ← Place here
│   └── README.md        ← This file
└── manifest.json
```

## Testing Icons

```bash
# Check if files exist and are valid PNG
file images/icon-*.png

# View file sizes
ls -lah images/icon-*.png

# Preview icons
open images/icon-128.png  # macOS
# or
xdg-open images/icon-128.png  # Linux
```

## Troubleshooting

### Icon not showing in Chrome

1. **Check permissions**: Ensure manifest.json has correct path
2. **File format**: Must be PNG with transparency
3. **Dimensions**: Must match declared sizes (16, 48, 128)
4. **Reload extension**: Go to `chrome://extensions` → Refresh

### Icon appears pixelated

1. **Size mismatch**: Icon size doesn't match actual use
2. **Low quality**: Design resolution too low
3. **Scaling**: Don't upscale small images

### Transparency issues

1. **Use PNG format**: Not JPG (no transparency)
2. **Check background**: Should be transparent, not white
3. **Test in editor**: Verify in design software first

## Additional Assets

Consider creating:
- **Promo tile (440x280)**: For Chrome Web Store
- **Small tile (128x128)**: Already covered
- **Large tile (920x680)**: For store banner
- **Screenshot (1280x800)**: Show extension in action

## Resources

- [Chrome Extension Icon Guidelines](https://developer.chrome.com/docs/extensions/mv3/what-are-extensions/)
- [Favicon Generator](https://www.favicon-generator.org/)
- [Icon8 Design System](https://icons8.com/)
- [Noun Project Icons](https://thenounproject.com/)

---

**Note**: Replace the placeholder/example images with your own design. The extension works without custom icons using Chrome's default, but custom icons enhance branding.
