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

## Installation (step by step)

### Step 1 — Download the extension files

1. At the top of this GitHub page, click the green **Code** button.
2. In the menu that opens, click **Download ZIP**. Your browser downloads a file named `flowercloud-unlock-main.zip`.
3. Find that ZIP file (usually in your **Downloads** folder), right-click it, and choose **Extract All…** (Windows) or double-click it (Mac).
4. You now have a folder named `flowercloud-unlock-main`. Inside it are `README.md` and an `extension` folder.
5. Move the whole `flowercloud-unlock-main` folder somewhere permanent, for example your Documents folder or the D: drive. **Do not delete or rename it afterwards** — Chrome loads the extension from this folder every time it starts. If you delete the folder, the extension stops working.

### Step 2 — Load it into Chrome

1. Open Chrome.
2. In the address bar, type `chrome://extensions` and press Enter.
3. Turn on **Developer mode** — the switch in the top-right corner of the page.
4. Three buttons appear near the top-left. Click **Load unpacked**.
5. A folder picker opens. Navigate into your `flowercloud-unlock-main` folder, select the **`extension`** folder inside it (select the folder itself, don't open it), then click **Select Folder**.
6. A card named **"FlowerCloud 訂閱自動解鎖"** appears in the list. Make sure its switch (bottom-right of the card) is **on**.

That's the installation done. Now do the one-time setup below.

## Setup (one time, step by step)

1. Still on `chrome://extensions`, find the **"FlowerCloud 訂閱自動解鎖"** card and click **Details**.
2. On the details page, click **Extension options**. A settings page opens.
3. In another tab, log in to FlowerCloud and open your product page: 产品服务 → 我的产品与服务 → click your plan. Copy the full URL from the address bar. It looks like:

   ```
   https://flowercloud.net/clientarea.php?action=productdetails&id=123456
   ```

4. Go back to the extension settings page, paste that URL into the box, and click **儲存** (Save). You should see a green "已儲存" message.
5. Wait up to 5 minutes. A pinned FlowerCloud tab opens by itself in the background (you'll see a small pinned tab on the left of the tab bar).
6. Click that pinned tab. If it shows the login page, **log in manually once** with your FlowerCloud email and password. The extension remembers them locally; after this, it logs in by itself whenever the session expires.
7. Look at the bottom-right corner of the page: a black badge **"自動解鎖運行中 · 下次檢查 HH:MM"** means everything is working. You can now ignore that pinned tab completely — don't close it, just leave it there.

From now on, every day 08:00–02:00, it refreshes, logs in, and unlocks by itself.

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

**Does it run on my computer, or on some server?**
Entirely on your own computer, inside your Chrome. It doesn't use any server, and nothing about your account is uploaded anywhere.

**I use the same Chrome account on two computers. Will it sync to the other one?**
No. Chrome syncs bookmarks, passwords, history, and extensions installed from the Chrome Web Store — but not extensions loaded manually with "Load unpacked". This extension only exists on the computer where you installed it, and only runs there. That's actually what you want: if both computers ran it, they'd fight over the same FlowerCloud login. Pick one computer (ideally one that stays on) and let it do the job.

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

## 安裝方法（一步一步來）

### 第一步 — 下載擴充檔案

1. 在這個 GitHub 頁面上方，點綠色的 **Code** 按鈕。
2. 在彈出的選單裡點 **Download ZIP**。瀏覽器會下載一個叫 `flowercloud-unlock-main.zip` 的檔案。
3. 找到這個 ZIP 檔（通常在**下載**資料夾裡），右鍵點它，選**全部解壓縮…**（Windows），或直接雙擊（Mac）。
4. 解壓後會得到一個 `flowercloud-unlock-main` 資料夾，裡面有 `README.md` 和一個 `extension` 資料夾。
5. 把整個 `flowercloud-unlock-main` 資料夾搬到一個固定位置，例如文件資料夾或 D 盤。**之後不要刪掉或改名** — Chrome 每次啟動都是從這個資料夾載入擴充的，刪掉它擴充就不能用了。

### 第二步 — 載入到 Chrome

1. 打開 Chrome。
2. 在網址列輸入 `chrome://extensions`，按 Enter。
3. 打開**開發人員模式** — 頁面右上角的開關。
4. 左上方會出現三個按鈕，點**載入未封裝項目**。
5. 會跳出選擇資料夾的視窗。進到你的 `flowercloud-unlock-main` 資料夾，選取裡面的 **`extension`** 資料夾（選取資料夾本身，不要點進去），然後點**選擇資料夾**。
6. 列表裡會出現一張 **「FlowerCloud 訂閱自動解鎖」** 的卡片，確認它右下角的開關是**開啟**狀態。

安裝完成。接著做下面的一次性設定。

## 首次設定（只做一次，一步一步來）

1. 還在 `chrome://extensions` 頁面，找到 **「FlowerCloud 訂閱自動解鎖」** 卡片，點**詳細資料**。
2. 在詳細資料頁面點**擴充功能選項**，會打開設定頁。
3. 另開一個分頁，登入 FlowerCloud 並打開你的產品頁：产品服务 → 我的产品与服务 → 點進你的套餐。複製網址列的完整連結，長這樣：

   ```
   https://flowercloud.net/clientarea.php?action=productdetails&id=123456
   ```

4. 回到擴充設定頁，把連結貼進輸入框，點**儲存**。看到綠色的「已儲存」訊息就對了。
5. 等最多 5 分鐘，後台會自動打開一個釘選的 FlowerCloud 分頁（分頁列左邊會多一個小小的釘選分頁）。
6. 點開那個釘選分頁。如果顯示登入頁，用你的 FlowerCloud 帳號密碼**手動登入一次**。擴充會在本機記住帳密，之後登入過期都由它自己登入。
7. 看頁面右下角：黑色標籤**「自動解鎖運行中 · 下次檢查 HH:MM」**就代表一切正常。之後那個釘選分頁完全不用管，不要關掉它，放著就好。

從此每天 08:00–凌晨 02:00，它會自己刷新、自己登入、自己解鎖。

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

**它是在我電腦上跑，還是在某個伺服器上跑？**
完全在你自己的電腦、你的 Chrome 裡跑。不經過任何伺服器，你的帳號資料不會上傳到任何地方。

**我兩台電腦登入同一個 Chrome 帳號，它會同步到另一台嗎？**
不會。Chrome 同步的是書籤、密碼、歷史記錄，以及從 Chrome 線上應用程式商店安裝的擴充；用「載入未封裝項目」手動裝的擴充不會同步。這個擴充只存在於你安裝的那台電腦，也只在那台跑。這其實是好事：兩台都跑會互相搶同一個 FlowerCloud 登入。選一台（最好是常開機的那台）負責就好。

**怎麼停掉它？**
到 `chrome://extensions` 停用或移除這個擴充即可，沒有其他要清理的。
