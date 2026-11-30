// The function that hides a given element
async function hideElements() {
    const query = (await chrome.storage.managed.get("allUrlsQuery")).allUrlsQuery;
    let elements = document.querySelectorAll(query);
    for (let i = 0; i < elements.length; i++) {
        console.log("Hiding Element:", elements[i]);
        elements[i].remove();
    }
}

async function hardBlock() {
    const data = await chrome.storage.managed.get(["hardBlockQuery", "hardBlockBypassUrls"]);

    const query = data.hardBlockQuery;
    const bypassUrls = data.hardBlockBypassUrls;

    if (typeof query == "undefined") {
        return;
    }

    const currentUrl = window.location.href;

    if (typeof bypassUrls != "undefined") {
        for (let i = 0; i < bypassUrls.length; i++) {
            if (currentUrl.includes(bypassUrls[i])) {
                console.log("Current URL is listed as a bypass URL", bypassUrls[i]);
                return;
            }
        }
    }
    

    // Search iframes
    const iframes = document.getElementsByTagName("iframe");

    if (iframes.length > 0) {
        for (let i = 0; i < iframes.length; i++) {
            var elements = iframes[i].contentWindow.document.querySelectorAll(query);
            if (elements.length > 0) {
                sendToBlockPage();
                //break;
            }
        }
    }

    // Search base document
    var elements = document.querySelectorAll(query);

    if (elements.length > 0) {
        sendToBlockPage();
        //break
    }
}

function sendToBlockPage() {
	console.log("Sending to Block Page");
	// Save troubleshooting data to be used by the blocked page
	chrome.storage.local.set({ blockedUrl: window.location.href });

	// Redirect to the blocked page
	var url = chrome.runtime.getURL("blocked.html");

	if (typeof chrome.notifications != 'undefined') {
        const messageOpts = {
            type: "basic",
            title: "Proxy Detected!",
            message: "Looks like there might be a proxy here."
        }
		chrome.notifications.create("ProxyNotification", messageOpts);
	}

	window.close();
    window.open(url);
}

// Run immediately in case it's already there
hideElements();
hardBlock();

// Create an observer to watch for page changes
const observer = new MutationObserver((mutations) => {
    hideElements();
    hardBlock();
});

// Start the observer
setTimeout(() => {
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}, 1000);