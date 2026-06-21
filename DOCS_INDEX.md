# Documentation Index

Quick reference guide to all documentation files.

## 📖 Reading Order

Start with these in order:

### 1. **[START_HERE.md](START_HERE.md)** ⭐ START HERE
   - **Read this first!**
   - Complete overview of what's been built
   - Quick start guide (20 minutes)
   - What's ready vs. what needs to be done
   - Next steps checklist

### 2. **[README.md](README.md)**
   - Full feature documentation
   - Installation methods
   - How the extension works
   - Troubleshooting guide
   - Performance metrics

### 3. **[QUICKSTART.md](QUICKSTART.md)**
   - 5-minute setup guide
   - Step-by-step installation
   - Basic configuration
   - First test runs
   - Common tasks

### 4. **[SETUP.md](SETUP.md)**
   - Detailed development setup
   - Development workflow
   - Debugging techniques
   - Performance optimization
   - Advanced configuration

### 5. **[ARCHITECTURE.md](ARCHITECTURE.md)**
   - System architecture
   - Component breakdown
   - Data flow diagrams
   - Security considerations
   - Testing strategy

### 6. **[ML_GUIDE.md](ML_GUIDE.md)**
   - nsfwjs model details
   - WebGPU acceleration
   - Performance optimization
   - Custom model integration
   - Advanced troubleshooting

### 7. **[TESTING.md](TESTING.md)**
   - Manual testing checklist
   - Automated testing setup
   - Test sites
   - Performance benchmarks
   - CI/CD setup

### 8. **[DEPLOYMENT.md](DEPLOYMENT.md)**
   - Pre-release checklist
   - Chrome Web Store submission
   - Version management
   - GitHub releases
   - Maintenance guide

## 📁 Documentation Files

### Project Overview
| File | Purpose | Read When |
|------|---------|-----------|
| [START_HERE.md](START_HERE.md) | Quick overview & checklist | First thing! |
| [README.md](README.md) | Complete feature guide | Want full overview |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | What's built & next steps | Need details |

### Getting Started
| File | Purpose | Read When |
|------|---------|-----------|
| [QUICKSTART.md](QUICKSTART.md) | 5-min setup | Ready to install |
| [SETUP.md](SETUP.md) | Dev environment | Setting up locally |
| [images/README.md](images/README.md) | Icon creation guide | Need to create icons |

### Technical Documentation
| File | Purpose | Read When |
|------|---------|-----------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical design | Want to understand code |
| [ML_GUIDE.md](ML_GUIDE.md) | ML & GPU details | Customizing ML/GPU |
| [.eslintrc.json](.eslintrc.json) | Code style rules | Coding in project |

### Testing & Deployment
| File | Purpose | Read When |
|------|---------|-----------|
| [TESTING.md](TESTING.md) | Testing procedures | Before shipping |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Release guide | Ready for Chrome Store |

### Config Files
| File | Purpose |
|------|---------|
| [manifest.json](manifest.json) | Extension configuration |
| [package.json](package.json) | npm dependencies |
| [LICENSE](LICENSE) | MIT License |
| [.gitignore](.gitignore) | Git ignore patterns |
| [.editorconfig](.editorconfig) | Editor settings |

## 🎯 By Use Case

### "I want to get it running NOW"
1. Read: [START_HERE.md](START_HERE.md) (5 min)
2. Read: [QUICKSTART.md](QUICKSTART.md) (5 min)
3. Follow the steps
4. Done!

### "I want to understand the code"
1. Read: [START_HERE.md](START_HERE.md) (overview)
2. Read: [ARCHITECTURE.md](ARCHITECTURE.md) (design)
3. Read: [ML_GUIDE.md](ML_GUIDE.md) (ML details)
4. Check code comments in `src/` files

### "I want to customize it"
1. Read: [SETUP.md](SETUP.md) (setup)
2. Read: [ARCHITECTURE.md](ARCHITECTURE.md) (architecture)
3. Find section in docs for feature
4. Follow instructions for customization

### "I want to test it thoroughly"
1. Read: [TESTING.md](TESTING.md) (testing guide)
2. Follow the checklist
3. Report issues

### "I want to deploy to Chrome Store"
1. Read: [DEPLOYMENT.md](DEPLOYMENT.md)
2. Complete pre-release checklist
3. Follow submission steps

### "Something is broken"
1. Check [README.md](README.md) troubleshooting
2. Check [SETUP.md](SETUP.md) debugging section
3. Check [TESTING.md](TESTING.md) known issues
4. Search project for error message

## 📚 By Topic

### Installation & Setup
- [QUICKSTART.md](QUICKSTART.md) - Fast setup (5 min)
- [SETUP.md](SETUP.md) - Detailed setup
- [README.md](README.md) - Installation methods

### Features
- [README.md](README.md) - All features explained
- [START_HERE.md](START_HERE.md) - Feature list
- [ARCHITECTURE.md](ARCHITECTURE.md) - How features work

