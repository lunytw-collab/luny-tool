/*! LUNY guided checkout help v1, 2026-12-04. No product IDs, payment endpoints or cart-writing implementation. */
(function () {
"use strict";
window.LUNY_CREATE_CHECKOUT_RECOVERY_V1 = function (deps) {

  var t = deps.config;
  var K = deps.rows, h = deps.params, w = deps.clean, T = deps.identityKey;
  var paymentPlan = deps.paymentPlan, O = deps.writeNativeField;
  var M = deps.stopLateGuard, S = deps.publishState;
/* Generic checkout guidance. Host page supplies identity, cart checks and native-field adapters. */
var lunyRecoveryView = null;
var lunyRecoveryTimer = null;
var lunyRecoveryRun = 0;
var lunyRecoveryAttempts = 0;

function lunyRecoveryResult(code, form, bridge, extra) {
  return Object.assign({code:code, form:form, bridge:bridge || null}, extra || {});
}

function lunyRecoveryStateMatches(state, bridge) {
  return !!(state && bridge && state.key === T(bridge) &&
    state.checkoutToken === bridge.checkoutToken && state.total === Number(bridge.total));
}

function lunyRecoveryInspect(form) {
  if (!form || !form.matches("form.one-step-checkout")) return lunyRecoveryResult("SKIP", form);
  var rows = K();
  if (!rows.length) return lunyRecoveryResult("SKIP", form);
  if (window.navigator && window.navigator.onLine === false) return lunyRecoveryResult("OFFLINE", form);

  var bridge;
  try { bridge = JSON.parse(localStorage.getItem(t.bridgeKey) || "null"); }
  catch (error) {
    return lunyRecoveryResult(error && error.name === "SyntaxError" ? "DATA_INVALID" : "STORAGE_BLOCKED", form);
  }
  if (!bridge) return lunyRecoveryResult("DATA_MISSING", form);
  if (!Number.isFinite(Number(bridge.expiresAt)) || Number(bridge.expiresAt) <= Date.now()) {
    return lunyRecoveryResult("DATA_EXPIRED", form);
  }
  if (!/^LUNY-[A-Z0-9-]{12,160}$/i.test(w(bridge.checkoutToken)) ||
      !Number.isInteger(Number(bridge.total)) || Number(bridge.total) < 1) {
    return lunyRecoveryResult("DATA_INVALID", form);
  }

  var params = h();
  var expectedKey = w(window.__LUNY_EXPECTED_CART_REWRITE_KEY__);
  var routeKey = w(params.cartRewriteKey || params.rewriteKey);
  var routeToken = w(params.checkoutToken || params.token);
  var state = window.__LUNY_ONESHOP_AUTO_CART_STATE__;
  var routeMismatch = (expectedKey && expectedKey !== T(bridge)) ||
    (routeKey && routeKey !== T(bridge)) ||
    (routeToken && routeToken !== bridge.checkoutToken) ||
    (params.checkoutTotal && Number(params.checkoutTotal) !== Number(bridge.total)) ||
    (params.luny_qty && Number(params.luny_qty) !== Number(bridge.total)) ||
    (params.configurationId && w(params.configurationId) !== w(bridge.configurationId)) ||
    (params.revision && Number(params.revision) !== Number(bridge.revision)) ||
    (params.syncKey && w(params.syncKey) !== w(bridge.syncKey)) ||
    (params.cartFingerprint && w(params.cartFingerprint) !== w(bridge.cartFingerprint));
  if (routeMismatch || (state && !lunyRecoveryStateMatches(state, bridge))) {
    return lunyRecoveryResult("ORDER_CHANGED", form, bridge);
  }

  // A saved bridge alone is not sufficient to restore a lost success state.
  var completeBridge = !!(w(bridge.configurationId) && Number(bridge.revision) >= 1 &&
    w(bridge.syncKey) && w(bridge.cartFingerprint) && w(bridge.cartRewriteKey));
  var completeRoute = !!(routeKey && routeToken && (params.checkoutTotal || params.luny_qty) &&
    params.configurationId && params.revision && params.syncKey && params.cartFingerprint);
  var strongIdentity = completeBridge && !!(expectedKey || completeRoute);
  var matchedSuccess = lunyRecoveryStateMatches(state, bridge) && state.status === "success";
  if (deps.isBusy() || (state && state.status === "running")) {
    return lunyRecoveryResult("SYNC_PENDING", form, bridge);
  }
  if (!deps.matchesPayment(rows, paymentPlan(bridge))) {
    return lunyRecoveryResult("CART_MISMATCH", form, bridge);
  }

  var note = form.elements.namedItem("Note");
  if (!note || typeof note.matches !== "function" || note.form !== form || note.matches(":disabled")) {
    return lunyRecoveryResult("FORM_NOT_READY", form, bridge);
  }
  var tokens = String(note.value || "").match(/對帳編號[：:]\s*LUNY-[A-Z0-9-]+/gi) || [];
  if (tokens.length > 1) return lunyRecoveryResult("NOTE_CONFLICT", form, bridge);
  if (tokens.length === 1 && tokens[0].split(/[：:]\s*/)[1] !== bridge.checkoutToken) {
    return lunyRecoveryResult("NOTE_CONFLICT", form, bridge);
  }
  if (!tokens.length) {
    return lunyRecoveryResult("NOTE_MISSING", form, bridge, {repairAllowed:matchedSuccess || strongIdentity});
  }
  if (!matchedSuccess) {
    return lunyRecoveryResult("SYNC_LOST", form, bridge, {repairAllowed:strongIdentity});
  }
  return lunyRecoveryResult("OK", form, bridge);
}

function lunyRecoveryTryRepair(form) {
  var result = lunyRecoveryInspect(form);
  if (result.code === "NOTE_MISSING" && result.repairAllowed) {
    var bridge = result.bridge;
    var note = form.elements.namedItem("Note");
    var canonical = String(bridge.note || "");
    var tokens = canonical.match(/對帳編號[：:]\s*LUNY-[A-Z0-9-]+/gi) || [];
    if (tokens.length === 1 && tokens[0].split(/[：:]\s*/)[1] === bridge.checkoutToken) {
      // Write only the actual native Note field; preserve existing customer text.
      O(note, canonical + (String(note.value || "").trim() ? "\n" + note.value : ""));
      result = lunyRecoveryInspect(form);
    }
  }
  if (result.code === "SYNC_LOST" && result.repairAllowed) {
    // Inspect has checked identity, exact payment rows, the native Note and no in-flight writes.
    M();
    S("success", result.bridge, "已重新核對本次付款金額與訂單資料", {stage:"submit_reverified", attempt:0});
    result = lunyRecoveryInspect(form);
  }
  return result;
}

function lunyRecoveryCopy(code) {
  var messages = {
    OFFLINE:["網路暫時中斷", "請先連上 Wi-Fi 或行動網路，再按「重新核對」。", "重新核對", "retry"],
    STORAGE_BLOCKED:["瀏覽器暫時無法保存訂單資料", "請在原本製作設計的瀏覽器開啟 LUNY，再回訂單確認頁繼續。若已在同一瀏覽器，請確認允許網站儲存資料。", "返回訂單確認頁", "confirm"],
    DATA_MISSING:["目前找不到這次結帳的資料", "請返回訂單確認頁。若商品仍在，確認後按「前往正式購物車」；若清單空白，請回原本製作設計的分頁繼續。", "返回訂單確認頁", "confirm"],
    DATA_EXPIRED:["這次結帳已超過有效時間", "請返回訂單確認頁，重新確認商品與金額，再按「前往正式購物車」。", "返回訂單確認頁", "confirm"],
    DATA_INVALID:["訂單資料需要重新整理", "請返回訂單確認頁，確認商品與金額後，再按「前往正式購物車」。", "返回訂單確認頁", "confirm"],
    ORDER_CHANGED:["這個付款頁的資料需要更新", "目前讀到的訂單版本不同。請返回確認頁，核對要購買的商品與金額後繼續，並只使用同一個分頁完成結帳。", "確認最新訂單", "confirm"],
    CART_MISMATCH:["付款金額需要重新核對", "購物車的付款項目與本次報價不同。請返回確認頁核對商品與金額，再按「前往正式購物車」，由系統更新付款項目。", "返回確認頁核對金額", "confirm"],
    NOTE_CONFLICT:["訂單資料需要重新同步", "目前的付款頁含有重複或不同的訂單資料。請返回確認頁，確認商品與金額後，再按「前往正式購物車」。", "返回確認頁重新同步", "confirm"],
    NOTE_MISSING:["訂單資料尚未填入完成", "請按「重新核對」，讓系統補齊訂單資料。若仍未完成，再返回確認頁重新同步。", "重新核對", "retry"],
    SYNC_LOST:["需要再次確認本次付款資料", "請返回訂單確認頁核對商品與金額，再按「前往正式購物車」，就能重新建立這次結帳。", "返回訂單確認頁", "confirm"],
    FORM_NOT_READY:["結帳表單還沒準備完成", "系統正在重新檢查表單，請稍候。檢查完成後，就能繼續填寫與送出。", "檢查中…", "wait"],
    SYNC_PENDING:["正在核對本次訂單", "系統正在同步付款資料，請稍候。核對完成後，會提示您回到結帳表單。", "核對中…", "wait"],
    SYNC_TIMEOUT:["核對時間比預期久", "請先確認網路連線，再按「重新核對」。若仍未完成，可返回確認頁，重新同步付款資料。", "重新核對", "retry"],
    OK:["已完成核對，可以繼續結帳", "請回到結帳表單，確認配送與付款資料後，再按一次「送出」。", "回到結帳表單", "close"]
  };
  return messages[code] || messages.DATA_INVALID;
}

function lunyRecoveryStopWait() {
  lunyRecoveryRun += 1;
  if (lunyRecoveryTimer !== null) clearTimeout(lunyRecoveryTimer);
  lunyRecoveryTimer = null;
}

function lunyRecoveryClose() {
  lunyRecoveryStopWait();
  var view = lunyRecoveryView;
  if (!view) return;
  lunyRecoveryView = null;
  document.removeEventListener("keydown", view.onKey, true);
  view.root.remove();
  if (view.previous && view.previous.isConnected) view.previous.focus({preventScroll:true});
}

function lunyRecoveryBackToConfirm() {
  var view = lunyRecoveryView;
  if (!view) return;
  if (view.result.code === "SYNC_PENDING" || deps.isBusy()) {
    lunyRecoveryShow(lunyRecoveryResult("SYNC_PENDING", view.result.form, view.result.bridge));
    return;
  }
  lunyRecoveryClose();
  // Reuse the current page's return flow, avoiding a reload of the native form.
  if (typeof window.failCheckoutLaunch === "function") {
    window.failCheckoutLaunch("請確認下方商品與金額，再按「前往正式購物車」繼續結帳。");
    var anchor = document.getElementById("checkoutList");
    if (anchor) anchor.scrollIntoView({behavior:"smooth", block:"start"});
  } else {
    window.location.assign("/checkout-confirm");
  }
}

function lunyRecoveryEnsureStyle() {
  if (document.getElementById("lunyCheckoutRecoveryStyleV1")) return;
  var style = document.createElement("style");
  style.id = "lunyCheckoutRecoveryStyleV1";
  style.textContent =
    ".luny-recovery-overlay{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(30,28,26,.48);box-sizing:border-box}"+
    ".luny-recovery-box{width:100%;max-width:430px;max-height:calc(100dvh - 40px);overflow:auto;box-sizing:border-box;background:#fff;border-radius:22px;padding:28px 24px;box-shadow:0 20px 70px #0003;color:#302c28;font-family:Arial,'Microsoft JhengHei',sans-serif;text-align:left}"+
    ".luny-recovery-box h2{margin:0 0 12px;font-size:21px;line-height:1.5;font-weight:700;letter-spacing:0}.luny-recovery-box p{margin:0 0 18px;font-size:15px;line-height:1.85;color:#625b54}"+
    ".luny-recovery-box button,.luny-recovery-box a{box-sizing:border-box;touch-action:manipulation}.luny-recovery-box button{font:600 15px/1.5 Arial,'Microsoft JhengHei',sans-serif;cursor:pointer;min-height:48px;border-radius:12px;padding:12px 16px;border:1px solid #ddd7d0;background:#fff;color:#544c44;white-space:normal}"+
    ".luny-recovery-box button:focus-visible,.luny-recovery-box a:focus-visible{outline:3px solid #71a39a;outline-offset:3px}.luny-recovery-box .luny-recovery-primary{display:block;width:100%;background:#796958;border-color:#796958;color:white}.luny-recovery-box button:disabled{opacity:.65;cursor:wait}"+
    ".luny-recovery-secondary{display:flex;gap:8px;margin-top:10px}.luny-recovery-secondary button{flex:1}.luny-recovery-box small{display:block;margin-top:16px;color:#8a827a;font-size:12px;line-height:1.7}.luny-recovery-support{border-top:1px solid #eee8e2;margin-top:18px;padding-top:16px}.luny-recovery-support a{display:block;text-align:center;background:#edf6f1;color:#306047;text-decoration:none;border-radius:10px;padding:12px;font-size:14px;font-weight:600}.luny-recovery-support button{display:block;width:100%;margin-top:8px;font-size:13px;min-height:40px}.luny-recovery-support small{word-break:break-word;margin-top:8px}";
  document.head.appendChild(style);
}

function lunyRecoveryContactUrl() {
  var links = document.querySelectorAll('a[href]');
  for (var index = 0; index < links.length; index++) {
    try {
      var url = new URL(links[index].href, window.location.href);
      if (url.protocol === "https:" && /^(line\.me|lin\.ee)$/.test(url.hostname)) return url.href;
    } catch (error) {}
  }
  return "";
}

function lunyRecoveryRender(result) {
  var view = lunyRecoveryView;
  if (!view) return;
  var copy = lunyRecoveryCopy(result.code);
  view.result = result;
  view.title.textContent = copy[0];
  view.body.textContent = copy[1];
  view.primary.textContent = copy[2];
  view.primary.disabled = copy[3] === "wait";
  view.action = copy[3];
  view.back.hidden = copy[3] !== "retry";
  view.notice.textContent = result.code === "OK" ? "系統不會自動送出訂單。" : "本次送出已暫停，請依上方提示繼續。";
  view.support.replaceChildren();
  view.support.hidden = lunyRecoveryAttempts < 2 || result.code === "OK" || copy[3] === "wait";
  if (!view.support.hidden) {
    var code = "LUNY-CHECKOUT-" + result.code;
    var url = lunyRecoveryContactUrl();
    if (url) {
      var link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "仍無法完成？聯繫 LINE 客服";
      view.support.appendChild(link);
    }
    var info = document.createElement("small");
    info.textContent = "若需協助，請將問題代碼提供給客服：" + code;
    view.support.appendChild(info);
    if (window.navigator && window.navigator.clipboard && window.navigator.clipboard.writeText) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = "複製問題代碼";
      button.addEventListener("click", function () {
        window.navigator.clipboard.writeText(code).then(function () {
          button.textContent = "已複製問題代碼";
        }).catch(function () { button.textContent = "請長按上方代碼複製"; });
      });
      view.support.appendChild(button);
    }
  }
}

function lunyRecoveryCurrentForm() {
  var form = lunyRecoveryView && lunyRecoveryView.result.form;
  return form && form.isConnected ? form : document.querySelector("form.one-step-checkout");
}

function lunyRecoveryCheckAgain(isAutomatic) {
  lunyRecoveryStopWait();
  if (!lunyRecoveryView) return;
  if (!isAutomatic) lunyRecoveryAttempts += 1;
  var run = lunyRecoveryRun;
  var startedAt = Date.now();
  function check() {
    if (!lunyRecoveryView || run !== lunyRecoveryRun) return;
    var form = lunyRecoveryCurrentForm();
    var result;
    try { result = form ? lunyRecoveryTryRepair(form) : lunyRecoveryResult("FORM_NOT_READY", null); }
    catch (error) { result = lunyRecoveryResult("DATA_INVALID", form); }
    if (result.code === "SKIP") result = lunyRecoveryResult("DATA_MISSING", form);
    if (result.code === "SYNC_PENDING" || result.code === "FORM_NOT_READY") {
      if (Date.now() - startedAt >= 12000) {
        result = lunyRecoveryResult("SYNC_TIMEOUT", form, result.bridge);
      } else {
        lunyRecoveryRender(result);
        lunyRecoveryTimer = setTimeout(check, 300);
        return;
      }
    }
    lunyRecoveryTimer = null;
    lunyRecoveryRender(result);
  }
  check();
}

function lunyRecoveryShow(result) {
  lunyRecoveryStopWait();
  if (lunyRecoveryView) {
    lunyRecoveryRender(result);
  } else {
    lunyRecoveryEnsureStyle();
    var root = document.createElement("div");
    root.className = "luny-recovery-overlay";
    // Static markup only. Order/customer values are never interpolated into HTML.
    root.innerHTML = '<section class="luny-recovery-box" role="dialog" aria-modal="true" aria-labelledby="lunyRecoveryTitle" aria-describedby="lunyRecoveryBody" tabindex="-1">' +
      '<div aria-live="polite" aria-atomic="true"><h2 id="lunyRecoveryTitle"></h2><p id="lunyRecoveryBody"></p></div>' +
      '<button type="button" class="luny-recovery-primary"></button>' +
      '<div class="luny-recovery-secondary"><button type="button" data-recovery-back hidden>返回確認頁</button><button type="button" data-recovery-close>先留在這頁</button></div>' +
      '<small data-recovery-notice></small><div class="luny-recovery-support" hidden></div></section>';
    var box = root.querySelector("section");
    lunyRecoveryView = {
      root:root, box:box, previous:document.activeElement, result:result,
      title:root.querySelector("h2"), body:root.querySelector("p"),
      primary:root.querySelector(".luny-recovery-primary"), back:root.querySelector("[data-recovery-back]"),
      notice:root.querySelector("[data-recovery-notice]"), support:root.querySelector(".luny-recovery-support")
    };
    var view = lunyRecoveryView;
    view.onKey = function (event) {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); lunyRecoveryClose(); return; }
      if (event.key !== "Tab") return;
      var nodes = Array.prototype.filter.call(box.querySelectorAll("button:not(:disabled), a[href]"), function (node) {
        return !node.hidden && !node.closest("[hidden]");
      });
      if (!nodes.length) return;
      var first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === box)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === box)) {
        event.preventDefault(); first.focus();
      }
    };
    view.primary.addEventListener("click", function () {
      if (view.action === "confirm") lunyRecoveryBackToConfirm();
      else if (view.action === "retry") lunyRecoveryCheckAgain(false);
      else if (view.action === "close") lunyRecoveryClose();
    });
    view.back.addEventListener("click", lunyRecoveryBackToConfirm);
    root.querySelector("[data-recovery-close]").addEventListener("click", lunyRecoveryClose);
    document.body.appendChild(root);
    document.addEventListener("keydown", view.onKey, true);
    lunyRecoveryRender(result);
    box.focus({preventScroll:true});
  }
  if (result.code === "SYNC_PENDING" || result.code === "FORM_NOT_READY") lunyRecoveryCheckAgain(true);
}

function lunyNoteGate(event, form) {
  var result;
  try { result = lunyRecoveryTryRepair(form); }
  catch (error) { result = lunyRecoveryResult("DATA_INVALID", form); }
  if (result.code === "OK" || result.code === "SKIP") return;
  event.preventDefault();
  event.stopImmediatePropagation();
  lunyRecoveryAttempts += 1;
  // A reason code contains no email, address, payment data or order token.
  try { console.info("[LUNY] checkout help", {version:"2026-12-03.1", code:result.code}); } catch (error) {}
  try { lunyRecoveryShow(result); }
  catch (error) {
    var copy = lunyRecoveryCopy(result.code);
    window.alert(copy[0] + "。" + copy[1]);
  }
}

return lunyNoteGate;
};
})();
