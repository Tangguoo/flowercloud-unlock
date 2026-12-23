// FlowerCloud 自動解鎖 · 後台守護
// Chrome 開著時，每 5 分鐘檢查一次（08:00–凌晨 02:00）：
// 只允許存在一個守護分頁。產品頁分頁不見了，就在後台開一個（不搶焦點）；
// 跳轉產生新分頁、多出舊分頁時，只保留一個，其餘關掉。
// Chrome 整個關掉時擴充無法運行，重新打開 Chrome 後會自動恢復檢查。

// 產品頁連結由使用者在設定頁填入，存在擴充儲存裡。
const ALARM = "fcUnlock.guard";
const CHECK_MINUTES = 5;

function inHours() {
  const h = new Date().getHours();
  return h >= 8 || h < 2; // 電腦本地時間，02:00–08:00 不跑
}

function productIdOf(url) {
  try {
    const u = new URL(url || "");
    return u.searchParams.get("action") === "productdetails"
      ? u.searchParams.get("id")
      : null;
  } catch {
    return null;
  }
}

async function ensureTab() {
  if (!inHours()) return;
  const { fcProductUrl } = await chrome.storage.local.get(["fcProductUrl"]);
  const wantId = productIdOf(fcProductUrl);
  if (!wantId) return; // 還沒設定產品頁，先不做任何事
  const isProduct = (t) => productIdOf(t.url) === wantId;
  const tabs = await chrome.tabs.query({
    url: "https://flowercloud.net/*",
  });
  // 守護分頁 = 釘選的 FlowerCloud 分頁，或開著產品頁的分頁。
  // 你自己手動開的其他 FlowerCloud 頁面（非釘選、非產品頁）不算、不碰。
  const guards = tabs.filter((t) => t.pinned || isProduct(t));
  if (guards.length === 0) {
    await chrome.tabs.create({ url: fcProductUrl, active: false, pinned: true });
    return;
  }
  // 只留一個：優先留「產品頁＋釘選」，其次產品頁，再其次釘選的舊分頁。
  const score = (t) => (isProduct(t) ? 2 : 0) + (t.pinned ? 1 : 0);
  guards.sort((a, b) => score(b) - score(a));
  const keep = guards[0];
  const extra = guards.slice(1).map((t) => t.id);
  if (extra.length) await chrome.tabs.remove(extra);
  if (!keep.pinned) await chrome.tabs.update(keep.id, { pinned: true });
}

function arm() {
  chrome.alarms.create(ALARM, { periodInMinutes: CHECK_MINUTES });
  ensureTab();
}

chrome.runtime.onInstalled.addListener(arm);
chrome.runtime.onStartup.addListener(arm);
chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === ALARM) ensureTab();
});
// 分頁跳轉（例如登入過期跳到登入頁、或跳出新分頁）時立刻清理，不等 5 分鐘。
chrome.tabs.onUpdated.addListener((tabId, info, tab) => {
  if (info.url && (tab.url || "").startsWith("https://flowercloud.net/")) {
    ensureTab();
  }
});
chrome.tabs.onCreated.addListener((tab) => {
  if ((tab.url || tab.pendingUrl || "").startsWith("https://flowercloud.net/")) {
    ensureTab();
  }
});
