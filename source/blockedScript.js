document.addEventListener('DOMContentLoaded', function() {
    chrome.storage.local.get('blockedUrl', async (data) => {
        // Get the session data into variables
        var blockedUrl = data.blockedUrl;

        // Fill the troubleshooting data box
        document.getElementById("troubleshoot-data").innerHTML = 
            `URL: ` + blockedUrl
    });
})