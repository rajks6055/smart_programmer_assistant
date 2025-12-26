chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "GET_SELECTED_TEXT") {
    const selectedText = window.getSelection().toString();
    
    if (selectedText) {
      sendResponse({ success: true, code: selectedText });
    } else {
      // Fallback: Get all code blocks if nothing is selected
      const allCode = Array.from(document.querySelectorAll('code, pre'))
                           .map(el => el.innerText)
                           .join('\n');
      sendResponse({ success: true, code: allCode || "No code found!" });
    }
  }
});