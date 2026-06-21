# Testing Guide

Complete testing procedures for NSFW AI Blocker

## Manual Testing Checklist

### 1. Installation Testing

```
✓ Repository cloned successfully
✓ npm install completes without errors
✓ Extension loads in chrome://extensions/
✓ Extension icon appears in toolbar
✓ No console errors on load
```

### 2. Basic Functionality

#### Popup Tests
```
✓ Click extension icon → Popup appears
✓ Status shows "Active" or "Disabled"
✓ Toggle switch works and saves state
✓ "Settings" button opens options page
✓ "Manage Settings →" link opens options page
✓ Blocked count displays (0 or higher)
```

#### Settings Page Tests
```
✓ All tabs load correctly
✓ Settings persist after page reload
✓ Navigation between tabs works
✓ Each tab displays correct content
✓ No console errors
```

### 3. Feature Testing

#### General Settings Tab
```
✓ Extension Enable/Disable toggle works
✓ Toggling changes extension behavior immediately
✓ Toggle state saved in chrome.storage
✓ Block Action radio buttons work
✓ GPU acceleration toggle works
✓ GPU acceleration state saved
```

#### Sensitivity Tab
```
✓ Slider moves smoothly (0.1 to 0.99)
✓ Slider value displays correctly
✓ Description updates based on value
✓ Preset buttons (Low/Medium/High) work
✓ Clicking preset updates slider
✓ Presets apply correct values:
  - Low: 0.3
  - Medium: 0.6
  - High: 0.8
```

#### Whitelist Domains Tab
```
✓ Input field accepts text
✓ "Add Domain" button adds domain
✓ Invalid domains show error
✓ Duplicate domains rejected
✓ Added domains appear in list
✓ "Remove" button deletes domain
✓ Empty list shows "No domains added yet"
✓ Whitelist persists after reload
✓ Toast notifications appear
```

#### Keyword Blocking Tab
```
✓ Input field accepts text
✓ "Add Keyword" button adds keyword
✓ Keywords < 2 chars rejected
✓ Duplicate keywords rejected
✓ Added keywords appear in list
✓ "Remove" button deletes keyword
✓ Empty list shows "No keywords added yet"
✓ Keyword list persists after reload
```

#### Security Tab
```
✓ Password Protection toggle shows/hides password section
✓ Password input accepts text
✓ Confirm password field appears when enabled
✓ "Save Password" button works
✓ Password validation (min 4 chars)
✓ Password confirmation match check
✓ Success toast shows on save
✓ Error toast shows on validation fail
```

### 4. Content Blocking Tests

#### Image Detection
```
✓ Visit site with images
✓ Images are detected
✓ NSFW images are blurred (blur mode)
✓ NSFW images are hidden (remove mode)
✓ Safe images are not affected
✓ Dynamically loaded images are processed
✓ Background images are processed
```

#### Video Detection
```
✓ Visit site with videos
✓ Video frame is extracted
✓ First frame is classified
✓ NSFW videos show overlay
✓ Safe videos play normally
```

#### Whitelist Functionality
```
✓ Add domain to whitelist
✓ Visit whitelisted domain
✓ Content not filtered
✓ Remove from whitelist
✓ Visit same domain
✓ Content is now filtered
```

#### Keyword Blocking
```
✓ Add keyword to blocklist
✓ Visit site with keyword in title
✓ Page is blocked with "Content Blocked" message
✓ Remove keyword from blocklist
✓ Page now loads normally
```

### 5. Performance Tests

#### Memory Usage
```
✓ Monitor memory before loading extension
✓ Load extension and visit site
✓ Memory usage under 150MB
✓ No memory leaks after browsing 30 mins
✓ Whitelist reduces memory for large sites
```

#### Classification Speed
```
✓ Single image classifies in < 300ms
✓ Multiple images batch process
✓ WebGPU enables when available
✓ Falls back gracefully without WebGPU
```

#### Page Load Impact
```
✓ Page loads with similar speed as without extension
✓ No noticeable lag when scrolling
✓ Dynamic content loads smoothly
```

### 6. Security Tests

#### Password Protection
```
✓ Enable password protection
✓ Try to open settings without password
✓ Password prompt appears
✓ Wrong password rejected
✓ Correct password allows access
✓ Popup shows lock/unlock state
```

#### Data Privacy
```
✓ No network requests to external servers
✓ All processing happens locally
✓ Settings stored in chrome.storage.sync
✓ No data sent on each image classification
✓ DevTools shows no suspicious network activity
```

### 7. Edge Cases

#### Special Content
```
✓ Data URLs are handled
✓ Canvas images are processed
✓ SVG images are handled
✓ Lazy-loaded images work
✓ Images with CORS issues handled gracefully
✓ iframes are checked
```

#### Browser Behavior
```
✓ Extension works after Chrome restart
✓ Extension survives Tab restore
✓ Multiple tabs work independently
✓ Incognito mode works correctly
```

#### Settings Edge Cases
```
✓ Sensitivity at minimum (0.1) works
✓ Sensitivity at maximum (0.99) works
✓ Very long domain names handled
✓ Special characters in keywords handled
✓ Empty whitelist works
✓ Empty keyword list works
```

## Automated Testing

### Unit Tests (Jest)

