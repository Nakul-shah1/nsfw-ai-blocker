# Deployment & Release Guide

Complete guide for building and distributing NSFW AI Blocker

## Pre-Release Checklist

### Code Quality
- [ ] All files have proper comments and documentation
- [ ] No console.log() in production code (use console.debug)
- [ ] No sensitive data in code
- [ ] All TODO comments addressed
- [ ] Code follows eslint rules: `npm run lint`
- [ ] No unused variables or imports

### Functionality
- [ ] All features work as documented
- [ ] Settings persist correctly
- [ ] Password protection works
- [ ] Whitelist/keywords work
- [ ] GPU acceleration enabled
- [ ] No errors in console
- [ ] Memory usage acceptable

### Testing
- [ ] Manual testing checklist complete (TESTING.md)
- [ ] All test cases pass
- [ ] Performance benchmarks acceptable
- [ ] Security review completed
- [ ] Mobile/Android tested (if applicable)

### Documentation
- [ ] README.md updated
- [ ] QUICKSTART.md complete
- [ ] ARCHITECTURE.md accurate
- [ ] ML_GUIDE.md current
- [ ] SETUP.md has correct steps
- [ ] CHANGELOG.md updated

### Assets
- [ ] Icons created and placed (icon-16.png, icon-48.png, icon-128.png)
- [ ] Icons are high quality (transparent PNG)
- [ ] No placeholder/default icons remain
- [ ] Brand colors consistent

### Security
- [ ] No hardcoded passwords/tokens
- [ ] No external API calls
- [ ] CORS headers handled properly
- [ ] Input validation on all forms
- [ ] XSS prevention implemented
- [ ] manifest.json permissions minimized

## Version Management

### Versioning Scheme

Follow Semantic Versioning: MAJOR.MINOR.PATCH

```
1.0.0 = MAJOR.MINOR.PATCH
  ↑       Major release (breaking changes)
   ↑      Minor release (new features)
    ↑     Patch release (bug fixes)
```

### Update Files for Release

Update version in these files:
1. `manifest.json` - "version": "1.0.0"
2. `package.json` - "version": "1.0.0"
3. Create `CHANGELOG.md` entry

### CHANGELOG.md Format

```markdown
## [1.0.0] - 2024-01-15

### Added
- Initial release
- AI-powered NSFW detection
- WebGPU GPU acceleration
- Adjustable sensitivity levels
- Domain whitelisting
- Keyword-based site blocking
- Password protection
- Blur/remove content options

### Changed
- Optimized image processing

### Fixed
- Fixed GPU initialization

### Security
- Implemented CORS validation
- Added input validation
```

## Building for Distribution

### 1. Prepare Build Environment

```bash
# Clean previous builds
rm -rf dist/

# Install dependencies
npm ci  # Use exact versions

# Lint code
npm run lint

# Run tests
npm test

# Check for errors
npm run lint --strict
```

### 2. Build Extension

```bash
# Option A: Using web-ext (recommended)
npx web-ext build --source-dir . --artifacts-dir ./dist/

# Option B: Manual zip
zip -r extension.zip \
  manifest.json \
  src/ \
  images/ \
  -x "src/**/*.map" "src/**/*.test.js" "node_modules/*"

# Verify contents
unzip -l extension.zip
```

### 3. Test Build

```bash
# Extract and verify
cd dist/
unzip nsfw-ai-blocker-1.0.0.zip -d test-extraction/

# Check structure
tree test-extraction/

# Load in Chrome
# chrome://extensions/ → Load unpacked → select test-extraction/
```

### 4. Create Release Package

Directory structure for release:

```
release/
├── nsfw-ai-blocker-1.0.0.zip   # Main extension
├── README.md                    # Setup instructions
├── QUICKSTART.md               # Quick start guide
├── CHANGELOG.md                # Version history
├── LICENSE                     # License file
└── INSTALL.md                  # Installation help
```

## Chrome Web Store Submission

### Prerequisites
- Google developer account
- $5 registration fee
- Privacy policy
- Terms of service

### Step 1: Prepare Store Listing

Gather required information:

```
📋 Store Listing Info
├── Name: NSFW AI Blocker
├── Category: Safety
├── Description (short): "AI-powered NSFW content blocker with WebGPU acceleration"
├── Description (long): [See below]
├── Screenshots: 3-5 images
├── Promo tile: 440x280px
├── Category tags: ["Safety", "Privacy", "Productivity"]
└── Websites: github.com/Nakul-shah1/nsfw-ai-blocker
```

