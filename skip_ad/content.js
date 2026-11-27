/**
 * Auto Skip YouTube Ads - Content Script
 */

function skipAd() {
  // Common selectors for YouTube skip buttons
  const selectors = [
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button-container",
    ".ytp-ad-overlay-close-button"
  ];

  selectors.forEach(selector => {
    const skipButton = document.querySelector(selector);
    if (skipButton) {
      console.log("YouTube Auto-Skip: Found skip button, clicking...");
      skipButton.click();
    }
  });

  // Fallback: Look for elements containing "Skip Ad" text
  const buttons = document.querySelectorAll('button, div, span');
  for (const btn of buttons) {
    if (btn.innerText && (btn.innerText.includes('Skip Ad') || btn.innerText.includes('Skip Ads'))) {
        // Ensure it's not hidden
        if (btn.offsetParent !== null) {
            console.log("YouTube Auto-Skip: Found skip button by text, clicking...");
            btn.click();
        }
    }
  }
}

// Use MutationObserver to detect when ads appear
const observer = new MutationObserver((mutations) => {
  skipAd();
});

// Start observing the body for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Initial check
skipAd();

console.log("YouTube Auto-Skip extension active.");
