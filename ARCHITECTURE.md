# Architecture & Technical Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Chrome Browser                           │
├──────────────┬──────────────────────┬──────────────────────┤
│              │                      │                      │
│   Manifest   │  Content Script      │  Service Worker      │
│   V3         │  (content.js)        │  (background.js)     │
│              │                      │                      │
│  - Permissions│  - DOM Monitoring   │  - Message Handler  │
│  - Scripts    │  - Image Detection  │  - Storage Manager  │
│  - Icons      │  - ML Classification│  - State Management │
│              │  - Blur/Remove      │                      │
└──────────────┴──────────────────────┴──────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│              User Interface Layer                            │
├────────────────────┬──────────────────────────────────────┤
│  Popup (Quick UI)  │  Options Page (Dashboard)           │
│  - Status Toggle   │  - General Settings                 │
│  - Quick Actions   │  - Sensitivity Control              │
│  - Stats Display   │  - Whitelist Management             │
│  - Unlock Form     │  - Keyword Blocking                 │
│                    │  - Password Protection              │
└────────────────────┴──────────────────────────────────────┘
                          ↓
┌──────────────────────────────────────────────────────────────┐
│              Storage & Processing                            │
├────────────────┬──────────────────┬──────────────────────────┤
│ Chrome Storage │   ML Pipeline    │   WebGPU Acceleration  │
│ - Settings     │   - nsfwjs Model │   - Texture Creation   │
│ - Whitelist    │   - Classification│  - Compute Shaders    │
│ - Keywords     │   - Video Frames │   - Result Readback   │
│ - Passwords    │                  │                        │
└────────────────┴──────────────────┴──────────────────────────┘
```

## Component Breakdown

### 1. Service Worker (background.js)

**Responsibilities:**
- Global state management
- Message relay between content scripts and popup
- Settings validation
- Extension lifecycle management

**Key Functions:**
```
- initializeSettings()         → Setup default config
- chrome.runtime.onMessage()   → Handle incoming messages
- chrome.storage.onChanged()   → Detect setting changes
- updateBadge()                → Update extension icon badge
```

**Communication Protocol:**
```javascript
// Content Script → Background
chrome.runtime.sendMessage({
  action: 'checkSensitivity' | 'isWhitelisted' | 'checkKeywordBlocklist'
})

// Background → Content Script
{
  sensitivity: 0.6,
  blockAction: 'blur',
  keywords: [...]
}
```

### 2. Content Script (content.js)

**Responsibilities:**
- Monitor DOM for NSFW content
- Extract and classify images/videos
- Apply block actions
- Handle dynamic content

**Execution Flow:**
```
DOM Ready
  ↓
Initialize Settings & ML Model
  ↓
Process Existing Content
  ├─ Find all <img> elements
  ├─ Find all <video> elements
  ├─ Find background images
  └─ Process each item
  ↓
Setup MutationObserver
  ↓
Monitor for New Content
  ├─ New <img> added
  ├─ New <video> added
  └─ Auto-classify and block
```

**ML Classification:**
```javascript
class MLClassifier {
  async classifyImage(imageElement) {
    predictions = await model.classify(imageElement)
    
    // Check for NSFW classes
    nsfwPrediction = predictions.find(p => 
      ['Hentai', 'Porn', 'Sexy'].includes(p.className)
    )
    
    return {
      isNSFW: nsfwPrediction.probability > sensitivity,
      confidence: nsfwPrediction.probability
    }
  }
}
```

### 3. Popup UI (popup.html/js)

**Features:**
- Quick enable/disable toggle
- Display blocked count
- Quick access to settings
- Password unlock form

**State Management:**
```javascript
- Load settings from chrome.storage.sync
- Toggle extension enabled/disabled
- Show password form if protected
- Update UI based on protection status
```

### 4. Options Page (options.html/js)

**Sections:**
1. **General Settings**
   - Extension enable/disable
   - Block action selection (blur/remove)
   - GPU acceleration toggle

2. **Sensitivity Control**
   - Slider (0.1 - 0.99)
   - Quick presets (Low/Medium/High)
   - Description updates

3. **Whitelist Domains**
   - Add/remove domains
   - Domain validation
   - Display list with delete buttons

4. **Keyword Blocking**
   - Add/remove keywords
   - Keyword validation
   - Display list with delete buttons

5. **Security**
   - Password protection toggle
   - Password input fields
   - Password confirmation

6. **About**
   - Version info
   - Features list
   - Links and documentation

### 5. Storage Schema

```javascript
{
  // General
  enabled: boolean,              // Default: true
  blockAction: 'blur' | 'remove', // Default: 'blur'
  useWebGPU: boolean,            // Default: true
  
  // Sensitivity
  sensitivity: 0.1-0.99,         // Default: 0.6
  
  // Whitelist
  whitelistDomains: string[],    // Default: []
  
  // Keywords
  keywordBlocklist: string[],    // Default: []
  
  // Security
  passwordProtected: boolean,    // Default: false
  password: string,              // Hashed or plain
  
  // Analytics
  analyticsEnabled: boolean,     // Default: true
  
  // Stats
  blockedCount: number,          // Default: 0
  lastBlockedTime: timestamp
}
```

### 6. ML Pipeline

```
Input Image
  ↓
Validation
  ├─ Check if already processed (dataset)
  ├─ Check if supported format
  └─ Extract if video
  ↓
Preprocessing
  ├─ Resize to 224x224
  ├─ Normalize pixels (0-1)
  └─ Tensor conversion
  ↓
