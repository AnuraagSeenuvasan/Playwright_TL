const browserVersion = "Chrome";
function getBrowserVersion() {
    if (browserVersion === "Chrome") {
        let browserVersion = "Edge";
        console.log(`BrowserVersion is: ${browserVersion}`);
    }
    console.log(`Outside block: ${browserVersion}`);
}

getBrowserVersion();