### Store Description Template

```
NSFW AI Blocker - Intelligent Content Protection

🚫 Block NSFW content automatically using artificial intelligence
🎨 Blur or remove unwanted content with customizable settings
⚡ WebGPU-accelerated processing for blazingly fast performance
🔐 100% private - all processing happens locally on your device
⚙️ Advanced controls: sensitivity, whitelisting, keyword blocking

Features:
✅ AI-powered detection (nsfwjs)
✅ GPU acceleration (WebGPU)
✅ Adjustable sensitivity levels
✅ Domain whitelisting
✅ Keyword-based site blocking
✅ Password protection
✅ Blur or completely remove content
✅ Works on images and videos
✅ Dynamically loaded content support

Perfect for:
• Parents protecting children
• Corporate environments
• Educational institutions
• Personal privacy
• Content filtering

Privacy First:
All content analysis happens on your device. No data is sent
to external servers. Your privacy is our priority.

Compatibility:
• Chrome 90+
• Edge 113+
• Android Edge Canary

Open Source:
Source code available on GitHub for transparency and community
contribution.
```

### Step 2: Create Developer Account

1. Go to [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. Sign in with Google account
3. Accept terms
4. Pay $5 registration fee

### Step 3: Submit Extension

1. Click "New Item"
2. Upload `nsfw-ai-blocker-1.0.0.zip`
3. Fill in store listing details:
   - Title
   - Short description (132 chars max)
   - Detailed description
   - Upload screenshots
   - Choose category
   - Add tags
4. Review privacy policy
5. Click "Submit for Review"

### Step 4: Review Process

Expected timeline:
- **Initial review**: 24-48 hours
- **If issues found**: 24 hours to respond
- **Final approval**: Another 24 hours
- **Total**: 3-5 days typical

### Common Review Issues & Fixes

| Issue | Solution |
|-------|----------|
| Excessive permissions | Remove unused permissions in manifest.json |
| Unclear purpose | Add detailed description and screenshots |
| Content filtering concerns | Explain AI training and use case |
| Privacy concerns | Detail local-only processing |
| Technical issues | Fix console errors and bugs |

### Step 5: Monitor & Update

After approval:
- Extension appears in Chrome Web Store
- Users can install from store
- Monitor reviews and ratings
- Respond to user feedback
- Plan regular updates

## Updating the Extension

### Minor Update Process

1. Make code changes
2. Update version in manifest.json and package.json
3. Update CHANGELOG.md
4. Test thoroughly
5. Build: `npm run build`
6. Go to Chrome Developer Dashboard
7. Upload new .zip file
8. Review changes
9. Submit for review

### Push Update to Store

```bash
# Build
npm run build

# In Developer Dashboard:
# 1. Click extension
# 2. Click "Upload new package"
# 3. Select dist/nsfw-ai-blocker-X.Y.Z.zip
# 4. Submit for review
```

## GitHub Release

### Create Release

```bash
# Tag the release
git tag -a v1.0.0 -m "Release version 1.0.0"

# Push tags
git push origin v1.0.0

# Create release on GitHub
# 1. Go to github.com/Nakul-shah1/nsfw-ai-blocker
# 2. Click "Releases"
# 3. Click "Draft a new release"
# 4. Select tag: v1.0.0
# 5. Release title: NSFW AI Blocker v1.0.0
# 6. Add description (use CHANGELOG)
# 7. Upload extension.zip as binary
# 8. Click "Publish release"
```

### Release Notes Template

```markdown
# NSFW AI Blocker v1.0.0

Initial release of NSFW AI Blocker - An intelligent AI-powered
content filtering extension for Chrome.

## Features
- AI-powered NSFW detection using nsfwjs
- WebGPU GPU acceleration for fast processing
- Adjustable sensitivity levels
- Domain whitelisting
- Keyword-based site blocking
- Password protection
- Blur or remove content options

## Installation
- [Chrome Web Store](https://chrome.google.com/webstore/...)
- Manual: Extract zip and load unpacked in chrome://extensions/

## Documentation
- [Setup Guide](SETUP.md)
- [Quick Start](QUICKSTART.md)
- [Architecture](ARCHITECTURE.md)
- [ML Guide](ML_GUIDE.md)

## Known Limitations
- Embedded iframes may not be fully filtered
- PDF content not supported
- Video support limited to first frame

## Support
- Issues: https://github.com/Nakul-shah1/nsfw-ai-blocker/issues
- Discussions: https://github.com/Nakul-shah1/nsfw-ai-blocker/discussions

Thank you for using NSFW AI Blocker! 🚫
```

## Metrics & Analytics

### Track These Metrics

```
📊 Extension Statistics
├── Install count
├── Active users
├── Ratings & reviews
├── Crash reports
├── Performance metrics
└── Feature usage
```

### Monitor from Dashboard

1. Chrome Developer Dashboard
2. Select extension
3. View Analytics tab

## Maintenance

### Regular Updates

Schedule:
- **Security patches**: Within 24-48 hours
- **Bug fixes**: Weekly/bi-weekly
- **Features**: Monthly
- **Major releases**: Quarterly

### User Support

- Monitor reviews in Chrome Store
- Respond to 5-star reviews (thank them)
- Respond to 1-2 star reviews (fix issues)
- Check GitHub issues regularly
- Answer questions in discussions

### Performance Monitoring

Track and optimize:
- Memory usage trends
- CPU usage
- Classification speed
- Error rates
- Crash frequency

## Long-Term Support

### Feature Roadmap

Planned enhancements:
- [ ] Video frame extraction improvements
- [ ] Custom ML models support
- [ ] Real-time stats dashboard
- [ ] Sync settings across devices
- [ ] Browser history scanning
- [ ] Advanced analytics

### Community Engagement

- Respond to GitHub issues
- Review pull requests
- Share updates on social media
- Write blog posts
- Gather user feedback

### End of Life

If discontinuing:
1. Provide 6-month notice
2. Open-source the code
3. Help users migrate
4. Archive repository
5. Remove from store

## Emergency Procedures

### Critical Bug Found

```bash
# 1. Create hotfix branch
git checkout -b hotfix/issue-name

# 2. Fix the bug
# ... make changes ...

# 3. Test thoroughly
npm test

# 4. Build and test
npm run build

# 5. Increment patch version
# manifest.json: 1.0.1
# package.json: 1.0.1

# 6. Push and create PR
git push origin hotfix/issue-name

# 7. Merge to main
# 8. Tag release
git tag v1.0.1

# 9. Push release
git push origin v1.0.1

# 10. Submit to Chrome Store
# Use developer dashboard
```

### Rollback Procedure

If new version has critical issues:

1. Unpublish from Chrome Store
2. Revert to previous version tag
3. Build previous version
4. Resubmit to store with note "Rolled back to stable version"
5. Investigate and fix issue
6. Plan new release

## Distribution Channels

### Primary: Chrome Web Store
- Main installation source
- Automatic updates
- Reviews and ratings
- Analytics

### Secondary: GitHub Releases
- Direct download
- Transparency
- Community building
- Open source distribution

### Tertiary: GitHub Pages (Optional)
- Landing page
- Documentation site
- User guide

## Legal & Compliance

### License
- Use MIT License
- Include LICENSE file
- Add license header to key files

### Privacy Policy
Required for store submission:
```
Privacy Policy for NSFW AI Blocker

We don't collect personal data. All processing happens locally
on your device. No information is sent to external servers.

For full policy, see: [URL]
```

### Terms of Service
```
Terms of Service for NSFW AI Blocker

This extension is provided as-is for personal use only.
The developer is not liable for misuse or consequences of use.

For full terms, see: [URL]
```

---

## Release Checklist

- [ ] All tests passing
- [ ] Code reviewed
- [ ] Version bumped (manifest + package.json)
- [ ] CHANGELOG updated
- [ ] Build successful (`npm run build`)
- [ ] Icons verified
- [ ] No console errors
- [ ] GitHub release created
- [ ] Chrome Store submission prepared
- [ ] Store listing reviewed
- [ ] Privacy policy ready
- [ ] Marketing/announcement prepared

---

**Ready to release?** Follow these steps carefully for a smooth distribution.

**Questions?** Check [SETUP.md](SETUP.md) and [ARCHITECTURE.md](ARCHITECTURE.md)