### AI & Machine Learning
- [ML_GUIDE.md](ML_GUIDE.md) - Complete ML guide
- [ARCHITECTURE.md](ARCHITECTURE.md) - ML pipeline
- [README.md](README.md) - nsfwjs overview

### GPU Acceleration
- [ML_GUIDE.md](ML_GUIDE.md) - WebGPU details
- [ARCHITECTURE.md](ARCHITECTURE.md) - Architecture
- [src/utils/webgpu.js](src/utils/webgpu.js) - Code

### Testing
- [TESTING.md](TESTING.md) - Full testing guide
- [SETUP.md](SETUP.md) - Debugging
- [README.md](README.md) - Troubleshooting

### Deployment
- [DEPLOYMENT.md](DEPLOYMENT.md) - Chrome Store submission
- [README.md](README.md) - Installation for users
- [QUICKSTART.md](QUICKSTART.md) - User quick start

### Development
- [SETUP.md](SETUP.md) - Dev environment
- [ARCHITECTURE.md](ARCHITECTURE.md) - Code structure
- [.eslintrc.json](.eslintrc.json) - Code style

### Security & Privacy
- [README.md](README.md) - Privacy section
- [ARCHITECTURE.md](ARCHITECTURE.md) - Security considerations
- [SETUP.md](SETUP.md) - Debugging security

## 🔍 Quick Search

**Looking for...**

- How to install? → [QUICKSTART.md](QUICKSTART.md)
- How does it work? → [ARCHITECTURE.md](ARCHITECTURE.md)
- How to customize? → [SETUP.md](SETUP.md)
- How to test? → [TESTING.md](TESTING.md)
- How to deploy? → [DEPLOYMENT.md](DEPLOYMENT.md)
- About nsfwjs? → [ML_GUIDE.md](ML_GUIDE.md)
- About WebGPU? → [ML_GUIDE.md](ML_GUIDE.md)
- Icons? → [images/README.md](images/README.md)
- Code style? → [.eslintrc.json](.eslintrc.json)
- Config? → [manifest.json](manifest.json)
- Dependencies? → [package.json](package.json)
- License? → [LICENSE](LICENSE)

## 📊 File Size Reference

```
All Docs Combined:        ~30,000 lines
Main Code (src/):         ~1,800 lines
UI (HTML/CSS):            ~900 lines
Total Project:            ~5,700 lines

Largest Docs:
  - ARCHITECTURE.md       ~400 lines
  - ML_GUIDE.md           ~550 lines
  - DEPLOYMENT.md         ~450 lines
  - SETUP.md              ~350 lines
```

## ⏱️ Reading Time Estimates

```
START_HERE.md             10 minutes
README.md                 15 minutes
QUICKSTART.md              5 minutes
SETUP.md                  20 minutes
ARCHITECTURE.md           25 minutes
ML_GUIDE.md               30 minutes
TESTING.md                20 minutes
DEPLOYMENT.md             20 minutes

Total: ~2.5 hours (complete documentation)
```

## 🎓 Learning Path

### Beginner (Get Running)
Time: ~30 minutes
```
1. START_HERE.md (10 min)
2. QUICKSTART.md (5 min)
3. Follow installation steps (15 min)
```

### Intermediate (Understand Code)
Time: ~1.5 hours
```
1. START_HERE.md (10 min)
2. README.md (15 min)
3. ARCHITECTURE.md (25 min)
4. SETUP.md (20 min)
5. Code review (20 min)
```

### Advanced (Full Understanding)
Time: ~2.5 hours
```
1. Complete Beginner path (30 min)
2. ML_GUIDE.md (30 min)
3. ARCHITECTURE.md deep dive (30 min)
4. Code analysis (30 min)
5. TESTING.md (20 min)
```

### For Deployment
Time: ~1 hour
```
1. TESTING.md (20 min)
2. DEPLOYMENT.md (30 min)
3. Pre-release checklist (10 min)
```

## 🚀 Next Steps

1. **Read:** [START_HERE.md](START_HERE.md) ← Begin here!
2. **Setup:** Follow [QUICKSTART.md](QUICKSTART.md)
3. **Test:** Use [TESTING.md](TESTING.md) checklist
4. **Deploy:** When ready, use [DEPLOYMENT.md](DEPLOYMENT.md)

## 💡 Pro Tips

- Use Ctrl+F / Cmd+F to search within docs
- Check the table of contents in each doc
- Code examples are in markdown code blocks
- Command examples are for bash/terminal
- File paths are relative to project root

## ❓ Can't Find Something?

1. Check the "Quick Search" section above
2. Use Ctrl+F to search this index
3. Read [README.md](README.md) FAQ section
4. Check [SETUP.md](SETUP.md) troubleshooting
5. Look in specific doc you're reading

## 📞 Support Resources

- **Documentation**: All files in this directory
- **Code Comments**: In `src/` files
- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Web Search**: Search engine for general questions

---

**Start with [START_HERE.md](START_HERE.md) →**
