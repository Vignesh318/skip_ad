# Auto Skip YouTube Ads Extension

This extension automatically clicks the "Skip Ad" button on YouTube as soon as it appears.

## How to Install (Chrome / Edge / Brave)

1. Open your browser and go to `chrome://extensions` (or `edge://extensions` for Microsoft Edge).
2. Enable **Developer mode** (toggle switch in the top right corner).
3. Click on **Load unpacked**.
4. Select the `skip_ad` folder that contains these files.
5. The extension is now active! Open any YouTube video with ads to test.

## How it works
The extension injects a content script into YouTube pages. It uses a `MutationObserver` to watch for changes in the video player and automatically clicks any element matching YouTube's skip button selectors or containing the text "Skip Ad".