nsfwjs Model
  ├─ MobileNetV2 Feature Extraction
  ├─ Global Average Pooling
  ├─ Dense Layers
  └─ Softmax Classification
  ↓
Prediction Processing
  ├─ Extract 5 class probabilities
  ├─ Find max probability
  ├─ Compare to sensitivity threshold
  └─ Determine isNSFW
  ↓
Block Action
  ├─ Blur: Apply filter + overlay
  └─ Remove: Hide element
```

## Data Flow Diagram

```
User Visits Website
        ↓
Service Worker: Check if enabled
        ↓
Content Script Loads
        ↓
Check if Domain Whitelisted
        ├─ YES → Skip filtering
        └─ NO → Continue
        ↓
Check Keyword Blocklist
        ├─ MATCH → Block entire page
        └─ NO MATCH → Continue
        ↓
Load ML Model (nsfwjs)
        ↓
Process Existing Content
        ├─ Find <img> tags
        ├─ Find <video> tags
        ├─ Find background images
        └─ Classify each
        ↓
Monitor DOM Changes (MutationObserver)
        ↓
New Content Added?
        ├─ YES → Classify immediately
        └─ NO → Wait
        ↓
Classify Results
        ├─ NSFW (high confidence)
        │   ├─ Action: blur
        │   │   ├─ Apply CSS filter
        │   │   ├─ Add overlay
        │   │   └─ Update stats
        │   └─ Action: remove
        │       ├─ Hide element
        │       └─ Update stats
        └─ Safe (low confidence)
            └─ Leave unchanged
```

## Performance Optimization

### Lazy Loading
```javascript
// Don't load model until needed
let model = null;
async function ensureModel() {
  if (!model) {
    model = await nsfwjs.load();
  }
  return model;
}
```

### Caching
```javascript
// Cache predictions to avoid duplicate classification
const cache = new Map();
function cacheKey(url) {
  return url + ':' + sensitivity;
}
```

### Batching
```javascript
// Process multiple images together for efficiency
const batch = [];
for (const img of images) {
  batch.push(img);
  if (batch.length >= 10) {
    processBatch(batch);
    batch = [];
  }
}
```

### Throttling
```javascript
// Throttle rapid DOM mutations
let lastProcessTime = 0;
const THROTTLE_MS = 1000;

if (Date.now() - lastProcessTime > THROTTLE_MS) {
  processImage(img);
  lastProcessTime = Date.now();
}
```

## Security Considerations

### 1. CORS & Cross-Origin Images
```javascript
// Add CORS headers for image classification
img.crossOrigin = 'anonymous';
```

### 2. Password Storage
```javascript
// Never store plain passwords
// Option 1: Hash with crypto
const hash = await crypto.subtle.digest(
  'SHA-256',
  new TextEncoder().encode(password)
);

// Option 2: Use bcryptjs
const hash = await bcrypt.hash(password, 10);
```

### 3. Content Script Isolation
```javascript
// Use structured clone for data transfer
chrome.runtime.sendMessage({
  action: 'secure_action',
  data: JSON.parse(JSON.stringify(sensitiveData))
});
```

### 4. Manifest Permissions
```json
// Minimal required permissions
"permissions": [
  "storage",
  "tabs",
  "scripting"
],
"host_permissions": [
  "<all_urls>"  // Could be limited by domain
]
```

## Testing Strategy

### Unit Tests
```javascript
// Test individual functions
test('classifyImage returns correct format', () => {
  const result = classifier.classifyImage(testImage);
  expect(result).toHaveProperty('isNSFW');
  expect(result).toHaveProperty('confidence');
});
```

### Integration Tests
```javascript
// Test component interactions
test('Extension blocks NSFW image on test site', () => {
  // Load extension
  // Visit test site
  // Verify image is blurred/removed
});
```

### Performance Tests
```javascript
// Benchmark classification speed
test('Classify 100 images in < 5 seconds', () => {
  const start = performance.now();
  // Classify 100 images
  const elapsed = performance.now() - start;
  expect(elapsed).toBeLessThan(5000);
});
```

## Deployment Checklist

- [ ] Icons created and placed in `images/`
- [ ] nsfwjs model URL configured
- [ ] All permissions in manifest.json
- [ ] Content scripts load without errors
- [ ] Settings page functions correctly
- [ ] Password protection working
- [ ] Whitelist/keyword blocking tested
- [ ] GPU acceleration enabled
- [ ] No console errors
- [ ] Performance acceptable
- [ ] All features tested
- [ ] Documentation complete
- [ ] Privacy policy added
- [ ] Manifest version updated
- [ ] Ready for Web Store submission

## Manifest V3 Compliance

✅ Service Workers instead of background pages
✅ No eval() or dynamic code execution
✅ Content Security Policy headers
✅ Declarative net request rules (if needed)
✅ Proper permissions requested
✅ Icons in manifest

## Future Enhancements

1. **Video Processing**: Full video classification
2. **Text Detection**: OCR-based keyword blocking
3. **Custom Models**: User-provided ML models
4. **Sync Settings**: Cross-device sync
5. **Real-time Stats**: Dashboard with graphs
6. **Advanced Filters**: Custom CSS filters
7. **Scheduled Blocking**: Time-based blocking
8. **Statistics**: Detailed usage analytics

---

**For implementation details, see:**
- [SETUP.md](SETUP.md) - Development setup
- [ML_GUIDE.md](ML_GUIDE.md) - ML & WebGPU details
- [README.md](README.md) - User documentation
