const notice = document.querySelector("#notice");
let timeout;
document.querySelectorAll("pre").forEach((pre) => {
  const box = document.createElement("div");
  box.className = "snippet";
  pre.before(box);
  const tools = document.createElement("div");
  tools.className = "tools";
  tools.textContent = "BASH";
  const copy = document.createElement("button");
  copy.type = "button";
  copy.setAttribute("aria-label", "Copy: " + pre.closest("article").querySelector("h3").textContent);
  copy.innerHTML = '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M13 5V3H3v10h2"/></svg>Copy';
  tools.append(copy);
  box.append(tools, pre);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      notice.textContent = "Commands copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = "Selected. Press Ctrl+C or Command+C to copy.";
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => { notice.textContent = ""; }, 2800);
  });
});
