/* LUNY 水晶貼：單頁 PDF 預覽與正式 PNG 輸出。PNG 沿用既有處理流程。 */
(function bindCrystalPdfUpload() {
  "use strict";
  if (location.pathname.replace(/\/+$/, "") !== "/crystal-stickers") return;

  const pdfJsBase = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/";
  const maxFileBytes = 25 * 1024 * 1024;
  const maxRenderPixels = 16000000;
  const maxPrintSide = 6000;
  const previewSide = 1800;
  const printDpi = 600;
  let modulePromise;
  let selection = null;

  const mainInput = () => document.getElementById("imgFile");
  const fileMeta = () => document.querySelector("#lunyCrystalUXFileDetails #imgFileMeta") ||
    document.getElementById("imgFileMeta");
  const isPdf = file => !!file && (file.type === "application/pdf" || /\.pdf$/i.test(file.name || ""));
  const isPreviewFile = file => !!file && selection?.previewFile === file;

  function withDeadline(promise) {
    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("PDF_TIMEOUT")), 30000);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
  }

  function loadPdfJs() {
    if (!modulePromise) {
      modulePromise = withDeadline(import(pdfJsBase + "legacy/build/pdf.min.mjs"))
        .then(pdfjs => {
          pdfjs.GlobalWorkerOptions.workerSrc = pdfJsBase + "legacy/build/pdf.worker.min.mjs";
          return pdfjs;
        })
        .catch(error => {
          modulePromise = null;
          if (error.message === "PDF_TIMEOUT") throw error;
          throw new Error("PDF_MODULE_UNAVAILABLE", {cause:error});
        });
    }
    return modulePromise;
  }

  function currentFile() {
    return mainInput()?.files?.[0] || null;
  }

  function assertCurrent(pdf) {
    if (selection !== pdf || currentFile() !== (pdf.previewFile || pdf.original)) {
      throw new Error("PDF_SELECTION_CHANGED");
    }
  }

  function releaseSelection() {
    const previous = selection;
    selection = null;
    if (previous?.loadingTask) previous.loadingTask.destroy().catch(() => {});
  }

  async function readPdf(pdf) {
    const file = pdf.original;
    if (!file.size) throw new Error("PDF_EMPTY");
    if (file.size > maxFileBytes) throw new Error("PDF_TOO_LARGE");
    const bytes = new Uint8Array(await withDeadline(file.arrayBuffer()));
    if (!new TextDecoder().decode(bytes.subarray(0, 1024)).includes("%PDF-")) {
      throw new Error("PDF_INVALID");
    }
    pdf.pdfjs = await loadPdfJs();
    assertCurrent(pdf);
    pdf.loadingTask = pdf.pdfjs.getDocument({
      data: bytes,
      stopAtErrors: true,
      enableXfa: false,
      cMapUrl: pdfJsBase + "cmaps/",
      standardFontDataUrl: pdfJsBase + "standard_fonts/",
      iccUrl: pdfJsBase + "iccs/",
      wasmUrl: pdfJsBase + "wasm/",
      canvasMaxAreaInBytes: maxRenderPixels * 4
    });
    const doc = await withDeadline(pdf.loadingTask.promise);
    if (doc.numPages !== 1) throw new Error("PDF_MULTI_PAGE");
    pdf.page = await withDeadline(doc.getPage(1));
    assertCurrent(pdf);
  }

  async function renderPng(pdf, targetScale, maxSide) {
    assertCurrent(pdf);
    const {width, height} = pdf.page.getViewport({scale:1});
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
      throw new Error("PDF_INVALID");
    }
    const scale = Math.min(targetScale, maxSide / Math.max(width, height),
      Math.sqrt(maxRenderPixels / (width * height)));
    const viewport = pdf.page.getViewport({scale});
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    let task;
    try {
      const context = canvas.getContext("2d", {alpha:true});
      if (!context) throw new Error("PDF_CANVAS");
      // Use the existing alpha context instead of PDF.js creating an opaque one.
      task = pdf.page.render({
        canvas: null,
        canvasContext: context,
        viewport,
        transform:[canvas.width / viewport.width, 0, 0, canvas.height / viewport.height, 0, 0],
        background:"rgba(0,0,0,0)",
        annotationMode:pdf.pdfjs.AnnotationMode.DISABLE,
        intent:"print"
      });
      await withDeadline(task.promise);
      assertCurrent(pdf);
      const blob = await withDeadline(new Promise((resolve, reject) => {
        canvas.toBlob(png => png ? resolve(png) : reject(new Error("PDF_PNG_EXPORT")), "image/png");
      }));
      assertCurrent(pdf);
      return {blob, width:canvas.width, height:canvas.height};
    } catch (error) {
      task?.cancel();
      throw error;
    } finally {
      canvas.width = canvas.height = 1;
    }
  }

  function messageFor(error) {
    if (error?.name === "PasswordException") return "無法讀取：請先解除 PDF 的密碼保護。";
    const messages = {
      PDF_EMPTY:"檔案讀取失敗：PDF 沒有內容。",
      PDF_TOO_LARGE:"檔案讀取失敗：PDF 超過 25 MB。",
      PDF_MULTI_PAGE:"檔案讀取失敗：每款限單頁 PDF，請另存要印的那一頁。",
      PDF_MODULE_UNAVAILABLE:"PDF 預覽載入失敗，請重新整理後再試，或上傳 PNG。",
      PDF_TIMEOUT:"PDF 讀取逾時，請簡化檔案後再試，或上傳 PNG。"
    };
    return messages[error?.message] || "無法讀取這份 PDF，請重新匯出單頁 PDF 或 PNG。";
  }

  function showStatus(text) {
    const meta = fileMeta();
    if (meta && meta.textContent !== text) meta.textContent = text;
    window.LUNY_syncCrystalListAvailability?.();
  }

  function allowPdf() {
    const input = mainInput();
    if (input) input.accept = ".png,image/png,.pdf,application/pdf";
  }

  function pngName(original) {
    return (original.name.replace(/\.pdf$/i, "").replace(/[\\/:*?"<>|]+/g, "_") || "水晶貼圖稿") + ".png";
  }

  window.addEventListener("change", async event => {
    const input = mainInput();
    if (event.target !== input) return;
    const file = currentFile();
    if (isPreviewFile(file)) return;
    if (!isPdf(file)) {
      releaseSelection();
      return;
    }

    // Window capture runs before the native Crystal PNG guard and its preview UI.
    event.preventDefault();
    event.stopImmediatePropagation();
    if (selection?.original === file) return;
    releaseSelection();
    const pdf = {original:file, previewFile:null, ready:false};
    selection = pdf;
    window.LUNY_RESOLUTION_CHECKER?.clearForCrystalPdf?.(file.name);
    showStatus(file.name + "｜正在讀取 PDF…");

    try {
      await readPdf(pdf);
      const preview = await renderPng(pdf, Infinity, previewSide);
      const transfer = new DataTransfer();
      const previewFile = new File([preview.blob], pngName(file), {
        type:"image/png", lastModified:file.lastModified
      });
      transfer.items.add(previewFile);
      assertCurrent(pdf);
      input.files = transfer.files;
      pdf.previewFile = input.files[0];
      pdf.previewWidth = preview.width;
      pdf.previewHeight = preview.height;
      input.dispatchEvent(new Event("change", {bubbles:true}));
    } catch (error) {
      if (selection !== pdf || ![pdf.original, pdf.previewFile].includes(currentFile())) return;
      releaseSelection();
      input.value = "";
      input.dispatchEvent(new Event("change", {bubbles:true}));
      const message = messageFor(error);
      showStatus(message);
      window.alert(message);
    }
  }, true);

  window.addEventListener("luny:crystal-art-ratio-updated", () => {
    const pdf = selection;
    if (!pdf || !isPreviewFile(currentFile())) return;
    pdf.ready = true;
    showStatus(pdf.original.name + "｜預覽已載入（PDF），請確認文字、透明區域及內嵌圖片。");
  });
  window.addEventListener("pagehide", event => {
    if (!event.persisted) releaseSelection();
  });
  allowPdf();
  document.addEventListener("DOMContentLoaded", allowPdf);

  async function buildFormalAssets() {
    const pdf = selection;
    if (!pdf?.ready || !isPreviewFile(currentFile())) throw new Error("PDF 預覽尚未就緒。");
    const artwork = window.LUNY_CRYSTAL_ART_RATIO;
    const widthFraction = Math.min(1, Number(artwork?.ratioWidth) / pdf.previewWidth) || 1;
    const heightFraction = Math.min(1, Number(artwork?.ratioHeight) / pdf.previewHeight) || 1;
    const size = window.LUNY_getActualDesignSize?.();
    const {width, height} = pdf.page.getViewport({scale:1});
    const dpiScale = size?.widthCm > 0 && size?.heightCm > 0 ? Math.max(
      size.widthCm * printDpi / (2.54 * width * widthFraction),
      size.heightCm * printDpi / (2.54 * height * heightFraction)
    ) : printDpi / 72;
    const result = await renderPng(pdf, dpiScale, maxPrintSide);
    assertCurrent(pdf);
    const source = new File([result.blob], pngName(pdf.original), {
      type:"image/png", lastModified:pdf.original.lastModified
    });
    const effectiveDpi = size?.widthCm > 0 && size?.heightCm > 0 ? Math.round(Math.min(
      result.width * widthFraction * 2.54 / size.widthCm,
      result.height * heightFraction * 2.54 / size.heightCm
    )) : 0;
    const common = {
      blob:source, contentType:"image/png", sizeBytes:source.size,
      widthPx:result.width, heightPx:result.height, ppi:effectiveDpi,
      targetPpi:printDpi, capped:effectiveDpi > 0 && effectiveDpi < printDpi - 1,
      originalPngPreserved:false, pdfPageRasterized:true,
      hasTransparency:!!window.__LUNY_CRYSTAL_ORIGINAL_PNG_INFO__?.hasTransparency
    };
    const base = source.name.replace(/\.png$/i, "");
    return {
      print:{...common, filename:base + "_水晶貼原始印刷檔.png"},
      cut:{...common, filename:base + "_水晶貼整卷不裁切_相容檔.png",
        compatibilityOnly:true, noCutlineRequired:true},
      pdfSourceFile:source,
      pdfOriginal:pdf.original
    };
  }

  window.LUNY_crystalPdf = {
    isPreviewFile,
    isPreparing:() => !!selection && !selection.ready,
    originalNameFor:file => isPreviewFile(file) ? selection.original.name : "",
    buildFormalAssets
  };
})();

/* LUNY crystal order flow v1 — 2026-11-24
   Crystal-page-only copy of label order flow v9.2-phase5.4.
   Progress UI matches label phase5.6; cloud transfers still use the two-file crystal pipeline.
   Load INSTEAD OF luny-label-order-flow-v9.2-phase5.4.js on /crystal-stickers.
   Never load both files together: they declare the same checkout globals.
   Shared order-flow files and all other product-page loaders remain unchanged.
   2026-11-24：水晶貼原始 PNG 共用印刷／切割相容／客戶原圖網址；只傳原圖與預覽兩檔。
   水晶貼：原始 PNG 與預覽圖最多同時處理兩檔；成功檔案不重傳。
   Phase 3：print/cut 直接接收預覽主程式的 PNG Blob，不建立大型 Data URL / Base64。
   Phase 5.3：GAS 暫時回傳非 JSON / 網路結果不確定時，以同一 designId 重送 metadata 並安全對帳。
   嚴格確認：只有後端明確回傳本次完全相同的 designId 才算成功；doGet ping / 缺少 designId / 錯誤 designId 一律不解鎖結帳。
   安全並行版：不同裝置可同時上傳；GAS 忙碌時只重送 metadata，不重傳三份正式圖檔。
   水晶貼客戶原圖：與正式印刷檔共用同一份原始 PNG，不重新壓縮或重複上傳。
   低風險拆檔版：儲存/結帳/訂單回寫流程。
   請先在 HTML 設定 window.LUNY_PRODUCT_TYPE/currentProductName/LUNY_CHECKOUT_PRODUCT_URL，再載入此檔。
   預覽與 print/cut 產生由配套的 luny-preview-editor-v16.6-phase3.js 負責。
*/
window.LUNY_CRYSTAL_UPLOAD_DEDUPE_VERSION="20261124-v1";
window.LUNY_CRYSTAL_SAVE_PROGRESS_VERSION="20261124-v1";
function saveLastEditProductUrl(){
  try{
    localStorage.setItem("LUNY_LAST_EDIT_PRODUCT_URL", location.href);
  }catch(e){}
}

function goToContinueShopping(){
  location.href = window.LUNY_CONTINUE_SHOPPING_URL || "https://www.luny.tw/#sticker-products";
}

function goToCheckoutConfirm(){
  try{
    saveLastEditProductUrl();
    if(typeof renderCheckoutSummary === "function") renderCheckoutSummary();
  }catch(e){}
  location.href = window.LUNY_CHECKOUT_CONFIRM_URL || "https://www.luny.tw/checkout-confirm";
}
window.goToContinueShopping = goToContinueShopping;
window.goToCheckoutConfirm = goToCheckoutConfirm;

function goContinueShopping(){ return goToContinueShopping(); }
function goToCheckoutConfirmPage(){ return goToCheckoutConfirm(); }


var currentSummary = window.currentSummary || "";

// ✅ 重要：本頁商品身份設定
// 標籤貼紙頁請維持 LABEL / 標籤貼紙
// 全斷貼紙頁請改成 FULLCUT / 全斷貼紙
window.LUNY_PRODUCT_TYPE = window.LUNY_PRODUCT_TYPE || "LABEL";
window.currentProductType = window.currentProductType || window.LUNY_PRODUCT_TYPE || "LABEL";
window.currentProductName = window.currentProductName || "標籤貼紙";

const orderNote = document.getElementById("orderNote");

function scrollToCheckoutStep(){
  goToCheckoutConfirmPage();
}

const GAS_SAVE_URL="https://script.google.com/macros/s/AKfycbzspWqpmcIH6LtyjT1CMU4qGlNJXBFeugzZUqke5K-s5bso82DXiRlbPFUmLv4Vz10hzw/exec";
// 快速寫入版 GAS 通常應在第一輪完成；若 Google 回應傳輸失聯，
// 以同一 designId 分段短逾時安全對帳，避免連續等待 30 秒才重試。
const LUNY_DESIGN_SAVE_RESPONSE_TIMEOUT_MS=9000;
const LUNY_PHASE2_FRONTEND_VERSION="2026-07-16.1";
const LUNY_REQUEST_ID_PREFIX="LUNY_PHASE2_REQUEST_ID_V1::";
function makeLunyRequestId(scope){
  const now=Date.now().toString(36);
  let random="";
  try{
    const bytes=new Uint32Array(4);
    crypto.getRandomValues(bytes);
    random=Array.from(bytes).map(v=>v.toString(36)).join("");
  }catch(e){
    random=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);
  }
  return `req_${String(scope||"request")}_${now}_${random.slice(0,24)}`;
}
function getStableLunyRequestId(scope,checkoutToken,orderNo){
  const identity=[String(scope||"request"),String(checkoutToken||""),String(orderNo||"")].join("::");
  const key=LUNY_REQUEST_ID_PREFIX+identity;
  let requestId="";
  try{requestId=sessionStorage.getItem(key)||localStorage.getItem(key)||"";}catch(e){}
  if(!requestId){
    requestId=makeLunyRequestId(scope);
    try{sessionStorage.setItem(key,requestId);}catch(e){}
    try{localStorage.setItem(key,requestId);}catch(e){}
  }
  return requestId;
}
window.LUNY_getStableRequestId=getStableLunyRequestId;
const DESIGN_ID_KEY="LUNY_DESIGN_ID";const PENDING_DESIGN_IDS_KEY="LUNY_PENDING_DESIGN_IDS";const PENDING_DESIGN_BACKUP_KEY="LUNY_PENDING_DESIGN_BACKUP_V1";const PERSIST_SECONDS=60*60*24*14;const PENDING_DESIGNS_KEY="LUNY_PENDING_DESIGNS_V1";const LAST_SAVED_DESIGN_KEY="LUNY_LAST_SAVED_DESIGN_V1";const CART_KEY_STORAGE="LUNY_CART_KEY";const GROUP_ID_STORAGE="LUNY_GROUP_ID";const ORDER_SESSION_STORAGE="LUNY_ORDER_SESSION_ID";const SAVED_DESIGNS_KEY="LUNY_SAVED_DESIGNS_V2";const CHECKOUT_TOTAL_KEY="LUNY_CHECKOUT_TOTAL_AMOUNT";const CHECKOUT_PAYLOAD_KEY="LUNY_CHECKOUT_PAYLOAD_V2";const CHECKOUT_TOKEN_KEY="LUNY_CHECKOUT_TOKEN";const SHARED_CART_ITEMS_KEY="LUNY_CART_ITEMS_V1";const CONFIRMED_ORDERS_KEY="LUNY_CONFIRMED_ORDERS_V1";const ORDER_PREVIEW_SNAPSHOT_KEY="LUNY_LAST_ORDER_PREVIEW_SNAPSHOT_V1";const ORDER_COMPLETED_AT_KEY="LUNY_LAST_ORDER_COMPLETED_AT";const CHECKOUT_IN_PROGRESS_KEY="LUNY_CHECKOUT_IN_PROGRESS_V1";const LEGACY_DESIGN_ID_KEYS=["latestDesignId","pendingDesignIds","lunyDesignIds","luny_order_draft_ids",PENDING_DESIGN_IDS_KEY];const LEGACY_DRAFTS_KEY="pendingDesignDrafts";const CHECKOUT_PRODUCT_URL=window.LUNY_CHECKOUT_PRODUCT_URL||"https://www.luny.tw/label-stickers#Type=Product&ID=JZ8LKanp10ZOX20KkXVbQw04";const LUNY_CHECKOUT_CONFIRM_URL=window.LUNY_CHECKOUT_CONFIRM_URL||"https://www.luny.tw/checkout-confirm";const LUNY_CONTINUE_SHOPPING_URL=window.LUNY_CONTINUE_SHOPPING_URL||"https://www.luny.tw/#sticker-products";const LAST_EDIT_PRODUCT_URL_KEY="LUNY_LAST_EDIT_PRODUCT_URL";
let checkoutCountdownTimer=null;
function rememberLastEditProductUrl(){
  try{
    localStorage.setItem(LAST_EDIT_PRODUCT_URL_KEY, location.href);
  }catch(e){}
}
function goContinueShopping(){
  rememberLastEditProductUrl();
  location.href = LUNY_CONTINUE_SHOPPING_URL;
}
function goToCheckoutConfirmPage(){
  if(typeof isSavingDesign !== "undefined" && isSavingDesign){
    alert("圖檔正在上傳中，請等儲存完成後再前往結帳。");
    return;
  }
  const items = (typeof loadSavedDesignsForCheckout === "function") ? loadSavedDesignsForCheckout() : [];
  if(!items.length){
    alert("請先點「儲存設計」，至少加入一款設計後再前往結帳。");
    if(typeof updateOrderButtonState === "function") updateOrderButtonState();
    return;
  }
  rememberLastEditProductUrl();
  if(typeof persistPendingDesignBridge === "function"){
    persistPendingDesignBridge(items,{
      checkoutTotal: typeof getCheckoutTotal === "function" ? getCheckoutTotal() : 0
    });
  }
  location.href = LUNY_CHECKOUT_CONFIRM_URL;
}
function setCheckoutUILocked(locked){
  window.__LUNY_CHECKOUT_UI_LOCKED__=!!locked;
  const orderBtn=document.getElementById("orderLink");
  const saveBtn=document.getElementById("saveDesignBtn");

  document.querySelectorAll('input, select, textarea, button').forEach(el=>{
    if(!el)return;
    if(locked){
      if(!el.dataset.lunyLockSaved){
        el.dataset.lunyPrevDisabled=el.disabled?"1":"0";
        el.dataset.lunyLockSaved="1";
      }
      el.disabled=true;
    }else{
      if(el.dataset.lunyPrevDisabled==="0")el.disabled=false;
      delete el.dataset.lunyPrevDisabled;
      delete el.dataset.lunyLockSaved;
    }
  });

  [
    "canvasGuides",
    "controls",
    "edgeChoiceUI",
    "checkoutDesignList",
    "checkoutScrollBtn"
  ].forEach(id=>{
    const el=document.getElementById(id);
    if(!el)return;
    if(locked){
      if(!el.dataset.lunyLockStyleSaved){
        el.dataset.lunyPrevPointerEvents=el.style.pointerEvents||"";
        el.dataset.lunyPrevOpacity=el.style.opacity||"";
        el.dataset.lunyLockStyleSaved="1";
      }
      el.style.pointerEvents="none";
      el.style.opacity="0.58";
    }else{
      el.style.pointerEvents=el.dataset.lunyPrevPointerEvents||"";
      el.style.opacity=el.dataset.lunyPrevOpacity||"";
      delete el.dataset.lunyPrevPointerEvents;
      delete el.dataset.lunyPrevOpacity;
      delete el.dataset.lunyLockStyleSaved;
    }
  });

  [orderBtn,saveBtn].forEach(btn=>{
    if(!btn)return;
    btn.style.display="";
    btn.style.visibility="visible";
    btn.style.opacity=locked?"0.78":"";
    btn.style.cursor=locked?"wait":"";
  });

  document.documentElement.classList.toggle("luny-checkout-locked",!!locked);
}
function startCheckoutCountdown(seconds=15){
  const orderBtn=document.getElementById("orderLink");
  let remain=Number(seconds)||15;
  clearInterval(checkoutCountdownTimer);
  function render(){
    if(orderBtn){
      orderBtn.style.display="";
      orderBtn.style.visibility="visible";
      orderBtn.textContent=`資料轉換中，預計 ${remain} 秒內前往下單…`;
    }
    if(typeof setSaveStatus==="function"){
      setSaveStatus(`正在轉換訂單資料，預計 ${remain} 秒內完成，請勿重複操作。`);
    }
  }
  render();
  checkoutCountdownTimer=setInterval(()=>{
    remain=Math.max(0,remain-1);
    render();
    if(remain<=0){
      clearInterval(checkoutCountdownTimer);
      checkoutCountdownTimer=null;
      if(typeof setSaveStatus==="function")setSaveStatus("仍在轉換訂單資料，請稍候…");
    }
  },1000);
}
function stopCheckoutCountdown(){
  clearInterval(checkoutCountdownTimer);
  checkoutCountdownTimer=null;
}
function newDesignId(){return"d_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);}
const LUNY_PENDING_DESIGN_SAVE_KEY="LUNY_PENDING_DESIGN_SAVE_V1";
const LUNY_PENDING_DESIGN_SAVE_MAX_AGE_MS=30*60*1000;
const LUNY_FINISHED_DESIGN_DEDUPE_MS=12000;
const LUNY_SAVE_TIMING_VERSION="phase5.4";
const LUNY_LAST_SAVE_TIMING_KEY="LUNY_LAST_SAVE_TIMING_V1";
function lunyTimingNow_(){
  try{
    if(typeof performance!=="undefined"&&typeof performance.now==="function")return performance.now();
  }catch(e){}
  return Date.now();
}
function lunyRoundMs_(value){
  return Math.round((Number(value)||0)*10)/10;
}
function lunyErrorTimingInfo_(err){
  return {
    errorCode:String(err&&err.code||""),
    errorName:String(err&&err.name||""),
    errorMessage:String(err&&err.message?err.message:err||"").slice(0,240)
  };
}
function createLunySaveTiming_(){
  const trace={
    version:LUNY_SAVE_TIMING_VERSION,
    traceId:"save_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8),
    startedAt:new Date().toISOString(),
    startMs:lunyTimingNow_(),
    productType:String(getLunyProductType()).toUpperCase(),
    path:String(location.pathname||""),
    designId:"",
    stages:[],
    gasAttempts:0,
    finished:false
  };
  return trace;
}
function markLunySaveTiming_(trace,stage,details){
  if(!trace||trace.finished)return null;
  const entry={
    stage:String(stage||"stage"),
    elapsedMs:lunyRoundMs_(lunyTimingNow_()-trace.startMs),
    at:new Date().toISOString(),
    ...(details||{})
  };
  trace.stages.push(entry);
  const output={
    version:trace.version,
    traceId:trace.traceId,
    designId:trace.designId||"",
    ...entry
  };
  console.log(`[LUNY TIMING] ${entry.stage}`,output);
  return entry;
}
function finishLunySaveTiming_(trace,outcome,details){
  if(!trace)return null;
  if(trace.finished)return window.__LUNY_LAST_SAVE_TIMING__||null;
  markLunySaveTiming_(trace,"save_finished",{outcome:String(outcome||"unknown"),...(details||{})});
  trace.finished=true;
  const summary={
    version:trace.version,
    traceId:trace.traceId,
    designId:trace.designId||"",
    productType:trace.productType,
    path:trace.path,
    startedAt:trace.startedAt,
    finishedAt:new Date().toISOString(),
    outcome:String(outcome||"unknown"),
    totalMs:lunyRoundMs_(lunyTimingNow_()-trace.startMs),
    gasAttempts:Number(trace.gasAttempts||0),
    stages:trace.stages.slice()
  };
  window.__LUNY_LAST_SAVE_TIMING__=summary;
  try{sessionStorage.setItem(LUNY_LAST_SAVE_TIMING_KEY,JSON.stringify(summary));}catch(e){}
  console.log("[LUNY TIMING SUMMARY]",summary);
  try{console.log("[LUNY TIMING SUMMARY JSON] "+JSON.stringify(summary));}catch(e){}
  return summary;
}
window.LUNY_SAVE_TIMING_VERSION=LUNY_SAVE_TIMING_VERSION;
window.LUNY_getLastSaveTiming=function(){
  if(window.__LUNY_LAST_SAVE_TIMING__)return window.__LUNY_LAST_SAVE_TIMING__;
  try{return JSON.parse(sessionStorage.getItem(LUNY_LAST_SAVE_TIMING_KEY)||"null");}catch(e){return null;}
};
async function hashDesignBlob_(blob,label){
  if(!blob)return"";
  const timingTrace=window.__LUNY_ACTIVE_SAVE_TIMING__||null;
  const startedMs=lunyTimingNow_();
  try{
    if(
      typeof crypto!=="undefined"&&
      crypto.subtle&&
      typeof blob.arrayBuffer==="function"
    ){
      const buffer=await blob.arrayBuffer();
      const digest=await crypto.subtle.digest("SHA-256",buffer);
      markLunySaveTiming_(timingTrace,`fingerprint_${String(label||"blob")}_ready`,{
        durationMs:lunyRoundMs_(lunyTimingNow_()-startedMs),
        sizeBytes:Number(blob.size||0),
        method:"SHA-256"
      });
      return Array.from(new Uint8Array(digest))
        .map(value=>value.toString(16).padStart(2,"0"))
        .join("");
    }
  }catch(err){
    console.warn("[LUNY] 正式圖檔指紋計算失敗，改用檔案資訊",err);
    markLunySaveTiming_(timingTrace,`fingerprint_${String(label||"blob")}_fallback`,{
      durationMs:lunyRoundMs_(lunyTimingNow_()-startedMs),
      sizeBytes:Number(blob.size||0),
      method:"file-info",
      ...lunyErrorTimingInfo_(err)
    });
  }
  if(timingTrace&&!timingTrace.stages.some(item=>item.stage===`fingerprint_${String(label||"blob")}_ready`||item.stage===`fingerprint_${String(label||"blob")}_fallback`)){
    markLunySaveTiming_(timingTrace,`fingerprint_${String(label||"blob")}_fallback`,{
      durationMs:lunyRoundMs_(lunyTimingNow_()-startedMs),
      sizeBytes:Number(blob.size||0),
      method:"file-info"
    });
  }
  return [String(blob.type||""),String(blob.size||0)].join(":");
}
async function makeDesignFingerprint(payload,formalAssets){
  try{
    const q=payload&&payload.quote?payload.quote:{};
    const imgFile=formalAssets?.pdfOriginal||document.getElementById("imgFile")?.files?.[0]||null;
    const iconFile=document.getElementById("iconFile")?.files?.[0]||null;
    const sharedOriginal=canShareCrystalOriginalPng_(formalAssets,getCustomerSourceFile_(formalAssets));
    const hashes=sharedOriginal
      ? await hashDesignBlob_(formalAssets.print.blob,"print").then(hash=>[hash,hash])
      : await Promise.all([
          hashDesignBlob_(formalAssets?.print?.blob,"print"),
          hashDesignBlob_(formalAssets?.cut?.blob,"cut")
        ]);
    return [
      "v2",
      String(window.LUNY_PRODUCT_TYPE||window.currentProductType||""),
      String(location.pathname||""),
      q.shape||"",q.widthCm||"",q.heightCm||"",q.material||"",q.laminate||"",q.quantity||"",q.urgent||"",q.edgeOption||"",q.price||"",
      imgFile?.name||"",imgFile?.size||0,imgFile?.lastModified||0,
      iconFile?.name||"",iconFile?.size||0,iconFile?.lastModified||0,
      document.getElementById("textContent")?.value||"",
      document.getElementById("textSizeCm")?.value||"",
      document.getElementById("textColor")?.value||"",
      document.getElementById("bgColor")?.value||"",
      document.getElementById("edgeColor")?.value||"",
      hashes[0]||"",
      hashes[1]||""
    ].join("|");
  }catch(err){
    console.warn("[LUNY] 設計指紋建立失敗，使用本次安全識別",err);
    return [
      "fallback",
      String(window.LUNY_PRODUCT_TYPE||window.currentProductType||""),
      String(location.pathname||""),
      String(Date.now())
    ].join("|");
  }
}
function readPendingDesignSave_(){
  try{
    const raw=sessionStorage.getItem(LUNY_PENDING_DESIGN_SAVE_KEY);
    const parsed=raw?JSON.parse(raw):null;
    if(!parsed||!parsed.designId||!parsed.fp)return null;
    if(Date.now()-Number(parsed.at||0)>LUNY_PENDING_DESIGN_SAVE_MAX_AGE_MS){
      sessionStorage.removeItem(LUNY_PENDING_DESIGN_SAVE_KEY);
      return null;
    }
    return parsed;
  }catch(e){
    return null;
  }
}
function rememberPendingDesignSave_(entry){
  window.__LUNY_LAST_SAVE_FINGERPRINT__=entry;
  window.__LUNY_CURRENT_SAVE_DESIGN_ID__=entry.designId;
  try{
    sessionStorage.setItem(
      LUNY_PENDING_DESIGN_SAVE_KEY,
      JSON.stringify({
        fp:entry.fp,
        designId:entry.designId,
        at:entry.at,
        pending:true
      })
    );
  }catch(e){}
}
async function getIdempotentDesignId(payload,formalAssets){
  const fp=await makeDesignFingerprint(payload,formalAssets);
  const now=Date.now();
  const memory=window.__LUNY_LAST_SAVE_FINGERPRINT__||null;
  const memoryMaxAge=memory&&memory.finished
    ? LUNY_FINISHED_DESIGN_DEDUPE_MS
    : LUNY_PENDING_DESIGN_SAVE_MAX_AGE_MS;

  if(
    memory&&
    memory.fp===fp&&
    memory.designId&&
    now-Number(memory.at||0)<memoryMaxAge
  ){
    console.warn("[LUNY] reuse designId for same design",memory.designId);
    if(!memory.finished)rememberPendingDesignSave_({...memory,at:now});
    return memory.designId;
  }

  const pending=readPendingDesignSave_();
  if(pending&&pending.fp===fp){
    const reused={...pending,at:now,pending:true,finished:false};
    rememberPendingDesignSave_(reused);
    console.warn("[LUNY] reconcile pending design with same designId",reused.designId);
    return reused.designId;
  }

  const designId=newDesignId();
  rememberPendingDesignSave_({fp,at:now,designId,pending:true,finished:false});
  return designId;
}
function markDesignSaveFinished(designId){
  try{
    const cache=window.__LUNY_LAST_SAVE_FINGERPRINT__;
    if(cache&&cache.designId===designId){
      window.__LUNY_LAST_SAVE_FINGERPRINT__={
        ...cache,
        at:Date.now(),
        pending:false,
        finished:true
      };
    }
    const pending=readPendingDesignSave_();
    if(pending&&pending.designId===designId){
      sessionStorage.removeItem(LUNY_PENDING_DESIGN_SAVE_KEY);
    }
  }catch(e){}
}function safeParseJson(raw,fallback){try{return raw?JSON.parse(raw):fallback;}catch(e){return fallback;}}function setLunyCookie(key,value){try{document.cookie=`${key}=${encodeURIComponent(value || "")}; max-age=${PERSIST_SECONDS}; path=/; SameSite=Lax`;}catch(e){}}function getLunyCookie(key){try{const prefix=key+"=";const parts=String(document.cookie||"").split("; ");for(const part of parts){if(part.indexOf(prefix)===0)return decodeURIComponent(part.slice(prefix.length));}}catch(e){}return"";}function removeLunyCookie(key){try{document.cookie=`${key}=; max-age=0; path=/; SameSite=Lax`;}catch(e){}}function clearAllDesignGhostStorageIfCartEmpty(items){
  const arr = Array.isArray(items) ? items.filter(x => x && x.designId) : [];

  // ✅ 只有當清單已經刪到 0 款時，才清掉所有殘留暫存
  // 避免刪除後，舊設計又從 PENDING_DESIGN_BACKUP_KEY / pendingDesignDrafts / pendingDesignIds 還原回來。
  if(arr.length > 0) return;

  try{
    [
      PENDING_DESIGNS_KEY,
      DESIGN_ID_KEY,
      LAST_SAVED_DESIGN_KEY,
      SAVED_DESIGNS_KEY,
      CHECKOUT_TOTAL_KEY,
      CHECKOUT_PAYLOAD_KEY,
      PENDING_DESIGN_IDS_KEY,
      PENDING_DESIGN_BACKUP_KEY,
      SHARED_CART_ITEMS_KEY,
      LEGACY_DRAFTS_KEY,

      "latestDesignId",
      "pendingDesignIds",
      "lunyDesignIds",
      "luny_order_draft_ids",
      "pendingDesignDrafts"
    ].forEach(key=>{
      try{ localStorage.removeItem(key); }catch(e){}
      try{ sessionStorage.removeItem(key); }catch(e){}
    });

    removeLunyCookie(PENDING_DESIGN_IDS_KEY);
    removeLunyCookie(PENDING_DESIGN_BACKUP_KEY);

    console.log("✅ LUNY 已清除所有空清單殘留暫存");
  }catch(e){
    console.warn("[LUNY] 清除空清單殘留暫存失敗", e);
  }
}
function getHashAndSearchParams(){const params=new URLSearchParams(window.location.search||"");const hash=String(window.location.hash||"").replace(/^#/,"");if(hash){hash.split("&").forEach(part=>{const[k,...rest]=part.split("=");if(!k)return;params.set(decodeURIComponent(k),decodeURIComponent(rest.join("=")||""));});}return params;}function readDesignIdsFromLocation(){const params=getHashAndSearchParams();const ids=[];["designIds","designId","lunyDesignIds","pendingDesignIds"].forEach(key=>{const raw=params.get(key);if(!raw)return;String(raw).split(/[，,|\s]+/).forEach(v=>{const id=String(v||"").trim();if(id&&!ids.includes(id))ids.push(id);});});return ids;}function readBackupObject(){const fromStorage=safeParseJson(localStorage.getItem(PENDING_DESIGN_BACKUP_KEY),null);if(fromStorage&&typeof fromStorage==="object")return fromStorage;const fromCookie=safeParseJson(getLunyCookie(PENDING_DESIGN_BACKUP_KEY),null);return fromCookie&&typeof fromCookie==="object"?fromCookie:null;}function writeBackupObject(obj){try{const fullObj=obj||{};const full=JSON.stringify(fullObj);localStorage.setItem(PENDING_DESIGN_BACKUP_KEY,full);const cookieObj=JSON.parse(JSON.stringify(fullObj));if(Array.isArray(cookieObj.items)){cookieObj.items=cookieObj.items.map(item=>({designId:item.designId||"",productCode:item.productCode||"",productType:item.productType||"",quote:item.quote||{},assets:item.assets||{},assetStatus:item.assetStatus||"",checkoutToken:item.checkoutToken||cookieObj.checkoutToken||"",checkoutTotal:item.checkoutTotal||cookieObj.checkoutTotal||0}));}const compact=JSON.stringify(cookieObj);setLunyCookie(PENDING_DESIGN_BACKUP_KEY,compact);}catch(e){console.warn("[LUNY] 備份待結帳資料失敗",e);}}function persistPendingDesignBridge(items,extra){const arr=Array.isArray(items)?items.filter(x=>x&&x.designId):[];const ids=uniqueDesignIdsFromItems(arr);if(!ids.length)return;const payload={v:4,designIds:ids,items:arr.map(x=>({designId:x.designId,productType:String(x.productType||getLunyProductType()).toUpperCase(),productCode:x.productCode||(String(x.productType||getLunyProductType()).toUpperCase()==="FULLCUT"?"全斷貼紙":"標籤貼紙"),quote:x.quote||{},assets:x.assets||{},assetStatus:x.assetStatus||"",previewThumb:x.previewThumb||x.previewUrl||x.previewDataUrl||x.thumbnail||"",checkoutToken:x.checkoutToken||extra?.checkoutToken||localStorage.getItem(CHECKOUT_TOKEN_KEY)||"",checkoutTotal:x.checkoutTotal||extra?.checkoutTotal||parseInt(localStorage.getItem(CHECKOUT_TOTAL_KEY)||"0",10)||0})),checkoutToken:extra?.checkoutToken||localStorage.getItem(CHECKOUT_TOKEN_KEY)||"",checkoutTotal:extra?.checkoutTotal||parseInt(localStorage.getItem(CHECKOUT_TOTAL_KEY)||"0",10)||0,savedAt:new Date().toISOString()};try{localStorage.setItem(PENDING_DESIGN_IDS_KEY,JSON.stringify(ids));localStorage.setItem("pendingDesignIds",JSON.stringify(ids));localStorage.setItem("lunyDesignIds",JSON.stringify(ids));localStorage.setItem("luny_order_draft_ids",JSON.stringify(ids));localStorage.setItem("latestDesignId",ids[ids.length-1]||"");localStorage.setItem(DESIGN_ID_KEY,ids[ids.length-1]||"");setLunyCookie(PENDING_DESIGN_IDS_KEY,JSON.stringify(ids));writeBackupObject(payload);console.log("✅ LUNY 已保存待結帳 designIds 橋接資料",ids);}catch(e){console.warn("[LUNY] 保存待結帳 designIds 失敗",e);}}function hydratePendingDesignStorageFromAllSources(){if(window.__lc)return;const backup=readBackupObject();const urlIds=readDesignIdsFromLocation();const backupItems=Array.isArray(backup?.items)?backup.items.filter(x=>x&&x.designId):[];const backupIds=Array.isArray(backup?.designIds)?backup.designIds.map(x=>String(x||"").trim()).filter(Boolean):uniqueDesignIdsFromItems(backupItems);const cookieIds=readDesignIdsFromStorageText(getLunyCookie(PENDING_DESIGN_IDS_KEY));const ids=[];[urlIds,backupIds,cookieIds].forEach(list=>{(list||[]).forEach(id=>{const v=String(id||"").trim();if(v&&!ids.includes(v))ids.push(v);});});if(!ids.length&&!backupItems.length)return;try{if(ids.length){localStorage.setItem(PENDING_DESIGN_IDS_KEY,JSON.stringify(ids));localStorage.setItem("pendingDesignIds",JSON.stringify(ids));localStorage.setItem("lunyDesignIds",JSON.stringify(ids));localStorage.setItem("luny_order_draft_ids",JSON.stringify(ids));localStorage.setItem("latestDesignId",ids[ids.length-1]);localStorage.setItem(DESIGN_ID_KEY,ids[ids.length-1]);}if(backupItems.length){const saved=loadSavedDesignsForCheckout();const merged=[...saved];backupItems.forEach(item=>{const idx=merged.findIndex(x=>String(x.designId)===String(item.designId));if(idx>=0)merged[idx]={...merged[idx],...item};else merged.push(item);});localStorage.setItem(SAVED_DESIGNS_KEY,JSON.stringify(merged));localStorage.setItem("pendingDesignDrafts",JSON.stringify(merged));}if(backup?.checkoutToken)localStorage.setItem(CHECKOUT_TOKEN_KEY,backup.checkoutToken);if(backup?.checkoutTotal)localStorage.setItem(CHECKOUT_TOTAL_KEY,String(backup.checkoutTotal));console.log("✅ LUNY 已從 URL/cookie/backup 還原待回寫資料",ids);}catch(e){console.warn("[LUNY] 還原待回寫資料失敗",e);}}function readDesignIdsFromStorageText(raw){if(!raw)return[];const parsed=safeParseJson(raw,null);if(Array.isArray(parsed))return parsed.map(x=>String(x?.designId||x||"").trim()).filter(Boolean);return String(raw).split(/[，,|\s]+/).map(x=>x.trim()).filter(Boolean);}function loadPendingDesigns(){try{const raw=localStorage.getItem(PENDING_DESIGNS_KEY);const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr:[];}catch(e){return[];}}function uniqueDesignIdsFromItems(items){const ids=[];(Array.isArray(items)?items:[]).forEach(item=>{const id=String(item?.designId||"").trim();if(id&&!ids.includes(id))ids.push(id);});return ids;}function syncLegacyDesignStorage(items){const arr=Array.isArray(items)?items.filter(x=>x&&x.designId):[];const ids=uniqueDesignIdsFromItems(arr);const latestId=ids.length?ids[ids.length-1]:"";try{localStorage.setItem("latestDesignId",latestId);localStorage.setItem("pendingDesignIds",JSON.stringify(ids));localStorage.setItem("lunyDesignIds",JSON.stringify(ids));localStorage.setItem("luny_order_draft_ids",JSON.stringify(ids));localStorage.setItem(PENDING_DESIGN_IDS_KEY,JSON.stringify(ids));setLunyCookie(PENDING_DESIGN_IDS_KEY,JSON.stringify(ids));localStorage.setItem("pendingDesignDrafts",JSON.stringify(arr));persistPendingDesignBridge(arr);if(latestId)localStorage.setItem(DESIGN_ID_KEY,latestId);console.log("✅ LUNY 已同步待回寫 designIds =",ids);}catch(e){console.warn("[LUNY] 同步 designId 到 localStorage 失敗",e);}}function readDesignIdsFromStorageKey(key){try{const raw=localStorage.getItem(key);if(!raw)return[];const parsed=JSON.parse(raw);if(Array.isArray(parsed)){return parsed.map(x=>String(x?.designId||x||"").trim()).filter(Boolean);}const one=String(parsed||raw||"").trim();return one?[one]:[];}catch(e){const one=String(localStorage.getItem(key)||"").trim();return one?[one]:[];}}function savePendingDesigns(arr){const clean=(Array.isArray(arr)?arr:[]).filter(x=>x&&x.designId);localStorage.setItem(PENDING_DESIGNS_KEY,JSON.stringify(clean));syncLegacyDesignStorage(clean);}function saveLastSavedDesign(item){localStorage.setItem(LAST_SAVED_DESIGN_KEY,JSON.stringify(item||{}));localStorage.setItem(DESIGN_ID_KEY,String(item?.designId||""));if(item?.designId){const saved=loadSavedDesignsForCheckout();const currentOnly=saved.length?saved.filter(x=>String(x.designId)!==String(item.designId)).concat([item]):[item];syncLegacyDesignStorage(currentOnly);}}function loadLastSavedDesign(){try{const raw=localStorage.getItem(LAST_SAVED_DESIGN_KEY);if(!raw)return null;const item=JSON.parse(raw);return item&&item.designId?item:null;}catch(e){return null;}}function loadCartItemsForCheckout(){try{const raw=localStorage.getItem(SHARED_CART_ITEMS_KEY);const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr.filter(x=>x&&x.designId):[];}catch(e){return[];}}
function saveCartItemsForCheckout(arr){const seen=new Set();const clean=[];(Array.isArray(arr)?arr:[]).forEach(x=>{if(!x||!x.designId)return;const productType=String(x.productType||getLunyProductType()).toUpperCase();const productName=productType==="FULLCUT"?"全斷貼紙":"標籤貼紙";const key=productType+"|"+String(x.designId);if(seen.has(key))return;seen.add(key);clean.push({...x,productType,productCode:x.productCode||productName});});localStorage.setItem(SHARED_CART_ITEMS_KEY,JSON.stringify(clean));}
function normalizeCartItemForProduct(item){const productType=String(item?.productType||getLunyProductType()).toUpperCase();const productName=productType==="FULLCUT"?"全斷貼紙":"標籤貼紙";return {...item,productType,productCode:item?.productCode||productName};}
function loadSavedDesignsForCheckout(){try{const cart=loadCartItemsForCheckout();if(cart.length)return cart;const raw=localStorage.getItem(SAVED_DESIGNS_KEY);const arr=raw?JSON.parse(raw):[];const legacy=Array.isArray(arr)?arr.filter(x=>x&&x.designId).map(normalizeCartItemForProduct):[];if(legacy.length)saveCartItemsForCheckout(legacy);return legacy;}catch(e){return[];}}
function loadCurrentProductSavedDesignsForCheckout(){try{const raw=localStorage.getItem(SAVED_DESIGNS_KEY);const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr.filter(x=>x&&x.designId).map(normalizeCartItemForProduct):[];}catch(e){return[];}}
function saveSavedDesignsForCheckout(arr){const seen=new Set();const clean=[];(Array.isArray(arr)?arr:[]).forEach(x=>{if(!x||!x.designId)return;const item=normalizeCartItemForProduct(x);let key=String(item.productType||"")+"|"+String(item.designId);try{key+="|"+JSON.stringify(item.quote||{});}catch(e){}if(seen.has(key))return;seen.add(key);clean.push(item);});saveCartItemsForCheckout(clean);const currentType=getLunyProductType();const currentOnly=clean.filter(x=>String(x.productType||"").toUpperCase()===currentType);localStorage.setItem(SAVED_DESIGNS_KEY,JSON.stringify(currentOnly));syncLegacyDesignStorage(clean);}function getLunyProductType(){const explicit=String(window.LUNY_PRODUCT_TYPE||window.currentProductType||"").trim();if(explicit)return explicit.toUpperCase();if(location.pathname.indexOf("fullcut")>=0)return "FULLCUT";return "LABEL";}function makeCheckoutToken(){return"LUNY-"+getLunyProductType()+"-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,8).toUpperCase();}function getOrCreateCheckoutToken(){let token=localStorage.getItem(CHECKOUT_TOKEN_KEY);if(!token){token=makeCheckoutToken();localStorage.setItem(CHECKOUT_TOKEN_KEY,token);}return token;}function createFreshCheckoutToken(){const token=makeCheckoutToken();localStorage.setItem(CHECKOUT_TOKEN_KEY,token);return token;}function waitLunyFrame(){return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));}function sleepLuny(ms){return new Promise(resolve=>setTimeout(resolve,ms));}async function waitCanvasReadyForSave(){try{if(typeof drawPreview==="function")drawPreview();}catch(e){console.warn("[LUNY] drawPreview before save failed",e);}await waitLunyFrame();await waitLunyFrame();const source=document.getElementById("canvasGuides");if(!source||!source.width||!source.height){throw new Error("預覽圖尚未準備完成，請稍後再試");}return source;}function makePreviewThumb(maxSize=360,quality=0.76){const source=document.getElementById("canvasGuides");if(!source)return"";try{if(typeof drawPreview==="function")drawPreview();}catch(e){}const sw=source.width||1;const sh=source.height||1;const max=Math.max(160,Number(maxSize)||360);const ratio=Math.min(1,max/sw,max/sh);const w=Math.max(1,Math.round(sw*ratio));const h=Math.max(1,Math.round(sh*ratio));const out=document.createElement("canvas");out.width=w;out.height=h;const ctx=out.getContext("2d");ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);try{ctx.drawImage(source,0,0,w,h);return out.toDataURL("image/jpeg",quality);}catch(e){console.warn("[LUNY] previewThumb 產生失敗",e);return"";}}function getCheckoutTotal(){return loadSavedDesignsForCheckout().reduce((sum,item)=>{return sum+(parseInt(item?.quote?.price||item?.price||"0",10)||0);},0);}function addSavedDesignToCheckoutList(item){
  saveLastEditProductUrl();
  // ✅ 跨商品共用明細修正版
  // 原本這裡會用 _es 篩掉不同商品頁儲存的款式，
  // 所以從全斷貼紙切回標籤貼紙後，會把全斷貼紙覆蓋掉。
  // 現在改為讀取共用購物明細 LUNY_CART_ITEMS_V1，直接合併，不再清空其他商品。
  const productType=String(item?.productType||getLunyProductType()).toUpperCase();
  const productName=productType==="FULLCUT"?"全斷貼紙":"標籤貼紙";
  item=normalizeCartItemForProduct({
    ...item,
    productType,
    productCode:item?.productCode||productName
  });

  const arr=loadSavedDesignsForCheckout();
  const idx=arr.findIndex(x=>String(x.designId)===String(item.designId));

  if(idx>=0){
    arr[idx]={...arr[idx],...item};
  }else{
    arr.push(item);
  }

  saveSavedDesignsForCheckout(arr);
  rememberLastEditProductUrl();
  renderCheckoutSummary();
}function deleteSavedDesign(index){
  if(window.__LUNY_CHECKOUT_UI_LOCKED__){
    console.warn("[LUNY] checkout locked: delete ignored");
    return;
  }

  const arr = loadSavedDesignsForCheckout();
  arr.splice(index, 1);

  saveSavedDesignsForCheckout(arr);

  // ✅ 關鍵：如果刪到 0 款，要連同 backup / legacy / cookie 一起清乾淨
  clearAllDesignGhostStorageIfCartEmpty(arr);

  renderCheckoutSummary();

  isDesignReadyForCheckout = arr.length > 0;
  updateOrderButtonState();
}
window.deleteSavedDesign = deleteSavedDesign;
function getCheckoutProductName(item){
  const rawType = String(item && item.productType || "").toUpperCase();
  const rawCode = String(item && item.productCode || "");
  if(rawType === "FULLCUT" || rawCode.indexOf("全斷") >= 0) return "全斷貼紙";
  return "標籤貼紙";
}
function getCheckoutProductTypeForGroup(item){
  const rawType = String(item && item.productType || "").toUpperCase();
  const rawCode = String(item && item.productCode || "");
  if(rawType === "FULLCUT" || rawCode.indexOf("全斷") >= 0) return "FULLCUT";
  return "LABEL";
}
function renderCheckoutSummary(){
  const box=document.getElementById("checkoutSummaryBox");
  const list=document.getElementById("checkoutDesignList");
  const totalEl=document.getElementById("checkoutTotalAmount");
  const tokenNote=document.getElementById("checkoutTokenNote");
  if(!box||!list||!totalEl)return;

  const arr=loadSavedDesignsForCheckout();
  if(!arr.length){
    box.style.display="none";
    list.innerHTML="";
    totalEl.textContent="0";
    if(tokenNote)tokenNote.textContent="";
    return;
  }

  box.style.display="block";
  let total=0;
  const groups=[
    {type:"LABEL",name:"標籤貼紙",items:[]},
    {type:"FULLCUT",name:"全斷貼紙",items:[]}
  ];

  arr.forEach((item,index)=>{
    const q=item.quote||{};
    const price=parseInt(q.price||item.price||"0",10)||0;
    total+=price;
    const type=getCheckoutProductTypeForGroup(item);
    const target=groups.find(g=>g.type===type)||groups[0];
    target.items.push({item,index,price});
  });

  list.innerHTML=groups
    .filter(group=>group.items.length)
    .map(group=>{
      return `
<div class="checkout-product-group" style="margin:14px 0 18px;">
  <div class="checkout-product-title" style="font-weight:700;font-size:15px;color:#111827;margin:0 0 8px;text-align:left;">${group.name}</div>
  ${group.items.map((row,groupIndex)=>{
    const item=row.item;
    const q=item.quote||{};
    const shapeText=q.shapeText||getShapeTextValue(q.shape);
    const materialText=q.materialText||getMaterialTextValue(q.material);
    const laminateText=q.laminateText||getLaminateTextValue(q.laminate);
    const urgentText=q.urgentText||getUrgentTextValue(q.urgent);
    const isNameSticker=String(item.productType||"").toUpperCase()==="NAME_STICKER" || /姓名貼/.test(String(item.productCode||""));
    const quantityText=isNameSticker ? (q.quantityText||"一份") : `${q.quantity||""} 張`;
    const edgeText=q.edgeText||(typeof getEdgeTextValue === "function" ? getEdgeTextValue(q.edgeOption, q.edgeColor) : (q.edgeOption === "on" ? "加白邊" : `滿版底色 ${q.edgeColor||""}`));
    const preview=item.previewThumb || item.previewUrl || item.previewDataUrl || item.thumbnail || "";
    return `
  <div class="checkout-design-item">
    <img class="checkout-design-thumb" src="${preview}" alt="${group.name}第 ${groupIndex + 1} 款預覽圖">
    <div>
      <div class="checkout-design-title">${groupIndex + 1}. ${group.name}｜小計 NT$ ${row.price}</div>
      <div class="checkout-design-info">
        尺寸：${q.widthCm || ""} × ${q.heightCm || ""} cm<br>
        形狀：${shapeText}<br>
        材質：${materialText}<br>
        上膜：${laminateText}<br>
        邊框：${edgeText}<br>
        數量：${quantityText}<br>
        急件：${urgentText}
      </div>
    </div>
    <div class="checkout-design-actions">
      <button type="button" class="checkout-delete-btn" onclick="deleteSavedDesign(${row.index})">刪除此款</button>
    </div>
  </div>`;
  }).join("")}
</div>`;
    })
    .join("");

  totalEl.textContent=String(total);
  localStorage.setItem(CHECKOUT_TOTAL_KEY,String(total));
  const token=getOrCreateCheckoutToken();
  if(tokenNote)tokenNote.textContent=`本次對帳編號：${token}｜共 ${arr.length} 款設計`;
}
function resetEditorForNextDesign(){const imgInput=document.getElementById("imgFile");const iconInput=document.getElementById("iconFile");const imgMeta=document.getElementById("imgFileMeta");const iconMeta=document.getElementById("iconFileMeta");const textContent=document.getElementById("textContent");if(imgInput)imgInput.value="";if(iconInput)iconInput.value="";if(imgMeta)imgMeta.textContent="尚未選擇檔案";if(iconMeta)iconMeta.innerHTML='尚未選擇檔案 <span class="badge">建議 ≥ 1.5cm</span>';if(textContent)textContent.value="";}function getOrCreateOrderSessionId(){let id=sessionStorage.getItem(ORDER_SESSION_STORAGE)||localStorage.getItem(ORDER_SESSION_STORAGE);if(!id){id="os_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10);}sessionStorage.setItem(ORDER_SESSION_STORAGE,id);localStorage.setItem(ORDER_SESSION_STORAGE,id);return id;}function makeLunyGroupId(){return "LUNY-GROUP-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,8).toUpperCase();}function getOrCreateGroupId(){let groupId=sessionStorage.getItem(GROUP_ID_STORAGE)||localStorage.getItem(GROUP_ID_STORAGE)||localStorage.getItem(CART_KEY_STORAGE)||"";if(!groupId||!/^LUNY-GROUP-/i.test(groupId)){groupId=makeLunyGroupId();}sessionStorage.setItem(GROUP_ID_STORAGE,groupId);localStorage.setItem(GROUP_ID_STORAGE,groupId);sessionStorage.setItem(CART_KEY_STORAGE,groupId);localStorage.setItem(CART_KEY_STORAGE,groupId);return groupId;}function getOrCreateCartKey(){return getOrCreateGroupId();}function savePendingDesignForCart(item,cartKey,orderSessionId){let arr=loadPendingDesigns();arr=arr.filter(x=>x&&x.cartKey===cartKey&&x.orderSessionId===orderSessionId);const existed=arr.some(x=>String(x.designId)===String(item.designId));if(!existed){arr.push({...item,cartKey,orderSessionId,addedToCartAt:new Date().toISOString()});}savePendingDesigns(arr);}function appendDesignIdToNoteUrl(url,designId){const extraText=`\n設計編號：${designId}`;if(url.includes("note=")){return url.replace(/note=([^&#]*)/,function(match,encodedNote){let oldNote="";try{oldNote=decodeURIComponent(encodedNote||"");}catch(e){oldNote=encodedNote||"";}return"note="+encodeURIComponent(oldNote+extraText);});}const glue=url.includes("#")?"&":"#";return url+glue+"note="+encodeURIComponent(`設計編號：${designId}`);}function getSelectTextById(id){const el=document.getElementById(id);if(!el)return"";if(el.tagName==="SELECT"){return el.options[el.selectedIndex]?.text||el.value||"";}return el.value||"";}function getMaterialTextValue(value){const map={artpaper:"白底銅板貼紙",pearlescent:"冷凍防水珠光貼紙",normalPearlescent:"一般防水珠光貼紙",shtte:"白底模造貼紙(可書寫)",transparent:"透明貼紙(無白墨)",kraft:"牛皮貼紙"};return map[value]||value||"";}function getLaminateTextValue(value){const map={none:"無",gloss:"亮膜",matte:"霧膜",film:"上膜","無":"無","亮膜":"亮膜","霧膜":"霧膜"};return map[value]||value||"";}function getUrgentTextValue(value){const map={normal:"一般件(3~4工作天寄出)",rush:"急件(1~2工作天寄出)",superrush:"特急件(當天寄出)"};return map[value]||value||"";}function getShapeTextValue(value){const map={circle:"圓形",roundrect:"矩形",rounded:"矩形",ellipse:"橢圓形",arch:"拱門型",custom:"客製化形狀"};return map[value]||value||"";}function getEdgeTextValue(value, color){return value==="on"?"加白邊":(`滿版底色${color?" "+color:""}`);}function buildOrderPayload(){const edgeOption=document.querySelector('input[name="edgeOption"]:checked')?.value||"off";const edgeColor=document.getElementById("edgeColor")?.value||document.getElementById("bgColor")?.value||"#ffffff";return{productCode:window.currentProductName||"",quote:{shape:document.getElementById("shape")?.value||"",widthCm:parseFloat(document.getElementById("widthCm")?.value||"0"),heightCm:parseFloat(document.getElementById("heightCm")?.value||"0"),material:document.getElementById("material")?.value||"",laminate:document.getElementById("laminate")?.value||"",quantity:parseInt(document.getElementById("quantity")?.value||"0",10),urgent:document.getElementById("urgent")?.value||"",edgeOption,edgeColor,edgeText:getEdgeTextValue(edgeOption, edgeColor),price:parseInt(document.getElementById("price")?.textContent||"0",10),summary:(typeof currentSummary==="string")?currentSummary:"",shapeText:getShapeTextValue(document.getElementById("shape")?.value||""),materialText:getMaterialTextValue(document.getElementById("material")?.value||""),laminateText:getLaminateTextValue(document.getElementById("laminate")?.value||""),urgentText:getUrgentTextValue(document.getElementById("urgent")?.value||"")},page:{href:location.href,path:location.pathname,title:document.title}};}function stripLargeImageDataForSheet(value){
try{
const cloned=JSON.parse(JSON.stringify(value||{}));
function cleanItem(item){
if(!item||typeof item!=="object")return item;
if(item.images){
item.imageInfo={removed:true,reason:"stripLargeImageDataForSheet",hasPrint:!!(item.images&&item.images.print),hasCut:!!(item.images&&item.images.cut)};
delete item.images;
}
["previewThumb","previewUrl","previewDataUrl","thumbnail"].forEach(k=>{
if(typeof item[k]==="string"&&item[k].startsWith("data:image/")){
item[k]="";
}
});
return item;
}
if(cloned.images){
cloned.imageInfo={
removed:true,
reason:"top_level_design_images_moved_to_cloud_storage",
hasPrint:!!(cloned.images&&cloned.images.print),
hasCut:!!(cloned.images&&cloned.images.cut)
};
delete cloned.images;
}
if(Array.isArray(cloned.items)){
cloned.items=cloned.items.map(cleanItem);
}
if(cloned.checkoutPayload&&Array.isArray(cloned.checkoutPayload.items)){
cloned.checkoutPayload.items=cloned.checkoutPayload.items.map(cleanItem);
}
return cloned;
}catch(e){
return value;
}
}async function postJsonToGAS(url,obj,timeoutMs){
const controller=(typeof AbortController!=="undefined")?new AbortController():null;
const timer=controller?setTimeout(()=>controller.abort(),Number(timeoutMs)||30000):null;
try{
const options={method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(obj)};
if(controller)options.signal=controller.signal;
const res=await fetch(url,options);
const text=await res.text();
let json=null;
try{
  json=JSON.parse(String(text||"").replace(/^\uFEFF/,""));
}catch(e){
  const err=new Error("GAS 回應暫時無法確認，將以相同設計編號重試。");
  err.code="GAS_NON_JSON_RESPONSE";
  err.retryable=true;
  err.responseStatus=Number(res&&res.status||0);
  err.responseContentType=String(res&&res.headers&&res.headers.get("content-type")||"");
  try{err.responseOrigin=new URL(res.url).origin;}catch(urlErr){err.responseOrigin="";}
  err.responsePreview=String(text||"").replace(/\s+/g," ").slice(0,240);
  console.warn("[LUNY] GAS 回應非 JSON",{
    code:err.code,
    status:err.responseStatus,
    contentType:err.responseContentType,
    origin:err.responseOrigin,
    preview:err.responsePreview
  });
  throw err;
}
return json;
}finally{
if(timer)clearTimeout(timer);
}
}

function isRetryableGasResult_(json){
  if(!json||typeof json!=="object")return false;
  if(json.retryable===true)return true;
  const code=String(json.code||"").toUpperCase();
  return [
    "WRITE_BUSY",
    "REQUEST_IN_PROGRESS",
    "ORDER_BIND_BUSY",
    "WEB_GATE_BUSY",
    "INTERNAL_ERROR"
  ].includes(code);
}

function isRetryableGasError_(err){
  if(!err)return false;
  if(err.retryable===true)return true;
  if(String(err.code||"").toUpperCase()==="GAS_NON_JSON_RESPONSE")return true;
  if(String(err.code||"").toUpperCase()==="GAS_UNCONFIRMED_DESIGN_RESPONSE")return true;
  if(err.name==="AbortError")return true;
  const msg=String(err&&err.message?err.message:err);
  return /network|fetch|timeout|timed out|abort|failed to fetch/i.test(msg);
}

function validateDesignSaveResponse_(responseJson,expectedDesignId){
  const expected=String(expectedDesignId||"").trim();
  const returned=String(responseJson&&responseJson.designId||"").trim();
  const responseKind=String(responseJson&&responseJson.responseKind||"").trim();
  const responseTimestamp=String(responseJson&&responseJson.ts||"").trim();
  const hasValidTimestamp=responseTimestamp!==""&&!Number.isNaN(Date.parse(responseTimestamp));
  const confirmed=
    returned!==""&&
    returned===expected&&
    responseKind==="design_saved"&&
    hasValidTimestamp;
  return {
    ok:confirmed,
    code:"GAS_UNCONFIRMED_DESIGN_RESPONSE",
    error:returned!==expected
      ? "GAS 回傳的 designId 與本次設計不一致，將以相同設計編號重試。"
      : responseKind!=="design_saved"
        ? "GAS 回應不是設計儲存確認，將以相同設計編號安全對帳。"
        : "GAS 回應缺少有效儲存時間，將以相同設計編號安全對帳。",
    expectedDesignId:expected,
    responseDesignId:returned,
    responseKind,
    responseHasTimestamp:hasValidTimestamp
  };
}

async function postJsonToGASWithRetry(url,obj,options){
  options=options||{};
  const timingTrace=window.__LUNY_ACTIVE_SAVE_TIMING__||null;
  const attempts=Math.max(1,Number(options.attempts||4));
  const timeoutMs=Number(options.timeoutMs||30000);
  const timeoutMsByAttempt=Array.isArray(options.timeoutMsByAttempt)
    ? options.timeoutMsByAttempt
    : [];
  const delays=Array.isArray(options.delays)&&options.delays.length
    ? options.delays
    : [0,800,1600,3200];
  let lastJson=null;
  let lastErr=null;

  for(let attempt=1;attempt<=attempts;attempt++){
    if(attempt>1){
      const scheduledWaitMs=Number(
        delays[attempt-1]||delays[delays.length-1]||1500
      );
      const serverWaitMs=Number(
        lastJson&&lastJson.retryAfterMs
          ? lastJson.retryAfterMs
          : 0
      );
      let waitMs=Math.max(scheduledWaitMs,serverWaitMs);
      waitMs=Math.max(250,waitMs)+Math.floor(Math.random()*250);

      if(typeof options.onRetry==="function"){
        try{options.onRetry(attempt,waitMs,lastJson,lastErr);}catch(e){}
      }

      markLunySaveTiming_(timingTrace,"gas_retry_wait",{
        attempt,
        waitMs,
        priorResultCode:String(lastJson&&lastJson.code||""),
        priorErrorCode:String(lastErr&&lastErr.code||"")
      });
      await sleepLuny(waitMs);
    }

    const attemptTimeoutMs=Math.max(
      1000,
      Number(timeoutMsByAttempt[attempt-1]||timeoutMs)
    );
    const gasAttemptStartedMs=lunyTimingNow_();
    if(timingTrace)timingTrace.gasAttempts=attempt;
    markLunySaveTiming_(timingTrace,"gas_attempt_start",{attempt,timeoutMs:attemptTimeoutMs});
    try{
      const json=await postJsonToGAS(url,obj,attemptTimeoutMs);
      lastJson=json;
      lastErr=null;
      markLunySaveTiming_(timingTrace,"gas_attempt_response",{
        attempt,
        durationMs:lunyRoundMs_(lunyTimingNow_()-gasAttemptStartedMs),
        ok:!!(json&&json.ok),
        resultCode:String(json&&json.code||""),
        responseDesignId:String(json&&json.designId||""),
        responseKind:String(json&&json.responseKind||""),
        responseHasTimestamp:!!(json&&json.ts)
      });

      if(json&&json.ok){
        let validation={ok:true};
        if(typeof options.validateSuccess==="function"){
          const checked=options.validateSuccess(json);
          if(checked===false){
            validation={ok:false};
          }else if(checked&&typeof checked==="object"){
            validation=checked;
          }
        }

        if(validation&&validation.ok===false){
          const err=new Error(
            String(validation.error||"GAS 回應未明確確認本次設計，將以相同設計編號重試。")
          );
          err.code=String(validation.code||"GAS_UNCONFIRMED_DESIGN_RESPONSE");
          err.retryable=true;
          err.expectedDesignId=String(validation.expectedDesignId||"");
          err.responseDesignId=String(validation.responseDesignId||json.designId||"");
          err.responseKind=String(validation.responseKind||json.responseKind||"");
          err.responseHasTimestamp=!!(
            validation.responseHasTimestamp!==undefined
              ? validation.responseHasTimestamp
              : (json&&json.ts)
          );

          lastErr=err;
          lastJson=null;
          markLunySaveTiming_(timingTrace,"gas_attempt_invalid_response",{
            attempt,
            durationMs:lunyRoundMs_(lunyTimingNow_()-gasAttemptStartedMs),
            errorCode:err.code,
            expectedDesignId:err.expectedDesignId,
            responseDesignId:err.responseDesignId,
            responseKind:err.responseKind,
            responseHasTimestamp:err.responseHasTimestamp
          });

          if(attempt>=attempts)throw err;
          continue;
        }

        return json;
      }
      if(!isRetryableGasResult_(json)||attempt>=attempts)return json;
    }catch(err){
      lastErr=err;
      lastJson=null;
      markLunySaveTiming_(timingTrace,"gas_attempt_error",{
        attempt,
        durationMs:lunyRoundMs_(lunyTimingNow_()-gasAttemptStartedMs),
        ...lunyErrorTimingInfo_(err)
      });
      if(!isRetryableGasError_(err)||attempt>=attempts)throw err;
    }
  }

  if(lastErr)throw lastErr;
  return lastJson;
}
const LUNY_UPLOAD_SIGNER_URL=window.LUNY_UPLOAD_SIGNER_URL||"https://luny-upload-signer-377746408360.asia-east1.run.app";
// 客戶原圖壓縮規格：完整保留原始範圍，不放大、不套用任何預覽編輯。
// 4600px 可涵蓋目前最大貼紙尺寸約 300ppi 的需求；同時限制總像素，降低手機記憶體壓力。
const LUNY_CUSTOMER_SOURCE_MAX_SIDE=4600;
const LUNY_CUSTOMER_SOURCE_MAX_PIXELS=16000000;
const LUNY_CUSTOMER_SOURCE_JPEG_QUALITY=0.92;
function buildPublicGcsUrlFromSigned_(signed){
  signed=signed||{};
  const bucket=String(signed.bucket||"").trim();
  const objectName=String(signed.objectName||"").trim();
  if(!bucket||!objectName)return "";
  return "https://storage.googleapis.com/"+bucket+"/"+objectName.split("/").map(encodeURIComponent).join("/");
}
async function requestSignedUploadUrl(designId,assetType,contentType){
const res=await fetch(`${LUNY_UPLOAD_SIGNER_URL}/create-upload-url`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({designId,assetType,contentType:contentType||"image/png"})});
const json=await res.json();
if(!json||!json.ok){throw new Error((json&&json.error)?json.error:"取得雲端上傳網址失敗");}
return json;
}
async function uploadBlobToSignedUrl(uploadUrl,blob,contentType){
const res=await fetch(uploadUrl,{method:"PUT",headers:{"Content-Type":contentType||blob.type||"image/png"},body:blob});
if(!res.ok){throw new Error(`上傳雲端失敗：HTTP ${res.status}`);}
return true;
}
async function uploadBlobAssetToCloud(args){
const designId=args&&args.designId;
const assetType=args&&args.assetType;
const blob=args&&args.blob;
const contentType=args&&args.contentType||blob&&blob.type||"image/png";
const timingTrace=window.__LUNY_ACTIVE_SAVE_TIMING__||null;
if(!designId)throw new Error("缺少 designId，無法上傳圖檔");
if(!assetType)throw new Error("缺少 assetType，無法上傳圖檔");
if(!blob||typeof blob.size!=="number"||blob.size<=0)throw new Error(`${assetType} 沒有可上傳的 Blob 圖檔`);
const signerStartedMs=lunyTimingNow_();
let signed=null;
try{
  signed=await requestSignedUploadUrl(designId,assetType,contentType);
  markLunySaveTiming_(timingTrace,`upload_${assetType}_signed_url_ready`,{
    durationMs:lunyRoundMs_(lunyTimingNow_()-signerStartedMs),
    sizeBytes:Number(blob.size||0)
  });
}catch(err){
  markLunySaveTiming_(timingTrace,`upload_${assetType}_signed_url_error`,{
    durationMs:lunyRoundMs_(lunyTimingNow_()-signerStartedMs),
    sizeBytes:Number(blob.size||0),
    ...lunyErrorTimingInfo_(err)
  });
  throw err;
}
console.log(`[LUNY] 準備上傳 ${assetType}`,{sizeKB:Math.round(blob.size/1024),contentType,objectName:signed.objectName});
const uploadStartedMs=lunyTimingNow_();
try{
  await uploadBlobToSignedUrl(signed.uploadUrl,blob,contentType);
  markLunySaveTiming_(timingTrace,`upload_${assetType}_complete`,{
    durationMs:lunyRoundMs_(lunyTimingNow_()-uploadStartedMs),
    sizeBytes:Number(blob.size||0)
  });
}catch(err){
  markLunySaveTiming_(timingTrace,`upload_${assetType}_error`,{
    durationMs:lunyRoundMs_(lunyTimingNow_()-uploadStartedMs),
    sizeBytes:Number(blob.size||0),
    ...lunyErrorTimingInfo_(err)
  });
  throw err;
}
const publicUrl=signed.publicUrl||buildPublicGcsUrlFromSigned_(signed);
return {
  assetType,
  objectName:signed.objectName||"",
  fileUrl:publicUrl||signed.fileUrl||"",
  gsUrl:signed.fileUrl||"",
  bucket:signed.bucket||"",
  contentType,
  sizeBytes:blob.size,
  uploadedAt:new Date().toISOString()
};
}
function getCustomerSourceFile_(formalAssets){
  try{
    return formalAssets?.pdfSourceFile||document.getElementById("imgFile")?.files?.[0]||null;
  }catch(e){
    return null;
  }
}
function canvasToLunyBlob_(canvas,contentType,quality,label){
  return new Promise((resolve,reject)=>{
    try{
      canvas.toBlob(blob=>{
        if(blob&&blob.size>0){
          resolve(blob);
        }else{
          reject(new Error((label||"客戶原圖")+"轉換失敗，未產生有效圖檔"));
        }
      },contentType,quality);
    }catch(err){
      reject(err);
    }
  });
}

async function makePreviewThumbBlob_(maxSize=220,quality=0.62){
  const source=document.getElementById("canvasGuides");
  if(!source)throw new Error("找不到預覽畫布，無法產生預覽圖 Blob");
  try{if(typeof drawPreview==="function")drawPreview();}catch(e){}
  const sw=source.width||1;
  const sh=source.height||1;
  const max=Math.max(160,Number(maxSize)||220);
  const ratio=Math.min(1,max/sw,max/sh);
  const w=Math.max(1,Math.round(sw*ratio));
  const h=Math.max(1,Math.round(sh*ratio));
  const out=document.createElement("canvas");
  out.width=w;
  out.height=h;
  try{
    const ctx=out.getContext("2d");
    if(!ctx)throw new Error("瀏覽器無法建立預覽圖畫布");
    ctx.fillStyle="#ffffff";
    ctx.fillRect(0,0,w,h);
    ctx.drawImage(source,0,0,w,h);
    if(typeof window.LUNY_decoratePreviewThumbCanvas==="function"){
      window.LUNY_decoratePreviewThumbCanvas(out);
    }
    const blob=await canvasToLunyBlob_(out,"image/jpeg",quality,"預覽圖");
    return {blob,contentType:"image/jpeg",widthPx:w,heightPx:h,sizeBytes:blob.size};
  }finally{
    try{out.width=1;out.height=1;}catch(e){}
  }
}
async function decodeCustomerSourceImage_(file){
  if(typeof createImageBitmap==="function"){
    try{
      const bitmap=await createImageBitmap(file,{imageOrientation:"from-image"});
      if(bitmap&&bitmap.width&&bitmap.height){
        return {
          source:bitmap,
          width:bitmap.width,
          height:bitmap.height,
          cleanup:function(){
            try{if(typeof bitmap.close==="function")bitmap.close();}catch(e){}
          }
        };
      }
    }catch(err){
      console.warn("[LUNY] createImageBitmap 讀取客戶原圖失敗，改用 Image 備援",err);
    }
  }

  return await new Promise((resolve,reject)=>{
    const objectUrl=URL.createObjectURL(file);
    const img=new Image();
    let settled=false;
    function cleanupUrl(){
      try{URL.revokeObjectURL(objectUrl);}catch(e){}
    }
    img.onload=function(){
      if(settled)return;
      settled=true;
      const width=Number(img.naturalWidth||img.width||0);
      const height=Number(img.naturalHeight||img.height||0);
      if(!width||!height){
        cleanupUrl();
        reject(new Error("無法讀取客戶原圖尺寸"));
        return;
      }
      resolve({
        source:img,
        width,
        height,
        cleanup:cleanupUrl
      });
    };
    img.onerror=function(){
      if(settled)return;
      settled=true;
      cleanupUrl();
      reject(new Error("客戶原圖格式無法由瀏覽器讀取"));
    };
    img.src=objectUrl;
  });
}
async function compressCustomerSourceFile_(file){
  if(!file)throw new Error("找不到客戶最初上傳的原圖");
  if(!String(file.type||"").toLowerCase().startsWith("image/")){
    throw new Error("客戶原圖不是可讀取的圖片格式");
  }

  const decoded=await decodeCustomerSourceImage_(file);
  let canvas=null;
  try{
    const sourceWidth=Math.max(1,Number(decoded.width||0));
    const sourceHeight=Math.max(1,Number(decoded.height||0));
    const sideRatio=Math.min(1,LUNY_CUSTOMER_SOURCE_MAX_SIDE/Math.max(sourceWidth,sourceHeight));
    const pixelRatio=Math.min(1,Math.sqrt(LUNY_CUSTOMER_SOURCE_MAX_PIXELS/(sourceWidth*sourceHeight)));
    const ratio=Math.min(sideRatio,pixelRatio,1);
    const outputWidth=Math.max(1,Math.round(sourceWidth*ratio));
    const outputHeight=Math.max(1,Math.round(sourceHeight*ratio));

    canvas=document.createElement("canvas");
    canvas.width=outputWidth;
    canvas.height=outputHeight;
    const ctx=canvas.getContext("2d",{alpha:true});
    if(!ctx)throw new Error("瀏覽器無法建立客戶原圖壓縮畫布");

    // 只做完整範圍等比例縮小；不套用預覽畫布的裁切、位移、旋轉、出血、底色或調色。
    ctx.clearRect(0,0,outputWidth,outputHeight);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(decoded.source,0,0,sourceWidth,sourceHeight,0,0,outputWidth,outputHeight);

    const originalType=String(file.type||"").toLowerCase();
    const keepPng=originalType==="image/png";
    const contentType=keepPng?"image/png":"image/jpeg";
    const quality=keepPng?undefined:LUNY_CUSTOMER_SOURCE_JPEG_QUALITY;
    const blob=await canvasToLunyBlob_(canvas,contentType,quality);

    return {
      blob,
      contentType,
      originalFilename:String(file.name||""),
      originalContentType:originalType,
      originalSizeBytes:Number(file.size||0),
      sourceWidth,
      sourceHeight,
      outputWidth,
      outputHeight,
      compressed:ratio<1||blob.size<Number(file.size||0)
    };
  }finally{
    try{if(decoded&&typeof decoded.cleanup==="function")decoded.cleanup();}catch(e){}
    if(canvas){
      try{canvas.width=1;canvas.height=1;}catch(e){}
    }
  }
}
async function uploadCustomerSourceToCloud_(args){
  const designId=args&&args.designId;
  const file=args&&args.file;
  const timingTrace=window.__LUNY_ACTIVE_SAVE_TIMING__||null;
  if(!designId)throw new Error("缺少 designId，無法上傳客戶原圖");
  if(!file)throw new Error("找不到客戶最初上傳的原圖");

  setSaveProgress(saveProgressPercent,"正在準備客戶原圖");
  const compressStartedMs=lunyTimingNow_();
  let prepared=null;
  try{
    prepared=await compressCustomerSourceFile_(file);
    markLunySaveTiming_(timingTrace,"customer_source_compress_ready",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-compressStartedMs),
      originalSizeBytes:Number(file.size||0),
      uploadSizeBytes:Number(prepared&&prepared.blob&&prepared.blob.size||0)
    });
  }catch(err){
    markLunySaveTiming_(timingTrace,"customer_source_compress_error",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-compressStartedMs),
      originalSizeBytes:Number(file.size||0),
      ...lunyErrorTimingInfo_(err)
    });
    throw err;
  }
  let lastErr=null;

  // 客戶原圖使用自己的單檔重試；不改動既有 preview／print／cut 的產生與驗證規則。
  for(let attempt=1;attempt<=2;attempt++){
    try{
      if(attempt>1){
        setSaveProgress(saveProgressPercent,"客戶原圖上傳未完成，正在單獨重試");
        await sleepLuny(800);
      }else{
        setSaveProgress(saveProgressPercent,"正在上傳客戶原圖");
      }

      const signerStartedMs=lunyTimingNow_();
      const signed=await requestSignedUploadUrl(designId,"customer_source",prepared.contentType);
      markLunySaveTiming_(timingTrace,"upload_customer_source_signed_url_ready",{
        attempt,
        durationMs:lunyRoundMs_(lunyTimingNow_()-signerStartedMs),
        sizeBytes:Number(prepared.blob.size||0)
      });
      console.log("[LUNY] 準備上傳 customer_source",{
        originalFilename:prepared.originalFilename,
        originalSizeKB:Math.round(prepared.originalSizeBytes/1024),
        uploadSizeKB:Math.round(prepared.blob.size/1024),
        sourceSize:prepared.sourceWidth+"x"+prepared.sourceHeight,
        outputSize:prepared.outputWidth+"x"+prepared.outputHeight,
        contentType:prepared.contentType,
        objectName:signed.objectName,
        attempt
      });
      const uploadStartedMs=lunyTimingNow_();
      await uploadBlobToSignedUrl(signed.uploadUrl,prepared.blob,prepared.contentType);
      markLunySaveTiming_(timingTrace,"upload_customer_source_complete",{
        attempt,
        durationMs:lunyRoundMs_(lunyTimingNow_()-uploadStartedMs),
        sizeBytes:Number(prepared.blob.size||0)
      });
      const publicUrl=signed.publicUrl||buildPublicGcsUrlFromSigned_(signed);
      return {
        assetType:"customer_source",
        objectName:signed.objectName||"",
        fileUrl:publicUrl||signed.fileUrl||"",
        gsUrl:signed.fileUrl||"",
        bucket:signed.bucket||"",
        contentType:prepared.contentType,
        sizeBytes:prepared.blob.size,
        originalFilename:prepared.originalFilename,
        originalContentType:prepared.originalContentType,
        originalSizeBytes:prepared.originalSizeBytes,
        sourceWidth:prepared.sourceWidth,
        sourceHeight:prepared.sourceHeight,
        outputWidth:prepared.outputWidth,
        outputHeight:prepared.outputHeight,
        compressed:prepared.compressed,
        uploadedAt:new Date().toISOString()
      };
    }catch(err){
      lastErr=err;
      markLunySaveTiming_(timingTrace,"upload_customer_source_attempt_error",{
        attempt,
        ...lunyErrorTimingInfo_(err)
      });
      console.warn(`[LUNY] customer_source 第 ${attempt} 次上傳失敗`,err);
    }
  }

  throw lastErr||new Error("客戶原圖上傳失敗");
}
const LUNY_ASSET_UPLOAD_CONCURRENCY=2;

async function runLunyUploadJobsWithLimit_(jobs,limit){
  const list=Array.isArray(jobs)?jobs:[];
  if(!list.length)return;
  let cursor=0;
  const failures=[];
  const workerCount=Math.max(1,Math.min(Number(limit)||1,list.length));
  const workers=Array.from({length:workerCount},async()=>{
    while(true){
      const index=cursor++;
      if(index>=list.length)return;
      const job=list[index];
      try{
        await job.run();
      }catch(err){
        failures.push({key:job.key,label:job.label,error:err});
      }
    }
  });
  await Promise.all(workers);
  if(failures.length){
    const error=new Error(failures.map(item=>`${item.label}：${item.error&&item.error.message?item.error.message:item.error}`).join("；"));
    error.assetFailures=failures;
    throw error;
  }
}

function createLunyUploadState_(customerSourceRequired){
  return {
    preview:null,
    print:null,
    cut:null,
    customerSource:null,
    customerSourceRequired:!!customerSourceRequired
  };
}

// Water-crystal output explicitly preserves the uploaded PNG bytes. The cut
// asset is only a compatibility reference, so all three roles can share print.
// Other products and exporters without these guarantees keep the four uploads.
function canShareCrystalOriginalPng_(formalAssets,file){
  const print=formalAssets&&formalAssets.print;
  const cut=formalAssets&&formalAssets.cut;
  const exactPng=print?.originalPngPreserved===true&&cut?.originalPngPreserved===true;
  const renderedPdf=!!file&&formalAssets?.pdfSourceFile===file&&
    print?.pdfPageRasterized===true&&cut?.pdfPageRasterized===true;
  return getLunyProductType()==="CRYSTAL_TRANSFER"&&!!file&&file.size>0&&
    !!print&&!!cut&&(exactPng||renderedPdf)&&cut.compatibilityOnly===true&&
    cut.noCutlineRequired===true&&print.contentType==="image/png"&&
    cut.contentType==="image/png"&&Number(print.sizeBytes)===file.size&&
    Number(cut.sizeBytes)===file.size;
}
function shareCrystalOriginalPngMetadata_(result,formalAssets,file){
  if(!result.print)return;
  const print=formalAssets.print;
  result.cut={
    ...result.print,assetType:"cut",sharedAssetType:"print",
    compatibilityOnly:true,noCutlineRequired:true
  };
  result.customerSource={
    ...result.print,assetType:"customer_source",sharedAssetType:"print",
    originalFilename:String((formalAssets.pdfOriginal||file).name||""),
    originalContentType:formalAssets.pdfOriginal?"application/pdf":String(file.type||"image/png"),
    originalSizeBytes:(formalAssets.pdfOriginal||file).size,
    sourceWidth:Number(print.widthPx||0),sourceHeight:Number(print.heightPx||0),
    outputWidth:Number(print.widthPx||0),outputHeight:Number(print.heightPx||0),
    compressed:false
  };
  // Keep exporter flags/dimensions for retry checks; release redundant blobs.
  try{formalAssets.print.blob=null;formalAssets.cut.blob=null;}catch(e){}
}

async function uploadDesignAssetsToCloud(designId,formalAssets,previewAsset,existingResult){
  const customerSourceFile=getCustomerSourceFile_(formalAssets);
  const result=existingResult||createLunyUploadState_(!!customerSourceFile);
  result.customerSourceRequired=!!customerSourceFile;
  result.crystalSharedOriginal=canShareCrystalOriginalPng_(formalAssets,customerSourceFile);
  const jobs=[];
  updateLunyAssetUploadProgress_(result);

  function addBlobJob(key,label,assetType,asset,statusText){
    if(result[key])return;
    const blob=asset&&asset.blob;
    if(!blob||!blob.size)return;
    jobs.push({
      key,
      label,
      run:async()=>{
        setSaveProgress(saveProgressPercent,String(statusText||"正在上傳圖檔").replace(/…$/,""));
        result[key]=await uploadBlobAssetToCloud({
          designId,
          assetType,
          blob,
          contentType:asset.contentType||blob.type||"image/png"
        });
        // 成功後只保留雲端 metadata，釋放本地 Blob 參考；失敗檔仍保留供下一輪單檔重試。
        try{asset.blob=null;}catch(e){}
        updateLunyAssetUploadProgress_(result);
      }
    });
  }

  addBlobJob("preview","預覽圖","preview",previewAsset,"正在上傳預覽圖…");
  addBlobJob("print","印刷檔","print",formalAssets&&formalAssets.print,"正在上傳印刷圖…");
  if(canShareCrystalOriginalPng_(formalAssets,customerSourceFile)){
    try{
      await runLunyUploadJobsWithLimit_(jobs,LUNY_ASSET_UPLOAD_CONCURRENCY);
    }finally{
      // Even when preview fails, retain the successful original and its aliases.
      // The existing retry loop then uploads only the missing preview.
      shareCrystalOriginalPngMetadata_(result,formalAssets,customerSourceFile);
    }
    return result;
  }
  addBlobJob("cut","切割檔","cut",formalAssets&&formalAssets.cut,"正在上傳刀模圖…");

  if(customerSourceFile&&!result.customerSource){
    jobs.push({
      key:"customerSource",
      label:"客戶原圖",
      run:async()=>{
        result.customerSource=await uploadCustomerSourceToCloud_({designId,file:customerSourceFile});
        updateLunyAssetUploadProgress_(result);
      }
    });
  }

  await runLunyUploadJobsWithLimit_(jobs,LUNY_ASSET_UPLOAD_CONCURRENCY);
  return result;
}
function assertUploadedDesignAssetsReady(uploadedAssets){
  const a=uploadedAssets||{};
  const missing=[];
  const invalid=[];
  function check(key,label,required){
    const item=a[key]||null;
    if(!item){
      if(required)missing.push(label);
      return;
    }
    if(!item.objectName)invalid.push(label+" objectName");
    if(!item.fileUrl)invalid.push(label+" fileUrl");
    if(!item.sizeBytes)invalid.push(label+" sizeBytes");
  }

  // 減壓版 V1.1：標籤 / 全斷正式儲存必須三檔都完成。
  // 任一檔缺失時，直接中止：不送 GAS、不加入結帳清單、不進設計師表。
  check("preview","預覽圖",true);
  check("print","印刷檔",true);
  check("cut","切割檔",true);

  // 有最初 imgFile 時，customer_source 也必須成功，確保設計資料夾確實收到原圖壓縮版。
  if(a.customerSourceRequired){
    check("customerSource","客戶原圖",true);
  }

  if(missing.length||invalid.length){
    const msg=[];
    if(missing.length)msg.push(missing.join("、")+"尚未完成上傳");
    if(invalid.length)msg.push("檔案資訊不完整："+invalid.join("、"));
    throw new Error(msg.join("；")+"，請重新儲存設計。");
  }
  return true;
}
function buildCloudAssetMeta(uploadedAssets){
const a=uploadedAssets||{};
return {
previewObjectName:a.preview?.objectName||"",
previewFileUrl:a.preview?.fileUrl||"",
previewContentType:a.preview?.contentType||"",
previewSizeBytes:a.preview?.sizeBytes||0,
printObjectName:a.print?.objectName||"",
printFileUrl:a.print?.fileUrl||"",
printContentType:a.print?.contentType||"",
printSizeBytes:a.print?.sizeBytes||0,
cutObjectName:a.cut?.objectName||"",
cutFileUrl:a.cut?.fileUrl||"",
cutContentType:a.cut?.contentType||"",
cutSizeBytes:a.cut?.sizeBytes||0,
customerSourceObjectName:a.customerSource?.objectName||"",
customerSourceFileUrl:a.customerSource?.fileUrl||"",
customerSourceContentType:a.customerSource?.contentType||"",
customerSourceSizeBytes:a.customerSource?.sizeBytes||0,
customerSourceOriginalFilename:a.customerSource?.originalFilename||"",
customerSourceOriginalContentType:a.customerSource?.originalContentType||"",
customerSourceOriginalSizeBytes:a.customerSource?.originalSizeBytes||0,
customerSourceSourceWidth:a.customerSource?.sourceWidth||0,
customerSourceSourceHeight:a.customerSource?.sourceHeight||0,
customerSourceOutputWidth:a.customerSource?.outputWidth||0,
customerSourceOutputHeight:a.customerSource?.outputHeight||0,
customerSourceCompressed:!!a.customerSource?.compressed,
cutSharedWithPrint:a.cut?.sharedAssetType==="print",
customerSourceSharedWithPrint:a.customerSource?.sharedAssetType==="print"
};
}
window.uploadBlobAssetToCloud=uploadBlobAssetToCloud;
window.runLunyUploadJobsWithLimit_=runLunyUploadJobsWithLimit_;
window.createLunyUploadState_=createLunyUploadState_;
window.compressCustomerSourceFile_=compressCustomerSourceFile_;
window.uploadCustomerSourceToCloud_=uploadCustomerSourceToCloud_;
window.uploadDesignAssetsToCloud=uploadDesignAssetsToCloud;
window.assertUploadedDesignAssetsReady=assertUploadedDesignAssetsReady;
function getUrlCheckoutParam(name){try{const qs=new URLSearchParams(location.search||"");const hs=new URLSearchParams((location.hash||"").replace(/^#/,""));return qs.get(name)||hs.get(name)||"";}catch(e){return"";}}function getCurrentCheckoutToken(){try{return localStorage.getItem(CHECKOUT_TOKEN_KEY)||getUrlCheckoutParam("checkoutToken")||readBackupObject()?.checkoutToken||"";}catch(e){return localStorage.getItem(CHECKOUT_TOKEN_KEY)||getUrlCheckoutParam("checkoutToken")||"";}}function getCurrentCheckoutTotal(){try{return parseInt(localStorage.getItem(CHECKOUT_TOTAL_KEY)||getUrlCheckoutParam("checkoutTotal")||"0",10)||readBackupObject()?.checkoutTotal||0;}catch(e){return parseInt(localStorage.getItem(CHECKOUT_TOTAL_KEY)||getUrlCheckoutParam("checkoutTotal")||"0",10)||0;}}async function logOrderDebugToGAS(step,message,extra){try{const body={type:"orderDebug",step:String(step||""),message:typeof message==="string"?message:JSON.stringify(message||{}),checkoutToken:getCurrentCheckoutToken(),orderNo:extra&&extra.orderNo?String(extra.orderNo):"",designId:extra&&extra.designId?String(extra.designId):"",designIds:extra&&extra.designIds?extra.designIds:getPendingDesignIds(),extra:extra||{},page:{href:location.href,path:location.pathname,title:document.title},userAgent:navigator.userAgent,createdAt:new Date().toISOString()};return await postJsonToGAS(GAS_SAVE_URL,stripLargeImageDataForSheet(body));}catch(e){console.warn("[LUNY] debug log failed",step,e);return null;}}function getCheckoutPayloadItems(){try{const raw=localStorage.getItem(CHECKOUT_PAYLOAD_KEY);const obj=raw?JSON.parse(raw):null;return Array.isArray(obj?.items)?obj.items:[];}catch(e){return[];}}function getOrderCheckoutItemsForSubmit(){const sources=[];try{const backup=readBackupObject();if(Array.isArray(backup?.items))sources.push(...backup.items);}catch(e){}try{sources.push(...getCheckoutPayloadItems());}catch(e){}try{sources.push(...loadSavedDesignsForCheckout());}catch(e){}try{sources.push(...loadPendingDesigns());}catch(e){}const map=new Map();sources.forEach(item=>{if(!item||!item.designId)return;const id=String(item.designId);const old=map.get(id)||{};const merged={...old,...item};const oldPreview=old.previewThumb||old.previewUrl||old.previewDataUrl||old.thumbnail||"";const newPreview=item.previewThumb||item.previewUrl||item.previewDataUrl||item.thumbnail||"";const preview=newPreview||oldPreview;if(preview){merged.previewThumb=preview;delete merged.previewUrl;delete merged.previewDataUrl;delete merged.thumbnail;}map.set(id,merged);});return Array.from(map.values());}function readLastOrderPreviewSnapshot(){try{const raw=localStorage.getItem(ORDER_PREVIEW_SNAPSHOT_KEY);const obj=raw?JSON.parse(raw):null;return obj&&Array.isArray(obj.items)?obj:null;}catch(e){return null;}}
function saveLastOrderPreviewSnapshot(orderNo,items){try{const clean=(Array.isArray(items)?items:[]).filter(x=>x&&x.designId).map(item=>{const q=item.quote||{};const preview=item.previewThumb||item.previewUrl||item.previewDataUrl||item.thumbnail||"";return{designId:item.designId,productCode:item.productCode||"",quote:q,previewThumb:preview,price:item.price||q.price||0};});if(!clean.length)return;localStorage.setItem(ORDER_PREVIEW_SNAPSHOT_KEY,JSON.stringify({orderNo:String(orderNo||""),items:clean,savedAt:new Date().toISOString()}));}catch(e){console.warn("[LUNY] 訂單頁快照儲存失敗",e);}}
function getItemsForOrderPreview(orderNo){let items=getOrderCheckoutItemsForSubmit().filter(x=>x&&x.designId);if(items.length){saveLastOrderPreviewSnapshot(orderNo,items);return items;}const snap=readLastOrderPreviewSnapshot();if(snap&&(!orderNo||!snap.orderNo||String(snap.orderNo)===String(orderNo))){return snap.items||[];}return[];}
function renderLunyOrderPreviewOnThankYouPage(){return;}function getPendingDesignIds(){hydratePendingDesignStorageFromAllSources();const ids=[];function add(list){(list||[]).forEach(id=>{const v=String(id||"").trim();if(v&&!ids.includes(v))ids.push(v);});}add(uniqueDesignIdsFromItems(loadPendingDesigns()));add(uniqueDesignIdsFromItems(getCheckoutPayloadItems()));add(uniqueDesignIdsFromItems(loadSavedDesignsForCheckout()));add(readDesignIdsFromLocation());add(readDesignIdsFromStorageText(getLunyCookie(PENDING_DESIGN_IDS_KEY)));const backup=readBackupObject();if(backup){add(backup.designIds||[]);add(uniqueDesignIdsFromItems(backup.items||[]));}add(readDesignIdsFromStorageKey(PENDING_DESIGN_IDS_KEY));add(readDesignIdsFromStorageKey(DESIGN_ID_KEY));LEGACY_DESIGN_ID_KEYS.forEach(key=>add(readDesignIdsFromStorageKey(key)));return ids;}function clearPendingDesignsAfterConfirmed(){window.__lc=1;try{localStorage.setItem(ORDER_COMPLETED_AT_KEY,String(Date.now()));}catch(e){}[PENDING_DESIGNS_KEY,DESIGN_ID_KEY,LAST_SAVED_DESIGN_KEY,SAVED_DESIGNS_KEY,CHECKOUT_TOTAL_KEY,CHECKOUT_PAYLOAD_KEY,CHECKOUT_TOKEN_KEY,PENDING_DESIGN_IDS_KEY,PENDING_DESIGN_BACKUP_KEY,CART_KEY_STORAGE,ORDER_SESSION_STORAGE,CHECKOUT_IN_PROGRESS_KEY,"LUNY_PENDING_ORDER_V1",LEGACY_DRAFTS_KEY,"latestDesignId","pendingDesignIds","lunyDesignIds","luny_order_draft_ids"].forEach(key=>{try{localStorage.removeItem(key);}catch(e){}try{sessionStorage.removeItem(key);}catch(e){}});removeLunyCookie(PENDING_DESIGN_IDS_KEY);removeLunyCookie(PENDING_DESIGN_BACKUP_KEY);LEGACY_DESIGN_ID_KEYS.forEach(key=>{try{localStorage.removeItem(key);}catch(e){}});}function clearLegacyCheckoutGhosts(){try{[PENDING_DESIGNS_KEY,LAST_SAVED_DESIGN_KEY,CHECKOUT_PAYLOAD_KEY,CHECKOUT_TOTAL_KEY,CHECKOUT_TOKEN_KEY,PENDING_DESIGN_IDS_KEY,PENDING_DESIGN_BACKUP_KEY,CART_KEY_STORAGE,ORDER_SESSION_STORAGE,CHECKOUT_IN_PROGRESS_KEY,"LUNY_PENDING_ORDER_V1","latestDesignId","pendingDesignIds","lunyDesignIds","luny_order_draft_ids",LEGACY_DRAFTS_KEY].forEach(key=>{localStorage.removeItem(key);try{sessionStorage.removeItem(key);}catch(e){}});removeLunyCookie(PENDING_DESIGN_IDS_KEY);removeLunyCookie(PENDING_DESIGN_BACKUP_KEY);}catch(e){console.warn("[LUNY] clearLegacyCheckoutGhosts failed",e);}}async function confirmOrderToGAS(orderNo,receiverName){

  let finalOrderNo=String(orderNo||"").trim();

  if(!finalOrderNo){
    try{
      const raw=
        localStorage.getItem("LUNY_ORDER_NO_MAPPING_V1") ||
        sessionStorage.getItem("LUNY_ORDER_NO_MAPPING_V1");

      const m=raw?JSON.parse(raw):null;

      if(m&&m.orderNo){
        finalOrderNo=String(m.orderNo||"").trim();
      }
    }catch(e){}
  }

  const extractedReceiverName =
    cleanReceiverName_(receiverName) ||
    extractReceiverNameFromPage() ||
    "";

  const finalReceiverName=cleanReceiverName_(extractedReceiverName);

  console.log("[LUNY DEBUG] confirmOrderToGAS 傳入 receiverName=", receiverName);
  console.log("[LUNY DEBUG] confirmOrderToGAS 最終 finalReceiverName=", finalReceiverName);

  let designIds=getPendingDesignIds();

  const checkoutItemsForSubmit=getOrderCheckoutItemsForSubmit();
  const checkoutToken=getCurrentCheckoutToken();
  const checkoutTotal=getCurrentCheckoutTotal();
  const bindRequestId=getStableLunyRequestId(
    "bind_order",
    checkoutToken,
    finalOrderNo
  );

  if(!designIds.length&&checkoutItemsForSubmit.length){
    designIds=checkoutItemsForSubmit
      .map(item=>item&&item.designId)
      .filter(Boolean)
      .map(String);
  }

  if(!finalOrderNo){
    await logOrderDebugToGAS(
      "real_order_no_required_skip_write",
      {
        checkoutToken,
        designIdsCount:designIds.length,
        itemsCount:checkoutItemsForSubmit.length,
        receiverName:finalReceiverName,
        message:"沒有正式 1shop 訂單編號，不寫入 orders/designer_report"
      },
      {
        checkoutToken,
        designIds
      }
    );

    throw new Error("尚未偵測到正式 1shop 訂單編號，暫不寫入 ORDERS。");
  }

  if(!designIds.length&&!checkoutToken){
    throw new Error("找不到已儲存的 designId，也找不到 checkoutToken，無法綁定正式訂單。");
  }

  saveLastOrderPreviewSnapshot(finalOrderNo,checkoutItemsForSubmit);
  renderLunyOrderPreviewOnThankYouPage();

  const oneShopText=(document.body&&document.body.innerText)
    ? document.body.innerText.slice(0,20000)
    : "";

  const bodyObj={
    type:"orderMeta",
    v:13,
    requestId:bindRequestId,
    bindRequestId:bindRequestId,
    phase2FrontendVersion:LUNY_PHASE2_FRONTEND_VERSION,

    orderNo:finalOrderNo,

    receiverName:finalReceiverName,
    recipientName:finalReceiverName,
    shippingName:finalReceiverName,

    designIds,
    checkoutItems:checkoutItemsForSubmit,
    checkoutToken,
    checkoutTotal,

    oneShopText,
    orderPageText:oneShopText,

    orderStatus:"confirmed",
    confirmed:true,

    page:{
      href:location.href,
      path:location.pathname,
      title:document.title
    },

    userAgent:navigator.userAgent,
    createdAt:new Date().toISOString()
  };

  await logOrderDebugToGAS(
    "write_order_started",
    {
      orderNo:finalOrderNo,
      checkoutToken,
      requestId:bindRequestId,
      orderStatus:bodyObj.orderStatus,
      receiverName:finalReceiverName,
      designIdsCount:designIds.length,
      itemsCount:checkoutItemsForSubmit.length
    },
    {
      orderNo:finalOrderNo,
      designIds
    }
  );

  console.log("✅ LUNY 準備回寫正式訂單",bodyObj);

  const json=await postJsonToGASWithRetry(
    GAS_SAVE_URL,
    stripLargeImageDataForSheet(bodyObj),
    {
      attempts:4,
      timeoutMs:45000,
      delays:[0,1000,2000,4000],
      onRetry:function(attempt,waitMs){
        console.warn("[LUNY] 正式訂單回寫忙碌，準備重試",{
          attempt:attempt,
          waitMs:waitMs,
          orderNo:finalOrderNo
        });
      }
    }
  );

  if(!json||!json.ok){
    await logOrderDebugToGAS(
      "write_order_failed",
      (json&&json.error)?json.error:"正式訂單寫入 GAS 失敗",
      {
        orderNo:finalOrderNo,
        receiverName:finalReceiverName,
        designIds,
        checkoutToken
      }
    );

    throw new Error((json&&json.error)?json.error:"正式訂單寫入 GAS 失敗");
  }

  const confirmedDesignIds=designIds.length
    ? designIds
    : (json.designIds||[]);

  rememberConfirmedOrder(finalOrderNo,confirmedDesignIds);

  await logOrderDebugToGAS(
    "write_order_success",
    {
      orderNo:finalOrderNo,
      checkoutToken,
      orderStatus:bodyObj.orderStatus,
      receiverName:finalReceiverName,
      requestId:bindRequestId,
      queueId:json.queueId||"",
      productionSync:json.productionSync||"queued",
      queueStatus:json.queueStatus||"pending",
      results:json.results||[]
    },
    {
      orderNo:finalOrderNo,
      designIds:confirmedDesignIds
    }
  );

  clearPendingDesignsAfterConfirmed();

  console.log(
    "✅ LUNY 正式訂單核心資料已完成",
    finalOrderNo,
    confirmedDesignIds,
    {
      requestId:bindRequestId,
      queueId:json.queueId||"",
      productionSync:json.productionSync||"queued",
      queueStatus:json.queueStatus||"pending"
    }
  );

  return json;
}

window.lunyConfirmOrderToGAS=confirmOrderToGAS;function loadConfirmedOrders(){try{const raw=localStorage.getItem(CONFIRMED_ORDERS_KEY);const arr=raw?JSON.parse(raw):[];return Array.isArray(arr)?arr:[];}catch(e){return[];}}function rememberConfirmedOrder(orderNo,designIds){const arr=loadConfirmedOrders();const key=String(orderNo||"").trim();if(!key)return;const next=arr.filter(x=>String(x.orderNo)!==key);next.push({orderNo:key,designIds:designIds||[],confirmedAt:new Date().toISOString()});localStorage.setItem(CONFIRMED_ORDERS_KEY,JSON.stringify(next.slice(-30)));}function hasConfirmedOrder(orderNo){const key=String(orderNo||"").trim();return!!key&&loadConfirmedOrders().some(x=>String(x.orderNo)===key);}function isLikelyOneShopOrderNo(value){const v=String(value||"").trim();return /^ST\d{6,20}$/i.test(v)||/^[A-Z]{1,6}\d{8,20}$/i.test(v);}function extractOrderNoFromAnyText(text){if(!text)return"";const source=String(text);const patterns=[/訂單(?:號碼|編號)\s*[:：#＃]?\s*([A-Za-z]{1,6}\d{6,20})/i,/訂單成立\s*[:：#＃]?\s*([A-Za-z]{1,6}\d{6,20})/i,/Order\s*(?:No\.?|Number|#)?\s*[:：#＃]?\s*([A-Za-z]{1,6}\d{6,20})/i,/transaction[_\s-]?id\s*[=:："']+\s*([A-Za-z]{1,6}\d{6,20})/i,/order[_\s-]?(?:id|no|number)\s*[=:："']+\s*([A-Za-z]{1,6}\d{6,20})/i,/\b(ST\d{6,20})\b/i,/\b([A-Za-z]{1,6}\d{8,20})\b/i];for(const re of patterns){const m=source.match(re);if(m&&m[1]&&isLikelyOneShopOrderNo(m[1]))return m[1].trim();}return"";}function extractOneShopOrderNoFromPage(){try{const raw=localStorage.getItem("LUNY_ORDER_NO_MAPPING_V1")||sessionStorage.getItem("LUNY_ORDER_NO_MAPPING_V1");const m=raw?JSON.parse(raw):null;if(m&&m.orderNo&&isLikelyOneShopOrderNo(m.orderNo))return String(m.orderNo).trim();}catch(e){}try{const url=new URL(location.href);const keys=["order","orderNo","order_no","orderId","order_id","id","sn","tradeNo","trade_no"];for(const key of keys){const v=url.searchParams.get(key);if(v&&isLikelyOneShopOrderNo(v))return String(v).trim();}}catch(e){}const fromHref=extractOrderNoFromAnyText(location.href||"");if(fromHref)return fromHref;const text=(document.body&&document.body.innerText)?document.body.innerText:"";const fromText=extractOrderNoFromAnyText(text);if(fromText)return fromText;const html=(document.documentElement&&document.documentElement.innerHTML)?document.documentElement.innerHTML:"";const fromHtml=extractOrderNoFromAnyText(html);if(fromHtml)return fromHtml;if(window.dataLayer&&Array.isArray(window.dataLayer)){for(let i=window.dataLayer.length-1;i>=0;i--){const e=window.dataLayer[i];if(!e)continue;const v=e.orderId||e.order_id||e.transaction_id||e.transactionId||e.orderNo||e.order_no;if(v&&isLikelyOneShopOrderNo(v))return String(v).trim();const found=extractOrderNoFromAnyText(JSON.stringify(e));if(found)return found;}}return"";}function cleanReceiverName_(name){
  name=String(name||"").trim();
  name=name
    .replace(/^[：:\s]+/,"")
    .replace(/\s+/g," ")
    .trim();

  const badWords=[
    "貼",
    "姓名貼",
    "熱門姓名貼",
    "客製貼紙",
    "所有商品",
    "成品案例",
    "顧客好評",
    "常見問題",
    "報價&預覽貼紙",
    "訂單查詢",
    "會員登入",
    "購物車",
    "立即結帳",
    "訂單明細",
    "付款方式",
    "配送方式",
    "商品名稱",
    "數量",
    "金額",
    "收件資訊",
    "收件人",
    "收件者",
    "取件人",
    "聯絡電話",
    "電話",
    "手機",
    "Email",
    "E-mail",
    "地址",
    "備註",
    "給店家留言",
    "付款金額",
    "總計",
    "小計",
    "對帳編號",
    "LUNY",
    "LUNY TW",
    "如你所願",
    "如你所願 LUNY",
    "如你所願 Luny"
  ];

  if(!name)return "";
  if(badWords.includes(name))return "";

  if(
    /姓名貼|所有商品|客製貼紙|熱門姓名貼|顧客好評|成品案例|常見問題|訂單查詢|收件資訊|付款金額|客製化貼紙專用付款商品|對帳編號|LUNY-|https?:\/\//.test(name) ||
    /^LUNY(\s*TW)?$/i.test(name) ||
    /如你所願/i.test(name)
  ){
    return "";
  }

  if(/^\d+$/.test(name))return "";
  if(/^NT\$/.test(name))return "";
  if(name.length>50)return "";

  return name;
}


function extractReceiverNameFromDOM_(){

  // =========================
  // 1. 1shop 完成頁固定 DOM 結構
  // .row
  //   .col-sm-3 = 收件人
  //   .col-sm-9 .td = 收件人姓名
  // =========================
  const rows=document.querySelectorAll(".row");

  for(const row of rows){
    const labelEl=
      row.querySelector(".col-sm-3") ||
      row.querySelector(".col-3") ||
      row.children[0];

    const valueEl=
      row.querySelector(".col-sm-9 .td") ||
      row.querySelector(".col-sm-9") ||
      row.querySelector(".col-9 .td") ||
      row.querySelector(".col-9") ||
      row.children[1];

    const labelText=String(
      labelEl ? (labelEl.innerText || labelEl.textContent || "") : ""
    )
      .replace(/\s+/g,"")
      .trim();

    if(
      labelText==="收件人" ||
      labelText==="收件者" ||
      labelText==="取件人"
    ){
      const value=valueEl ? (valueEl.innerText || valueEl.textContent || "") : "";
      const cleaned=cleanReceiverName_(value);

      console.log("[LUNY DEBUG] DOM row 收件人=", cleaned);

      if(cleaned)return cleaned;
    }
  }

  // =========================
  // 2. 備援：常見 input / class selector
  // =========================
  const selectors=[
    '[name="recipient_name"]',
    '[name="receiver_name"]',
    '[name="receiverName"]',
    '[name="customer_name"]',
    '[name="name"]',
    '#recipient_name',
    '#receiver_name',
    '#receiverName',
    '.recipient-name',
    '.receiver-name',
    '.customer-name'
  ];

  for(const sel of selectors){
    const els=document.querySelectorAll(sel);
    for(const el of els){
      const value=
        el.value ||
        el.textContent ||
        el.innerText ||
        el.getAttribute("content") ||
        "";

      const cleaned=cleanReceiverName_(value);

      console.log("[LUNY DEBUG] DOM selector 收件人=", sel, cleaned);

      if(cleaned)return cleaned;
    }
  }

  console.warn("[LUNY DEBUG] DOM 抓不到收件人");
  return "";
}


function extractReceiverNameFromText_(text){

  const raw=String(text||"")
    .replace(/\r/g,"\n")
    .replace(/\u00a0/g," ")
    .replace(/[ \t]+/g," ")
    .trim();

  if(!raw)return "";

  console.log("[LUNY DEBUG] 完成頁文字前4000字=", raw.slice(0,4000));

  function pickCandidate(v){
    v=String(v||"")
      .replace(/^[：:\s]+/,"")
      .replace(/\s+/g," ")
      .trim();

    v=v
      .replace(/^(收件人|收件者|取件人)\s*[:：]?\s*/,"")
      .replace(/\s*(聯絡電話|電話|手機|Email|E-mail|地址|配送方式|付款方式|訂單狀態|運送方式).*$/i,"")
      .trim();

    return cleanReceiverName_(v);
  }

  // =========================
  // 1. 同一行格式
  // 收件人 阮翊凱 聯絡電話
  // 收件人：阮翊凱
  // =========================
  const sameLinePatterns=[
    /(?:收件資訊|收件資料)[\s\S]{0,1500}?(?:收件人|收件者|取件人)\s*[:：]?\s*([^\n\r]{2,60}?)(?=\s*(?:聯絡電話|電話|手機|Email|E-mail|地址|配送方式|付款方式|訂單狀態|運送方式|$))/,
    /(?:^|\n|\s)(?:收件人|收件者|取件人)\s*[:：]\s*([^\n\r]{2,60}?)(?=\s*(?:聯絡電話|電話|手機|Email|E-mail|地址|配送方式|付款方式|訂單狀態|運送方式|$))/,
    /(?:^|\n|\s)(?:收件人|收件者|取件人)\s+([^\n\r]{2,60}?)(?=\s*(?:聯絡電話|電話|手機|Email|E-mail|地址|配送方式|付款方式|訂單狀態|運送方式|$))/
  ];

  for(const re of sameLinePatterns){
    const m=raw.match(re);
    if(m&&m[1]){
      const cleaned=pickCandidate(m[1]);
      console.log("[LUNY DEBUG] sameLine 收件人=", cleaned);
      if(cleaned)return cleaned;
    }
  }

  // =========================
  // 2. 換行格式
  // 收件人
  // 阮翊凱
  // =========================
  const lines=raw
    .split(/\n+/)
    .map(s=>s.replace(/\s+/g," ").trim())
    .filter(Boolean);

  for(let i=0;i<lines.length;i++){
    const line=lines[i];

    if(/^(收件人|收件者|取件人)\s*[:：]?$/.test(line)){
      for(let j=i+1;j<Math.min(lines.length,i+6);j++){
        const cleaned=pickCandidate(lines[j]);
        if(cleaned){
          console.log("[LUNY DEBUG] nextLine 收件人=", cleaned);
          return cleaned;
        }
      }
    }

    if(/^(收件人|收件者|取件人)\s*[:：]?\s+/.test(line)){
      const cleaned=pickCandidate(line);
      if(cleaned){
        console.log("[LUNY DEBUG] inlineLine 收件人=", cleaned);
        return cleaned;
      }
    }
  }

  // =========================
  // 3. 最後備援：哈囉 XXX
  // =========================
  const helloMatch=raw.match(/哈囉\s*([^\n\r，,]{2,40})/);
  if(helloMatch&&helloMatch[1]){
    const cleaned=pickCandidate(helloMatch[1]);
    console.log("[LUNY DEBUG] hello 收件人=", cleaned);
    if(cleaned)return cleaned;
  }

  console.warn("[LUNY DEBUG] 文字抓不到收件人");
  return "";
}


function extractReceiverNameFromStorage_(){
  try{
    const keys=[
      CHECKOUT_PAYLOAD_KEY,
      "LUNY_PENDING_ORDER_V1",
      "LUNY_PENDING_DESIGN_BACKUP_V1"
    ];

    for(const key of keys){
      const raw=localStorage.getItem(key)||sessionStorage.getItem(key)||"";
      if(!raw)continue;

      const obj=JSON.parse(raw);

      const candidates=[
        obj&&obj.receiverName,
        obj&&obj.recipientName,
        obj&&obj.shippingName,
        obj&&obj.receiver,
        obj&&obj.recipient,
        obj&&obj.checkoutPayload&&obj.checkoutPayload.receiverName,
        obj&&obj.checkoutPayload&&obj.checkoutPayload.recipientName,
        obj&&obj.checkoutPayload&&obj.checkoutPayload.shippingName,
        obj&&obj.payload&&obj.payload.receiverName,
        obj&&obj.payload&&obj.payload.recipientName,
        obj&&obj.payload&&obj.payload.shippingName
      ];

      for(const v of candidates){
        const candidate=cleanReceiverName_(v);
        if(candidate){
          console.log("[LUNY DEBUG] storage 收件人=", candidate);
          return candidate;
        }
      }

      if(Array.isArray(obj&&obj.items)){
        for(const item of obj.items){
          const q=item&&item.quote||{};
          const itemCandidates=[
            item&&item.receiverName,
            item&&item.recipientName,
            item&&item.shippingName,
            item&&item.receiver,
            item&&item.recipient,
            q&&q.receiverName,
            q&&q.recipientName,
            q&&q.shippingName,
            q&&q.receiver,
            q&&q.recipient
          ];

          for(const v of itemCandidates){
            const candidate=cleanReceiverName_(v);
            if(candidate){
              console.log("[LUNY DEBUG] storage item 收件人=", candidate);
              return candidate;
            }
          }
        }
      }
    }
  }catch(e){
    console.warn("[LUNY DEBUG] storage 收件人讀取失敗",e);
  }

  try{
    const simpleKeys=["receiverName","LUNY_RECEIVER_NAME","recipient_name","recipientName","shippingName","receiver_name","receiverName"];
    for(const key of simpleKeys){
      const candidate=cleanReceiverName_(localStorage.getItem(key)||sessionStorage.getItem(key));
      if(candidate){
        console.log("[LUNY DEBUG] storage simple 收件人=", candidate);
        return candidate;
      }
    }
  }catch(e){}

  return "";
}


function extractReceiverNameFromPage(){

  const fromDOM=extractReceiverNameFromDOM_();

  const fromText=extractReceiverNameFromText_(
    (document.body&&document.body.innerText)?document.body.innerText:""
  );

  // storage 只當最後備援，避免抓到舊測試資料
  const fromStorage=extractReceiverNameFromStorage_();

  console.log("[LUNY DEBUG] fromDOM 收件人=", fromDOM);
  console.log("[LUNY DEBUG] fromText 收件人=", fromText);
  console.log("[LUNY DEBUG] fromStorage 收件人=", fromStorage);

  const finalName=fromDOM || fromText || fromStorage || "";

  console.log("[LUNY DEBUG] extractReceiverNameFromPage 最終收件人=", finalName);

  return finalName;
}

async function waitReceiverNameFromPage(maxTry=30,intervalMs=300){
  let receiverName="";
  for(let i=1;i<=maxTry;i++){
    receiverName=extractReceiverNameFromPage();
    if(receiverName){
      try{await logOrderDebugToGAS("receiver_name_detected",{receiverName,tries:i},{receiverName});}catch(e){}
      return receiverName;
    }
    await new Promise(resolve=>setTimeout(resolve,intervalMs));
  }
  try{await logOrderDebugToGAS("receiver_name_detect_failed",{tries:maxTry,bodyText:(document.body&&document.body.innerText?document.body.innerText.slice(0,1200):"")},{});}catch(e){}
  return extractReceiverNameFromPage()||"";
}
function isRealOneShopCompletePageFrontend(orderNo){const text=(document.body&&document.body.innerText)?document.body.innerText:"";const pathOk=/\/order\b/i.test(location.pathname||"");const hasOrderNo=text.includes("訂單號碼")||text.includes("訂單編號")||(orderNo&&text.includes(orderNo));const done=["已收到您的訂單","已經收到您的訂單","感謝您的訂購","感謝您的購買","訂單已成立","訂單成立","訂購完成","付款完成","請拍照","儲存網址以便日後查詢"].some(k=>text.includes(k));const fake=["完成頁尚未偵測到正式 1shop 訂單編號","完成頁尚未偵測到正式1shop訂單編號","order_no_detect_failed","尚未偵測到正式"].some(k=>text.includes(k));return !!(pathOk&&hasOrderNo&&done&&!fake);}let autoConfirmOrderRunning=false;let orderNoDetectedLogged="";async function tryAutoConfirmOrderFromThankYouPage(){
if(autoConfirmOrderRunning)return;
const detectedOrderNo=extractOneShopOrderNoFromPage();
const designIds=getPendingDesignIds();
const checkoutToken=getCurrentCheckoutToken();
let orderNo=detectedOrderNo||"";
if(!orderNo){
if(!designIds.length&&!checkoutToken)return;
const debugKey=checkoutToken||designIds.join(",")||"no_order_no";
if(orderNoDetectedLogged!==debugKey){
orderNoDetectedLogged=debugKey;
await logOrderDebugToGAS("order_no_detect_failed_wait_real_order_no",{checkoutToken,designIds,message:"完成頁尚未偵測到正式 1shop 訂單編號；若訂單頁已抓到，會由訂單頁綁定寫入 orders/designer_report"},{checkoutToken,designIds});
}
renderLunyOrderPreviewOnThankYouPage();
return;
}else if(orderNoDetectedLogged!==orderNo){
orderNoDetectedLogged=orderNo;
await logOrderDebugToGAS("order_no_detected",{orderNo,checkoutToken},{orderNo});
}
if(!isRealOneShopCompletePageFrontend(orderNo)){
await logOrderDebugToGAS("skip_not_real_complete_page_frontend",{orderNo,checkoutToken,bodyText:(document.body&&document.body.innerText?document.body.innerText.slice(0,1200):"")},{orderNo,checkoutToken});
renderLunyOrderPreviewOnThankYouPage();
return;
}
if(hasConfirmedOrder(orderNo)){
console.log("✅ LUNY 此訂單已回寫過，略過",orderNo);
renderLunyOrderPreviewOnThankYouPage();
clearPendingDesignsAfterConfirmed();
return;
}
if(!designIds.length&&!checkoutToken){
window.__LUNY_MISSING_DESIGN_IDS_RETRY__=(window.__LUNY_MISSING_DESIGN_IDS_RETRY__||0)+1;
console.warn("⚠️ LUNY 找到完成頁，但暫時找不到待回寫 designId / checkoutToken，先保留前台暫存並重試",orderNo,window.__LUNY_MISSING_DESIGN_IDS_RETRY__);
if(window.__LUNY_MISSING_DESIGN_IDS_RETRY__===1||window.__LUNY_MISSING_DESIGN_IDS_RETRY__===8){await logOrderDebugToGAS("missing_design_context_retry",{orderNo,retry:window.__LUNY_MISSING_DESIGN_IDS_RETRY__},{orderNo});}
renderLunyOrderPreviewOnThankYouPage();
return;
}
autoConfirmOrderRunning=true;
try{
await confirmOrderToGAS(orderNo,await waitReceiverNameFromPage());
console.log("✅ LUNY 訂單完成，已清除前台暫存：",orderNo);
}catch(e){
console.error("[LUNY] 自動回寫 ORDERS 失敗，保留前台暫存供重試/補單",e);
await logOrderDebugToGAS("write_order_failed",e&&e.message?e.message:String(e),{orderNo,designIds,checkoutToken});
}finally{
autoConfirmOrderRunning=false;
}
}function shouldRunOrderCompleteWatcher(){const path=String(location.pathname||"");const href=String(location.href||"");return /\/order\b/i.test(path)||/\/order\b/i.test(href);}function startOrderCompleteWatcher(){if(!shouldRunOrderCompleteWatcher()){return;}let tries=0;let orderNoFailedLogged=false;logOrderDebugToGAS("complete_page_loaded",{checkoutToken:getCurrentCheckoutToken(),href:location.href});const timer=setInterval(()=>{tries+=1;hydratePendingDesignStorageFromAllSources();renderLunyOrderPreviewOnThankYouPage();tryAutoConfirmOrderFromThankYouPage();const currentOrderNo=extractOneShopOrderNoFromPage();if(tries>=20&&!currentOrderNo&&!orderNoFailedLogged){orderNoFailedLogged=true;logOrderDebugToGAS("order_no_detect_failed",{tries,checkoutToken:getCurrentCheckoutToken(),bodyText:(document.body&&document.body.innerText?document.body.innerText.slice(0,500):"")});}const fallbackOrderNo=getCurrentCheckoutToken()?("待補_"+getCurrentCheckoutToken()):"";if(tries>=120||hasConfirmedOrder(currentOrderNo)||hasConfirmedOrder(fallbackOrderNo))clearInterval(timer);},500);renderLunyOrderPreviewOnThankYouPage();tryAutoConfirmOrderFromThankYouPage();}hydratePendingDesignStorageFromAllSources();if(shouldRunOrderCompleteWatcher()){if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",startOrderCompleteWatcher);}else{startOrderCompleteWatcher();}}let isSavingDesign=false;let isDesignReadyForCheckout=false;let uploadCountdownTimer=null;function setSaveStatus(text){const statusEl=document.getElementById("saveDesignStatus");if(statusEl)statusEl.textContent=text;}function setSaveButtonText(text){const btn=document.getElementById("saveDesignBtn");if(btn)btn.textContent=text;}function setOrderButtonLocked(locked,reasonText){const orderBtn=document.getElementById("orderLink");if(!orderBtn)return;orderBtn.disabled=!!locked;orderBtn.setAttribute("aria-disabled",locked?"true":"false");if(locked){orderBtn.style.opacity="0.45";orderBtn.style.cursor="not-allowed";orderBtn.title=reasonText||"請先完成儲存設計";}else{orderBtn.style.opacity="";orderBtn.style.cursor="";orderBtn.title="";}}function updateOrderButtonState(){if(isSavingDesign){setOrderButtonLocked(true,"正在儲存設計，請稍候");return;}if(!isDesignReadyForCheckout){setOrderButtonLocked(true,"請先完成儲存設計");return;}setOrderButtonLocked(false);}function clearUploadCountdown(){if(uploadCountdownTimer){clearInterval(uploadCountdownTimer);uploadCountdownTimer=null;}}function startUploadCountdown(totalSeconds=15){clearUploadCountdown();let remain=Number(totalSeconds)||15;setSaveStatus(`正在上傳圖檔，預計${remain}秒`);uploadCountdownTimer=setInterval(()=>{remain-=1;if(remain>0){setSaveStatus(`正在上傳圖檔，預計${remain}秒`);}else{clearUploadCountdown();setSaveStatus("正在上傳圖檔，請稍候…");}},1000);}function isLunyBleedRiskCancelError(err){
  const msg = String((err && (err.message || err.name)) || err || "");
  return /LUNY_BLEED_RISK|USER_CANCELLED|WAITING_USER_CONFIRM|出血|白邊/.test(msg);
}
let saveProgressPercent=0;
let saveProgressTarget=0;
let saveProgressText="正在儲存設計";
let saveProgressTimer=null;
function renderSaveProgress_(){const shown=Math.max(0,Math.min(100,Math.floor(saveProgressPercent)));setSaveStatus(`${saveProgressText} ${shown}%`);setSaveButtonText(`儲存中 ${shown}%`);syncCrystalProgressAction_(shown);}
function stopSaveProgressAnimation_(){if(saveProgressTimer){clearInterval(saveProgressTimer);saveProgressTimer=null;}}
function ensureSaveProgressAnimation_(){if(saveProgressTimer)return;saveProgressTimer=setInterval(()=>{const distance=saveProgressTarget-saveProgressPercent;if(distance<=0.01){saveProgressPercent=saveProgressTarget;renderSaveProgress_();if(saveProgressTarget>=100)stopSaveProgressAnimation_();return;}let step;if(saveProgressTarget>=100){step=Math.max(0.65,distance*0.22);}else if(saveProgressTarget>=94&&saveProgressPercent>=80){step=Math.max(0.08,Math.min(0.24,distance*0.04));}else{step=Math.max(0.25,Math.min(1.25,distance*0.14));}saveProgressPercent=Math.min(saveProgressTarget,saveProgressPercent+step);renderSaveProgress_();},80);}
function resetSaveProgress(){stopSaveProgressAnimation_();saveProgressPercent=0;saveProgressTarget=0;saveProgressText="正在儲存設計";}
function setSaveProgress(percent,text){const next=Math.max(0,Math.min(100,Number(percent)||0));saveProgressTarget=Math.max(saveProgressTarget,next);if(text)saveProgressText=String(text);renderSaveProgress_();ensureSaveProgressAnimation_();}
function completeSaveProgress_(text){saveProgressText=String(text||"儲存完成");saveProgressTarget=100;ensureSaveProgressAnimation_();return new Promise(resolve=>{const startedAt=Date.now();const watcher=setInterval(()=>{if(saveProgressPercent>=99.9||Date.now()-startedAt>=900){clearInterval(watcher);saveProgressPercent=100;saveProgressTarget=100;renderSaveProgress_();stopSaveProgressAnimation_();resolve();}},40);});}
function clearUploadCountdown(){/* 相容既有呼叫：上傳階段改為百分比完成度。 */}
function startUploadCountdown(){setSaveProgress(Math.max(saveProgressTarget,35),"正在上傳圖檔");}

function updateLunyAssetUploadProgress_(result){
  const a=result||{};
  const roles=a.crystalSharedOriginal?[a.preview,a.print]:[a.preview,a.print,a.cut];
  if(!a.crystalSharedOriginal&&a.customerSourceRequired)roles.push(a.customerSource);
  const done=roles.filter(Boolean).length,total=roles.length;
  setSaveProgress(35+Math.round((done/Math.max(1,total))*45),`正在上傳圖檔（${done}/${total}）`);
}
// The crystal page moves its primary action between the quote and mobile dock.
// Keep its existing click/lock behavior; mirror the same progress visually and
// accessibly without racing the page's own button-text observer.
function syncCrystalProgressAction_(shown){
  const primary=document.getElementById("lunyCrystalUXPrimary");
  if(!primary)return;
  if(!document.getElementById("lunyCrystalSaveProgressStyle")){
    const style=document.createElement("style");
    style.id="lunyCrystalSaveProgressStyle";
    style.textContent='#lunyCrystalUXPrimary[data-luny-save-progress]{font-size:0!important;}#lunyCrystalUXPrimary[data-luny-save-progress]::after{content:attr(data-luny-save-progress);font-size:14px;font-weight:700;}';
    document.head.appendChild(style);
  }
  if(!primary.hasAttribute("data-luny-save-progress")){
    primary.dataset.lunySaveProgressPrevLabel=primary.getAttribute("aria-label")||"";
  }
  const text=`儲存中 ${shown}%`;
  primary.setAttribute("data-luny-save-progress",text);
  primary.setAttribute("aria-label",text);
}
function clearCrystalProgressAction_(){
  const primary=document.getElementById("lunyCrystalUXPrimary");
  if(!primary||!primary.hasAttribute("data-luny-save-progress"))return;
  primary.removeAttribute("data-luny-save-progress");
  const previous=primary.dataset.lunySaveProgressPrevLabel;
  if(previous)primary.setAttribute("aria-label",previous);else primary.removeAttribute("aria-label");
  delete primary.dataset.lunySaveProgressPrevLabel;
}

function markLunyBleedSaveCancelled(){
  try{
    clearUploadCountdown();
    stopSaveProgressAnimation_();
    clearCrystalProgressAction_();
  }catch(e){}
  try{
    if(typeof setSaveStatus === "function") setSaveStatus("已取消儲存設計，請調整圖片後再按一次儲存。");
    if(typeof setSaveButtonText === "function"){
      setSaveButtonText("已取消");
      setTimeout(()=>{ setSaveButtonText("儲存設計"); }, 1200);
    }
  }catch(e){}
}
async function buildFreshSafeOrderPayloadForSave(){
  await waitCanvasReadyForSave();

  try{
    if(typeof drawPreview === "function") drawPreview();
  }catch(e){
    console.warn("[LUNY] drawPreview before export failed", e);
  }

  await waitLunyFrame();
  await waitLunyFrame();

  const payload = buildOrderPayload();
  const pdf=window.LUNY_crystalPdf;
  const selectedPdf=pdf?.isPreviewFile(document.getElementById("imgFile")?.files?.[0]);
  if(!selectedPdf&&typeof window.getPrintAndCutBlobs!=="function"){
    throw new Error("Phase 3 正式輸出尚未載入，找不到 getPrintAndCutBlobs()。");
  }
  const formalAssets=selectedPdf?await pdf.buildFormalAssets():await window.getPrintAndCutBlobs();
  if(selectedPdf){
    payload.quote=payload.quote||{};
    payload.quote.previewMode="pdf_first_page_crystal_preview";
    payload.quote.printAssetRule="pdf_first_page_rasterized_png";
  }
  if(!formalAssets?.print?.blob||!formalAssets?.cut?.blob){
    throw new Error("印刷檔或切割檔 Blob 產生失敗，請重新儲存設計。");
  }
  return {payload,formalAssets};
}
async function saveDesignToGAS(){
  if(window.LUNY_crystalPdf?.isPreparing())return null;
  if(window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__){console.warn("[LUNY] saveDesignToGAS ignored: global lock");return null;}
  if(isSavingDesign){console.warn("[LUNY] saveDesignToGAS ignored: already saving");return null;}

  const btn=document.getElementById("saveDesignBtn");
  if(!btn){return null;}
  let activeDesignId="";
  let designMetadataWriteStarted=false;
  let backendDesignConfirmed=false;
  let saveConfirmed=false;
  const saveTiming=createLunySaveTiming_();
  window.__LUNY_ACTIVE_SAVE_TIMING__=saveTiming;
  markLunySaveTiming_(saveTiming,"save_started");

  try{
    if(typeof window.lunyConfirmBleedBeforeSave==="function"){
      const ok=window.lunyConfirmBleedBeforeSave();
      if(!ok){
        finishLunySaveTiming_(saveTiming,"cancelled",{reason:"bleed-check"});
        if(window.__LUNY_ACTIVE_SAVE_TIMING__===saveTiming)window.__LUNY_ACTIVE_SAVE_TIMING__=null;
        markLunyBleedSaveCancelled();
        return null;
      }
    }else{
      console.warn("[LUNY] lunyConfirmBleedBeforeSave 尚未載入，請確認預覽主程式已更新。");
    }
    markLunySaveTiming_(saveTiming,"bleed_check_done");
  }catch(err){
    if(isLunyBleedRiskCancelError(err)){
      finishLunySaveTiming_(saveTiming,"cancelled",{reason:"bleed-check-error"});
      if(window.__LUNY_ACTIVE_SAVE_TIMING__===saveTiming)window.__LUNY_ACTIVE_SAVE_TIMING__=null;
      markLunyBleedSaveCancelled();
      return null;
    }
    finishLunySaveTiming_(saveTiming,"error",lunyErrorTimingInfo_(err));
    if(window.__LUNY_ACTIVE_SAVE_TIMING__===saveTiming)window.__LUNY_ACTIVE_SAVE_TIMING__=null;
    throw err;
  }

  window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__=true;
  isSavingDesign=true;
  isDesignReadyForCheckout=false;
  resetSaveProgress();
  updateOrderButtonState();
  btn.disabled=true;
  setCheckoutUILocked(true);
  setSaveProgress(5,"正在準備設計");

  try{
    setSaveProgress(8,"正在準備預覽圖");
    await waitCanvasReadyForSave();
    setSaveProgress(10,"預覽圖已準備");
    markLunySaveTiming_(saveTiming,"initial_canvas_ready");

    const formalExportStartedMs=lunyTimingNow_();
    const preparedSave=await buildFreshSafeOrderPayloadForSave();
    const payload=preparedSave.payload;
    const formalAssets=preparedSave.formalAssets;
    markLunySaveTiming_(saveTiming,"formal_assets_ready",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-formalExportStartedMs),
      printSizeBytes:Number(formalAssets&&formalAssets.print&&formalAssets.print.blob&&formalAssets.print.blob.size||0),
      cutSizeBytes:Number(formalAssets&&formalAssets.cut&&formalAssets.cut.blob&&formalAssets.cut.blob.size||0)
    });
    setSaveProgress(25,"正式圖檔已產生");
    const fingerprintStartedMs=lunyTimingNow_();
    const designId=await getIdempotentDesignId(payload,formalAssets);
    activeDesignId=designId;
    saveTiming.designId=designId;
    markLunySaveTiming_(saveTiming,"design_identity_ready",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-fingerprintStartedMs)
    });

    setSaveProgress(30,"設計資料已整理");
    await waitCanvasReadyForSave();
    const previewBlobStartedMs=lunyTimingNow_();
    const previewAsset=await makePreviewThumbBlob_(220,0.62);
    markLunySaveTiming_(saveTiming,"preview_blob_ready",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-previewBlobStartedMs),
      sizeBytes:Number(previewAsset&&previewAsset.blob&&previewAsset.blob.size||0)
    });

    setSaveProgress(35,"預覽縮圖已產生");
    const uploadedAssets=createLunyUploadState_(!!getCustomerSourceFile_(formalAssets));
    let uploadErr=null;
    let uploadComplete=false;
    const uploadRetryDelays=[0,1200,2500];

    for(let attempt=1;attempt<=3;attempt++){
      try{
        if(attempt>1){
          clearUploadCountdown();
          setSaveProgress(saveProgressPercent,`第 ${attempt-1} 次圖檔上傳未完成，正在重試上傳`);
          await sleepLuny(uploadRetryDelays[attempt-1]||2500);
        }

        startUploadCountdown(attempt===1?25:30);
        const uploadAttemptStartedMs=lunyTimingNow_();
        markLunySaveTiming_(saveTiming,"cloud_upload_attempt_start",{attempt});
        await uploadDesignAssetsToCloud(
          designId,
          formalAssets,
          previewAsset,
          uploadedAssets
        );
        assertUploadedDesignAssetsReady(uploadedAssets);
        markLunySaveTiming_(saveTiming,"cloud_upload_attempt_complete",{
          attempt,
          durationMs:lunyRoundMs_(lunyTimingNow_()-uploadAttemptStartedMs)
        });
        uploadErr=null;
        uploadComplete=true;
        break;
      }catch(err){
        uploadErr=err;
        clearUploadCountdown();
        markLunySaveTiming_(saveTiming,"cloud_upload_attempt_error",{
          attempt,
          ...lunyErrorTimingInfo_(err)
        });
        console.warn(`[LUNY] 第 ${attempt} 次圖檔上傳失敗`,err);
      }
    }

    if(!uploadComplete){
      throw uploadErr||new Error("圖檔上傳失敗，請稍後再試");
    }

    const assets=buildCloudAssetMeta(uploadedAssets);
    markLunySaveTiming_(saveTiming,"cloud_assets_ready",{
      previewSizeBytes:Number(assets.previewSizeBytes||0),
      printSizeBytes:Number(assets.printSizeBytes||0),
      cutSizeBytes:Number(assets.cutSizeBytes||0),
      customerSourceSizeBytes:Number(assets.customerSourceSizeBytes||0)
    });
    const bodyObj={
      type:"design",
      v:5,
      designId,
      savedAt:new Date().toISOString(),
      productCode:payload.productCode||window.currentProductName||"",
      productType:getLunyProductType(),
      quote:payload.quote||{},
      page:payload.page||{href:location.href,path:location.pathname,title:document.title},
      assets,
      assetStatus:"done",
      imageInfo:{storage:"google_cloud_storage",base64MovedToCloud:true,phase3BlobPipeline:true,uploadConcurrency:LUNY_ASSET_UPLOAD_CONCURRENCY}
    };

    setSaveProgress(94,"正在建立設計資料");
    designMetadataWriteStarted=true;

    const json=await postJsonToGASWithRetry(
      GAS_SAVE_URL,
      stripLargeImageDataForSheet(bodyObj),
      {
        attempts:4,
        timeoutMs:LUNY_DESIGN_SAVE_RESPONSE_TIMEOUT_MS,
        // 第一輪給正常寫入 9 秒；若逾時，後續改成短確認並拉開重試間隔。
        // 同一 designId 可安全確認已寫入，不會新增重複設計。
        timeoutMsByAttempt:[9000,3500,3500,5000],
        delays:[0,1000,3500,8000],
        validateSuccess:function(responseJson){
          return validateDesignSaveResponse_(responseJson,designId);
        },
        onRetry:function(attempt,waitMs,lastJson,lastErr){
          const priorErrorCode=String(lastErr&&lastErr.code||"").toUpperCase();
          const isResponseUncertain=
            lastErr&&
            (
              priorErrorCode==="GAS_NON_JSON_RESPONSE"||
              priorErrorCode==="GAS_UNCONFIRMED_DESIGN_RESPONSE"||
              (lastErr&&lastErr.name==="AbortError")
            );
          setSaveProgress(
            85,
            isResponseUncertain
              ? `伺服器回應確認中，${Math.ceil(waitMs/1000)} 秒後以同一設計編號進行第 ${attempt} 次安全對帳…`
              : `伺服器忙碌，${Math.ceil(waitMs/1000)} 秒後進行第 ${attempt} 次資料寫入重試…`
          );
        }
      }
    );

    clearUploadCountdown();

    if(!json||!json.ok){
      throw new Error((json&&json.error)?json.error:"GAS 儲存失敗");
    }

    const finalDesignId=String(json.designId||"").trim();
    if(!finalDesignId||finalDesignId!==String(designId||"").trim()){
      const err=new Error("GAS 未明確回傳本次 designId，設計尚未確認完成。");
      err.code="GAS_UNCONFIRMED_DESIGN_RESPONSE";
      err.retryable=true;
      throw err;
    }
    activeDesignId=finalDesignId;
    saveTiming.designId=finalDesignId;
    backendDesignConfirmed=true;
    setSaveProgress(97,"伺服器已確認設計");
    markLunySaveTiming_(saveTiming,"gas_design_confirmed",{
      returnedSameDesignId:true,
      responseKind:String(json&&json.responseKind||"")
    });

    await waitCanvasReadyForSave();
    const localPersistStartedMs=lunyTimingNow_();
    const finalPreviewDataUrl=makePreviewThumb(220,0.62);

    const savedProductType=getLunyProductType();
    const savedProductName=savedProductType==="FULLCUT"?"全斷貼紙":"標籤貼紙";
    const savedItem={
      designId:finalDesignId,
      productType:savedProductType,
      productCode:payload.productCode||savedProductName,
      createdAt:new Date().toISOString(),
      quote:payload.quote||{},
      previewThumb:finalPreviewDataUrl,
      assets:assets,
      assetStatus:"done",
      cloudStorage:{enabled:true,bucket:"luny-design-assets-414ec27a"}
    };

    saveLastSavedDesign(savedItem);
    addSavedDesignToCheckoutList(savedItem);
    syncLegacyDesignStorage(loadSavedDesignsForCheckout());
    persistPendingDesignBridge(loadSavedDesignsForCheckout());

    isDesignReadyForCheckout=true;
    markDesignSaveFinished(finalDesignId);
    saveConfirmed=true;
    rememberLastEditProductUrl();
    markLunySaveTiming_(saveTiming,"local_checkout_list_ready",{
      durationMs:lunyRoundMs_(lunyTimingNow_()-localPersistStartedMs),
      savedItems:loadSavedDesignsForCheckout().length
    });
    await completeSaveProgress_("正在完成儲存");
    setSaveStatus("儲存完成 100%｜已加入下方清單，可選購其他商品或前往結帳");
    setSaveButtonText("已儲存 100%");
    setTimeout(()=>{setSaveButtonText("儲存設計");},1200);
    finishLunySaveTiming_(saveTiming,"success",{finalDesignId});
    return finalDesignId;
  }catch(err){
    clearUploadCountdown();
    stopSaveProgressAnimation_();
    isDesignReadyForCheckout=false;

    if(isLunyBleedRiskCancelError(err)){
      finishLunySaveTiming_(saveTiming,"cancelled",{reason:"bleed-risk",...lunyErrorTimingInfo_(err)});
      markLunyBleedSaveCancelled();
      return null;
    }

    console.error("[saveDesignToGAS] failed:",err);
    finishLunySaveTiming_(saveTiming,"error",{
      activeDesignId,
      designMetadataWriteStarted,
      backendDesignConfirmed,
      ...lunyErrorTimingInfo_(err)
    });
    const responseUncertain=
      designMetadataWriteStarted&&
      isRetryableGasError_(err);
    if(responseUncertain){
      setSaveStatus("圖檔已上傳，但伺服器回應仍無法確認。請按一次「儲存設計」安全對帳；系統會沿用同一設計編號，不會重複建立。");
      setSaveButtonText("重新確認儲存");
    }else if(backendDesignConfirmed){
      setSaveStatus("設計資料已由伺服器確認，但本頁清單尚未更新完成。請按一次「儲存設計」以同一設計編號重新同步。");
      setSaveButtonText("重新同步設計");
    }else{
      setSaveStatus("儲存未完成，請確認網路後再按一次。若重複失敗，請截圖聯繫客服。");
      setSaveButtonText("儲存失敗");
    }
    setTimeout(()=>{setSaveButtonText("儲存設計");},1200);
    throw err;
  }finally{
    stopSaveProgressAnimation_();
    clearCrystalProgressAction_();
    isSavingDesign=false;
    window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__=false;
    window.__LUNY_CURRENT_SAVE_DESIGN_ID__=saveConfirmed?"":activeDesignId;
    if(window.__LUNY_ACTIVE_SAVE_TIMING__===saveTiming)window.__LUNY_ACTIVE_SAVE_TIMING__=null;
    setCheckoutUILocked(false);
    btn.disabled=false;
    updateOrderButtonState();
  }
}(function bindSaveDesignBtn(){if(window.__LUNY_SAVE_DESIGN_CAPTURE_BOUND__){console.warn("[LUNY] save capture already bound, skip");return;}window.__LUNY_SAVE_DESIGN_CAPTURE_BOUND__=true;let lastSaveClickAt=0;document.addEventListener("click",async(e)=>{const btn=e.target&&e.target.closest?e.target.closest("#saveDesignBtn"):null;if(!btn)return;e.preventDefault();e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();const now=Date.now();if(now-lastSaveClickAt<2500){console.warn("[LUNY] save click ignored: too fast");return;}lastSaveClickAt=now;if(window.__LUNY_CHECKOUT_UI_LOCKED__||window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__||isSavingDesign){console.warn("[LUNY] save click ignored: locked or saving");return;}try{await saveDesignToGAS();}catch(err){console.error("[LUNY] save from capture failed",err);}},true);})();function appendCheckoutParamsToUrl(url,params,noteText){const hashIndex=url.indexOf("#");let beforeHash=hashIndex>=0?url.slice(0,hashIndex):url;let hash=hashIndex>=0?url.slice(hashIndex+1):"";const queryParts=[];Object.keys(params).forEach(k=>queryParts.push(encodeURIComponent(k)+"="+encodeURIComponent(params[k])));beforeHash+=(beforeHash.includes("?")?"&":"?")+queryParts.join("&");if(hash)hash+="&"+queryParts.join("&");else hash=queryParts.join("&");if(noteText){const encodedNote=encodeURIComponent(noteText);beforeHash+=(beforeHash.includes("?")?"&":"?")+"note="+encodedNote+"&customer_note="+encodedNote+"&order_note="+encodedNote;hash+="&note="+encodedNote+"&customer_note="+encodedNote+"&order_note="+encodedNote;}return beforeHash+"#"+hash;}async function saveCheckoutStartedToGAS(checkoutPayload){
  const designIds=(checkoutPayload.items||[])
    .map(item=>item&&item.designId)
    .filter(Boolean)
    .map(String);

  const checkoutRequestId=getStableLunyRequestId(
    "checkout_started",
    checkoutPayload.checkoutToken||"",
    ""
  );

  const bodyObj={
    type:"checkoutStarted",
    requestId:checkoutRequestId,
    phase2FrontendVersion:LUNY_PHASE2_FRONTEND_VERSION,
    event:"checkout_started",
    v:4,
    checkoutToken:checkoutPayload.checkoutToken||"",
    checkoutTotal:checkoutPayload.total||0,
    total:checkoutPayload.total||0,
    groupId:checkoutPayload.groupId||checkoutPayload.cartKey||"",
    cartKey:checkoutPayload.cartKey||checkoutPayload.groupId||"",
    orderSessionId:checkoutPayload.orderSessionId||"",
    productType:checkoutPayload.productType||getLunyProductType(),
    designIds,
    designIdsCount:designIds.length,
    itemsCount:(checkoutPayload.items||[]).length,
    items:checkoutPayload.items||[],
    checkoutPayload:{...checkoutPayload,requestId:checkoutRequestId},
    page:{href:location.href,path:location.pathname,title:document.title},
    pageUrl:location.href,
    userAgent:navigator.userAgent,
    createdAt:new Date().toISOString()
  };

  const json=await postJsonToGASWithRetry(
    GAS_SAVE_URL,
    stripLargeImageDataForSheet(bodyObj),
    {
      attempts:4,
      timeoutMs:30000,
      delays:[0,800,1600,3200],
      onRetry:function(attempt,waitMs){
        if(typeof setSaveStatus==="function"){
          setSaveStatus(`結帳資料忙碌，${Math.ceil(waitMs/1000)} 秒後自動重試…`);
        }
      }
    }
  );

  if(!json||!json.ok){
    throw new Error((json&&json.error)?json.error:"checkout_started 寫入失敗");
  }

  try{
    localStorage.setItem("LUNY_CHECKOUT_STARTED_"+bodyObj.checkoutToken,"1");
  }catch(e){}

  return json;
}async function goToProduct(){

  if(window.__LUNY_CHECKOUT_UI_LOCKED__){
    console.warn("[LUNY] checkout locked: duplicated click ignored");
    return;
  }

  if(typeof isSavingDesign !== "undefined" && isSavingDesign){
    alert("圖檔正在上傳中，請等儲存完成後再前往下單。");
    return;
  }

  const orderBtn = document.getElementById("orderLink");
  const oldText = orderBtn ? orderBtn.textContent : "";

  function readJsonLS(key, fallback){
    try{
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    }catch(e){
      return fallback;
    }
  }

  function getUrlParam(name){
    try{
      const qs = new URLSearchParams(location.search || "");
      const hs = new URLSearchParams((location.hash || "").replace(/^#/,""));
      return qs.get(name) || hs.get(name) || "";
    }catch(e){
      return "";
    }
  }

  function splitIds(raw){
    return String(raw || "")
      .split(/[，,|\s]+/)
      .map(x => x.trim())
      .filter(Boolean);
  }

  function uniqItems(items){
    const map = new Map();

    (Array.isArray(items) ? items : []).forEach(item=>{
      if(!item) return;

      const id = String(item.designId || "").trim();
      if(!id) return;

      const old = map.get(id) || {};
      const merged = Object.assign({}, old, item);

      const preview =
        item.previewThumb ||
        item.previewUrl ||
        item.previewDataUrl ||
        item.thumbnail ||
        old.previewThumb ||
        old.previewUrl ||
        old.previewDataUrl ||
        old.thumbnail ||
        "";

      if(preview){
        merged.previewThumb = preview;
        delete merged.previewUrl;
        delete merged.previewDataUrl;
        delete merged.thumbnail;
      }

      map.set(id, merged);
    });

    return Array.from(map.values());
  }

  function getSelectText_(id) {
    const el = document.getElementById(id);
    if (!el) return "";
    if (el.options && el.selectedIndex >= 0 && el.options[el.selectedIndex]) {
      return String(el.options[el.selectedIndex].text || "").trim();
    }
    return "";
  }

  function getActiveText_(selector) {
    const el = document.querySelector(selector);
    return el ? String(el.textContent || "").replace(/\s+/g, " ").trim() : "";
  }

  function normalizePrice_(value) {
    const n = parseInt(String(value || "").replace(/[^0-9]/g, ""), 10);
    return isNaN(n) ? 0 : n;
  }

  function getCurrentQuote(){
    const shapeEl = document.getElementById("shape");
    const materialEl = document.getElementById("material");
    const laminateEl = document.getElementById("laminate");
    const quantityEl = document.getElementById("quantity");
    const urgentEl = document.getElementById("urgent");

    const shapeValue = shapeEl ? shapeEl.value : "";
    const materialValue = materialEl ? materialEl.value : "";
    const laminateValue = laminateEl ? laminateEl.value : "";
    const quantityValue = quantityEl ? quantityEl.value : "";
    const urgentValue = urgentEl ? urgentEl.value : "";

    const widthValue = document.getElementById("widthCm")?.value || "";
    const heightValue = document.getElementById("heightCm")?.value || "";
    const priceValue = document.getElementById("price")?.textContent || "";

    const shapeText =
      getActiveText_(".shape-btn.active") ||
      (typeof getShapeTextValue === "function" ? getShapeTextValue(shapeValue) : "") ||
      getSelectText_("shape") ||
      shapeValue;

    const materialText =
      getActiveText_(".material-card.is-active .material-card-title") ||
      (typeof getMaterialTextValue === "function" ? getMaterialTextValue(materialValue) : "") ||
      getSelectText_("material") ||
      materialValue;

    const laminateText =
      getActiveText_(".laminate-card.is-active .laminate-title") ||
      (typeof getLaminateTextValue === "function" ? getLaminateTextValue(laminateValue) : "") ||
      getSelectText_("laminate") ||
      laminateValue;

    const urgentText =
      getSelectText_("urgent") ||
      (typeof getUrgentTextValue === "function" ? getUrgentTextValue(urgentValue) : "") ||
      urgentValue;

    return {
      productCode: "LABEL",
      productType: "LABEL",
      productName: "標籤貼紙",

      shape: shapeValue,
      shapeText,
      widthCm: widthValue,
      heightCm: heightValue,
      material: materialValue,
      materialText,
      laminate: laminateValue,
      laminateText,
      quantity: quantityValue,
      urgent: urgentValue,
      urgentText,
      edgeOption: document.querySelector('input[name="edgeOption"]:checked')?.value || "off",
      edgeColor: document.getElementById("edgeColor")?.value || document.getElementById("bgColor")?.value || "#ffffff",
      edgeText: (typeof getEdgeTextValue === "function" ? getEdgeTextValue(document.querySelector('input[name="edgeOption"]:checked')?.value || "off", document.getElementById("edgeColor")?.value || document.getElementById("bgColor")?.value || "#ffffff") : ((document.querySelector('input[name="edgeOption"]:checked')?.value || "off") === "on" ? "加白邊" : "滿版底色")),
      price: normalizePrice_(priceValue),
      summary: (typeof currentSummary === "string") ? currentSummary : ""
    };
  }

  function getRobustCheckoutItems(){
    const sources = [];

    try{
      if(typeof loadSavedDesignsForCheckout === "function"){
        sources.push(...loadSavedDesignsForCheckout());
      }
    }catch(e){}

    try{
      if(typeof loadPendingDesigns === "function"){
        sources.push(...loadPendingDesigns());
      }
    }catch(e){}

    try{
      const oldPayload = readJsonLS("LUNY_CHECKOUT_PAYLOAD_V2", null);
      if(oldPayload && Array.isArray(oldPayload.items)){
        sources.push(...oldPayload.items);
      }
    }catch(e){}

    try{
      const backup = readJsonLS("LUNY_PENDING_DESIGN_BACKUP_V1", null);
      if(backup && Array.isArray(backup.items)){
        sources.push(...backup.items);
      }
    }catch(e){}

    let items = uniqItems(sources);

    if(!items.length){
      const ids = splitIds(
        getUrlParam("designIds") ||
        getUrlParam("designId") ||
        localStorage.getItem("LUNY_PENDING_DESIGN_IDS") ||
        localStorage.getItem("pendingDesignIds") ||
        localStorage.getItem("lunyDesignIds") ||
        localStorage.getItem("luny_order_draft_ids") ||
        localStorage.getItem("latestDesignId") ||
        localStorage.getItem("LUNY_DESIGN_ID") ||
        ""
      );

      const q = getCurrentQuote();
      const preview = typeof makePreviewThumb === "function" ? makePreviewThumb(360,0.76) : "";

      items = ids.map(id => {
        const productType = (typeof getLunyProductType === "function" ? getLunyProductType() : (window.currentProductType || "LABEL"));
        const productName = String(productType).toUpperCase() === "FULLCUT" ? "全斷貼紙" : "標籤貼紙";
        return {
          designId: id,
          productType: String(productType).toUpperCase(),
          productCode: window.currentProductName || productName,
          quote: q,
          price: q.price || 0,
          previewThumb: preview
        };
      });
    }

    return uniqItems(items);
  }

  const designs = getRobustCheckoutItems();

  if(!designs.length){
    alert("請先點「儲存設計」，至少加入一款設計到對帳清單。");
    if(typeof updateOrderButtonState === "function") updateOrderButtonState();
    return;
  }

  const total =
    (typeof getCheckoutTotal === "function" ? getCheckoutTotal() : 0) ||
    parseInt(document.getElementById("checkoutTotalAmount")?.textContent || "0",10) ||
    designs.reduce((sum,item)=>{
      const q = item.quote || {};
      return sum + (parseInt(q.price || item.price || "0",10) || 0);
    },0) ||
    parseInt(document.getElementById("price")?.textContent || "0",10) ||
    parseInt(getUrlParam("checkoutTotal") || getUrlParam("luny_qty") || "0",10) ||
    0;

  if(!total || total <= 0){
    alert("目前總金額為 0，請確認報價是否正確。");
    return;
  }

  const groupId =
    typeof getOrCreateGroupId === "function"
      ? getOrCreateGroupId()
      : ("LUNY-GROUP-" + new Date().toISOString().slice(0,10).replace(/-/g,"") + "-" + Math.random().toString(36).slice(2,8).toUpperCase());

  const cartKey = groupId;

  const orderSessionId =
    typeof getOrCreateOrderSessionId === "function"
      ? getOrCreateOrderSessionId()
      : ("os_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2,8));

  const checkoutToken =
    typeof createFreshCheckoutToken === "function"
      ? createFreshCheckoutToken()
      : ("LUNY-" + new Date().toISOString().slice(0,10).replace(/-/g,"") + "-" + Math.random().toString(36).slice(2,8).toUpperCase());

  const designIds = designs.map(item=>String(item.designId || "").trim()).filter(Boolean);

  const checkoutPayload = {
    v: 5,
    checkoutToken,
    groupId,
    productType: getLunyProductType(),
    total,
    checkoutTotal: total,
    cartKey,
    orderSessionId,
    designIds,
    designIdsCount: designIds.length,
    itemsCount: designs.length,
    createdAt: new Date().toISOString(),
    pageUrl: location.href,
    userAgent: navigator.userAgent,
    receiverName: (typeof extractReceiverNameFromPage === "function" ? extractReceiverNameFromPage() : ""),
    receiverNameSource: "final_checkout_click",
    items: designs.map((item,index)=>{
      const q = item.quote || getCurrentQuote();
      const preview =
        item.previewThumb ||
        item.previewUrl ||
        item.previewDataUrl ||
        item.thumbnail ||
        "";

      return {
        index: index + 1,
        designId: item.designId,
        checkoutToken,
        groupId,
        cartKey,
        orderSessionId,
        productType: String(item.productType || getLunyProductType()).toUpperCase(),
        productCode: item.productCode || (String(item.productType || getLunyProductType()).toUpperCase()==="FULLCUT" ? "全斷貼紙" : "標籤貼紙"),
        quote: q,
        price: q.price || item.price || 0,
        previewThumb: preview
      };
    })
  };

  try{
    localStorage.setItem("LUNY_CHECKOUT_PAYLOAD_V2", JSON.stringify(checkoutPayload));
    localStorage.setItem("LUNY_PENDING_ORDER_V1", JSON.stringify(checkoutPayload));
    localStorage.setItem("LUNY_CHECKOUT_TOKEN", checkoutToken);
    localStorage.setItem("LUNY_CHECKOUT_TOTAL_AMOUNT", String(total));
    localStorage.setItem("LUNY_CART_KEY", cartKey);
    localStorage.setItem("LUNY_GROUP_ID", groupId);
    sessionStorage.setItem("LUNY_GROUP_ID", groupId);
    localStorage.setItem("LUNY_ORDER_SESSION_ID", orderSessionId);
    localStorage.setItem("LUNY_CHECKOUT_IN_PROGRESS_V1", JSON.stringify({
      checkoutToken,
      total,
      startedAt: Date.now()
    }));

    localStorage.setItem("LUNY_PENDING_DESIGN_IDS", JSON.stringify(designIds));
    localStorage.setItem("pendingDesignIds", JSON.stringify(designIds));
    localStorage.setItem("lunyDesignIds", JSON.stringify(designIds));
    localStorage.setItem("luny_order_draft_ids", JSON.stringify(designIds));
    localStorage.setItem("latestDesignId", designIds[designIds.length - 1] || "");

    localStorage.setItem("LUNY_PENDING_DESIGN_BACKUP_V1", JSON.stringify({
      v: 5,
      checkoutToken,
      groupId,
      cartKey,
      checkoutTotal: total,
      designIds,
      items: checkoutPayload.items.map(item=>({
        designId: item.designId,
        productCode: item.productCode || "",
        quote: item.quote || {},
        checkoutToken,
        groupId,
        cartKey,
        checkoutTotal: total
      })),
      savedAt: new Date().toISOString()
    }));

    document.cookie =
      "LUNY_PENDING_DESIGN_IDS=" +
      encodeURIComponent(JSON.stringify(designIds)) +
      "; max-age=1209600; path=/; SameSite=Lax";

  }catch(e){
    console.warn("[LUNY] checkout payload 寫入失敗", e);
    alert("建立結帳資料失敗，請重新整理後再試。");
    return;
  }

  const finalUrlBase =
    (typeof CHECKOUT_PRODUCT_URL !== "undefined" && CHECKOUT_PRODUCT_URL)
      ? CHECKOUT_PRODUCT_URL
      : "https://www.luny.tw/label-stickers#Type=Product&ID=JZ8LKanp10ZOX20KkXVbQw04";

  if(!finalUrlBase || finalUrlBase.includes("請換成你的1元付款商品ID")){
    alert("請先把 CHECKOUT_PRODUCT_URL 換成 1shop 的「單價 1 元付款商品」網址。");
    return;
  }

  try{
    if(typeof setCheckoutUILocked === "function") setCheckoutUILocked(true);
    if(typeof startCheckoutCountdown === "function") startCheckoutCountdown(15);
    if(typeof setSaveStatus === "function") setSaveStatus("正在建立待結帳資料，請勿關閉頁面…");

    if(typeof saveCheckoutStartedToGAS === "function"){
      await saveCheckoutStartedToGAS(checkoutPayload);
    }

    if(typeof stopCheckoutCountdown === "function") stopCheckoutCountdown();
    if(typeof setSaveStatus === "function") setSaveStatus("待結帳資料已建立，正在前往下單…");

    if(orderBtn){
      orderBtn.disabled = true;
      orderBtn.style.display = "";
      orderBtn.style.visibility = "visible";
      orderBtn.textContent = "資料完成，正在開啟下單頁…";
    }

    const shortGroupToken = String(groupId || checkoutToken || "").split("-").pop();
    const noteText = "G:" + shortGroupToken + "｜" + designs.length + "款";

    const finalUrl =
      typeof appendCheckoutParamsToUrl === "function"
        ? appendCheckoutParamsToUrl(
            finalUrlBase,
            {
              checkoutToken,
              checkoutTotal: total,
              designIds: designIds.join(","),
              luny_qty: total,
              groupId,
              ck: cartKey,
              os: orderSessionId
            },
            noteText
          )
        : finalUrlBase +
          (finalUrlBase.includes("?") ? "&" : "?") +
          "checkoutToken=" + encodeURIComponent(checkoutToken) +
          "&checkoutTotal=" + encodeURIComponent(total) +
          "&designIds=" + encodeURIComponent(designIds.join(",")) +
          "&luny_qty=" + encodeURIComponent(total) +
          "&groupId=" + encodeURIComponent(groupId) +
          "&ck=" + encodeURIComponent(cartKey) +
          "&os=" + encodeURIComponent(orderSessionId) +
          "&note=" + encodeURIComponent(noteText);

    console.log("✅ LUNY final checkout payload 已建立", checkoutPayload);

    location.href = finalUrl;

  }catch(err){

    console.error("[LUNY] checkout_started failed", err);

    if(typeof stopCheckoutCountdown === "function") stopCheckoutCountdown();
    if(typeof setCheckoutUILocked === "function") setCheckoutUILocked(false);

    alert("建立待結帳資料失敗，請稍後再試，或截圖聯繫客服。\n" + (err.message || err));

    if(typeof setSaveStatus === "function") setSaveStatus("建立待結帳資料失敗，請再試一次");

    if(orderBtn){
      orderBtn.disabled = false;
      orderBtn.style.display = "";
      orderBtn.style.visibility = "visible";
      orderBtn.style.opacity = "";
      orderBtn.style.cursor = "";
      orderBtn.textContent = oldText || "前往結帳";
    }

    if(typeof updateOrderButtonState === "function") updateOrderButtonState();
  }
}
/* 專用付款商品的 1SHOP 數量由購物車同步程式負責。
 * 訂單流程不得在一般商品／編輯頁全域改寫 input[name="Quantity"]，
 * 避免舊的結帳總額干擾商品頁報價與平均單價初始化。
 */
(function clearFinishedOrderGhostOnEditorPage(){try{const hasEditor=!!document.getElementById("canvasGuides");if(hasEditor){console.log("LUNY：舊訂單暫存已由初始化前補丁處理");}}catch(e){console.warn("[LUNY] 清除舊訂單暫存檢查失敗",e);}})();
renderCheckoutSummary();isDesignReadyForCheckout=loadSavedDesignsForCheckout().length>0;updateOrderButtonState();

(()=>{const P="LUNY_PENDING_ORDER_V1",Y="LUNY_CHECKOUT_PAYLOAD_V2",T="LUNY_CHECKOUT_TOKEN",M="LUNY_CHECKOUT_TOTAL_AMOUNT",C="LUNY_CART_KEY",S="LUNY_ORDER_SESSION_ID",B="LUNY_PENDING_DESIGN_BACKUP_V1",G="LUNY_CHECKOUT_IN_PROGRESS_V1",D=["LUNY_PENDING_DESIGN_IDS","pendingDesignIds","lunyDesignIds","luny_order_draft_ids"];const q=(x,d)=>{try{return x?JSON.parse(x):d}catch(e){return d}},r=(k,p)=>{let v=localStorage.getItem(k);if(!v){v=p+"_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,8);localStorage.setItem(k,v)}return v},c=(k,v)=>{try{document.cookie=k+"="+encodeURIComponent(v)+";max-age=1209600;path=/;SameSite=Lax"}catch(e){}},z=k=>{try{localStorage.removeItem(k)}catch(e){}try{sessionStorage.removeItem(k)}catch(e){}try{document.cookie=k+"=;max-age=0;path=/;SameSite=Lax"}catch(e){}};function u(x){if(!x||!Array.isArray(x.items)||!x.items.length)return null;let its=x.items.filter(i=>i&&i.designId),ids=[...new Set(its.map(i=>String(i.designId)))];if(!ids.length)return null;let tk=x.checkoutToken||localStorage.getItem(T)||("LUNY-"+new Date().toISOString().slice(0,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,8).toUpperCase()),to=+(x.total||x.checkoutTotal||localStorage.getItem(M)||0),o={v:4,checkoutToken:tk,total:to,checkoutTotal:to,cartKey:x.cartKey||r(C,"ck"),orderSessionId:x.orderSessionId||r(S,"os"),designIds:ids,designIdsCount:ids.length,itemsCount:its.length,items:its,createdAt:new Date().toISOString(),receiverName:x.receiverName||"",page:{href:location.href,path:location.pathname,title:document.title}};localStorage.setItem(P,JSON.stringify(o));localStorage.setItem(Y,JSON.stringify({v:4,checkoutToken:tk,total:to,cartKey:o.cartKey,orderSessionId:o.orderSessionId,designIds:ids,items:its,createdAt:o.createdAt}));localStorage.setItem(T,tk);localStorage.setItem(M,String(to));localStorage.setItem(G,JSON.stringify({checkoutToken:tk,total:to,startedAt:Date.now()}));D.forEach(k=>localStorage.setItem(k,JSON.stringify(ids)));localStorage.setItem(B,JSON.stringify({v:4,checkoutToken:tk,checkoutTotal:to,designIds:ids,items:its,savedAt:o.createdAt}));c("LUNY_PENDING_DESIGN_IDS",JSON.stringify(ids));return o}const a=window.saveCheckoutStartedToGAS;if(typeof a=="function"&&!window.__lp1){window.__lp1=1;window.saveCheckoutStartedToGAS=async function(x){u(x);let y=await a.apply(this,arguments);u(x);return y}}const b=window.clearPendingDesignsAfterConfirmed;if(typeof b=="function"&&!window.__lp2){window.__lp2=1;window.clearPendingDesignsAfterConfirmed=function(){let y=b.apply(this,arguments);z(P);return y}}window.LUNY_FORCE_SAVE_PENDING_ORDER=()=>u(q(localStorage.getItem(Y),null));})();
 
