console.log("Running FormFiller code");

async function fillBlockedURL() {
    var blockedUrl;
    try {
        blockedUrl = (await chrome.runtime.sendMessage({storageGet: true, storageLocation: "session", storageKey: "blockedUrl"})).storageValue;
    }
    catch(error) {
        console.error("Failed to get blocked URL", error);
        return;
    }

    console.log("Blocked URL: " + blockedUrl);

    var forms = document.forms;
    var inputs = forms[0].elements;

    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].name == "entry.1362990770") {
            inputs[i].value = blockedUrl;
            return;
        }
    }
};

function hideElement(item) {
    console.log("Hiding Element:", item);
	item.style.display = "none";
};

function elementSearch() {
    const elements = document.querySelectorAll("div[data-params*='Website URL']")
    elements.forEach(hideElement);
};

// Run Functions
elementSearch();
fillBlockedURL();