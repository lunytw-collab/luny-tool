/* LUNY 標籤貼紙預覽：按鈕選取樣式與圖案縮放滑桿。 */
/* LUNY v16.8.6: use dominant original-edge color, including white/light colors. */
/* LUNY preview 20260917-v1: opaque-white coverage, explicit edge choices, bounded display. */

/* LUNY v16.8.5-background-safe-ring: 背景色鎖定安全範圍外，邊緣色優先。 */
/* LUNY v16.8.4-edge-color-state-sync: 邊緣色、頁面選項及輸出模式同步。 */
/* LUNY v16.7.9-preflight-release-rule：正式產檔與畫面印前檢查共用 canProceed 放行規則。 */
/* LUNY v16.7.8-fit-checkout-state：裁掉白邊並放大後，以設計狀態鍵保留正式產檔放行。 */
/* LUNY v16.7.7-preflight-confirm-save-v9-material-clean-source：材質效果強制使用無刀線、無尺寸標示的統一成品圖。 */
/* LUNY v16.7.7-backend-preview-match-v5：黃色確認狀態仍顯示安全距離危險區覆蓋層。 */
/* LUNY v16.7.7-backend-preview-match-v4：合成原圖安全區判定改為警告確認，避免背景紋理誤擋送單。 */
/* LUNY v16.7.7-backend-preview-match-v3：建議邊緣色統一填滿綠色安全線以外區域。 */
/* LUNY v16.7.7 preflight：明確安全距離或出血未鋪滿時，可加購整圖縮放、置中與單色補出血整理。 */
/* LUNY Phase 3：正式 print/cut 以 Canvas.toBlob() 直接輸出 PNG Blob；不再經過大型 Data URL / Base64。 */
/* Phase 3：移除 HTMLCanvasElement.prototype.toDataURL 全域攔截；滿版底色維持在 drawAll/renderPrintCanvas 正式繪製流程內。 */
/* LUNY v7.9.49：即時預覽依尺寸動態降階，最長邊上限 1800px、總像素上限 320 萬；正式輸出仍維持 500／400／300 PPI。 */
/* v7.9.49：畫布顯示尺寸維持原本大小；結帳清單縮圖仍固定最高 360px／JPEG 0.76。 */
/* v7.9.48：預覽區新增說明，明確告知印刷使用上傳原始檔，不會拿畫面預覽縮圖印刷。 */
/* LUNY v7.9.49：前端預覽固定使用輕量圖；正式 print/cut 才使用原始完整圖片。 */
/* v7.9.47：加入結帳清單的縮圖獨立鎖定最長邊 360px、JPEG 品質最高 0.76，不隨前端預覽畫質增加負載。 */
/* LUNY v7.9.46：客製形狀刀線提高輪廓分析解析度，改用物理尺寸 0.22mm 簡化並執行兩次平滑，減少像素階梯與小幅抖動。 */
/* v7.9.46：只調整輪廓平滑；2mm 刀線、2mm 出血、50°最小角度與最外圈 #FF00FF 1pt 腳本辨識線均保持不變。 */
/* LUNY v7.9.45：客製形狀改用單一母輪廓生成刀線；先去雜點、補小缺口、以 HelpShape 式加粗連接分離物件，再只取最外層封閉輪廓。 */
/* v7.9.45：內側參考線、實際刀線與出血邊界都從同一個淨化後遮罩做等距外擴；刀線距圖案至少 2mm，出血再距刀線 2mm。 */
/* v7.9.45：正式印刷檔的純洋紅 1pt 辨識線維持在最外圈出血邊界，供後續 Adobe 腳本讀取。 */
/* LUNY v7.9.44.10：矩形照片將同一側的高可信輪廓拆成獨立方向軌跡，手臂／袖口各自延伸且不互相擴散；缺邊判斷與裁切線內內容維持不變。 */
/* LUNY v7.9.44.9：保留既有缺邊判斷；矩形照片只在高可信輪廓處估算裁切線內 1mm 的局部斜率，讓手臂／袖口沿原方向延伸至外側 2mm，背景維持平順補色。 */
/* LUNY v7.9.44.8：保留既有缺邊判斷；矩形照片缺邊改由裁切線同位置的邊界像素向外鋪設後柔化，避免縮放模糊圖造成手臂高度錯位。 */
/* LUNY v7.9.44.7：保留 v7.9.44.6 的缺邊判斷；只有真正透明／缺圖的照片邊，改用縮放後的模糊背景填滿外側 2mm，裁切線內完全不變。 */
/* LUNY v7.9.44.6：圓形／橢圓形照片新增既有出血保留；照片原本已鋪滿外圈時不再重製。矩形穩定背景降低紋理延展比例，避免頂部直條紋。 */
/* LUNY v7.9.44.5：矩形照片缺圖邊改為固定邊界延展；不再反射內側影像，避免手臂、手錶、袖口與背景在裁切線外折返或重複。 */
/* LUNY v7.9.44.4：矩形照片逐邊檢查既有出血；已完整覆蓋的邊保留原圖，只補真正缺圖的邊，避免手臂、手錶與衣服被二次鏡射。 */
/* LUNY v7.9.44.3：取消 v7.9.44.2 的加寬羽化；圓形／橢圓形改為估算邊界方向後延伸，提升手部與衣服銜接正確性並保留清晰度。 */
/* LUNY v7.9.44.2：曾以加寬圓周羽化降低扇形接縫，v7.9.44.3 已改為方向延伸，避免出血過度模糊。 */
/* LUNY v7.9.44.1：以 v7.9.44 為基底；矩形補邊取消沿邊緣跨區混色，避免白底與彩色底交界在左右出血區產生小缺口。 */
/* LUNY v7.9.44：矩形補邊改為沿各邊法線延伸，不再從畫布中心放射；圓形降低鏡射比例並加強外圈平滑。 */
/* LUNY v7.9.43：印刷檔補邊改為混合式背景延伸；穩定背景使用局部中位數，照片複雜邊緣只混合少量鏡射紋理。 */
/* LUNY v7.9.42：印刷檔補邊固定取裁切線內側 1mm 像素，向外填滿裁切線外側 2mm；裁切線內成品內容不變。 */
/* LUNY v7.9.41：印刷檔補邊曾改為略過白邊並從有色邊界起算，v7.9.42 已改由裁切線固定起算。 */
/* LUNY v7.9.40：白邊警示改為即時狀態；滿版填色後立即消失，並避免延遲偵測寫回舊結果。 */
/* LUNY preview editor v18：客製形狀印刷檔四周增加單邊 1mm 白色技術留白，保留完整的最外圈出血辨識線。 */
/* v18：技術留白只套用於客製形狀印刷檔；預覽、切割檔、原圖下載與一般形狀皆不變。 */
/* LUNY preview editor v17：於最外圈出血線加入內側對齊辨識線；v7.9.45 維持純洋紅 1pt 供 Adobe 腳本讀取。 */
/* v17 歷史做法：模擬 Illustrator「筆畫內側對齊」；辨識線外緣曾貼齊出血線。 */
/* LUNY preview editor v15：正式輸出動態解析度（≤10cm 500PPI／≤20cm 400PPI／>20cm 300PPI）＋輸出像素安全上限 */
/* LUNY preview editor v13：客製形狀長邊計價／實際比例尺寸／畫布鎖定／露白檢查 */
/* LUNY v7.9.39：修正客製形狀長邊模式誤判超出尺寸；移除要求客戶縮放或移動的舊提示 */
/* LUNY v7.9.38：客製形狀長邊計價／短邊自算＋畫布鎖定＋露白提醒 */
/* LUNY v7.9.36：客製化形狀自動刀線（平滑／最小角度50°／圖案外至少2mm） */
/* LUNY v7.9.35：修正邊框顏色即時預覽與印刷輸出 */
/* LUNY 預覽主程式整合版 v7.9.30-edge-and-bg-color-tool
 * 由 v7.9.13 主程式 + 滿版底色補丁 v7.9.13 合併。
 * 使用方式：HTML 只載入本檔，不要再另外載入 luny-full-bleed patch 或舊版 preview editor。
 * Phase 3：getPrintAndCutBlobs 送出前檢查 print/cut Blob 是否完全相同，相同則停止儲存。
 * v7.9.15 歷史版曾靠 print/cut 角色標記攔截輸出；Phase 3 已改由 render/draw 流程直接決定內容。
 * v7.9.35：修正邊框顏色選取後未套用；選色立即更新預覽，並同步套用至正式印刷檔。
 * v7.9.34：預覽不補圖但仍偵測危險區；移除「圖滿版」選項；印刷檔自動抓裁切線內側單邊 1mm，延伸至裁切線外 2mm。
 * v7.9.31：自動出血取樣範圍改為安全線外 2mm；其餘出血、危險區與輸出邏輯不變。
 */

/* LUNY 主程式 v7.9.13：移除全域按鈕攔截，避免刪除設計誤跳警示；只在儲存前置檢查 */
/* LUNY 主程式 v7.9.3：改用圖片有顏色像素範圍判斷滿版，不再用咖啡色選取框外框判斷 */
(()=>{const PREVIEW_PPI=300,EXPORT_PPI=300;
const LUNY_EXPORT_PPI_SMALL=500,LUNY_EXPORT_PPI_MEDIUM=400,LUNY_EXPORT_PPI_LARGE=300;
const LUNY_EXPORT_SMALL_MAX_CM=10,LUNY_EXPORT_MEDIUM_MAX_CM=20;
const LUNY_EXPORT_MAX_SIDE_PX=6000,LUNY_EXPORT_MAX_TOTAL_PIXELS=28000000;
const LUNY_PREVIEW_MAX_SIDE_PX=1800,LUNY_PREVIEW_MAX_TOTAL_PIXELS=3200000,LUNY_PREVIEW_MIN_PPI=96;
const LUNY_CUSTOM_PRINT_TECH_MARGIN_CM=0.1; // 客製形狀印刷檔：四周單邊 1mm 白色技術留白
let CM2PX=PREVIEW_PPI/2.54;
// AI preview readiness is separate from production artwork approval.
let mainUploadVersion=0,mainUploadReadyVersion=0;
function lunyAIWorkflowResult(){
  if(location.pathname.replace(/\/+$/,'')!=='/label-stickers')return null;
  const byId=id=>document.getElementById(id);
  const raw=String(byId('lunyProductionArtworkUrl')?.value||'').trim();
  if(!raw)return null;
  const imageReady=!!(img&&imgFull&&mainUploadVersion>0&&mainUploadReadyVersion===mainUploadVersion);
  let reason='',url='';
  try{const u=new URL(raw);if(raw.length>2048||/\s/.test(raw)||u.protocol!=='https:'||!u.hostname||u.username||u.password)throw Error();url=u.href;}
  catch(e){reason='請提供有效的 HTTPS AI 完稿檔連結';}
  const state=window.LUNY_SPECIAL_PROCESSING_STATE_V3;
  if(!reason&&(!state?.artwork||state.uploadState!=='done'||state.artwork.fileUrl!==url))reason='請先完成 AI 完稿檔連結欄位';
  const white=!!byId('lunyProcessWhiteInk')?.checked,foil=!!byId('lunyProcessFoil')?.checked,serial=!!byId('lunyProcessSerial')?.checked;
  if(!reason&&(white||foil||serial)){
    const processing=[];
    if(white)processing.push('WHITE_INK');
    if(foil)processing.push((document.querySelector('input[name="lunyFoilColor"]:checked')?.value||'gold')==='silver'?'FOIL_SILVER':'FOIL_GOLD');
    if(serial)processing.push('SERIAL_NUMBER');
    const signature=[processing.join('+'),...['shape','widthCm','heightCm','customLongSideCm','customActualWidthCm','customActualHeightCm'].map(id=>byId(id)?.value||''),serial?(byId('quantity')?.value||''):''].join('|');
    if(state.artworkSignature!==signature)reason='規格或加工已變更，請重新提供對應的 AI 完稿檔連結';
    else if(serial&&!byId('lunySerialRiskAccept')?.checked)reason='請先勾選流水號製程風險確認';
  }
  if(!imageReady&&!reason)reason='請先上傳 JPG、PNG 或單頁 PDF 預覽素材';
  return {version:'ai-preview-direct-20261105-v1',aiWorkflow:true,imageReady,
    status:!imageReady?'NO_IMAGE':reason?'AI_ARTWORK_REQUIRED':'PENDING_PRODUCTION_ARTWORK_REVIEW',
    level:reason?'yellow':'green',title:reason||'預覽圖已上傳，可加入結帳清單',
    uiStatusLabel:reason?'尚未完成':'可加入清單',canProceed:!reason,
    productionDisposition:'PENDING_PRODUCTION_ARTWORK_REVIEW',
    stateKey:'ai-preview|'+mainUploadVersion+'|'+url+'|'+(state?.artworkSignature||'')+'|'+reason,
    issues:reason?[reason]:[],recommendations:['上傳的預覽素材供訂單確認，正式製作以經確認的 AI 完稿檔為準。'],
    checkedAt:new Date().toISOString(),resolution:{level:'not_applicable',purpose:'order_preview_only'},
    cutRiskDetected:false,filePrepEligible:false,filePrep:{selected:false,fee:0,status:'not_selected',scope:[]}};
}
window.LUNY_getAiPreviewState=lunyAIWorkflowResult;
// Enable PDF on label order editors that use the shared PNG checkout pipeline.
const LUNY_LABEL_PDF_PATHS=new Set([
  '/label-stickers',
  '/coffee-bean-stickers',
  '/drink-cup-stickers',
  '/food-packaging-stickers',
  '/food-takeout-sticker',
  '/frozen-food-stickers',
  '/logo-stickers',
  '/waterproof-stickers',
  '/small-quantity-stickers'
]);
const lunyLabelPdfPage=LUNY_LABEL_PDF_PATHS.has(location.pathname.replace(/\/+$/,''));
const LUNY_PDFJS_BASE='https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/';
const LUNY_PDF_MAX_BYTES=25*1024*1024;
const LUNY_PDF_MAX_PIXELS=16000000;
let lunyPdfModulePromise=null;
let lunyLabelPdf=null;

function lunyIsLabelPdf(file){
  return lunyLabelPdfPage&&!!file&&
    (file.type==='application/pdf'||/\.pdf$/i.test(file.name||''));
}

function lunyPdfDeadline(promise){
  let timer;
  const deadline=new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(new Error('PDF_TIMEOUT')),30000);
  });
  return Promise.race([promise,deadline]).finally(()=>clearTimeout(timer));
}

function lunyLoadPdfModule(){
  if(!lunyPdfModulePromise){
    lunyPdfModulePromise=lunyPdfDeadline(import(LUNY_PDFJS_BASE+'legacy/build/pdf.min.mjs'))
      .then(pdfjs=>{
        pdfjs.GlobalWorkerOptions.workerSrc=LUNY_PDFJS_BASE+'legacy/build/pdf.worker.min.mjs';
        return pdfjs;
      }).catch(error=>{
        lunyPdfModulePromise=null;
        if(error.message==='PDF_TIMEOUT')throw error;
        throw new Error('PDF_MODULE_UNAVAILABLE',{cause:error});
      });
  }
  return lunyPdfModulePromise;
}

function lunyReleasePdfCanvas(canvas){
  if(canvas){canvas.width=1;canvas.height=1;}
}

function lunyResetLabelPdf(){
  const previous=lunyLabelPdf;
  if(!previous)return;
  lunyLabelPdf=null;
  if(previous.preview&&img===previous.preview){
    img=null;
    imgFull=null;
  }
  lunyReleasePdfCanvas(previous.preview);
  if(previous.loadingTask)previous.loadingTask.destroy().catch(()=>{});
}

function lunyAssertCurrentPdf(pdf){
  if(lunyLabelPdf!==pdf||mainUploadVersion!==pdf.ticket||imgInput.files?.[0]!==pdf.file){
    throw new Error('PDF_SELECTION_CHANGED');
  }
}

async function lunyRenderPdfPage(pdf,targetScale,maxSide,maxPixels){
  lunyAssertCurrentPdf(pdf);
  const {width,height}=pdf.page.getViewport({scale:1});
  if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0){
    throw new Error('PDF_INVALID_PAGE_SIZE');
  }
  const renderScale=Math.min(targetScale,maxSide/Math.max(width,height),Math.sqrt(maxPixels/(width*height)));
  const viewport=pdf.page.getViewport({scale:renderScale});
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.floor(viewport.width));
  canvas.height=Math.max(1,Math.floor(viewport.height));
  let task;
  try{
    const context=canvas.getContext('2d',{alpha:true});
    if(!context)throw new Error('PDF_CANVAS_UNAVAILABLE');
    task=pdf.page.render({
      canvas,viewport,
      transform:[canvas.width/viewport.width,0,0,canvas.height/viewport.height,0,0],
      background:'rgba(0,0,0,0)',
      annotationMode:pdf.pdfjs.AnnotationMode.DISABLE,
      intent:'print'
    });
    await lunyPdfDeadline(task.promise);
    lunyAssertCurrentPdf(pdf);
    return canvas;
  }catch(error){
    task?.cancel();
    lunyReleasePdfCanvas(canvas);
    throw error;
  }
}

async function lunyOpenLabelPdf(pdf){
  const file=pdf.file;
  if(!file.size)throw new Error('PDF_EMPTY');
  if(file.size>LUNY_PDF_MAX_BYTES)throw new Error('PDF_FILE_TOO_LARGE');
  const [pdfjs,buffer]=await Promise.all([lunyLoadPdfModule(),lunyPdfDeadline(lunyReadBlobArrayBuffer(file))]);
  lunyAssertCurrentPdf(pdf);
  pdf.pdfjs=pdfjs;
  const input=new Uint8Array(buffer);
  const signature='%PDF-';
  if(!new TextDecoder().decode(input.subarray(0,1024)).includes(signature))throw new Error('PDF_INVALID_FORMAT');
  pdf.loadingTask=pdfjs.getDocument({
    data:input,stopAtErrors:true,enableXfa:false,
    cMapUrl:LUNY_PDFJS_BASE+'cmaps/',
    standardFontDataUrl:LUNY_PDFJS_BASE+'standard_fonts/',
    iccUrl:LUNY_PDFJS_BASE+'iccs/',
    wasmUrl:LUNY_PDFJS_BASE+'wasm/',
    canvasMaxAreaInBytes:LUNY_PDF_MAX_PIXELS*4
  });
  const document=await lunyPdfDeadline(pdf.loadingTask.promise);
  lunyAssertCurrentPdf(pdf);
  if(document.numPages!==1)throw new Error('PDF_MULTIPLE_PAGES');
  pdf.page=await lunyPdfDeadline(document.getPage(1));
  return lunyRenderPdfPage(pdf,Infinity,LUNY_PREVIEW_MAX_SIDE_PX,LUNY_PREVIEW_MAX_TOTAL_PIXELS);
}

function lunyPdfUploadError(error){
  if(error?.name==='PasswordException')return '請先解除 PDF 的密碼保護，再重新上傳。';
  const messages={
    PDF_EMPTY:'PDF 檔案沒有內容，請重新選擇。',
    PDF_FILE_TOO_LARGE:'PDF 超過 25 MB，請縮小檔案後再試。',
    PDF_MULTIPLE_PAGES:'每款請上傳一份單頁 PDF。請將要印的頁面另存後再上傳。',
    PDF_MODULE_UNAVAILABLE:'PDF 預覽工具目前無法載入。請重新整理後再試，或上傳 JPG／PNG。',
    PDF_TIMEOUT:'PDF 處理逾時。請將檔案簡化後再試，或上傳 JPG／PNG。'
  };
  return messages[error?.message]||'無法讀取這份 PDF，請重新匯出單頁 PDF 或 JPG／PNG。';
}

async function lunyRenderLabelPdfForOutput(pdf){
  const size=lunyGetEffectiveSizeCm();
  const spec=shape.value==='custom'?lunyResolveCustomPrintSpec(size.widthCm,size.heightCm)
    :lunyResolveExportSpec(size.widthCm,size.heightCm,true);
  const {width,height}=pdf.page.getViewport({scale:1});
  const editorToPrint=spec.actualPpi/2.54/CM2PX;
  const targetScale=Math.max(img.width/width,img.height/height)*scale*editorToPrint;
  return lunyRenderPdfPage(pdf,targetScale,LUNY_EXPORT_MAX_SIDE_PX,LUNY_PDF_MAX_PIXELS);
}

async function lunyBuildPdfSourceAsset(file,maxSide,maxPixels){
  const pdf=lunyLabelPdf;
  if(pdf?.file!==file||!pdf.page||mainUploadReadyVersion!==pdf.ticket){
    throw new Error('PDF 預覽尚未完成，請重新上傳後再加入清單。');
  }
  // Preserve the whole page for the source asset, independent of editor crop and position.
  const canvas=await lunyRenderPdfPage(pdf,500/72,maxSide,maxPixels);
  try{
    const blob=await lunyCanvasToPngBlob(canvas,'客戶原圖');
    lunyAssertCurrentPdf(pdf);
    return {
      blob,contentType:'image/png',originalFilename:file.name,
      originalContentType:'application/pdf',originalSizeBytes:file.size,
      sourceWidth:canvas.width,sourceHeight:canvas.height,
      outputWidth:canvas.width,outputHeight:canvas.height,compressed:false
    };
  }finally{
    lunyReleasePdfCanvas(canvas);
  }
}

function lunyEnableLabelPdfInput(){
  if(!window.LUNY_labelPdfSaveSupported||typeof window.LUNY_RESOLUTION_CHECKER?.clearForPdf!=='function')return;
  const formats=new Set((imgInput.accept||'image/*').split(',').map(format=>format.trim()));
  formats.add('application/pdf');
  formats.add('.pdf');
  imgInput.accept=Array.from(formats).join(',');
  const uploadCard=document.querySelector('.luny-main-upload-card');
  const uploadButton=document.getElementById('lunyCroQuoteUpload20260922b');
  if((uploadButton||uploadCard)&&!document.getElementById('lunyLabelPdfHint')){
    const hint=document.createElement('p');
    hint.id='lunyLabelPdfHint';
    hint.textContent='可上傳 JPG、PNG 或單頁 PDF。PDF 每款限 1 頁、25 MB，請移除裁切標記並確認文字清楚。';
    if(uploadButton)uploadButton.after(hint);
    else uploadCard.appendChild(hint);
  }
  const aiHelp=document.getElementById('lunyAiPreviewNextHelp');
  if(aiHelp)aiHelp.textContent=aiHelp.textContent.replace('匯出的 JPG／PNG；','匯出的 JPG、PNG 或單頁 PDF；');
}

if(lunyLabelPdfPage){
  window.LUNY_labelPdf={isFile:lunyIsLabelPdf,buildSourceAsset:lunyBuildPdfSourceAsset,reset:lunyResetLabelPdf};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',lunyEnableLabelPdfInput,{once:true});
  else lunyEnableLabelPdfInput();
  if(document.readyState!=='complete')window.addEventListener('load',lunyEnableLabelPdfInput,{once:true});
}


function lunyGetTargetExportPpi(widthCm,heightCm){
  const longSide=Math.max(Number(widthCm)||0,Number(heightCm)||0);
  if(longSide<=LUNY_EXPORT_SMALL_MAX_CM)return LUNY_EXPORT_PPI_SMALL;
  if(longSide<=LUNY_EXPORT_MEDIUM_MAX_CM)return LUNY_EXPORT_PPI_MEDIUM;
  return LUNY_EXPORT_PPI_LARGE;
}
function lunyGetTargetPreviewPpi(widthCm,heightCm){
  const wcm=Math.max(.01,Number(widthCm)||1),hcm=Math.max(.01,Number(heightCm)||1);
  const targetPpi=lunyGetTargetExportPpi(wcm,hcm);
  const totalWcm=wcm+2*BLEED_CM,totalHcm=hcm+2*BLEED_CM;
  const rawW=Math.max(1,totalWcm*targetPpi/2.54);
  const rawH=Math.max(1,totalHcm*targetPpi/2.54);
  let limitScale=1;
  const maxSide=Math.max(rawW,rawH);
  if(maxSide>LUNY_PREVIEW_MAX_SIDE_PX)limitScale=Math.min(limitScale,LUNY_PREVIEW_MAX_SIDE_PX/maxSide);
  const totalPixels=rawW*rawH;
  if(totalPixels>LUNY_PREVIEW_MAX_TOTAL_PIXELS)limitScale=Math.min(limitScale,Math.sqrt(LUNY_PREVIEW_MAX_TOTAL_PIXELS/totalPixels));
  return Math.min(targetPpi,Math.max(LUNY_PREVIEW_MIN_PPI,targetPpi*limitScale));
}
function lunyResolveExportSpec(widthCm,heightCm,productionMode){
  const wcm=Math.max(.01,Number(widthCm)||1),hcm=Math.max(.01,Number(heightCm)||1);
  const targetPpi=productionMode?lunyGetTargetExportPpi(wcm,hcm):EXPORT_PPI;
  const totalWcm=wcm+2*BLEED_CM,totalHcm=hcm+2*BLEED_CM;
  let rawW=Math.max(1,Math.round(totalWcm*targetPpi/2.54));
  let rawH=Math.max(1,Math.round(totalHcm*targetPpi/2.54));
  let limitScale=1;
  if(productionMode){
    const maxSide=Math.max(rawW,rawH);
    if(maxSide>LUNY_EXPORT_MAX_SIDE_PX)limitScale=Math.min(limitScale,LUNY_EXPORT_MAX_SIDE_PX/maxSide);
    const totalPixels=rawW*rawH;
    if(totalPixels>LUNY_EXPORT_MAX_TOTAL_PIXELS)limitScale=Math.min(limitScale,Math.sqrt(LUNY_EXPORT_MAX_TOTAL_PIXELS/totalPixels));
  }
  const actualPpi=Math.max(72,targetPpi*limitScale);
  const pxW=Math.max(1,Math.round(totalWcm*actualPpi/2.54));
  const pxH=Math.max(1,Math.round(totalHcm*actualPpi/2.54));
  return{
    productionMode:!!productionMode,targetPpi,actualPpi,
    pxW,pxH,totalPixels:pxW*pxH,
    capped:actualPpi<targetPpi-.01,
    maxSidePx:LUNY_EXPORT_MAX_SIDE_PX,maxTotalPixels:LUNY_EXPORT_MAX_TOTAL_PIXELS
  };
}
function lunyResolveCustomPrintSpec(widthCm,heightCm){
  const wcm=Math.max(.01,Number(widthCm)||1),hcm=Math.max(.01,Number(heightCm)||1);
  const targetPpi=lunyGetTargetExportPpi(wcm,hcm);
  const baseWcm=wcm+2*BLEED_CM,baseHcm=hcm+2*BLEED_CM;
  const totalWcm=baseWcm+2*LUNY_CUSTOM_PRINT_TECH_MARGIN_CM;
  const totalHcm=baseHcm+2*LUNY_CUSTOM_PRINT_TECH_MARGIN_CM;
  const rawW=Math.max(1,Math.round(totalWcm*targetPpi/2.54));
  const rawH=Math.max(1,Math.round(totalHcm*targetPpi/2.54));
  let limitScale=1;
  const maxSide=Math.max(rawW,rawH);
  if(maxSide>LUNY_EXPORT_MAX_SIDE_PX)limitScale=Math.min(limitScale,LUNY_EXPORT_MAX_SIDE_PX/maxSide);
  const rawPixels=rawW*rawH;
  if(rawPixels>LUNY_EXPORT_MAX_TOTAL_PIXELS)limitScale=Math.min(limitScale,Math.sqrt(LUNY_EXPORT_MAX_TOTAL_PIXELS/rawPixels));
  const actualPpi=Math.max(72,targetPpi*limitScale);
  const cm2px=actualPpi/2.54;
  const technicalMarginPx=Math.max(1,Math.round(LUNY_CUSTOM_PRINT_TECH_MARGIN_CM*cm2px));
  const basePxW=Math.max(1,Math.round(baseWcm*cm2px));
  const basePxH=Math.max(1,Math.round(baseHcm*cm2px));
  const pxW=basePxW+technicalMarginPx*2;
  const pxH=basePxH+technicalMarginPx*2;
  return{
    productionMode:true,targetPpi,actualPpi,
    pxW,pxH,basePxW,basePxH,technicalMarginPx,
    technicalMarginCm:LUNY_CUSTOM_PRINT_TECH_MARGIN_CM,
    totalPixels:pxW*pxH,
    capped:actualPpi<targetPpi-.01,
    maxSidePx:LUNY_EXPORT_MAX_SIDE_PX,maxTotalPixels:LUNY_EXPORT_MAX_TOTAL_PIXELS
  };
}
window.LUNY_getExportResolutionInfo=function(){
  const size=typeof lunyGetEffectiveSizeCm==='function'?lunyGetEffectiveSizeCm():{widthCm:Number(wIn&&wIn.value)||1,heightCm:Number(hIn&&hIn.value)||1};
  return lunyResolveExportSpec(size.widthCm,size.heightCm,true);
};const BLEED_CM=0.2,GAP_CM=0.25,MIRROR_SOURCE_CM=0.1,MIN_QR_CM=1;const SNAP=0,ZOOM_STEP=1.03;const MOVE_SENSITIVITY=0.42;const MIN_MAIN=0.1,MAX_MAIN=5;const MIN_ICON=0.05,MAX_ICON=5;const MIN_TEXT=0.1,MAX_TEXT=5;const IS_TOUCH=window.matchMedia('(pointer:coarse)').matches;const HANDLE_R=IS_TOUCH?12:8;const HIT=IS_TOUCH?26:12;const TL_HIT=IS_TOUCH?44:18;const ICON_TL_ANCHOR_OPPOSITE=true;const imgInput=document.getElementById('imgFile');const iconInput=document.getElementById('iconFile');const imgMeta=document.getElementById('imgFileMeta');const iconMeta=document.getElementById('iconFileMeta');const shape=document.getElementById('shape');const wIn=document.getElementById('widthCm');const hIn=document.getElementById('heightCm');const bg=document.getElementById('bgColor');const btnDownloadPreview=document.getElementById('downloadPreview');const btnDownloadOriginal=document.getElementById('downloadOriginal');const cG=document.getElementById('canvasGuides');const ctxG=cG.getContext('2d');const txtInput=document.getElementById('textContent');const txtSizeCm=document.getElementById('textSizeCm');const txtColor=document.getElementById('textColor');const btnAddTxt=document.getElementById('addTextBtn');let img=null,imgFull=null,scale=1,offsetX=0,offsetY=0,angle=0;let iconImg=null,iconFull=null,iconScale=0.35,iconOffsetX=0,iconOffsetY=0,iconAngle=0;let showQRTest=false,showTestText=false;let activeTarget='photo';let textStr='';let textSizeCM=0.6;let textScale=1;let textOffsetX=0,textOffsetY=0,textAngle=0;let textFill='#000000';let eyedropperMode=false,eyedropperColor='',backgroundColor='',eyedropperRadiusPx=5,lunyColorToolCollapsed=false;window.LUNY_EDGE_FILL_MODE='off';const UPLOAD_PREVIEW_MAX_PX=1800,UPLOAD_ICON_PREVIEW_MAX_PX=1000,UPLOAD_PREVIEW_QUALITY=0.86;function formatBytes(bytes){bytes=Number(bytes)||0;if(bytes<1024)return bytes+' B';if(bytes<1024*1024)return(bytes/1024).toFixed(1)+' KB';return(bytes/1024/1024).toFixed(2)+' MB';}function loadImageFromURL(url){return new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>{clearTimeout(timer);reject(new Error('IMAGE_DECODE_FAILED'));};const timer=setTimeout(()=>{image.onload=image.onerror=null;reject(new Error('IMAGE_DECODE_TIMEOUT'));},20000);image.onload=()=>{clearTimeout(timer);resolve(image);};image.src=url;});}async function loadImageFromFile(file){
  if(!file || !file.size)throw new Error('EMPTY_IMAGE_FILE');
  const url=URL.createObjectURL(file);
  try{return await loadImageFromURL(url);}
  catch(firstError){
    const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('IMAGE_READ_FAILED'));reader.readAsDataURL(file);});
    try{return await loadImageFromURL(data);}catch(error){throw new Error('IMAGE_DECODE_FAILED');}
  }finally{URL.revokeObjectURL(url);}
}function canvasToBlobSafe(canvas,type,quality){return new Promise(resolve=>{if(canvas.toBlob){canvas.toBlob(blob=>resolve(blob),type,quality);}else{resolve(null);}});}async function makePreviewImageFromFile(file,maxSide){const full=await loadImageFromFile(file);const longSide=Math.max(full.width,full.height);const ratio=longSide>maxSide?maxSide/longSide:1;const w=Math.max(1,Math.round(full.width*ratio));const h=Math.max(1,Math.round(full.height*ratio));if(ratio>=1){return{preview:full,full,previewBytes:file.size,compressed:false};}const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d',{alpha:true});c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(full,0,0,w,h);let blob=await canvasToBlobSafe(canvas,'image/webp',UPLOAD_PREVIEW_QUALITY);let url;if(blob){url=URL.createObjectURL(blob);}else{url=canvas.toDataURL('image/png');}let preview;try{preview=await loadImageFromURL(url);}catch(error){return{preview:full,full,previewBytes:file.size,compressed:false};}finally{if(blob)URL.revokeObjectURL(url);}return{preview,full,previewBytes:blob?blob.size:Math.round((url.length*3)/4),compressed:true};}function setUploadMeta(meta,file,info,isIcon){if(!meta)return;const old=formatBytes(file&&file.size);const now=formatBytes(info&&info.previewBytes);const compressed=info&&info.compressed;meta.textContent=file?`${file.name}｜預覽${compressed?'已壓縮':'未壓縮'}：${old} → ${now}`:'尚未選擇檔案';if(isIcon&&file){const span=document.createElement('span');span.className='badge';span.textContent='建議 ≥ 1.5cm';meta.appendChild(document.createTextNode(' '));meta.appendChild(span);}}const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);const rot=(x,y,ang)=>{const c=Math.cos(ang),s=Math.sin(ang);return{x:x*c-y*s,y:x*s+y*c};};function toCanvasPoint(e){const r=cG.getBoundingClientRect();const x=(e.clientX-r.left)*(cG.width/r.width);const y=(e.clientY-r.top)*(cG.height/r.height);return{x,y};}function corners(cx,cy,w,h,ang){const hw=w/2,hh=h/2;const base=[{x:-hw,y:-hh},{x:hw,y:-hh},{x:hw,y:hh},{x:-hw,y:hh}];return base.map(p=>{const v=rot(p.x,p.y,ang);return{x:cx+v.x,y:cy+v.y};});}function pointInRotRect(px,py,cx,cy,w,h,ang){const v=rot(px-cx,py-cy,-ang);return Math.abs(v.x)<=w/2&&Math.abs(v.y)<=h/2;}function roundedRectPath(ctx,x,y,w,h,r){const rr=Math.min(r,Math.min(w,h)/2);ctx.moveTo(x+rr,y);ctx.lineTo(x+w-rr,y);ctx.arcTo(x+w,y,x+w,y+rr,rr);ctx.lineTo(x+w,y+h-rr);ctx.arcTo(x+w,y+h,x+w-rr,y+h,rr);ctx.lineTo(x+rr,y+h);ctx.arcTo(x,y+h,x,y+h-rr,rr);ctx.lineTo(x,y+rr);ctx.arcTo(x,y,x+rr,y,rr);}function archPath(ctx,x,y,w,h,cm2px){const r=Math.max(0.5,Math.min(w/2,h));const cx=x+w/2;const cy=y+r;const rr=0.1*cm2px;ctx.moveTo(x+rr,y+h);ctx.arcTo(x,y+h,x,y+h-rr,rr);ctx.lineTo(x,cy);ctx.arc(cx,cy,r,Math.PI,0,false);ctx.lineTo(x+w,y+h-rr);ctx.arcTo(x+w,y+h,x+w-rr,y+h,rr);}function drawCheckerboard(ctx,x,y,w,h,size,c1,c2){const cell=Math.max(6,Math.round(size||16));const endX=x+w,endY=y+h;for(let yy=y;yy<endY;yy+=cell){for(let xx=x;xx<endX;xx+=cell){const odd=((Math.floor((xx-x)/cell)+Math.floor((yy-y)/cell))%2)===1;ctx.fillStyle=odd?(c2||"#ececec"):(c1||"#f7f7f7");ctx.fillRect(xx,yy,Math.min(cell,endX-xx),Math.min(cell,endY-yy));}}}

/* LUNY 預覽減壓：棋盤格改用可重複圖樣，避免大畫布逐格 fillRect。 */
const __lunyCheckerboardTileCache=new Map();
const __lunyCheckerboardPatternCache=new WeakMap();
function lunyGetCheckerboardTile(cell,c1,c2){
  const key=cell+'|'+c1+'|'+c2;
  let tile=__lunyCheckerboardTileCache.get(key);
  if(tile)return tile;
  tile=document.createElement('canvas');
  tile.width=cell*2;
  tile.height=cell*2;
  const tileCtx=tile.getContext('2d');
  tileCtx.fillStyle=c1;
  tileCtx.fillRect(0,0,tile.width,tile.height);
  tileCtx.fillStyle=c2;
  tileCtx.fillRect(cell,0,cell,cell);
  tileCtx.fillRect(0,cell,cell,cell);
  __lunyCheckerboardTileCache.set(key,tile);
  return tile;
}
drawCheckerboard=function(ctx,x,y,w,h,size,c1,c2){
  // On-screen preview reveals one continuous CSS checkerboard behind both areas.
  // Off-screen exports retain their existing raster background.
  if(ctx.canvas===cG&&document.getElementById('lunyPreviewCanvasFrame')){
    ctx.clearRect(x,y,w,h);
    return;
  }

  const cell=Math.max(6,Math.round(size||16));
  const color1=c1||'#f7f7f7',color2=c2||'#ececec';
  let patterns=__lunyCheckerboardPatternCache.get(ctx);
  if(!patterns){
    patterns=new Map();
    __lunyCheckerboardPatternCache.set(ctx,patterns);
  }
  const key=cell+'|'+color1+'|'+color2;
  let pattern=patterns.get(key);
  if(!pattern){
    pattern=ctx.createPattern(lunyGetCheckerboardTile(cell,color1,color2),'repeat');
    if(pattern)patterns.set(key,pattern);
  }
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle=pattern||color1;
  ctx.fillRect(0,0,w,h);
  ctx.restore();
};

/* LUNY v7.9.36：客製化形狀自動刀線
 * 規則：刀線平滑、最小內角 50°、圖案至刀線四向至少 2mm。
 * 刀線由主圖、QR／小圖與文字的可見內容共同生成。
 */
const LUNY_CUSTOM_OFFSET_CM=0.2;
const LUNY_CUSTOM_MIN_ANGLE_DEG=50;
const LUNY_CUSTOM_ANALYSIS_MAX=720;
const LUNY_CUSTOM_BG_TOLERANCE=42;
const LUNY_CUSTOM_CLOSE_GAP_MM=0.8;
const LUNY_CUSTOM_BRIDGE_WARN_MM=6;
const LUNY_CUSTOM_SIMPLIFY_MM=0.22;
const LUNY_CUSTOM_SMOOTHING_PASSES=2;
const LUNY_CUSTOM_CONTOUR_OFFSETS_MM=Object.freeze([-0.5,0,1,2,4,5]);
const __lunyCustomSourceMaskCache=new WeakMap();
const __lunyCustomObjectIds=new WeakMap();
let __lunyCustomObjectIdSeed=1;
let __lunyCustomCutlineCache=null;
let __lunyCustomCutlineVersion=0;
let __lunyCustomLastShapeValue=shape?shape.value:'';
let __lunyCustomLayoutFrame=null;
let __lunyCustomRegenerateTimer=0;
let __lunyWhiteEdgeBadge=null;

function lunyCustomObjectId(obj){
  if(!obj)return 0;
  let id=__lunyCustomObjectIds.get(obj);
  if(!id){id=__lunyCustomObjectIdSeed++;__lunyCustomObjectIds.set(obj,id);}
  return id;
}
function lunyCustomStateKey(){
  return [
    cG.width,cG.height,
    lunyCustomObjectId(img),lunyCustomObjectId(iconImg),
    Number(scale).toFixed(5),Number(offsetX).toFixed(3),Number(offsetY).toFixed(3),Number(angle).toFixed(5),
    Number(iconScale).toFixed(5),Number(iconOffsetX).toFixed(3),Number(iconOffsetY).toFixed(3),Number(iconAngle).toFixed(5),
    textStr,Number(textSizeCM).toFixed(4),Number(textScale).toFixed(5),Number(textOffsetX).toFixed(3),Number(textOffsetY).toFixed(3),Number(textAngle).toFixed(5),textFill
  ].join('|');
}
function lunyCustomMedian(values){
  if(!values.length)return 255;
  values.sort((a,b)=>a-b);
  const m=Math.floor(values.length/2);
  return values.length%2?values[m]:Math.round((values[m-1]+values[m])/2);
}
function lunyCustomGetSourceMask(image){
  if(!image)return null;
  const cached=__lunyCustomSourceMaskCache.get(image);
  if(cached)return cached;
  try{
    const maxSide=900;
    const ratio=Math.min(1,maxSide/Math.max(image.width||1,image.height||1));
    const w=Math.max(1,Math.round(image.width*ratio));
    const h=Math.max(1,Math.round(image.height*ratio));
    const source=document.createElement('canvas');source.width=w;source.height=h;
    const sctx=source.getContext('2d',{willReadFrequently:true});
    sctx.clearRect(0,0,w,h);sctx.drawImage(image,0,0,w,h);
    const imageData=sctx.getImageData(0,0,w,h),data=imageData.data,pixelCount=w*h;
    let transparent=0;
    for(let i=3;i<data.length;i+=4){if(data[i]<250)transparent++;}
    const useAlpha=transparent/pixelCount>=0.002;
    const rs=[],gs=[],bs=[],step=Math.max(1,Math.floor(Math.max(w,h)/250));
    const sample=(x,y)=>{const i=(y*w+x)*4;if(data[i+3]<20)return;rs.push(data[i]);gs.push(data[i+1]);bs.push(data[i+2]);};
    for(let x=0;x<w;x+=step){sample(x,0);if(h>1)sample(x,h-1);}
    for(let y=step;y<h-1;y+=step){sample(0,y);if(w>1)sample(w-1,y);}
    const bg={r:lunyCustomMedian(rs),g:lunyCustomMedian(gs),b:lunyCustomMedian(bs)};
    const toleranceSq=LUNY_CUSTOM_BG_TOLERANCE*LUNY_CUSTOM_BG_TOLERANCE;
    const out=document.createElement('canvas');out.width=w;out.height=h;
    const octx=out.getContext('2d'),mask=octx.createImageData(w,h),md=mask.data;
    let minX=w,minY=h,maxX=-1,maxY=-1;
    for(let p=0,i=0;p<pixelCount;p++,i+=4){
      const a=data[i+3];let foreground=false;
      if(useAlpha){foreground=a>=20;}
      else if(a>=20){
        const dr=data[i]-bg.r,dg=data[i+1]-bg.g,db=data[i+2]-bg.b;
        const d=.8*dr*dr+1.2*dg*dg+.8*db*db;
        foreground=d>toleranceSq;
      }
      if(foreground){
        md[i]=255;md[i+1]=255;md[i+2]=255;md[i+3]=255;
        const x=p%w,y=(p/w)|0;
        if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      }
    }
    octx.putImageData(mask,0,0);
    const bounds=maxX>=minX&&maxY>=minY
      ?{x:minX,y:minY,width:maxX-minX+1,height:maxY-minY+1}
      :{x:0,y:0,width:w,height:h};
    const result={canvas:out,width:w,height:h,mode:useAlpha?'alpha':'background',background:bg,bounds,sourceScaleX:(image.width||w)/w,sourceScaleY:(image.height||h)/h};
    __lunyCustomSourceMaskCache.set(image,result);
    return result;
  }catch(err){console.warn('[LUNY custom] 圖片遮罩建立失敗：',err);return null;}
}
function lunyCustomRenderContentMask(analysisW,analysisH,ratio){
  const canvas=document.createElement('canvas');canvas.width=analysisW;canvas.height=analysisH;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.clearRect(0,0,analysisW,analysisH);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const cx=cG.width/2,cy=cG.height/2;
  function drawImageMask(image,imageScale,xOff,yOff,imageAngle){
    const source=lunyCustomGetSourceMask(image);if(!source)return;
    const dw=image.width*imageScale*ratio,dh=image.height*imageScale*ratio;
    ctx.save();ctx.translate((cx+xOff)*ratio,(cy+yOff)*ratio);ctx.rotate(imageAngle);
    ctx.drawImage(source.canvas,-dw/2,-dh/2,dw,dh);ctx.restore();
  }
  if(img)drawImageMask(img,scale,offsetX,offsetY,angle);
  if(iconImg)drawImageMask(iconImg,iconScale,iconOffsetX,iconOffsetY,iconAngle);
  if(textStr){
    ctx.save();ctx.translate((cx+textOffsetX)*ratio,(cy+textOffsetY)*ratio);ctx.rotate(textAngle);
    ctx.font=`${textSizeCM*CM2PX*textScale*ratio}px "Noto Sans TC", sans-serif`;
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(textStr,0,0);ctx.restore();
  }
  const data=ctx.getImageData(0,0,analysisW,analysisH).data;
  const mask=new Uint8Array(analysisW*analysisH);
  for(let p=0,i=3;p<mask.length;p++,i+=4)mask[p]=data[i]>=24?1:0;
  return mask;
}
function lunyCustomCountMask(mask){let n=0;for(let i=0;i<mask.length;i++)n+=mask[i];return n;}
function lunyCustomComponents(mask,w,h){
  const visited=new Uint8Array(mask.length),queue=new Int32Array(mask.length),components=[];
  for(let start=0;start<mask.length;start++){
    if(!mask[start]||visited[start])continue;
    let head=0,tail=0;queue[tail++]=start;visited[start]=1;const indices=[];
    while(head<tail){
      const idx=queue[head++];indices.push(idx);const x=idx%w,y=(idx/w)|0;
      const add=n=>{if(mask[n]&&!visited[n]){visited[n]=1;queue[tail++]=n;}};
      if(x>0)add(idx-1);if(x+1<w)add(idx+1);if(y>0)add(idx-w);if(y+1<h)add(idx+w);
    }
    components.push({indices,area:indices.length});
  }
  components.sort((a,b)=>b.area-a.area);return components;
}
function lunyCustomCleanMask(mask,w,h){
  const components=lunyCustomComponents(mask,w,h);if(!components.length)return mask;
  /* 只移除真正的像素雜點；上限可避免句點、小字或 QR 定位塊被大主圖的相對面積門檻誤刪。 */
  const minArea=Math.max(3,Math.min(18,Math.round(components[0].area*.00015)));const out=new Uint8Array(mask.length);
  for(const comp of components){if(comp.area<minArea)continue;for(const idx of comp.indices)out[idx]=1;}
  return out;
}
function lunyCustomFillHoles(mask,w,h){
  const outside=new Uint8Array(mask.length),queue=new Int32Array(mask.length);let head=0,tail=0;
  const add=idx=>{if(!mask[idx]&&!outside[idx]){outside[idx]=1;queue[tail++]=idx;}};
  for(let x=0;x<w;x++){add(x);if(h>1)add((h-1)*w+x);}
  for(let y=1;y<h-1;y++){add(y*w);if(w>1)add(y*w+w-1);}
  while(head<tail){const idx=queue[head++],x=idx%w,y=(idx/w)|0;if(x>0)add(idx-1);if(x+1<w)add(idx+1);if(y>0)add(idx-w);if(y+1<h)add(idx+w);}
  const out=mask.slice();for(let i=0;i<out.length;i++)if(!mask[i]&&!outside[i])out[i]=1;return out;
}
function lunyCustomDilate(mask,w,h,radius){
  if(radius<=0)return mask.slice();const INF=1e20,SQ=Math.SQRT2,distMap=new Float32Array(mask.length);
  for(let i=0;i<mask.length;i++)distMap[i]=mask[i]?0:INF;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;let d=distMap[i];if(x>0)d=Math.min(d,distMap[i-1]+1);if(y>0)d=Math.min(d,distMap[i-w]+1);if(x>0&&y>0)d=Math.min(d,distMap[i-w-1]+SQ);if(x+1<w&&y>0)d=Math.min(d,distMap[i-w+1]+SQ);distMap[i]=d;}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;let d=distMap[i];if(x+1<w)d=Math.min(d,distMap[i+1]+1);if(y+1<h)d=Math.min(d,distMap[i+w]+1);if(x+1<w&&y+1<h)d=Math.min(d,distMap[i+w+1]+SQ);if(x>0&&y+1<h)d=Math.min(d,distMap[i+w-1]+SQ);distMap[i]=d;}
  const out=new Uint8Array(mask.length);for(let i=0;i<out.length;i++)out[i]=distMap[i]<=radius?1:0;return out;
}
function lunyCustomErode(mask,w,h,radius){
  if(radius<=0)return mask.slice();
  /* 畫布外也視為背景：多加一圈背景種子，再對背景膨脹。 */
  const pw=w+2,ph=h+2,inverse=new Uint8Array(pw*ph);
  for(let x=0;x<pw;x++){inverse[x]=1;inverse[(ph-1)*pw+x]=1;}
  for(let y=1;y<ph-1;y++){
    inverse[y*pw]=1;inverse[y*pw+pw-1]=1;
    for(let x=1;x<pw-1;x++)inverse[y*pw+x]=mask[(y-1)*w+x-1]?0:1;
  }
  const expandedBackground=lunyCustomDilate(inverse,pw,ph,radius),out=new Uint8Array(mask.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)out[y*w+x]=expandedBackground[(y+1)*pw+x+1]?0:1;
  return out;
}
function lunyCustomCloseMask(mask,w,h,radius){
  if(radius<=0)return mask.slice();
  return lunyCustomErode(lunyCustomDilate(mask,w,h,radius),w,h,radius);
}
function lunyCustomComponentCount(mask,w,h,stopAfter){
  const limit=Math.max(1,Number(stopAfter)||Number.MAX_SAFE_INTEGER);
  const visited=new Uint8Array(mask.length),queue=new Int32Array(mask.length);let count=0;
  for(let start=0;start<mask.length;start++){
    if(!mask[start]||visited[start])continue;
    count++;if(count>=limit)return count;
    let head=0,tail=0;queue[tail++]=start;visited[start]=1;
    while(head<tail){
      const idx=queue[head++],x=idx%w,y=(idx/w)|0;
      const add=n=>{if(mask[n]&&!visited[n]){visited[n]=1;queue[tail++]=n;}};
      if(x>0)add(idx-1);if(x+1<w)add(idx+1);if(y>0)add(idx-w);if(y+1<h)add(idx+w);
    }
  }
  return count;
}
function lunyCustomPrepareOuterMask(mask,w,h,pxPerMm){
  const componentCountBefore=lunyCustomComponentCount(mask,w,h);
  const closeRadius=Math.max(.5,LUNY_CUSTOM_CLOSE_GAP_MM*pxPerMm/2);
  let prepared=lunyCustomCloseMask(mask,w,h,closeRadius);
  let componentCountAfterClose=lunyCustomComponentCount(prepared,w,h);
  let helperRadiusPx=0,retainedExpansionPx=0;

  if(componentCountAfterClose>1){
    /*
     * callas HelpShape 同類做法：對所有物件加粗，自動找到剛好能讓所有區塊連在一起的最小半徑。
     * 連接後再往內收，只保留足以維持封閉的頸部，避免直接使用凸包吞掉凹槽。
     */
    const maxRadius=Math.max(closeRadius,Math.hypot(w,h)*.55);
    let low=0,high=Math.max(closeRadius,.5*pxPerMm),expanded=null;
    while(high<maxRadius){
      expanded=lunyCustomDilate(prepared,w,h,high);
      if(lunyCustomComponentCount(expanded,w,h,2)===1)break;
      low=high;high=Math.min(maxRadius,high*1.65);
    }
    expanded=lunyCustomDilate(prepared,w,h,high);
    if(lunyCustomComponentCount(expanded,w,h,2)===1){
      for(let i=0;i<7;i++){
        const middle=(low+high)/2,candidate=lunyCustomDilate(prepared,w,h,middle);
        if(lunyCustomComponentCount(candidate,w,h,2)===1){high=middle;expanded=candidate;}else low=middle;
      }
      helperRadiusPx=high;
      const retainMm=[.5,.75,1,1.5,2,3,4,6];
      let selected=expanded;
      for(const mm of retainMm){
        const erodeBy=Math.max(0,helperRadiusPx-mm*pxPerMm),candidate=lunyCustomErode(expanded,w,h,erodeBy);
        if(lunyCustomCountMask(candidate)&&lunyCustomComponentCount(candidate,w,h,2)===1){selected=candidate;retainedExpansionPx=helperRadiusPx-erodeBy;break;}
      }
      prepared=selected;
    }
  }

  /* 刀線只取最外層邊界：中間透孔與字型內孔不另外產生內刀線。 */
  prepared=lunyCustomFillHoles(prepared,w,h);
  return{
    mask:prepared,
    componentCountBefore,
    componentCountAfter:lunyCustomComponentCount(prepared,w,h),
    closedGapMm:LUNY_CUSTOM_CLOSE_GAP_MM,
    helperStrokeMm:helperRadiusPx>0?helperRadiusPx/pxPerMm*2:0,
    retainedExpansionMm:retainedExpansionPx>0?retainedExpansionPx/pxPerMm:0,
    bridged:helperRadiusPx>0
  };
}
function lunyCustomTraceLoops(mask,w,h){
  const outgoing=new Map(),edges=[];const key=(x,y)=>x+','+y;
  const add=(x1,y1,x2,y2)=>{const edge={x1,y1,x2,y2,used:false},k=key(x1,y1);if(outgoing.has(k))outgoing.get(k).push(edge);else outgoing.set(k,[edge]);edges.push(edge);};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x;if(!mask[i])continue;
    if(y===0||!mask[i-w])add(x,y,x+1,y);
    if(x+1===w||!mask[i+1])add(x+1,y,x+1,y+1);
    if(y+1===h||!mask[i+w])add(x+1,y+1,x,y+1);
    if(x===0||!mask[i-1])add(x,y+1,x,y);
  }
  function nextEdge(prev,candidates){const list=candidates.filter(e=>!e.used);if(!list.length)return null;if(list.length===1)return list[0];const pa=Math.atan2(prev.y2-prev.y1,prev.x2-prev.x1);let best=list[0],score=Infinity;for(const e of list){let a=Math.atan2(e.y2-e.y1,e.x2-e.x1)-pa;while(a<=-Math.PI)a+=Math.PI*2;while(a>Math.PI)a-=Math.PI*2;const s=a<0?Math.abs(a):Math.PI*2+a;if(s<score){score=s;best=e;}}return best;}
  const loops=[];
  for(const start of edges){if(start.used)continue;const loop=[];let edge=start,guard=0;const startKey=key(edge.x1,edge.y1);while(edge&&!edge.used&&guard++<=edges.length+4){edge.used=true;loop.push({x:edge.x1,y:edge.y1});const endKey=key(edge.x2,edge.y2);if(endKey===startKey)break;edge=nextEdge(edge,outgoing.get(endKey)||[]);}if(loop.length>=3)loops.push(loop);}
  return loops;
}
function lunyCustomPolygonArea(points){let area=0;for(let i=0,j=points.length-1;i<points.length;j=i++)area+=points[j].x*points[i].y-points[i].x*points[j].y;return area/2;}
function lunyCustomBoundarySamples(mask,w,h){const points=[],step=Math.max(1,Math.floor(Math.max(w,h)/500));for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){const i=y*w+x;if(!mask[i])continue;if(x===0||y===0||x+1===w||y+1===h||!mask[i-1]||!mask[i+1]||!mask[i-w]||!mask[i+w])points.push({x,y});}return points;}
function lunyCustomConvexHull(points){
  if(points.length<=3)return points.slice();const sorted=points.map(p=>({x:p.x,y:p.y})).sort((a,b)=>a.x-b.x||a.y-b.y);const cross=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);const lower=[];
  for(const p of sorted){while(lower.length>=2&&cross(lower[lower.length-2],lower[lower.length-1],p)<=0)lower.pop();lower.push(p);}const upper=[];
  for(let i=sorted.length-1;i>=0;i--){const p=sorted[i];while(upper.length>=2&&cross(upper[upper.length-2],upper[upper.length-1],p)<=0)upper.pop();upper.push(p);}upper.pop();lower.pop();return lower.concat(upper);
}
function lunyCustomSqDist(a,b){const dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy;}
function lunyCustomSqSegDist(p,a,b){let x=a.x,y=a.y,dx=b.x-x,dy=b.y-y;if(dx||dy){const t=((p.x-x)*dx+(p.y-y)*dy)/(dx*dx+dy*dy);if(t>1){x=b.x;y=b.y;}else if(t>0){x+=dx*t;y+=dy*t;}}dx=p.x-x;dy=p.y-y;return dx*dx+dy*dy;}
function lunyCustomSimplifyOpen(points,tolerance){
  if(points.length<=2)return points.slice();const sq=tolerance*tolerance,reduced=[points[0]];let prev=points[0];for(let i=1;i<points.length;i++){if(lunyCustomSqDist(points[i],prev)>sq){reduced.push(points[i]);prev=points[i];}}if(prev!==points[points.length-1])reduced.push(points[points.length-1]);
  const last=reduced.length-1,markers=new Uint8Array(reduced.length),stack=[[0,last]];markers[0]=markers[last]=1;while(stack.length){const [first,end]=stack.pop();let max=0,index=0;for(let i=first+1;i<end;i++){const d=lunyCustomSqSegDist(reduced[i],reduced[first],reduced[end]);if(d>max){max=d;index=i;}}if(max>sq){markers[index]=1;stack.push([first,index],[index,end]);}}
  return reduced.filter((_,i)=>markers[i]);
}
function lunyCustomSimplifyClosed(points,tolerance){
  if(points.length<=4)return points.slice();let minX=0,maxX=0,minY=0,maxY=0;for(let i=1;i<points.length;i++){if(points[i].x<points[minX].x)minX=i;if(points[i].x>points[maxX].x)maxX=i;if(points[i].y<points[minY].y)minY=i;if(points[i].y>points[maxY].y)maxY=i;}
  const pairs=[[minX,maxX],[minY,maxY]];let pair=pairs[0],best=-1;for(const p of pairs){const d=lunyCustomSqDist(points[p[0]],points[p[1]]);if(d>best){best=d;pair=p;}}
  const slice=(start,end)=>{const out=[points[start]];let i=start;while(i!==end&&out.length<=points.length+1){i=(i+1)%points.length;out.push(points[i]);}return out;};
  const a=lunyCustomSimplifyOpen(slice(pair[0],pair[1]),tolerance),b=lunyCustomSimplifyOpen(slice(pair[1],pair[0]),tolerance);return a.slice(0,-1).concat(b.slice(0,-1));
}
function lunyCustomChaikin(points,iterations){let out=points.slice();for(let k=0;k<iterations;k++){const next=[];for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length];next.push({x:.75*a.x+.25*b.x,y:.75*a.y+.25*b.y},{x:.25*a.x+.75*b.x,y:.25*a.y+.75*b.y});}out=next;}return out;}
function lunyCustomAngle(a,b,c){const ax=a.x-b.x,ay=a.y-b.y,bx=c.x-b.x,by=c.y-b.y,ma=Math.hypot(ax,ay),mb=Math.hypot(bx,by);if(ma<1e-6||mb<1e-6)return 180;const co=Math.max(-1,Math.min(1,(ax*bx+ay*by)/(ma*mb)));return Math.acos(co)*180/Math.PI;}
function lunyCustomMinAngle(points){let min=180;for(let i=0;i<points.length;i++)min=Math.min(min,lunyCustomAngle(points[(i-1+points.length)%points.length],points[i],points[(i+1)%points.length]));return min;}
function lunyCustomRelaxAngles(points,minAngle){
  let out=points.map(p=>({x:p.x,y:p.y}));
  for(let iteration=0;iteration<14;iteration++){
    let changed=false;const next=out.map(p=>({x:p.x,y:p.y}));
    for(let i=0;i<out.length;i++){
      const prev=out[(i-1+out.length)%out.length],cur=out[i],nxt=out[(i+1)%out.length],a=lunyCustomAngle(prev,cur,nxt);
      if(a<minAngle){const mx=(prev.x+nxt.x)/2,my=(prev.y+nxt.y)/2,strength=Math.max(.2,Math.min(.82,(minAngle-a)/minAngle*.78));next[i]={x:cur.x+(mx-cur.x)*strength,y:cur.y+(my-cur.y)*strength};changed=true;}
    }
    out=next;if(!changed)break;
  }
  for(let i=0;i<3&&lunyCustomMinAngle(out)<minAngle;i++)out=lunyCustomChaikin(out,1);
  return out;
}
function lunyCustomRasterize(points,w,h){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)ctx.lineTo(points[i].x,points[i].y);ctx.closePath();ctx.fill();const d=ctx.getImageData(0,0,w,h).data,out=new Uint8Array(w*h);for(let p=0,i=3;p<out.length;p++,i+=4)out[p]=d[i]>20?1:0;return out;}
function lunyCustomContainsMask(container,required){for(let i=0;i<required.length;i++)if(required[i]&&!container[i])return false;return true;}
function lunyCustomLargestOuterLoop(mask,w,h){
  const loops=lunyCustomTraceLoops(mask,w,h);
  loops.sort((a,b)=>Math.abs(lunyCustomPolygonArea(b))-Math.abs(lunyCustomPolygonArea(a)));
  return loops[0]||[];
}
function lunyCustomContourFromRequiredMask(required,w,h,pxPerMm){
  let best=null;
  /* 平滑會讓曲線微幅內縮；逐步加入很小的安全外擴，每次都重新驗證必須包住原等距遮罩。 */
  const extraOffsetsMm=[0,.12,.25,.45,.7,1,1.4,2];
  for(const extraMm of extraOffsetsMm){
    const working=extraMm>0?lunyCustomDilate(required,w,h,extraMm*pxPerMm):required;
    let points=lunyCustomLargestOuterLoop(working,w,h);if(points.length<3)continue;
    /* 用毫米而不是固定像素設定簡化量，不同成品尺寸會保持一致的平滑程度。 */
    points=lunyCustomSimplifyClosed(points,Math.max(.45,LUNY_CUSTOM_SIMPLIFY_MM*pxPerMm));
    if(points.length<3)continue;
    points=lunyCustomChaikin(points,LUNY_CUSTOM_SMOOTHING_PASSES);
    points=lunyCustomRelaxAngles(points,LUNY_CUSTOM_MIN_ANGLE_DEG);
    const raster=lunyCustomRasterize(points,w,h),contains=lunyCustomContainsMask(raster,required);
    if(contains)best=points;
    if(contains&&lunyCustomMinAngle(points)>=LUNY_CUSTOM_MIN_ANGLE_DEG-.25)return points;
  }
  if(best&&best.length>=3)return best;
  /* 不使用凸包作為常態降級，以免凹形圖案變成大片實心外框。 */
  const fallback=lunyCustomLargestOuterLoop(required,w,h);
  return fallback.length>=3?lunyCustomSimplifyClosed(fallback,Math.max(.35,.1*pxPerMm)):[];
}
function lunyCustomBuildOutline(baseMask,w,h,pxPerMm,offsetMm){
  const required=offsetMm>0
    ?lunyCustomDilate(baseMask,w,h,offsetMm*pxPerMm)
    :(offsetMm<0?lunyCustomErode(baseMask,w,h,Math.abs(offsetMm)*pxPerMm):baseMask);
  return lunyCustomContourFromRequiredMask(required,w,h,pxPerMm);
}
function lunyCustomBounds(points){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(const p of points){minX=Math.min(minX,p.x);minY=Math.min(minY,p.y);maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y);}return{minX,minY,maxX,maxY};}
function lunyCustomLongSideCm(){
  const input=document.getElementById('customLongSideCm');
  const value=Number(input&&input.value||wIn&&wIn.value||5);
  return Math.max(1,Math.min(27,Number.isFinite(value)?value:5));
}
function lunyCustomRoundSize(value){return Math.max(.01,Math.round(Number(value||0)*100)/100);}
function lunyCustomResetActualSize(){
  window.LUNY_CUSTOM_ACTUAL_SIZE=null;
  const aw=document.getElementById('customActualWidthCm'),ah=document.getElementById('customActualHeightCm');
  if(aw)aw.value='';if(ah)ah.value='';
}
function lunyCustomSetActualSize(aspect){
  const longSide=lunyCustomLongSideCm();
  const safeAspect=Math.max(.01,Number(aspect)||1);
  let widthCm,heightCm;
  if(safeAspect>=1){widthCm=longSide;heightCm=longSide/safeAspect;}
  else{heightCm=longSide;widthCm=longSide*safeAspect;}
  widthCm=lunyCustomRoundSize(widthCm);heightCm=lunyCustomRoundSize(heightCm);
  const detail={shape:'custom',longSideCm:longSide,widthCm,heightCm,pricingWidthCm:longSide,pricingHeightCm:longSide,aspect:safeAspect};
  window.LUNY_CUSTOM_ACTUAL_SIZE=detail;
  const aw=document.getElementById('customActualWidthCm'),ah=document.getElementById('customActualHeightCm');
  if(aw)aw.value=String(widthCm);if(ah)ah.value=String(heightCm);
  try{window.dispatchEvent(new CustomEvent('luny:custom-size-updated',{detail}));}catch(e){}
  return detail;
}
function lunyGetEffectiveSizeCm(){
  if(shape.value==='custom'){
    const size=window.LUNY_CUSTOM_ACTUAL_SIZE;
    if(size&&Number(size.widthCm)>0&&Number(size.heightCm)>0)return{widthCm:Number(size.widthCm),heightCm:Number(size.heightCm)};
    const side=lunyCustomLongSideCm();return{widthCm:side,heightCm:side};
  }
  return{widthCm:Math.max(1,Math.min(27,+wIn.value||2)),heightCm:Math.max(1,Math.min(37,+hIn.value||1))};
}
window.LUNY_getActualDesignSize=lunyGetEffectiveSizeCm;
window.LUNY_getCustomPricingSize=function(){const side=lunyCustomLongSideCm();return{widthCm:side,heightCm:side,longSideCm:side};};
function lunyCustomCaptureLayoutFrame(cutBounds){
  const cx=cG.width/2,cy=cG.height/2;
  return{
    cutBounds:{...cutBounds},canvasWidth:cG.width,canvasHeight:cG.height,
    photo:img?{cx:cx+offsetX,cy:cy+offsetY,scale,angle}:null,
    icon:iconImg?{cx:cx+iconOffsetX,cy:cy+iconOffsetY,scale:iconScale,angle:iconAngle}:null,
    text:textStr?{cx:cx+textOffsetX,cy:cy+textOffsetY,scale:textScale,angle:textAngle}:null
  };
}
function lunyCustomApplyLockedLayout(){
  const data=__lunyCustomCutlineCache,frame=__lunyCustomLayoutFrame;
  if(shape.value!=='custom'||!data||!frame)return;
  resizePreviewCanvas();
  const b=BLEED_CM*CM2PX,targetW=Math.max(1,cG.width-2*b),targetH=Math.max(1,cG.height-2*b);
  const sourceW=Math.max(1,frame.cutBounds.maxX-frame.cutBounds.minX),sourceH=Math.max(1,frame.cutBounds.maxY-frame.cutBounds.minY);
  const sourceCx=(frame.cutBounds.minX+frame.cutBounds.maxX)/2,sourceCy=(frame.cutBounds.minY+frame.cutBounds.maxY)/2;
  const targetCx=cG.width/2,targetCy=cG.height/2;
  const factor=Math.min(targetW/sourceW,targetH/sourceH);
  function apply(base,type){
    if(!base)return;
    const nx=targetCx+(base.cx-sourceCx)*factor,ny=targetCy+(base.cy-sourceCy)*factor;
    if(type==='photo'){scale=base.scale*factor;offsetX=nx-targetCx;offsetY=ny-targetCy;angle=base.angle;}
    else if(type==='icon'){iconScale=base.scale*factor;iconOffsetX=nx-targetCx;iconOffsetY=ny-targetCy;iconAngle=base.angle;}
    else{textScale=base.scale*factor;textOffsetX=nx-targetCx;textOffsetY=ny-targetCy;textAngle=base.angle;}
  }
  apply(frame.photo,'photo');apply(frame.icon,'icon');apply(frame.text,'text');
  activeTarget=null;handles=null;
}
function lunyCustomGenerateAndLockCutline(force){
  if(shape.value!=='custom'||(!img&&!iconImg&&!textStr))return null;
  if(!force&&__lunyCustomCutlineCache)return __lunyCustomCutlineCache;
  const ratio=Math.min(1,LUNY_CUSTOM_ANALYSIS_MAX/Math.max(cG.width,cG.height));
  const w=Math.max(32,Math.round(cG.width*ratio)),h=Math.max(32,Math.round(cG.height*ratio));
  let base=lunyCustomRenderContentMask(w,h,ratio);base=lunyCustomCleanMask(base,w,h);
  if(!lunyCustomCountMask(base))return null;
  const pxPerMm=CM2PX*ratio/10,preparedInfo=lunyCustomPrepareOuterMask(base,w,h,pxPerMm);
  base=preparedInfo.mask;
  if(!lunyCustomCountMask(base))return null;
  const offsets=LUNY_CUSTOM_CONTOUR_OFFSETS_MM,absoluteByOffset={};
  let cutAnalysisPoints=null;
  for(const mm of offsets){
    const points=lunyCustomBuildOutline(base,w,h,pxPerMm,mm);
    if(mm===2)cutAnalysisPoints=points;
    absoluteByOffset[mm]=points;
  }
  if(!cutAnalysisPoints||cutAnalysisPoints.length<3)return null;
  const cutBounds=lunyCustomBounds(cutAnalysisPoints),boundW=Math.max(1,cutBounds.maxX-cutBounds.minX),boundH=Math.max(1,cutBounds.maxY-cutBounds.minY);
  const pointsByOffset={};
  for(const mm of offsets){
    pointsByOffset[mm]=absoluteByOffset[mm].map(p=>({x:(p.x-cutBounds.minX)/boundW,y:(p.y-cutBounds.minY)/boundH}));
  }
  const previewCutBounds={minX:cutBounds.minX/ratio,minY:cutBounds.minY/ratio,maxX:cutBounds.maxX/ratio,maxY:cutBounds.maxY/ratio};
  const aspect=boundW/boundH,minAngle=lunyCustomMinAngle(cutAnalysisPoints||[]);
  const result={
    key:'locked-'+(++__lunyCustomCutlineVersion),pointsByOffset,minAngle,aspect,
    analysisWidth:w,analysisHeight:h,warnings:[],generatedAt:Date.now(),locked:true,
    topology:'single-outer-contour',outerOnly:true,
    contentOffsetMm:0,cutOffsetMm:2,safeOffsetMm:-0.5,safeInsideCutMm:2.5,
    bleedOffsetMm:4,bleedOutsideCutMm:2,technicalLineOffsetMm:5,technicalLineOutsideCutMm:3,
    sourceComponentCount:preparedInfo.componentCountBefore,
    finalComponentCount:preparedInfo.componentCountAfter,
    closedGapMm:preparedInfo.closedGapMm,
    helperStrokeMm:preparedInfo.helperStrokeMm,
    retainedExpansionMm:preparedInfo.retainedExpansionMm,
    usedHelpShape:preparedInfo.bridged
  };
  if(minAngle<LUNY_CUSTOM_MIN_ANGLE_DEG-.25)result.warnings.push(`刀線仍有 ${minAngle.toFixed(1)}° 的銳角，請改用較簡單圖案。`);
  if(preparedInfo.helperStrokeMm>LUNY_CUSTOM_BRIDGE_WARN_MM)result.warnings.push(`圖案區塊間距較大，系統已用 ${preparedInfo.helperStrokeMm.toFixed(1)}mm HelpShape 連接為單一刀線。`);
  if(preparedInfo.componentCountAfter>1)result.warnings.push('部分圖案距離過遠，無法安全連成單一封閉刀線。');
  __lunyCustomCutlineCache=result;
  __lunyCustomLayoutFrame=lunyCustomCaptureLayoutFrame(previewCutBounds);
  lunyCustomSetActualSize(aspect);
  lunyCustomApplyLockedLayout();
  return result;
}
function lunyCustomComputeCutline(){if(shape.value!=='custom')return null;return __lunyCustomCutlineCache||lunyCustomGenerateAndLockCutline(false);}
function lunyCustomInvalidateCutline(){__lunyCustomCutlineCache=null;__lunyCustomLayoutFrame=null;lunyCustomResetActualSize();}
function lunyCustomNearestOffset(offsetMm){const values=[-0.5,0,1,2,4,5];let best=values[0],distance=Infinity;for(const v of values){const d=Math.abs(v-offsetMm);if(d<distance){distance=d;best=v;}}return best;}
function lunyCustomRequestedOffsetMm(ctx,w,cm2px){const cutW=ctx.canvas.width-2*BLEED_CM*cm2px;return 2+((w-cutW)/2)/cm2px*10;}
function lunyCustomGetPoints(ctx,w,h,cm2px){
  const data=lunyCustomComputeCutline();if(!data)return null;
  const requested=lunyCustomRequestedOffsetMm(ctx,w,cm2px),key=lunyCustomNearestOffset(requested),normalized=data.pointsByOffset[key];
  const baseCutW=Math.max(1,ctx.canvas.width-2*BLEED_CM*cm2px),baseCutH=Math.max(1,ctx.canvas.height-2*BLEED_CM*cm2px);
  const left=(ctx.canvas.width-baseCutW)/2,top=(ctx.canvas.height-baseCutH)/2;
  return normalized.map(p=>({x:left+p.x*baseCutW,y:top+p.y*baseCutH}));
}
function lunyCustomAddPath(ctx,w,h,cm2px){const points=lunyCustomGetPoints(ctx,w,h,cm2px);if(!points||points.length<3)return false;ctx.moveTo(points[0].x,points[0].y);for(let i=1;i<points.length;i++)ctx.lineTo(points[i].x,points[i].y);ctx.closePath();return true;}
function lunyCustomPointInPolygon(x,y,points){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y||1e-9)+a.x)inside=!inside;}return inside;}
function lunyCustomFitMainImage(){
  if(shape.value!=='custom'||!img)return;
  const side=lunyCustomLongSideCm(),next=Math.round((side+2*BLEED_CM)*CM2PX);
  if(cG.width!==next)cG.width=next;if(cG.height!==next)cG.height=next;
  const b=BLEED_CM*CM2PX,pad=.28*CM2PX,availableW=Math.max(1,cG.width-2*b-2*pad),availableH=Math.max(1,cG.height-2*b-2*pad);
  const source=lunyCustomGetSourceMask(img),sb=source&&source.bounds;
  if(sb){
    const bx=sb.x*source.sourceScaleX,by=sb.y*source.sourceScaleY,bw=sb.width*source.sourceScaleX,bh=sb.height*source.sourceScaleY;
    scale=Math.min(availableW/Math.max(1,bw),availableH/Math.max(1,bh));
    offsetX=-((bx+bw/2)-img.width/2)*scale;offsetY=-((by+bh/2)-img.height/2)*scale;
  }else{scale=Math.min(availableW/img.width,availableH/img.height);offsetX=0;offsetY=0;}
  angle=0;
}
function lunyCustomScheduleRegenerate(){
  if(shape.value!=='custom')return;
  if(__lunyCustomRegenerateTimer)clearTimeout(__lunyCustomRegenerateTimer);
  __lunyCustomRegenerateTimer=setTimeout(function(){
    __lunyCustomRegenerateTimer=0;
    if(!img&&!iconImg&&!textStr){drawPreview();return;}
    lunyCustomInvalidateCutline();lunyCustomFitMainImage();lunyCustomGenerateAndLockCutline(true);drawPreview();
  },140);
}
function lunyCustomDrawGuides(ctx,cx,cy,dims,b,gap,cm2px){
  const data=lunyCustomComputeCutline();if(!data)return false;
  const {cutW,cutH,safeW,safeH}=dims,bleedW=cutW+2*b,bleedH=cutH+2*b,edgeOption=getEdgeOption();
  const colorMode=['color','edgecolor','fullcolor'].includes(String(edgeOption||'').toLowerCase());
  const previewW=colorMode?cutW:bleedW,previewH=colorMode?cutH:bleedH;
  const path=(w,h)=>{ctx.beginPath();return lunyCustomAddPath(ctx,w,h,cm2px);};
  ctx.save();ctx.beginPath();ctx.rect(0,0,ctx.canvas.width,ctx.canvas.height);lunyCustomAddPath(ctx,previewW,previewH,cm2px);ctx.clip('evenodd');drawCheckerboard(ctx,0,0,ctx.canvas.width,ctx.canvas.height,16,'#f7f7f7','#e9e9e9');if(ctx.canvas!==cG||!document.getElementById('lunyPreviewCanvasFrame')){ctx.fillStyle='rgba(255,255,255,.28)';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);}ctx.restore();
  if(edgeOption==='on'){ctx.save();ctx.fillStyle='#fff';ctx.beginPath();lunyCustomAddPath(ctx,bleedW,bleedH,cm2px);lunyCustomAddPath(ctx,safeW,safeH,cm2px);ctx.fill('evenodd');ctx.restore();}
  const stroke=(w,h,color,lineWidth,dash)=>{ctx.save();ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.setLineDash(dash||[]);path(w,h);ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();ctx.restore();};
  if(!colorMode)stroke(bleedW,bleedH,'#888888',4,[8,8]);stroke(cutW,cutH,'#D3162D',4,[]);stroke(safeW,safeH,'#32CD32',4,[8,8]);return true;
}
window.__lunyAddCustomShapePath=function(ctx,w,h,cm2px){return lunyCustomAddPath(ctx,w,h,cm2px);};
window.__lunyGetCustomCutlineInfo=function(){return lunyCustomComputeCutline();};
function lunyCustomEnsureControls(){}
function lunyCustomUpdateControlUI(){}

function measureTextBox(str,fontPx){ctxG.save();ctxG.font=`${fontPx}px "Noto Sans TC", sans-serif`;const m=ctxG.measureText(str||'');const asc=m.actualBoundingBoxAscent||fontPx*0.8;const dsc=m.actualBoundingBoxDescent||fontPx*0.2;const w=Math.max(1,m.width);const h=asc+dsc;ctxG.restore();return{w,h,asc,dsc};}function drawSelection(ctx,cx,cy,w,h,ang){const col='#A36A3A';const pts=corners(cx,cy,w,h,ang);ctx.save();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<4;i++)ctx.lineTo(pts[i].x,pts[i].y);ctx.closePath();ctx.stroke();pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,6,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();});const topMid=mid(pts[0],pts[1]);const nx=(topMid.x-cx),ny=(topMid.y-cy);const len=Math.hypot(nx,ny)||1;const ux=nx/len,uy=ny/len;const rx=topMid.x+ux*28,ry=topMid.y+uy*28;ctx.beginPath();ctx.moveTo(topMid.x,topMid.y);ctx.lineTo(rx,ry);ctx.stroke();ctx.beginPath();ctx.arc(rx,ry,6,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();return{corners:pts,rot:{x:rx,y:ry}};}function getEdgeOption(){return String(window.LUNY_EDGE_FILL_MODE||'off').toLowerCase();}
/* v7.9.44.8：印刷檔自動出血＝先判斷外側 2mm 是否真正透明／缺圖，再只填補缺少的區域。
   - 缺邊判斷維持不變；矩形缺圖邊不再使用整張縮放後的模糊影像。
   - 先取裁切線同一高度／同一位置的最外像素向外鋪滿，再柔化外側出血，因此手臂與背景能在切線位置接上。
   - 原始邊界至模糊背景的過渡加寬至外側約 0.6mm，降低硬接縫；裁切線內仍不寫入任何不透明像素。
   - v7.9.44.6 的缺邊判斷完整保留：已有有效照片的邊不修改，只有透明或缺圖邊才補出血。
   - 照片缺圖邊改用裁切範圍縮放後的模糊背景補色，不再鏡射、複製或固定延展手部／衣服紋理。
   - 模糊背景只寫入裁切線外側 2mm；裁切線內的成品構圖與像素完全不變。
   - 裁切線外約 0.12mm 內保留極窄的原始邊界漸變，避免清晰成品與模糊出血形成硬接縫。
   - 圓形／橢圓形照片先檢查外側 2mm；原圖已完整覆蓋時直接保留，避免手部與衣服被再次混合成重影。
   - 圓形／橢圓形確實缺圖時，改從裁切線內約 0.25mm 固定取樣，避開透明抗鋸齒並不再重複整段內側 1mm。
   - 矩形穩定背景降低原始紋理比例，以局部中位色平順延展；人物輪廓仍保留較高的邊界比例。
   - 矩形照片缺圖邊固定取裁切線內約 0.12mm 的邊界像素向外延展，不再反射內側 1mm。
   - 延展結果混合少量局部中位色，保留邊界清晰度並降低條紋；手臂、袖口與手錶不會在出血區重複一次。
   - 矩形照片先逐邊檢查裁切線外 2mm；原圖已完整覆蓋的邊直接保留，不做二次鏡射。
   - 只有透明、空白或缺少照片紋理的邊才由內側 1mm 補出，避免手臂、手錶與衣服在接縫處折返。
   - 矩形照片圓角若需補圖，以局部穩定色為主、降低鏡射比例，避免角落形成漩渦。
   - 圓形／橢圓形先估算圖像邊界穿越裁切線的方向，再沿原方向續接，避免手部輪廓從圓心放射或反向折回。
   - 取消 v7.9.44.2 的加寬羽化，回到 v7.9.44 原本的清晰度。
   - 矩形直邊只沿法線向內取樣，不跨越白底／彩色底分界；四個圓角仍保留平滑取樣。
   - 矩形沿上、下、左、右與圓角的外法線取樣，不再使用畫布中心放射，避免把框線拖進相鄰邊。
   - 圓形與其他形狀維持輪廓方向取樣，但降低照片鏡射比例並加強最外圈平滑。
   - 白底、灰底、漸層等穩定背景採局部 RGB 中位數延伸，避免複製文字、框線與白色細線。
   - 手、衣服、頭髮等複雜照片邊緣，以中位數為主，只混合最多 12% 鏡射紋理。
   - 圓形與其他輪廓取樣涵蓋裁切線方向左右約 0.25mm，降低色塊交界的鋸齒與接縫。
   - 只改裁切線外側 2mm 出血區，不修改裁切線內的成品內容。
   - 預設不套用任何補圖，維持客戶上傳圖片的原始狀態。
   - 套用時機在印刷內容繪製完成後、輔助線繪製前，避免把紅線/綠線/灰線鏡射進印刷檔。
   - 只在正式印刷檔輸出時執行，預覽與切割檔不套用。 */
function addMirrorBleedShapePath(ctx,shapeValue,cx,cy,w,h,cm2px){
  if(shapeValue==='custom'&&lunyCustomAddPath(ctx,w,h,cm2px))return;
  const s=shapeValue;
  const rpx=0.1*cm2px;
  if(s==='circle'){
    ctx.arc(cx,cy,Math.min(w,h)/2,0,Math.PI*2);
  }else if(s==='roundrect'){
    roundedRectPath(ctx,cx-w/2,cy-h/2,w,h,rpx);ctx.closePath();
  }else if(s==='ellipse'){
    ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);
  }else if(s==='arch'){
    archPath(ctx,cx-w/2,cy-h/2,w,h,cm2px);ctx.closePath();
  }else{
    roundedRectPath(ctx,cx-w/2,cy-h/2,w,h,rpx);ctx.closePath();
  }
}
function makeMirrorBleedRingMask(W,H,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,cm2px){
  const m=document.createElement('canvas');m.width=W;m.height=H;
  const mctx=m.getContext('2d');
  const s=MIRROR_SOURCE_CM*cm2px;
  const targetW=Math.max(1,cutW-2*s), targetH=Math.max(1,cutH-2*s);
  mctx.fillStyle='#000';
  mctx.beginPath();addMirrorBleedShapePath(mctx,shapeValue,cx,cy,bleedW,bleedH,cm2px);mctx.fill();
  mctx.globalCompositeOperation='destination-out';
  mctx.beginPath();addMirrorBleedShapePath(mctx,shapeValue,cx,cy,targetW,targetH,cm2px);mctx.fill();
  return mctx.getImageData(0,0,W,H).data;
}
function sampleMirrorSourcePoint(shapeValue,x,y,cx,cy,cutW,cutH,b,cm2px){
  const s=shapeValue==='custom'?'roundrect':shapeValue;
  const band=Math.max(1,MIRROR_SOURCE_CM*cm2px);
  const dx=x-cx,dy=y-cy;
  function reflectDist(extra,width){
    const period=width*2;
    let m=((extra%period)+period)%period;
    if(m>width)m=period-m;
    return m;
  }
  if(s==='circle'){
    const r=Math.min(cutW,cutH)/2;
    const sourceOuter=r-band;
    const d=Math.hypot(dx,dy);
    if(!d||d<=sourceOuter)return null;
    const m=reflectDist(d-sourceOuter,band);
    const srcR=sourceOuter-m;
    return{x:cx+dx/d*srcR,y:cy+dy/d*srcR};
  }
  if(s==='ellipse'){
    const rx=cutW/2,ry=cutH/2;
    const rxOuter=Math.max(1,rx-band), ryOuter=Math.max(1,ry-band);
    const rxInner=Math.max(1,rx-2*band), ryInner=Math.max(1,ry-2*band);
    const len=Math.hypot(dx,dy);
    if(!len)return null;
    const ux=dx/len, uy=dy/len;
    const outDen=(ux*ux)/(rxOuter*rxOuter)+(uy*uy)/(ryOuter*ryOuter);
    const inDen=(ux*ux)/(rxInner*rxInner)+(uy*uy)/(ryInner*ryInner);
    const dOuter=1/Math.sqrt(Math.max(1e-9,outDen));
    if(len<=dOuter)return null;
    const dInner=1/Math.sqrt(Math.max(1e-9,inDen));
    const bandDist=Math.max(0.001,dOuter-dInner);
    const m=reflectDist(len-dOuter,bandDist);
    const srcD=dOuter-m;
    return{x:cx+ux*srcD,y:cy+uy*srcD};
  }
  const left=cx-cutW/2,right=cx+cutW/2,top=cy-cutH/2,bottom=cy+cutH/2;
  const outerLeft=left+band, outerRight=right-band, outerTop=top+band, outerBottom=bottom-band;
  let sx=x,sy=y;
  if(x<outerLeft){sx=outerLeft+reflectDist(outerLeft-x,band);}else if(x>outerRight){sx=outerRight-reflectDist(x-outerRight,band);}
  if(y<outerTop){sy=outerTop+reflectDist(outerTop-y,band);}else if(y>outerBottom){sy=outerBottom-reflectDist(y-outerBottom,band);}
  sx=Math.max(left+band,Math.min(right-band,sx));
  sy=Math.max(top+band,Math.min(bottom-band,sy));
  if(x===sx && y===sy)return null;
  return{x:sx,y:sy};
}
function bilinearSampleRGBA(data,W,H,x,y){
  x=Math.max(0,Math.min(W-1,x));y=Math.max(0,Math.min(H-1,y));
  const x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(W-1,x0+1),y1=Math.min(H-1,y0+1);
  const tx=x-x0,ty=y-y0;
  const i00=(y0*W+x0)*4,i10=(y0*W+x1)*4,i01=(y1*W+x0)*4,i11=(y1*W+x1)*4;
  const out=[0,0,0,0];
  for(let c=0;c<4;c++){
    const a=data[i00+c]*(1-tx)+data[i10+c]*tx;
    const b=data[i01+c]*(1-tx)+data[i11+c]*tx;
    out[c]=Math.round(a*(1-ty)+b*ty);
  }
  return out;
}
function applyFastMirrorBleedFromCutLine(ctx,canvas,cm2px,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,b){
  const W=canvas.width,H=canvas.height;
  const copy=document.createElement('canvas');copy.width=W;copy.height=H;copy.getContext('2d').drawImage(canvas,0,0);
  ctx.save();
  ctx.beginPath();addMirrorBleedShapePath(ctx,shapeValue,cx,cy,bleedW,bleedH,cm2px);ctx.clip();
  ctx.save();ctx.translate(0,2*b);ctx.scale(1,-1);ctx.drawImage(copy,0,b,W,b,0,b,W,b);ctx.restore();
  ctx.save();ctx.translate(0,2*(H-b));ctx.scale(1,-1);ctx.drawImage(copy,0,H-2*b,W,b,0,H-2*b,W,b);ctx.restore();
  ctx.save();ctx.translate(2*b,0);ctx.scale(-1,1);ctx.drawImage(copy,b,0,b,H,b,0,b,H);ctx.restore();
  ctx.save();ctx.translate(2*(W-b),0);ctx.scale(-1,1);ctx.drawImage(copy,W-2*b,0,b,H,W-2*b,0,b,H);ctx.restore();
  ctx.restore();
  ctx.save();ctx.beginPath();addMirrorBleedShapePath(ctx,shapeValue,cx,cy,cutW,cutH,cm2px);ctx.clip();ctx.drawImage(copy,0,0);ctx.restore();
}
function isMirrorBleedEdgeMode(){
  // v7.9.34：前端預覽不再提供或執行「圖滿版」。
  // 自動延伸只在產生印刷檔時，由 drawAll 的 autoBleedForPrint 參數強制執行。
  return false;
}
function applyLegacyMirrorBleedFromCutLine(ctx,canvas,cm2px,forceForPrint){
  // v7.9.34：只在印刷檔輸出時自動補出血；預覽與切割檔維持客戶原始畫面。
  if(!forceForPrint)return;
  if(!canvas||!ctx)return;
  const W=canvas.width||0,H=canvas.height||0;
  if(W<20||H<20)return;

  const b=BLEED_CM*cm2px;
  const band=Math.max(1,MIRROR_SOURCE_CM*cm2px); // 裁切線往內單邊 1mm
  const cx=W/2,cy=H/2;
  const cutW=W-2*b,cutH=H-2*b;
  const sourceInnerW=Math.max(1,cutW-2*band);
  const sourceInnerH=Math.max(1,cutH-2*band);
  const bleedW=cutW+2*b,bleedH=cutH+2*b;
  const shapeValue=shape.value;

  const copy=document.createElement('canvas');
  copy.width=W;copy.height=H;
  copy.getContext('2d').drawImage(canvas,0,0);

  // 只擷取「裁切線內側 1mm」這一圈作為延伸素材。
  const bandCanvas=document.createElement('canvas');
  bandCanvas.width=W;bandCanvas.height=H;
  const bctx=bandCanvas.getContext('2d');
  bctx.drawImage(copy,0,0);
  bctx.globalCompositeOperation='destination-in';
  bctx.beginPath();
  addMirrorBleedShapePath(bctx,shapeValue,cx,cy,cutW,cutH,cm2px);
  bctx.fill();
  bctx.globalCompositeOperation='destination-out';
  bctx.beginPath();
  addMirrorBleedShapePath(bctx,shapeValue,cx,cy,sourceInnerW,sourceInnerH,cm2px);
  bctx.fill();
  bctx.globalCompositeOperation='source-over';

  // 只填補裁切線外至出血線，不改動裁切線內的原始設計。
  ctx.save();
  ctx.beginPath();
  addMirrorBleedShapePath(ctx,shapeValue,cx,cy,bleedW,bleedH,cm2px);
  addMirrorBleedShapePath(ctx,shapeValue,cx,cy,cutW,cutH,cm2px);
  ctx.clip('evenodd');

  // 沿用原「圖滿版」的低模糊紋理延伸方式，避免形成純色框。
  const maxScaleX=bleedW/Math.max(1,cutW);
  const maxScaleY=bleedH/Math.max(1,cutH);
  const maxScale=Math.max(1,Math.max(maxScaleX,maxScaleY));
  const layerCount=14;
  const textureBlur=Math.max(0.8,Math.min(2.2,band*0.08));

  for(let i=0;i<layerCount;i++){
    const t=layerCount<=1?1:i/(layerCount-1);
    const s=1+(maxScale-1)*t;
    ctx.save();
    ctx.globalAlpha=0.94;
    ctx.filter=t<0.72?'none':`blur(${(textureBlur*(t-0.72)/0.28).toFixed(2)}px)`;
    ctx.translate(cx,cy);
    ctx.scale(s,s);
    ctx.drawImage(bandCanvas,-cx,-cy,W,H);
    ctx.restore();
  }

  ctx.save();
  ctx.globalAlpha=0.18;
  ctx.filter=`blur(${(textureBlur*1.15).toFixed(2)}px)`;
  ctx.translate(cx,cy);
  ctx.scale(maxScale,maxScale);
  ctx.drawImage(bandCanvas,-cx,-cy,W,H);
  ctx.restore();
  ctx.restore();

  // 裁切線內完整還原，確保自動出血不改到成品內容。
  ctx.save();
  ctx.beginPath();
  addMirrorBleedShapePath(ctx,shapeValue,cx,cy,cutW,cutH,cm2px);
  ctx.clip();
  ctx.drawImage(copy,0,0);
  ctx.restore();
}

const LUNY_MIRROR_MASK_MAX_SIDE=1280;
const LUNY_MIRROR_WHITE_THRESHOLD=245;
function lunyMirrorPixelIsWhite(data,index){
  return data[index+3]<24||(
    data[index]>=LUNY_MIRROR_WHITE_THRESHOLD&&
    data[index+1]>=LUNY_MIRROR_WHITE_THRESHOLD&&
    data[index+2]>=LUNY_MIRROR_WHITE_THRESHOLD
  );
}
function lunyMirrorRgbaIsWhite(rgba){
  return !rgba||rgba[3]<24||(
    rgba[0]>=LUNY_MIRROR_WHITE_THRESHOLD&&
    rgba[1]>=LUNY_MIRROR_WHITE_THRESHOLD&&
    rgba[2]>=LUNY_MIRROR_WHITE_THRESHOLD
  );
}
function lunyMirrorCreateShapeMask(W,H,shapeValue,cx,cy,w,h,cm2px,scale){
  const mask=document.createElement('canvas');
  mask.width=Math.max(8,Math.round(W*scale));
  mask.height=Math.max(8,Math.round(H*scale));
  const mctx=mask.getContext('2d',{willReadFrequently:true});
  mctx.fillStyle='#000000';
  mctx.beginPath();
  addMirrorBleedShapePath(mctx,shapeValue,cx*scale,cy*scale,w*scale,h*scale,cm2px*scale);
  mctx.fill();
  return{
    width:mask.width,height:mask.height,scale,
    data:mctx.getImageData(0,0,mask.width,mask.height).data
  };
}
function lunyMirrorMaskContains(mask,x,y){
  const mx=Math.max(0,Math.min(mask.width-1,Math.round(x*mask.scale)));
  const my=Math.max(0,Math.min(mask.height-1,Math.round(y*mask.scale)));
  return mask.data[(my*mask.width+mx)*4+3]>=24;
}
function lunyMirrorPointInStandardShape(shapeValue,x,y,w,h,cm2px){
  const halfW=Math.max(0.5,w/2),halfH=Math.max(0.5,h/2);
  if(shapeValue==='circle'){
    const radius=Math.min(halfW,halfH);
    return x*x+y*y<=radius*radius;
  }
  if(shapeValue==='ellipse'){
    const nx=x/halfW,ny=y/halfH;
    return nx*nx+ny*ny<=1;
  }
  if(shapeValue==='arch'){
    const capRadius=Math.max(0.5,Math.min(halfW,h));
    const top=-halfH,bottom=halfH,capY=top+capRadius;
    if(x<-halfW||x>halfW||y<top||y>bottom)return false;
    if(y>=capY)return true;
    const dy=y-capY;
    return x*x+dy*dy<=capRadius*capRadius;
  }
  const corner=Math.min(0.1*cm2px,halfW,halfH);
  const qx=Math.abs(x)-(halfW-corner),qy=Math.abs(y)-(halfH-corner);
  const outside=Math.sqrt(Math.max(qx,0)*Math.max(qx,0)+Math.max(qy,0)*Math.max(qy,0));
  return outside+Math.min(Math.max(qx,qy),0)<=corner;
}
function lunyMirrorStandardRadius(shapeValue,ux,uy,w,h,cm2px){
  if(shapeValue==='circle')return Math.min(w,h)/2;
  if(shapeValue==='ellipse'){
    const rx=Math.max(0.5,w/2),ry=Math.max(0.5,h/2);
    return 1/Math.sqrt((ux*ux)/(rx*rx)+(uy*uy)/(ry*ry));
  }
  let low=0,high=Math.sqrt(w*w+h*h);
  for(let i=0;i<18;i++){
    const middle=(low+high)/2;
    if(lunyMirrorPointInStandardShape(shapeValue,ux*middle,uy*middle,w,h,cm2px))low=middle;
    else high=middle;
  }
  return low;
}
function lunyMirrorFindOuterRadius(mask,cx,cy,ux,uy,maxRadius){
  const step=0.7/Math.max(0.0001,mask.scale);
  // 從畫布外側往內找第一個形狀像素；刀線通常靠近外框，可大幅減少高解析輸出的掃描量。
  for(let radius=maxRadius;radius>=0;radius-=step){
    if(lunyMirrorMaskContains(mask,cx+ux*radius,cy+uy*radius))return radius;
  }
  return -1;
}
function lunyMirrorReflectDistance(distance,band){
  const width=Math.max(1,band),period=width*2;
  let value=((distance%period)+period)%period;
  if(value>width)value=period-value;
  return value;
}
function lunyMirrorMedian(values){
  if(!values||!values.length)return 0;
  const sorted=values.slice().sort((a,b)=>a-b);
  const middle=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[middle]:(sorted[middle-1]+sorted[middle])/2;
}
function lunyMirrorAnalyzeEdgePatch(sourceData,W,H,cx,cy,profiles,index,band,cm2px){
  const cutRadius=profiles.colorRadius[index];
  const tangentPx=Math.max(1,0.025*cm2px); // 裁切線方向左右各約 0.25mm
  const tangentSpan=Math.max(1,Math.round(
    tangentPx/Math.max(1,cutRadius)/(Math.PI*2)*profiles.count
  ));
  const tangentSteps=[-1,-0.5,0,0.5,1];
  const depthSteps=[0.10,0.20,0.32,0.45,0.58,0.72,0.86,1.00];
  const samples=[];

  for(const tangent of tangentSteps){
    const sampleIndex=(index+Math.round(tangent*tangentSpan)+profiles.count)%profiles.count;
    if(profiles.valid[sampleIndex]!==1)continue;
    const angle=-Math.PI+Math.PI*2*sampleIndex/profiles.count;
    const ux=Math.cos(angle),uy=Math.sin(angle);
    const sampleCutRadius=profiles.colorRadius[sampleIndex];
    for(const depth of depthSteps){
      const radius=Math.max(0,sampleCutRadius-depth*band);
      const rgba=bilinearSampleRGBA(sourceData,W,H,cx+ux*radius,cy+uy*radius);
      if(rgba[3]>=24)samples.push(rgba);
    }
  }
  if(!samples.length){
    const angle=-Math.PI+Math.PI*2*index/profiles.count;
    const ux=Math.cos(angle),uy=Math.sin(angle);
    const rgba=bilinearSampleRGBA(
      sourceData,W,H,
      cx+ux*Math.max(0,cutRadius-Math.max(0.75,band*0.2)),
      cy+uy*Math.max(0,cutRadius-Math.max(0.75,band*0.2))
    );
    return{r:rgba[0],g:rgba[1],b:rgba[2],textureWeight:0};
  }

  const r=lunyMirrorMedian(samples.map(v=>v[0]));
  const g=lunyMirrorMedian(samples.map(v=>v[1]));
  const b=lunyMirrorMedian(samples.map(v=>v[2]));
  const closeThresholdSq=42*42;
  let closeCount=0;
  for(const rgba of samples){
    const dr=rgba[0]-r,dg=rgba[1]-g,db=rgba[2]-b;
    if(dr*dr+dg*dg+db*db<=closeThresholdSq)closeCount++;
  }
  const dominantRatio=closeCount/samples.length;
  let textureWeight=0;
  if(dominantRatio<0.62){
    textureWeight=Math.max(0.04,Math.min(0.12,(0.62-dominantRatio)/0.42*0.12));
  }
  return{r,g,b,textureWeight};
}
function lunyMirrorEstimateDirectionalSlope(sourceData,W,H,cx,cy,profiles,index,band){
  const angle=-Math.PI+Math.PI*2*index/profiles.count;
  const nx=Math.cos(angle),ny=Math.sin(angle),tx=-ny,ty=nx;
  const cutRadius=profiles.colorRadius[index];
  const nearDepth=Math.max(0.75,band*0.18);
  const deepDepth=Math.max(nearDepth+0.75,band*0.82);
  const tangentStep=Math.max(1,band*0.14);
  const nearRadius=Math.max(0,cutRadius-nearDepth);
  const deepRadius=Math.max(0,cutRadius-deepDepth);
  const near=bilinearSampleRGBA(sourceData,W,H,cx+nx*nearRadius,cy+ny*nearRadius);
  const deep=bilinearSampleRGBA(sourceData,W,H,cx+nx*deepRadius,cy+ny*deepRadius);
  const left=bilinearSampleRGBA(
    sourceData,W,H,cx+nx*nearRadius-tx*tangentStep,cy+ny*nearRadius-ty*tangentStep
  );
  const right=bilinearSampleRGBA(
    sourceData,W,H,cx+nx*nearRadius+tx*tangentStep,cy+ny*nearRadius+ty*tangentStep
  );
  const radialStep=Math.max(0.75,deepDepth-nearDepth);
  const tangentDenominator=Math.max(1,2*tangentStep);
  const gNr=(near[0]-deep[0])/radialStep;
  const gNg=(near[1]-deep[1])/radialStep;
  const gNb=(near[2]-deep[2])/radialStep;
  const gTr=(right[0]-left[0])/tangentDenominator;
  const gTg=(right[1]-left[1])/tangentDenominator;
  const gTb=(right[2]-left[2])/tangentDenominator;
  const tangentContrast=Math.hypot(right[0]-left[0],right[1]-left[1],right[2]-left[2]);
  const radialContrast=Math.hypot(near[0]-deep[0],near[1]-deep[1],near[2]-deep[2]);
  const denominator=gTr*gTr+gTg*gTg+gTb*gTb;
  if(tangentContrast<12||radialContrast<5||denominator<0.12)return 0;
  let slope=-(gNr*gTr+gNg*gTg+gNb*gTb)/denominator;
  const confidence=Math.max(0,Math.min(1,(tangentContrast-12)/42))
    *Math.max(0,Math.min(1,radialContrast/28));
  slope*=confidence*1.20;
  return Math.max(-1.35,Math.min(1.35,slope));
}
function lunyMirrorBuildProfiles(sourceData,W,H,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,cm2px,band){
  const useShapeMask=shapeValue==='custom';
  const maskScale=Math.min(1,LUNY_MIRROR_MASK_MAX_SIDE/Math.max(W,H));
  const cutMask=useShapeMask?lunyMirrorCreateShapeMask(W,H,shapeValue,cx,cy,cutW,cutH,cm2px,maskScale):null;
  const bleedMask=useShapeMask?lunyMirrorCreateShapeMask(W,H,shapeValue,cx,cy,bleedW,bleedH,cm2px,maskScale):null;
  const count=Math.max(720,Math.min(8192,Math.ceil(Math.PI*Math.max(cutW,cutH))));
  const colorRadius=new Float32Array(count);
  const bleedRadius=new Float32Array(count);
  const edgeR=new Float32Array(count);
  const edgeG=new Float32Array(count);
  const edgeB=new Float32Array(count);
  const smoothEdgeR=new Float32Array(count);
  const smoothEdgeG=new Float32Array(count);
  const smoothEdgeB=new Float32Array(count);
  const textureWeight=new Float32Array(count);
  const rawDirectionalSlope=new Float32Array(count);
  const directionalSlope=new Float32Array(count);
  const valid=new Uint8Array(count);
  const maxRadius=Math.sqrt(W*W+H*H)*0.55;
  let minColorRadius=Infinity,maxBleedRadius=0;

  for(let i=0;i<count;i++){
    const angle=-Math.PI+Math.PI*2*i/count;
    const ux=Math.cos(angle),uy=Math.sin(angle);
    const cutRadius=useShapeMask
      ?lunyMirrorFindOuterRadius(cutMask,cx,cy,ux,uy,maxRadius)
      :lunyMirrorStandardRadius(shapeValue,ux,uy,cutW,cutH,cm2px);
    const outerRadius=useShapeMask
      ?lunyMirrorFindOuterRadius(bleedMask,cx,cy,ux,uy,maxRadius)
      :lunyMirrorStandardRadius(shapeValue,ux,uy,bleedW,bleedH,cm2px);
    if(cutRadius<1||outerRadius<=cutRadius)continue;

    // v7.9.42：取樣起點固定在裁切線，不再略過白色像素或搜尋有色邊界。
    colorRadius[i]=cutRadius;
    bleedRadius[i]=outerRadius;
    valid[i]=1;
    if(cutRadius<minColorRadius)minColorRadius=cutRadius;
    if(outerRadius>maxBleedRadius)maxBleedRadius=outerRadius;
  }
  const profileCore={count,colorRadius,valid};
  for(let i=0;i<count;i++){
    if(valid[i]!==1)continue;
    const edge=lunyMirrorAnalyzeEdgePatch(sourceData,W,H,cx,cy,profileCore,i,band,cm2px);
    edgeR[i]=edge.r;edgeG[i]=edge.g;edgeB[i]=edge.b;textureWeight[i]=edge.textureWeight;
    if(shapeValue==='circle'||shapeValue==='ellipse'){
      rawDirectionalSlope[i]=lunyMirrorEstimateDirectionalSlope(
        sourceData,W,H,cx,cy,profileCore,i,band
      );
    }
  }
  const profilesPerPx=count/Math.max(1,Math.PI*Math.max(cutW,cutH));
  if(shapeValue==='circle'||shapeValue==='ellipse'){
    // 邊界方向不能只作用在單一輪廓像素，否則相鄰區域會被拉出細縫。
    // 將偵測到的方向向左右約 1.2mm 平順傳遞，使手部與衣服整塊一起續接。
    const directionSpan=Math.max(2,Math.round(0.12*cm2px*profilesPerPx));
    const expandedSlope=new Float32Array(count);
    for(let i=0;i<count;i++){
      if(valid[i]!==1)continue;
      let bestValue=0,bestScore=0;
      for(let offset=-directionSpan;offset<=directionSpan;offset++){
        const sampleIndex=(i+offset+count)%count;
        if(valid[sampleIndex]!==1)continue;
        const decay=1-Math.abs(offset)/(directionSpan+1);
        const score=Math.abs(rawDirectionalSlope[sampleIndex])*decay;
        if(score>bestScore){
          bestScore=score;
          bestValue=rawDirectionalSlope[sampleIndex]*decay;
        }
      }
      expandedSlope[i]=bestValue;
    }
    const directionSmoothSpan=Math.max(1,Math.round(0.025*cm2px*profilesPerPx));
    for(let i=0;i<count;i++){
      if(valid[i]!==1)continue;
      let total=0,totalWeight=0;
      for(let offset=-directionSmoothSpan;offset<=directionSmoothSpan;offset++){
        const sampleIndex=(i+offset+count)%count;
        if(valid[sampleIndex]!==1)continue;
        const weight=1-Math.abs(offset)/(directionSmoothSpan+1);
        total+=expandedSlope[sampleIndex]*weight;
        totalWeight+=weight;
      }
      directionalSlope[i]=totalWeight?total/totalWeight:expandedSlope[i];
    }
  }
  // 最外圈需要比裁切線附近更平滑：維持 v7.9.44 原本的局部加權範圍。
  const smoothSpan=Math.max(2,Math.round(0.12*cm2px*profilesPerPx));
  for(let i=0;i<count;i++){
    if(valid[i]!==1)continue;
    let rr=0,gg=0,bb=0,totalWeight=0;
    for(let offset=-smoothSpan;offset<=smoothSpan;offset++){
      const sampleIndex=(i+offset+count)%count;
      if(valid[sampleIndex]!==1)continue;
      const weight=1-Math.abs(offset)/(smoothSpan+1);
      rr+=edgeR[sampleIndex]*weight;
      gg+=edgeG[sampleIndex]*weight;
      bb+=edgeB[sampleIndex]*weight;
      totalWeight+=weight;
    }
    smoothEdgeR[i]=totalWeight?rr/totalWeight:edgeR[i];
    smoothEdgeG[i]=totalWeight?gg/totalWeight:edgeG[i];
    smoothEdgeB[i]=totalWeight?bb/totalWeight:edgeB[i];
  }
  return{
    count,colorRadius,bleedRadius,
    edgeR,edgeG,edgeB,smoothEdgeR,smoothEdgeG,smoothEdgeB,textureWeight,directionalSlope,
    valid,bleedMask,minColorRadius,maxBleedRadius
  };
}
function lunyMirrorInterpolateProfile(profiles,position){
  const count=profiles.count;
  position=((position%count)+count)%count;
  const first=Math.floor(position),second=(first+1)%count,t=position-first;
  const firstValid=profiles.valid[first]===1,secondValid=profiles.valid[second]===1;
  if(!firstValid&&!secondValid)return null;
  const sample=(array)=>{
    if(!firstValid)return array[second];
    if(!secondValid)return array[first];
    return array[first]*(1-t)+array[second]*t;
  };
  return{
    colorRadius:sample(profiles.colorRadius),
    outerRadius:sample(profiles.bleedRadius),
    edgeR:sample(profiles.edgeR),edgeG:sample(profiles.edgeG),edgeB:sample(profiles.edgeB),
    smoothEdgeR:sample(profiles.smoothEdgeR),
    smoothEdgeG:sample(profiles.smoothEdgeG),
    smoothEdgeB:sample(profiles.smoothEdgeB),
    textureWeight:sample(profiles.textureWeight),
    directionalSlope:sample(profiles.directionalSlope)
  };
}
function lunyMirrorRoundedRectSdf(x,y,halfW,halfH,corner){
  const qx=Math.abs(x)-(halfW-corner),qy=Math.abs(y)-(halfH-corner);
  return Math.sqrt(Math.max(qx,0)*Math.max(qx,0)+Math.max(qy,0)*Math.max(qy,0))
    +Math.min(Math.max(qx,qy),0)-corner;
}
function lunyMirrorAnalyzeNormalPatch(sourceData,W,H,qx,qy,nx,ny,band,cm2px,photoMode){
  const tx=-ny,ty=nx;
  // 直邊僅沿法線向內取 1mm，避免白底／彩色底的銳利分界被跨區混色；
  // 真正的四個圓角仍保留 v7.9.44 平滑取樣，以免角標線形成三角形延伸。
  const isCornerNormal=Math.abs(nx)>0.01&&Math.abs(ny)>0.01;
  const tangentSteps=isCornerNormal
    ?[-0.50,-0.25,0,0.25,0.50]
    :(photoMode?[-0.80,-0.60,-0.40,-0.20,0,0.20,0.40,0.60,0.80]:[0]);
  const depthSteps=[0.10,0.20,0.32,0.45,0.58,0.72,0.86,1.00];
  const samples=[];
  for(const tangentMm of tangentSteps){
    const tangentPx=tangentMm/10*cm2px;
    for(const depth of depthSteps){
      const depthPx=depth*band;
      const rgba=bilinearSampleRGBA(
        sourceData,W,H,
        qx-nx*depthPx+tx*tangentPx,
        qy-ny*depthPx+ty*tangentPx
      );
      if(rgba[3]>=24)samples.push(rgba);
    }
  }
  if(!samples.length)return{r:255,g:255,b:255,textureWeight:0};
  const r=lunyMirrorMedian(samples.map(v=>v[0]));
  const g=lunyMirrorMedian(samples.map(v=>v[1]));
  const b=lunyMirrorMedian(samples.map(v=>v[2]));
  const closeThresholdSq=42*42;
  let closeCount=0;
  for(const rgba of samples){
    const dr=rgba[0]-r,dg=rgba[1]-g,db=rgba[2]-b;
    if(dr*dr+dg*dg+db*db<=closeThresholdSq)closeCount++;
  }
  const dominantRatio=closeCount/samples.length;
  let textureWeight=0;
  if(dominantRatio<0.62){
    textureWeight=Math.max(0.03,Math.min(0.08,(0.62-dominantRatio)/0.42*0.08));
  }
  return{r,g,b,textureWeight};
}
function lunyMirrorLooksPhotographic(sourceData,W,H,cx,cy,cutW,cutH){
  const columns=24,rows=24;
  const left=Math.max(1,cx-cutW*0.46),right=Math.min(W-2,cx+cutW*0.46);
  const top=Math.max(1,cy-cutH*0.46),bottom=Math.min(H-2,cy+cutH*0.46);
  const bins=new Set();
  let valid=0,nonWhite=0,textured=0;
  for(let row=0;row<rows;row++){
    const y=top+(bottom-top)*(row+0.5)/rows;
    for(let column=0;column<columns;column++){
      const x=left+(right-left)*(column+0.5)/columns;
      const center=bilinearSampleRGBA(sourceData,W,H,x,y);
      if(center[3]<24)continue;
      valid++;
      if(center[0]<244||center[1]<244||center[2]<244)nonWhite++;
      bins.add((center[0]>>5)+'|'+(center[1]>>5)+'|'+(center[2]>>5));
      const rightPixel=bilinearSampleRGBA(sourceData,W,H,x+2,y);
      const bottomPixel=bilinearSampleRGBA(sourceData,W,H,x,y+2);
      const localDifference=Math.max(
        Math.hypot(center[0]-rightPixel[0],center[1]-rightPixel[1],center[2]-rightPixel[2]),
        Math.hypot(center[0]-bottomPixel[0],center[1]-bottomPixel[1],center[2]-bottomPixel[2])
      );
      if(localDifference>=5)textured++;
    }
  }
  if(valid<columns*rows*0.6)return false;
  const nonWhiteRatio=nonWhite/valid,texturedRatio=textured/valid;
  return nonWhiteRatio>=0.55&&bins.size>=28&&texturedRatio>=0.12;
}
function lunyMirrorPhotoShapeBleedCovered(sourceData,W,H,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,cm2px){
  if(shapeValue!=='circle'&&shapeValue!=='ellipse')return false;
  const count=192;
  const depthRatios=[0.18,0.48,0.78,0.96];
  const bins=new Set();
  let total=0,opaque=0,nonWhite=0,textured=0;
  for(let index=0;index<count;index++){
    const angle=Math.PI*2*(index+0.5)/count;
    const ux=Math.cos(angle),uy=Math.sin(angle),tx=-uy,ty=ux;
    const cutRadius=lunyMirrorStandardRadius(shapeValue,ux,uy,cutW,cutH,cm2px);
    const outerRadius=lunyMirrorStandardRadius(shapeValue,ux,uy,bleedW,bleedH,cm2px);
    if(cutRadius<1||outerRadius<=cutRadius)continue;
    for(const depthRatio of depthRatios){
      const radius=cutRadius+(outerRadius-cutRadius)*depthRatio;
      const x=cx+ux*radius,y=cy+uy*radius;
      total++;
      const center=bilinearSampleRGBA(sourceData,W,H,x,y);
      if(center[3]<220)continue;
      opaque++;
      if(center[0]<246||center[1]<246||center[2]<246)nonWhite++;
      bins.add((center[0]>>5)+'|'+(center[1]>>5)+'|'+(center[2]>>5));
      const neighbor=bilinearSampleRGBA(sourceData,W,H,x+tx*2,y+ty*2);
      if(neighbor[3]>=220&&Math.hypot(
        center[0]-neighbor[0],center[1]-neighbor[1],center[2]-neighbor[2]
      )>=4)textured++;
    }
  }
  if(!total||!opaque)return false;
  return opaque/total>=0.90
    &&nonWhite/opaque>=0.45
    &&bins.size>=12
    &&textured/opaque>=0.03;
}
function lunyMirrorCreateBlurredPhotoFill(canvas,cx,cy,cutW,cutH,bleedW,bleedH,cm2px,shapeValue){
  const W=canvas.width,H=canvas.height;
  const blurPx=Math.max(2,0.035*cm2px); // 約 0.35mm，只作用於外側出血背景
  const sourceX=cx-cutW/2,sourceY=cy-cutH/2;
  if(shapeValue==='roundrect'){
    // 先以裁切線同位置的最外像素向外鋪滿，再整體柔化；
    // 手臂與背景在切線上的高度不會因縮放而錯位。
    const padded=document.createElement('canvas');
    padded.width=W;padded.height=H;
    const paddedCtx=padded.getContext('2d');
    if(!paddedCtx)return null;
    const rightX=sourceX+cutW,bottomY=sourceY+cutH;
    const leftWidth=Math.max(0,sourceX),rightWidth=Math.max(0,W-rightX);
    const topHeight=Math.max(0,sourceY),bottomHeight=Math.max(0,H-bottomY);
    paddedCtx.drawImage(canvas,sourceX,sourceY,cutW,cutH,sourceX,sourceY,cutW,cutH);
    if(leftWidth>0)paddedCtx.drawImage(canvas,sourceX,sourceY,1,cutH,0,sourceY,leftWidth,cutH);
    if(rightWidth>0)paddedCtx.drawImage(canvas,rightX-1,sourceY,1,cutH,rightX,sourceY,rightWidth,cutH);
    if(topHeight>0)paddedCtx.drawImage(canvas,sourceX,sourceY,cutW,1,sourceX,0,cutW,topHeight);
    if(bottomHeight>0)paddedCtx.drawImage(canvas,sourceX,bottomY-1,cutW,1,sourceX,bottomY,cutW,bottomHeight);
    if(leftWidth>0&&topHeight>0)paddedCtx.drawImage(canvas,sourceX,sourceY,1,1,0,0,leftWidth,topHeight);
    if(rightWidth>0&&topHeight>0)paddedCtx.drawImage(canvas,rightX-1,sourceY,1,1,rightX,0,rightWidth,topHeight);
    if(leftWidth>0&&bottomHeight>0)paddedCtx.drawImage(canvas,sourceX,bottomY-1,1,1,0,bottomY,leftWidth,bottomHeight);
    if(rightWidth>0&&bottomHeight>0)paddedCtx.drawImage(canvas,rightX-1,bottomY-1,1,1,rightX,bottomY,rightWidth,bottomHeight);

    const margin=Math.ceil(blurPx*2);
    const blurred=document.createElement('canvas');
    blurred.width=W+margin*2;blurred.height=H+margin*2;
    const blurredCtx=blurred.getContext('2d');
    if(!blurredCtx)return null;
    blurredCtx.filter=`blur(${blurPx}px)`;
    blurredCtx.drawImage(padded,margin,margin);
    try{return blurredCtx.getImageData(margin,margin,W,H).data;}catch(e){return null;}
  }

  const blurred=document.createElement('canvas');
  blurred.width=W;blurred.height=H;
  const blurredCtx=blurred.getContext('2d');
  if(!blurredCtx)return null;
  // 目的範圍略大於出血框，避免模糊濾鏡在畫布外緣混入透明像素。
  const destinationX=cx-bleedW/2-blurPx;
  const destinationY=cy-bleedH/2-blurPx;
  const destinationW=bleedW+2*blurPx;
  const destinationH=bleedH+2*blurPx;
  blurredCtx.save();
  if(typeof blurredCtx.filter==='string'){
    blurredCtx.filter=`blur(${blurPx}px)`;
    blurredCtx.drawImage(
      canvas,sourceX,sourceY,cutW,cutH,
      destinationX,destinationY,destinationW,destinationH
    );
  }else{
    // 舊瀏覽器沒有 Canvas filter 時，以多次位移疊圖近似柔化，仍不回退到鏡射補邊。
    const offsets=[-blurPx*0.55,0,blurPx*0.55];
    blurredCtx.globalAlpha=1/(offsets.length*offsets.length);
    for(const offsetY of offsets){
      for(const offsetX of offsets){
        blurredCtx.drawImage(
          canvas,sourceX,sourceY,cutW,cutH,
          destinationX+offsetX,destinationY+offsetY,destinationW,destinationH
        );
      }
    }
  }
  blurredCtx.restore();
  try{return blurredCtx.getImageData(0,0,W,H).data;}catch(e){return null;}
}
function lunyMirrorPhotoEdgeCoverage(sourceData,W,H,cx,cy,cutW,cutH,corner,band){
  const halfW=cutW/2,halfH=cutH/2;
  const positions=48;
  const depthSteps=[0.20,0.65,1.25,1.90];
  function analyze(edgeName){
    const bins=new Set();
    let total=0,opaque=0,nonWhite=0,textured=0;
    for(let position=0;position<positions;position++){
      const along=(position+0.5)/positions;
      for(const depthStep of depthSteps){
        const depth=Math.max(1,depthStep*band);
        let x,y,tx,ty;
        if(edgeName==='top'||edgeName==='bottom'){
          x=cx-halfW+corner+(cutW-2*corner)*along;
          y=cy+(edgeName==='top'?-halfH-depth:halfH+depth);
          tx=2;ty=0;
        }else{
          x=cx+(edgeName==='left'?-halfW-depth:halfW+depth);
          y=cy-halfH+corner+(cutH-2*corner)*along;
          tx=0;ty=2;
        }
        total++;
        const center=bilinearSampleRGBA(sourceData,W,H,x,y);
        if(center[3]<220)continue;
        opaque++;
        if(center[0]<246||center[1]<246||center[2]<246)nonWhite++;
        bins.add((center[0]>>5)+'|'+(center[1]>>5)+'|'+(center[2]>>5));
        const neighbor=bilinearSampleRGBA(sourceData,W,H,x+tx,y+ty);
        if(neighbor[3]>=220&&Math.hypot(
          center[0]-neighbor[0],center[1]-neighbor[1],center[2]-neighbor[2]
        )>=4)textured++;
      }
    }
    const opaqueRatio=total?opaque/total:0;
    const nonWhiteRatio=opaque?nonWhite/opaque:0;
    const texturedRatio=opaque?textured/opaque:0;
    return opaqueRatio>=0.88&&nonWhiteRatio>=0.35
      &&(opaqueRatio>=0.97||(bins.size>=12&&texturedRatio>=0.04));
  }
  return{
    top:analyze('top'),right:analyze('right'),
    bottom:analyze('bottom'),left:analyze('left')
  };
}
function lunyMirrorPhotoEdgeIsCovered(coverage,nx,ny){
  const horizontal=Math.abs(nx)>0.01;
  const vertical=Math.abs(ny)>0.01;
  const horizontalCovered=!horizontal||(nx<0?coverage.left:coverage.right);
  const verticalCovered=!vertical||(ny<0?coverage.top:coverage.bottom);
  return horizontalCovered&&verticalCovered;
}
function lunyMirrorEstimateTensorDirection(sourceData,W,H,qx,qy,nx,ny,band){
  const tx=-ny,ty=nx;
  const depthSteps=[0.18,0.38,0.60,0.82,1.00];
  const tangentSteps=[-0.66,-0.44,-0.22,0,0.22,0.44,0.66];
  const gradientStep=Math.max(1,Math.min(2.5,band*0.08));
  let jNN=0,jNT=0,jTT=0,count=0;
  for(const depthRatio of depthSteps){
    const depth=depthRatio*band;
    for(const tangentRatio of tangentSteps){
      const tangent=tangentRatio*band;
      const x=qx-nx*depth+tx*tangent;
      const y=qy-ny*depth+ty*tangent;
      const outward=bilinearSampleRGBA(
        sourceData,W,H,x+nx*gradientStep,y+ny*gradientStep
      );
      const inward=bilinearSampleRGBA(
        sourceData,W,H,x-nx*gradientStep,y-ny*gradientStep
      );
      const tangentPlus=bilinearSampleRGBA(
        sourceData,W,H,x+tx*gradientStep,y+ty*gradientStep
      );
      const tangentMinus=bilinearSampleRGBA(
        sourceData,W,H,x-tx*gradientStep,y-ty*gradientStep
      );
      if(outward[3]<24||inward[3]<24||tangentPlus[3]<24||tangentMinus[3]<24)continue;
      for(let channel=0;channel<3;channel++){
        const gN=(outward[channel]-inward[channel])/(2*gradientStep);
        const gT=(tangentPlus[channel]-tangentMinus[channel])/(2*gradientStep);
        jNN+=gN*gN;jNT+=gN*gT;jTT+=gT*gT;
      }
      count++;
    }
  }
  if(count<12)return 0;
  const trace=jNN+jTT;
  const discriminant=Math.sqrt(Math.max(0,(jNN-jTT)*(jNN-jTT)+4*jNT*jNT));
  const lambda1=(trace+discriminant)/2;
  const lambda2=(trace-discriminant)/2;
  const coherence=(lambda1-lambda2)/Math.max(1e-6,lambda1+lambda2);
  const energy=lambda1/count;
  if(coherence<0.58||energy<7)return 0;
  const angle=0.5*Math.atan2(2*jNT,jNN-jTT);
  const gradientN=Math.cos(angle),gradientT=Math.sin(angle);
  // 輪廓幾乎平行於裁切線時，不做不穩定的大幅方向推算。
  if(Math.abs(gradientT)<0.28)return 0;
  const confidence=Math.max(0,Math.min(1,(coherence-0.58)/0.28))
    *Math.max(0,Math.min(1,(energy-7)/55));
  const slope=-(gradientN/gradientT)*confidence;
  return Math.max(-1.25,Math.min(1.25,slope));
}
function lunyMirrorExpandTensorDirections(raw,start,end,cm2px){
  start=Math.max(0,Math.ceil(start));
  end=Math.min(raw.length-1,Math.floor(end));
  const contours=[];
  const activeThreshold=0.055;
  const peakThreshold=0.28;
  const maxGap=Math.max(1,Math.round(0.012*cm2px));
  let position=start;

  // 將一維邊界方向拆成數個輪廓群。不同正負方向、或中間有明顯空白的群組
  // 不再互相傳遞斜率，避免上、下兩段手臂被同一大片方向場一起拉動。
  while(position<=end){
    while(position<=end&&Math.abs(raw[position])<activeThreshold)position++;
    if(position>end)break;
    const sign=raw[position]<0?-1:1;
    const groupStart=position;
    let groupEnd=position,lastActive=position,peak=0;
    for(;position<=end;position++){
      const value=raw[position];
      const active=Math.abs(value)>=activeThreshold&&Math.sign(value)===sign;
      if(active){lastActive=position;groupEnd=position;peak=Math.max(peak,Math.abs(value));continue;}
      if(position-lastActive<=maxGap)continue;
      break;
    }
    groupEnd=lastActive;
    if(peak<peakThreshold)continue;

    let weightedPosition=0,weightedSlope=0,totalWeight=0;
    for(let sample=groupStart;sample<=groupEnd;sample++){
      const value=raw[sample];
      if(Math.sign(value)!==sign||Math.abs(value)<activeThreshold)continue;
      const weight=Math.pow(Math.abs(value),2.2);
      weightedPosition+=sample*weight;
      weightedSlope+=value*weight;
      totalWeight+=weight;
    }
    if(!totalWeight)continue;
    const center=weightedPosition/totalWeight;
    const slope=Math.max(-1.2,Math.min(1.2,weightedSlope/totalWeight));
    if(Math.abs(slope)<0.12)continue;
    const detectedHalf=Math.max(center-groupStart,groupEnd-center);
    const radius=Math.max(
      0.10*cm2px,
      Math.min(0.22*cm2px,detectedHalf+0.08*cm2px)
    );
    contours.push({center,slope,radius,peak});
  }
  return{raw,contours,cm2px,start,end,mappingCache:new Map()};
}
function lunyMirrorBuildTensorDirections(sourceData,W,H,cx,cy,cutW,cutH,corner,band,cm2px,coverage){
  const halfW=cutW/2,halfH=cutH/2;
  const minX=cx-halfW+corner,maxX=cx+halfW-corner;
  const minY=cy-halfH+corner,maxY=cy+halfH-corner;
  const sampleStep=Math.max(1,Math.round(0.02*cm2px)); // 每 0.2mm 估算一次，再線性補齊
  function build(length,start,end,pointAt){
    const raw=new Float32Array(length);
    const first=Math.max(0,Math.ceil(start)),last=Math.min(length-1,Math.floor(end));
    const sampled=[];
    for(let position=first;position<=last;position+=sampleStep){
      const point=pointAt(position);
      sampled.push({position,value:lunyMirrorEstimateTensorDirection(
        sourceData,W,H,point.qx,point.qy,point.nx,point.ny,band
      )});
    }
    if(!sampled.length||sampled[sampled.length-1].position!==last){
      const point=pointAt(last);
      sampled.push({position:last,value:lunyMirrorEstimateTensorDirection(
        sourceData,W,H,point.qx,point.qy,point.nx,point.ny,band
      )});
    }
    for(let index=0;index<sampled.length-1;index++){
      const from=sampled[index],to=sampled[index+1];
      const width=Math.max(1,to.position-from.position);
      for(let position=from.position;position<=to.position;position++){
        const ratio=(position-from.position)/width;
        raw[position]=from.value*(1-ratio)+to.value*ratio;
      }
    }
    return lunyMirrorExpandTensorDirections(raw,start,end,cm2px);
  }
  return{
    top:coverage.top?null:build(W,minX,maxX,x=>({qx:x,qy:cy-halfH,nx:0,ny:-1})),
    right:coverage.right?null:build(H,minY,maxY,y=>({qx:cx+halfW,qy:y,nx:1,ny:0})),
    bottom:coverage.bottom?null:build(W,minX,maxX,x=>({qx:x,qy:cy+halfH,nx:0,ny:1})),
    left:coverage.left?null:build(H,minY,maxY,y=>({qx:cx-halfW,qy:y,nx:-1,ny:0}))
  };
}
function lunyMirrorTensorControlPoints(profile,alongSign,depth){
  const quantizedDepth=Math.max(0.5,Math.round(depth*2)/2);
  const cacheKey=(alongSign<0?'n':'p')+'|'+quantizedDepth;
  const cached=profile.mappingCache.get(cacheKey);
  if(cached)return cached;
  const points=[{source:profile.start,destination:profile.start}];
  for(const contour of profile.contours){
    points.push({
      source:contour.center,
      destination:contour.center+alongSign*contour.slope*quantizedDepth
    });
  }
  points.push({source:profile.end,destination:profile.end});
  points.sort((a,b)=>a.source-b.source);
  for(let index=1;index<points.length;index++){
    const minimumGap=Math.max(0.5,(points[index].source-points[index-1].source)*0.12);
    points[index].destination=Math.max(
      points[index].destination,points[index-1].destination+minimumGap
    );
  }
  for(let index=points.length-2;index>=0;index--){
    const minimumGap=Math.max(0.5,(points[index+1].source-points[index].source)*0.12);
    points[index].destination=Math.min(
      points[index].destination,points[index+1].destination-minimumGap
    );
  }
  const mapping={points,depth:quantizedDepth};
  profile.mappingCache.set(cacheKey,mapping);
  return mapping;
}
function lunyMirrorTensorSlope(directions,qx,qy,nx,ny,cutDistance,mirrorDistance){
  if(Math.abs(nx)>0.01&&Math.abs(ny)>0.01)return 0;
  let profile,position;
  if(Math.abs(nx)>0.01){
    profile=nx<0?directions.left:directions.right;
    position=Math.round(qy);
  }else{
    profile=ny<0?directions.top:directions.bottom;
    position=Math.round(qx);
  }
  if(!profile)return 0;
  const alongSign=Math.abs(nx)>0.01?nx:-ny;
  if(!profile.contours.length)return 0;
  const depth=Math.max(0.5,cutDistance+(mirrorDistance||0));
  // 方向軌跡當作獨立控制點，再以單調座標映射連接控制點；這可避免局部位移
  // 場折返而產生三角缺口，同時保留每條手臂／袖口自己的斜率。
  const mapping=lunyMirrorTensorControlPoints(profile,alongSign,depth);
  const points=mapping.points;
  if(position<=points[0].destination||position>=points[points.length-1].destination)return 0;
  let from=points[0],to=points[points.length-1];
  for(let index=0;index<points.length-1;index++){
    if(position<=points[index+1].destination){from=points[index];to=points[index+1];break;}
  }
  const ratio=Math.max(0,Math.min(1,
    (position-from.destination)/Math.max(0.5,to.destination-from.destination)
  ));
  const sourcePosition=from.source+(to.source-from.source)*ratio;
  return Math.max(-1.2,Math.min(1.2,
    (position-sourcePosition)/(alongSign*mapping.depth)
  ));
}
function lunyApplyRoundRectHybridBleed(ctx,canvas,cm2px,cutW,cutH,bleedW,bleedH,band){
  const W=canvas.width,H=canvas.height,cx=W/2,cy=H/2;
  const cutHalfW=cutW/2,cutHalfH=cutH/2;
  const bleedHalfW=bleedW/2,bleedHalfH=bleedH/2;
  const corner=Math.min(0.1*cm2px,cutHalfW,cutHalfH);
  let imageData;
  try{imageData=ctx.getImageData(0,0,W,H);}catch(e){return false;}
  const pixels=imageData.data;
  const photoTextureMode=lunyMirrorLooksPhotographic(pixels,W,H,cx,cy,cutW,cutH);
  const photoCoverage=photoTextureMode
    ?lunyMirrorPhotoEdgeCoverage(pixels,W,H,cx,cy,cutW,cutH,corner,band)
    :null;
  const blurredPhotoPixels=photoTextureMode
    ?lunyMirrorCreateBlurredPhotoFill(canvas,cx,cy,cutW,cutH,bleedW,bleedH,cm2px,'roundrect')
    :null;
  const photoDirections=photoTextureMode
    ?lunyMirrorBuildTensorDirections(
      pixels,W,H,cx,cy,cutW,cutH,corner,band,cm2px,photoCoverage
    )
    :null;
  const edgeCache=new Map();
  const minX=Math.max(0,Math.floor(cx-bleedHalfW));
  const maxX=Math.min(W-1,Math.ceil(cx+bleedHalfW));
  const minY=Math.max(0,Math.floor(cy-bleedHalfH));
  const maxY=Math.min(H-1,Math.ceil(cy+bleedHalfH));

  for(let y=minY;y<=maxY;y++){
    const py=y-cy;
    for(let x=minX;x<=maxX;x++){
      const px=x-cx;
      const cutDistance=lunyMirrorRoundedRectSdf(px,py,cutHalfW,cutHalfH,corner);
      if(cutDistance<0)continue;
      if(lunyMirrorRoundedRectSdf(px,py,bleedHalfW,bleedHalfH,corner)>0.6)continue;

      const coreX=Math.max(-cutHalfW+corner,Math.min(cutHalfW-corner,px));
      const coreY=Math.max(-cutHalfH+corner,Math.min(cutHalfH-corner,py));
      const vx=px-coreX,vy=py-coreY,length=Math.sqrt(vx*vx+vy*vy);
      if(length<0.0001)continue;
      const nx=vx/length,ny=vy/length;
      const qx=cx+coreX+nx*corner,qy=cy+coreY+ny*corner;
      // 照片若在這一邊原本就已經鋪滿 2mm 出血，保留原像素比再次鏡射更正確。
      // 圓角必須相鄰兩邊都有覆蓋才保留，否則仍補上缺少的角落。
      if(photoCoverage&&lunyMirrorPhotoEdgeIsCovered(photoCoverage,nx,ny))continue;
      const cacheKey=Math.round(qx*2)+'|'+Math.round(qy*2);
      let edge=edgeCache.get(cacheKey);
      if(!edge){
        edge=lunyMirrorAnalyzeNormalPatch(pixels,W,H,qx,qy,nx,ny,band,cm2px,photoTextureMode);
        edgeCache.set(cacheKey,edge);
      }

      // 照片把內側 1mm 的紋理連續拉伸至外側 2mm，不再逐列壓成中位色條紋；
      // 圖文設計維持 v7.9.44.1 的線條抑制邏輯。
      // 照片缺圖邊固定從裁切線內約 0.12mm 取樣，再沿偵測方向平移；
      // 不再隨外移距離逐步往內取到 1mm，避免手臂、袖口、手錶等特徵在出血區重複一次。
      const mirrorDistance=photoTextureMode
        ?Math.max(0.75,band*0.12)
        :Math.max(0.75,lunyMirrorReflectDistance(cutDistance,band));
      const directionalSlope=photoDirections
        ?lunyMirrorTensorSlope(photoDirections,qx,qy,nx,ny,cutDistance,mirrorDistance)
        :0;
      const tx=-ny,ty=nx;
      const mirrorShift=directionalSlope*(cutDistance+mirrorDistance);
      const mirror=bilinearSampleRGBA(
        pixels,W,H,
        qx-nx*mirrorDistance-tx*mirrorShift,
        qy-ny*mirrorDistance-ty*mirrorShift
      );
      const seamFadePx=Math.max(1,0.06*cm2px); // 外側約 0.6mm 內平順銜接，裁切線內不變
      const seamWeight=Math.max(0,1-cutDistance/seamFadePx);
      const isCornerNormal=Math.abs(nx)>0.01&&Math.abs(ny)>0.01;
      const index=(y*W+x)*4;
      if(photoTextureMode&&blurredPhotoPixels){
        // 模糊層已由同一位置的邊界像素向外鋪設，因此可保持手臂高度並平順接上。
        const blurredShift=directionalSlope*cutDistance;
        const blurredSample=bilinearSampleRGBA(
          blurredPhotoPixels,W,H,
          x-tx*blurredShift,y-ty*blurredShift
        );
        pixels[index]=Math.round(blurredSample[0]*(1-seamWeight)+mirror[0]*seamWeight);
        pixels[index+1]=Math.round(blurredSample[1]*(1-seamWeight)+mirror[1]*seamWeight);
        pixels[index+2]=Math.round(blurredSample[2]*(1-seamWeight)+mirror[2]*seamWeight);
        pixels[index+3]=255;
        continue;
      }
      const adaptiveTextureWeight=Math.max(0.18,Math.min(0.72,0.18+edge.textureWeight*6.75));
      const photoWeight=isCornerNormal?0.16:adaptiveTextureWeight;
      const weight=photoTextureMode?Math.max(seamWeight,photoWeight):Math.max(seamWeight,edge.textureWeight);
      pixels[index]=Math.round(edge.r*(1-weight)+mirror[0]*weight);
      pixels[index+1]=Math.round(edge.g*(1-weight)+mirror[1]*weight);
      pixels[index+2]=Math.round(edge.b*(1-weight)+mirror[2]*weight);
      pixels[index+3]=255;
    }
  }
  ctx.putImageData(imageData,0,0);
  return true;
}
function applyMirrorBleedFromCutLine(ctx,canvas,cm2px,forceForPrint){
  // v7.9.43：只在印刷檔輸出時，以局部中位數為主、少量鏡射紋理填滿外側 2mm。
  if(!forceForPrint)return;
  if(!canvas||!ctx)return;
  const W=canvas.width||0,H=canvas.height||0;
  if(W<20||H<20)return;

  const b=BLEED_CM*cm2px;
  const band=Math.max(1,MIRROR_SOURCE_CM*cm2px);
  const cx=W/2,cy=H/2;
  const cutW=W-2*b,cutH=H-2*b;
  const bleedW=cutW+2*b,bleedH=cutH+2*b;
  const shapeValue=shape.value;
  if(shapeValue==='roundrect'){
    try{
      if(lunyApplyRoundRectHybridBleed(ctx,canvas,cm2px,cutW,cutH,bleedW,bleedH,band))return;
    }catch(e){console.warn('[LUNY] 矩形法線補邊失敗，改用一般補邊：',e);}
  }
  let imageData;
  try{imageData=ctx.getImageData(0,0,W,H);}catch(e){console.warn('[LUNY] 自動補邊讀取像素失敗：',e);return;}
  const pixels=imageData.data;
  const photoTextureMode=(shapeValue==='circle'||shapeValue==='ellipse')
    &&lunyMirrorLooksPhotographic(pixels,W,H,cx,cy,cutW,cutH);
  if(photoTextureMode&&lunyMirrorPhotoShapeBleedCovered(
    pixels,W,H,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,cm2px
  ))return;
  const blurredPhotoPixels=photoTextureMode
    ?lunyMirrorCreateBlurredPhotoFill(canvas,cx,cy,cutW,cutH,bleedW,bleedH,cm2px,shapeValue)
    :null;
  let profiles;
  try{
    profiles=lunyMirrorBuildProfiles(pixels,W,H,shapeValue,cx,cy,cutW,cutH,bleedW,bleedH,cm2px,band);
  }catch(e){console.warn('[LUNY] 自動補邊邊界分析失敗：',e);return;}
  if(!Number.isFinite(profiles.minColorRadius)||profiles.maxBleedRadius<=0)return;

  const bleedMask=profiles.bleedMask,count=profiles.count;
  const innerLimit=Math.max(0,profiles.minColorRadius-1);
  const outerLimit=profiles.maxBleedRadius+1;
  const minY=Math.max(0,Math.floor(cy-outerLimit));
  const maxY=Math.min(H-1,Math.ceil(cy+outerLimit));
  for(let y=minY;y<=maxY;y++){
    const dy=y-cy;
    const outerDx=Math.sqrt(Math.max(0,outerLimit*outerLimit-dy*dy));
    const minX=Math.max(0,Math.floor(cx-outerDx));
    const maxX=Math.min(W-1,Math.ceil(cx+outerDx));
    const innerDx=Math.abs(dy)<innerLimit?Math.sqrt(innerLimit*innerLimit-dy*dy):0;
    for(let x=minX;x<=maxX;x++){
      if(innerDx>0&&x>cx-innerDx&&x<cx+innerDx){
        x=Math.max(x,Math.ceil(cx+innerDx));
        if(x>maxX)break;
      }
      const dx=x-cx,radius=Math.sqrt(dx*dx+dy*dy);
      if(radius<innerLimit||radius>outerLimit)continue;
      if(bleedMask&&!lunyMirrorMaskContains(bleedMask,x,y))continue;

      let position=(Math.atan2(dy,dx)+Math.PI)/(Math.PI*2)*count;
      position=((position%count)+count)%count;
      const baseProfile=lunyMirrorInterpolateProfile(profiles,position);
      if(!baseProfile)continue;
      let{
        colorRadius,outerRadius,edgeR,edgeG,edgeB,
        smoothEdgeR,smoothEdgeG,smoothEdgeB,textureWeight,directionalSlope
      }=baseProfile;
      const index=(y*W+x)*4;
      // 幾何裁切線與抗鋸齒像素中心可能相差不到 1px；只補該範圍內原本透明的接縫像素，
      // 不碰任何不透明的裁切線內成品內容。
      const transparentSeamPixel=photoTextureMode
        &&pixels[index+3]<220
        &&radius>=colorRadius-1;
      if((radius<colorRadius&&!transparentSeamPixel)||radius>outerRadius+0.6)continue;

      const ux=dx/radius,uy=dy/radius;
      const outwardDistance=Math.max(0,radius-colorRadius);
      const mirrorDistance=photoTextureMode
        ?Math.max(0.75,band*0.25)
        :Math.max(0.75,lunyMirrorReflectDistance(outwardDistance,band));
      const sourceRadius=colorRadius-mirrorDistance;
      const useDirectionalContinuation=(shapeValue==='circle'||shapeValue==='ellipse')
        &&Math.abs(directionalSlope)>0.015;
      let sourceAngle=Math.atan2(dy,dx);
      if(useDirectionalContinuation){
        sourceAngle-=directionalSlope*(outwardDistance+mirrorDistance)/Math.max(1,colorRadius);
        const backgroundAngleShift=-directionalSlope*(outwardDistance+band*0.55)
          /Math.max(1,colorRadius);
        const shiftedProfile=lunyMirrorInterpolateProfile(
          profiles,position+backgroundAngleShift/(Math.PI*2)*count
        );
        if(shiftedProfile){
          edgeR=shiftedProfile.edgeR;edgeG=shiftedProfile.edgeG;edgeB=shiftedProfile.edgeB;
          smoothEdgeR=shiftedProfile.smoothEdgeR;
          smoothEdgeG=shiftedProfile.smoothEdgeG;
          smoothEdgeB=shiftedProfile.smoothEdgeB;
          textureWeight=shiftedProfile.textureWeight;
        }
      }
      const mirror=bilinearSampleRGBA(
        pixels,W,H,
        cx+Math.cos(sourceAngle)*sourceRadius,
        cy+Math.sin(sourceAngle)*sourceRadius
      );
      const outwardRatio=Math.max(0,Math.min(1,outwardDistance/Math.max(1,2*band)));
      const diffusion=Math.sqrt(outwardRatio);
      const backgroundR=edgeR*(1-diffusion)+smoothEdgeR*diffusion;
      const backgroundG=edgeG*(1-diffusion)+smoothEdgeG*diffusion;
      const backgroundB=edgeB*(1-diffusion)+smoothEdgeB*diffusion;
      const seamFadePx=Math.max(1,0.06*cm2px); // 裁切線外約 0.6mm 內由原始邊界平順過渡
      const seamWeight=Math.max(0,1-outwardDistance/seamFadePx);
      if(photoTextureMode&&blurredPhotoPixels){
        pixels[index]=Math.round(backgroundR*(1-seamWeight)+mirror[0]*seamWeight);
        pixels[index+1]=Math.round(backgroundG*(1-seamWeight)+mirror[1]*seamWeight);
        pixels[index+2]=Math.round(backgroundB*(1-seamWeight)+mirror[2]*seamWeight);
        pixels[index+3]=255;
        continue;
      }
      const photoWeight=Math.max(0.28,Math.min(0.86,
        0.28+textureWeight*4.5+Math.min(0.16,Math.abs(directionalSlope)*0.16)
      ));
      const weight=photoTextureMode
        ?Math.max(seamWeight,photoWeight)
        :Math.max(seamWeight,Math.max(0,Math.min(0.12,textureWeight)));
      pixels[index]=Math.round(backgroundR*(1-weight)+mirror[0]*weight);
      pixels[index+1]=Math.round(backgroundG*(1-weight)+mirror[1]*weight);
      pixels[index+2]=Math.round(backgroundB*(1-weight)+mirror[2]*weight);
      pixels[index+3]=255;
    }
  }
  ctx.putImageData(imageData,0,0);
}
{
}function drawGuides(ctx,shapeValue,cx,cy,dims,b,gap,cm2px){if(shapeValue==='custom'&&lunyCustomDrawGuides(ctx,cx,cy,dims,b,gap,cm2px))return;const{cutW,cutH,rCut,safeW,safeH}=dims;const rpx=0.1*cm2px;const s=(shapeValue==='custom')?'roundrect':shapeValue;const edgeOption=getEdgeOption();const CUT_COLOR='#D3162D';const SAFE_COLOR='#32CD32';const BLEED_COLOR='#888888';function addShapeSubPath(w,h){if(s==='circle'){const r=Math.min(w,h)/2;ctx.arc(cx,cy,r,0,Math.PI*2);}else if(s==='roundrect'){const x=cx-w/2;const y=cy-h/2;roundedRectPath(ctx,x,y,w,h,rpx);ctx.closePath();}else if(s==='ellipse'){ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);}else if(s==='arch'){const x=cx-w/2;const y=cy-h/2;archPath(ctx,x,y,w,h,cm2px);ctx.closePath();}}function shapePath(w,h){ctx.beginPath();addShapeSubPath(w,h);}function strokeShape(w,h,color,lineWidth,dash){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.setLineDash(dash||[]);shapePath(w,h);ctx.stroke();ctx.restore();}function drawOutsideMask(){ctx.save();ctx.beginPath();ctx.rect(0,0,ctx.canvas.width,ctx.canvas.height);addShapeSubPath(cutW+2*b,cutH+2*b);ctx.clip('evenodd');drawCheckerboard(ctx,0,0,ctx.canvas.width,ctx.canvas.height,16,'#f7f7f7','#e9e9e9');if(ctx.canvas!==cG||!document.getElementById('lunyPreviewCanvasFrame')){ctx.fillStyle='rgba(255,255,255,0.28)';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);}ctx.restore();}function drawWhiteEdgeArea(){ctx.save();ctx.fillStyle='#ffffff';ctx.beginPath();addShapeSubPath(cutW+2*b,cutH+2*b);addShapeSubPath(safeW,safeH);ctx.fill('evenodd');ctx.restore();}drawOutsideMask();if(edgeOption==='on'){drawWhiteEdgeArea();}strokeShape(cutW+2*b,cutH+2*b,BLEED_COLOR,4,[8,8]);strokeShape(cutW,cutH,CUT_COLOR,4,[]);strokeShape(safeW,safeH,SAFE_COLOR,4,[8,8]);}function drawDimensions(ctx,W,H,b,cm2px){ctx.save();ctx.strokeStyle='#2D2D2D';ctx.fillStyle='#2D2D2D';ctx.lineWidth=1;ctx.setLineDash([]);const cmW=Math.round(((W-2*b)/cm2px)*10)/10;const cmH=Math.round(((H-2*b)/cm2px)*10)/10;const margin=0.1*cm2px,tick=0.2*cm2px;ctx.font=`${0.25 * cm2px}px "Noto Sans TC", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.beginPath();ctx.moveTo(margin,b);ctx.lineTo(margin,H-b);ctx.moveTo(margin-tick,b);ctx.lineTo(margin+tick,b);ctx.moveTo(margin-tick,H-b);ctx.lineTo(margin+tick,H-b);ctx.stroke();ctx.fillText(`${cmH%1===0?cmH.toFixed(0):cmH}cm`,margin+tick+4,H/2);ctx.beginPath();ctx.moveTo(b,H-margin);ctx.lineTo(W-b,H-margin);ctx.moveTo(b,H-margin-tick);ctx.lineTo(b,H-margin+tick);ctx.moveTo(W-b,H-margin-tick);ctx.lineTo(W-b,H-margin+tick);ctx.stroke();ctx.fillText(`${cmW%1===0?cmW.toFixed(0):cmW}cm`,W/2,H-margin-tick-4);ctx.restore();}function drawCustomShapeHint(ctx,W,H,cm2px){return;}function drawSafeAreaWarning(ctx,W,H,b,cm2px){/* v7.9.6：預覽畫布內不再覆蓋提示文字；提示改由畫布下方動態警示區顯示。 */return;}function drawMinReadableText(ctx,W,H,b,cm2px){const text='小於這串文字將不容易閱讀';const margin=0.4*cm2px,fontPx=0.2*cm2px,padX=0.15*cm2px,padY=0.12*cm2px,radius=0.12*cm2px;ctx.save();ctx.font=`${fontPx}px "Noto Sans TC", sans-serif`;ctx.textAlign='center';ctx.textBaseline='alphabetic';const m=ctx.measureText(text),textW=m.width,asc=m.actualBoundingBoxAscent||fontPx*.8,dsc=m.actualBoundingBoxDescent||fontPx*.2;const boxW=textW+padX*2,boxH=asc+dsc+padY*2,x=(W-boxW)/2,y=H-b-margin-boxH;ctx.fillStyle='#ffffff';ctx.beginPath();roundedRectPath(ctx,x,y,boxW,boxH,radius);ctx.fill();ctx.fillStyle='#000';ctx.fillText(text,W/2,y+padY+asc);ctx.restore();}function lunyRgbToHex(r,g,b){return'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}function sampleCanvasAverageColor(x,y,radius){const r=Math.max(0,Math.round(radius||1));const sx=Math.max(0,Math.floor(x-r)),sy=Math.max(0,Math.floor(y-r));const ex=Math.min(cG.width-1,Math.ceil(x+r)),ey=Math.min(cG.height-1,Math.ceil(y+r));const w=Math.max(1,ex-sx+1),h=Math.max(1,ey-sy+1);let imgData;try{imgData=ctxG.getImageData(sx,sy,w,h).data;}catch(e){return null;}let rr=0,gg=0,bb=0,aa=0,count=0;for(let i=0;i<imgData.length;i+=4){const a=imgData[i+3];if(a<24)continue;rr+=imgData[i]*a;gg+=imgData[i+1]*a;bb+=imgData[i+2]*a;aa+=a;count++;}if(!count||!aa)return null;return lunyRgbToHex(rr/aa,gg/aa,bb/aa);}function closeNativeColorPicker(input){try{setTimeout(()=>{try{input&&input.blur&&input.blur();}catch(e){}try{if(document.body){if(!document.body.hasAttribute('tabindex'))document.body.setAttribute('tabindex','-1');document.body.focus({preventScroll:true});}}catch(e){}},80);}catch(e){}}function updateColorToolUI(){const tool=document.getElementById('lunyCanvasColorTool');const body=document.getElementById('lunyColorToolBody');const toggle=document.getElementById('lunyColorToolToggle');const edgeReset=document.getElementById('lunyEdgeColorReset');const bgReset=document.getElementById('lunyBgColorReset');const edgeSw=document.getElementById('lunyEdgeColorSwatch');const bgSw=document.getElementById('lunyBgColorSwatch');const edgePalette=document.getElementById('lunyEdgeColorPalette');const bgPalette=document.getElementById('lunyBgColorPalette');const edgeHas=!!eyedropperColor;const bgHas=!!backgroundColor;if(tool){tool.setAttribute('data-collapsed',lunyColorToolCollapsed?'1':'0');}if(toggle){toggle.textContent=lunyColorToolCollapsed?'＋':'−';toggle.setAttribute('aria-expanded',String(!lunyColorToolCollapsed));}if(body){body.style.display=lunyColorToolCollapsed?'none':'flex';}if(edgeReset){edgeReset.disabled=!edgeHas;edgeReset.style.opacity=edgeHas?'1':'0.45';edgeReset.style.cursor=edgeHas?'pointer':'not-allowed';}if(bgReset){bgReset.disabled=!bgHas;bgReset.style.opacity=bgHas?'1':'0.45';bgReset.style.cursor=bgHas?'pointer':'not-allowed';}if(edgeSw){edgeSw.style.background=eyedropperColor||'#ffffff';edgeSw.style.opacity=edgeHas?'1':'0.55';}if(bgSw){bgSw.style.background=backgroundColor||'#ffffff';bgSw.style.opacity=bgHas?'1':'0.55';}if(edgePalette){edgePalette.value=eyedropperColor||'#ffffff';}if(bgPalette){bgPalette.value=backgroundColor||'#ffffff';}}/* v16.8.4: commit color, radio and renderer state before notifying listeners. */
let lunyEdgeColorSyncing=false;
function lunySyncEdgeColorState(mode,hex){
  window.LUNY_EDGE_FILL_MODE=mode;
  eyedropperColor=mode==='color'?hex:'';
  window.LUNY_EYEDROPPER_COLOR=eyedropperColor;
  window.LUNY_EDGE_COLOR=eyedropperColor;
  const field=document.getElementById('edgeColor');
  if(field)field.value=hex||'#ffffff';
  const enabled=document.getElementById('edgeColorEnabled');
  if(enabled)enabled.checked=mode==='color';
  const radio=document.querySelector('input[name="edgeOption"][value="'+mode+'"]');
  if(radio)radio.checked=true;
  return {field,radio};
}
function lunyNotifyEdgeColorState(controls){
  if(lunyEdgeColorSyncing)return;
  lunyEdgeColorSyncing=true;
  try{
    if(controls.radio)controls.radio.dispatchEvent(new Event('change',{bubbles:true}));
    if(controls.field){
      controls.field.dispatchEvent(new Event('input',{bubbles:true}));
      controls.field.dispatchEvent(new Event('change',{bubbles:true}));
    }
  }finally{lunyEdgeColorSyncing=false;}
}
function clearEyedropperColor(){
  const controls=lunySyncEdgeColorState('off','#ffffff');
  eyedropperMode=false;
  if(cG)cG.style.cursor='';
  lunyNotifyEdgeColorState(controls);
  updateColorToolUI();drawPreview();
}
function setEyedropperColor(hex,inputEl){
  if(!/^#[0-9a-f]{6}$/i.test(String(hex||'')))return;
  const controls=lunySyncEdgeColorState('color',hex);
  lunyNotifyEdgeColorState(controls);
  updateColorToolUI();drawPreview();
  if(inputEl)closeNativeColorPicker(inputEl);
}
// Keep the original form color field and the compact palette on the same path.
['input','change'].forEach(type=>document.addEventListener(type,function(event){
  const target=event.target;
  if(lunyEdgeColorSyncing||!target||target.id!=='edgeColor')return;
  const mode=String(getEdgeOption()||'off').toLowerCase();
  if(mode==='color')setEyedropperColor(target.value);
}));
function clearBackgroundColor(){backgroundColor='';window.LUNY_BACKGROUND_COLOR='';const bgEl=document.getElementById('bgColor');if(bgEl){bgEl.value='#ffffff';try{bgEl.dispatchEvent(new Event('input',{bubbles:true}));bgEl.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}}updateColorToolUI();drawPreview();}function setBackgroundColor(hex,inputEl){if(!hex)return;backgroundColor=hex;window.LUNY_BACKGROUND_COLOR=hex;const bgEl=document.getElementById('bgColor');if(bgEl){bgEl.value='#ffffff';try{bgEl.dispatchEvent(new Event('input',{bubbles:true}));bgEl.dispatchEvent(new Event('change',{bubbles:true}));}catch(e){}}updateColorToolUI();drawPreview();if(inputEl)closeNativeColorPicker(inputEl);}function setEyedropperMode(on){eyedropperMode=false;if(cG)cG.style.cursor='';updateColorToolUI();}function ensureEyedropperUI(){if(!cG||document.getElementById('lunyCanvasColorTool'))return;const tool=document.createElement('div');tool.id='lunyCanvasColorTool';tool.style.cssText='margin:10px 10px 12px auto;position:relative;z-index:5;width:max-content;max-width:calc(100% - 20px);display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:8px 9px;border-radius:14px;border:1px solid #e7d8c8;background:#fffaf5;box-shadow:0 6px 16px rgba(80,54,32,.08);font-size:12px;color:#5f4634;box-sizing:border-box;';tool.innerHTML='<button id="lunyColorToolToggle" type="button" aria-expanded="true" title="展開／收合色彩工具" style="width:28px;height:28px;border:1px solid #d9c4b2;border-radius:999px;background:#fff;color:#6b4b2f;font-weight:900;cursor:pointer;line-height:1;">−</button><span style="font-weight:900;color:#6b4b2f;white-space:nowrap;">色彩調整</span><div id="lunyColorToolBody" style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;"><label style="display:inline-flex;align-items:center;gap:6px;font-weight:800;white-space:nowrap;"><span>邊緣色</span><input aria-label="邊緣色：填滿至安全線" title="覆蓋綠色安全線外的區域" id="lunyEdgeColorPalette" type="color" value="#ffffff" style="width:42px;height:30px;padding:2px;border:1px solid #d9c4b2;border-radius:10px;background:#fff;cursor:pointer;"></label><button id="lunyEdgeColorReset" type="button" title="邊緣色回到自動補邊" style="width:30px;height:30px;border:1px solid #d9c4b2;border-radius:999px;background:#fff;color:#6b4b2f;font-size:16px;font-weight:900;cursor:pointer;line-height:1;">↩︎</button><span id="lunyEdgeColorSwatch" style="width:22px;height:22px;border-radius:999px;border:1px solid #c9b09c;background:#fff;display:inline-block;"></span><label style="display:inline-flex;align-items:center;gap:6px;font-weight:800;white-space:nowrap;margin-left:4px;"><span>背景色</span><input aria-label="背景色：安全線外固定填滿" title="安全線內鋪在圖片下方，安全線外固定填滿背景色" id="lunyBgColorPalette" type="color" value="#ffffff" style="width:42px;height:30px;padding:2px;border:1px solid #d9c4b2;border-radius:10px;background:#fff;cursor:pointer;"></label><button id="lunyBgColorReset" type="button" title="背景色恢復白色" style="width:30px;height:30px;border:1px solid #d9c4b2;border-radius:999px;background:#fff;color:#6b4b2f;font-size:16px;font-weight:900;cursor:pointer;line-height:1;">↩︎</button><span id="lunyBgColorSwatch" style="width:22px;height:22px;border-radius:999px;border:1px solid #c9b09c;background:#fff;display:inline-block;"></span><span style="flex-basis:100%;font-size:12px;font-weight:400;line-height:1.5;white-space:normal;">背景色在安全線外固定填滿；另選邊緣色時，外圈以邊緣色為準。</span></div>';cG.insertAdjacentElement('afterend',tool);const toggle=tool.querySelector('#lunyColorToolToggle');const edgePalette=tool.querySelector('#lunyEdgeColorPalette');const bgPalette=tool.querySelector('#lunyBgColorPalette');const edgeReset=tool.querySelector('#lunyEdgeColorReset');const bgReset=tool.querySelector('#lunyBgColorReset');toggle.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();lunyColorToolCollapsed=!lunyColorToolCollapsed;updateColorToolUI();});edgePalette.addEventListener('input',()=>{setEyedropperColor(edgePalette.value,edgePalette);});edgePalette.addEventListener('change',()=>{setEyedropperColor(edgePalette.value,edgePalette);closeNativeColorPicker(edgePalette);});bgPalette.addEventListener('input',()=>{setBackgroundColor(bgPalette.value,bgPalette);});bgPalette.addEventListener('change',()=>{setBackgroundColor(bgPalette.value,bgPalette);closeNativeColorPicker(bgPalette);});edgeReset.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();clearEyedropperColor();});bgReset.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();clearBackgroundColor();});updateColorToolUI();}/* v7.9.35：將使用者指定的邊框顏色真正套用到畫面。
   套用範圍為安全線外至出血線；預覽、切割檔與印刷檔使用相同顏色結果。 */
/* v16.8.2: 邊框色預覽只呈現實際貼紙範圍；正式輸出仍保留印刷出血。 */
function drawGuides(ctx,shapeValue,cx,cy,dims,b,gap,cm2px){
  if(shapeValue==='custom'&&lunyCustomDrawGuides(ctx,cx,cy,dims,b,gap,cm2px))return;
  const {cutW,cutH,safeW,safeH}=dims;
  const rpx=0.1*cm2px;
  const s=(shapeValue==='custom')?'roundrect':shapeValue;
  const edgeOption=getEdgeOption();
  const colorMode=['color','edgecolor','fullcolor'].includes(String(edgeOption||'').toLowerCase());
  const bleedW=cutW+2*b,bleedH=cutH+2*b;
  const previewW=colorMode?cutW:bleedW,previewH=colorMode?cutH:bleedH;
  function addShapeSubPath(w,h){
    if(s==='circle'){ctx.arc(cx,cy,Math.min(w,h)/2,0,Math.PI*2);}
    else if(s==='roundrect'){roundedRectPath(ctx,cx-w/2,cy-h/2,w,h,rpx);ctx.closePath();}
    else if(s==='ellipse'){ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);}
    else if(s==='arch'){archPath(ctx,cx-w/2,cy-h/2,w,h,cm2px);ctx.closePath();}
  }
  function shapePath(w,h){ctx.beginPath();addShapeSubPath(w,h);}
  function strokeShape(w,h,color,lineWidth,dash){ctx.save();ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.setLineDash(dash||[]);shapePath(w,h);ctx.stroke();ctx.restore();}
  ctx.save();ctx.beginPath();ctx.rect(0,0,ctx.canvas.width,ctx.canvas.height);addShapeSubPath(previewW,previewH);ctx.clip('evenodd');drawCheckerboard(ctx,0,0,ctx.canvas.width,ctx.canvas.height,16,'#f7f7f7','#e9e9e9');if(ctx.canvas!==cG||!document.getElementById('lunyPreviewCanvasFrame')){ctx.fillStyle='rgba(255,255,255,0.28)';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);}ctx.restore();
  if(edgeOption==='on'){ctx.save();ctx.fillStyle='#ffffff';ctx.beginPath();addShapeSubPath(bleedW,bleedH);addShapeSubPath(safeW,safeH);ctx.fill('evenodd');ctx.restore();}
  if(!colorMode)strokeShape(bleedW,bleedH,'#888888',4,[8,8]);
  strokeShape(cutW,cutH,'#D3162D',4,[]);
  strokeShape(safeW,safeH,'#32CD32',4,[8,8]);
}
/* v16.8.3: 加邊框色預覽不顯示 X／Y 尺寸標線；其他模式維持原樣。 */
var __lunyDrawDimensionsWithAxes=drawDimensions;
drawDimensions=function(ctx,W,H,b,cm2px){
  const edgeMode=String(getEdgeOption()||'off').toLowerCase();
  if(['color','edgecolor','fullcolor'].includes(edgeMode))return;
  return __lunyDrawDimensionsWithAxes(ctx,W,H,b,cm2px);
};
/* v16.8.5: lock explicit background color outside the safe area after artwork. */
function applySelectedBackgroundColor(ctx,canvas,cm2px){
  if(!backgroundColor)return;
  lunyFillOutsideSafeArea(ctx,canvas,cm2px,backgroundColor);
}
function applySelectedEdgeColor(ctx,canvas,cm2px){
  const mode=String(getEdgeOption()||'off').toLowerCase();
  if(!['color','edgecolor','fullcolor'].includes(mode))return;
  const color=eyedropperColor||window.LUNY_EYEDROPPER_COLOR||window.LUNY_EDGE_COLOR||'';
  lunyFillOutsideSafeArea(ctx,canvas,cm2px,color);
}
function lunyFillOutsideSafeArea(ctx,canvas,cm2px,color){
  if(!color||!canvas||!ctx)return;
  const W=canvas.width||0,H=canvas.height||0;
  if(W<1||H<1)return;
  const b=BLEED_CM*cm2px;
  const gap=GAP_CM*cm2px;
  const cx=W/2,cy=H/2;
  const cutW=W-2*b,cutH=H-2*b;
  const safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);
  const bleedW=cutW+2*b,bleedH=cutH+2*b;
  ctx.save();
  ctx.fillStyle=color;
  ctx.beginPath();
  addMirrorBleedShapePath(ctx,shape.value,cx,cy,bleedW,bleedH,cm2px);
  // 印刷規則：套用建議邊緣色時，綠色安全線以外全部填滿。
  addMirrorBleedShapePath(ctx,shape.value,cx,cy,safeW,safeH,cm2px);
  ctx.fill('evenodd');
  ctx.restore();
}
function drawAll(ctx,canvas,cm2px,opts){const{includeGuides=true,includeSelection=false,showQRTestMark=false,showMinText=false,isPreview=false,autoBleedForPrint=false}=opts||{};const W=canvas.width,H=canvas.height;const b=BLEED_CM*cm2px,gap=GAP_CM*cm2px;const cx=W/2,cy=H/2;const cutW=W-2*b;const cutH=H-2*b;const safeW=Math.max(1,cutW-2*gap);const safeH=Math.max(1,cutH-2*gap);const rCut=Math.min(cutW,cutH)/2;ctx.clearRect(0,0,W,H);ctx.fillStyle=bg.value;ctx.fillRect(0,0,W,H);if(backgroundColor){ctx.save();ctx.fillStyle=backgroundColor;ctx.beginPath();addMirrorBleedShapePath(ctx,shape.value,cx,cy,cutW+2*b,cutH+2*b,cm2px);ctx.fill();ctx.restore();}const k=cm2px/CM2PX;if(img){const source=opts&&opts.useFullImage?(opts.fullImage||imgFull||img):img;const dw=img.width*scale*k,dh=img.height*scale*k;ctx.save();ctx.translate(cx+offsetX*k,cy+offsetY*k);ctx.rotate(angle);ctx.drawImage(source,-dw/2,-dh/2,dw,dh);ctx.restore();}if(iconImg){const source=(opts&&opts.useFullImage&&iconFull)?iconFull:iconImg;const dw=iconImg.width*iconScale*k,dh=iconImg.height*iconScale*k;ctx.save();ctx.translate(cx+iconOffsetX*k,cy+iconOffsetY*k);ctx.rotate(iconAngle);ctx.drawImage(source,-dw/2,-dh/2,dw,dh);ctx.restore();}if(textStr){ctx.save();ctx.translate(cx+textOffsetX*k,cy+textOffsetY*k);ctx.rotate(textAngle);const fontPx=textSizeCM*cm2px*textScale;ctx.font=`${fontPx}px "Noto Sans TC", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=textFill;ctx.fillText(textStr,0,0);ctx.restore();}if(showQRTestMark){const markSize=1.5*cm2px;const margin=0.4*cm2px;const x=(W-markSize)/2,y=H-b-margin-markSize;ctx.save();ctx.fillStyle='#8C8C8C';ctx.fillRect(x,y,markSize,markSize);ctx.lineWidth=0.03*cm2px;ctx.strokeStyle='#FFFFFF';ctx.strokeRect(x,y,markSize,markSize);ctx.restore();}applyMirrorBleedFromCutLine(ctx,canvas,cm2px,autoBleedForPrint);applySelectedBackgroundColor(ctx,canvas,cm2px);applySelectedEdgeColor(ctx,canvas,cm2px);if(includeGuides){drawGuides(ctx,shape.value,cx,cy,{cutW,cutH,rCut,safeW,safeH},b,gap,cm2px);drawDimensions(ctx,W,H,b,cm2px);if(isPreview){drawSafeAreaWarning(ctx,W,H,b,cm2px);}}if(showMinText){drawMinReadableText(ctx,W,H,b,cm2px);}let handles=null;if(includeSelection){if(activeTarget==='photo'&&img){const w=img.width*scale,h=img.height*scale;handles=drawSelection(ctx,cx+offsetX,cy+offsetY,w,h,angle);}else if(activeTarget==='icon'&&iconImg){const w=iconImg.width*iconScale,h=iconImg.height*iconScale;handles=drawSelection(ctx,cx+iconOffsetX,cy+iconOffsetY,w,h,iconAngle);}else if(activeTarget==='text'&&textStr){const fontPx=textSizeCM*CM2PX*textScale;const m=measureTextBox(textStr,fontPx);handles=drawSelection(ctx,cx+textOffsetX,cy+textOffsetY,m.w,m.h,textAngle);}}return handles;}let handles=null;function isFullBleedColorApplyEnabled(){try{return !!(typeof window.__lunyFullBleedShouldApplyColor==='function'&&window.__lunyFullBleedShouldApplyColor());}catch(e){return false;}}function lunyEnsureGuideControls(){
  let controls=document.getElementById('lunyPreviewGuideControls');
  if(controls)return controls;
  controls=document.createElement('div');
  controls.id='lunyPreviewGuideControls';controls.hidden=true;
  controls.innerHTML='<input type="checkbox" id="importantContentMode"><input type="checkbox" id="safetyGuideToggle">';
  (document.getElementById('controls')||cG.parentElement).appendChild(controls);
  controls.querySelectorAll('input').forEach(input=>input.addEventListener('change',drawPreview));
  return controls;
}
function sampleShapeBoundaryPoints(w,h,count){const W=cG.width,H=cG.height,cx=W/2,cy=H/2;if(shape.value==='custom'){const customPts=lunyCustomGetPoints(ctxG,w,h,CM2PX);if(customPts&&customPts.length){const wanted=Math.max(12,count||96),step=Math.max(1,Math.floor(customPts.length/wanted));return customPts.filter((_,i)=>i%step===0);}}const s=shape.value;const pts=[];count=count||96;if(s==='circle'||s==='ellipse'){const rx=w/2,ry=h/2;for(let i=0;i<count;i++){const a=Math.PI*2*i/count;pts.push({x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry});}}else if(s==='arch'){const rx=w/2,topY=cy-h/2,bottomY=cy+h/2,archCy=cy-h/2+Math.min(rx,h);for(let i=0;i<count/2;i++){const a=Math.PI+(Math.PI*i/(count/2-1));pts.push({x:cx+Math.cos(a)*rx,y:archCy+Math.sin(a)*rx});}for(let i=0;i<count/4;i++){const t=i/(count/4-1);pts.push({x:cx+w/2,y:archCy+t*(bottomY-archCy)});pts.push({x:cx-w/2,y:archCy+t*(bottomY-archCy)});}for(let i=0;i<count/4;i++){const t=i/(count/4-1);pts.push({x:cx-w/2+t*w,y:bottomY});}}else{const x1=cx-w/2,x2=cx+w/2,y1=cy-h/2,y2=cy+h/2;const n=Math.max(8,Math.floor(count/4));for(let i=0;i<n;i++){const t=i/(n-1);pts.push({x:x1+t*w,y:y1});pts.push({x:x1+t*w,y:y2});pts.push({x:x1,y:y1+t*h});pts.push({x:x2,y:y1+t*h});}}return pts;}const __lunyPhotoPixelCache=new WeakMap();function getPhotoPixelInfo(){if(!img)return null;let cached=__lunyPhotoPixelCache.get(img);if(cached)return cached;try{const pc=document.createElement('canvas');pc.width=img.width;pc.height=img.height;const pctx=pc.getContext('2d',{willReadFrequently:true});pctx.drawImage(img,0,0,img.width,img.height);cached={w:img.width,h:img.height,data:pctx.getImageData(0,0,img.width,img.height).data};__lunyPhotoPixelCache.set(img,cached);return cached;}catch(e){console.warn('[LUNY] 圖片像素偵測失敗，改用外框偵測：',e);return null;}}function previewPointToPhotoPixel(x,y){if(!img)return null;const cx=cG.width/2+offsetX,cy=cG.height/2+offsetY;const v=rot(x-cx,y-cy,-angle);const ix=v.x/Math.max(0.0001,scale)+img.width/2;const iy=v.y/Math.max(0.0001,scale)+img.height/2;if(ix<0||iy<0||ix>=img.width||iy>=img.height)return null;return{x:Math.floor(ix),y:Math.floor(iy)};}function isVisibleColorPixel(r,g,b,a){if(a<32)return false;const nearWhite=(r>245&&g>245&&b>245);return !nearWhite;}function getPhotoPixelRGBA(info,x,y){if(!info)return null;x=Math.max(0,Math.min(info.w-1,Math.round(x)));y=Math.max(0,Math.min(info.h-1,Math.round(y)));const idx=(y*info.w+x)*4;return[info.data[idx],info.data[idx+1],info.data[idx+2],info.data[idx+3]];}function rgbaDiff(a,b){return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]);}function rgbaLuma(v){return 0.299*v[0]+0.587*v[1]+0.114*v[2];}function photoContainsPreviewPoint(x,y){if(!img)return false;const p=previewPointToPhotoPixel(x,y);if(!p)return false;const info=getPhotoPixelInfo();if(!info){return pointInRotRect(x,y,cG.width/2+offsetX,cG.height/2+offsetY,img.width*scale,img.height*scale,angle);}const px=getPhotoPixelRGBA(info,p.x,p.y);return !!(px&&isVisibleColorPixel(px[0],px[1],px[2],px[3]));}function photoPointHasCompositeContent(x,y){if(!img)return false;const p=previewPointToPhotoPixel(x,y);if(!p)return false;const info=getPhotoPixelInfo();if(!info)return false;const center=getPhotoPixelRGBA(info,p.x,p.y);if(!center||!isVisibleColorPixel(center[0],center[1],center[2],center[3]))return false;let visible=0,varied=0;let minL=Infinity,maxL=-Infinity;let minR=255,maxR=0,minG=255,maxG=0,minB=255,maxB=0;const radius=3;for(let dy=-radius;dy<=radius;dy+=2){for(let dx=-radius;dx<=radius;dx+=2){const px=getPhotoPixelRGBA(info,p.x+dx,p.y+dy);if(!px||px[3]<32)continue;visible++;const lum=rgbaLuma(px);if(lum<minL)minL=lum;if(lum>maxL)maxL=lum;if(px[0]<minR)minR=px[0];if(px[0]>maxR)maxR=px[0];if(px[1]<minG)minG=px[1];if(px[1]>maxG)maxG=px[1];if(px[2]<minB)minB=px[2];if(px[2]>maxB)maxB=px[2];if(rgbaDiff(px,center)>=42)varied++;}}if(visible<4)return false;const lumSpread=maxL-minL;const rgbSpread=Math.max(maxR-minR,maxG-minG,maxB-minB);return varied>=3||lumSpread>=24||rgbSpread>=28;}function photoCoversPreviewPoint(x,y){
  const p=previewPointToPhotoPixel(x,y);
  if(!p)return false;
  const info=getPhotoPixelInfo();
  if(!info)return false;
  const rgba=getPhotoPixelRGBA(info,p.x,p.y);
  return !!rgba&&rgba[3]>=250;
}
function photoCoversPreviewShape(w,h){if(!img)return false;const pts=sampleShapeBoundaryPoints(w,h,160);let miss=0;for(const p of pts){if(!photoCoversPreviewPoint(p.x,p.y)){miss++;if(miss>Math.max(2,pts.length*0.03))return false;}}return true;}function previewHasVisibleContentInShape(w,h,samples){const pts=sampleShapeBoundaryPoints(w,h,samples||140);let hits=0;for(const p of pts){if(photoContainsPreviewPoint(p.x,p.y)){hits++;if(hits>=3)return true;}}if(iconImg){const icx=cG.width/2+iconOffsetX,icy=cG.height/2+iconOffsetY;if(pointInRotRect(icx,icy,cG.width/2,cG.height/2,w,h,0)) return true;}if(textStr){const tcx=cG.width/2+textOffsetX,tcy=cG.height/2+textOffsetY;if(pointInRotRect(tcx,tcy,cG.width/2,cG.height/2,w,h,0)) return true;}return false;}function pointInPreviewShape(x,y,w,h){const cx=cG.width/2,cy=cG.height/2;if(shape.value==='custom'){const pts=lunyCustomGetPoints(ctxG,w,h,CM2PX);if(pts&&pts.length)return lunyCustomPointInPolygon(x,y,pts);}const s=shape.value;if(s==='circle'){return Math.hypot(x-cx,y-cy)<=Math.min(w,h)/2;}if(s==='ellipse'){const rx=Math.max(1,w/2),ry=Math.max(1,h/2);const nx=(x-cx)/rx,ny=(y-cy)/ry;return nx*nx+ny*ny<=1;}if(s==='arch'){const left=cx-w/2,right=cx+w/2,top=cy-h/2,bottom=cy+h/2;const r=Math.min(w/2,h);const archCy=top+r;if(y>=archCy&&y<=bottom&&x>=left&&x<=right)return true;const dx=x-cx,dy=y-archCy;return dy<=0 && dx*dx+dy*dy<=r*r;}return Math.abs(x-cx)<=w/2 && Math.abs(y-cy)<=h/2;}function pointInDangerRing(x,y,safeW,safeH,cutW,cutH){return pointInPreviewShape(x,y,cutW,cutH) && !pointInPreviewShape(x,y,safeW,safeH);}function rectTouchesDangerZone(cx,cy,w,h,a,safeW,safeH,cutW,cutH){const pts=corners(cx,cy,w,h,a);const mids=[mid(pts[0],pts[1]),mid(pts[1],pts[2]),mid(pts[2],pts[3]),mid(pts[3],pts[0]),{x:cx,y:cy}];for(const p of pts.concat(mids)){if(pointInDangerRing(p.x,p.y,safeW,safeH,cutW,cutH)) return true;}return false;}window.__lunyCheckDangerZoneHit=function(){const edge=String(getEdgeOption()||'off').toLowerCase();if(['on','white','whiteedge','white-edge','border','edge','color','edgecolor','fullcolor'].includes(edge)) return false;const W=cG.width,H=cG.height,b=BLEED_CM*CM2PX,gap=GAP_CM*CM2PX;const cutW=W-2*b,cutH=H-2*b;const safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);if(iconImg){const w=iconImg.width*iconScale,h=iconImg.height*iconScale;if(rectTouchesDangerZone(cG.width/2+iconOffsetX,cG.height/2+iconOffsetY,w,h,iconAngle,safeW,safeH,cutW,cutH)) return true;}if(textStr){const fontPx=textSizeCM*CM2PX*textScale;const m=measureTextBox(textStr,fontPx);if(rectTouchesDangerZone(cG.width/2+textOffsetX,cG.height/2+textOffsetY,m.w,m.h,textAngle,safeW,safeH,cutW,cutH)) return true;}let compositeHits=0;for(let t=0;t<=1.0001;t+=0.2){const ww=safeW+(cutW-safeW)*t,hh=safeH+(cutH-safeH)*t;const pts=sampleShapeBoundaryPoints(ww,hh,180);for(const p of pts){if(!pointInDangerRing(p.x,p.y,safeW,safeH,cutW,cutH)) continue;if(photoPointHasCompositeContent(p.x,p.y)){compositeHits++;if(compositeHits>=2) return true;}}}return false;};function getBleedRiskStatus(){
  if(shape.value==='custom'){
    const customData=lunyCustomComputeCutline();
    if(!customData)return{level:2,zone:'custom',title:'客製化形狀需要可辨識的主圖、QR 圖或文字，才能產生刀線。',important:true};
    if(customData.minAngle<LUNY_CUSTOM_MIN_ANGLE_DEG-.25)return{level:2,zone:'custom',title:'客製刀線仍有小於 50° 的銳角，請簡化圖案細節。',important:true};
    return{level:0,zone:'custom',title:`客製刀線已套用：平滑、最小角度 ${customData.minAngle.toFixed(1)}°、圖案外至少 2mm。`,important:false};
  }
  const edge=String(getEdgeOption()||'off').toLowerCase();
  const isWhite=['on','white','whiteedge','white-edge','border','edge'].includes(edge);
  const isColor=['color','edgecolor','fullcolor'].includes(edge);

  if(isWhite){
    window.__lunyDangerZoneHit=false;
    return{level:0,zone:'white-edge',title:'已選擇保留白邊，外圈白邊會被視為設計的一部分。',important:false};
  }
  if(isColor){
    window.__lunyDangerZoneHit=false;
    return{level:0,zone:'bleed',title:'已選擇滿版底色 / 邊框顏色，系統會以指定顏色補滿出血區。',important:false};
  }

  // 預設原始預覽仍必須偵測裁切線內側 2.5mm 危險區。
  const danger=!!(typeof window.__lunyCheckDangerZoneHit==='function'&&window.__lunyCheckDangerZoneHit());
  window.__lunyDangerZoneHit=danger;
  if(danger){
    return{level:1,zone:'danger',title:'有圖文內容碰到裁切線內側 2.5mm 危險區域，請再往內縮。',important:true};
  }

  // 畫面維持原始狀態，但正式印刷檔會自動由裁切線內側 1mm 延伸至裁切線外 2mm。
  return{level:0,zone:'cut',title:'目前為原始成品預覽；正式印刷檔會自動抓裁切線內側 1mm，延伸至裁切線外 2mm 製作出血。',important:false};
}let __lunyBleedCancelUntil=0;
let __lunyBleedApprovedUntil=0;
let __lunyBleedUserCancelled=false;
let __lunyBleedPromptOpen=false;
const LUNY_BLEED_APPROVE_MS=120000;
function approveBleedRiskTemporarily(){
  __lunyBleedUserCancelled=false;
  __lunyBleedApprovedUntil=Date.now()+LUNY_BLEED_APPROVE_MS;
}
function cancelBleedRiskTemporarily(){
  // 只阻擋同一輪 pointerdown / mousedown / click / printcut 連續事件。
  // 不要永久記住取消，否則客戶調整圖片後再按儲存會被一直擋住。
  __lunyBleedUserCancelled=true;
  __lunyBleedApprovedUntil=0;
  __lunyBleedCancelUntil=Date.now()+1800;
}
function hasBleedRiskApproval(){return Date.now()<__lunyBleedApprovedUntil;}
function isBleedRiskRecentlyCancelled(){
  if(Date.now()<__lunyBleedCancelUntil) return true;
  __lunyBleedUserCancelled=false;
  return false;
}

window.lunyResetBleedRiskDecision=function(){
  __lunyBleedUserCancelled=false;
  __lunyBleedApprovedUntil=0;
  __lunyBleedCancelUntil=0;
};

function validateDesignBeforeExport(action,opts){
  opts=opts||{};
  const ai=lunyAIWorkflowResult();if(ai)return ai.canProceed;
  const manual=!!opts.manual;
  const silent=!!opts.silent;

  if(shape.value==='custom'){
    const customStatus=getBleedRiskStatus();
    if(customStatus.level>=2){
      if(manual&&!silent)alert(customStatus.title);
      return false;
    }
  }

  // 取消後，只擋同一輪事件 / 產檔 / 自動重試；下一次客戶再按儲存要能重新判定。
  if(isBleedRiskRecentlyCancelled()){
    return false;
  }

  // 正式產檔必須與畫面上的印前檔案檢查共用同一個結果。
  // READY、已套用裁白邊方案、已接受警告或已選檔案整理，皆由 canProceed 決定；
  // 解析度不足、白邊未處理及尚未接受的警告仍維持阻擋。
  const preflightResult=lunyGetPreflightResult();
  if(preflightResult&&preflightResult.canProceed){
    approveBleedRiskTemporarily();
    return true;
  }

  // 正式輸出不得使用另一套舊出血規則覆蓋印前檢查結果。
  if(!manual)return false;

  // 已確認過，後續產檔 / 上傳 / 自動重試直接放行，不重複跳窗。
  if(hasBleedRiskApproval()){
    return true;
  }

  // 避免 pointerdown/mousedown/click 同一輪重複開 confirm。
  if(__lunyBleedPromptOpen){
    return false;
  }

  const st=getBleedRiskStatus();
  if(st.level<=0){
    approveBleedRiskTemporarily();
    return true;
  }

  if(silent){
    return false;
  }

  __lunyBleedPromptOpen=true;
  let ok=false;
  try{
    if(st.zone==='danger'){
      ok=confirm('有圖文內容碰到裁切線內側 2.5mm 危險區域。\n\n成品裁切可能有 1–2mm 誤差，建議將文字 / Logo / QR Code 往內移到綠線內。\n\n仍要繼續嗎？');
    }else if(st.level>=2){
      ok=confirm('目前圖片只到紅色裁切線，沒有延伸到灰線，成品邊緣很可能出現白邊。\n\n建議將圖片放大到最外圈灰線，或勾選「套用滿版底色 / 邊框顏色」，或改成「加白邊」。\n\n仍要繼續嗎？');
    }else{
      ok=confirm('目前圖片未覆蓋滿版範圍。\n\n若想做滿版貼紙，請放大圖片或套用滿版底色；文字 / Logo / QR Code 請留在綠線內。\n\n仍要繼續嗎？');
    }
  }finally{
    __lunyBleedPromptOpen=false;
  }

  if(!ok){
    cancelBleedRiskTemporarily();
    return false;
  }

  approveBleedRiskTemporarily();
  return true;
}
function isLunySaveLikeButton(el){
  // v7.9.13：不再用全域 click / pointerdown 攔截所有按鈕。
  // 刪除設計、前往結帳、選購其他商品都不應該觸發出血提示。
  // 出血確認只由頁面 saveDesignToGAS() 在真正儲存前主動呼叫 lunyConfirmBleedBeforeSave()。
  return !!(el && el.id === 'saveDesignBtn');
}
window.lunyConfirmBleedBeforeSave=function(){
  return validateDesignBeforeExport('external-save',{manual:true});
};
window.lunyHasBleedRiskApproval=function(){
  return hasBleedRiskApproval();
};
window.lunyResetBleedRiskDecision=window.lunyResetBleedRiskDecision||function(){
  try{
    __lunyBleedApprovedUntil=0;
    __lunyBleedCancelUntil=0;
    __lunyBleedUserCancelled=false;
  }catch(e){}
};
function addLunyRiskShapePath(ctx,shapeValue,cx,cy,w,h,cm2px){if(shapeValue==='custom'&&lunyCustomAddPath(ctx,w,h,cm2px))return;const s=shapeValue;const rpx=0.1*cm2px;if(s==='circle'){const r=Math.min(w,h)/2;ctx.arc(cx,cy,r,0,Math.PI*2);}else if(s==='roundrect'){const x=cx-w/2,y=cy-h/2;roundedRectPath(ctx,x,y,w,h,rpx);ctx.closePath();}else if(s==='ellipse'){ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);}else if(s==='arch'){const x=cx-w/2,y=cy-h/2;archPath(ctx,x,y,w,h,cm2px);ctx.closePath();}}function drawProductPreviewCrop(ctx,canvas,cm2px){
  const W=canvas.width,H=canvas.height,b=BLEED_CM*cm2px,cx=W/2,cy=H/2,cutW=W-2*b,cutH=H-2*b;

  // 成品外圍使用透明網格背景，讓客人知道這不是成品本體。
  ctx.save();
  ctx.beginPath();
  ctx.rect(0,0,W,H);
  addLunyRiskShapePath(ctx,shape.value,cx,cy,cutW,cutH,cm2px);
  ctx.clip('evenodd');
  drawCheckerboard(ctx,0,0,W,H,16,'#f7f7f7','#e9e9e9');
  ctx.restore();

  // 僅保留灰色外框，不再顯示白邊與陰影。
  ctx.save();
  ctx.beginPath();
  addLunyRiskShapePath(ctx,shape.value,cx,cy,cutW,cutH,cm2px);
  ctx.lineWidth=Math.max(1.6,0.014*cm2px);
  ctx.strokeStyle='rgba(107,114,128,0.78)';
  ctx.stroke();
  ctx.restore();
}function drawProductWhiteEdgePreview(ctx,canvas,cm2px){if(getEdgeOption()!=='on')return;const W=canvas.width,H=canvas.height,b=BLEED_CM*cm2px,gap=GAP_CM*cm2px,cx=W/2,cy=H/2,cutW=W-2*b,cutH=H-2*b,safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);ctx.save();ctx.fillStyle='#ffffff';ctx.beginPath();addLunyRiskShapePath(ctx,shape.value,cx,cy,cutW,cutH,cm2px);addLunyRiskShapePath(ctx,shape.value,cx,cy,safeW,safeH,cm2px);ctx.fill('evenodd');ctx.restore();}const __lunyIconPixelCache=new WeakMap();function getIconPixelInfo(){if(!iconImg)return null;let cached=__lunyIconPixelCache.get(iconImg);if(cached)return cached;try{const pc=document.createElement('canvas');pc.width=iconImg.width;pc.height=iconImg.height;const pctx=pc.getContext('2d',{willReadFrequently:true});pctx.drawImage(iconImg,0,0,iconImg.width,iconImg.height);cached={w:iconImg.width,h:iconImg.height,data:pctx.getImageData(0,0,iconImg.width,iconImg.height).data};__lunyIconPixelCache.set(iconImg,cached);return cached;}catch(e){return null;}}function previewPointToIconPixel(x,y){if(!iconImg)return null;const cx=cG.width/2+iconOffsetX,cy=cG.height/2+iconOffsetY;const v=rot(x-cx,y-cy,-iconAngle);const ix=v.x/Math.max(0.0001,iconScale)+iconImg.width/2;const iy=v.y/Math.max(0.0001,iconScale)+iconImg.height/2;if(ix<0||iy<0||ix>=iconImg.width||iy>=iconImg.height)return null;return{x:Math.floor(ix),y:Math.floor(iy)};}function iconContainsPreviewPoint(x,y){if(!iconImg)return false;const p=previewPointToIconPixel(x,y);if(!p)return false;const info=getIconPixelInfo();if(!info){return pointInRotRect(x,y,cG.width/2+iconOffsetX,cG.height/2+iconOffsetY,iconImg.width*iconScale,iconImg.height*iconScale,iconAngle);}const idx=(p.y*info.w+p.x)*4;return isVisibleColorPixel(info.data[idx],info.data[idx+1],info.data[idx+2],info.data[idx+3]);}function textContainsPreviewPoint(x,y){if(!textStr)return false;const fontPx=textSizeCM*CM2PX*textScale;const m=measureTextBox(textStr,fontPx);return pointInRotRect(x,y,cG.width/2+textOffsetX,cG.height/2+textOffsetY,m.w,m.h,textAngle);}function makeDangerZoneMaskData(W,H,cx,cy,cutW,cutH,safeW,safeH,cm2px){const m=document.createElement('canvas');m.width=W;m.height=H;const mctx=m.getContext('2d',{willReadFrequently:true});mctx.fillStyle='#000';mctx.beginPath();addLunyRiskShapePath(mctx,shape.value,cx,cy,cutW,cutH,cm2px);mctx.fill();mctx.globalCompositeOperation='destination-out';mctx.beginPath();addLunyRiskShapePath(mctx,shape.value,cx,cy,safeW,safeH,cm2px);mctx.fill();return mctx.getImageData(0,0,W,H).data;}function contentTouchesDangerZone(canvas,cm2px){if(!canvas)return false;const W=canvas.width,H=canvas.height,b=BLEED_CM*cm2px,gap=GAP_CM*cm2px,cx=W/2,cy=H/2,cutW=W-2*b,cutH=H-2*b,safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);if(W<20||H<20)return false;const mask=makeDangerZoneMaskData(W,H,cx,cy,cutW,cutH,safeW,safeH,cm2px);const step=Math.max(2,Math.floor(Math.min(W,H)/180));for(let y=0;y<H;y+=step){const row=y*W;for(let x=0;x<W;x+=step){const idx=(row+x)*4;if(mask[idx+3]<8)continue;const px=x+0.5,py=y+0.5;if(photoContainsPreviewPoint(px,py)||iconContainsPreviewPoint(px,py)||textContainsPreviewPoint(px,py)){return true;}}}return false;}function drawDangerZoneLabel(ctx,W,H,b,cm2px){const label='⚠ 危險區域';const fontPx=Math.max(12,Math.min(18,0.16*cm2px));ctx.save();ctx.font=`700 ${fontPx}px "Noto Sans TC", sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';const textW=ctx.measureText(label).width;const padX=fontPx*0.75,padY=fontPx*0.35;const boxW=textW+padX*2,boxH=fontPx+padY*2;const x=W/2-boxW/2,y=b+Math.max(4,0.04*cm2px);ctx.fillStyle='#D3162D';ctx.beginPath();roundedRectPath(ctx,x,y,boxW,boxH,boxH/2);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(label,W/2,y+boxH/2);ctx.restore();}function lunyHasCutRisk(result){
  if(!result)return false;
  if(typeof result.cutRiskDetected==='boolean')return result.cutRiskDetected;
  return !!(result.autoFix==='MOVE_IMPORTANT_CONTENT'||
    result.flattenedRisk&&(result.flattenedRisk.danger||result.flattenedRisk.caution));
}
let __lunyLastConfirmedCutRisk=false;
window.LUNY_hasCutRisk=lunyHasCutRisk;
function lunyCutRiskOverlay(show){
  let overlay=document.getElementById('lunyCutRiskOverlay');
  if(!overlay&&show&&cG&&cG.parentElement){
    overlay=document.createElement('canvas');
    overlay.id='lunyCutRiskOverlay';
    overlay.setAttribute('aria-hidden','true');
    overlay.setAttribute('data-html2canvas-ignore','true');
    cG.parentElement.appendChild(overlay);
    const align=()=>{
      overlay.style.left=(cG.offsetLeft+cG.clientLeft)+'px';
      overlay.style.top=(cG.offsetTop+cG.clientTop)+'px';
      overlay.style.width=cG.clientWidth+'px';
      overlay.style.height=cG.clientHeight+'px';
    };
    overlay.lunyAlign=align;
    if(typeof ResizeObserver==='function')new ResizeObserver(align).observe(cG);
    window.addEventListener('resize',align);
  }
  if(overlay){overlay.style.display=show?'block':'none';if(show)overlay.lunyAlign();}
  return overlay;
}
function drawImportantSafetyRiskMask(ctx,canvas,cm2px){
  const forced=!!document.getElementById('importantContentMode')?.checked;
  const preflight=window.__LUNY_PREFLIGHT_LAST_RESULT__;
  const hit=lunyHasCutRisk(preflight);
  const caution=hit&&preflight?.autoFix!=='MOVE_IMPORTANT_CONTENT';
  lunyUpdateSafetyDistanceBadge(forced||hit,caution);
  const riskOverlay=lunyCutRiskOverlay(forced||hit);
  if(!forced && !hit) return;
  const W=canvas.width,H=canvas.height,b=BLEED_CM*cm2px,gap=GAP_CM*cm2px,cx=W/2,cy=H/2,cutW=W-2*b,cutH=H-2*b,safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);
  if(riskOverlay){
    if(riskOverlay.width!==W)riskOverlay.width=W;
    if(riskOverlay.height!==H)riskOverlay.height=H;
    const riskCtx=riskOverlay.getContext('2d');
    riskCtx.clearRect(0,0,W,H);
    riskCtx.fillStyle='rgba(239,68,68,0.30)';
    riskCtx.beginPath();
    addLunyRiskShapePath(riskCtx,shape.value,cx,cy,cutW,cutH,cm2px);
    addLunyRiskShapePath(riskCtx,shape.value,cx,cy,safeW,safeH,cm2px);
    riskCtx.fill('evenodd');
  }

  ctx.save();
  ctx.strokeStyle=caution?'rgba(22,163,74,0.92)':'rgba(211,22,45,0.78)';
  ctx.lineWidth=Math.max(2,0.018*cm2px);
  ctx.setLineDash([8,8]);
  ctx.beginPath();
  addLunyRiskShapePath(ctx,shape.value,cx,cy,safeW,safeH,cm2px);
  ctx.stroke();
  ctx.restore();

}function shouldShowSafetyGuides(){return !!document.getElementById('safetyGuideToggle')?.checked;}
let __lunySafetyDistanceBadge=null;
function lunyUpdateSafetyDistanceBadge(show,caution){
  const anchor=cG;
  const parent=anchor&&anchor.parentElement;
  if(!parent)return;
  let badge=__lunySafetyDistanceBadge||document.getElementById('lunySafetyDistanceBadge');
  if(!badge){
    if(getComputedStyle(parent).position==='static')parent.style.position='relative';
    badge=document.createElement('div');
    badge.id='lunySafetyDistanceBadge';
    badge.setAttribute('role','status');
    badge.setAttribute('aria-live','polite');
    badge.setAttribute('data-html2canvas-ignore','true');
    badge.innerHTML='<strong>⚠ 裁切風險區</strong><span>此範圍內容將可能被裁切</span>';
    anchor.before(badge);
    __lunySafetyDistanceBadge=badge;
    const align=()=>{
      badge.style.width=anchor.getBoundingClientRect().width+'px';
      const overlay=document.getElementById('lunyCutRiskOverlay');
      if(overlay&&overlay.lunyAlign)overlay.lunyAlign();
    };
    badge.lunyAlign=align;
    if(typeof ResizeObserver==='function')new ResizeObserver(align).observe(anchor);
    window.addEventListener('resize',align);
  }
  // Reserve a dedicated checkerboard header above the artwork, in normal flow.
  // The artwork canvas retains its dimensions and pointer coordinate mapping.
  badge.style.display='flex';
  badge.style.visibility=show?'visible':'hidden';
  badge.setAttribute('aria-hidden',show?'false':'true');
  anchor.classList.toggle('luny-cut-risk-header-visible',show);
  badge.lunyAlign();
}
let __lunyPreviewRAF=0;
let __lunyInteractiveDraw=false;
let __lunyInteractiveTimer=0;
let __lunyPointerInteractive=false;
let __lunyUiInputActive=false;
let __lunyUiInputTimer=0;
let __lunyUiInputEventActive=false;
let lunyPhotoZoomControls;
let lunyPhotoZoomImage;
let lunyPhotoZoomBaseCm=0;
// The initial preview renders before the preflight action handlers are bound.
let lunySelectedPreflightLabel='';
function lunySyncInteractiveDraw(){
  __lunyInteractiveDraw=__lunyPointerInteractive||__lunyUiInputActive;
}
function lunyBeginInteractiveDraw(){
  lunyCancelConfirmedAutoAdd();
  __lunyPointerInteractive=true;
  lunySyncInteractiveDraw();
  if(__lunyInteractiveTimer){clearTimeout(__lunyInteractiveTimer);__lunyInteractiveTimer=0;}
}
function lunyEndInteractiveDraw(delay){
  if(__lunyInteractiveTimer)clearTimeout(__lunyInteractiveTimer);
  __lunyInteractiveTimer=setTimeout(function(){
    __lunyPointerInteractive=false;
    lunySyncInteractiveDraw();
    __lunyInteractiveTimer=0;
    drawPreview();
  },Math.max(0,delay||0));
}
function scheduleDrawPreview(){
  if(__lunyPreviewRAF)return;
  __lunyPreviewRAF=requestAnimationFrame(function(){
    __lunyPreviewRAF=0;
    drawPreview();
  });
}
function scheduleUiInputPreviewDraw(){
  __lunyUiInputActive=true;
  lunySyncInteractiveDraw();
  scheduleDrawPreview();
  if(__lunyUiInputTimer)clearTimeout(__lunyUiInputTimer);
  __lunyUiInputTimer=setTimeout(function(){
    __lunyUiInputTimer=0;
    __lunyUiInputActive=false;
    lunySyncInteractiveDraw();
    drawPreview();
  },120);
}
function lunyMarkUiInputEvent(){
  __lunyUiInputEventActive=true;
  Promise.resolve().then(function(){__lunyUiInputEventActive=false;});
}
document.addEventListener('input',lunyMarkUiInputEvent,true);
document.addEventListener('change',lunyMarkUiInputEvent,true);
function lunyEnsureWhiteEdgeBadge(){
  if(__lunyWhiteEdgeBadge&&__lunyWhiteEdgeBadge.isConnected)return __lunyWhiteEdgeBadge;
  const parent=cG&&cG.parentElement;if(!parent)return null;
  if(getComputedStyle(parent).position==='static')parent.style.position='relative';
  const badge=document.createElement('div');badge.id='lunyWhiteEdgeBadge';
  badge.textContent='';
  badge.style.cssText='display:none;position:absolute;z-index:12;padding:5px 8px;border-radius:8px;border:1px solid #f0c36d;background:rgba(255,248,225,.96);color:#9a5a00;font-size:12px;font-weight:800;line-height:1.25;white-space:nowrap;pointer-events:none;box-shadow:0 3px 10px rgba(154,90,0,.12);';
  parent.appendChild(badge);__lunyWhiteEdgeBadge=badge;return badge;
}
let __lunyWhiteEdgeCheckTimer=0;
let __lunyWhiteEdgeLastKey='';
let __lunyWhiteEdgeLastResult=false;
function lunyWhiteEdgeStateKey(){
  const custom=__lunyCustomCutlineCache&&__lunyCustomCutlineCache.key||'';
  return[
    shape.value,cG.width,cG.height,custom,
    lunyCustomObjectId(img),Number(scale).toFixed(4),Number(offsetX).toFixed(2),Number(offsetY).toFixed(2),Number(angle).toFixed(4),
    lunyCustomObjectId(iconImg),Number(iconScale).toFixed(4),Number(iconOffsetX).toFixed(2),Number(iconOffsetY).toFixed(2),Number(iconAngle).toFixed(4),
    textStr,Number(textSizeCM).toFixed(3),Number(textScale).toFixed(4),Number(textOffsetX).toFixed(2),Number(textOffsetY).toFixed(2),Number(textAngle).toFixed(4),
    String(bg&&bg.value||''),String(backgroundColor||''),String(eyedropperColor||''),String(getEdgeOption()||'')
  ].join('|');
}
function lunyDetectVisibleWhiteEdge(){
  /* v7.9.40：白邊警示依目前即時製作狀態判斷。
   * 「保留白邊」本身是設計效果；「滿版底色／邊框顏色」會補滿外圈，兩者皆不應顯示露白警示。
   * 滿版色彩是由獨立 overlay 呈現，不能只靠離屏主 canvas 像素判斷。 */
  const edgeMode=String(getEdgeOption()||'off').toLowerCase();
  if(['on','white','whiteedge','white-edge','border','edge','color','edgecolor','fullcolor'].includes(edgeMode))return false;
  if(!img&&!iconImg&&!textStr)return false;
  if(shape.value==='custom'&&!__lunyCustomCutlineCache)return false;
  const sourceW=Math.max(1,cG.width),sourceH=Math.max(1,cG.height);
  const ratio=Math.min(1,260/Math.max(sourceW,sourceH));
  const W=Math.max(40,Math.round(sourceW*ratio)),H=Math.max(40,Math.round(sourceH*ratio));
  const cm2px=CM2PX*ratio;
  const content=document.createElement('canvas');content.width=W;content.height=H;
  const contentCtx=content.getContext('2d',{willReadFrequently:true});
  drawAll(contentCtx,content,cm2px,{includeGuides:false,includeSelection:false,showQRTestMark:false,showMinText:false,isPreview:false,useFullImage:false,autoBleedForPrint:false});

  const ring=document.createElement('canvas');ring.width=W;ring.height=H;
  const rctx=ring.getContext('2d',{willReadFrequently:true});
  const b=BLEED_CM*cm2px,cx=W/2,cy=H/2,cutW=Math.max(1,W-2*b),cutH=Math.max(1,H-2*b);
  rctx.save();
  rctx.beginPath();
  addExportShapePath(rctx,shape.value,cx,cy,cutW,cutH,cm2px);
  rctx.clip();
  rctx.beginPath();
  addExportShapePath(rctx,shape.value,cx,cy,cutW,cutH,cm2px);
  rctx.strokeStyle='#000';
  rctx.lineWidth=Math.max(2,.10*cm2px); // 裁切線內側約 0.5mm 的檢查帶
  rctx.lineJoin='round';rctx.lineCap='round';rctx.stroke();
  rctx.restore();

  const pixels=contentCtx.getImageData(0,0,W,H).data;
  const mask=rctx.getImageData(0,0,W,H).data;
  let checked=0,white=0;
  for(let i=0;i<mask.length;i+=4){
    if(mask[i+3]<24)continue;
    checked++;
    const a=pixels[i+3],rr=pixels[i],gg=pixels[i+1],bb=pixels[i+2];
    if(a<24||(rr>=242&&gg>=242&&bb>=242))white++;
  }
  if(checked<20)return false;
  return white/checked>=.04;
}
function lunyPositionWhiteEdgeBadge(badge){
  if(!badge||badge.style.display==='none'||!cG||!cG.parentElement)return;
  const parent=cG.parentElement,pr=parent.getBoundingClientRect(),cr=cG.getBoundingClientRect();
  const left=Math.max(4,cr.right-pr.left-badge.offsetWidth-8),top=Math.max(4,cr.top-pr.top+8);
  badge.style.left=left+'px';badge.style.top=top+'px';
}
function lunyUpdateWhiteEdgeBadge(){
  const badge=lunyEnsureWhiteEdgeBadge();if(!badge)return;
  if(__lunyInteractiveDraw){
    if(__lunyWhiteEdgeCheckTimer)clearTimeout(__lunyWhiteEdgeCheckTimer);
    __lunyWhiteEdgeCheckTimer=setTimeout(lunyUpdateWhiteEdgeBadge,140);
    return;
  }
  const key=lunyWhiteEdgeStateKey();
  if(key===__lunyWhiteEdgeLastKey){
    badge.style.display=__lunyWhiteEdgeLastResult?'block':'none';
    if(__lunyWhiteEdgeLastResult)requestAnimationFrame(()=>lunyPositionWhiteEdgeBadge(badge));
    return;
  }
  if(__lunyWhiteEdgeCheckTimer)clearTimeout(__lunyWhiteEdgeCheckTimer);
  __lunyWhiteEdgeCheckTimer=setTimeout(function(){
    __lunyWhiteEdgeCheckTimer=0;
    // 延遲期間可能又縮放、移動或切換填滿模式；一律以執行當下的最新狀態為準，避免舊結果覆蓋新畫面。
    const latestKey=lunyWhiteEdgeStateKey();
    let show=false;
    try{show=lunyDetectVisibleWhiteEdge();}catch(err){console.warn('[LUNY] 露白檢查失敗：',err);}
    __lunyWhiteEdgeLastKey=latestKey;__lunyWhiteEdgeLastResult=show;
    badge.style.display=show?'block':'none';
    if(show)requestAnimationFrame(()=>lunyPositionWhiteEdgeBadge(badge));
  },90);
}
function lunyEnsurePhotoZoom(){
  if(lunyPhotoZoomControls)return lunyPhotoZoomControls;
  const root=document.createElement('div');
  root.id='lunyPhotoZoom';
  root.innerHTML=`<div class="luny-photo-zoom-title">
    <label for="lunyPhotoZoomRange">圖案縮放</label>
    <span id="lunyPhotoZoomValue" aria-hidden="true"></span>
  </div><div class="luny-photo-zoom-controls">
    <button type="button" aria-label="縮小圖案" data-zoom-step="-5">−</button>
    <input id="lunyPhotoZoomRange" type="range" step="1">
    <button type="button" aria-label="放大圖案" data-zoom-step="5">＋</button>
  </div>`;
  const style=document.createElement('style');
  style.textContent=`
    #lunyPhotoZoom{width:100%;max-width:638px;box-sizing:border-box;margin:8px auto;padding:8px 12px;border:1px solid #d7dce2;border-radius:10px;background:#fff;color:#1f2937}
    #lunyPhotoZoom[hidden],html[data-luny-preview-tab="material"] #lunyPhotoZoom,html[data-luny-preview-tab="application"] #lunyPhotoZoom,.luny-ai-direct-flow #lunyPhotoZoom{display:none!important}
    #lunyPhotoZoom .luny-photo-zoom-title,#lunyPhotoZoom .luny-photo-zoom-controls{display:flex;align-items:center;justify-content:space-between;gap:8px}
    #lunyPhotoZoom .luny-photo-zoom-title{font-size:13px;font-weight:700}
    #lunyPhotoZoomValue{font-variant-numeric:tabular-nums}
    #lunyPhotoZoomRange{flex:1;width:auto;min-width:0;max-width:none;min-height:40px;margin:0;padding:0;accent-color:#2563eb}
    #lunyPhotoZoom button{display:grid;place-items:center;flex:0 0 40px;min-height:40px;padding:0;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#1f2937;font-size:18px;cursor:pointer}
    #lunyPhotoZoom button:disabled{opacity:.45;cursor:default}
    #lunyPhotoZoom :focus-visible{outline:2px solid #2563eb;outline-offset:2px}
  `;
  document.head.appendChild(style);
  const anchor=document.getElementById('lunyPreviewCanvasFrame')||cG;
  anchor.insertAdjacentElement('beforebegin',root);
  const range=root.querySelector('input');
  const value=root.querySelector('#lunyPhotoZoomValue');
  const buttons=Array.from(root.querySelectorAll('button'));

  function setZoom(){
    if(!img||shape.value==='custom'||root.hidden)return;
    const next=lunyPhotoZoomBaseCm*CM2PX*range.valueAsNumber/100;
    if(!Number.isFinite(next)||Math.abs(next-scale)<1e-8)return;
    lunyBeginInteractiveDraw();
    activeTarget='photo';
    scale=next;
    scheduleDrawPreview();
    lunyEndInteractiveDraw(120);
  }

  range.addEventListener('input',setZoom);
  range.addEventListener('change',()=>{if(__lunyPointerInteractive)lunyEndInteractiveDraw(0);});
  buttons.forEach(button=>button.addEventListener('click',()=>{
    range.valueAsNumber+=Number(button.dataset.zoomStep);
    setZoom();
  }));
  lunyPhotoZoomControls={root,range,value,buttons};
  return lunyPhotoZoomControls;
}

function lunyUpdatePhotoZoom(result){
  const visible=!!img&&shape.value!=='custom'&&!result.aiWorkflow&&mainUploadReadyVersion>0&&mainUploadReadyVersion===mainUploadVersion;
  if(!visible){
    if(lunyPhotoZoomControls)lunyPhotoZoomControls.root.hidden=true;
    return;
  }
  const {root,range,value,buttons}=lunyEnsurePhotoZoom();
  if(lunyPhotoZoomImage!==img){
    lunyPhotoZoomImage=img;
    lunyPhotoZoomBaseCm=scale/CM2PX;
  }
  const base=lunyPhotoZoomBaseCm*CM2PX;
  const percent=Math.max(1,Math.round(100*scale/base));
  const min=Math.min(percent,Math.max(25,Math.ceil(100*MIN_MAIN/base)));
  const max=Math.max(percent,Math.min(250,Math.floor(100*MAX_MAIN/base)));
  if(range.min!==String(min))range.min=String(min);
  if(range.max!==String(max))range.max=String(max);
  if(range.valueAsNumber!==percent)range.valueAsNumber=percent;
  const label=percent+'%';
  if(value.textContent!==label){
    value.textContent=label;
    range.setAttribute('aria-valuetext',label);
  }
  buttons[0].disabled=percent<=min;
  buttons[1].disabled=percent>=max;
  root.hidden=false;
}

function drawPreview(){
  if(__lunyUiInputEventActive){
    scheduleUiInputPreviewDraw();
    return;
  }
  lunyEnsureGuideControls();
  resizePreviewCanvas();
  ctxG.imageSmoothingEnabled=true;
  ctxG.imageSmoothingQuality=__lunyInteractiveDraw?'medium':'high';
  const showGuides=shouldShowSafetyGuides();
  handles=drawAll(ctxG,cG,CM2PX,{includeGuides:showGuides,includeSelection:shape.value!=='custom',showQRTestMark:showQRTest,showMinText:showTestText,isPreview:true,useFullImage:false});
  if(!showGuides){drawProductWhiteEdgePreview(ctxG,cG,CM2PX);drawProductPreviewCrop(ctxG,cG,CM2PX);}
  lunyUpdatePreflight();
  drawImportantSafetyRiskMask(ctxG,cG,CM2PX);
  lunyCustomUpdateControlUI();
  lunyUpdateWhiteEdgeBadge();
  const qrBtn=document.getElementById('testQR');
  const txtBtn=document.getElementById('toggleText');
  if(qrBtn)qrBtn.setAttribute('aria-pressed',String(!!showQRTest));
  if(txtBtn)txtBtn.setAttribute('aria-pressed',String(!!showTestText));
}
window.drawPreview=drawPreview;
window.LUNY_clearPreviewSelection=function(){
  activeTarget=null;
  handles=null;
  drawPreview();
  return true;
};
function lunyFitPreviewDisplay(){
  const frame=document.getElementById('lunyPreviewCanvasFrame');
  if(!frame||!frame.clientWidth||!frame.clientHeight)return;
  const maxW=Math.max(1,frame.clientWidth-24),maxH=Math.max(1,frame.clientHeight-64);
  const factor=Math.min(maxW/cG.width,maxH/cG.height);
  const values={width:(cG.width*factor).toFixed(3)+'px',height:(cG.height*factor).toFixed(3)+'px'};
  for(const name of ['width','height'])if(cG.style.getPropertyValue(name)!==values[name])cG.style.setProperty(name,values[name],'important');
  const label=document.getElementById('lunyPreviewActualSize');
  const size=lunyGetEffectiveSizeCm();
  const copy='成品尺寸：'+Number(size.widthCm)+' × '+Number(size.heightCm)+' cm｜畫面依比例縮放，非實際大小';
  if(label&&label.textContent!==copy)label.textContent=copy;
}
window.LUNY_fitPreviewDisplay=lunyFitPreviewDisplay;
function resizePreviewCanvas(){
  const size=lunyGetEffectiveSizeCm();
  const wcm=Math.max(.01,Number(size.widthCm)||1);
  const hcm=Math.max(.01,Number(size.heightCm)||1);
  const targetPpi=lunyGetTargetPreviewPpi(wcm,hcm);
  const nextCM2PX=targetPpi/2.54;
  const densityRatio=nextCM2PX/CM2PX;

  // PPI 跨級時，同步換算所有以畫布像素儲存的位置與圖片比例，
  // 讓 500／400／300 PPI 切換不會改變客戶已排好的實際尺寸與位置。
  if(Number.isFinite(densityRatio)&&Math.abs(densityRatio-1)>.0001){
    if(img){
      scale*=densityRatio;
      offsetX*=densityRatio;
      offsetY*=densityRatio;
    }
    if(iconImg){
      iconScale*=densityRatio;
      iconOffsetX*=densityRatio;
      iconOffsetY*=densityRatio;
    }
    if(textStr){
      textOffsetX*=densityRatio;
      textOffsetY*=densityRatio;
    }
    CM2PX=nextCM2PX;
    __lunyCustomLayoutFrame=null;
    if(typeof lunyCustomInvalidateCutline==='function')lunyCustomInvalidateCutline();
  }else{
    CM2PX=nextCM2PX;
  }

  const nextW=Math.max(1,Math.round((wcm+2*BLEED_CM)*CM2PX));
  const nextH=Math.max(1,Math.round((hcm+2*BLEED_CM)*CM2PX));
  if(cG.width!==nextW)cG.width=nextW;
  if(cG.height!==nextH)cG.height=nextH;

  lunyFitPreviewDisplay();
  cG.dataset.previewPpi=String(targetPpi);
}
function renderExportCanvas(includeGuides,useFullImage,productionMode){const size=lunyGetEffectiveSizeCm();const spec=lunyResolveExportSpec(size.widthCm,size.heightCm,!!productionMode);const exportCm2Px=spec.actualPpi/2.54;const out=document.createElement('canvas');out.width=spec.pxW;out.height=spec.pxH;out.__lunyExportPpi=spec.actualPpi;out.__lunyExportSpec=spec;const octx=out.getContext('2d');octx.imageSmoothingEnabled=true;octx.imageSmoothingQuality='high';drawAll(octx,out,exportCm2Px,{includeGuides:!!includeGuides,includeSelection:false,showQRTestMark:showQRTest,showMinText:showMinText,isPreview:false,useFullImage:!!useFullImage,autoBleedForPrint:!!productionMode});return out;}function addExportShapePath(ctx,shapeValue,cx,cy,w,h,cm2px){if(shapeValue==='custom'&&lunyCustomAddPath(ctx,w,h,cm2px))return;const s=shapeValue;const rpx=0.1*cm2px;if(s==='circle'){const r=Math.min(w,h)/2;ctx.arc(cx,cy,r,0,Math.PI*2);}else if(s==='roundrect'){const x=cx-w/2;const y=cy-h/2;roundedRectPath(ctx,x,y,w,h,rpx);ctx.closePath();}else if(s==='ellipse'){ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);}else if(s==='arch'){const x=cx-w/2;const y=cy-h/2;archPath(ctx,x,y,w,h,cm2px);ctx.closePath();}else{const x=cx-w/2;const y=cy-h/2;roundedRectPath(ctx,x,y,w,h,rpx);ctx.closePath();}}function clearOutsideExportShape(ctx,W,H,shapeValue,cx,cy,bleedW,bleedH,cm2px){ctx.save();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.rect(0,0,W,H);addExportShapePath(ctx,shapeValue,cx,cy,bleedW,bleedH,cm2px);ctx.fill('evenodd');ctx.restore();}function drawPrintWhiteEdgeArea(ctx,shapeValue,cx,cy,bleedW,bleedH,safeW,safeH,cm2px){ctx.save();ctx.fillStyle='#ffffff';ctx.beginPath();addExportShapePath(ctx,shapeValue,cx,cy,bleedW,bleedH,cm2px);addExportShapePath(ctx,shapeValue,cx,cy,safeW,safeH,cm2px);ctx.fill('evenodd');ctx.restore();}function lunyCustomAddTechnicalCutPath(ctx,baseW,baseH,cm2px,technicalMarginPx){
  const data=lunyCustomComputeCutline();
  if(!data)return false;
  /* 5mm = 實際裁切線外側 3mm；辨識線供後續 Adobe 腳本讀取。 */
  const normalized=data.pointsByOffset[5]||data.pointsByOffset[lunyCustomNearestOffset(5)];
  if(!normalized||normalized.length<3)return false;
  const b=BLEED_CM*cm2px;
  const baseCutW=Math.max(1,baseW-2*b),baseCutH=Math.max(1,baseH-2*b);
  const left=technicalMarginPx+b,top=technicalMarginPx+b;
  ctx.moveTo(left+normalized[0].x*baseCutW,top+normalized[0].y*baseCutH);
  for(let i=1;i<normalized.length;i++)ctx.lineTo(left+normalized[i].x*baseCutW,top+normalized[i].y*baseCutH);
  ctx.closePath();
  return true;
}
function drawCustomCutlineDetectionLine(ctx,baseW,baseH,cm2px,exportPpi,technicalMarginPx){
  if(shape.value!=='custom')return false;
  ctx.save();
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.filter='none';
  ctx.setLineDash([]);ctx.lineJoin='round';ctx.lineCap='round';
  ctx.beginPath();
  const ok=lunyCustomAddTechnicalCutPath(ctx,baseW,baseH,cm2px,technicalMarginPx);
  if(ok){
    /* Canvas 無內側描邊：裁切於出血路徑內，再用 2pt 置中描邊，留下的內側半邊即為純洋紅 1pt。 */
    ctx.save();ctx.clip();ctx.strokeStyle='#FF00FF';ctx.lineWidth=(Number(exportPpi)||300)*(2/72);
    ctx.beginPath();lunyCustomAddTechnicalCutPath(ctx,baseW,baseH,cm2px,technicalMarginPx);ctx.stroke();ctx.restore();
  }
  ctx.restore();
  return ok;
}
function renderPrintCanvas(fullImage){
  const size=lunyGetEffectiveSizeCm();
  const isCustom=shape.value==='custom';
  const spec=isCustom?lunyResolveCustomPrintSpec(size.widthCm,size.heightCm):lunyResolveExportSpec(size.widthCm,size.heightCm,true);
  const exportCm2Px=spec.actualPpi/2.54;
  const basePxW=isCustom?spec.basePxW:spec.pxW;
  const basePxH=isCustom?spec.basePxH:spec.pxH;

  /* 先維持原本尺寸完成印刷內容，避免技術留白改變成品、裁切線或出血比例。 */
  const baseCanvas=document.createElement('canvas');
  baseCanvas.width=basePxW;baseCanvas.height=basePxH;
  const bctx=baseCanvas.getContext('2d');
  bctx.imageSmoothingEnabled=true;bctx.imageSmoothingQuality='high';
  drawAll(bctx,baseCanvas,exportCm2Px,{includeGuides:false,includeSelection:false,showQRTestMark:false,showMinText:false,isPreview:false,useFullImage:true,fullImage,autoBleedForPrint:true});
  const b=BLEED_CM*exportCm2Px,gap=GAP_CM*exportCm2Px;
  const cx=basePxW/2,cy=basePxH/2;
  const cutW=basePxW-2*b,cutH=basePxH-2*b;
  const bleedW=cutW+2*b,bleedH=cutH+2*b;
  const safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);
  if(getEdgeOption()==='on')drawPrintWhiteEdgeArea(bctx,shape.value,cx,cy,bleedW,bleedH,safeW,safeH,exportCm2Px);
  clearOutsideExportShape(bctx,basePxW,basePxH,shape.value,cx,cy,bleedW,bleedH,exportCm2Px);

  if(!isCustom){
    baseCanvas.__lunyExportPpi=spec.actualPpi;baseCanvas.__lunyExportSpec=spec;
    return baseCanvas;
  }

  /* 客製形狀印刷檔：四周增加單邊 1mm 白色技術留白。 */
  const out=document.createElement('canvas');
  out.width=spec.pxW;out.height=spec.pxH;
  out.__lunyExportPpi=spec.actualPpi;out.__lunyExportSpec=spec;
  out.__lunyTechnicalMarginCm=LUNY_CUSTOM_PRINT_TECH_MARGIN_CM;
  out.__lunyTechnicalMarginPx=spec.technicalMarginPx;
  const octx=out.getContext('2d');
  octx.imageSmoothingEnabled=true;octx.imageSmoothingQuality='high';
  octx.fillStyle='#ffffff';octx.fillRect(0,0,out.width,out.height);
  octx.drawImage(baseCanvas,spec.technicalMarginPx,spec.technicalMarginPx);
  drawCustomCutlineDetectionLine(octx,basePxW,basePxH,exportCm2Px,spec.actualPpi,spec.technicalMarginPx);
  baseCanvas.width=1;baseCanvas.height=1;
  return out;
}
function download(c,fn){const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download=fn;a.click();}function shapeLabel(){const map={circle:'圓形',roundrect:'矩形',ellipse:'橢圓形',arch:'拱門型',custom:'客製化形狀'};return map[shape.value]||shape.value;}function baseFileName(){const size=lunyGetEffectiveSizeCm();const w=Number(size.widthCm||0).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');const h=Number(size.heightCm||0).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');return`Luny如你所願客製化貼紙_${shapeLabel()}_${w}x${h}cm`;}function bindName(input,meta){input.addEventListener('change',()=>{const f=input.files&&input.files[0];if(meta)meta.textContent=f?`${f.name}｜準備壓縮預覽圖…`:'尚未選擇檔案';});}bindName(imgInput,imgMeta);bindName(iconInput,iconMeta);
imgInput.addEventListener('change',async e=>{
  const ticket=++mainUploadVersion;
  const file=e.target.files[0];
  const isPdf=lunyIsLabelPdf(file);
  const hadPdf=!!lunyLabelPdf;
  lunyResetLabelPdf();
  if(isPdf||hadPdf){
    mainUploadReadyVersion=0;
    img=null;
    imgFull=null;
    lunyCustomInvalidateCutline();
    drawPreview();
  }
  if(!file)return;
  let uploadStage='decode';
  try{
    if(isPdf){
      if(!window.LUNY_labelPdfSaveSupported||typeof window.LUNY_RESOLUTION_CHECKER?.clearForPdf!=='function'){
        throw new Error('PDF_MODULE_UNAVAILABLE');
      }
      window.LUNY_RESOLUTION_CHECKER.clearForPdf();
      if(imgMeta)imgMeta.textContent=file.name+'｜正在讀取 PDF…';
      const pdf={file,ticket,loadingTask:null,page:null,preview:null};
      lunyLabelPdf=pdf;
      pdf.preview=await lunyOpenLabelPdf(pdf);
      if(ticket!==mainUploadVersion){lunyReleasePdfCanvas(pdf.preview);return;}
      img=imgFull=pdf.preview;
      // The shared label UI recognizes the ｜預覽 prefix as upload completion.
      if(imgMeta)imgMeta.textContent=file.name+'｜預覽已載入（PDF），請確認文字及內嵌圖片清楚。';
    }else{
      if(imgMeta)imgMeta.textContent=file.name+'｜正在產生輕量預覽圖…';
      const info=await makePreviewImageFromFile(file,UPLOAD_PREVIEW_MAX_PX);
      if(ticket!==mainUploadVersion)return;
      img=info.preview;
      imgFull=info.full;
      setUploadMeta(imgMeta,file,info,false);
    }
    uploadStage='render';
    const W=cG.width,H=cG.height;
    if(shape.value==='custom'){
      lunyCustomInvalidateCutline();
      lunyCustomFitMainImage();
      lunyCustomGenerateAndLockCutline(true);
      activeTarget=null;
    }else{
      const targetH=shape.value==='circle'?Math.min(W,H):H;
      scale=targetH/img.height;
      offsetX=0;offsetY=0;angle=0;
      lunyCustomInvalidateCutline();
    }
    activeTarget='photo';
    mainUploadReadyVersion=ticket;
    drawPreview();
  }catch(error){
    if(ticket!==mainUploadVersion)return;
    mainUploadReadyVersion=0;
    if(isPdf){
      lunyResetLabelPdf();
      drawPreview();
      // Reset so the same corrected file can be selected again.
      if(imgInput.files?.[0]===file)imgInput.value='';
    }
    console.error('[LUNY] 圖片處理失敗',uploadStage,error);
    const message=isPdf?lunyPdfUploadError(error):uploadStage==='render'
      ?'圖片已讀取，但成品預覽產生失敗。請重新整理後再試，或聯繫客服。'
      :error?.message==='EMPTY_IMAGE_FILE'
        ?'圖片檔案沒有內容，請重新選擇。':'無法讀取這張圖片，請重新匯出為PNG或JPG後再試。';
    if(imgMeta)imgMeta.textContent='圖片載入失敗｜'+message;
    window.dispatchEvent(new CustomEvent('luny:image-load-error',{detail:{stage:uploadStage,code:error?.message}}));
    alert(message);
  }
});
iconInput.addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{if(iconMeta)iconMeta.textContent=`${f.name}｜正在產生輕量預覽圖…`;const info=await makePreviewImageFromFile(f,UPLOAD_ICON_PREVIEW_MAX_PX);iconImg=info.preview;iconFull=info.full;setUploadMeta(iconMeta,f,info,true);const targetPx=2*CM2PX;iconScale=Math.min(targetPx/iconImg.width,targetPx/iconImg.height);iconOffsetX=0;iconOffsetY=0;iconAngle=0;if(shape.value==='custom'){activeTarget=null;lunyCustomScheduleRegenerate();}else{activeTarget='icon';drawPreview();}}catch(err){console.error('[LUNY] QRcode 壓縮載入失敗：',err);if(iconMeta)iconMeta.textContent='QRcode 載入失敗，請換一張圖或降低原始檔大小';alert('QRcode 載入失敗，請換一張圖或降低原始檔大小。');}});function pickTargetAtPoint(px,py){const W=cG.width,H=cG.height,cx=W/2,cy=H/2;function getRectAndHandle(type){if(type==='text'&&textStr){const fontPx=textSizeCM*CM2PX*textScale;const m=measureTextBox(textStr,fontPx);const rc={cx:cx+textOffsetX,cy:cy+textOffsetY,w:m.w,h:m.h,a:textAngle};const pts=corners(rc.cx,rc.cy,rc.w,rc.h,rc.a);const topMid=mid(pts[0],pts[1]);const nx=topMid.x-rc.cx,ny=topMid.y-rc.cy;const len=Math.hypot(nx,ny)||1,ux=nx/len,uy=ny/len;return{rc,rot:{x:topMid.x+ux*28,y:topMid.y+uy*28}};}if(type==='icon'&&iconImg){const rc={cx:cx+iconOffsetX,cy:cy+iconOffsetY,w:iconImg.width*iconScale,h:iconImg.height*iconScale,a:iconAngle};const pts=corners(rc.cx,rc.cy,rc.w,rc.h,rc.a);const topMid=mid(pts[0],pts[1]);const nx=topMid.x-rc.cx,ny=topMid.y-rc.cy;const len=Math.hypot(nx,ny)||1,ux=nx/len,uy=ny/len;return{rc,rot:{x:topMid.x+ux*28,y:topMid.y+uy*28}};}if(type==='photo'&&img){const rc={cx:cx+offsetX,cy:cy+offsetY,w:img.width*scale,h:img.height*scale,a:angle};const pts=corners(rc.cx,rc.cy,rc.w,rc.h,rc.a);const topMid=mid(pts[0],pts[1]);const nx=topMid.x-rc.cx,ny=topMid.y-rc.cy;const len=Math.hypot(nx,ny)||1,ux=nx/len,uy=ny/len;return{rc,rot:{x:topMid.x+ux*28,y:topMid.y+uy*28}};}return null;}const order=['text','icon','photo'];for(const t of order){const info=getRectAndHandle(t);if(!info)continue;const{rc,rot}=info;if(dist({x:px,y:py},rot)<14){activeTarget=t;return t;}if(pointInRotRect(px,py,rc.cx,rc.cy,rc.w,rc.h,rc.a)){activeTarget=t;return t;}}return null;}let mode=null;let scaleCorner=-1;let startPt=null;let startState=null;
function lunyDragSensitivity(dx,dy,pointerType){
  const distance=Math.hypot(dx,dy);
  const touch=pointerType==='touch';
  if(distance<=1.5)return touch?.30:.34;
  if(distance<=5)return touch?.42:MOVE_SENSITIVITY;
  if(distance<=14)return touch?.62:.68;
  if(distance<=30)return touch?.82:.86;
  return 1;
}
cG.addEventListener('pointerdown',(e)=>{
  if(shape.value==='custom'){activeTarget=null;handles=null;mode=null;return;}
  const p=toCanvasPoint(e);const picked=pickTargetAtPoint(p.x,p.y);
  if(picked){drawPreview();}else{activeTarget=null;handles=null;mode=null;scaleCorner=-1;drawPreview();return;}
  const tgt=getTargetState();if(!tgt)return;
  cG.setPointerCapture(e.pointerId);
  lunyBeginInteractiveDraw();
  if(handles&&dist(p,handles.rot)<12){mode='rotate';startPt=p;startState={angle:tgt.angle,cx:tgt.cx,cy:tgt.cy,lastPt:p};return;}
  if(handles){for(let i=0;i<4;i++){if(dist(p,handles.corners[i])<10){mode='scale';scaleCorner=i;startPt=p;startState={cx:tgt.cx,cy:tgt.cy,w:tgt.w,h:tgt.h,angle:tgt.angle,scale:tgt.scale,lastPt:p,corner:{x:handles.corners[i].x,y:handles.corners[i].y}};return;}}}
  if(pointInRotRect(p.x,p.y,tgt.cx,tgt.cy,tgt.w,tgt.h,tgt.angle)){mode='move';startPt=p;startState={xOff:tgt.xOff,yOff:tgt.yOff,lastPt:p};}
});
cG.addEventListener('pointermove',(e)=>{
  if(shape.value==='custom')return;
  const tgt=getTargetState();if(!tgt||!mode)return;
  const p=toCanvasPoint(e);
  if(mode==='move'){
    const last=startState.lastPt||startPt;
    const dx=p.x-last.x,dy=p.y-last.y;
    const sensitivity=lunyDragSensitivity(dx,dy,e.pointerType||'mouse');
    const current=getTargetOffset();
    setTargetOffset(current.x+dx*sensitivity,current.y+dy*sensitivity);
    startState.lastPt=p;
    scheduleDrawPreview();
  }else if(mode==='scale'){
    const from=startState.corner||handles.corners[scaleCorner];const base={x:startState.cx,y:startState.cy};
    const r0=dist(from,base)||1,r1=dist(p,base),factor=r1/r0;
    applyScale(startState.scale*factor);scheduleDrawPreview();
  }else if(mode==='rotate'){
    const a0=Math.atan2(startPt.y-startState.cy,startPt.x-startState.cx);
    const a1=Math.atan2(p.y-startState.cy,p.x-startState.cx);
    setTargetAngle(startState.angle+(a1-a0));scheduleDrawPreview();
  }
});
function lunyFinishPointerInteraction(){mode=null;scaleCorner=-1;lunyEndInteractiveDraw(0);}
cG.addEventListener('pointerup',lunyFinishPointerInteraction);
cG.addEventListener('pointercancel',lunyFinishPointerInteraction);
cG.addEventListener('wheel',(e)=>{
  if(shape.value==='custom')return;
  e.preventDefault();const tgt=getTargetState();if(!tgt)return;
  lunyBeginInteractiveDraw();
  const factor=(e.deltaY>0)?(1/ZOOM_STEP):ZOOM_STEP;
  applyScale(tgt.scale*factor);scheduleDrawPreview();lunyEndInteractiveDraw(120);
},{passive:false});
let lastPinchDist=null;
function tdist(t1,t2){return Math.hypot(t1.clientX-t2.clientX,t1.clientY-t2.clientY);}
cG.addEventListener('touchstart',(e)=>{if(shape.value==='custom')return;if(e.touches.length===2){lastPinchDist=tdist(e.touches[0],e.touches[1]);mode=null;lunyBeginInteractiveDraw();}},{passive:true});
cG.addEventListener('touchmove',(e)=>{if(shape.value==='custom')return;if(e.touches.length===2){e.preventDefault();const d=tdist(e.touches[0],e.touches[1]);if(lastPinchDist){const factor=d/lastPinchDist;const tgt=getTargetState();if(tgt){applyScale(tgt.scale*factor);scheduleDrawPreview();}}lastPinchDist=d;}},{passive:false});
cG.addEventListener('touchend',()=>{lastPinchDist=null;lunyEndInteractiveDraw(0);},{passive:true});async function downloadCombinedPreview(){const base=baseFileName();const stickerCanvas=renderExportCanvas(false,false);const quoteEl=document.getElementById('quoteArea');if(!quoteEl){alert('找不到報價區（#quoteArea），請確認已加上 id="quoteArea"');return;}if(!window.html2canvas){alert('html2canvas 尚未載入（可能被平台擋外部 CDN）。');return;}const prevPadding=quoteEl.style.padding;const prevTransform=quoteEl.style.transform;quoteEl.style.padding='16px';quoteEl.style.transform='translateZ(0)';let quoteCanvas;try{quoteCanvas=await html2canvas(quoteEl,{backgroundColor:'#ffffff',scale:Math.min(2,window.devicePixelRatio||1),useCORS:true,allowTaint:false,logging:false,scrollX:0,scrollY:-window.scrollY});}catch(err){console.error('[合圖] html2canvas 失敗：',err);alert('合圖下載失敗（截圖失敗），請看 console。');quoteEl.style.padding=prevPadding;quoteEl.style.transform=prevTransform;return;}quoteEl.style.padding=prevPadding;quoteEl.style.transform=prevTransform;const gap=24;const outW=Math.max(quoteCanvas.width,stickerCanvas.width);const outH=quoteCanvas.height+gap+stickerCanvas.height;const out=document.createElement('canvas');out.width=outW;out.height=outH;const octx=out.getContext('2d');octx.fillStyle='#ffffff';octx.fillRect(0,0,outW,outH);const qx=Math.round((outW-quoteCanvas.width)/2);const sx=Math.round((outW-stickerCanvas.width)/2);let y=0;octx.drawImage(quoteCanvas,qx,y);y+=quoteCanvas.height+gap;octx.drawImage(stickerCanvas,sx,y);download(out,`${base}_預覽圖.png`);}function bindExclusiveClick(el,handler){if(!el)return;el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();handler(e);return false;},true);}bindExclusiveClick(btnDownloadPreview,function(){if(!validateDesignBeforeExport('preview',{manual:true}))return;downloadCombinedPreview();});bindExclusiveClick(btnDownloadOriginal,function(){if(!validateDesignBeforeExport('original',{manual:true}))return;const base=baseFileName();const cleanCanvas=lunyRenderCleanFinishedPreviewCanvas();download(cleanCanvas,`${base}_原圖.png`);});shape.addEventListener('input',()=>{
  const current=shape.value;
  if(current==='custom'&&__lunyCustomLastShapeValue!=='custom'){
    setTimeout(function(){
      lunyCustomInvalidateCutline();
      if(img){lunyCustomFitMainImage();lunyCustomGenerateAndLockCutline(true);}
      activeTarget=null;
      if(cG)cG.style.touchAction='pan-y';
      drawPreview();
    },0);
  }else if(current!=='custom'){
    lunyCustomInvalidateCutline();
    if(cG)cG.style.touchAction='none';
  }
  __lunyCustomLastShapeValue=current;
  drawPreview();
});
[wIn,hIn].forEach(el=>el.addEventListener('input',()=>{if(shape.value==='custom')lunyCustomScheduleRegenerate();else drawPreview();}));
bg.addEventListener('input',drawPreview);document.querySelectorAll('input[name="edgeOption"]').forEach(el=>{el.addEventListener('change',drawPreview);});['importantContentMode','safetyGuideToggle'].forEach(id=>{const el=document.getElementById(id);if(el&&!el.__lunyRiskBound){el.__lunyRiskBound=true;el.addEventListener('change',drawPreview);}});const qrBtn=document.getElementById('testQR');const txtBtn=document.getElementById('toggleText');if(qrBtn)qrBtn.addEventListener('click',()=>{showQRTest=!showQRTest;drawPreview();});if(txtBtn)txtBtn.addEventListener('click',()=>{showTestText=!showTestText;drawPreview();});function syncSegmented(){}function getTargetState(){const W=cG.width,H=cG.height,cx=W/2,cy=H/2;if(activeTarget==='photo'&&img){return{type:'photo',cx:cx+offsetX,cy:cy+offsetY,xOff:offsetX,yOff:offsetY,w:img.width*scale,h:img.height*scale,angle,scale,natW:img.width,natH:img.height};}if(activeTarget==='icon'&&iconImg){return{type:'icon',cx:cx+iconOffsetX,cy:cy+iconOffsetY,xOff:iconOffsetX,yOff:iconOffsetY,w:iconImg.width*iconScale,h:iconImg.height*iconScale,angle:iconAngle,scale:iconScale,natW:iconImg.width,natH:iconImg.height};}if(activeTarget==='text'&&textStr){const fontPx=textSizeCM*CM2PX*textScale;const m=measureTextBox(textStr,fontPx);return{type:'text',cx:cx+textOffsetX,cy:cy+textOffsetY,xOff:textOffsetX,yOff:textOffsetY,w:m.w,h:m.h,angle:textAngle,scale:textScale,natW:m.w,natH:m.h};}return null;}function setTargetOffset(x,y){if(activeTarget==='photo'){offsetX=x;offsetY=y;}else if(activeTarget==='icon'){iconOffsetX=x;iconOffsetY=y;}else{textOffsetX=x;textOffsetY=y;}}function getTargetOffset(){return(activeTarget==='photo')?{x:offsetX,y:offsetY}:(activeTarget==='icon'?{x:iconOffsetX,y:iconOffsetY}:{x:textOffsetX,y:textOffsetY});}function setTargetAngle(a){if(activeTarget==='photo'){angle=a;}else if(activeTarget==='icon'){iconAngle=a;}else{textAngle=a;}}function applyScale(s){if(activeTarget==='photo'){scale=clamp(s,MIN_MAIN,MAX_MAIN);}else if(activeTarget==='icon'){const natW=iconImg.width,natH=iconImg.height;const minPx=MIN_QR_CM*CM2PX;const minS=Math.max(minPx/natW,minPx/natH);iconScale=Math.max(minS,Math.min(s,MAX_ICON));}else{textScale=clamp(s,MIN_TEXT,MAX_TEXT);}}function commitText(forceToText=false){textStr=(txtInput.value||'').trim();textSizeCM=Math.max(0.2,Math.min(10,+txtSizeCm.value||0.6));textFill=txtColor.value||'#000000';if(shape.value==='custom'){activeTarget=null;lunyCustomScheduleRegenerate();return;}if((textStr&&forceToText)||(textStr&&document.activeElement&&(document.activeElement===txtInput||document.activeElement===txtSizeCm||document.activeElement===txtColor))){activeTarget='text';}drawPreview();}['input','change'].forEach(ev=>{txtInput.addEventListener(ev,()=>commitText(true));txtSizeCm.addEventListener(ev,()=>commitText(true));txtColor.addEventListener(ev,()=>commitText(true));});if(btnAddTxt)btnAddTxt.addEventListener('click',()=>commitText(true));syncSegmented();ensureEyedropperUI();lunyCustomEnsureControls();lunyCustomUpdateControlUI();if(cG){cG.style.touchAction=shape.value==='custom'?'pan-y':'none';cG.style.overscrollBehavior='contain';}drawPreview();

function lunyCanvasToPngBlob(canvas,label){
  return new Promise((resolve,reject)=>{
    if(!canvas||typeof canvas.toBlob!=='function'){
      reject(new Error(`${label||'Canvas'} 不支援 Blob 輸出`));
      return;
    }
    try{
      canvas.toBlob(blob=>{
        if(blob&&blob.size>0){
          resolve(blob);
        }else{
          reject(new Error(`${label||'Canvas'} 未產生有效 PNG Blob`));
        }
      },'image/png');
    }catch(err){
      reject(err);
    }
  });
}

function lunyReadBlobArrayBuffer(blob){
  if(blob&&typeof blob.arrayBuffer==='function')return blob.arrayBuffer();
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error||new Error('Blob 讀取失敗'));
    reader.readAsArrayBuffer(blob);
  });
}

async function lunyBlobsEqualExact(first,second){
  if(!first||!second||first.size!==second.size)return false;
  const chunkSize=256*1024;
  for(let offset=0;offset<first.size;offset+=chunkSize){
    const end=Math.min(first.size,offset+chunkSize);
    const [firstBuffer,secondBuffer]=await Promise.all([
      lunyReadBlobArrayBuffer(first.slice(offset,end)),
      lunyReadBlobArrayBuffer(second.slice(offset,end))
    ]);
    const a=new Uint8Array(firstBuffer),b=new Uint8Array(secondBuffer);
    if(a.length!==b.length)return false;
    for(let index=0;index<a.length;index++){
      if(a[index]!==b[index])return false;
    }
  }
  return true;
}

async function lunyAssertDistinctOutputBlobs(printBlob,cutBlob,base){
  if(!printBlob||!cutBlob)return;
  const identical=await lunyBlobsEqualExact(printBlob,cutBlob);
  if(identical){
    console.error('[LUNY] 印刷檔與切割檔 Blob 完全相同，已停止送出',{
      printFilename:`${base}_印刷檔.png`,
      cutFilename:`${base}_切割檔.png`
    });
    throw new Error('印刷檔與切割檔相同，已停止儲存，請重新整理頁面後再儲存。');
  }
}

var LUNY_PREFLIGHT_VERSION='16.9.0-20260917';
var LUNY_FILE_PREP_SKU='FILE_PREP_BASIC';
var LUNY_FILE_PREP_LABEL='印刷檔案基礎整理';
var LUNY_FILE_PREP_FEE=300;
var __lunyPreflightWarningAccepted=false;
var __lunyPreflightWarningAcceptanceKey='';
var __lunyFilePrepSelected=false;
var __lunyAcceptedFitStateKey='';

function lunyResolutionSnapshot(){
  try{
    const api=window.LUNY_RESOLUTION_CHECKER;
    return api&&typeof api.getLastResult==='function'?api.getLastResult():null;
  }catch(e){return null;}
}

function lunyPlacedContentDanger(){
  const W=cG.width,H=cG.height,b=BLEED_CM*CM2PX,gap=GAP_CM*CM2PX;
  const cutW=W-2*b,cutH=H-2*b;
  const safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);
  let iconDanger=false,textDanger=false;
  if(iconImg){
    iconDanger=rectTouchesDangerZone(
      W/2+iconOffsetX,H/2+iconOffsetY,
      iconImg.width*iconScale,iconImg.height*iconScale,iconAngle,
      safeW,safeH,cutW,cutH
    );
  }
  if(textStr){
    const fontPx=textSizeCM*CM2PX*textScale;
    const measured=measureTextBox(textStr,fontPx);
    textDanger=rectTouchesDangerZone(
      W/2+textOffsetX,H/2+textOffsetY,
      measured.w,measured.h,textAngle,
      safeW,safeH,cutW,cutH
    );
  }
  return{iconDanger,textDanger,any:iconDanger||textDanger};
}

function lunyPhotoBandTransition(x,y,gapPx){
  if(!img)return false;
  const W=cG.width,H=cG.height;
  const dx=x-W/2,dy=y-H/2,length=Math.max(1,Math.hypot(dx,dy));
  const ux=dx/length,uy=dy/length,step=Math.max(3,Number(gapPx||0)*.42);
  const samplePoints=[
    previewPointToPhotoPixel(x,y),
    previewPointToPhotoPixel(x-ux*step,y-uy*step),
    previewPointToPhotoPixel(x+ux*step,y+uy*step)
  ];
  const info=getPhotoPixelInfo();
  if(!info||samplePoints.some(point=>!point))return false;
  const colors=samplePoints.map(point=>getPhotoPixelRGBA(info,point.x,point.y));
  function changed(a,b){
    if(!a||!b)return false;
    if(Math.abs(a[3]-b[3])>=96)return true;
    return a[3]>=32&&b[3]>=32&&(rgbaDiff(a,b)>=78||Math.abs(rgbaLuma(a)-rgbaLuma(b))>=30);
  }
  return changed(colors[0],colors[1])||changed(colors[0],colors[2])||changed(colors[1],colors[2]);
}

function lunyFlattenedPhotoDangerAssessment(){
  if(!img)return{danger:false,caution:false,hits:0,samples:0,ratio:0,detection:'none'};
  const W=cG.width,H=cG.height,b=BLEED_CM*CM2PX,gap=GAP_CM*CM2PX;
  const cutW=W-2*b,cutH=H-2*b;
  const safeW=Math.max(1,cutW-2*gap),safeH=Math.max(1,cutH-2*gap);
  const sectorCount=24,sectorHits=Array(sectorCount).fill(0),sectorSamples=Array(sectorCount).fill(0),transitionSectorHits=Array(sectorCount).fill(0);
  let hits=0,samples=0,transitionHits=0;
  for(let t=0;t<=1.0001;t+=0.125){
    const ww=safeW+(cutW-safeW)*t;
    const hh=safeH+(cutH-safeH)*t;
    const pts=sampleShapeBoundaryPoints(ww,hh,360);
    for(const point of pts){
      if(!pointInDangerRing(point.x,point.y,safeW,safeH,cutW,cutH))continue;
      const angle=Math.atan2(point.y-H/2,point.x-W/2);
      const sector=Math.max(0,Math.min(sectorCount-1,Math.floor((angle+Math.PI)/(Math.PI*2)*sectorCount)));
      samples+=1;
      sectorSamples[sector]+=1;
      const transition=lunyPhotoBandTransition(point.x,point.y,gap);
      if(photoPointHasCompositeContent(point.x,point.y)||transition){
        hits+=1;
        sectorHits[sector]+=1;
        if(transition){transitionHits+=1;transitionSectorHits[sector]+=1;}
      }
    }
  }
  const ratio=samples?hits/samples:0;
  const sectorRatios=sectorHits.map((value,index)=>sectorSamples[index]?value/sectorSamples[index]:0);
  const maxSectorRatio=Math.max.apply(null,sectorRatios);
  let maxWindowRatio=0,hotSectorCount=0;
  sectorRatios.forEach(value=>{if(value>=0.55)hotSectorCount+=1;});
  for(let start=0;start<sectorCount;start++){
    let windowHits=0,windowSamples=0;
    for(let offset=0;offset<3;offset++){
      const index=(start+offset)%sectorCount;
      windowHits+=sectorHits[index];
      windowSamples+=sectorSamples[index];
    }
    if(windowSamples)maxWindowRatio=Math.max(maxWindowRatio,windowHits/windowSamples);
  }
  const broadDanger=samples>=240&&hits>=120&&ratio>=0.55;
  const moderateDenseDanger=samples>=1500&&hits>=600&&ratio>=0.43;
  const localizedDanger=samples>=240&&hits>=48&&maxSectorRatio>=0.62&&maxWindowRatio>=0.50;
  const danger=broadDanger||moderateDenseDanger||localizedDanger;
  const localizedCaution=!danger&&samples>=1500&&hits>=160&&ratio>=0.06&&maxSectorRatio>=0.60&&maxWindowRatio>=0.24&&hotSectorCount>=1;
  const transitionSectorCount=transitionSectorHits.filter(value=>value>=2).length;
  const borderCaution=!danger&&samples>=240&&transitionHits>=36&&transitionHits/samples>=0.01&&transitionSectorCount>=2;
  return{
    danger,caution:localizedCaution||borderCaution,
    hits,samples,ratio,maxSectorRatio,maxWindowRatio,hotSectorCount,transitionHits,transitionSectorCount,
    detection:broadDanger?'broad':(moderateDenseDanger?'moderate':(localizedDanger?'localized-danger':(localizedCaution?'localized-caution':(borderCaution?'border-caution':'none'))))
  };
}

function lunyFlattenedPhotoDanger(){
  return lunyFlattenedPhotoDangerAssessment().danger;
}

function lunyImageBorderWhiteRatio(){
  const info=getPhotoPixelInfo();
  if(!info||!info.w||!info.h)return 0;
  const step=Math.max(1,Math.floor(Math.max(info.w,info.h)/500));
  let total=0,white=0;
  function sample(x,y){
    const rgba=getPhotoPixelRGBA(info,x,y);
    if(!rgba)return;
    total+=1;
    if(rgba[3]<32||(rgba[0]>=242&&rgba[1]>=242&&rgba[2]>=242))white+=1;
  }
  for(let x=0;x<info.w;x+=step){sample(x,0);sample(x,info.h-1);}
  for(let y=step;y<info.h-step;y+=step){sample(0,y);sample(info.w-1,y);}
  return total?white/total:0;
}

function lunySuggestedEdgeColor(){
  const info=getPhotoPixelInfo();
  if(!info||!info.w||!info.h)return '#ffffff';
  // Use the original image outline, independent of white-margin/content detection.
  // Transparent padding is skipped; hidden RGB and antialiased fringe do not vote.
  const samples=[],seen=new Set(),bins=new Map();
  const step=Math.max(1,Math.ceil(Math.max(info.w,info.h)/1000));
  function add(x,y){
    const index=y*info.w+x;
    if(seen.has(index))return;
    seen.add(index);
    const offset=index*4,data=info.data;
    if(data[offset+3]<192)return;
    const sample={r:data[offset],g:data[offset+1],b:data[offset+2]};
    samples.push(sample);
    const key=((sample.r>>4)<<8)|((sample.g>>4)<<4)|(sample.b>>4);
    let bin=bins.get(key);
    if(!bin){bin={key,count:0,r:0,g:0,b:0};bins.set(key,bin);}
    bin.count++;bin.r+=sample.r;bin.g+=sample.g;bin.b+=sample.b;
  }
  function opaque(x,y){return info.data[(y*info.w+x)*4+3]>=192;}
  function row(y){
    let left=0,right=info.w-1;
    while(left<=right&&!opaque(left,y))left++;
    if(left>right)return;
    while(right>left&&!opaque(right,y))right--;
    add(left,y);add(right,y);
  }
  function column(x){
    let top=0,bottom=info.h-1;
    while(top<=bottom&&!opaque(x,top))top++;
    if(top>bottom)return;
    while(bottom>top&&!opaque(x,bottom))bottom--;
    add(x,top);add(x,bottom);
  }
  // Equal pixel spacing gives long edges their actual share of the perimeter.
  for(let y=0;y<info.h;y+=step)row(y);
  if((info.h-1)%step)row(info.h-1);
  for(let x=0;x<info.w;x+=step)column(x);
  if((info.w-1)%step)column(info.w-1);
  if(!samples.length)return '#ffffff';
  // Merge nearby shades across bin boundaries so JPEG noise cannot split a
  // dominant background. White and light colors remain legitimate candidates.
  let best=null;
  bins.forEach(seed=>{
    const sr=seed.r/seed.count,sg=seed.g/seed.count,sb=seed.b/seed.count;
    const qr=seed.key>>8,qg=(seed.key>>4)&15,qb=seed.key&15;
    const group={count:0,r:0,g:0,b:0,seedCount:seed.count};
    for(let dr=-2;dr<=2;dr++)for(let dg=-2;dg<=2;dg++)for(let db=-2;db<=2;db++){
      const rr=qr+dr,gg=qg+dg,bb=qb+db;
      if(rr<0||rr>15||gg<0||gg>15||bb<0||bb>15)continue;
      const bin=bins.get((rr<<8)|(gg<<4)|bb);
      if(!bin)continue;
      const distance=(bin.r/bin.count-sr)**2+(bin.g/bin.count-sg)**2+(bin.b/bin.count-sb)**2;
      if(distance>24*24)continue;
      group.count+=bin.count;group.r+=bin.r;group.g+=bin.g;group.b+=bin.b;
    }
    if(!best||group.count>best.count||(group.count===best.count&&group.seedCount>best.seedCount))best=group;
  });
  // Return an actual edge pixel nearest the winning group's center, never a
  // brightness-based replacement or a blend of unrelated edge colors.
  const r=best.r/best.count,g=best.g/best.count,b=best.b/best.count;
  let chosen=samples[0],distance=Infinity;
  samples.forEach(sample=>{
    const d=(sample.r-r)**2+(sample.g-g)**2+(sample.b-b)**2;
    if(d<distance){distance=d;chosen=sample;}
  });
  return lunyRgbToHex(chosen.r,chosen.g,chosen.b);
}

function lunyUseSuggestedEdgeColor(explicitColor){
  if(!lunySetEdgeOption('color'))return false;
  const suggested=/^#[0-9a-f]{6}$/i.test(String(explicitColor||''))?explicitColor:lunySuggestedEdgeColor();
  setEyedropperColor(suggested);
  lunyColorToolCollapsed=false;
  updateColorToolUI();
  const color=document.getElementById('edgeColor');
  if(color){color.disabled=false;color.style.opacity='1';color.style.cursor='pointer';}
  drawPreview();
  return true;
}

function lunyPhotoCoversBleed(){
  const edge=String(getEdgeOption()||'off').toLowerCase();
  if(['on','white','whiteedge','white-edge','border','edge'].includes(edge))return true;
  if(['color','edgecolor','fullcolor'].includes(edge))return true;
  if(backgroundColor)return true;
  if(!img)return false;
  // Sample multiple bands; white RGB is valid coverage, transparent pixels are not.
  const bleed=BLEED_CM*CM2PX;
  for(const t of [0,.5,1]){
    const inset=2+bleed*t;
    if(!photoCoversPreviewShape(Math.max(1,cG.width-2*inset),Math.max(1,cG.height-2*inset)))return false;
  }
  return true;
}

function lunyFilePrepEligibleForWhiteMargin(resolution){
  const box=resolution&&resolution.contentBox;
  const whiteMargin=!!(
    box&&box.found&&(
      Number(box.areaRatio||1)<0.9||
      Number(box.sideRatioX||1)<0.96||
      Number(box.sideRatioY||1)<0.96
    )
  );
  return whiteMargin||lunyImageBorderWhiteRatio()>=0.35;
}

function lunyPreflightImageKey(){
  if(!img)return'none';
  if(lunyLabelPdf?.preview===img)return 'pdf:'+lunyLabelPdf.ticket+':'+img.width+'x'+img.height;
  const source=String(img.currentSrc||img.src||'');
  const stride=Math.max(1,Math.floor(source.length/256));
  let hash=2166136261;
  for(let index=0;index<source.length;index+=stride){
    hash^=source.charCodeAt(index);
    hash=Math.imul(hash,16777619);
  }
  return`${img.width}x${img.height}:${source.length}:${(hash>>>0).toString(36)}`;
}

function lunyPreflightStateKey(){
  const imageKey=lunyPreflightImageKey();
  return[
    imageKey,
    Number(scale||0).toFixed(5),
    Number(offsetX||0).toFixed(2),
    Number(offsetY||0).toFixed(2),
    Number(angle||0).toFixed(5),
    String(shape&&shape.value||''),
    String(wIn&&wIn.value||''),
    String(hIn&&hIn.value||''),
    String(getEdgeOption()||'off'),backgroundColor,eyedropperColor,
    textStr,textSizeCM,textScale,textOffsetX,textOffsetY,textAngle,textFill,
    iconImg?String(iconImg.src||''):'',iconScale,iconOffsetX,iconOffsetY,iconAngle
  ].join('|');
}

function lunyHasAcceptedFitForCurrentState(){
  return !!__lunyAcceptedFitStateKey&&
    __lunyAcceptedFitStateKey===lunyPreflightStateKey();
}

function lunyClearAcceptedFit(){
  __lunyAcceptedFitStateKey='';
}

function lunyWarningAcceptanceKey(kind,stateKey){
  return`${String(kind||'general')}|${String(stateKey||lunyPreflightStateKey())}`;
}

function lunyWarningAcceptedFor(kind){
  return __lunyPreflightWarningAccepted&&
    __lunyPreflightWarningAcceptanceKey===lunyWarningAcceptanceKey(kind);
}

function lunyMakePreflightResult(status,level,title,issues,recommendations,extra){
  return Object.assign({
    version:LUNY_PREFLIGHT_VERSION,
    stateKey:lunyPreflightStateKey(),
    status,level,title,
    issues:issues||[],
    recommendations:recommendations||[],
    checkedAt:new Date().toISOString(),
    canProceed:false,
    productionDisposition:'BLOCKED',
    filePrepEligible:false
  },extra||{});
}

function lunyClassifyPreflight(){
  const resolution=lunyResolutionSnapshot();
  const resolutionLevel=String(resolution&&resolution.level||'unknown');
  const resolutionSummary=resolution?{
    level:resolutionLevel,
    title:String(resolution.title||''),
    wholeDpi:Number(resolution.wholeDpi&&resolution.wholeDpi.effectiveDpi||0),
    contentDpi:Number(resolution.contentDpi&&resolution.contentDpi.effectiveDpi||0),
    pixelWidth:Number(resolution.pixelWidth||0),
    pixelHeight:Number(resolution.pixelHeight||0)
  }:{level:'unknown'};

  if(!img&&!iconImg&&!textStr){
    return lunyMakePreflightResult(
      'BLOCKED_REUPLOAD_REQUIRED','red','請先上傳要製作的圖片',
      ['尚未偵測到可製作的主圖。'],
      ['按「上傳新圖」選擇 JPG 或 PNG 檔案。'],
      {resolution:resolutionSummary}
    );
  }

  if(resolutionLevel==='danger'){
    return lunyMakePreflightResult(
      'BLOCKED_REUPLOAD_REQUIRED','red','解析度不足',
      ['目前檔案放大到此製作尺寸後，細節可能明顯模糊或產生鋸齒。'],
      ['改用原始設計檔重新輸出，建議至少 300 DPI。','不要使用截圖或通訊軟體壓縮後的圖片。','若需要重繪或重新排版，請聯繫客服另行報價。'],
      {resolution:resolutionSummary,uiStatusLabel:'解析度不足'}
    );
  }

  if(shape.value==='custom'){
    const customStatus=getBleedRiskStatus();
    if(customStatus.level>=2){
      return lunyMakePreflightResult(
        'BLOCKED_AUTO_FIXABLE','red','客製刀線尚未通過檢查',
        [customStatus.title],
        ['簡化過細或過尖的圖案，再重新產生刀線。','無法簡化時請重新上傳輪廓較清楚的 PNG。'],
        {resolution:resolutionSummary}
      );
    }
  }

  const placed=lunyPlacedContentDanger();
  if(placed.any){
    const names=[];
    if(placed.textDanger)names.push('新增文字');
    if(placed.iconDanger)names.push('QR Code 或圖示');
    return lunyMakePreflightResult(
      'BLOCKED_AUTO_FIXABLE','red','重要內容太靠近裁切區',
      [`${names.join('、')}碰到裁切線內側 2.5 mm 的安全帶。文字、Logo、QR Code、條碼、電話、臉部、主體或獨立圖形不得進入此區。`],
      ['按「移回安全區」讓系統將新增內容移到較內側。','或自行縮小並往內移，再重新檢查。'],
      {resolution:resolutionSummary,autoFix:'MOVE_IMPORTANT_CONTENT'}
    );
  }

  const flattenedRisk=lunyFlattenedPhotoDangerAssessment();
  const fitAccepted=lunyHasAcceptedFitForCurrentState();
  if(!lunyPhotoCoversBleed()){
    return lunyMakePreflightResult(
      'BLOCKED_FILE_PREP_ELIGIBLE','red','請選擇貼紙邊緣效果',
      ['圖片尚未覆蓋印刷所需的外圍，請選擇你希望的成品效果。',
       '看起來是白色，不一定代表圖片已填滿；想讓邊緣維持白色，可選「確認保留白色邊緣」。'],
      ['確認保留白色邊緣：外圈會補成白色，請確認圖文沒有被覆蓋。',
       '用背景色補滿：先套用建議色，可再用色票調整。',
       '放大圖片填滿：等比例放大並置中，請確認邊緣內容；透明缺口仍需補白或補色。'],
      {resolution:resolutionSummary,flattenedRisk,filePrepEligible:true,
       uiStatusLabel:'選擇邊緣效果',edgeChoiceRequired:true,
       filePrepScope:['CENTER_AND_SCALE','SOLID_COLOR_BLEED'],
       filePrepDescription:'含整張圖等比例縮放、置中與單色補邊；不含拆字、改字、移動單一物件、重排或重繪。整理完成後提供預覽確認，製作天數從確認後起算。',
       autoFix:'FIT_TO_BLEED'}
    );
  }

  if(flattenedRisk.danger){
    return lunyMakePreflightResult(
      'BLOCKED_FILE_PREP_ELIGIBLE',
      'yellow',
      '確認清晰度',
      ['裝飾圖案、細線或邊框進入 2.5 mm 安全帶；單張合成圖片也可能無法辨別哪些內容重要。'],
      ['縮小圖片或往內移，讓重要圖文避開標示區域。','可選「確認保留白色邊緣」或「用背景色補滿」，再確認圖文完整。','不方便自行調整時，可加購印刷檔案基礎整理。'],
      {
        resolution:resolutionSummary,
        flattenedRisk,
        warningKind:'flattened-safety',
        requiresClarityConfirmation:true,
        uiStatusLabel:'確認清晰度',
        filePrepEligible:true,
        filePrepScope:['CENTER_AND_SCALE','SOLID_COLOR_BLEED'],
        filePrepDescription:'含整張圖等比例縮小、置中與單色補邊；不含拆字、改字、移動單一物件、重排或重繪。整理完成後提供預覽確認，製作天數從確認後起算。'
      }
    );
  }


  if(flattenedRisk.caution){
    return lunyMakePreflightResult(
      'BLOCKED_FILE_PREP_ELIGIBLE',
      'yellow',
      '確認清晰度',
      ['局部裝飾、細線或邊框接近 2.5 mm 安全帶，系統無法確定它是否為重要內容。'],
      ['縮小圖片或往內移，讓重要圖文避開標示區域。','可選「確認保留白色邊緣」或「用背景色補滿」，再確認圖文完整。','不方便自行調整時，可加購印刷檔案基礎整理。'],
      {
        resolution:resolutionSummary,
        flattenedRisk,
        warningKind:'flattened-safety',
        requiresClarityConfirmation:true,
        uiStatusLabel:'確認清晰度',
        filePrepEligible:true,
        filePrepScope:['CENTER_AND_SCALE','SOLID_COLOR_BLEED'],
        filePrepDescription:'含整張圖等比例縮小、置中與單色補邊；不含拆字、改字、移動單一物件、重排或重繪。整理完成後提供預覽確認，製作天數從確認後起算。'
      }
    );
  }

  if(resolutionLevel==='warning'||resolutionLevel==='unknown'){
    return lunyMakePreflightResult(
      'BLOCKED_FILE_PREP_ELIGIBLE',
      'yellow',
      '確認清晰度',
      [resolutionLevel==='warning'?'細節、小字或 QR Code 可能不如螢幕顯示清楚。':'系統目前無法取得完整解析度判定。'],
      ['改用更清晰的原始檔。','縮小製作尺寸，或縮小圖片後加白邊／邊框色。','不方便自行調整時，可加購印刷檔案基礎整理。'],
      {
        resolution:resolutionSummary,
        flattenedRisk,
        warningKind:'resolution',
        requiresClarityConfirmation:true,
        uiStatusLabel:'確認清晰度',
        filePrepEligible:true,
        filePrepScope:['CENTER_AND_SCALE','SOLID_COLOR_BLEED'],
        filePrepDescription:'含整張圖等比例縮小、置中與單色補邊；不含重繪、改字或提升原檔解析度。整理完成後提供預覽確認，製作天數從確認後起算。'
      }
    );
  }

  if(fitAccepted){
    return lunyMakePreflightResult(
      'READY','green','已裁掉白邊並放大，可直接製作',[],
      ['已依圖片有效內容裁掉外圍白邊並放大至出血範圍。','此方案不需要加購印刷檔案基礎整理。'],
      {resolution:resolutionSummary,flattenedRisk,canProceed:true,productionDisposition:'AUTO_RELEASE',fitAccepted:true,edgeChoice:{mode:'fit',label:'裁掉白邊並放大',color:'#ffffff'}}
    );
  }

  const edgeMode=String(getEdgeOption()||'off').toLowerCase();
  if(['on','white','whiteedge','white-edge','border','edge'].includes(edgeMode)){
    return lunyMakePreflightResult(
      'READY','green','已選擇保留白邊',[],
      ['外圈已補成白色；請確認文字、Logo 與圖案完整，沒有被白邊覆蓋。','印刷檔與切割圖會使用相同的白邊設定。'],
      {resolution:resolutionSummary,flattenedRisk,canProceed:true,productionDisposition:'AUTO_RELEASE',edgeChoice:{mode:'white',label:'保留白邊',color:'#ffffff'}}
    );
  }
  if(['color','edgecolor','fullcolor'].includes(edgeMode)){
    const selectedColor=eyedropperColor||window.LUNY_EDGE_COLOR||document.getElementById('edgeColor')?.value||'#666666';
    return lunyMakePreflightResult(
      'READY','green','已套用單色補出血',[],
      ['外圈已使用此顏色補滿；請確認圖文完整與顏色符合預期。','可點預覽下方的「邊緣色」色票更換顏色。'],
      {resolution:resolutionSummary,flattenedRisk,canProceed:true,productionDisposition:'AUTO_RELEASE',edgeChoice:{mode:'color',label:'單色補出血',color:selectedColor}}
    );
  }
  return lunyMakePreflightResult(
    'READY','green','檔案檢查完成，可直接製作',[],
    ['2.5 mm 安全帶內只有可裁切的背景、底色或無關緊要紋理，未偵測到細框、文字或獨立圖形。','可直接付款並自動進入製作。'],
    {resolution:resolutionSummary,flattenedRisk,canProceed:true,productionDisposition:'AUTO_RELEASE'}
  );
}

function lunyGetPreflightResult(){
  const ai=lunyAIWorkflowResult();if(ai)return ai;
  const result=lunyClassifyPreflight();
  // Geometric risk is independent of approval and other blocking issues.
  result.cutRiskDetected=!!((img||iconImg||textStr)&&(
    lunyPlacedContentDanger().any||
    ((risk)=>risk.danger||risk.caution)(result.flattenedRisk||lunyFlattenedPhotoDangerAssessment())
  ));
  const clarityKind=String(result.warningKind||'');
  const clarityAccepted=!!(
    result.requiresClarityConfirmation&&
    clarityKind&&
    lunyWarningAcceptedFor(clarityKind)
  );
  result.clarityAccepted=clarityAccepted;
  if(clarityAccepted){
    result.status='READY_CONFIRMED';
    result.level='green';
    result.uiStatusLabel='可製作';
    result.canProceed=true;
    result.productionDisposition='CONFIRMED_RELEASE';
    result.filePrepEligible=false;
  }
  if(result.status!=='BLOCKED_FILE_PREP_ELIGIBLE')__lunyFilePrepSelected=false;
  const selected=result.filePrepEligible&&__lunyFilePrepSelected;
  const defaultScope=['TRIM_WHITE_MARGIN','CENTER_AND_SCALE','SOLID_COLOR_BLEED'];
  const selectedScope=Array.isArray(result.filePrepScope)&&result.filePrepScope.length
    ?result.filePrepScope
    :defaultScope;
  result.filePrep={
    selected,
    sku:LUNY_FILE_PREP_SKU,
    label:LUNY_FILE_PREP_LABEL,
    fee:selected?LUNY_FILE_PREP_FEE:0,
    unitFee:LUNY_FILE_PREP_FEE,
    status:selected?'paid_pending':'not_selected',
    scope:selected?selectedScope.slice():[],
    description:result.filePrepDescription||'含白邊裁除、置中、比例調整與單色出血；不含重繪、改字或重排。'
  };
  if(selected)result.canProceed=true;
  return result;
}

function lunySetEdgeOption(value){
  const radio=document.querySelector(`input[name="edgeOption"][value="${value}"]`);
  if(!radio)return false;
  window.LUNY_EDGE_FILL_MODE=String(value||'off').toLowerCase();
  radio.checked=true;
  radio.dispatchEvent(new Event('change',{bubbles:true}));
  return true;
}

function lunyResetArtworkDecisionState(){
  lunySelectedPreflightLabel='';
  document.querySelector('#lunyPreflightPanel [data-luny-preflight-action][aria-pressed="true"]')?.setAttribute('aria-pressed','false');
  lunyCancelConfirmedAutoAdd();
  __lunyConfirmedAutoAddAttempt='';
  __lunyPreflightWarningAccepted=false;
  __lunyPreflightWarningAcceptanceKey='';
  __lunyFilePrepSelected=false;
  lunyClearAcceptedFit();
  window.LUNY_EDGE_FILL_MODE='off';
  window.LUNY_EDGE_COLOR='';
  window.LUNY_EYEDROPPER_COLOR='';
  eyedropperColor='';
  backgroundColor='';
  const off=document.querySelector('input[name="edgeOption"][value="off"]');
  if(off)off.checked=true;
  const edgeColor=document.getElementById('edgeColor');
  if(edgeColor)edgeColor.value='#ffffff';
  const edgeColorEnabled=document.getElementById('edgeColorEnabled');
  if(edgeColorEnabled)edgeColorEnabled.checked=false;
  updateColorToolUI();
  if(typeof window.lunyResetBleedRiskDecision==='function')window.lunyResetBleedRiskDecision();
  document.documentElement.classList.remove('luny-fit-preflight-approved');
  document.dispatchEvent(new CustomEvent('luny:newArtworkStarted'));
}
window.LUNY_resetArtworkDecisionState=lunyResetArtworkDecisionState;
imgInput.addEventListener('change',function(event){
  if(event.target===imgInput&&imgInput.files&&imgInput.files[0])lunyResetArtworkDecisionState();
},true);

function lunyResetEdgeChoice(){
  lunyClearAcceptedFit();
  eyedropperColor='';
  window.LUNY_EYEDROPPER_COLOR='';
  window.LUNY_EDGE_COLOR='';
  const edgeColor=document.getElementById('edgeColor');
  if(edgeColor)edgeColor.value='#ffffff';
  const edgeColorEnabled=document.getElementById('edgeColorEnabled');
  if(edgeColorEnabled)edgeColorEnabled.checked=false;
  updateColorToolUI();
  lunySetEdgeOption('off');
  drawPreview();
  return true;
}

document.addEventListener('change',function(event){
  const target=event&&event.target;
  if(!target||!target.matches||!target.matches('input[name="edgeOption"]')||!target.checked)return;
  const mode=String(target.value||'off').toLowerCase();
  window.LUNY_EDGE_FILL_MODE=mode;
  if(!lunyEdgeColorSyncing&&mode==='color'){
    const color=document.getElementById('edgeColor')?.value||'#ffffff';
    lunySyncEdgeColorState('color',color);
  }
  const enabled=document.getElementById('edgeColorEnabled');
  if(enabled)enabled.checked=mode==='color';
  updateColorToolUI();
  drawPreview();
});

function lunyFitPhotoContentToBleed(){
  if(!img)return false;
  scale=Math.max(cG.width/Math.max(1,img.width),cG.height/Math.max(1,img.height))*1.005;
  offsetX=0;offsetY=0;
  angle=0;
  activeTarget='photo';
  window.LUNY_EDGE_FILL_MODE='off';
  backgroundColor='';
  const off=document.querySelector('input[name="edgeOption"][value="off"]');
  if(off)off.checked=true;
  __lunyPreflightWarningAccepted=false;
  __lunyPreflightWarningAcceptanceKey='';
  __lunyFilePrepSelected=false;
  window.lunyResetBleedRiskDecision();
  __lunyAcceptedFitStateKey='';
  drawPreview();
  return true;
}

function lunyShrinkPhotoIntoSafeArea(){
  if(!img)return false;
  const W=cG.width,H=cG.height,b=BLEED_CM*CM2PX,gap=GAP_CM*CM2PX;
  const safeW=Math.max(1,W-2*b-2*gap),safeH=Math.max(1,H-2*b-2*gap);
  scale=Math.min(safeW/Math.max(1,img.width),safeH/Math.max(1,img.height))*.96;
  offsetX=0;offsetY=0;angle=0;activeTarget='photo';
  __lunyPreflightWarningAccepted=false;
  __lunyPreflightWarningAcceptanceKey='';
  __lunyFilePrepSelected=false;
  lunySetEdgeOption('on');
  drawPreview();
  return true;
}

function lunyMovePlacedContentInsideSafeArea(){
  const W=cG.width,H=cG.height,b=BLEED_CM*CM2PX,gap=GAP_CM*CM2PX;
  const safeW=Math.max(1,W-2*b-2*gap),safeH=Math.max(1,H-2*b-2*gap);
  if(iconImg){
    const factor=Math.min(1,(safeW*.9)/(iconImg.width*iconScale),(safeH*.9)/(iconImg.height*iconScale));
    iconScale*=factor;iconOffsetX=0;iconOffsetY=0;
  }
  if(textStr){
    const measured=measureTextBox(textStr,textSizeCM*CM2PX*textScale);
    const factor=Math.min(1,(safeW*.9)/measured.w,(safeH*.9)/measured.h);
    textScale*=factor;textOffsetX=0;textOffsetY=0;
  }
  __lunyPreflightWarningAccepted=false;
  __lunyPreflightWarningAcceptanceKey='';
  window.lunyResetBleedRiskDecision();
  drawPreview();
}

function lunyEnsurePreflightPanel(){
  let panel=document.getElementById('lunyPreflightPanel');
  if(panel)return panel;
  panel=document.createElement('section');
  panel.id='lunyPreflightPanel';
  panel.setAttribute('aria-live','polite');
  panel.style.cssText='max-width:520px;margin:12px auto;padding:14px 16px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#1f2937;text-align:left;box-sizing:border-box;font-size:13px;line-height:1.55;';
  const anchor=document.getElementById('edgeChoiceUI')||cG;
  anchor.insertAdjacentElement('beforebegin',panel);
  return panel;
}

function lunyPreflightButton(label,action){
  return `<button type="button" data-luny-preflight-action="${action}" aria-pressed="${label===lunySelectedPreflightLabel}">${label}</button>`;
}

var __lunyPreflightDetailsOpenKey='';
var __lunyFilePrepDescriptionOpen=false;

function lunyEnsurePreflightStyles(){
  if(document.getElementById('lunyPreflightTrafficLightStyles'))return;
  const style=document.createElement('style');
  style.id='lunyPreflightTrafficLightStyles';
  style.textContent=
    '#lunyPreflightPanel [data-luny-preflight-action]{min-height:38px;padding:8px 11px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#111827;font-weight:700;cursor:pointer}'+
    '#lunyPreflightPanel [data-luny-preflight-action][aria-pressed="true"]{border-color:#111827;background:#111827;color:#fff}'+
    '#lunyPreflightPanel .luny-preflight-manual-copy{color:inherit;font-weight:900}#lunyPreflightPanel button:focus-visible,#lunyPreflightPanel input:focus-visible{outline:3px solid rgba(37,99,235,.28);outline-offset:2px}';
  document.head.appendChild(style);
}

// Only a new checkbox confirmation may request automatic saving. Edge choices,
// redraws and preflight events never enqueue an add-to-cart attempt.
let __lunyConfirmedAutoAddTimer=0;
let __lunyConfirmedAutoAddToken=0;
let __lunyConfirmedAutoAddAttempt='';
let __lunyLastExplicitSaveClickAt=0;
function lunyCancelConfirmedAutoAdd(){
  ++__lunyConfirmedAutoAddToken;
  if(__lunyConfirmedAutoAddTimer)clearTimeout(__lunyConfirmedAutoAddTimer);
  __lunyConfirmedAutoAddTimer=0;
}
function lunyConfirmationSpecKey(){
  return JSON.stringify(Array.from(document.querySelectorAll('.form-container input,.form-container select,#controls input,#controls select')).map(input=>[input.id||input.name,input.type==='checkbox'||input.type==='radio'?input.checked:input.value]));
}
function lunyScheduleConfirmedAutoAdd(stateKey){
  lunyCancelConfirmedAutoAdd();
  const token=__lunyConfirmedAutoAddToken;
  const key=String(stateKey||'');
  const specKey=lunyConfirmationSpecKey();
  const attemptKey=key+'|'+specKey;
  if(!key||__lunyConfirmedAutoAddAttempt===attemptKey)return;
  const wait=__lunyLastExplicitSaveClickAt?Math.max(0,2600-(Date.now()-__lunyLastExplicitSaveClickAt)):0;
  __lunyConfirmedAutoAddTimer=setTimeout(function(){
    __lunyConfirmedAutoAddTimer=0;
    requestAnimationFrame(function(){requestAnimationFrame(function(){
      if(token!==__lunyConfirmedAutoAddToken||__lunyInteractiveDraw)return;
      if(window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__||window.__LUNY_CHECKOUT_UI_LOCKED__)return;
      if(lunyPreflightStateKey()!==key||lunyConfirmationSpecKey()!==specKey)return;
      const result=lunyGetPreflightResult();
      if(!result.canProceed||!result.clarityAccepted)return;
      if(typeof window.LUNY_labelUXHasSaved==='function'&&window.LUNY_labelUXHasSaved())return;
      const button=document.getElementById('saveDesignBtn');
      if(!button||button.disabled)return;
      __lunyConfirmedAutoAddAttempt=attemptKey;
      button.click();
    });});
  },wait);
}
document.addEventListener('click',function(event){
  if(event.target&&event.target.closest&&event.target.closest('#saveDesignBtn')){
    __lunyLastExplicitSaveClickAt=Date.now();
    lunyCancelConfirmedAutoAdd();
  }
},true);
function lunyCancelAutoAddOnEdit(event){
  const target=event.target;
  if(target&&target.id!=='lunyPreflightAcceptWarning')lunyCancelConfirmedAutoAdd();
}
document.addEventListener('input',lunyCancelAutoAddOnEdit,true);
document.addEventListener('change',lunyCancelAutoAddOnEdit,true);


// One decision and one execution path: no synthetic clicks or button interception.
var __lunySmartFillDecision=null;
function lunyAnalyzeSmartFillPixels(data,w,h){
  const band=Math.max(1,Math.round(Math.min(w,h)*.1));
  let total=0,white=0,opaque=0,rSum=0,gSum=0,bSum=0,rSq=0,gSq=0,bSq=0;
  const histogram=Object.create(null);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(x>=band&&y>=band&&x<w-band&&y<h-band)continue;
    const i=(y*w+x)*4,r=data[i],g=data[i+1],b=data[i+2],a=data[i+3];
    total++;
    if(a<24||(r>=242&&g>=242&&b>=242)){white++;continue;}
    opaque++;rSum+=r;gSum+=g;bSum+=b;rSq+=r*r;gSq+=g*g;bSq+=b*b;
    const key=[r,g,b].map(v=>Math.min(255,Math.round(v/16)*16)).join(',');
    histogram[key]=(histogram[key]||0)+1;
  }
  let top='',count=0;
  for(const key in histogram)if(histogram[key]>count){top=key;count=histogram[key];}
  const whiteRatio=total?white/total:1;
  const means=opaque?[rSum/opaque,gSum/opaque,bSum/opaque]:[255,255,255];
  const variance=opaque?Math.max(0,(rSq/opaque-means[0]**2+gSq/opaque-means[1]**2+bSq/opaque-means[2]**2)/3):0;
  const dominantShare=opaque?count/opaque:0;
  const complex=variance>1800&&dominantShare<.22;
  const rgb=complex||!top?means:top.split(',').map(Number);
  const color='#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  return {method:whiteRatio>=.5||opaque<12?'fit':'color',color,whiteRatio,variance,dominantShare,complex};
}
function lunySmartFillNoticeFor(result){
  return __lunySmartFillDecision&&__lunySmartFillDecision.stateKey===String(result.stateKey||'')?__lunySmartFillDecision.message:'';
}
function lunySmartFillPhotoToBleed(){
  lunyCancelConfirmedAutoAdd();
  if(!img)return false;
  let decision;
  try{
    const factor=Math.min(1,420/Math.max(img.width,img.height));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(img.width*factor));
    canvas.height=Math.max(1,Math.round(img.height*factor));
    const context=canvas.getContext('2d',{willReadFrequently:true});
    context.drawImage(img,0,0,canvas.width,canvas.height);
    decision=lunyAnalyzeSmartFillPixels(context.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
  }catch(error){
    console.warn('[LUNY] 智慧補邊分析失敗',error);
    return false;
  }
  const ok=decision.method==='fit'?lunyFitPhotoContentToBleed():lunyUseSuggestedEdgeColor(decision.color);
  if(!ok)return false;
  const message=decision.method==='fit'
    ?'本次採用：放大圖片填滿。請確認重要圖文沒有被裁切；原圖白底仍可能保留。'
    :'本次採用：補色邊（'+decision.color+'），保留目前圖片的大小與位置。'+(decision.complex?'外圈較複雜，已使用平均色，請確認接色效果。':'');
  __lunySmartFillDecision={...decision,stateKey:lunyPreflightStateKey(),message};
  window.LUNY_LAST_SMART_FILL={...__lunySmartFillDecision};
  lunyUpdatePreflight();
  return true;
}
window.LUNY_smartFillPhotoToBleed=lunySmartFillPhotoToBleed;


function lunyRenderPreflight(result){
  lunyUpdatePhotoZoom(result);
  const panel=lunyEnsurePreflightPanel();
  if(result.aiWorkflow){panel.dataset.preflightStatus=result.status;panel.__lunyRenderKey='';return;}
  // Keep the same DOM while dragging/zooming; CHECKING still blocks saving.
  panel.__lunyPreflightResult=result;
  const checking=result.status==='CHECKING';
  if(panel.getAttribute('aria-busy')!==String(checking))panel.setAttribute('aria-busy',String(checking));
  if(checking)return;
  const presentationKey=JSON.stringify({
    status:result.status,level:result.level,title:result.title,uiStatusLabel:result.uiStatusLabel,smartFillNotice:lunySmartFillNoticeFor(result),
    issues:result.issues,recommendations:result.recommendations,edgeChoice:result.edgeChoice,
    edgeChoiceRequired:result.edgeChoiceRequired,autoFix:result.autoFix,
    requiresClarityConfirmation:result.requiresClarityConfirmation,clarityAccepted:result.clarityAccepted,
    filePrepEligible:result.filePrepEligible,filePrepDescription:result.filePrepDescription,
    cutRisk:lunyHasCutRisk(result),artwork:!!(img||iconImg||textStr),
    prepSelected:__lunyFilePrepSelected,prepOpen:__lunyFilePrepDescriptionOpen,
    detailsOpen:__lunyPreflightDetailsOpenKey===String(result.stateKey||result.status||'')
  });
  const stateKey=String(result.stateKey||'');
  if(panel.dataset.preflightStateKey!==stateKey)panel.dataset.preflightStateKey=stateKey;
  if(panel.__lunyRenderKey===presentationKey)return;
  panel.__lunyRenderKey=presentationKey;
  lunyEnsurePreflightStyles();
  panel.dataset.preflightStatus=String(result&&result.status||'');
  panel.dataset.preflightLevel=String(result&&result.level||'');
  panel.dataset.preflightVersion=String(result&&result.version||'');
  panel.dataset.preflightStateKey=String(result&&result.stateKey||'');
  panel.dataset.preflightDiagnostics=JSON.stringify({
    flattenedRisk:result&&result.flattenedRisk||null,
    resolution:result&&result.resolution||null
  });
  const colors=result.level==='green'
    ?{border:'#238b57',background:'#f1faf4',text:'#17643e',chip:'#d9f2e1'}
    :(result.level==='yellow'
      ?{border:'#93c5fd',background:'#eff6ff',text:'#1d4ed8',chip:'#dbeafe'}
      :{border:'#d90429',background:'#fff4f5',text:'#b00020',chip:'#ffdce0'});
  panel.dataset.status=result.status;
  panel.style.setProperty('border-color',colors.border,'important');
  panel.style.setProperty('background',colors.background,'important');
  panel.style.color=colors.text;
  const issueHtml=(result.issues||[]).map(item=>`<li>${item}</li>`).join('');
  const adviceHtml=(result.recommendations||[]).map(item=>`<li>${item}</li>`).join('');
  const detailKey=String(result.stateKey||result.status||'');
  const forceDetailsOpen=!!result.edgeChoiceRequired||String(result.uiStatusLabel||result.title||'')==='解析度不足';
  const detailsOpen=forceDetailsOpen||__lunyPreflightDetailsOpenKey===detailKey;
  const hasDetails=!!(issueHtml||adviceHtml);
  const detailHtml=hasDetails
    ?`<div id="lunyPreflightDetails" ${detailsOpen?'':'hidden'} style="margin-top:9px;padding:9px 10px;border:1px solid ${colors.border};border-radius:7px;background:#fff;color:#1f2937;">${issueHtml?`<ul style="margin:0 0 ${adviceHtml?'8px':'0'} 18px;padding:0;">${issueHtml}</ul>`:''}${adviceHtml?`<div style="font-weight:900;margin-bottom:4px;">調整建議：</div><ol style="margin:0 0 0 18px;padding:0;">${adviceHtml}</ol>`:''}</div>`
    :'';
  const choiceHtml=result.edgeChoice
    ? `<div style="display:flex;align-items:center;gap:8px;margin-top:10px;padding:8px 10px;border:1px solid ${colors.border};border-radius:6px;background:#ffffff;color:#1f2937;font-weight:800;"><span style="width:24px;height:24px;flex:0 0 24px;border:2px solid #9ca3af;border-radius:4px;background:${result.edgeChoice.color};box-shadow:inset 0 0 0 1px rgba(255,255,255,.7);"></span><span>目前方案：${result.edgeChoice.label}${result.edgeChoice.mode==='color'?` ${result.edgeChoice.color.toUpperCase()}`:''}</span></div>`
    : '';
  const actions=[];
  const hasArtwork=!!(img||iconImg||textStr);
  if(result.autoFix==='MOVE_IMPORTANT_CONTENT')actions.push(lunyPreflightButton('移回安全區','safe'));
  if(result.level==='yellow')actions.push(lunyPreflightButton('縮小圖片','shrink'));
  if(hasArtwork&&String(result.uiStatusLabel||'')!=='解析度不足'){
    actions.push(lunyPreflightButton('我的圖片是白底','white'));
    actions.push(lunyPreflightButton('邊緣留白','white'));
    actions.push(lunyPreflightButton('用背景色補滿','color'));
    actions.push(lunyPreflightButton('放大圖片填滿','fit'));
  }
  actions.push(lunyPreflightButton('上傳新圖','upload'));
  actions.push(lunyPreflightButton('上一步','edge-reset'));
  const clarityConfirmationHtml=result.requiresClarityConfirmation
    ?`<label style="display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-weight:900;"><input id="lunyPreflightAcceptWarning" type="checkbox" ${result.clarityAccepted?'checked':''} style="margin-top:4px;"><span class="luny-preflight-manual-copy">我已確認圖片印刷內容，同意依目前檔案印製${lunyHasCutRisk(result)?'；確認風險區內容可被裁切。':'。'}</span></label>`
    :'';
  let decision='';
  if(result.filePrepEligible){
    const prepDescription=result.filePrepDescription||'含白邊裁除、置中、比例調整與單色出血；不含重繪、改字或重排。整理完成後提供預覽確認，製作天數從確認後起算。';
    decision+=`<div style="margin-top:12px;padding-top:12px;border-top:1px solid ${colors.border};"><div style="margin-bottom:10px;line-height:1.7;"><strong>需要我們協助處理檔案嗎？（選購）</strong><div>圖片已清楚、排版沒問題，<strong>不需加購即可製作貼紙。</strong></div></div><div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;"><label style="display:flex;gap:8px;align-items:flex-start;font-weight:800;"><input id="lunyFilePrepBasic" type="checkbox" ${__lunyFilePrepSelected?'checked':''} style="margin-top:4px;"><span>需要設計師協助基礎整理　NT${LUNY_FILE_PREP_FEE}／款（最多調整2次，超過需另外計費）</span></label><button id="lunyFilePrepDescriptionToggle" type="button" style="padding:3px 8px;border:1px solid ${colors.border};border-radius:999px;background:#fff;color:${colors.text};font-weight:800;">${__lunyFilePrepDescriptionOpen?'收合':'說明'}</button></div><div id="lunyFilePrepDescription" ${__lunyFilePrepDescriptionOpen?'':'hidden'} style="margin:6px 0 0 24px;font-size:12px;">${prepDescription}</div></div>`;
  }
  const statusLabel=String(result.uiStatusLabel||(result.level==='green'?'可製作':(result.level==='yellow'?'圖片印刷確認':'需修正')));
  const detailsToggle=hasDetails&&!forceDetailsOpen?`<button id="lunyPreflightDetailsToggle" type="button" aria-expanded="${detailsOpen?'true':'false'}" style="padding:5px 10px;border:1px solid ${colors.border};border-radius:999px;background:#fff;color:${colors.text};font-weight:900;">${detailsOpen?'收合':'展開'}</button>`:'';
  const actionsHtml=actions.length?`<div style="margin-top:12px;font-weight:900;color:#1f2937;">圖片不理想？可自行調整：</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:7px;">${actions.join('')}</div>`:'';
  const smartFillNotice=lunySmartFillNoticeFor(result);
  const smartFillHtml=smartFillNotice?`<p id="lunySmartFillNotice" role="status" style="margin:10px 0 0;color:#175b31;">${smartFillNotice}</p>`:'';
  panel.innerHTML=`<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;"><div style="font-size:17px;font-weight:900;color:${colors.text};">${statusLabel}</div>${detailsToggle}</div>${clarityConfirmationHtml}${detailHtml}${choiceHtml}${actionsHtml}${smartFillHtml}${decision}`;
  const detailsButton=panel.querySelector('#lunyPreflightDetailsToggle');
  if(detailsButton)detailsButton.addEventListener('click',function(){
    const current=panel.__lunyPreflightResult||result;
    __lunyPreflightDetailsOpenKey=detailsOpen?'':String(current.stateKey||current.status||'');
    lunyRenderPreflight(current);
  });
  const actionButtons=panel.querySelectorAll('[data-luny-preflight-action]');
  actionButtons.forEach(button=>{
    button.addEventListener('click',function(){
      lunySelectedPreflightLabel=button.textContent;
      actionButtons.forEach(candidate=>candidate.setAttribute('aria-pressed',String(candidate===button)));
      const action=button.dataset.lunyPreflightAction;
      if(action==='fit')lunySmartFillPhotoToBleed();
      if(action==='shrink')lunyShrinkPhotoIntoSafeArea();
      if(action==='safe')lunyMovePlacedContentInsideSafeArea();
      if(action==='white'){lunySetEdgeOption('on');drawPreview();}
      if(action==='color')lunyUseSuggestedEdgeColor();
      if(action==='edge-reset')lunyResetEdgeChoice();
      if(action==='upload')imgInput.click();
    });
  });
  const clarityConfirmation=panel.querySelector('#lunyPreflightAcceptWarning');
  if(clarityConfirmation)clarityConfirmation.addEventListener('change',function(){
    const current=panel.__lunyPreflightResult||result;
    const checked=!!clarityConfirmation.checked;
    const kind=String(current.warningKind||'clarity');
    __lunyPreflightWarningAccepted=checked;
    __lunyPreflightWarningAcceptanceKey=clarityConfirmation.checked
      ?lunyWarningAcceptanceKey(kind,current.stateKey)
      :'';
    if(clarityConfirmation.checked)__lunyFilePrepSelected=false;
    if(typeof window.lunyResetBleedRiskDecision==='function')window.lunyResetBleedRiskDecision();
    const confirmed=lunyUpdatePreflight();
    if(checked&&confirmed.canProceed)lunyScheduleConfirmedAutoAdd(confirmed.stateKey);
    else lunyCancelConfirmedAutoAdd();
  });
  const prep=panel.querySelector('#lunyFilePrepBasic');
  if(prep)prep.addEventListener('change',function(){__lunyFilePrepSelected=!!prep.checked;lunyUpdatePreflight();});
  const prepToggle=panel.querySelector('#lunyFilePrepDescriptionToggle');
  if(prepToggle)prepToggle.addEventListener('click',function(){__lunyFilePrepDescriptionOpen=!__lunyFilePrepDescriptionOpen;lunyRenderPreflight(result);});
}

function lunyUpdatePreflight(){
  const result=__lunyInteractiveDraw
    ? lunyMakePreflightResult(
        'CHECKING','yellow','正在重新檢查圖片位置',[],
        ['完成移動或縮放後，系統會立即重新檢查安全距離與出血。'],
        {resolution:lunyResolutionSnapshot(),flattenedRisk:null,canProceed:false}
      )
    : lunyGetPreflightResult();
  // Keep the last completed decision while a new check is in progress.
  if(!img&&!iconImg&&!textStr)__lunyLastConfirmedCutRisk=false;
  else if(result.status!=='CHECKING')__lunyLastConfirmedCutRisk=lunyHasCutRisk(result);
  result.cutRiskDetected=__lunyLastConfirmedCutRisk;
  lunyRenderPreflight(result);
  window.__LUNY_PREFLIGHT_LAST_RESULT__=result;
  document.dispatchEvent(new CustomEvent('luny:preflightChanged',{detail:result}));
  return result;
}

window.LUNY_getPreflightResult=lunyGetPreflightResult;
window.LUNY_updatePreflight=lunyUpdatePreflight;
// Async image/resolution checks can finish after the upload preview was drawn.
// Refresh only the warning layer from the latest result; never trigger another
// preflight or change the artwork transform from this event.
let __lunyRiskResultFrame=0;
document.addEventListener('luny:preflightChanged',function(){
  if(__lunyRiskResultFrame)return;
  __lunyRiskResultFrame=requestAnimationFrame(function(){
    __lunyRiskResultFrame=0;
    if(!cG||!cG.isConnected)return;
    drawImportantSafetyRiskMask(ctxG,cG,CM2PX);
  });
});

window.LUNY_fixWhiteMarginAndFillBleed=lunyFitPhotoContentToBleed;
window.LUNY_shrinkPhotoIntoSafeArea=lunyShrinkPhotoIntoSafeArea;
window.LUNY_moveImportantContentInside=lunyMovePlacedContentInsideSafeArea;
window.LUNY_PREFLIGHT_VERSION=LUNY_PREFLIGHT_VERSION;
window.lunyConfirmBleedBeforeSave=function(){
  // 儲存按鈕可能與解析度檢查同時執行；先以目前設計狀態重新分類，
  // 再更新面板，避免非設計變更造成不一致的重新分類。
  const result=lunyGetPreflightResult();
  lunyRenderPreflight(result);
  window.__LUNY_PREFLIGHT_LAST_RESULT__=result;
  document.dispatchEvent(new CustomEvent('luny:preflightChanged',{detail:result}));
  if(result.canProceed){
    approveBleedRiskTemporarily();
    return true;
  }
  const panel=document.getElementById('lunyPreflightPanel');
  if(panel)panel.scrollIntoView({behavior:'smooth',block:'center'});
  try{if(typeof setSaveStatus==='function')setSaveStatus(result.title);}catch(e){}
  return false;
};
document.addEventListener('luny:resolutionChecked',function(){
  // 解析度結果更新只應撤銷「解析度警告」的確認。
  // 僅清除舊版解析度警告狀態，不影響目前的檔案整理選擇。
  if(String(__lunyPreflightWarningAcceptanceKey||'').startsWith('resolution|')){
    __lunyPreflightWarningAccepted=false;
    __lunyPreflightWarningAcceptanceKey='';
    window.lunyResetBleedRiskDecision();
  }
  lunyUpdatePreflight();
});

/* Cut proof and print now share the same production bleed render. Guides are
   added only after the shared artwork has been produced. */
function renderExportCanvas(includeGuides,useFullImage,productionMode,fullImage){
  const size=lunyGetEffectiveSizeCm();
  const spec=lunyResolveExportSpec(size.widthCm,size.heightCm,!!productionMode);
  const exportCm2Px=spec.actualPpi/2.54;
  const out=document.createElement('canvas');
  out.width=spec.pxW;out.height=spec.pxH;
  out.__lunyExportPpi=spec.actualPpi;out.__lunyExportSpec=spec;
  const octx=out.getContext('2d');
  octx.imageSmoothingEnabled=true;octx.imageSmoothingQuality='high';
  drawAll(octx,out,exportCm2Px,{
    includeGuides:!!includeGuides,
    includeSelection:false,
    showQRTestMark:showQRTest,
    showMinText:showTestText,
    isPreview:false,
    useFullImage:!!useFullImage,
    fullImage,
    autoBleedForPrint:!!productionMode
  });
  return out;
}

/* Public, lightweight finished-sticker source for packaging/application and
   checkout previews. Keep its white-edge/crop presentation in the same order
   as drawPreview(), while still excluding guides and selection handles. */
function lunyRenderCleanFinishedPreviewCanvas(){
  const source=renderExportCanvas(false,true,false);
  if(!source||!source.width||!source.height)throw new Error('LUNY_CLEAN_PREVIEW_NOT_READY');
  const context=source.getContext('2d');
  const cm2px=Math.max(1,Number(source.__lunyExportPpi)||300)/2.54;
  drawProductWhiteEdgePreview(context,source,cm2px);
  drawProductPreviewCrop(context,source,cm2px);
  return source;
}
window.LUNY_renderCleanPreviewCanvas=lunyRenderCleanFinishedPreviewCanvas;
window.LUNY_captureCleanPreviewDataUrl=function(maxSide){
  const source=lunyRenderCleanFinishedPreviewCanvas();
  const limit=Math.max(320,Math.min(1600,Number(maxSide)||1200));
  const longest=Math.max(source.width,source.height);
  if(longest<=limit)return source.toDataURL('image/png');
  const ratio=limit/longest;
  const output=document.createElement('canvas');
  output.width=Math.max(1,Math.round(source.width*ratio));
  output.height=Math.max(1,Math.round(source.height*ratio));
  const context=output.getContext('2d',{alpha:true});
  context.imageSmoothingEnabled=true;
  context.imageSmoothingQuality='high';
  context.drawImage(source,0,0,output.width,output.height);
  return output.toDataURL('image/png');
};

window.getPrintAndCutBlobs=async function(){
  if(!validateDesignBeforeExport('printcut',{manual:false,silent:true})){
    throw new Error("LUNY_BLEED_RISK_USER_CANCELLED");
  }

  const base=baseFileName();
  let printCanvas=null,cutCanvas=null,pdfCanvas=null;
  let printBlob=null,cutBlob=null;
  let printSpec=null,cutSpec=null;

  try{
    if(lunyLabelPdf){
      const pdf=lunyLabelPdf;
      const preflightKey=lunyPreflightStateKey();
      pdfCanvas=await lunyRenderLabelPdfForOutput(pdf);
      if(lunyPreflightStateKey()!==preflightKey){
        throw new Error('PDF 編輯內容已更新，請重新確認預覽後再加入清單。');
      }
    }
    // 先產生印刷檔並立即轉成 Blob，完成後釋放大型 Canvas，
    // 避免印刷與切割兩張高解析 Canvas 同時占用記憶體。
    printCanvas=renderPrintCanvas(pdfCanvas);
    if(!printCanvas)throw new Error("無法產生 print canvas");
    printSpec=printCanvas.__lunyExportSpec||null;
    printBlob=await lunyCanvasToPngBlob(printCanvas,'印刷檔');
    printCanvas.width=1;printCanvas.height=1;printCanvas=null;

    // 正式切割檔使用相同動態 PPI，並改用原始完整圖片。
    cutCanvas=renderExportCanvas(true,true,true,pdfCanvas);
    if(!cutCanvas)throw new Error("無法產生 cut canvas");
    cutSpec=cutCanvas.__lunyExportSpec||null;
    cutBlob=await lunyCanvasToPngBlob(cutCanvas,'切割檔');
    cutCanvas.width=1;cutCanvas.height=1;cutCanvas=null;
  }catch(err){
    try{if(printCanvas){printCanvas.width=1;printCanvas.height=1;}}catch(e){}
    try{if(cutCanvas){cutCanvas.width=1;cutCanvas.height=1;}}catch(e){}
    throw err;
  }finally{
    lunyReleasePdfCanvas(pdfCanvas);
  }

  if(!printBlob||!cutBlob){
    throw new Error("Missing print/cut Blob");
  }

  await lunyAssertDistinctOutputBlobs(printBlob,cutBlob,base);

  const ppi=Number(printSpec&&printSpec.actualPpi||0);
  console.log('[LUNY] 正式輸出解析度',{
    targetPpi:printSpec&&printSpec.targetPpi,
    actualPpi:ppi,
    widthPx:printSpec&&printSpec.pxW,
    heightPx:printSpec&&printSpec.pxH,
    capped:!!(printSpec&&printSpec.capped)
  });

  return{
    print:{
      filename:`${base}_印刷檔.png`,blob:printBlob,contentType:'image/png',sizeBytes:printBlob.size,
      ppi:ppi,widthPx:Number(printSpec&&printSpec.pxW||0),heightPx:Number(printSpec&&printSpec.pxH||0),
      targetPpi:Number(printSpec&&printSpec.targetPpi||0),capped:!!(printSpec&&printSpec.capped)
    },
    cut:{
      filename:`${base}_切割檔.png`,blob:cutBlob,contentType:'image/png',sizeBytes:cutBlob.size,
      ppi:Number(cutSpec&&cutSpec.actualPpi||ppi),widthPx:Number(cutSpec&&cutSpec.pxW||0),heightPx:Number(cutSpec&&cutSpec.pxH||0),
      targetPpi:Number(cutSpec&&cutSpec.targetPpi||0),capped:!!(cutSpec&&cutSpec.capped)
    }
  };
};})();

/* ===== LUNY 滿版底色補丁已整合於同一檔案：開始 ===== */
/* LUNY 滿版底色 Phase 3：正式輸出由 drawAll/renderPrintCanvas 直接繪製；此區只保留預覽 overlay 與小縮圖裝飾。 */
/* LUNY 滿版底色修正版 v7.9：
   修正：
   1. 不再把滿版底色直接補畫到 canvasGuides 本體，避免縮放/拖曳時閃爍。
   2. 改用獨立透明 overlay canvas，滿版底色與提示文字固定在上層。
   3. 正式 print/cut 的滿版底色由 drawAll/renderPrintCanvas 直接寫入，不再攔截 toDataURL。
   4. 切割線預覽圖也會套用滿版底色，避免儲存設計後預覽與畫面不一致。
   5. 儲存設計縮圖改由明確的縮圖裝飾函式套用滿版底色，不修改 Canvas prototype。
   6. Phase 3 正式輸出使用 getPrintAndCutBlobs，不再建立大型 Base64 字串。
   7. 滿版底色可預設透明，讓已自行預留出血的客戶不需要再額外套色。 */
(function(){
  const BLEED_CM = 0.2;
  const GAP_CM = 0.25;
  const OVERLAY_ID = 'lunyFullBleedOverlayCanvas';
  const OVERLAY_MAX_SIDE_PX = 1800;
  const OVERLAY_MAX_TOTAL_PIXELS = 3200000;

  function $(id){ return document.getElementById(id); }
  function getEdgeOption(){ return String(window.LUNY_EDGE_FILL_MODE||'off').toLowerCase(); }
  function isEdgeColorEnabled(){
    const toggle = $('edgeColorEnabled');
    if(toggle) return !!toggle.checked;
    // 舊頁面若沒有此勾選框，維持舊邏輯：有 edgeColor 就套色。
    return true;
  }
  function getEdgeColor(){
    if((getEdgeOption() || 'off') !== 'color') return null;
    return $('edgeColor')?.value || $('bgColor')?.value || '#ffffff';
  }
  function getEdgeColorLabel(){
    const color = getEdgeColor();
    return color ? color : '透明／自行出血';
  }
  function isFullBleedMode(){ const v=String(getEdgeOption()||'off').toLowerCase(); return ['color','edgecolor','fullcolor'].includes(v); }
  function getShapeValue(){ return $('shape')?.value || 'circle'; }

  function roundedRectPath(ctx,x,y,w,h,r){
    const rr=Math.min(r,Math.min(w,h)/2);
    ctx.moveTo(x+rr,y); ctx.lineTo(x+w-rr,y); ctx.arcTo(x+w,y,x+w,y+rr,rr);
    ctx.lineTo(x+w,y+h-rr); ctx.arcTo(x+w,y+h,x+w-rr,y+h,rr);
    ctx.lineTo(x+rr,y+h); ctx.arcTo(x,y+h,x,y+h-rr,rr);
    ctx.lineTo(x,y+rr); ctx.arcTo(x,y,x+rr,y,rr);
  }

  function archPath(ctx,x,y,w,h,cm2px){
    const r=Math.max(0.5,Math.min(w/2,h));
    const cx=x+w/2, cy=y+r, rr=0.1*cm2px;
    ctx.moveTo(x+rr,y+h); ctx.arcTo(x,y+h,x,y+h-rr,rr);
    ctx.lineTo(x,cy); ctx.arc(cx,cy,r,Math.PI,0,false);
    ctx.lineTo(x+w,y+h-rr); ctx.arcTo(x+w,y+h,x+w-rr,y+h,rr);
  }

  function addShapePath(ctx,shapeValue,cx,cy,w,h,cm2px){
    if(shapeValue === 'custom' && typeof window.__lunyAddCustomShapePath === 'function' && window.__lunyAddCustomShapePath(ctx,w,h,cm2px)) return;
    const s = shapeValue;
    const rpx = 0.1 * cm2px;
    if(s === 'circle'){
      ctx.arc(cx,cy,Math.min(w,h)/2,0,Math.PI*2);
    }else if(s === 'roundrect'){
      roundedRectPath(ctx,cx-w/2,cy-h/2,w,h,rpx); ctx.closePath();
    }else if(s === 'ellipse'){
      ctx.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);
    }else if(s === 'arch'){
      archPath(ctx,cx-w/2,cy-h/2,w,h,cm2px); ctx.closePath();
    }else{
      roundedRectPath(ctx,cx-w/2,cy-h/2,w,h,rpx); ctx.closePath();
    }
  }

  function drawTopWarning(ctx,W,H,b,gap,cm2px,safeW,safeH){/* v7.9.13：預覽畫布 overlay 不再顯示提示文字，避免遮住客戶圖片。 */return;}

  function drawDimensionMarkers(ctx,W,H,cm2px){
    try{
      const wInput = $('widthCm');
      const hInput = $('heightCm');
      const widthCm = Math.max(0.1, parseFloat(wInput?.value || '0'));
      const heightCm = Math.max(0.1, parseFloat(hInput?.value || '0'));

      const b = BLEED_CM * cm2px;
      const cutX1 = b;
      const cutY1 = b;
      const cutX2 = W - b;
      const cutY2 = H - b;

      const labelFont = Math.max(11, Math.min(16, W * 0.028));
      const lineW = Math.max(1.6, W * 0.0032);
      const tick = Math.max(8, Math.min(16, W * 0.028));
      const pad = Math.max(10, Math.min(20, W * 0.035));

      function haloText(text,x,y,rotate){
        ctx.save();
        ctx.translate(x,y);
        if(rotate) ctx.rotate(rotate);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${labelFont}px "Noto Sans TC", sans-serif`;
        ctx.lineJoin = 'round';
        ctx.miterLimit = 2;
        ctx.strokeStyle = 'rgba(255,255,255,0.96)';
        ctx.lineWidth = Math.max(4, labelFont * 0.34);
        ctx.strokeText(text,0,0);
        ctx.fillStyle = '#4b5563';
        ctx.fillText(text,0,0);
        ctx.restore();
      }

      function strokeLine(points){
        ctx.save();
        ctx.strokeStyle = '#4b5563';
        ctx.lineWidth = lineW;
        ctx.lineCap = 'round';
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for(let i=1;i<points.length;i++) ctx.lineTo(points[i][0], points[i][1]);
        ctx.stroke();
        ctx.restore();
      }

      // 下方寬度標示，畫在最外圈內側，避免被滿版底色蓋住。
      const by = Math.max(8, Math.min(H - 8, H - pad));
      strokeLine([[cutX1,by],[cutX2,by]]);
      strokeLine([[cutX1,by-tick/2],[cutX1,by+tick/2]]);
      strokeLine([[cutX2,by-tick/2],[cutX2,by+tick/2]]);
      haloText(`${Number.isInteger(widthCm) ? widthCm.toFixed(0) : widthCm.toFixed(1)}cm`, W/2, Math.max(labelFont, by - labelFont*0.95), 0);

      // 左側高度標示。
      const lx = Math.max(8, Math.min(W - 8, pad));
      strokeLine([[lx,cutY1],[lx,cutY2]]);
      strokeLine([[lx-tick/2,cutY1],[lx+tick/2,cutY1]]);
      strokeLine([[lx-tick/2,cutY2],[lx+tick/2,cutY2]]);
      haloText(`${Number.isInteger(heightCm) ? heightCm.toFixed(0) : heightCm.toFixed(1)}cm`, Math.min(W - labelFont, lx + labelFont*1.15), H/2, -Math.PI/2);
    }catch(e){
      console.warn('[LUNY] 尺寸標記重畫失敗：', e);
    }
  }

  function drawEdgeRing(ctx,W,H,cm2px,color,withGuideLines,withWarning){
    const shapeValue = getShapeValue();
    const b = BLEED_CM * cm2px;
    const gap = GAP_CM * cm2px;
    const cx = W / 2;
    const cy = H / 2;
    const cutW = W - 2*b;
    const cutH = H - 2*b;
    const bleedW = cutW + 2*b;
    const bleedH = cutH + 2*b;
    const safeW = Math.max(1, cutW - 2*gap);
    const safeH = Math.max(1, cutH - 2*gap);

    if(color){
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      addShapePath(ctx,shapeValue,cx,cy,cutW,cutH,cm2px);
      // 與 applySelectedEdgeColor／正式印刷規則一致：填滿綠色安全線以外區域。
      addShapePath(ctx,shapeValue,cx,cy,safeW,safeH,cm2px);
      ctx.fill('evenodd');
      ctx.restore();
    }

    if(withGuideLines){
      function stroke(w,h,color,lineWidth,dash){
        ctx.save();
        ctx.strokeStyle=color;
        ctx.lineWidth=lineWidth;
        ctx.setLineDash(dash||[]);
        ctx.beginPath();
        addShapePath(ctx,shapeValue,cx,cy,w,h,cm2px);
        ctx.stroke();
        ctx.restore();
      }
      if(!color)stroke(bleedW,bleedH,'#888888',4,[8,8]);
      stroke(cutW,cutH,'#D3162D',4,[]);
      stroke(safeW,safeH,'#32CD32',4,[8,8]);
    }

    if(withGuideLines&&!color){
      drawDimensionMarkers(ctx,W,H,cm2px);
    }

    if(withWarning){
      drawTopWarning(ctx,W,H,b,gap,cm2px,safeW,safeH);
    }
  }

  function renderMatchedPreviewCanvas(maxSide){
    const source=$('canvasGuides');
    if(!source||!source.width||!source.height)return null;
    const requested=Math.max(160,Math.min(1200,Number(maxSide)||960));
    // 直接依目前設計狀態重繪，因此可安全輸出 960px，不是把低解析畫布硬放大。
    const ratio=requested/Math.max(source.width,source.height);
    const width=Math.max(1,Math.round(source.width*ratio));
    const height=Math.max(1,Math.round(source.height*ratio));
    const out=document.createElement('canvas');
    out.width=width;
    out.height=height;
    const ctx=out.getContext('2d');
    if(!ctx)return null;
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';
    const widthCm=Math.max(1,parseFloat($('widthCm')?.value||'5'));
    const cm2px=width/(widthCm+BLEED_CM*2);
    drawAll(ctx,out,cm2px,{
      includeGuides:false,
      includeSelection:false,
      showQRTestMark:false,
      showMinText:false,
      isPreview:true,
      useFullImage:false,
      autoBleedForPrint:false
    });
    try{drawProductWhiteEdgePreview(ctx,out,cm2px);}catch(e){}
    try{drawProductPreviewCrop(ctx,out,cm2px);}catch(e){}
    // 裁切遮罩可能蓋住主畫布外圈，因此在最上層補回綠色安全線外的邊緣色。
    drawEdgeRing(ctx,width,height,cm2px,getEdgeColor(),false,false);
    return out;
  }
  window.LUNY_renderMatchedPreviewCanvas=renderMatchedPreviewCanvas;

  function decoratePreviewThumbCanvas(canvas){
    if(!canvas||!isFullBleedMode())return canvas;
    if(window.__lunyFullBleedShouldApplyColor&&!window.__lunyFullBleedShouldApplyColor())return canvas;
    const ctx=canvas.getContext&&canvas.getContext('2d');
    if(!ctx)return canvas;
    const wcm=Math.max(1,parseFloat($('widthCm')?.value||'5'));
    const cm2px=(canvas.width||1)/(wcm+BLEED_CM*2);
    drawEdgeRing(ctx,canvas.width,canvas.height,cm2px,getEdgeColor(),false,false);
    return canvas;
  }
  window.LUNY_decoratePreviewThumbCanvas=decoratePreviewThumbCanvas;

  function getOrCreateOverlay(){
    const canvas = $('canvasGuides');
    if(!canvas) return null;
    let overlay = $(OVERLAY_ID);
    if(!overlay){
      overlay = document.createElement('canvas');
      overlay.id = OVERLAY_ID;
      overlay.setAttribute('aria-hidden','true');
      overlay.style.position = 'absolute';
      overlay.style.pointerEvents = 'none';
      overlay.style.zIndex = '20';
      overlay.style.margin = '0';
      overlay.style.padding = '0';
      // 重要：外部 CSS 可能會對所有 canvas 加白底/邊框，overlay 一定要強制透明，否則會蓋住主圖。
      overlay.style.setProperty('background', 'transparent', 'important');
      overlay.style.setProperty('background-color', 'transparent', 'important');
      overlay.style.setProperty('border', '0', 'important');
      overlay.style.setProperty('box-shadow', 'none', 'important');
      overlay.style.setProperty('outline', '0', 'important');
      overlay.style.setProperty('border-radius', '0', 'important');
      const parent = canvas.parentElement;
      if(parent){
        const cs = window.getComputedStyle(parent);
        if(cs.position === 'static') parent.style.position = 'relative';
        parent.appendChild(overlay);
      }
    }
    return overlay;
  }

  function syncOverlayPosition(){
    const canvas = $('canvasGuides');
    const overlay = getOrCreateOverlay();
    if(!canvas || !overlay) return null;
    const cssW = Math.max(1,canvas.clientWidth||canvas.width||1);
    const cssH = Math.max(1,canvas.clientHeight||canvas.height||1);
    const dpr = Math.max(1,Math.min(2,window.devicePixelRatio||1));
    let targetW = Math.max(1,Math.round(cssW*dpr));
    let targetH = Math.max(1,Math.round(cssH*dpr));
    let limitScale = 1;
    const maxSide = Math.max(targetW,targetH);
    if(maxSide>OVERLAY_MAX_SIDE_PX)limitScale=Math.min(limitScale,OVERLAY_MAX_SIDE_PX/maxSide);
    const totalPixels = targetW*targetH;
    if(totalPixels>OVERLAY_MAX_TOTAL_PIXELS)limitScale=Math.min(limitScale,Math.sqrt(OVERLAY_MAX_TOTAL_PIXELS/totalPixels));
    if(limitScale<1){
      targetW=Math.max(1,Math.round(targetW*limitScale));
      targetH=Math.max(1,Math.round(targetH*limitScale));
    }
    if(overlay.width!==targetW)overlay.width=targetW;
    if(overlay.height!==targetH)overlay.height=targetH;
    overlay.style.left = canvas.offsetLeft + 'px';
    overlay.style.top = canvas.offsetTop + 'px';
    overlay.style.width = cssW + 'px';
    overlay.style.height = cssH + 'px';
    return overlay;
  }

  let overlayRAF = null;
  function renderOverlay(){
    const canvas = $('canvasGuides');
    if(!canvas)return;
    if(!isFullBleedMode()||(window.__lunyFullBleedShouldApplyColor&&!window.__lunyFullBleedShouldApplyColor())){
      const existingOverlay=$(OVERLAY_ID);
      if(existingOverlay){
        existingOverlay.style.display='none';
        if(existingOverlay.width!==1)existingOverlay.width=1;
        if(existingOverlay.height!==1)existingOverlay.height=1;
      }
      return;
    }
    const overlay = syncOverlayPosition();
    if(!overlay) return;
    const ctx = overlay.getContext('2d');
    ctx.clearRect(0,0,overlay.width,overlay.height);
    overlay.style.display = 'block';
    const wcm = Math.max(1, parseFloat($('widthCm')?.value || '5'));
    const cm2px = overlay.width / (wcm + BLEED_CM * 2);
    // 前台畫布立即顯示邊緣色；drawEdgeRing 會填滿綠色安全線以外區域。
    drawEdgeRing(ctx,overlay.width,overlay.height,cm2px,getEdgeColor(),!!$('safetyGuideToggle')?.checked,false);
    try{drawImportantSafetyRiskMask(ctx,overlay,cm2px);}catch(e){}
  }

  function scheduleOverlay(){
    if(overlayRAF) cancelAnimationFrame(overlayRAF);
    overlayRAF = requestAnimationFrame(function(){
      overlayRAF = null;
      renderOverlay();
    });
  }

  function updateEdgeColorUI(){
    const mode = (getEdgeOption() || 'off').toLowerCase();
    const isColorMode = ['color','edgecolor','fullcolor'].includes(mode);
    const wrap = $('edgeColorWrap');
    const label = $('edgeColorLabel');
    const note = $('edgeColorNote');
    const colorInput = $('edgeColor');
    const oldToggle = $('edgeColorEnabled');
    if(wrap) wrap.style.display = isColorMode ? 'block' : 'none';
    if(label) label.textContent = '滿版底色 / 邊框顏色：';
    if(colorInput){
      colorInput.disabled = !isColorMode;
      colorInput.style.opacity = isColorMode ? '1' : '0.45';
      colorInput.style.cursor = isColorMode ? 'pointer' : 'not-allowed';
    }
    if(oldToggle){
      oldToggle.checked = isColorMode;
      const oldWrap = oldToggle.closest('label');
      if(oldWrap) oldWrap.style.display = 'none';
    }
    if(note){
      note.textContent = isColorMode
        ? '選擇要延伸到最外圈的背景色，系統會用此顏色補滿出血區。'
        : '預覽維持原始狀態；正式印刷檔會自動從裁切線內側 1mm 延伸至裁切線外 2mm。';
    }
    scheduleOverlay();
  }

  ['shape','widthCm','heightCm','bgColor','edgeColor','edgeColorEnabled'].forEach(id=>{
    const el = $(id);
    if(el){
      el.addEventListener('input',scheduleOverlay);
      el.addEventListener('change',scheduleOverlay);
    }
  });

  document.querySelectorAll('input[name="edgeOption"]').forEach(el=>{
    el.addEventListener('change',updateEdgeColorUI);
  });

  ['imgFile','iconFile'].forEach(id=>{
    const el = $(id);
    if(el) el.addEventListener('change',()=>setTimeout(scheduleOverlay,80));
  });

  window.addEventListener('resize',scheduleOverlay);
  window.addEventListener('orientationchange',()=>setTimeout(scheduleOverlay,150));

  window.getEdgeTextValue = function(value, color){
    if(String(value).toLowerCase() === 'on') return '加白邊';
    return (window.__lunyFullBleedShouldApplyColor && window.__lunyFullBleedShouldApplyColor())
      ? ('滿版底色 ' + (color || getEdgeColorLabel()))
      : (isMirrorBleedEdgeMode() ? '印刷檔自動出血' : '原始狀態');
  };

  function installPreviewThumbPatch(){
    let thumbReady=false;
    const originalMakePreviewThumb=window.makePreviewThumb;
    if(typeof originalMakePreviewThumb==='function'){
      if(originalMakePreviewThumb.__lunyBackendPreviewMatchV1){
        thumbReady=true;
      }else{
        const patchedThumb=function(maxSize,quality){
          const requested=Number(maxSize);
          const safeMax=Math.max(160,Math.min(360,requested>0?requested:360));
          const safeQuality=Math.max(0.72,Math.min(0.86,Number(quality)||0.82));
          try{if(typeof window.drawPreview==='function')window.drawPreview();}catch(e){}
          const out=renderMatchedPreviewCanvas(safeMax);
          return out?out.toDataURL('image/jpeg',safeQuality):originalMakePreviewThumb.call(this,safeMax,safeQuality);
        };
        patchedThumb.__lunyBackendPreviewMatchV1=true;
        patchedThumb.__lunyFullBleedThumbPatchedV7=true;
        patchedThumb.__lunyFullBleedThumbPatchedV7947=true;
        window.makePreviewThumb=patchedThumb;
        thumbReady=true;
      }
    }

    let blobReady=false;
    const originalMakePreviewThumbBlob=window.makePreviewThumbBlob_;
    if(typeof originalMakePreviewThumbBlob==='function'){
      if(originalMakePreviewThumbBlob.__lunyBackendPreviewMatchV1){
        blobReady=true;
      }else{
        const patchedBlob=async function(maxSize,quality){
          try{if(typeof window.drawPreview==='function')window.drawPreview();}catch(e){}
          const requested=Math.max(960,Number(maxSize)||0);
          const out=renderMatchedPreviewCanvas(requested);
          if(!out)return originalMakePreviewThumbBlob.call(this,maxSize,quality);
          const widthPx=out.width,heightPx=out.height;
          const safeQuality=Math.max(0.84,Math.min(0.92,Number(quality)||0.86));
          const blob=await canvasToBlobSafe(out,'image/jpeg',safeQuality);
          if(!blob||!blob.size)throw new Error('預覽圖轉換失敗，未產生有效圖檔');
          try{out.width=1;out.height=1;}catch(e){}
          return {blob,contentType:'image/jpeg',widthPx,heightPx,sizeBytes:blob.size};
        };
        patchedBlob.__lunyBackendPreviewMatchV1=true;
        window.makePreviewThumbBlob_=patchedBlob;
        blobReady=true;
      }
    }
    return thumbReady&&blobReady;
  }

  function tryInstallThumbPatch(retry){
    if(installPreviewThumbPatch()) return;
    if(retry > 0) setTimeout(()=>tryInstallThumbPatch(retry-1),120);
  }

  window.addEventListener('load',function(){
    updateEdgeColorUI();
    tryInstallThumbPatch(30);
    scheduleOverlay();
  });

  tryInstallThumbPatch(30);
  setTimeout(function(){ updateEdgeColorUI(); scheduleOverlay(); tryInstallThumbPatch(30); }, 200);
})();


/* LUNY V7.9 修正：
   滿版底色預設透明不補色，不用透明色去畫。
   因為 V5 會先把 bgColor 白底畫進 canvas，透明色無法抵消白底。
   只有勾選 #edgeColorEnabled 時，才會把滿版底色圈套用到預覽、縮圖、print/cut。 */
(function(){
  function $(id){ return document.getElementById(id); }

  function ensureEdgeColorToggle(){
    var wrap = $("edgeColorWrap");
    var color = $("edgeColor");
    if(!wrap || !color) return;
    var enabled = $("edgeColorEnabled");
    if(enabled){
      var oldBox = enabled.closest('label');
      if(oldBox) oldBox.style.display = 'none';
    }
    color.disabled = ((document.querySelector('input[name="edgeOption"]:checked')?.value || 'off') !== 'color');
    color.style.opacity = color.disabled ? '0.45' : '1';
  }

  function isColorApplyEnabled(){
    var v=String((document.querySelector('input[name="edgeOption"]:checked')?.value)||'off').toLowerCase();
    return ['color','edgecolor','fullcolor'].includes(v);
  }

  window.__lunyFullBleedShouldApplyColor = isColorApplyEnabled;

  document.addEventListener("DOMContentLoaded", ensureEdgeColorToggle);
  window.addEventListener("load", function(){
    ensureEdgeColorToggle();
    setTimeout(ensureEdgeColorToggle, 300);
  });
})();



/* LUNY V7.9 UI 修正：
   滿版底色 / 邊框顏色：打勾後才啟用色票，並維持提示文案。 */
(function(){
  function $(id){ return document.getElementById(id); }

  function syncEdgeColorUIV77(){
    var wrap = $("edgeColorWrap");
    var color = $("edgeColor");
    var enabled = $("edgeColorEnabled");
    var label = $("edgeColorLabel");
    var note = $("edgeColorNote");

    if(label) label.textContent = "滿版底色 / 邊框顏色：";
    if(note) note.textContent = "若要避免白邊，請選擇要延伸到最外圈的背景色";

    if(!color || !enabled) return;

    color.disabled = !enabled.checked;
    color.style.opacity = enabled.checked ? "1" : "0.45";
    color.style.cursor = enabled.checked ? "pointer" : "not-allowed";

    if(!color.value || color.value === "transparent"){
      color.value = "#ffffff";
    }

    if(wrap){
      wrap.style.display = ((document.querySelector('input[name="edgeOption"]:checked')?.value || "off") === "color") ? "block" : "none";
    }
  }

  function bindV77(){
    var enabled = $("edgeColorEnabled");
    var color = $("edgeColor");

    if(enabled && !enabled.__lunyV77Bound){
      enabled.__lunyV77Bound = true;
      enabled.addEventListener("change", function(){
        syncEdgeColorUIV77();
        try{
          if(color){
            color.dispatchEvent(new Event("input", { bubbles:true }));
            color.dispatchEvent(new Event("change", { bubbles:true }));
          }
        }catch(e){}
      });
    }

    document.querySelectorAll('input[name="edgeOption"]').forEach(function(el){
      if(el.__lunyV77Bound) return;
      el.__lunyV77Bound = true;
      el.addEventListener("change", function(){
        setTimeout(syncEdgeColorUIV77, 0);
      });
    });

    syncEdgeColorUIV77();
  }

  document.addEventListener("DOMContentLoaded", function(){
    setTimeout(bindV77, 0);
    setTimeout(bindV77, 300);
  });
  window.addEventListener("load", function(){
    setTimeout(bindV77, 0);
    setTimeout(bindV77, 300);
    setTimeout(bindV77, 1000);
  });
})();
/* ===== LUNY 滿版底色補丁已整合於同一檔案：結束 ===== */

/* LUNY v7.9.20：將「滿版底色 / 邊框顏色」提升為與保留白邊同層級選項。 */
(function(){
  function $(id){ return document.getElementById(id); }
  function ensureColorOption(){
    if(document.getElementById('edgeOptionColor')) return;
    var first = document.querySelector('input[name="edgeOption"]');
    if(!first) return;
    var host = $('edgeChoiceUI') || first.closest('div,fieldset,.segmented,.radio-group,label')?.parentElement || first.parentElement;
    if(!host) return;
    var label = document.createElement('label');
    label.id = 'edgeOptionColorLabel';
    label.style.display = 'inline-flex';
    label.style.alignItems = 'center';
    label.style.gap = '6px';
    label.style.margin = '6px 10px 6px 0';
    label.style.cursor = 'pointer';
    label.innerHTML = '<input type="radio" name="edgeOption" id="edgeOptionColor" value="color"> <span>滿版底色 / 邊框顏色</span>';
    host.appendChild(label);
    label.querySelector('input').addEventListener('change', function(){
      syncColorOptionUI();
      try{ if(typeof window.drawPreview === 'function') window.drawPreview(); }catch(e){}
    });
  }
  function syncColorOptionUI(){
    var value = document.querySelector('input[name="edgeOption"]:checked')?.value || 'off';
    var isColor = value === 'color';
    var wrap = $('edgeColorWrap');
    var color = $('edgeColor');
    var note = $('edgeColorNote');
    var label = $('edgeColorLabel');
    var oldToggle = $('edgeColorEnabled');
    if(wrap) wrap.style.display = isColor ? 'block' : 'none';
    if(color){
      color.disabled = !isColor;
      color.style.opacity = isColor ? '1' : '0.45';
      color.style.cursor = isColor ? 'pointer' : 'not-allowed';
      if((!color.value || color.value === 'transparent') && isColor) color.value = '#ffffff';
    }
    if(label) label.textContent = '滿版底色 / 邊框顏色：';
    if(note) note.textContent = isColor ? '選擇要補到出血區的背景色。' : '只有選擇「滿版底色 / 邊框顏色」時才需要設定此色票。';
    if(oldToggle){
      oldToggle.checked = isColor;
      var oldBox = oldToggle.closest('label');
      if(oldBox) oldBox.style.display = 'none';
    }
  }
  document.addEventListener('DOMContentLoaded', function(){
    ensureColorOption();
    setTimeout(syncColorOptionUI, 0);
  });
  window.addEventListener('load', function(){
    ensureColorOption();
    setTimeout(syncColorOptionUI, 0);
    setTimeout(syncColorOptionUI, 300);
  });
  document.addEventListener('change', function(e){
    if(e.target && (e.target.name === 'edgeOption' || e.target.id === 'edgeColor')){
      setTimeout(syncColorOptionUI, 0);
    }
  }, true);
})();


/* LUNY v7.9.32：預覽畫布預設白底，外框灰色。 */
(function(){
  function ensurePreviewQualityNotice(canvas){
    if(!canvas||!canvas.parentElement)return;
    var notice=document.getElementById('lunyPreviewQualityNotice');
    if(!notice){
      notice=document.createElement('div');
      notice.id='lunyPreviewQualityNotice';
      notice.style.cssText='max-width:520px;margin:8px auto 4px;padding:9px 12px;border:1px solid #dbe7dd;border-radius:10px;background:#f5faf6;color:#45604a;font-size:12px;line-height:1.55;text-align:center;box-sizing:border-box;';
      notice.innerHTML='<strong>預覽為螢幕顯示示意</strong><br>正式印刷會使用您上傳的原始檔製作，不會使用這張預覽縮圖；實際清晰度請以解析度檢查結果為準。';
      canvas.insertAdjacentElement('afterend',notice);
    }
  }
  function applyCanvasPresentation(){
    var canvas=document.getElementById('canvasGuides');
    if(!canvas) return;
    canvas.style.background='#ffffff';
    canvas.style.border='1px solid #d1d5db';
    canvas.style.borderRadius='12px';
    canvas.style.boxSizing='border-box';
    canvas.style.imageRendering='auto';
    ensurePreviewQualityNotice(canvas);
  }
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(applyCanvasPresentation,0); });
  window.addEventListener('load', function(){ setTimeout(applyCanvasPresentation,0); setTimeout(applyCanvasPresentation,300); });
})();

/* V9：印刷材質效果不得回退到 canvasGuides，避免把刀線、尺寸與警示一起套入材質圖。 */
(function(){
  if(window.__LUNY_MATERIAL_CLEAN_SOURCE_V9__) return;
  window.__LUNY_MATERIAL_CLEAN_SOURCE_V9__=true;

  function captureMaterialFinishedPreview(){
    if(typeof window.LUNY_captureCleanPreviewDataUrl!=='function'){
      throw new Error('LUNY_MATERIAL_CLEAN_PREVIEW_NOT_READY');
    }
    return window.LUNY_captureCleanPreviewDataUrl(1200);
  }
  captureMaterialFinishedPreview.__lunyMaterialCleanSourceV9=true;

  function installMaterialCleanSource(){
    var api=window.LUNY_LABEL_MATERIAL_PREVIEW;
    if(!api)return false;
    if(api.captureFinalDesign!==captureMaterialFinishedPreview){
      api.captureFinalDesign=captureMaterialFinishedPreview;
    }
    return true;
  }

  function installWithRetry(remaining){
    if(installMaterialCleanSource()||remaining<=0)return;
    window.setTimeout(function(){installWithRetry(remaining-1);},120);
  }

  installWithRetry(40);
  document.addEventListener('DOMContentLoaded',function(){installWithRetry(40);});
  window.addEventListener('load',function(){
    installWithRetry(40);
    window.setTimeout(function(){installWithRetry(10);},700);
  });
})();

(function(){
  let pending=false;
  function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;if(window.LUNY_fitPreviewDisplay)window.LUNY_fitPreviewDisplay();});}
  function bind(){const frame=document.getElementById('lunyPreviewCanvasFrame');if(frame&&window.ResizeObserver)new ResizeObserver(schedule).observe(frame);schedule();}
  window.addEventListener('resize',schedule);
  document.addEventListener('luny:preflightChanged',schedule);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();


/* AI artwork: upload preview, then explicitly add to checkout list. */
(function(){
  'use strict';
  if(location.pathname.replace(/\/+$/,'')!=='/label-stickers')return;
  const byId=id=>document.getElementById(id);
  const setText=(node,text)=>{if(node&&node.textContent!==text)node.textContent=text;};
  let scheduled=false,lastJump='';
  function getState(){return window.LUNY_getAiPreviewState?.()||null;}
  function sync(){
    scheduled=false;
    const state=getState(),ready=!!state?.canProceed;
    const busy=!!(window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__||window.__LUNY_CHECKOUT_UI_LOCKED__);
    const saved=ready&&!!window.LUNY_labelUXHasSaved?.();
    const next=byId('lunyAiPreviewNextStep'),button=byId('lunyAiPreviewNextBtn'),save=byId('saveDesignBtn');
    document.documentElement.classList.toggle('luny-ai-direct-flow',!!state);
    setText(document.querySelector('.luny-ai-preview-still-needed'),'提供 AI 完稿檔連結後，上傳從同一份 AI 檔匯出的 JPG／PNG，即可進入「加入結帳清單」，不需額外通過圖片預覽檢查。');
    if(next){
      setText(next.querySelector('strong'),ready?'下一步：加入結帳清單':'下一步：上傳 JPG／PNG 預覽圖');
      setText(byId('lunyAiPreviewNextHelp'),ready?'預覽圖已上傳，請按下方按鈕加入結帳清單。正式製作以經確認的 AI 完稿檔為準。':'提供 AI 連結後，請上傳從這份 AI 檔匯出的 JPG／PNG；上傳成功即可加入結帳清單，不需額外通過預覽檢查。正式製作以經確認的 AI 完稿檔為準。');
    }
    if(button){
      setText(button,busy?'加入中…':saved?'查看已加入清單':ready?'加入結帳清單':'下一步：上傳預覽圖');
      const disabled=busy||(ready&&!!save?.disabled);
      if(button.disabled!==disabled)button.disabled=disabled;
    }
    if(ready&&lastJump!==state.stateKey&&!busy&&!saved){
      lastJump=state.stateKey;
      requestAnimationFrame(()=>{const current=getState();if(current?.canProceed&&current.stateKey===state.stateKey){next?.scrollIntoView({behavior:'smooth',block:'center'});button?.focus({preventScroll:true});}});
    }
    if(!state)lastJump='';
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(sync);}}
  function refresh(){window.LUNY_updatePreflight?.();schedule();}
  function bind(){
    if(!byId('lunyAiDirectStyles')){
      const style=document.createElement('style');style.id='lunyAiDirectStyles';
      style.textContent='.luny-ai-direct-flow #lunyPreflightPanel,.luny-ai-direct-flow #edgeChoiceUI,.luny-ai-direct-flow #lunyResolutionPanel,.luny-ai-direct-flow #lunyPreviewSupportPanel>div,.luny-ai-direct-flow .luny-trust-note{display:none!important}#lunyAiPreviewNextBtn:disabled{opacity:.55;cursor:wait}';
      document.head.appendChild(style);
    }
    document.addEventListener('luny:preflightChanged',schedule);
    document.addEventListener('input',e=>{if(e.target?.id==='lunyProductionArtworkUrl')refresh();});
    document.addEventListener('change',e=>{if(e.target?.matches?.('#lunyProductionArtworkUrl,#lunyProcessWhiteInk,#lunyProcessFoil,#lunyProcessSerial,#lunySerialRiskAccept,input[name="lunyFoilColor"],#shape,#widthCm,#heightCm,#quantity,#imgFile'))setTimeout(refresh,0);});
    document.addEventListener('focusout',e=>{if(e.target?.id==='lunyProductionArtworkUrl')setTimeout(refresh,0);});
    document.addEventListener('click',e=>{
      if(!e.target?.closest?.('#lunyAiPreviewNextBtn'))return;
      const state=getState();
      if(!state?.canProceed)return;
      e.preventDefault();e.stopImmediatePropagation();
      if(window.__LUNY_SAVE_DESIGN_GLOBAL_LOCK__||window.__LUNY_CHECKOUT_UI_LOCKED__)return;
      if(window.LUNY_labelUXHasSaved?.()){byId('checkoutSummaryBox')?.scrollIntoView({behavior:'smooth',block:'center'});return;}
      const save=byId('saveDesignBtn');if(save&&!save.disabled)save.click();
    },true);
    new MutationObserver(schedule).observe(document.querySelector('.page-shell')||document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['disabled']});
    schedule();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();

