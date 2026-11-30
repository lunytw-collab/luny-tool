/*
 * 結帳確認頁的預覽必須對應「儲存設計」當下已上傳的預覽檔。
 * assets.previewFileUrl 是與 designId 一起保存的雲端快照；previewThumb
 * 只是稍後由目前畫布再產生的本機縮圖，兩次渲染之間可能已被重畫。
 */
const lunyBaseLoadCartItemsSubmittedPreviewV1 =
  typeof window.loadCartItems === "function"
    ? window.loadCartItems.bind(window)
    : function(){ return []; };

function getSubmittedPreviewAssetUrl(item){
  const assets=item&&item.assets||{};
  return String(
    item&&item.submittedPreviewUrl ||
    assets.previewFileUrl ||
    assets.previewUrl ||
    ""
  ).trim();
}

function getLocalPreviewFallback(item){
  return String(
    item&&item.__lunyLocalPreviewFallback ||
    item&&item.previewThumb ||
    item&&item.previewUrl ||
    item&&item.previewDataUrl ||
    item&&item.thumbnail ||
    ""
  ).trim();
}

function getCheckoutPreviewSource(item){
  return getSubmittedPreviewAssetUrl(item)||getLocalPreviewFallback(item);
}

/*
 * 同一個來源也交給下一步的正式結帳 payload，避免畫面顯示 A、
 * 訂單快照卻仍保存 B。舊資料沒有雲端預覽時維持原本 fallback。
 */
window.loadCartItems=function(){
  const items=lunyBaseLoadCartItemsSubmittedPreviewV1();
  return (Array.isArray(items)?items:[]).map(item=>{
    const submittedPreview=getSubmittedPreviewAssetUrl(item);
    if(!submittedPreview)return item;
    const localFallback=getLocalPreviewFallback(item);
    return {
      ...item,
      __lunyLocalPreviewFallback:localFallback,
      submittedPreviewUrl:submittedPreview,
      previewThumb:submittedPreview,
      previewUrl:submittedPreview
    };
  });
};

function isCrystalSheetItem(item){
  const quote=item?.quote||{};
  return quote.productSubtype==="CRYSTAL_SHEET" || item?.productCode==="圖鑑水晶貼";
}

function getProductType(item){
  if(isCrystalSheetItem(item)) return "CRYSTAL_TRANSFER";
  const quote=item&&item.quote||{};
  const rawType=String(item&&item.productType||quote.productType||"").toUpperCase();
  const rawCode=String(item&&item.productCode||quote.productCode||"");
  const rawName=String(item&&item.productName||quote.productName||"");
  const crystalIdentity=[
    rawCode,
    rawName,
    quote.material,
    quote.materialText,
    quote.summary
  ].join(" ");

  if(
    rawType==="CRYSTAL_TRANSFER" ||
    rawType==="CRYSTAL" ||
    /水晶|UV\s*DTF/i.test(crystalIdentity)
  ) return "CRYSTAL_TRANSFER";

  if(
    rawType==="NAME_STICKER" ||
    rawType==="NAMESTICKER" ||
    rawCode.indexOf("姓名貼")>=0 ||
    rawName.indexOf("姓名貼")>=0
  ) return "NAME_STICKER";

  if(rawType==="CATALOG" || rawCode.indexOf("圖鑑")>=0 || rawName.indexOf("圖鑑")>=0) return "CATALOG";
  if(rawType==="FULLCUT" || rawCode.indexOf("全斷")>=0 || rawName.indexOf("全斷")>=0) return "FULLCUT";
  return "LABEL";
}

function getProductName(item){
  if(LUNY_ROLL_isItem(item)) return "自動貼／成捲貼紙";
  const type=getProductType(item);
  if(type==="CRYSTAL_TRANSFER") return isCrystalSheetItem(item)?"圖鑑水晶貼":"客製水晶貼 UV DTF 轉印貼";
  if(type==="NAME_STICKER") return "姓名貼";
  if(type==="CATALOG") return "圖鑑貼紙";
  if(type==="FULLCUT") return "全斷貼紙";
  return "標籤貼紙";
}

