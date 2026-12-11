document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("silly_image").addEventListener("click", function() {
        this.src = "rickroll.gif";
    }, { once: true });

    chrome.storage.session.get('blockedUrl', async (data) => {
        const blockedUrl = data.blockedUrl;
        if (typeof blockedUrl !== 'undefined') {
            const returnButton = document.getElementById("return_button")
            returnButton.href = data.blockedUrl;
        }
    });

    chrome.storage.managed.get('websiteRequestForm', async (data) => {
        const formUrl = data.websiteRequestForm;
        if (typeof formUrl === 'undefined') {
            const formElements = document.getElementsByClassName("form");
            for (let i = 0; i < formElements.length; i++) {
                formElements[i].style.display = "none";
            }
        }
        else {
            document.getElementById("form_button").href = formUrl;
        }
    });
})