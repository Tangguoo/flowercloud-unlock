"use strict";
const input = document.getElementById("url");
const msg = document.getElementById("msg");

chrome.storage.local.get(["fcProductUrl"], (saved) => {
  if (saved && saved.fcProductUrl) input.value = saved.fcProductUrl;
});

document.getElementById("save").addEventListener("click", () => {
  const value = input.value.trim();
  let ok = false;
  try {
    const u = new URL(value);
    ok =
      u.protocol === "https:" &&
      u.hostname === "flowercloud.net" &&
      u.searchParams.get("action") === "productdetails" &&
      !!u.searchParams.get("id");
  } catch {}
  if (!ok) {
    msg.style.color = "#b00020";
    msg.textContent = "連結不對，請貼完整的產品頁連結（要包含 action=productdetails&id=數字）。";
    return;
  }
  chrome.storage.local.set({ fcProductUrl: value }, () => {
    msg.style.color = "#137333";
    msg.textContent = "已儲存。擴充會在 5 分鐘內自動打開守護分頁開始工作；第一次請手動登入一次，之後自動登入。";
  });
});
