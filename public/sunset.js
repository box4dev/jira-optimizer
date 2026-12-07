/**
 * Sunset notice page script for Jira Optimizer Extension (v1.4.0)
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
});
