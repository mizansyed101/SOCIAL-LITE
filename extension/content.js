// Content script to capture inspiration from the current page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "captureInspiration") {
    const selection = window.getSelection().toString();
    const data = {
      title: document.title,
      url: window.location.href,
      content: selection || document.body.innerText.substring(0, 1000), // Fallback if no selection
      timestamp: new Date().toISOString()
    };
    sendResponse(data);
  }
});
