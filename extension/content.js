(() => {
  "use strict";

  // 只處理使用者在設定頁填入的產品頁，其他 FlowerCloud 頁面完全不動。
  const params = new URLSearchParams(location.search);
  if (params.get("action") !== "productdetails") return;

  const KEY_NEXT = "fcUnlock.nextReloadAt";
  const KEY_PHASE = "fcUnlock.phase"; // "wait10" = 剛解鎖，等 10 分鐘；"wait2" = 已到檢查點但還沒鎖，每 2 分鐘確認
  const KEY_LAST_CLICK = "fcUnlock.lastClickAt";
  const BUTTON_TEXTS = ["打开订阅更新开关", "打開訂閱更新開關"];
  const TEN_MIN = 10 * 60 * 1000;
  const TWO_MIN = 2 * 60 * 1000;

  const now = () => Date.now();
  const inHours = () => {
    const h = new Date().getHours();
    return h >= 8 || h < 2; // 08:00–凌晨 02:00，筆記本本地時間；02:00–08:00 不跑
  };

  function badge(text, warn) {
    let el = document.getElementById("fc-unlock-badge");
    if (!el) {
      el = document.createElement("div");
      el.id = "fc-unlock-badge";
      el.style.cssText =
        "position:fixed;right:12px;bottom:12px;z-index:2147483647;" +
        "padding:6px 10px;border-radius:8px;font-size:12px;line-height:1.4;" +
        "color:#fff;background:rgba(30,30,30,.82);pointer-events:none;" +
        "font-family:system-ui,-apple-system,'Segoe UI',sans-serif";
      document.body.appendChild(el);
    }
    el.style.background = warn ? "rgba(160,30,30,.9)" : "rgba(30,30,30,.82)";
    el.textContent = text;
  }

  const fmt = (t) =>
    new Date(t).toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", hour12: false });

  function findButton() {
    const els = document.querySelectorAll("button, a, input[type='button'], input[type='submit']");
    for (const el of els) {
      const text = (el.innerText || el.value || "").trim();
      if (BUTTON_TEXTS.some((t) => text.includes(t))) return el;
    }
    return null;
  }

  function looksLikeLoginPage() {
    // 產品頁可能藏有改密碼之類的隱藏密碼欄位，只認「看得見」的密碼欄位才是登入頁。
    const inputs = document.querySelectorAll("input[type='password']");
    for (const el of inputs) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && el.offsetParent !== null) return true;
    }
    return false;
  }

  function scheduleReload(at, phase) {
    localStorage.setItem(KEY_NEXT, String(at));
    localStorage.setItem(KEY_PHASE, phase);
    badge(`FlowerCloud 自動解鎖運行中 · 下次檢查 ${fmt(at)}`);
  }

  function tick() {
    if (!inHours()) {
      badge("FlowerCloud 自動解鎖 · 02:00–08:00 休息中");
      return;
    }
    const next = Number(localStorage.getItem(KEY_NEXT) || 0);
    if (next && now() >= next) {
      localStorage.removeItem(KEY_NEXT);
      location.reload();
    }
  }

  function main() {
    if (!inHours()) {
      badge("FlowerCloud 自動解鎖 · 02:00–08:00 休息中");
      setInterval(tick, 30 * 1000);
      return;
    }

    if (looksLikeLoginPage()) {
      // 登入過期：擴充自己輸入密碼、自己點「登录」。
      // 密碼只存在這台電腦 Chrome 的擴充儲存裡，不上傳。
      // 第一次還沒記住時，請本人手動登入一次，擴充會在送出時記住，之後全自動。
      // 1 小時內最多自動登入 3 次，避免密碼錯誤時反覆嘗試被鎖帳號。
      localStorage.removeItem(KEY_NEXT);
      const pwEl = [...document.querySelectorAll("input[type='password']")].find(
        (el) => el.getBoundingClientRect().width > 0 && el.offsetParent !== null
      );
      const emailEl = document.querySelector(
        "input[type='email'], input[name='username'], input[name='email']"
      );
      const loginBtn = [...document.querySelectorAll("button, input[type='submit']")].find(
        (el) => /登录|登入|login/i.test((el.innerText || el.value || "").trim())
      );
      // 本人手動登入時記住帳密（只存本機擴充儲存）。
      const capture = () => {
        if (pwEl && pwEl.value) {
          chrome.storage.local.set({
            fcEmail: emailEl ? emailEl.value : "",
            fcPassword: pwEl.value,
          });
        }
      };
      if (loginBtn) loginBtn.addEventListener("click", capture, true);
      if (pwEl && pwEl.form) pwEl.form.addEventListener("submit", capture, true);

      const KEY_LOGIN_TRIES = "fcUnlock.loginTries";
      let tries = [];
      try {
        tries = JSON.parse(localStorage.getItem(KEY_LOGIN_TRIES) || "[]");
      } catch {}
      tries = tries.filter((t) => now() - t < 60 * 60 * 1000);
      if (tries.length >= 3) {
        badge("FlowerCloud 自動解鎖 · 自動登入失敗多次，請手動登入一次", true);
        return;
      }
      badge("FlowerCloud 自動解鎖 · 登入過期，正在自動登入…", true);
      chrome.storage.local.get(["fcEmail", "fcPassword"], (saved) => {
        if (saved && saved.fcPassword) {
          if (emailEl && saved.fcEmail) {
            emailEl.value = saved.fcEmail;
            emailEl.dispatchEvent(new Event("input", { bubbles: true }));
          }
          if (pwEl) {
            pwEl.value = saved.fcPassword;
            pwEl.dispatchEvent(new Event("input", { bubbles: true }));
          }
          tries.push(now());
          localStorage.setItem(KEY_LOGIN_TRIES, JSON.stringify(tries));
          setTimeout(() => {
            if (loginBtn) loginBtn.click();
            else if (pwEl && pwEl.form) pwEl.form.requestSubmit();
          }, 500);
        } else {
          badge("FlowerCloud 自動解鎖 · 請手動登入一次，之後自動登入", true);
        }
      });
      return;
    }

    localStorage.removeItem("fcUnlock.loginTries"); // 已登入，重置自動登入次數
    const btn = findButton();
    if (btn) {
      const lastClick = Number(localStorage.getItem(KEY_LAST_CLICK) || 0);
      if (now() - lastClick > TWO_MIN) {
        localStorage.setItem(KEY_LAST_CLICK, String(now()));
        btn.click();
        badge("FlowerCloud 自動解鎖 · 已點擊打開訂閱更新開關");
        // 點完等 10 分鐘再刷新確認，符合約定節奏。
        scheduleReload(now() + TEN_MIN, "wait10");
      } else {
        // 剛點過但按鈕還在：不連點，2 分鐘後刷新再看。
        scheduleReload(now() + TWO_MIN, "wait2");
      }
    } else {
      // 沒有按鈕 = 訂閱開著。剛解鎖後第一次檢查若還沒鎖，改每 2 分鐘確認，直到按鈕出現。
      scheduleReload(now() + TWO_MIN, "wait2");
    }
    setInterval(tick, 30 * 1000);
  }

  chrome.storage.local.get(["fcProductUrl"], (saved) => {
    let wantId = null;
    try { wantId = new URL(saved.fcProductUrl).searchParams.get("id"); } catch {}
    if (!wantId) {
      badge("FlowerCloud 自動解鎖 · 請先在擴充功能設定頁填入產品頁連結", true);
      return;
    }
    if (params.get("id") !== wantId) return;
    main();
  });
})();
