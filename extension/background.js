// Background service worker for the SocialPilot Curator extension
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "saveInspiration") {
    // Forward the captured data to our Next.js API
    fetch("http://localhost:3000/api/inspiration", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request.data),
    })
    .then(response => response.json())
    .then(result => {
      sendResponse({ success: true, result });
    })
    .catch(error => {
      console.error("Capture Error:", error);
      sendResponse({ success: false, error: error.message });
    });
    
    return true; // Keep message channel open for async fetch
  }
});
