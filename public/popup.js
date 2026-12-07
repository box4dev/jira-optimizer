/**
 * Popup script for Jira Optimizer Extension (Sunset Release v1.4.0)
 */

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const message = chrome.i18n.getMessage(key);
    if (message) {
      el.textContent = message;
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  const uiLanguage = chrome.i18n.getUILanguage();
  document.documentElement.lang = uiLanguage;

  applyI18n();

  if (window.ThemeManager) {
    await window.ThemeManager.loadAndApplyTheme();
  }

  const openSunsetBtn = document.getElementById('openSunsetPage');
  if (openSunsetBtn) {
    openSunsetBtn.addEventListener('click', () => {
      chrome.tabs.create({ url: chrome.runtime.getURL('sunset.html') });
    });
  }
});
