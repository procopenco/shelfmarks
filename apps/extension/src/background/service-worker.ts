// MV3 service worker — event-driven, no persistent state
// All sync and UI logic lives in the side panel React app

chrome.action.onClicked.addListener((tab) => {
  if (tab.windowId !== undefined) {
    chrome.sidePanel.open({ windowId: tab.windowId });
  }
});
