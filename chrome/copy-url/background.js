// The shortcut and the icon click grant activeTab: it lets us read tab.url and show
// the toast in that one tab, without asking for access to all websites.
chrome.commands.onCommand.addListener((command, tab) => {
  if (command === "copy-url") copyUrl(tab);
});
chrome.action.onClicked.addListener(copyUrl);

async function copyUrl(tab) {
  if (!tab?.url) return;
  // Service workers with clipboardWrite can use navigator.clipboard since Chrome 157.
  await navigator.clipboard.writeText(tab.url);
  // Chrome blocks scripts on its own pages (chrome://, the Web Store); the copy still worked.
  chrome.scripting
    .executeScript({ target: { tabId: tab.id }, func: showToast })
    .catch(() => {});
}

// Runs inside the page. A shadow root keeps the page's CSS out of the toast.
function showToast() {
  document.getElementById("copy-tab-url-toast")?.remove();
  const host = document.createElement("div");
  host.id = "copy-tab-url-toast";
  const root = host.attachShadow({ mode: "closed" });
  root.innerHTML = `
    <style>
      div {
        position: fixed; top: 16px; left: 50%; z-index: 2147483647;
        transform: translate(-50%, -8px); opacity: 0;
        transition: opacity .15s, transform .15s;
        padding: 8px 14px; border-radius: 8px;
        font: 500 14px/1.4 -apple-system, system-ui, sans-serif;
        background: #fff; color: #1f2328; border: 1px solid #d0d7de;
        box-shadow: 0 4px 12px rgb(0 0 0 / .15);
      }
      div.show { opacity: 1; transform: translate(-50%, 0); }
      @media (prefers-color-scheme: dark) {
        div { background: #2b2d31; color: #f0f0f0; border-color: #45474d; }
      }
    </style>
    <div>✓ URL copied</div>`;
  document.documentElement.append(host);
  const toast = root.querySelector("div");
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => toast.classList.remove("show"), 1500);
  setTimeout(() => host.remove(), 1700);
}
