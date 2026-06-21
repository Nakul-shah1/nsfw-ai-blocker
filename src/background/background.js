/**
 * Background Service Worker
 * Handles message passing and global state management
 */

let isPasswordProtected = false;
let isUnlocked = false;

// Initialize on install
chrome.runtime.onInstalled.addListener(() => {
  initializeSettings();
});

// Initialize default settings
async function initializeSettings() {
  const settings = await chrome.storage.sync.get(null);
  if (Object.keys(settings).length === 0) {
    const defaults = {
      sensitivity: 0.6,
      blockAction: 'blur', // 'remove' or 'blur'
      whitelistDomains: [],
      passwordProtected: false,
      password: null,
      keywordBlocklist: [],
      enabled: true,
      useWebGPU: true
    };
    await chrome.storage.sync.set(defaults);
  }
}

// Handle messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkSensitivity') {
    chrome.storage.sync.get(['sensitivity', 'blockAction'], (result) => {
      sendResponse({
        sensitivity: result.sensitivity || 0.6,
        blockAction: result.blockAction || 'blur'
      });
    });
    return true;
  }

  if (request.action === 'isWhitelisted') {
    const url = new URL(sender.url);
    const domain = url.hostname;
    chrome.storage.sync.get(['whitelistDomains'], (result) => {
      const whitelisted = (result.whitelistDomains || []).includes(domain);
      sendResponse({ whitelisted });
    });
    return true;
  }

  if (request.action === 'checkKeywordBlocklist') {
    chrome.storage.sync.get(['keywordBlocklist'], (result) => {
      sendResponse({
        keywords: result.keywordBlocklist || []
      });
    });
    return true;
  }

  if (request.action === 'unlockExtension') {
    if (request.password) {
      chrome.storage.sync.get(['password', 'passwordProtected'], (result) => {
        if (result.passwordProtected && result.password === request.password) {
          isUnlocked = true;
          sendResponse({ success: true });
        } else {
          sendResponse({ success: false });
        }
      });
    }
    return true;
  }

  if (request.action === 'isUnlocked') {
    sendResponse({ unlocked: isUnlocked });
    return true;
  }

  if (request.action === 'lockExtension') {
    isUnlocked = false;
    sendResponse({ success: true });
    return true;
  }

  if (request.action === 'checkEnabled') {
    chrome.storage.sync.get(['enabled'], (result) => {
      sendResponse({ enabled: result.enabled !== false });
    });
    return true;
  }
});

// Update badge when settings change
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && changes.enabled) {
    updateBadge(changes.enabled.newValue);
  }
});

function updateBadge(enabled) {
  if (enabled === false) {
    chrome.action.setBadgeText({ text: 'OFF' });
    chrome.action.setBadgeBackgroundColor({ color: '#888' });
  } else {
    chrome.action.setBadgeText({ text: '' });
  }
}
