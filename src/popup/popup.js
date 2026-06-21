/**
 * Popup Script
 * Handles popup UI interactions
 */

document.addEventListener('DOMContentLoaded', async () => {
  await initPopup();
});

async function initPopup() {
  const enableToggle = document.getElementById('enableToggle');
  const settingsBtn = document.getElementById('settingsBtn');
  const whitelistBtn = document.getElementById('whitelistBtn');
  const openSettingsLink = document.getElementById('openSettings');
  const passwordSection = document.getElementById('passwordSection');
  const unlockBtn = document.getElementById('unlockBtn');
  const passwordInput = document.getElementById('passwordInput');

  // Load settings
  const settings = await chrome.storage.sync.get([
    'enabled',
    'passwordProtected',
    'blockedCount'
  ]);

  // Set toggle state
  enableToggle.checked = settings.enabled !== false;

  // Show password section if protected
  if (settings.passwordProtected) {
    passwordSection.style.display = 'block';
    document.getElementById('mainContent').style.opacity = '0.5';
    document.getElementById('mainContent').style.pointerEvents = 'none';
  }

  // Update blocked count
  const blockedCount = settings.blockedCount || 0;
  document.getElementById('blockedCount').textContent = blockedCount.toString();

  // Toggle enable/disable
  enableToggle.addEventListener('change', async (e) => {
    const enabled = e.target.checked;
    await chrome.storage.sync.set({ enabled });
    
    const statusText = document.getElementById('statusText');
    statusText.textContent = enabled ? 'Active' : 'Disabled';
    statusText.style.color = enabled ? '#4caf50' : '#f44336';
  });

  // Open settings page
  settingsBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });

  // Open whitelist page
  whitelistBtn.addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
    // TODO: Add tab switching in options page
  });

  // Open settings link
  openSettingsLink.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
  });

  // Handle password unlock
  unlockBtn.addEventListener('click', async () => {
    const password = passwordInput.value;
    const result = await chrome.runtime.sendMessage({
      action: 'unlockExtension',
      password: password
    });

    if (result.success) {
      passwordSection.style.display = 'none';
      document.getElementById('mainContent').style.opacity = '1';
      document.getElementById('mainContent').style.pointerEvents = 'auto';
    } else {
      passwordInput.value = '';
      passwordInput.placeholder = '❌ Wrong password';
      passwordInput.style.borderColor = '#f44336';
      setTimeout(() => {
        passwordInput.placeholder = 'Enter password';
        passwordInput.style.borderColor = '#ffc107';
      }, 2000);
    }
  });

  // Allow Enter key to unlock
  passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      unlockBtn.click();
    }
  });
}
