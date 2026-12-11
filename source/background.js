console.log("background script has started!");



// Function to update scripts based on policy
async function updateScriptsFromPolicy() {
  chrome.storage.managed.get(['urlList','allUrlsQuery','websiteRequestForm'], async (data) => {
    const urls = data.urlList || [];
    const allUrlsQuery = data.allUrlsQuery;
    const formUrl = data.websiteRequestForm;

    // Remove old dynamic scripts first
    const existingScripts = await chrome.scripting.getRegisteredContentScripts();
    if (existingScripts.length > 0) {
      console.log("scripts exist. unregistering scripts...");
      await chrome.scripting.unregisterContentScripts();
    }

    var scripts = [];

    // Register <all_urls> script if needed
    if (allUrlsQuery) {
      console.log("query detected for all urls. registering script...");
      
      scripts.push({
        id: "allurls-script",
        js: ["allUrls.js"],
        matches: ["<all_urls>"],
        runAt: "document_idle",
        matchOriginAsFallback: true
      });
    }

    // Register new ones if URLs exist
    if (urls.length > 0) {
      console.log("new scripts detected. registering scripts...");
      
      scripts.push({
        id: "managed-script",
        js: ["content.js"],
        matches: urls,
        runAt: "document_idle"
      });

      console.log("Scripts to add:", scripts);
    }

    if (formUrl) {
      console.log("request form detected. registering formFiller script");

      scripts.push({
        id: "formFiller-script",
        js: ["formFiller.js"],
        matches: [formUrl],
        runAt: "document_idle"
      })
    }
    
    if (scripts.length > 0) {
      chrome.scripting.registerContentScripts(scripts);
    }
  });
}

// Run on startup and when storage changes
chrome.runtime.onInstalled.addListener(updateScriptsFromPolicy);
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'managed') updateScriptsFromPolicy();
});

// Add listener for Hard Block tab closing
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("message received", message, sender, sendResponse);
  if (message.storageGet) {
    if (typeof message.storageLocation !== 'undefined') {
      if (typeof message.storageKey !== 'undefined') {
        chrome.storage[message.storageLocation].get(message.storageKey)
          .then((response) => sendResponse({ storageValue: response[message.storageKey] }));
        
        return true;
      }
    }
    sendResponse({storageGetFailed: true});
  }
  else if (message.blockThis) {
    const redirectUrl = chrome.runtime.getURL("blocked.html");
    const tabProperties = {
      url: redirectUrl
    }
    chrome.storage.session.set({ blockedUrl: sender.tab.url });
    chrome.tabs.update(sender.tab.id, tabProperties);
  }
})