/* LUNY roll checkout display contract v1. Read saved quote only. */
function LUNY_ROLL_isItem(item){
  var q=item&&item.quote||item||{};
  return q.productMode==='ROLL_AUTO'||!!(q.rollSettings&&q.rollSettings.version&&/^ROLL_AUTO/.test(q.rollSettings.version));
}
function LUNY_ROLL_escape(value){return String(value==null?'':value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function LUNY_ROLL_detailPairs(q){
  q=q||{};var r=q.rollSettings||{},missing='未記錄，請洽客服確認';
  var feed={reading:'依文字閱讀自動判定',short_edge:'短邊出紙',long_edge:'長邊出紙'};
  var winding={left:'左出',right:'右出',head:'頭出',tail:'尾出'};
  var split=typeof r.splitSpecified==='boolean'?r.splitSpecified:(typeof q.rollSplitSpecified==='boolean'?q.rollSplitSpecified:null);
  var pairs=[['出紙方式',feed[r.feedMode]||r.feedText||missing],['成品出紙方向',winding[r.windingDirection]||r.windingText||missing],['分捲方式',split===false?'不指定，由工廠安排':split===true?'指定每捲 '+(r.perRollQuantity||'未記錄')+' 張':missing]];
  if(split===true){pairs.push(['分捲結果',Array.isArray(r.rollParts)&&r.rollParts.length?r.rollParts.join(' + ')+' 張（共 '+r.rollParts.length+' 捲）':missing]);pairs.push(['指定分捲費',r.specifiedSplitFee!=null?'NT$ '+r.specifiedSplitFee:q.rollSplitFee!=null?'NT$ '+q.rollSplitFee:missing]);}
  pairs.push(['紙管內徑',r.coreInnerDiameterCm!=null?r.coreInnerDiameterCm+' cm':missing],['模間距',r.gapMm!=null?'至少 '+r.gapMm+' mm':missing],['上下留邊',r.topBottomMarginMm!=null?'各 '+r.topBottomMarginMm+' mm':missing],['多種閱讀方向',r.mixedReadingDirections===true?'是':r.mixedReadingDirections===false?'否':missing]);
  if(r.mixedReadingDirections===true){var d=q.rollDirectionDiagram||r.directionDiagram||{};pairs.push(['出紙示意圖',d.name||missing]);}
  var sp=q.specialProcessing||{};if(sp.selected){var names=(sp.items||[]).map(function(x){return x.label||x.name||({WHITE_INK:'白墨',FOIL_GOLD:'燙金',FOIL_SILVER:'燙銀',SERIAL_NUMBER:'流水號'})[x.code]||x.code||'';}).filter(Boolean);pairs.push(['特殊加工',names.join('、')||'已選購']);}
  if(q.filePrep&&q.filePrep.selected)pairs.push(['檔案整理','已加購']);
  return pairs;
}
function LUNY_ROLL_detailsHTML(q){return '<div class="luny-roll-checkout-details" style="margin-top:8px;text-align:left;line-height:1.75;overflow-wrap:anywhere">'+LUNY_ROLL_detailPairs(q).map(function(p){return '<div>'+LUNY_ROLL_escape(p[0])+'：'+LUNY_ROLL_escape(p[1])+'</div>';}).join('')+'</div>';}

function renderCheckoutPage(){
  const items=loadCartItems();
  const listEl=document.getElementById("checkoutList");
  const emptyBox=document.getElementById("emptyBox");
  const totalBox=document.getElementById("totalBox");
  const totalEl=document.getElementById("checkoutTotal");
  const stickyTotalEl=document.getElementById("checkoutStickyTotal");
  const tokenNote=document.getElementById("checkoutTokenNote");
  const checkoutBtn=document.getElementById("checkoutBtn");

  updateCheckoutButtonState();

  if(!items.length){
    emptyBox.style.display="block";
    totalBox.style.display="none";
    const insuranceBox=document.getElementById("checkoutInsuranceBox");
    if(insuranceBox) insuranceBox.style.display="none";
    listEl.innerHTML="";
    checkoutBtn.disabled=true;
    totalEl.textContent="0";
    if(stickyTotalEl) stickyTotalEl.textContent="0";
    if(tokenNote) tokenNote.textContent="";
    return;
  }

  emptyBox.style.display="none";
  totalBox.style.display="block";
  let total=0;

  const groups=[
    {type:"NAME_STICKER",name:"姓名貼",items:[]},
    {type:"CATALOG",name:"圖鑑貼紙",items:[]},
    {type:"CRYSTAL_TRANSFER",name:"客製水晶貼 UV DTF 轉印貼",items:[]},
    {type:"CRYSTAL_SHEET",name:"圖鑑水晶貼",items:[]},
    {type:"LABEL",name:"標籤貼紙",items:[]},
    {type:"ROLL_AUTO",name:"自動貼／成捲貼紙",items:[]},
    {type:"FULLCUT",name:"全斷貼紙",items:[]}
  ];

  items.forEach((item,index)=>{
    const q=item.quote||{};
    const price=parseInt(q.price||item.price||"0",10)||0;
    total+=price;

    // Give sheet items their own display group while retaining the CRYSTAL_TRANSFER checkout type.
    const type=isCrystalSheetItem(item)?"CRYSTAL_SHEET":(LUNY_ROLL_isItem(item)?"ROLL_AUTO":getProductType(item));
    const target=groups.find(group=>group.type===type)||groups.find(group=>group.type==="LABEL");
    target.items.push({item,index,price});
  });

  listEl.innerHTML=groups
    .filter(group=>group.items.length)
    .map(group=>{
      const groupSubtotal=group.items.reduce((sum,row)=>sum+row.price,0);

      return `
        <section class="checkout-product-group">
          <h2 class="checkout-product-title">
            ${escapeHtml(group.name)}
            <span>${group.items.length} 款｜小計 NT$ ${formatMoney(groupSubtotal)}</span>
          </h2>

          ${group.items.map((row,groupIndex)=>{
            const item=row.item;
            const q=item.quote||{};
            const preview=getCheckoutPreviewSource(item);
            const previewFallback=getLocalPreviewFallback(item);
            const materialText=q.materialText||getMaterialText(q.material);
            const laminateText=q.laminateText||getLaminateText(q.laminate);
            const urgentText=LUNY_ROLL_isItem(item)?((q.rollSettings||{}).deliveryText||q.urgentText||"未記錄，請確認"):(q.urgentText||getUrgentText(q.urgent));

            if(group.type==="CRYSTAL_TRANSFER" || group.type==="CRYSTAL_SHEET"){
              const isSheet=group.type==="CRYSTAL_SHEET";
              const finishText=q.finishText||q.laminateText||"透明立體亮面層";
              const deliveryForm=isSheet?(q.deliveryFormText||"依版面尺寸切張"):(q.deliveryForm||"整卷不裁切");
              const productionTime=q.productionTime||q.urgentText||"一般件（6～8 工作天寄出）";
              const shippingMethod=q.shippingMethod||"宅配限定";
              const dimensions=q.widthCm&&q.heightCm?`${q.widthCm} × ${q.heightCm} cm`:"";
              const sizeText=[isSheet?q.sheetSize:"",dimensions].filter(Boolean).join("｜");
              const quantityText=isSheet?(q.quantityText||`${formatMoney(q.quantity)} 張`):`${q.quantity||""} 個`;

              return `
                <article class="checkout-design-item">
                  <img class="checkout-design-thumb" src="${escapeHtml(preview)}" data-preview-fallback="${escapeHtml(previewFallback)}" onerror="if(!this.dataset.fallbackApplied&&this.dataset.previewFallback){this.dataset.fallbackApplied='1';this.src=this.dataset.previewFallback}" alt="${escapeHtml(group.name)}第 ${groupIndex+1} 款預覽圖">
                  <div>
                    <div class="checkout-design-title">${groupIndex+1}. ${escapeHtml(group.name)}</div>
                    <div class="checkout-design-keyfacts">
                      ${escapeHtml(sizeText)}・彩色＋白墨・${escapeHtml(quantityText)}
                    </div>
                  </div>
                  <div class="checkout-design-price">NT$ ${formatMoney(row.price)}</div>
                  <details class="checkout-design-details">
                    <summary>查看完整規格</summary>
                    <div class="checkout-design-info">
                      尺寸：${escapeHtml(sizeText)}<br>
                      印刷：彩色＋白墨<br>
                      表面效果：${escapeHtml(finishText)}<br>
                      出貨形式：${escapeHtml(deliveryForm)}<br>
                      數量：${escapeHtml(quantityText)}<br>
                      ${isSheet&&q.cuttingFee!=null?`切張費：NT$ ${formatMoney(q.cuttingFee)}<br>`:""}
                      出貨時間：${escapeHtml(productionTime)}<br>
                      物流：${escapeHtml(shippingMethod)}
                    </div>
                  </details>
                </article>
              `;
            }

            if(group.type==="CATALOG"){
              const sizeText=getCatalogSizeText(q);
              const cutlineText=getCatalogCutlineText(q);
              const fileUrl=getCatalogFileUrl(item);

              return `
                <article class="checkout-design-item">
                  <img class="checkout-design-thumb" src="${escapeHtml(preview)}" data-preview-fallback="${escapeHtml(previewFallback)}" onerror="if(!this.dataset.fallbackApplied&&this.dataset.previewFallback){this.dataset.fallbackApplied='1';this.src=this.dataset.previewFallback}" alt="圖鑑貼紙第 ${groupIndex+1} 款預覽圖">
                  <div>
                    <div class="checkout-design-title">${groupIndex+1}. 圖鑑貼紙</div>
                    <div class="checkout-design-keyfacts">
                      ${escapeHtml(sizeText)}・${escapeHtml(materialText)}・${escapeHtml(q.quantity||"")} 張
                    </div>
                  </div>
                  <div class="checkout-design-price">NT$ ${formatMoney(row.price)}</div>
                  <details class="checkout-design-details">
                    <summary>查看完整規格</summary>
                    <div class="checkout-design-info">
                      尺寸：${escapeHtml(sizeText)}<br>
                      材質：${escapeHtml(materialText)}<br>
                      上膜：${escapeHtml(laminateText)}<br>
                      數量：${escapeHtml(q.quantity||"")} 張<br>
                      急件：${escapeHtml(urgentText)}<br>
                      完稿刀線：${escapeHtml(cutlineText)}<br>
                      設計檔：${fileUrl?`<a href="${escapeHtml(fileUrl)}" target="_blank" rel="noopener">開啟雲端連結</a>`:"未填寫"}<br>
                      狀態：待人工檢查
                    </div>
                  </details>
                </article>
              `;
            }

            const shapeText=q.shapeText||getShapeText(q.shape);

            return `
              <article class="checkout-design-item">
                <img class="checkout-design-thumb" src="${escapeHtml(preview)}" data-preview-fallback="${escapeHtml(previewFallback)}" onerror="if(!this.dataset.fallbackApplied&&this.dataset.previewFallback){this.dataset.fallbackApplied='1';this.src=this.dataset.previewFallback}" alt="${escapeHtml(group.name)}第 ${groupIndex+1} 款預覽圖">
                <div>
                  <div class="checkout-design-title">${groupIndex+1}. ${escapeHtml(group.name)}</div>
                  <div class="checkout-design-keyfacts">
                    ${escapeHtml(q.widthCm||"")} × ${escapeHtml(q.heightCm||"")} cm・${escapeHtml(materialText)}・${escapeHtml(q.quantity||"")} 張
                  </div>
                </div>
                <div class="checkout-design-price">NT$ ${formatMoney(row.price)}</div>
                <details class="checkout-design-details" ${LUNY_ROLL_isItem(item)?"open":""}>
                  <summary>查看完整規格</summary>
                  <div class="checkout-design-info">
                    尺寸：${escapeHtml(q.widthCm||"")} × ${escapeHtml(q.heightCm||"")} cm<br>
                    形狀：${escapeHtml(shapeText)}<br>
                    材質：${escapeHtml(materialText)}<br>
                    上膜：${escapeHtml(laminateText)}<br>
                    數量：${escapeHtml(q.quantity||"")} 張<br>
                    ${LUNY_ROLL_isItem(item)?"製作時間":"急件"}：${escapeHtml(urgentText)}
                    ${LUNY_ROLL_isItem(item)?LUNY_ROLL_detailsHTML(q):""}
                  </div>
                </details>
              </article>
            `;
          }).join("")}
        </section>
      `;
    })
    .join("");

  totalEl.textContent=formatMoney(total);
  if(stickyTotalEl) stickyTotalEl.textContent=formatMoney(total);

  const existingToken=localStorage.getItem(CHECKOUT_TOKEN_KEY)||"";
  if(tokenNote){
    tokenNote.textContent=existingToken
      ? "目前暫存對帳編號："+existingToken+"｜共 "+items.length+" 款設計"
      : "共 "+items.length+" 款設計。按下下一步後，將建立新的對帳編號。";
  }

  updateCheckoutButtonState();
}
