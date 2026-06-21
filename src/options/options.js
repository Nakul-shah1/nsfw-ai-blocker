/**
 * Options Page Script
 * Handles dashboard settings management
 */

document.addEventListener('DOMContentLoaded', async () => {
  await initOptions();
});

async function initOptions() {
  setupTabNavigation();
  await loadSettings();
  setupEventListeners();
}

/**
 * Setup tab navigation
 */
function setupTabNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const tabId = item.dataset.tab;
      
      // Remove active class from all items and tabs
      navItems.forEach(i => i.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
      
      // Add active class to clicked item and corresponding tab
      item.classList.add('active');
      document.getElementById(tabId).classList.add('active');
    });
  });
}

/**
 * Load all settings from storage
 */
async function loadSettings() {
  const settings = await chrome.storage.sync.get([
    'enabled',
    'blockAction',
    'sensitivity',
    'whitelistDomains',
    'keywordBlocklist',
    'passwordProtected',
    'analyticsEnabled',
    'useWebGPU'
  ]);

  // General Settings
  document.getElementById('extensionEnabled').checked = settings.enabled !== false;
  
  const blockActionRadios = document.querySelectorAll('input[name="blockAction"]');
  blockActionRadios.forEach(radio => {
    radio.checked = radio.value === (settings.blockAction || 'blur');
  });

  document.getElementById('useWebGPU').checked = settings.useWebGPU !== false;

  // Sensitivity
  const sensitivity = settings.sensitivity || 0.6;
  document.getElementById('sensitivitySlider').value = sensitivity;
  updateSensitivityDisplay(sensitivity);

  // Whitelist
  const whitelistDomains = settings.whitelistDomains || [];
  renderWhitelistItems(whitelistDomains);

  // Keywords
  const keywords = settings.keywordBlocklist || [];
  renderKeywordItems(keywords);

  // Security
  document.getElementById('passwordProtected').checked = settings.passwordProtected || false;
  updatePasswordSection(settings.passwordProtected);

  // Analytics
  document.getElementById('analyticsEnabled').checked = settings.analyticsEnabled !== false;
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // General Settings
  document.getElementById('extensionEnabled').addEventListener('change', async (e) => {
    await chrome.storage.sync.set({ enabled: e.target.checked });
    showToast('Settings saved', 'success');
  });

  document.querySelectorAll('input[name="blockAction"]').forEach(radio => {
    radio.addEventListener('change', async (e) => {
      await chrome.storage.sync.set({ blockAction: e.target.value });
      showToast('Block action updated', 'success');
    });
  });

  document.getElementById('useWebGPU').addEventListener('change', async (e) => {
    await chrome.storage.sync.set({ useWebGPU: e.target.checked });
    showToast('GPU acceleration ' + (e.target.checked ? 'enabled' : 'disabled'), 'success');
  });

  // Sensitivity
  document.getElementById('sensitivitySlider').addEventListener('input', async (e) => {
    const value = parseFloat(e.target.value);
    await chrome.storage.sync.set({ sensitivity: value });
    updateSensitivityDisplay(value);
  });

  // Sensitivity Presets
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const sensitivity = parseFloat(e.currentTarget.dataset.sensitivity);
      document.getElementById('sensitivitySlider').value = sensitivity;
      await chrome.storage.sync.set({ sensitivity });
      updateSensitivityDisplay(sensitivity);
      
      // Update active state
      document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      showToast('Sensitivity preset applied', 'success');
    });
  });

  // Whitelist Domain
  document.getElementById('addDomainBtn').addEventListener('click', addDomain);
  document.getElementById('domainInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addDomain();
  });

  // Add Keyword
  document.getElementById('addKeywordBtn').addEventListener('click', addKeyword);
  document.getElementById('keywordInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addKeyword();
  });

  // Password Protection
  document.getElementById('passwordProtected').addEventListener('change', (e) => {
    updatePasswordSection(e.target.checked);
  });

  document.getElementById('savePasswordBtn').addEventListener('click', savePassword);

  // Analytics
  document.getElementById('analyticsEnabled').addEventListener('change', async (e) => {
    await chrome.storage.sync.set({ analyticsEnabled: e.target.checked });
    showToast('Analytics preference updated', 'success');
  });
}

/**
 * Update sensitivity display and description
 */