Create `tests/utils.test.js`:

```javascript
describe('Domain Validation', () => {
  test('validates valid domain', () => {
    expect(isValidDomain('example.com')).toBe(true);
  });

  test('rejects invalid domain', () => {
    expect(isValidDomain('not a domain')).toBe(false);
  });

  test('validates subdomain', () => {
    expect(isValidDomain('sub.example.com')).toBe(true);
  });
});

describe('Sensitivity Thresholds', () => {
  test('low sensitivity catches obvious content', () => {
    const prediction = { className: 'Porn', probability: 0.9 };
    expect(shouldBlock(prediction, 0.3)).toBe(true);
  });

  test('high sensitivity more selective', () => {
    const prediction = { className: 'Sexy', probability: 0.6 };
    expect(shouldBlock(prediction, 0.8)).toBe(false);
  });
});
```

### Integration Tests

Create `tests/integration.test.js`:

```javascript
describe('Content Filtering', () => {
  beforeEach(async () => {
    // Load extension
    // Open test page
  });

  test('blocks NSFW image on test page', async () => {
    const img = await page.$('img.nsfw-test');
    const filter = await page.evaluate((el) => {
      return window.getComputedStyle(el).filter;
    }, img);
    expect(filter).toContain('blur');
  });

  test('allows safe image', async () => {
    const img = await page.$('img.safe-test');
    const filter = await page.evaluate((el) => {
      return window.getComputedStyle(el).filter;
    }, img);
    expect(filter).not.toContain('blur');
  });
});
```

### Run Tests

```bash
npm test
```

## Performance Benchmarks

Create `tests/performance.test.js`:

```javascript
describe('Performance', () => {
  test('classify image in < 300ms', async () => {
    const start = performance.now();
    await classifier.classifyImage(testImage);
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(300);
  });

  test('process 10 images in < 2 seconds', async () => {
    const start = performance.now();
    for (let i = 0; i < 10; i++) {
      await classifier.classifyImage(testImages[i]);
    }
    const elapsed = performance.now() - start;
    expect(elapsed).toBeLessThan(2000);
  });
});
```

## Test Sites

Safe sites for manual testing:

### Clean Image Sites
- [Unsplash](https://unsplash.com)
- [Pexels](https://www.pexels.com)
- [Pixabay](https://pixabay.com)
- [Lorem Picsum](https://picsum.photos)

### General Content
- [GitHub](https://github.com) - Code & markdown
- [Wikipedia](https://wikipedia.org) - Articles
- [Stack Overflow](https://stackoverflow.com) - Q&A

### Video Sites
- [YouTube](https://youtube.com) - Requires careful selection
- [Vimeo](https://vimeo.com) - Requires careful selection

### Test Content
For testing actual blocking (careful!):
- [NSFW Model Test Site](https://github.com/infinitered/nsfwjs#demo)
- Custom HTML test page with placeholder images

## Debugging Tests

### Enable Debug Logging

```javascript
// In content.js
const DEBUG = true;
if (DEBUG) console.log('[NSFW Blocker] Processing image...', img);
```

### Chrome DevTools

```javascript
// In Console
// Check all images on page
Array.from(document.querySelectorAll('img')).map(img => ({
  src: img.src,
  filter: getComputedStyle(img).filter,
  display: getComputedStyle(img).display
}))

// Check settings
chrome.storage.sync.get(null, d => console.log(d))

// Check if specific image was processed
document.querySelector('img.test').dataset.nsfwProcessed
```

### Network Tab

```
Monitor for:
- No external API calls
- Only local processing
- nsfwjs model loaded once
```

## CI/CD Testing

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm ci
      - run: npm run lint
      - run: npm test
```

## Test Coverage

Track code coverage:

```bash
npm test -- --coverage
```

Expected minimums:
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

## Known Test Limitations

1. **Canvas Content**: Difficult to test in headless browsers
2. **Video Extraction**: Requires real video files
3. **GPU Detection**: Platform-dependent
4. **Cross-Origin**: CORS restrictions in tests
5. **Real Browser**: Some features need real Chrome

## Continuous Testing

### Before Commit
```bash
npm run lint
npm test
```

### Before Release
- [ ] Run full test suite
- [ ] Manual testing checklist
- [ ] Performance benchmarks
- [ ] Security review
- [ ] Code review

## Troubleshooting Tests

### Test fails with "chrome is not defined"

Add to test setup:

```javascript
global.chrome = {
  storage: {
    sync: {
      get: jest.fn((...args) => Promise.resolve({})),
      set: jest.fn((...args) => Promise.resolve())
    }
  },
  runtime: {
    sendMessage: jest.fn((...args) => Promise.resolve({}))
  }
};
```

### Test hangs on model loading

Mock the model:

```javascript
jest.mock('./ml/nsfwjs', () => ({
  load: jest.fn(() => Promise.resolve({
    classify: jest.fn(() => [
      { className: 'Neutral', probability: 0.9 }
    ])
  }))
}));
```

### Performance test flaky

Increase timeout:

```javascript
test('classify images', async () => {
  // ... test code
}, 10000); // 10 second timeout
```

---

**For more info, see** [README.md](README.md) **and** [ARCHITECTURE.md](ARCHITECTURE.md)
