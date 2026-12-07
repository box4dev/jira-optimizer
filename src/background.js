/**
 * Background script for Jira Optimizer Extension (Sunset Release v1.4.0)
 * Opens a one-time discontinuation notice page when existing users update.
 */

import { Storage } from './storage.js';

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason !== 'update') {
    return;
  }

  try {
    const result = await Storage.get(['sunsetNoticeShown']);
    if (!result.sunsetNoticeShown) {
      await Storage.set({ sunsetNoticeShown: true });
      chrome.tabs.create({ url: chrome.runtime.getURL('sunset.html') });
    }
  } catch (error) {
    console.error('[Jira Optimizer] Error showing sunset notice:', error);
  }
});