function updateSensitivityDisplay(value) {
  document.getElementById('sensitivityValue').textContent = value.toFixed(2);
  
  let description = '';
  if (value < 0.4) {
    description = 'Low sensitivity - catches obvious content only, some NSFW content may pass through';
  } else if (value < 0.7) {
    description = 'Medium sensitivity - balances detection accuracy with false positives (recommended)';
  } else {
    description = 'High sensitivity - catches more borderline content, may have more false positives';
  }
  
  document.getElementById('sensitivityDesc').textContent = description;
}

/**
 * Render whitelist items
 */
async function renderWhitelistItems(domains) {
  const container = document.getElementById('whitelistContainer');
  container.innerHTML = '';

  if (domains.length === 0) {
    container.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No domains added yet</p>';
    return;
  }

  domains.forEach(domain => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <span>${domain}</span>
      <button class="btn btn-danger" data-domain="${domain}">Remove</button>
    `;
    
    item.querySelector('.btn-danger').addEventListener('click', async () => {
      const updated = domains.filter(d => d !== domain);
      await chrome.storage.sync.set({ whitelistDomains: updated });
      renderWhitelistItems(updated);
      showToast(`${domain} removed from whitelist`, 'success');
    });
    
    container.appendChild(item);
  });
}

/**
 * Add domain to whitelist
 */
async function addDomain() {
  const input = document.getElementById('domainInput');
  const domain = input.value.trim();

  if (!domain) {
    showToast('Please enter a domain', 'error');
    return;
  }

  // Basic domain validation
  if (!isValidDomain(domain)) {
    showToast('Invalid domain format', 'error');
    return;
  }

  const settings = await chrome.storage.sync.get(['whitelistDomains']);
  let domains = settings.whitelistDomains || [];

  if (domains.includes(domain)) {
    showToast('Domain already whitelisted', 'error');
    return;
  }

  domains.push(domain);
  await chrome.storage.sync.set({ whitelistDomains: domains });
  renderWhitelistItems(domains);
  input.value = '';
  showToast(`${domain} added to whitelist`, 'success');
}

/**
 * Render keyword items
 */
async function renderKeywordItems(keywords) {
  const container = document.getElementById('keywordContainer');
  container.innerHTML = '';

  if (keywords.length === 0) {
    container.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No keywords added yet</p>';
    return;
  }

  keywords.forEach(keyword => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <span>${keyword}</span>
      <button class="btn btn-danger" data-keyword="${keyword}">Remove</button>
    `;
    
    item.querySelector('.btn-danger').addEventListener('click', async () => {
      const updated = keywords.filter(k => k !== keyword);
      await chrome.storage.sync.set({ keywordBlocklist: updated });
      renderKeywordItems(updated);
      showToast(`"${keyword}" removed from blocklist`, 'success');
    });
    
    container.appendChild(item);
  });
}

/**
 * Add keyword to blocklist
 */
async function addKeyword() {
  const input = document.getElementById('keywordInput');
  const keyword = input.value.trim();

  if (!keyword) {
    showToast('Please enter a keyword', 'error');
    return;
  }

  if (keyword.length < 2) {
    showToast('Keyword must be at least 2 characters', 'error');
    return;
  }

  const settings = await chrome.storage.sync.get(['keywordBlocklist']);
  let keywords = settings.keywordBlocklist || [];

  if (keywords.includes(keyword)) {
    showToast('Keyword already added', 'error');
    return;
  }

  keywords.push(keyword);
  await chrome.storage.sync.set({ keywordBlocklist: keywords });
  renderKeywordItems(keywords);
  input.value = '';
  showToast(`"${keyword}" added to blocklist`, 'success');
}

/**
 * Update password section visibility
 */
function updatePasswordSection(enabled) {
  const section = document.getElementById('passwordSection');
  section.style.display = enabled ? 'block' : 'none';
}

/**
 * Save password
 */
async function savePassword() {
  const password = document.getElementById('passwordInput').value;
  const confirm = document.getElementById('passwordConfirm').value;

  if (!password) {
    showToast('Please enter a password', 'error');
    return;
  }

  if (password.length < 4) {
    showToast('Password must be at least 4 characters', 'error');
    return;
  }

  if (password !== confirm) {
    showToast('Passwords do not match', 'error');
    return;
  }

  await chrome.storage.sync.set({ password, passwordProtected: true });
  document.getElementById('passwordInput').value = '';
  document.getElementById('passwordConfirm').value = '';
  showToast('Password saved successfully', 'success');
}

/**
 * Validate domain format
 */
function isValidDomain(domain) {
  const domainRegex = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
  return domainRegex.test(domain);
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
