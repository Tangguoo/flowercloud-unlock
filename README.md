# FlowerCloud Subscription Auto-Unlock

A small Chrome extension that keeps your FlowerCloud subscription update switch turned on, automatically.

FlowerCloud locks the subscription update switch after a while. When it's locked, your subscription can't update. This extension watches your product page and clicks **"打开订阅更新开关"** (Open subscription update switch) for you whenever it gets locked — no more manual refreshing.

> 中文說明在下方 / Chinese instructions below.

## What it does

- **Auto-unlock** — Checks your product page every 10 minutes. If the unlock button appears, it clicks it. If the subscription is still open, it rechecks every 2 minutes until the button shows up.
- **Auto-login** — FlowerCloud logs you out after about 10 minutes. The extension logs back in by itself. The first time, you log in manually once and it remembers your credentials **locally in your own Chrome** (extension storage). Nothing is uploaded anywhere.
- **One tab only** — Keeps exactly one pinned "guard" tab for the product page. If the tab is closed, it reopens it in the background within 5 minutes. If redirects create extra tabs, the extras are closed automatically. Tabs you open yourself are left alone.
- **Schedule** — Runs every day from **08:00 to 02:00** (your computer's local time). It rests from 02:00 to 08:00.
- **Status badge** — A small badge in the bottom-right corner of the product page shows the current state:
  - Black **"自動解鎖運行中 · 下次檢查 HH:MM"** = working normally.
  - Red badge = something needs your attention; the text says what (for example, log in manually once).

## Requirements

- Google Chrome (or another Chromium browser that supports unpacked extensions)
- A FlowerCloud account with a subscription product
- Chrome must stay open for the extension to work. If you close Chrome, it pauses; reopen Chrome and it resumes by itself within 5 minutes. Locking your computer is fine — it keeps running in the background.

## Installation

1. Download this repository (green **Code** button → **Download ZIP**) and unzip it somewhere permanent. Don't delete the folder afterwards, or the extension will stop working.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the `extension` folder from this repository.
5. The extension **"FlowerCloud 訂閱自動解鎖"** should now appear in the list and be enabled.

## Setup (one time)

1. On the extensions page, click **Details** under the extension, then **Extension options**. (Or right-click the extension icon → **Options**.)
2. Paste your own FlowerCloud product page URL and click **儲存** (Save). It looks like:

   ```
   https://flowercloud.net/clientarea.php?action=productdetails&id=123456
   ```

   How to find it: log in to FlowerCloud → 产品服务 (Products) → 我的产品与服务 (My products) → open your plan. The address bar URL is your product page URL.
3. Within 5 minutes, a pinned FlowerCloud tab opens in the background.
4. **Log in manually once** on that tab. The extension remembers your credentials locally, and from then on it logs in by itself whenever the session expires.
5. Check the badge in the bottom-right corner: black **"自動解鎖運行中"** means you're done. Leave the pinned tab alone and forget about it.

## How to tell it's working

- The pinned product tab stays open with a black badge showing the next check time.
- When the subscription gets locked, the extension clicks the unlock button by itself; you may briefly see "订阅开启成功" (Subscription opened successfully) on the page.
- If the badge turns red, read its text and follow it — usually it just asks you to log in manually once.

## Privacy & safety

- Your email and password are stored **only in your own Chrome's extension storage** on your computer. They are never uploaded, never sent to any server other than FlowerCloud's own login form.
- The extension only runs on `flowercloud.net`. It only does three things: refresh the product page, click the unlock button, and log in when the session expires.
- It does **not** renew, pay, cancel, reset your subscription link, or change any account settings.
- Auto-login is limited to 3 attempts per hour, so a wrong password won't get your account locked by repeated tries.
- The source code is short and readable — feel free to check `extension/content.js` and `extension/background.js` before installing.

## FAQ

**I closed Chrome for hours. Will it recover?**
Yes. Reopen Chrome and within 5 minutes it reopens the guard tab, logs in, and unlocks by itself. (If you reopen between 02:00 and 08:00, it waits until 08:00.)

**My computer is locked but Chrome is open. Does it still run?**
Yes. Locking the screen doesn't stop Chrome; refreshing, logging in, and unlocking all keep working.

**Will it slow down my computer or fill up my tabs?**
No. It refreshes one pinned tab every few minutes and strictly keeps only that one guard tab.

**The badge is red and says auto-login failed.**
Log in manually once on the guard tab. If you changed your FlowerCloud password, this also updates the remembered password.

**How do I stop it?**
Disable or remove the extension at `chrome://extensions`. Nothing else to clean up.

---

# FlowerCloud 訂閱自動解鎖

一個小小的 Chrome 擴充功能，自動幫你保持 FlowerCloud 的訂閱更新開關開啟。

FlowerCloud 過一段時間就會把訂閱更新開關鎖住，鎖住時訂閱就不能更新。這個擴充會盯著你的產品頁，一被鎖就自動幫你點 **「打开订阅更新开关」**，不用再自己反覆刷新頁面。

## 它會做什麼

- **自動解鎖** — 每 10 分鐘檢查一次產品頁。出現解鎖按鈕就自動點擊；訂閱還開著時，每 2 分鐘確認一次，直到按鈕出現。
- **自動登入** — FlowerCloud 大約 10 分鐘就會自動登出。擴充會自己登回去。第一次請手動登入一次，它會把帳密記在**你自己電腦的 Chrome 擴充儲存裡**，不會上傳到任何地方。
- **只留一個分頁** — 只保留一個釘選的產品頁「守護分頁」。分頁被關掉，5 分鐘內會在後台自動重開；跳轉多出來的分頁會自動關掉。你自己手動開的頁面不會被碰。
- **運行時間** — 每天 **08:00 到凌晨 02:00**（電腦本地時間），凌晨 02:00 到早上 08:00 休息。
- **狀態標籤** — 產品頁右下角有個小標籤顯示目前狀態：
  - 黑色 **「自動解鎖運行中 · 下次檢查 HH:MM」** = 正常運行。
  - 紅色標籤 = 需要你處理，文字會寫明要做什麼（例如手動登入一次）。

## 需要什麼

- Google Chrome（或其他支援載入未封裝擴充功能的 Chromium 瀏覽器）
- 一個有訂閱產品的 FlowerCloud 帳號
- Chrome 要保持開啟，擴充才能工作。關掉 Chrome 它就暫停；重開 Chrome 後 5 分鐘內自動恢復。電腦鎖定沒關係，它照樣在後台執行。

## 安裝方法

1. 下載這個倉庫（綠色 **Code** 按鈕 → **Download ZIP**），解壓到一個固定位置。之後不要刪掉這個資料夾，刪了擴充就不能用了。
2. 打開 Chrome，前往 `chrome://extensions`。
3. 打開右上角的**開發人員模式**。
4. 點**載入未封裝項目**，選擇這個倉庫裡的 `extension` 資料夾。
5. 擴充列表裡應該會出現 **「FlowerCloud 訂閱自動解鎖」** 並已啟用。

## 首次設定（只做一次）

1. 在擴充功能頁面，點這個擴充的**詳細資料**，再點**擴充功能選項**。（或右鍵點擴充圖示 → **選項**。）
2. 貼上你自己的 FlowerCloud 產品頁連結，點**儲存**。連結長這樣：

   ```
   https://flowercloud.net/clientarea.php?action=productdetails&id=123456
   ```

   找法：登入 FlowerCloud → 产品服务 → 我的产品与服务 → 點進你的套餐，瀏覽器網址列那條就是。
3. 5 分鐘內，後台會自動打開一個釘選的 FlowerCloud 分頁。
4. 在那個分頁**手動登入一次**。擴充會在本機記住帳密，之後登入過期都由它自己登入。
5. 看右下角標籤：黑色**「自動解鎖運行中」**就完成了。那個釘選分頁不用管它。

## 怎麼知道它在工作

- 釘選的產品頁分頁一直開著，黑色標籤顯示下次檢查時間。
- 訂閱被鎖時它會自己點解鎖按鈕，頁面上可能會短暫出現「订阅开启成功」。
- 標籤變紅就看它的文字照做，通常只是要你手動登入一次。

## 隱私與安全

- 你的帳號密碼**只存在你自己電腦的 Chrome 擴充儲存裡**，不會上傳，除了 FlowerCloud 自己的登入表單，不會送到任何伺服器。
- 擴充只在 `flowercloud.net` 上運行，只做三件事：刷新產品頁、點解鎖按鈕、登入過期時登入。
- 它**不會**續費、付款、取消訂閱、重置訂閱連結，也不會改任何帳戶設定。
- 自動登入每小時最多嘗試 3 次，密碼錯誤也不會因為反覆嘗試把帳號鎖住。
- 原始碼很短、好讀，安裝前歡迎先看 `extension/content.js` 和 `extension/background.js`。

## 常見問題

**我關掉 Chrome 好幾個小時，它還會自己恢復嗎？**
會。重開 Chrome 後 5 分鐘內，它會自己重開守護分頁、自己登入、自己解鎖。（如果在凌晨 02:00–08:00 打開，會等到早上 08:00 才動。）

**電腦鎖定、Chrome 不關，它還會執行嗎？**
會。鎖定只是鎖螢幕，Chrome 在後台還活著，刷新、登入、解鎖都不受影響。

**會不會拖慢電腦、或分頁越來越多？**
不會。它只是每隔幾分鐘刷新一個釘選分頁，而且嚴格只保留那一個守護分頁。

**標籤變紅，說自動登入失敗怎麼辦？**
在守護分頁手動登入一次就好。如果你改過 FlowerCloud 密碼，這次手動登入也會順便更新它記住的密碼。

**怎麼停掉它？**
到 `chrome://extensions` 停用或移除這個擴充即可，沒有其他要清理的。
