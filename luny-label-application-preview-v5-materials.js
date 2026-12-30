/* LUNY label application preview v5.2.0 | package + finished preview | 2026-12-30 */

(function installLunyApplicationPreviewStyles(){

  function install(id,css){

    if(document.getElementById(id)) return;

    var style=document.createElement('style');

    style.id=id;

    style.textContent=css;

    document.head.appendChild(style);

  }

  install("lunyLabelApplicationPreviewStyle","\n  #lunyLabelApplicationPreview{margin:18px 0 4px;padding:16px;border:1px solid #dfe3e8;border-radius:16px;background:#fff;color:#20242a;box-sizing:border-box}\r\n  .luny-apply-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px;text-align:left}\r\n  .luny-apply-step{display:inline-block;margin-bottom:4px;color:#8a5d38;font-size:12px;font-weight:800;letter-spacing:.04em}\r\n  .luny-apply-title{margin:0;font-size:18px;line-height:1.4;color:#20242a}\r\n  .luny-apply-desc{margin:4px 0 0;color:#667085;font-size:12px;line-height:1.6}\r\n  .luny-apply-scenes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}\r\n  .luny-apply-scene,.luny-apply-upload-label{display:flex;align-items:center;justify-content:center;min-width:0;min-height:44px;padding:9px 7px;border:1px solid #d8dde3;border-radius:10px;background:#fff;color:#4b5563;font:inherit;font-size:13px;font-weight:800;line-height:1.25;text-align:center;cursor:pointer;box-sizing:border-box}\r\n  .luny-apply-scene:hover,.luny-apply-upload-label:hover{border-color:#8f98a3;background:#f8f9fa}\r\n  .luny-apply-scene.is-active,.luny-apply-upload-label.is-active{border-color:#20242a;background:#20242a;color:#fff}\r\n  .luny-apply-scene:focus-visible,.luny-apply-upload-label:focus-within,.luny-apply-range:focus-visible,.luny-apply-reset:focus-visible,.luny-complete-preview-btn:focus-visible,.luny-apply-back:focus-visible{outline:3px solid rgba(255,227,81,.78);outline-offset:2px}\r\n  #lunyCompletePreviewAction{margin:14px 0 4px;padding:12px;border:1px solid #eadca8;border-radius:12px;background:#fffaf0;text-align:center}\r\n  .luny-complete-preview-btn{width:100%;min-height:56px;padding:12px 16px;border:1px solid #dedee3;border-radius:14px;background:#fff;color:#101010;font:inherit;font-size:16px;font-weight:950;line-height:1.35;cursor:pointer;box-shadow:none}\r\n  .luny-complete-preview-btn:hover:not(:disabled){background:#f7f8f9;border-color:#cfd4da}\r\n  .luny-complete-preview-btn:disabled{background:#f5f6f7;border-color:#e5e7eb;color:#9aa1aa;box-shadow:none;cursor:not-allowed}\r\n  .luny-complete-preview-note{display:block;margin-top:7px;color:#7a6944;font-size:11px;font-weight:700;line-height:1.55}\r\n  .luny-apply-back{flex:0 0 auto;min-height:36px;padding:7px 11px;border:1px solid #cfd4da;border-radius:8px;background:#fff;color:#303640;font:inherit;font-size:12px;font-weight:800;cursor:pointer}\r\n  .luny-apply-back:hover{border-color:#8f98a3;background:#f8f9fa}\r\n  #lunyLabelApplicationPreview[hidden]{display:none!important}\r\n  .editor-card.luny-package-mode #controls{display:none!important}\r\n  .editor-card.luny-package-mode #previews>.preview>:not(#lunyLabelApplicationPreview):not(#previewOrderArea):not(#lunySaveDesignAction):not(.luny-notice-panel){display:none!important}\n  .editor-card.luny-package-mode #lunyLabelApplicationPreview{display:block!important}\r\n  .editor-card.luny-package-mode #previewOrderArea{display:block!important;margin-top:14px!important}\r\n  #saveDesignBtn{background:#d94b2b!important;border-color:#d94b2b!important;color:#fff!important;box-shadow:0 8px 20px rgba(217,75,43,.28)!important;font-weight:900!important}\r\n  #saveDesignBtn:hover{background:#be3d21!important;border-color:#be3d21!important;color:#fff!important}\r\n  #lunyApplyPhotoInput{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden;pointer-events:none}\r\n  .luny-apply-stage{position:relative;isolation:isolate;width:100%;aspect-ratio:1.12/1;overflow:hidden;border:1px solid #d7dce2;border-radius:12px;background:#f4f4f2}\r\n  .luny-apply-object{position:absolute;inset:0;z-index:1;width:100%;height:100%;display:block;object-fit:contain;background:#fafafa;pointer-events:none;user-select:none}\r\n  .luny-apply-stage[data-scene=\"custom\"] .luny-apply-object{object-fit:contain;background:#eef0f2}\r\n  .luny-apply-sticker{position:absolute;z-index:3;left:var(--luny-apply-x,50%);top:var(--luny-apply-y,54%);width:var(--luny-apply-size,27%);aspect-ratio:var(--luny-sticker-ratio,1);overflow:hidden;transform:translate(-50%,-50%);filter:drop-shadow(0 2px 2px rgba(0,0,0,.18));touch-action:none;cursor:grab;box-sizing:border-box}\r\n  .luny-apply-sticker:active{cursor:grabbing}\r\n  .luny-apply-art{display:block;width:100%;height:100%;max-width:none!important;max-height:none!important;object-fit:cover;pointer-events:none;user-select:none}\r\n  .luny-apply-sticker[data-shape=\"circle\"],.luny-apply-sticker[data-shape=\"ellipse\"]{border-radius:50%}\r\n  .luny-apply-sticker[data-shape=\"roundrect\"]{border-radius:5%}\r\n  .luny-apply-sticker[data-shape=\"arch\"]{border-radius:50% 50% 6% 6% / 42% 42% 6% 6%}\r\n  .luny-apply-sticker[data-shape=\"custom\"]{overflow:visible;filter:drop-shadow(0 2px 2px rgba(0,0,0,.18))}\r\n  .luny-apply-sticker[data-shape=\"custom\"] .luny-apply-art{object-fit:contain}\r\n  .luny-apply-empty{position:absolute;inset:0;z-index:5;display:grid;place-items:center;padding:28px;background:rgba(247,248,249,.92);color:#667085;font-size:14px;font-weight:800;line-height:1.6;text-align:center}\r\n  .luny-apply-stage.has-sticker .luny-apply-empty{display:none}\r\n  .luny-apply-controls{display:grid;grid-template-columns:auto minmax(110px,1fr) auto;gap:10px;align-items:center;margin-top:10px;padding:10px 12px;border:1px solid #e0e3e6;border-radius:10px;background:#f7f7f8}\r\n  .luny-apply-controls label{color:#4b5563;font-size:12px;font-weight:800}\r\n  .luny-apply-range{width:100%;accent-color:#20242a}\r\n  .luny-apply-reset{min-height:34px;padding:6px 10px;border:1px solid #cfd4da;border-radius:8px;background:#fff;color:#303640;font:inherit;font-size:12px;font-weight:800;cursor:pointer}\r\n  .luny-apply-reset:hover{border-color:#8f98a3;background:#f8f9fa}\r\n  .luny-apply-status{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:-2px;color:#737b86;font-size:11px;line-height:1.5;text-align:left}\r\n  .luny-apply-caption{margin:10px 2px 0;color:#667085;font-size:12px;line-height:1.6;text-align:center}\r\n  .luny-apply-privacy{display:block;margin-top:2px;color:#7b818a;font-size:11px}\r\n  @media(max-width:560px){\r\n    #lunyLabelApplicationPreview{padding:13px 11px;border-radius:14px}\r\n    .luny-apply-scenes{gap:6px}\r\n    .luny-apply-scene,.luny-apply-upload-label{min-height:42px;padding:8px 4px;font-size:12px}\r\n    .luny-apply-stage{aspect-ratio:1/1}\r\n    .luny-apply-controls{grid-template-columns:auto minmax(80px,1fr) auto;padding:9px 10px}\r\n    .luny-apply-status{display:block}\r\n  }\r\n");

  install("lunyLabelApplicationPreviewPhysicalSizeStyle","\r\n  .luny-apply-sticker{overflow:hidden!important}\r\n  .luny-apply-art{object-fit:fill!important}\r\n  .luny-apply-sticker[data-shape=\"roundrect\"]{border-radius:var(--luny-sticker-radius,2%)!important}\r\n  .luny-apply-sticker[data-shape=\"custom\"]{overflow:hidden!important}\r\n  .luny-apply-controls{grid-template-columns:minmax(0,1fr) auto!important;gap:9px 12px!important}\r\n  .luny-apply-controls>label[for=\"lunyApplySize\"],#lunyApplySize{display:none!important}\r\n  .luny-apply-size-facts{min-width:0;text-align:left}\r\n  .luny-apply-size-facts strong{display:block;color:#20242a;font-size:14px;line-height:1.45}\r\n  .luny-apply-size-facts span{display:block;margin-top:2px;color:#667085;font-size:11px;line-height:1.5}\r\n  .luny-apply-calibration{display:flex;align-items:center;justify-content:flex-end;gap:6px;color:#4b5563;font-size:11px;font-weight:800;white-space:nowrap}\r\n  .luny-apply-calibration input{width:68px;min-height:34px;padding:5px 7px;border:1px solid #cfd4da;border-radius:8px;background:#fff;color:#20242a;font:inherit;text-align:center;box-sizing:border-box}\r\n  .luny-apply-calibration input:focus{outline:3px solid rgba(255,227,81,.78);outline-offset:2px}\r\n  .luny-apply-controls .luny-apply-reset{grid-column:2;grid-row:1/3;align-self:center}\r\n  .luny-apply-status{grid-column:1!important;margin-top:0!important}\r\n  @media(max-width:560px){\r\n    .luny-apply-controls{grid-template-columns:1fr auto!important}\r\n    .luny-apply-calibration{justify-content:flex-start;white-space:normal}\r\n    .luny-apply-controls .luny-apply-reset{grid-row:1/4}\r\n  }\r\n");

  install("lunyLabelApplicationPreviewMaterialStyle","\n  .luny-apply-substrate,.luny-apply-texture,.luny-apply-reflection{position:absolute;inset:0;display:block;pointer-events:none;user-select:none}\n  .luny-apply-substrate{z-index:1;background:#fff}\n  .luny-apply-art{position:absolute;inset:0;z-index:2}\n  .luny-apply-texture{z-index:3;opacity:.08;mix-blend-mode:multiply;background:repeating-linear-gradient(8deg,rgba(72,57,39,.13) 0,rgba(72,57,39,.13) .5px,transparent .5px,transparent 3px),radial-gradient(circle at 28% 22%,rgba(65,47,29,.16) 0 .7px,transparent .8px)}\n  .luny-apply-reflection{z-index:4;opacity:.16;mix-blend-mode:screen;background:linear-gradient(116deg,transparent 7%,rgba(255,255,255,.22) 31%,rgba(255,255,255,.62) 45%,rgba(255,255,255,.08) 57%,transparent 76%)}\n  .luny-apply-sticker[data-material=\"artpaper\"] .luny-apply-texture,.luny-apply-sticker[data-material=\"shtte\"] .luny-apply-texture{opacity:.055}\n  .luny-apply-sticker[data-material=\"pearlescent\"] .luny-apply-texture,.luny-apply-sticker[data-material=\"normalPearlescent\"] .luny-apply-texture{opacity:.035}\n  .luny-apply-sticker[data-material=\"pearlescent\"] .luny-apply-reflection,.luny-apply-sticker[data-material=\"normalPearlescent\"] .luny-apply-reflection{opacity:.22}\n  .luny-apply-sticker[data-material=\"kraft\"] .luny-apply-substrate{background:#a77b47}\n  .luny-apply-sticker[data-material=\"kraft\"] .luny-apply-art{opacity:.92;mix-blend-mode:multiply}\n  .luny-apply-sticker[data-material=\"kraft\"] .luny-apply-texture{opacity:.28;background:repeating-linear-gradient(4deg,rgba(74,47,20,.2) 0,rgba(74,47,20,.2) .55px,transparent .55px,transparent 3.4px),repeating-linear-gradient(96deg,rgba(255,238,201,.13) 0,rgba(255,238,201,.13) .7px,transparent .7px,transparent 5px),radial-gradient(circle at 18% 27%,rgba(64,39,17,.24) 0 .75px,transparent .9px)}\n  .luny-apply-sticker[data-material=\"kraft\"] .luny-apply-reflection{opacity:.07}\n  .luny-apply-sticker[data-material=\"transparent\"]{filter:drop-shadow(0 1px 2px rgba(0,0,0,.2))}\n  .luny-apply-sticker[data-material=\"transparent\"] .luny-apply-substrate{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(115,122,130,.28)}\n  .luny-apply-sticker[data-material=\"transparent\"] .luny-apply-art{opacity:.86}\n  .luny-apply-sticker[data-material=\"transparent\"] .luny-apply-texture{opacity:.025}\n  .luny-apply-sticker[data-material=\"transparent\"] .luny-apply-reflection{opacity:.28}\n");

  install("lunyLabelApplicationPreviewMaterialV5Style","\n  .luny-apply-sticker[data-material=\"lowResidueArtpaper\"] .luny-apply-texture{opacity:.055}\n  .luny-apply-sticker[data-material=\"lowResiduePearlescent\"] .luny-apply-texture{opacity:.035}\n  .luny-apply-sticker[data-material=\"lowResiduePearlescent\"] .luny-apply-reflection{opacity:.22}\n  .luny-apply-sticker[data-material=\"glossSilver\"],.luny-apply-sticker[data-material=\"matteSilver\"]{filter:drop-shadow(0 2px 3px rgba(0,0,0,.24))}\n  .luny-apply-sticker[data-material=\"glossSilver\"] .luny-apply-substrate{background:linear-gradient(112deg,#686d72 0%,#d5d8da 17%,#8e9498 31%,#f6f7f7 46%,#8b9195 58%,#e2e4e5 76%,#6f7479 100%)}\n  .luny-apply-sticker[data-material=\"matteSilver\"] .luny-apply-substrate{background:linear-gradient(112deg,#858a8d 0%,#c7cacc 24%,#9ba0a3 46%,#d7d9da 69%,#898e91 100%)}\n  .luny-apply-sticker[data-material=\"glossSilver\"] .luny-apply-art,.luny-apply-sticker[data-material=\"matteSilver\"] .luny-apply-art{opacity:.96;mix-blend-mode:multiply}\n  .luny-apply-sticker[data-material=\"glossSilver\"] .luny-apply-texture,.luny-apply-sticker[data-material=\"matteSilver\"] .luny-apply-texture{opacity:.16;background:repeating-linear-gradient(90deg,rgba(255,255,255,.28) 0,rgba(255,255,255,.28) .5px,rgba(63,68,72,.17) .6px,rgba(63,68,72,.17) 1px,transparent 1.1px,transparent 4px)}\n  .luny-apply-sticker[data-material=\"glossSilver\"] .luny-apply-reflection{opacity:.48;background:linear-gradient(108deg,transparent 8%,rgba(255,255,255,.14) 25%,rgba(255,255,255,.82) 43%,rgba(255,255,255,.10) 57%,transparent 76%)}\n  .luny-apply-sticker[data-material=\"matteSilver\"] .luny-apply-reflection{opacity:.24;background:linear-gradient(108deg,transparent 10%,rgba(255,255,255,.48) 44%,rgba(255,255,255,.08) 62%,transparent 80%)}\n");

})();

(function installLunyFinishedMaterialPreview(){
  "use strict";
  if(window.__LUNY_FINISHED_MATERIAL_PREVIEW_V1__) return;
  window.__LUNY_FINISHED_MATERIAL_PREVIEW_V1__=true;

  var activeMode="cutline";
  var renderSequence=0;
  var renderInProgress=false;
  var latestSource="";
  var shapeNames={circle:"圓形",roundrect:"矩形",ellipse:"橢圓形",arch:"拱門形",custom:"客製形狀"};

  function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
  function installStyle(){
    if(document.getElementById("lunyFinishedMaterialPreviewStyle")) return;
    var style=document.createElement("style");
    style.id="lunyFinishedMaterialPreviewStyle";
    style.textContent="\n"+
      ".luny-finished-preview-switch{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 10px;padding:5px;border:1px solid #dfe3e8;border-radius:12px;background:#f5f6f7}\n"+
      ".luny-finished-preview-tab{min-height:42px;padding:8px 10px;border:1px solid transparent;border-radius:9px;background:transparent;color:#59616c;font:inherit;font-size:13px;font-weight:900;cursor:pointer}\n"+
      ".luny-finished-preview-tab[aria-selected=\"true\"]{border-color:#d5d9de;background:#fff;color:#20242a;box-shadow:0 2px 8px rgba(32,36,42,.08)}\n"+
      ".luny-finished-preview-tab:disabled{color:#a1a7af;cursor:not-allowed;box-shadow:none}\n"+
      ".luny-finished-preview-tab:focus-visible{outline:3px solid rgba(255,227,81,.78);outline-offset:2px}\n"+
      ".luny-finished-preview-helper{grid-column:1/-1;margin:0 4px 2px;color:#737b86;font-size:11px;line-height:1.5;text-align:center}\n"+
      "#lunyFinishedMaterialPreview[hidden]{display:none!important}\n"+
      ".preview.luny-finished-material-mode>#canvasGuides,.preview.luny-finished-material-mode>#edgeChoiceUI,.preview.luny-finished-material-mode>#edgeColorWrap,.preview.luny-finished-material-mode>#lunyPreviewSupportPanel{display:none!important}\n"+
      "#lunyFinishedMaterialPreview{position:relative;isolation:isolate;display:grid;place-items:center;width:100%;aspect-ratio:1/1;overflow:hidden;border:1px solid #d7dce2;border-radius:12px;background:radial-gradient(circle at 50% 38%,#f7f5f0 0,#e9e6df 68%,#dad6ce 100%)}\n"+
      ".luny-finished-material-sticker{position:relative;isolation:isolate;width:var(--luny-finished-width,74%);height:var(--luny-finished-height,74%);overflow:hidden;border:0!important;outline:0!important;filter:drop-shadow(0 5px 6px rgba(0,0,0,.2))}\n"+
      ".luny-finished-material-substrate,.luny-finished-material-texture,.luny-finished-material-reflection{position:absolute;inset:0;display:block;pointer-events:none}\n"+
      ".luny-finished-material-substrate{z-index:1;background:#fff}\n"+
      ".luny-finished-material-art{position:absolute;inset:0;z-index:2;display:block;width:100%;height:100%;max-width:none!important;max-height:none!important;object-fit:fill;pointer-events:none}\n"+
      ".luny-finished-material-texture{z-index:3;opacity:.06;mix-blend-mode:multiply;background:repeating-linear-gradient(8deg,rgba(72,57,39,.13) 0,rgba(72,57,39,.13) .5px,transparent .5px,transparent 3px),radial-gradient(circle at 28% 22%,rgba(65,47,29,.16) 0 .7px,transparent .8px)}\n"+
      ".luny-finished-material-reflection{z-index:4;opacity:.16;mix-blend-mode:screen;background:linear-gradient(116deg,transparent 7%,rgba(255,255,255,.22) 31%,rgba(255,255,255,.62) 45%,rgba(255,255,255,.08) 57%,transparent 76%)}\n"+
      ".luny-finished-material-sticker[data-material=\"pearlescent\"] .luny-finished-material-reflection,.luny-finished-material-sticker[data-material=\"normalPearlescent\"] .luny-finished-material-reflection{opacity:.22}\n"+
      ".luny-finished-material-sticker[data-material=\"kraft\"] .luny-finished-material-substrate{background:#a77b47}\n"+
      ".luny-finished-material-sticker[data-material=\"kraft\"] .luny-finished-material-art{opacity:.92;mix-blend-mode:multiply}\n"+
      ".luny-finished-material-sticker[data-material=\"kraft\"] .luny-finished-material-texture{opacity:.28;background:repeating-linear-gradient(4deg,rgba(74,47,20,.2) 0,rgba(74,47,20,.2) .55px,transparent .55px,transparent 3.4px),repeating-linear-gradient(96deg,rgba(255,238,201,.13) 0,rgba(255,238,201,.13) .7px,transparent .7px,transparent 5px),radial-gradient(circle at 18% 27%,rgba(64,39,17,.24) 0 .75px,transparent .9px)}\n"+
      ".luny-finished-material-sticker[data-material=\"kraft\"] .luny-finished-material-reflection{opacity:.07}\n"+
      ".luny-finished-material-sticker[data-material=\"transparent\"] .luny-finished-material-substrate{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(115,122,130,.32)}\n"+
      ".luny-finished-material-sticker[data-material=\"transparent\"] .luny-finished-material-art{opacity:.86}\n"+
      ".luny-finished-material-sticker[data-material=\"transparent\"] .luny-finished-material-texture{opacity:.025}\n"+
      ".luny-finished-material-sticker[data-material=\"transparent\"] .luny-finished-material-reflection{opacity:.28}\n"+
      ".luny-finished-material-meta{position:absolute;left:12px;right:12px;bottom:10px;z-index:6;display:flex;align-items:center;justify-content:center;gap:7px;pointer-events:none}\n"+
      ".luny-finished-material-name{padding:6px 9px;border:1px solid rgba(255,255,255,.78);border-radius:999px;background:rgba(32,36,42,.82);color:#fff;font-size:11px;font-weight:900;box-shadow:0 2px 8px rgba(0,0,0,.12)}\n"+
      ".luny-finished-material-note{margin:8px 2px 0;color:#737b86;font-size:11px;line-height:1.55;text-align:center}\n"+
      ".luny-finished-material-loading{position:absolute;inset:0;z-index:8;display:grid;place-items:center;background:rgba(247,248,249,.88);color:#4b5563;font-size:13px;font-weight:900}\n"+
      ".luny-finished-material-loading[hidden]{display:none!important}\n"+
      ".luny-custom-cutline-production-note{margin:10px 0 4px;padding:11px 13px;border:1px solid #eadca8;border-radius:10px;background:#fffaf0;color:#6f5a2d;font-size:12px;font-weight:700;line-height:1.7;text-align:left}\n"+
      ".luny-custom-cutline-production-note[hidden]{display:none!important}\n"+
      ".editor-card.luny-package-mode .luny-finished-preview-switch,.editor-card.luny-package-mode #lunyFinishedMaterialPreview,.editor-card.luny-package-mode .luny-finished-material-note,.editor-card.luny-package-mode .luny-custom-cutline-production-note{display:none!important}\n"+
      "@media(max-width:560px){.luny-finished-preview-tab{min-height:40px;padding:7px 6px;font-size:12px}.luny-finished-preview-switch{gap:5px;padding:4px}}\n";
    style.textContent+=
      ".luny-finished-material-sticker[data-material=\"lowResidueArtpaper\"] .luny-finished-material-texture{opacity:.055}\n"+
      ".luny-finished-material-sticker[data-material=\"lowResiduePearlescent\"] .luny-finished-material-texture{opacity:.035}\n"+
      ".luny-finished-material-sticker[data-material=\"lowResiduePearlescent\"] .luny-finished-material-reflection{opacity:.22}\n"+
      ".luny-finished-material-sticker[data-material=\"glossSilver\"] .luny-finished-material-substrate{background:linear-gradient(112deg,#686d72 0%,#d5d8da 17%,#8e9498 31%,#f6f7f7 46%,#8b9195 58%,#e2e4e5 76%,#6f7479 100%)}\n"+
      ".luny-finished-material-sticker[data-material=\"matteSilver\"] .luny-finished-material-substrate{background:linear-gradient(112deg,#858a8d 0%,#c7cacc 24%,#9ba0a3 46%,#d7d9da 69%,#898e91 100%)}\n"+
      ".luny-finished-material-sticker[data-material=\"glossSilver\"] .luny-finished-material-art,.luny-finished-material-sticker[data-material=\"matteSilver\"] .luny-finished-material-art{opacity:.96;mix-blend-mode:multiply}\n"+
      ".luny-finished-material-sticker[data-material=\"glossSilver\"] .luny-finished-material-texture,.luny-finished-material-sticker[data-material=\"matteSilver\"] .luny-finished-material-texture{opacity:.16;background:repeating-linear-gradient(90deg,rgba(255,255,255,.28) 0,rgba(255,255,255,.28) .5px,rgba(63,68,72,.17) .6px,rgba(63,68,72,.17) 1px,transparent 1.1px,transparent 4px)}\n"+
      ".luny-finished-material-sticker[data-material=\"glossSilver\"] .luny-finished-material-reflection{opacity:.48;background:linear-gradient(108deg,transparent 8%,rgba(255,255,255,.14) 25%,rgba(255,255,255,.82) 43%,rgba(255,255,255,.10) 57%,transparent 76%)}\n"+
      ".luny-finished-material-sticker[data-material=\"matteSilver\"] .luny-finished-material-reflection{opacity:.24;background:linear-gradient(108deg,transparent 10%,rgba(255,255,255,.48) 44%,rgba(255,255,255,.08) 62%,transparent 80%)}\n";
    document.head.appendChild(style);
  }
  function getMaterial(){
    var el=document.getElementById("material");
    return el&&el.value?el.value:"artpaper";
  }
  function getShape(){
    var el=document.getElementById("shape");
    return el&&el.value?el.value:"roundrect";
  }
  function getActualSize(){
    try{
      if(typeof window.LUNY_getActualDesignSize==="function"){
        var actual=window.LUNY_getActualDesignSize();
        if(actual&&Number(actual.widthCm)>0&&Number(actual.heightCm)>0) return {widthCm:Number(actual.widthCm),heightCm:Number(actual.heightCm)};
      }
    }catch(e){}
    var width=Number((document.getElementById("widthCm")||{}).value)||5;
    var height=Number((document.getElementById("heightCm")||{}).value)||5;
    if(getShape()==="custom"){
      width=Number((document.getElementById("customActualWidthCm")||{}).value)||width;
      height=Number((document.getElementById("customActualHeightCm")||{}).value)||height;
    }
    return {widthCm:Math.max(.1,width),heightCm:Math.max(.1,height)};
  }
  function syncCustomCutlineNotice(){
    var canvas=document.getElementById("canvasGuides");
    var notice=document.getElementById("lunyCustomCutlineProductionNote");
    var supportPanel=document.getElementById("lunyPreviewSupportPanel");
    if(!canvas||!notice) return;
    notice.hidden=!(activeMode==="cutline"&&getShape()==="custom");
    if(!notice.hidden){
      if(supportPanel&&supportPanel.firstElementChild!==notice) supportPanel.insertBefore(notice,supportPanel.firstElementChild);
      else if(!supportPanel&&canvas.nextElementSibling!==notice) canvas.insertAdjacentElement("afterend",notice);
    }
  }
  function getCustomCutPolygon(){
    var data=null;
    try{if(typeof window.__lunyGetCustomCutlineInfo==="function") data=window.__lunyGetCustomCutlineInfo();}catch(e){data=null;}
    var points=data&&data.pointsByOffset&&(data.pointsByOffset[2]||data.pointsByOffset[0]);
    if(!points||points.length<3) return "";
    return "polygon("+points.map(function(point){
      return (clamp(Number(point.x)||0,0,1)*100).toFixed(3)+"% "+(clamp(Number(point.y)||0,0,1)*100).toFixed(3)+"%";
    }).join(",")+")";
  }
  function getArchPolygon(size){
    var width=Math.max(.1,size.widthCm),height=Math.max(.1,size.heightCm),radius=Math.min(width/2,height),centerY=radius/height*100;
    var points=["0% 100%","0% "+centerY.toFixed(3)+"%"];
    for(var i=0;i<=48;i++){
      var angle=Math.PI-Math.PI*i/48;
      points.push((50+Math.cos(angle)*radius/width*100).toFixed(3)+"% "+((radius-Math.sin(angle)*radius)/height*100).toFixed(3)+"%");
    }
    points.push("100% 100%");
    return "polygon("+points.join(",")+")";
  }
  function getClipPath(shape,size){
    if(shape==="circle"||shape==="ellipse") return "ellipse(50% 50% at 50% 50%)";
    if(shape==="roundrect") return "inset(0 round "+(10/size.widthCm)+"% / "+(10/size.heightCm)+"%)";
    if(shape==="arch") return getArchPolygon(size);
    if(shape==="custom") return getCustomCutPolygon();
    return "inset(0)";
  }
  function setMode(root,mode){
    activeMode=mode==="material"?"material":"cutline";
    var canvas=document.getElementById("canvasGuides");
    var stage=root.querySelector("#lunyFinishedMaterialPreview");
    var cutlineButton=root.querySelector('[data-preview-mode="cutline"]');
    var materialButton=root.querySelector('[data-preview-mode="material"]');
    var preview=canvas&&canvas.parentElement;
    if(canvas) canvas.hidden=activeMode==="material";
    if(preview) preview.classList.toggle("luny-finished-material-mode",activeMode==="material");
    if(stage) stage.hidden=activeMode!=="material";
    cutlineButton.setAttribute("aria-selected",String(activeMode==="cutline"));
    materialButton.setAttribute("aria-selected",String(activeMode==="material"));
    syncCustomCutlineNotice();
  }
  function syncReady(root){
    var file=document.getElementById("imgFile");
    var complete=document.getElementById("lunyCompletePreviewBtn");
    var materialButton=root.querySelector('[data-preview-mode="material"]');
    var ready=!!(file&&file.files&&file.files[0]&&complete&&!complete.disabled);
    materialButton.disabled=!ready||renderInProgress;
    materialButton.setAttribute("aria-disabled",String(!ready||renderInProgress));
    root.querySelector(".luny-finished-preview-helper").textContent=ready?"裁切確認完成後，可切換查看目前材質的印刷模擬。":"請先完成上傳與裁切範圍，再查看印刷材質效果。";
    if(!ready&&activeMode==="material") setMode(root,"cutline");
  }
  function applyStickerGeometry(sticker){
    var size=getActualSize(),shape=getShape(),ratio=clamp(size.widthCm/Math.max(.1,size.heightCm),.05,20),widthPct,heightPct;
    if(ratio>=1){widthPct=76;heightPct=76/ratio;}else{heightPct=76;widthPct=76*ratio;}
    sticker.style.setProperty("--luny-finished-width",widthPct.toFixed(3)+"%");
    sticker.style.setProperty("--luny-finished-height",heightPct.toFixed(3)+"%");
    sticker.dataset.shape=shape;
    sticker.style.borderRadius=shape==="arch"?"0 0 "+(10/size.widthCm)+"% "+(10/size.widthCm)+"% / 0 0 "+(10/size.heightCm)+"% "+(10/size.heightCm)+"%":"0";
    var clip=getClipPath(shape,size)||"inset(0)";
    sticker.style.clipPath=clip;
    sticker.style.webkitClipPath=clip;
  }
  function withTimeout(promise,timeoutMs,message){
    return new Promise(function(resolve,reject){
      var finished=false;
      var timer=window.setTimeout(function(){
        if(finished) return;
        finished=true;
        reject(new Error(message));
      },timeoutMs);
      Promise.resolve(promise).then(function(value){
        if(finished) return;
        finished=true;
        window.clearTimeout(timer);
        resolve(value);
      },function(error){
        if(finished) return;
        finished=true;
        window.clearTimeout(timer);
        reject(error);
      });
    });
  }
  function setFinishedArtworkSource(art,source){
    if(art.getAttribute("src")===source&&art.complete&&art.naturalWidth>0) return Promise.resolve();
    return new Promise(function(resolve,reject){
      var settled=false;
      var timer=window.setTimeout(function(){finish(new Error("印刷材質預覽載入逾時"));},8000);
      function cleanup(){
        window.clearTimeout(timer);
        art.removeEventListener("load",onLoad);
        art.removeEventListener("error",onError);
      }
      function finish(error){
        if(settled) return;
        settled=true;
        cleanup();
        if(error) reject(error);else resolve();
      }
      function onLoad(){finish();}
      function onError(){finish(new Error("印刷材質預覽載入失敗"));}
      art.addEventListener("load",onLoad);
      art.addEventListener("error",onError);
      art.src=source;
      if(art.complete&&art.naturalWidth>0) window.setTimeout(onLoad,0);
    });
  }
  function renderMaterial(root){
    var api=window.LUNY_LABEL_MATERIAL_PREVIEW;
    if(!api||typeof api.captureCutlineDesign!=="function"||typeof api.renderSource!=="function") return Promise.reject(new Error("材質預覽功能尚未載入"));
    var sequence=++renderSequence;
    var material=getMaterial();
    var materialButton=root.querySelector('[data-preview-mode="material"]');
    var stage=root.querySelector("#lunyFinishedMaterialPreview");
    var sticker=stage.querySelector(".luny-finished-material-sticker");
    var art=stage.querySelector(".luny-finished-material-art");
    var loading=stage.querySelector(".luny-finished-material-loading");
    var renderId=String(sequence);
    renderInProgress=true;
    stage.dataset.renderSequence=renderId;
    materialButton.disabled=true;
    materialButton.setAttribute("aria-disabled","true");
    loading.textContent="正在產生印刷材質效果…";
    loading.hidden=false;
    setMode(root,"material");
    try{
      if(typeof window.LUNY_clearPreviewSelection==="function") window.LUNY_clearPreviewSelection();
      latestSource=api.captureCutlineDesign();
    }catch(error){renderInProgress=false;materialButton.disabled=false;loading.hidden=true;setMode(root,"cutline");return Promise.reject(error);}
    sticker.dataset.material=material;
    applyStickerGeometry(sticker);
    var baseNote=typeof api.getMaterialBaseNote==="function"
      ?api.getMaterialBaseNote(material)
      :(api.isNoWhiteInk(material)?"無白墨":"白底材質");
    root.querySelector(".luny-finished-material-name").textContent=api.getMaterialName(material)+"｜"+baseNote;
    return withTimeout(api.renderSource(latestSource,material),15000,"印刷材質處理逾時").then(function(source){
      if(sequence!==renderSequence) return;
      art.dataset.lunyFinishedRange="cutline";
      art.dataset.source="cutline-design";
      return setFinishedArtworkSource(art,source);
    }).then(function(){
      if(sequence!==renderSequence) return;
      art.dataset.material=material;
    }).catch(function(error){
      if(stage.dataset.renderSequence===renderId) setMode(root,"cutline");
      throw error;
    }).finally(function(){
      if(stage.dataset.renderSequence!==renderId) return;
      delete stage.dataset.renderSequence;
      loading.hidden=true;
      renderInProgress=false;
      syncReady(root);
    });
  }
  function build(){
    var canvas=document.getElementById("canvasGuides");
    if(!canvas||!canvas.parentElement||document.getElementById("lunyFinishedPreviewSwitch")) return false;
    installStyle();
    var root=document.createElement("div");
    root.id="lunyFinishedPreviewSwitch";
    root.innerHTML='<div class="luny-finished-preview-switch" role="tablist" aria-label="切換貼紙預覽模式"><button class="luny-finished-preview-tab" type="button" role="tab" aria-selected="true" data-preview-mode="cutline">刀線確認</button><button class="luny-finished-preview-tab" type="button" role="tab" aria-selected="false" aria-disabled="true" data-preview-mode="material" disabled>印刷材質效果</button><p class="luny-finished-preview-helper">請先完成上傳與裁切範圍，再查看印刷材質效果。</p></div>'+
      '<div id="lunyFinishedMaterialPreview" aria-label="貼紙印刷材質效果預覽" hidden><div class="luny-finished-material-sticker" data-material="artpaper"><span class="luny-finished-material-substrate" aria-hidden="true"></span><img class="luny-finished-material-art" alt="貼紙印刷材質模擬"><span class="luny-finished-material-texture" aria-hidden="true"></span><span class="luny-finished-material-reflection" aria-hidden="true"></span></div><div class="luny-finished-material-meta"><span class="luny-finished-material-name">白底銅板貼紙｜白底材質</span></div><div class="luny-finished-material-loading" hidden>正在產生印刷材質效果…</div></div><p class="luny-finished-material-note">螢幕效果為材質模擬；實品顏色仍會受底材、油墨與螢幕顯示影響。</p>';
    canvas.parentElement.insertBefore(root,canvas);
    var customNotice=document.createElement("p");
    customNotice.id="lunyCustomCutlineProductionNote";
    customNotice.className="luny-custom-cutline-production-note";
    customNotice.setAttribute("role","note");
    customNotice.hidden=true;
    customNotice.textContent="系統將依圖片自動產生初步刀線，實際製作前設計師會調整尖角、細小凹凸及複雜轉折，因此實際裁切形狀可能與預覽有些微差異，並以最終生產刀線為準。";
    canvas.insertAdjacentElement("afterend",customNotice);
    var cutlineButton=root.querySelector('[data-preview-mode="cutline"]');
    var materialButton=root.querySelector('[data-preview-mode="material"]');
    cutlineButton.addEventListener("click",function(){setMode(root,"cutline");});
    materialButton.addEventListener("click",function(){renderMaterial(root).catch(function(error){console.error("[LUNY] 成品材質預覽失敗：",error);alert("印刷材質效果尚未產生完成，請稍後再試一次。");});});
    var file=document.getElementById("imgFile");
    if(file) file.addEventListener("change",function(){renderSequence++;renderInProgress=false;latestSource="";var stage=root.querySelector("#lunyFinishedMaterialPreview");delete stage.dataset.renderSequence;root.querySelector(".luny-finished-material-loading").hidden=true;setMode(root,"cutline");window.setTimeout(function(){syncReady(root);},0);window.setTimeout(function(){syncReady(root);},500);});
    var complete=document.getElementById("lunyCompletePreviewBtn");
    if(complete) new MutationObserver(function(){syncReady(root);}).observe(complete,{attributes:true,attributeFilter:["disabled"]});
    var material=document.getElementById("material");
    if(material){
      var refreshTimer=0;
      var refresh=function(){
        window.clearTimeout(refreshTimer);
        refreshTimer=window.setTimeout(function(){if(activeMode==="material") renderMaterial(root).catch(function(error){console.error("[LUNY] 成品材質更新失敗：",error);});},0);
      };
      material.addEventListener("input",refresh);
      material.addEventListener("change",refresh);
    }
    ["shape","widthCm","heightCm","customLongSideCm","customActualWidthCm","customActualHeightCm"].forEach(function(id){
      var el=document.getElementById(id);
      if(el){el.addEventListener("input",function(){if(activeMode==="material") setMode(root,"cutline");syncCustomCutlineNotice();});el.addEventListener("change",function(){if(activeMode==="material") setMode(root,"cutline");syncCustomCutlineNotice();});}
    });
    syncReady(root);
    syncCustomCutlineNotice();
    window.addEventListener("load",function(){window.setTimeout(function(){syncReady(root);syncCustomCutlineNotice();},0);window.setTimeout(function(){syncReady(root);syncCustomCutlineNotice();},700);});
    return true;
  }
  if(!build()){
    if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",build);
    window.addEventListener("load",function(){window.setTimeout(build,0);window.setTimeout(build,500);});
  }
})();

(function(){
  "use strict";
  if(window.__LUNY_LABEL_APPLICATION_PREVIEW_V1__) return;
  window.__LUNY_LABEL_APPLICATION_PREVIEW_V1__=true;

  var DEFAULT_SCENES={
    pouch:{
      name:"牛皮夾鏈袋",
      src:"https://img.1shop.tw/yLd7jOJbP0DvggQRxo8kq1QB/wP6vpqMBNgzMpgkdld7DaZ0y/original.png",
      x:50,y:55,size:28
    },
    box:{
      name:"白色包裝盒",
      src:"https://img.1shop.tw/yLd7jOJbP0DvggQRxo8kq1QB/Gr1Lb8a63ZL7j2BKNEAXx24D/original.png",
      x:50,y:52,size:27
    },
    custom:{name:"我的實品照片",src:"",x:50,y:50,size:28}
  };
  var state={scene:"pouch",customUrl:"",dragging:false,pointerId:null,startX:0,startY:0,originX:0,originY:0};

  function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
  function getScene(){return DEFAULT_SCENES[state.scene]||DEFAULT_SCENES.pouch;}
  function getStickerFile(){
    var input=document.getElementById("imgFile");
    return input&&input.files&&input.files[0]?input.files[0]:null;
  }

  function revoke(url){if(url){try{URL.revokeObjectURL(url);}catch(e){}}}

  function build(){
    var canvas=document.getElementById("canvasGuides");
    if(!canvas||!canvas.parentElement||document.getElementById("lunyLabelApplicationPreview")) return;
    var root=document.createElement("section");
    root.id="lunyLabelApplicationPreview";
    root.setAttribute("aria-labelledby","lunyApplyTitle");
    root.innerHTML=
      '<div class="luny-apply-head"><div><span class="luny-apply-step">STEP 3</span><h3 class="luny-apply-title" id="lunyApplyTitle">包裝實貼預覽</h3><p class="luny-apply-desc">切換預設包裝或上傳實品照片；貼紙會依設定公分與成品形狀呈現，只能拖曳調整位置。</p></div><button class="luny-apply-back" type="button">返回修改預覽</button></div>'+
      '<div class="luny-apply-scenes" role="tablist" aria-label="選擇實貼情境">'+
        '<button class="luny-apply-scene is-active" type="button" role="tab" aria-selected="true" data-scene="pouch">牛皮夾鏈袋</button>'+
        '<button class="luny-apply-scene" type="button" role="tab" aria-selected="false" data-scene="box">白色包裝盒</button>'+
        '<label class="luny-apply-upload-label" role="tab" aria-selected="false" data-scene="custom" for="lunyApplyPhotoInput">上傳實品照<input id="lunyApplyPhotoInput" type="file" accept="image/*"></label>'+
      '</div>'+
      '<div class="luny-apply-stage" data-scene="pouch">'+
        '<img class="luny-apply-object" alt="牛皮夾鏈袋實貼預覽背景" decoding="async">'+
        '<div class="luny-apply-sticker" data-shape="circle" data-material="artpaper" tabindex="0" role="img" aria-label="可拖曳調整位置的貼紙預覽"><span class="luny-apply-substrate" aria-hidden="true"></span><img class="luny-apply-art" alt="已上傳貼紙的實貼效果"><span class="luny-apply-texture" aria-hidden="true"></span><span class="luny-apply-reflection" aria-hidden="true"></span></div>'+
        '<div class="luny-apply-empty"><span class="luny-apply-empty-text">請先在上方上傳貼紙圖片<br>完成預覽後再套用到包裝</span></div>'+
      '</div>'+
      '<div class="luny-apply-controls">'+
        '<label for="lunyApplySize">貼紙大小</label><input class="luny-apply-range" id="lunyApplySize" type="range" min="12" max="62" step="1" value="28" aria-label="調整實貼預覽中的貼紙大小"><button class="luny-apply-reset" type="button">重設位置</button>'+
        '<div class="luny-apply-status"><span>套用後可直接拖曳貼紙；鍵盤方向鍵也可微調。</span></div>'+
      '</div>'+
      '<p class="luny-apply-caption">貼紙依設定尺寸與包裝寬度換算；若實品寬度不同，請修改上方寬度校正。<span class="luny-apply-privacy">上傳的實品照片只會留在目前瀏覽器預覽，不會隨訂單送出。</span></p>';
    root.hidden=true;
    var action=document.createElement("div");
    action.id="lunyCompletePreviewAction";
    action.innerHTML='<button class="luny-complete-preview-btn" id="lunyCompletePreviewBtn" type="button" disabled>看實貼效果</button><span class="luny-complete-preview-note">確認貼紙位置與大小後，再查看包裝實貼效果。</span>';
    var orderArea=document.getElementById("previewOrderArea");
    if(orderArea&&orderArea.parentElement===canvas.parentElement){
      canvas.parentElement.insertBefore(action,orderArea);
      canvas.parentElement.insertBefore(root,orderArea);
    }else{
      canvas.insertAdjacentElement("afterend",action);
      action.insertAdjacentElement("afterend",root);
    }
    bind(root);
    updateScene(root);
    clearAppliedSticker(root);
  }

  function updateScene(root){
    var scene=getScene();
    var stage=root.querySelector(".luny-apply-stage");
    var object=root.querySelector(".luny-apply-object");
    stage.dataset.scene=state.scene;
    object.src=scene.src||"";
    object.alt=scene.name+"實貼預覽背景";
    root.querySelectorAll("[data-scene]").forEach(function(el){
      if(!el.classList.contains("luny-apply-scene")&&!el.classList.contains("luny-apply-upload-label")) return;
      var active=el.getAttribute("data-scene")===state.scene;
      el.classList.toggle("is-active",active);
      el.setAttribute("aria-selected",active?"true":"false");
    });
    root.querySelector("#lunyApplySize").value=String(scene.size);
    updatePlacement(root);
  }

  function updatePlacement(root){
    var scene=getScene();
    var sticker=root.querySelector(".luny-apply-sticker");
    sticker.style.setProperty("--luny-apply-x",scene.x+"%");
    sticker.style.setProperty("--luny-apply-y",scene.y+"%");
    // Physical sizing is independent of drag position and scene defaults.
  }

  function updateCompleteButton(root){
    var button=document.getElementById("lunyCompletePreviewBtn");
    var hasFile=!!getStickerFile();
    if(!button) return;
    button.disabled=!hasFile;
    button.textContent="看實貼效果";
  }

  function setEditorHeading(editor,isPackageMode){
    if(!editor) return;
    var title=editor.querySelector(":scope > .editor-main-title");
    var pill=editor.querySelector(":scope > .editor-step-bar .editor-step-pill");
    if(title){
      if(!title.dataset.lunyOriginalText) title.dataset.lunyOriginalText=title.textContent;
      title.textContent=isPackageMode?"3. 包裝預覽":title.dataset.lunyOriginalText;
    }
    if(pill){
      if(!pill.dataset.lunyOriginalText) pill.dataset.lunyOriginalText=pill.textContent;
      pill.textContent=isPackageMode?"STEP 3．選擇包裝，調整貼紙位置與大小":pill.dataset.lunyOriginalText;
    }
  }


  function exitPackageMode(root){
    var editor=root.closest(".editor-card");
    if(editor) editor.classList.remove("luny-package-mode");
    setEditorHeading(editor,false);
    root.hidden=true;
  }

  function clearAppliedSticker(root){
    var art=root.querySelector(".luny-apply-art");
    var stage=root.querySelector(".luny-apply-stage");
    root.dispatchEvent(new Event("luny:clearPackagePreview"));
    art.removeAttribute("src");
    stage.classList.remove("has-sticker");
    exitPackageMode(root);
    updatePlacement(root);
    updateCompleteButton(root);
  }


  function chooseScene(root,sceneName){
    if(sceneName==="custom"&&!DEFAULT_SCENES.custom.src) return;
    state.scene=sceneName;
    updateScene(root);
  }

  function resetPlacement(root){
    var defaults=state.scene==="pouch"?{x:50,y:55,size:28}:state.scene==="box"?{x:50,y:52,size:27}:{x:50,y:50,size:28};
    var scene=getScene();
    scene.x=defaults.x;scene.y=defaults.y;scene.size=defaults.size;
    root.querySelector("#lunyApplySize").value=String(scene.size);
    updatePlacement(root);
  }

  function bind(root){
    root.querySelectorAll(".luny-apply-scene").forEach(function(button){
      button.addEventListener("click",function(){chooseScene(root,button.dataset.scene||"pouch");});
    });
    var photoInput=root.querySelector("#lunyApplyPhotoInput");
    photoInput.addEventListener("change",function(){
      var file=photoInput.files&&photoInput.files[0];
      if(!file) return;
      revoke(state.customUrl);
      state.customUrl=URL.createObjectURL(file);
      DEFAULT_SCENES.custom.src=state.customUrl;
      DEFAULT_SCENES.custom.name=file.name||"我的實品照片";
      state.scene="custom";
      updateScene(root);
    });
    var size=root.querySelector("#lunyApplySize");
    size.addEventListener("input",function(){getScene().size=clamp(Number(size.value)||28,12,62);updatePlacement(root);});
    root.querySelector(".luny-apply-reset").addEventListener("click",function(){resetPlacement(root);});
    root.querySelector(".luny-apply-back").addEventListener("click",function(){exitPackageMode(root);});


    var sticker=root.querySelector(".luny-apply-sticker");
    var stage=root.querySelector(".luny-apply-stage");
    sticker.addEventListener("pointerdown",function(event){
      if(!stage.classList.contains("has-sticker")||!getStickerFile()) return;
      state.dragging=true;state.pointerId=event.pointerId;state.startX=event.clientX;state.startY=event.clientY;state.originX=getScene().x;state.originY=getScene().y;
      try{sticker.setPointerCapture(event.pointerId);}catch(e){}
      event.preventDefault();
    });
    sticker.addEventListener("pointermove",function(event){
      if(!state.dragging||event.pointerId!==state.pointerId) return;
      var rect=stage.getBoundingClientRect();
      getScene().x=clamp(state.originX+(event.clientX-state.startX)/Math.max(1,rect.width)*100,4,96);
      getScene().y=clamp(state.originY+(event.clientY-state.startY)/Math.max(1,rect.height)*100,4,96);
      updatePlacement(root);
      event.preventDefault();
    });
    function endDrag(event){
      if(!state.dragging||event.pointerId!==state.pointerId) return;
      state.dragging=false;state.pointerId=null;
      try{sticker.releasePointerCapture(event.pointerId);}catch(e){}
    }
    sticker.addEventListener("pointerup",endDrag);
    sticker.addEventListener("pointercancel",endDrag);
    sticker.addEventListener("keydown",function(event){
      var step=event.shiftKey?2:0.5;
      if(event.key==="ArrowLeft")getScene().x=clamp(getScene().x-step,4,96);
      else if(event.key==="ArrowRight")getScene().x=clamp(getScene().x+step,4,96);
      else if(event.key==="ArrowUp")getScene().y=clamp(getScene().y-step,4,96);
      else if(event.key==="ArrowDown")getScene().y=clamp(getScene().y+step,4,96);
      else return;
      updatePlacement(root);event.preventDefault();
    });

    var imgInput=document.getElementById("imgFile");
    if(imgInput) imgInput.addEventListener("change",function(){clearAppliedSticker(root);});
    ["shape","widthCm","heightCm","customLongSideCm"].forEach(function(id){
      var el=document.getElementById(id);
      if(!el) return;
      el.addEventListener("input",function(){clearAppliedSticker(root);});
      el.addEventListener("change",function(){clearAppliedSticker(root);});
    });
    window.addEventListener("beforeunload",function(){revoke(state.customUrl);});
  }

  function init(){build();}
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init);
  else init();
  window.addEventListener("load",function(){window.setTimeout(init,0);window.setTimeout(init,400);});
})();

(function(){
  "use strict";
  if(window.__LUNY_LABEL_APPLICATION_PREVIEW_PHYSICAL_V2__) return;
  window.__LUNY_LABEL_APPLICATION_PREVIEW_PHYSICAL_V2__=true;

  var sceneScale={
    // The square pouch photo includes side margins. Measure against the rendered image.
    pouch:{referenceWidthCm:16,surfaceWidthPct:65,label:"牛皮夾鏈袋正面"},
    // Flat panel between the two folds of the 1402 × 1122 box photo.
    box:{referenceWidthCm:20,surfaceWidthPct:77,label:"白色包裝盒正面"},
    custom:{referenceWidthCm:20,surfaceWidthPct:100,label:"照片畫面橫向"}
  };
  var shapeNames={circle:"圓形",roundrect:"矩形",ellipse:"橢圓形",arch:"拱門形",custom:"客製形狀"};
  var renderedDataUrl="", designSequence=0;

  function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
  function numberText(value){
    var n=Math.round((Number(value)||0)*100)/100;
    return String(n).replace(/\.0+$/,"").replace(/(\.\d*?)0+$/,"$1");
  }
  function getShape(){
    var el=document.getElementById("shape");
    return el&&el.value?el.value:"roundrect";
  }
  function getActualSize(){
    try{
      if(typeof window.LUNY_getActualDesignSize==="function"){
        var actual=window.LUNY_getActualDesignSize();
        if(actual&&Number(actual.widthCm)>0&&Number(actual.heightCm)>0){
          return {widthCm:Number(actual.widthCm),heightCm:Number(actual.heightCm)};
        }
      }
    }catch(e){}
    var width=Number((document.getElementById("widthCm")||{}).value)||5;
    var height=Number((document.getElementById("heightCm")||{}).value)||5;
    if(getShape()==="custom"){
      width=Number((document.getElementById("customActualWidthCm")||{}).value)||width;
      height=Number((document.getElementById("customActualHeightCm")||{}).value)||height;
    }
    return {widthCm:Math.max(.1,width),heightCm:Math.max(.1,height)};
  }
  function getSceneName(root){
    var stage=root.querySelector(".luny-apply-stage");
    return stage&&sceneScale[stage.dataset.scene]?stage.dataset.scene:"pouch";
  }
  function getContainedImageWidthPct(root){
    var image=root.querySelector(".luny-apply-object");
    var stage=root.querySelector(".luny-apply-stage");
    if(!image||!stage||!image.naturalWidth||!image.naturalHeight) return 100;
    var w=image.clientWidth,h=image.clientHeight;
    if(!w||!h) return 100;
    return Math.min(w,(image.naturalWidth/image.naturalHeight)*h)/Math.max(1,stage.clientWidth)*100;
  }
  function getCustomCutPolygon(){
    var data=null;
    try{
      if(typeof window.__lunyGetCustomCutlineInfo==="function") data=window.__lunyGetCustomCutlineInfo();
      else if(typeof window.lunyCustomComputeCutline==="function") data=window.lunyCustomComputeCutline();
    }catch(e){data=null;}
    var points=data&&data.pointsByOffset&&(data.pointsByOffset[2]||data.pointsByOffset[0]);
    if(!points||points.length<3) return "";
    return "polygon("+points.map(function(point){
      return (clamp(Number(point.x)||0,0,1)*100).toFixed(3)+"% "+(clamp(Number(point.y)||0,0,1)*100).toFixed(3)+"%";
    }).join(",")+")";
  }
  function getArchPolygon(size){
    var width=Math.max(.1,size.widthCm),height=Math.max(.1,size.heightCm);
    var radius=Math.min(width/2,height);
    var centerY=radius/height*100;
    var points=["0% 100%","0% "+centerY.toFixed(3)+"%"];
    for(var i=0;i<=48;i++){
      var angle=Math.PI-Math.PI*i/48;
      var x=(50+Math.cos(angle)*radius/width*100).toFixed(3);
      var y=((radius+Math.sin(angle)*-radius)/height*100).toFixed(3);
      points.push(x+"% "+y+"%");
    }
    points.push("100% 100%");
    return "polygon("+points.join(",")+")";
  }
  function getClipPath(shape,size){
    if(shape==="circle"||shape==="ellipse") return "ellipse(50% 50% at 50% 50%)";
    if(shape==="roundrect"){
      return "inset(0 round "+(10/size.widthCm)+"% / "+(10/size.heightCm)+"%)";
    }
    if(shape==="arch") return getArchPolygon(size);
    if(shape==="custom") return getCustomCutPolygon();
    return "inset(0)";
  }
  function ensureControls(root){
    var controls=root.querySelector(".luny-apply-controls");
    if(!controls||controls.querySelector(".luny-apply-size-facts")) return;
    var reset=controls.querySelector(".luny-apply-reset");
    var facts=document.createElement("div");
    facts.className="luny-apply-size-facts";
    facts.innerHTML='<strong id="lunyAppliedSizeText"></strong><span id="lunySceneScaleText"></span>';
    var calibration=document.createElement("label");
    calibration.className="luny-apply-calibration";
    calibration.innerHTML='<span id="lunyCalibrationLabel">包裝正面寬度</span><input id="lunySceneWidthCm" type="number" min="1" max="200" step="0.5" value="16" inputmode="decimal" aria-label="包裝正面實際寬度，單位公分"><span>cm</span>';
    controls.insertBefore(facts,reset||null);
    controls.insertBefore(calibration,reset||null);
    var status=controls.querySelector(".luny-apply-status");
    if(status) status.innerHTML="<span>貼紙大小依設定公分自動換算，不提供任意縮放；可拖曳或用方向鍵微調位置。</span>";
    var input=calibration.querySelector("#lunySceneWidthCm");
    input.addEventListener("input",function(){
      var scene=getSceneName(root);
      sceneScale[scene].referenceWidthCm=clamp(Number(input.value)||sceneScale[scene].referenceWidthCm,1,200);
      syncPhysicalPreview(root,false);
    });
  }
  function syncPhysicalPreview(root,syncInput){
    if(!root) return;
    ensureControls(root);
    var scene=getSceneName(root);
    var config=sceneScale[scene];
    var size=getActualSize();
    var shape=getShape();
    var sticker=root.querySelector(".luny-apply-sticker");
    if(!sticker) return;
    var surfacePct=getContainedImageWidthPct(root)*config.surfaceWidthPct/100;
    var widthPct=size.widthCm/config.referenceWidthCm*surfacePct;
    sticker.style.setProperty("--luny-apply-size",widthPct.toFixed(4)+"%");
    sticker.style.setProperty("--luny-sticker-ratio",String(size.widthCm/size.heightCm));
    // Older WebViews lack aspect-ratio. Use the actual image area for both axes.
    var stage=root.querySelector(".luny-apply-stage");
    if(stage&&stage.clientWidth&&!(window.CSS&&CSS.supports("aspect-ratio","1 / 1"))) sticker.style.height=(stage.clientWidth*widthPct/100*size.heightCm/size.widthCm)+"px";
    var corners=shape==="arch"?"0 0 "+(10/size.widthCm)+"% "+(10/size.widthCm)+"% / 0 0 "+(10/size.heightCm)+"% "+(10/size.heightCm)+"%":"0";
    sticker.style.setProperty("border-radius",corners,"important");
    sticker.dataset.shape=shape;
    var clip=getClipPath(shape,size);
    sticker.style.clipPath=clip||"inset(0)";
    sticker.style.webkitClipPath=clip||"inset(0)";
    var sizeText=root.querySelector("#lunyAppliedSizeText");
    var scaleText=root.querySelector("#lunySceneScaleText");
    var calibrationLabel=root.querySelector("#lunyCalibrationLabel");
    var calibrationInput=root.querySelector("#lunySceneWidthCm");
    if(sizeText) sizeText.textContent="成品 "+numberText(size.widthCm)+" × "+numberText(size.heightCm)+" cm・"+(shapeNames[shape]||shape);
    if(scaleText) scaleText.textContent="顯示比例："+config.label+" "+numberText(config.referenceWidthCm)+" cm；貼紙寬度固定為 "+numberText(size.widthCm)+" cm";
    if(calibrationLabel) calibrationLabel.textContent=scene==="custom"?"照片橫向實際寬度":"包裝正面寬度";
    if(calibrationInput&&syncInput!==false) calibrationInput.value=numberText(config.referenceWidthCm);
  }
  // The editor's clean canvas includes 2 mm of bleed on every side.
  // Crop once in artwork coordinates, before simulating the material.
  function capturePackageDesign(){
    if(typeof window.LUNY_renderCleanPreviewCanvas!=="function") throw new Error("成品預覽尚未載入");
    var source=window.LUNY_renderCleanPreviewCanvas();
    if(!source||!source.width||!source.height) throw new Error("成品預覽尚未完成");
    var size=getActualSize(), bleedCm=.2;
    var bleedPx=Number(source.__lunyExportPpi)*bleedCm/2.54;
    var w=bleedPx>0?source.width-2*bleedPx:source.width*size.widthCm/(size.widthCm+2*bleedCm);
    var h=bleedPx>0?source.height-2*bleedPx:source.height*size.heightCm/(size.heightCm+2*bleedCm);
    var scale=Math.min(1,1200/Math.max(w,h));
    var out=document.createElement("canvas");
    out.width=Math.max(1,Math.round(w*scale));
    out.height=Math.max(1,Math.round(h*scale));
    var ctx=out.getContext("2d",{alpha:true});
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(source,(source.width-w)/2,(source.height-h)/2,w,h,0,0,out.width,out.height);
    return out.toDataURL("image/png");
  }
  function captureRenderedDesign(){
    return window.LUNY_captureCleanPreviewDataUrl(1200);
  }
  var materialNames={
    artpaper:"白底銅板貼紙",
    shtte:"白底模造貼紙",
    pearlescent:"冷凍防水珠光貼紙",
    normalPearlescent:"一般防水珠光貼紙",
    lowResidueArtpaper:"低殘膠銅板貼紙",
    lowResiduePearlescent:"低殘膠珠光貼紙",
    glossSilver:"亮銀龍貼紙",
    matteSilver:"消光銀龍貼紙",
    transparent:"透明貼紙（無白墨）",
    kraft:"牛皮貼紙（無白墨）"
  };
  var noWhiteInkMaterials={transparent:true,kraft:true};
  var metallicMaterials={glossSilver:true,matteSilver:true};
  var materialCache={};
  var materialRenderSequence=0;
  function getMaterial(){
    var el=document.getElementById("material");
    var value=el&&el.value?el.value:"artpaper";
    return materialNames[value]?value:"artpaper";
  }
  function smoothStep(edge0,edge1,value){
    var x=clamp((value-edge0)/(edge1-edge0),0,1);
    return x*x*(3-2*x);
  }
  function loadPreviewImage(source){
    return new Promise(function(resolve,reject){
      var image=new Image();
      image.onload=function(){resolve(image);};
      image.onerror=function(){reject(new Error("材質預覽圖載入失敗"));};
      image.src=source;
    });
  }
  function removeWhiteInk(source,material){
    var cacheKey=material+"|"+source;
    if(materialCache[cacheKey]) return Promise.resolve(materialCache[cacheKey]);
    return loadPreviewImage(source).then(function(image){
      var canvas=document.createElement("canvas");
      canvas.width=image.naturalWidth||image.width;
      canvas.height=image.naturalHeight||image.height;
      var context=canvas.getContext("2d",{alpha:true,willReadFrequently:true});
      context.drawImage(image,0,0,canvas.width,canvas.height);
      var pixels=context.getImageData(0,0,canvas.width,canvas.height);
      var data=pixels.data;
      for(var i=0;i<data.length;i+=4){
        var red=data[i],green=data[i+1],blue=data[i+2];
        var maximum=Math.max(red,green,blue),minimum=Math.min(red,green,blue);
        var chroma=maximum-minimum;
        var luminance=red*.2126+green*.7152+blue*.0722;
        var neutralAmount=1-smoothStep(10,42,chroma);
        var lightAmount=smoothStep(205,252,luminance);
        var whiteInkAmount=neutralAmount*lightAmount;
        data[i+3]=Math.round(data[i+3]*(1-whiteInkAmount));
      }
      context.putImageData(pixels,0,0);
      var processed=canvas.toDataURL("image/png");
      materialCache={};materialCache[cacheKey]=processed;
      return processed;
    });
  }
  function applyMetallicEffect(source,material){
    var cacheKey="metallic|"+material+"|"+source;
    if(materialCache[cacheKey]) return Promise.resolve(materialCache[cacheKey]);
    return loadPreviewImage(source).then(function(image){
      var canvas=document.createElement("canvas");
      canvas.width=image.naturalWidth||image.width;
      canvas.height=image.naturalHeight||image.height;
      var context=canvas.getContext("2d",{alpha:true,willReadFrequently:true});
      context.drawImage(image,0,0,canvas.width,canvas.height);
      var pixels=context.getImageData(0,0,canvas.width,canvas.height);
      var data=pixels.data;
      var buckets={};
      var step=Math.max(1,Math.floor(Math.max(canvas.width,canvas.height)/72));
      var x,y,index,red,green,blue,luminance,key,bucket;
      for(y=0;y<canvas.height;y+=step){
        for(x=0;x<canvas.width;x+=step){
          index=(y*canvas.width+x)*4;
          if(data[index+3]<200) continue;
          red=data[index];green=data[index+1];blue=data[index+2];
          luminance=red*.2126+green*.7152+blue*.0722;
          if(luminance<135) continue;
          key=(red>>4)+"|"+(green>>4)+"|"+(blue>>4);
          bucket=buckets[key]||(buckets[key]={count:0,red:0,green:0,blue:0});
          bucket.count++;bucket.red+=red;bucket.green+=green;bucket.blue+=blue;
        }
      }
      var target=null;
      Object.keys(buckets).forEach(function(bucketKey){
        var candidate=buckets[bucketKey];
        if(!target||candidate.count>target.count) target=candidate;
      });
      if(target){
        target={
          red:target.red/target.count,
          green:target.green/target.count,
          blue:target.blue/target.count
        };
      }
      for(var i=0;i<data.length;i+=4){
        red=data[i];green=data[i+1];blue=data[i+2];
        var maximum=Math.max(red,green,blue),minimum=Math.min(red,green,blue);
        var chroma=maximum-minimum;
        luminance=red*.2126+green*.7152+blue*.0722;
        var targetAmount=0;
        if(target){
          var distance=Math.sqrt(
            Math.pow(red-target.red,2)+
            Math.pow(green-target.green,2)+
            Math.pow(blue-target.blue,2)
          );
          targetAmount=(1-smoothStep(18,78,distance))*smoothStep(80,155,luminance);
        }
        var neutralAmount=(1-smoothStep(10,48,chroma))*smoothStep(205,252,luminance);
        var metallicAmount=Math.max(targetAmount,neutralAmount*.78);
        data[i+3]=Math.round(data[i+3]*(1-metallicAmount*.94));
      }
      context.putImageData(pixels,0,0);
      var processed=canvas.toDataURL("image/png");
      materialCache={};materialCache[cacheKey]=processed;
      return processed;
    });
  }
  function setArtworkSource(art,source){
    if(art.src===source&&art.complete&&art.naturalWidth) return Promise.resolve();
    art.src=source;
    return typeof art.decode==="function"?art.decode():loadPreviewImage(source);
  }
  function applyMaterialPreview(root,source){
    var material=getMaterial();
    var sequence=++materialRenderSequence;
    var sticker=root.querySelector(".luny-apply-sticker");
    var art=root.querySelector(".luny-apply-art");
    if(!sticker||!art) return Promise.reject(new Error("找不到實貼材質圖層"));
    sticker.dataset.material=material;
    sticker.setAttribute("aria-label",(materialNames[material]||"貼紙")+"，可拖曳調整位置的實貼預覽");
    root.dataset.previewMaterial=material;
    var result=metallicMaterials[material]
      ?applyMetallicEffect(source,material)
      :(noWhiteInkMaterials[material]?removeWhiteInk(source,material):Promise.resolve(source));
    return result.then(function(materialSource){
      if(sequence!==materialRenderSequence) return false;
      // The 1SHOP range observer only trims legacy, bleed-inclusive images.
      art.dataset.source="cutline-design";
      art.dataset.lunyFinishedRange="cutline";
      return setArtworkSource(art,materialSource).then(function(){
        if(sequence!==materialRenderSequence) return false;
        art.dataset.material=material;
        return true;
      });
    });
  }
  function enterPackageMode(root){
    var editor=root.closest(".editor-card");
    root.hidden=false;
    if(editor){
      editor.classList.add("luny-package-mode");
      var title=editor.querySelector(":scope > .editor-main-title");
      var pill=editor.querySelector(":scope > .editor-step-bar .editor-step-pill");
      if(title){if(!title.dataset.lunyOriginalText)title.dataset.lunyOriginalText=title.textContent;title.textContent="3. 包裝預覽";}
      if(pill){if(!pill.dataset.lunyOriginalText)pill.dataset.lunyOriginalText=pill.textContent;pill.textContent="STEP 3．確認實貼比例與位置";}
    }
    var save=document.getElementById("saveDesignBtn");
    if(save) save.textContent="加入結帳清單";
    window.setTimeout(function(){if(typeof window.LUNY_alignApplicationPreviewToCanvas==="function") window.LUNY_alignApplicationPreviewToCanvas(root);},40);
  }
  async function applyFinishedDesign(root,button){
    var file=document.getElementById("imgFile");
    if(!file||!file.files||!file.files[0]) return;
    var sequence=++designSequence;
    var stage=root.querySelector(".luny-apply-stage");
    var sticker=root.querySelector(".luny-apply-sticker");
    stage.classList.remove("has-sticker");
    sticker.style.visibility="hidden";
    button.disabled=true;
    button.textContent="正在產生成品實貼效果…";
    renderedDataUrl="";
    try{
      renderedDataUrl=capturePackageDesign();
      var material;
      do{
        material=getMaterial();
        if(!await applyMaterialPreview(root,renderedDataUrl)||sequence!==designSequence) return;
      }while(material!==getMaterial());
      enterPackageMode(root);
      syncPhysicalPreview(root,true);
      stage.classList.add("has-sticker");
      sticker.style.visibility="visible";
    }catch(error){
      if(sequence!==designSequence) return;
      renderedDataUrl="";
      console.error("[LUNY] 實貼成品產生失敗：",error);
      alert("實貼效果尚未產生完成，請確認貼紙預覽已載入後再試一次。");
    }finally{
      if(sequence===designSequence){
        button.disabled=false;
        button.textContent="看實貼效果";
      }
    }
  }
  function init(){
    var root=document.getElementById("lunyLabelApplicationPreview");
    var button=document.getElementById("lunyCompletePreviewBtn");
    if(!root||!button) return false;
    if(root.dataset.lunyPhysicalBound==="1"){
      syncPhysicalPreview(root,true);
      return true;
    }
    root.dataset.lunyPhysicalBound="1";
    ensureControls(root);
    syncPhysicalPreview(root,true);
    function cancelRender(){
      ++designSequence;
      ++materialRenderSequence;
      renderedDataUrl="";
      button.disabled=!getFileReady();
      button.textContent="看實貼效果";
    }
    function getFileReady(){
      var input=document.getElementById("imgFile");
      return !!(input&&input.files&&input.files[0]);
    }
    root.addEventListener("luny:clearPackagePreview",cancelRender);
    root.querySelector(".luny-apply-back").addEventListener("click",cancelRender);
    button.addEventListener("click",function(){applyFinishedDesign(root,button);});
    var stage=root.querySelector(".luny-apply-stage");
    if(stage){
      new MutationObserver(function(){syncPhysicalPreview(root,true);}).observe(stage,{attributes:true,attributeFilter:["data-scene"]});
    }
    var object=root.querySelector(".luny-apply-object");
    if(object) object.addEventListener("load",function(){syncPhysicalPreview(root,true);});
    if(stage&&window.ResizeObserver) new ResizeObserver(function(){syncPhysicalPreview(root,false);}).observe(stage);
    ["shape","widthCm","heightCm","customLongSideCm","customActualWidthCm","customActualHeightCm"].forEach(function(id){
      var el=document.getElementById(id);
      if(!el) return;
      el.addEventListener("input",function(){window.setTimeout(function(){syncPhysicalPreview(root,true);},0);});
      el.addEventListener("change",function(){window.setTimeout(function(){syncPhysicalPreview(root,true);},0);});
    });
    var material=document.getElementById("material");
    if(material){
      var refreshMaterial=function(){
        var sticker=root.querySelector(".luny-apply-sticker");
        if(sticker) sticker.dataset.material=getMaterial();
        if(renderedDataUrl&&!button.disabled) applyMaterialPreview(root,renderedDataUrl).catch(function(error){console.error("[LUNY] 材質預覽更新失敗：",error);});
      };
      material.addEventListener("input",refreshMaterial);
      material.addEventListener("change",refreshMaterial);
      refreshMaterial();
    }
    root.querySelectorAll(".luny-apply-scene,.luny-apply-reset").forEach(function(el){
      el.addEventListener("click",function(){window.setTimeout(function(){syncPhysicalPreview(root,true);},0);});
    });
    window.addEventListener("resize",function(){syncPhysicalPreview(root,false);});
    return true;
  }
  window.LUNY_LABEL_MATERIAL_PREVIEW={
    version:"5.2.0-shared-cutline-picker",
    getMaterial:getMaterial,
    getMaterialName:function(value){return materialNames[value||getMaterial()]||materialNames.artpaper;},
    isNoWhiteInk:function(value){return !!noWhiteInkMaterials[value||getMaterial()];},
    isMetallic:function(value){return !!metallicMaterials[value||getMaterial()];},
    getMaterialBaseNote:function(value){
      var material=value||getMaterial();
      if(metallicMaterials[material]) return "金屬底材・固定亮膜";
      return noWhiteInkMaterials[material]?"無白墨":"白底材質";
    },
    captureFinalDesign:captureRenderedDesign,
    captureCutlineDesign:capturePackageDesign,
    renderSource:function(source,value){
      var material=value||getMaterial();
      return metallicMaterials[material]
        ?applyMetallicEffect(source,material)
        :(noWhiteInkMaterials[material]?removeWhiteInk(source,material):Promise.resolve(source));
    },
    refresh:function(){
      var root=document.getElementById("lunyLabelApplicationPreview");
      if(!root||!renderedDataUrl) return Promise.resolve(false);
      return applyMaterialPreview(root,renderedDataUrl).then(function(){return true;});
    }
  };
  if(!init()){
    if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init);
    window.addEventListener("load",function(){window.setTimeout(init,0);window.setTimeout(init,450);});
  }
})();

/* The label editor draws edge ink, safety lines and warnings on its own
   canvases. Its legacy overlay used the CSS size before the layout settled. */
(function installLabelPicker(){
  "use strict";
  if(!/^\/label-stickers\/?$/.test(location.pathname)) return;
  var byId=function(id){return document.getElementById(id);};
  if(byId("lunyPickerStyle"))return;
  var css=document.createElement("style");
  css.id="lunyPickerStyle";
  css.textContent=[
    "#lunyPreviewCanvasFrame #lunyFullBleedOverlayCanvas{display:none!important}",
    "#lunyColorToolBody .lp-row{display:flex;align-items:center;gap:7px;flex-wrap:wrap;max-width:100%}",
    "#lunyColorToolBody .lp-row label{margin:0!important;cursor:pointer}",
    "#lunyColorToolBody .lp-sample{display:inline-flex!important;align-items:center;justify-content:center;gap:5px;min-height:40px;background:white;color:#145c50!important;border:1px solid #97b8b0;border-radius:10px;padding:6px 11px;line-height:1.3;font-size:14px;font-weight:700;cursor:pointer}",
    "#lunyColorDialog,#lunyColorDialog *{box-sizing:border-box;font-family:inherit;letter-spacing:normal}",
    "#lunyColorDialog{position:fixed;inset:0;margin:auto;z-index:2147483646;border:none;border-radius:18px;width:calc(100vw - 24px);max-width:408px;max-height:92vh;max-height:92dvh;height:fit-content;overflow:auto;overscroll-behavior:contain;padding:18px;background:white;color:#213632;box-shadow:0 10px 42px #102e2930;line-height:1.5;text-align:left;font-size:15px}",
    "#lunyColorDialog::backdrop{background:rgba(12,34,31,.54)}",
    "#lunyColorDialog [hidden]{display:none!important}",
    "#lunyColorDialog .lp-flex{display:flex;align-items:center;gap:10px}",
    "#lunyColorDialog strong{font-size:19px;font-weight:800;color:#163f37}",
    "#lunyColorDialog button{appearance:none;display:block;cursor:pointer;flex:1;min-height:44px;font-weight:700;font-size:15px;padding:8px;border:1px solid #d4dfdc;background:#fff;color:#285047;border-radius:10px;line-height:1.4}",
    "#lunyColorDialog button[aria-pressed=true]{background:#e6f5ef;color:#105345;border-color:#65a899}",
    "#lunyColorDialog .lp-apply{background:#155d50;color:white;border-color:#155d50}",
    "#lunyColorDialog .lp-apply:disabled{opacity:.45;cursor:default}",
    "#lunyColorDialog .lp-pad{position:relative;margin:12px auto;max-width:100%;width:fit-content;background:repeating-conic-gradient(#eee 0% 25%,white 0% 50%) 0 0/16px 16px}",
    "#lunyColorDialog canvas{display:block!important;width:auto!important;height:auto!important;max-width:100%!important;max-height:35vh!important;max-height:35dvh!important;cursor:crosshair;touch-action:none;user-select:none;-webkit-touch-callout:none;border:none!important;padding:0!important;margin:auto!important}",
    "#lunyColorDialog .lp-point{position:absolute;width:17px;height:17px;transform:translate(-50%,-50%);border-radius:50%;border:2px solid white;box-shadow:0 0 0 1px #222, inset 0 0 0 1px #222;pointer-events:none}",
    "#lunyColorDialog input[type=range]{width:100%;margin:0;accent-color:#155d50;display:block;height:30px;appearance:none;-webkit-appearance:none;background:linear-gradient(90deg,red,#ff0,lime,cyan,blue,#f0f,red) center/100% 12px no-repeat}",
    "#lunyColorDialog input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;background:white;border:2px solid #375349;width:22px;height:22px;border-radius:50%}",
    "#lunyColorDialog .lp-help{color:#506660;font-size:13px;margin:9px 0}",
    "#lunyColorDialog .lp-chip{width:42px;height:42px;border-radius:10px;border:1px solid #0002;flex:none}",
    "#lunyColorDialog input[type=text]{display:block;min-width:0;flex:1;border:1px solid #b8cac5;color:#163f37;font:16px monospace;border-radius:10px;background:#fff;height:44px;padding:8px;margin:0}",
    "#lunyColorDialog .lp-flex+.lp-flex{margin-top:14px}"
  ].join("\n");
  document.head.appendChild(css);
  function hex(rgb){return "#"+rgb.slice(0,3).map(function(v){return ("0"+v.toString(16)).slice(-2);}).join("").toUpperCase();}
  function openPicker(field,name,sampling,origin){
    if(byId("lunyColorDialog"))return;
    var box=document.createElement("dialog");
    box.id="lunyColorDialog";
    box.setAttribute("role","dialog");
    box.setAttribute("aria-modal","true");
    box.setAttribute("aria-labelledby","lp-heading");
    box.innerHTML='<strong id="lp-heading"></strong>'+
      '<div class="lp-flex" style="margin-top:12px"><button type="button">從圖取色</button><button type="button">調色盤</button></div>'+
      '<div class="lp-pad"><canvas aria-label="點選或拖曳取色"></canvas><span class="lp-point" hidden></span></div>'+
      '<input type="range" min="0" max="360" value="0" aria-label="色相" hidden>'+
      '<div class="lp-help" role="status"></div>'+
      '<div class="lp-flex"><span class="lp-chip"></span><label for="lp-code">色碼</label><input type="text" id="lp-code" maxlength="7" autocomplete="off" spellcheck="false" placeholder="#FFFFFF"></div>'+
      '<div class="lp-flex"><button type="button">取消</button><button class="lp-apply" type="button">套用</button></div>';
    document.body.appendChild(box);
    byId("lp-heading").textContent="選擇"+name;
    var buttons=box.querySelectorAll("button"),canvas=box.querySelector("canvas");
    var ctx=canvas.getContext("2d",{willReadFrequently:true});
    var hue=box.querySelector("input[type=range]"),code=byId("lp-code"),point=box.querySelector(".lp-point");
    var chip=box.querySelector(".lp-chip"),help=box.querySelector(".lp-help");
    var src=byId("imgFile"),file=src&&src.files&&src.files[0],url="",token=0,closed=false;
    var current=field.value,prevOverflow=document.body.style.overflow;
    var sat=1,light=1,ready=false,dragging=false;
    var nativeDialog=typeof box.showModal==="function";
    function close(){
      if(closed)return;
      closed=true;
      token++;
      release();
      document.removeEventListener("keydown",escape,true);
      if(nativeDialog)box.close();
      box.remove();
      document.body.style.overflow=prevOverflow;
      if(origin.isConnected)origin.focus({preventScroll:true});
      canvas.width=canvas.height=1;
    }
    function escape(e){if(e.key==="Escape"){e.preventDefault();close();}}
    function release(){if(url){URL.revokeObjectURL(url);url="";}}
    function select(value){
      current=value.toUpperCase();
      code.value=current;
      chip.style.backgroundColor=current;
      buttons[3].disabled=false;
      code.removeAttribute("aria-invalid");
    }
    function fromHex(){
      var n=parseInt(current.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;
      var v=Math.max(r,g,b),d=v-Math.min(r,g,b);
      sat=v?d/v:0;light=v;
      if(d)hue.value=String(Math.round((60*(v===r?(g-b)/d:v===g?2+(b-r)/d:4+(r-g)/d)+360)%360));
    }
    function marker(x,y){
      point.hidden=false;
      point.style.left=(x*100)+"%";
      point.style.top=(y*100)+"%";
    }
    function palette(){
      canvas.width=720;canvas.height=390;
      var a=ctx.createLinearGradient(0,0,canvas.width,0);
      a.addColorStop(0,"#fff");a.addColorStop(1,"hsl("+hue.value+",100%,50%)");
      ctx.fillStyle=a;ctx.fillRect(0,0,canvas.width,canvas.height);
      var b=ctx.createLinearGradient(0,0,0,canvas.height);
      b.addColorStop(0,"rgba(0,0,0,0)");b.addColorStop(1,"black");
      ctx.fillStyle=b;ctx.fillRect(0,0,canvas.width,canvas.height);
      marker(sat,1-light);
      ready=true;
    }
    function drawPicture(image,caption){
      var w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
      if(!(w&&h))throw new Error("empty image");
      var ratio=Math.min(1,1600/Math.max(w,h));
      canvas.width=Math.max(1,Math.round(w*ratio));
      canvas.height=Math.max(1,Math.round(h*ratio));
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
      help.textContent=caption+"，輕點或拖曳選取顏色。";
      ready=true;
    }
    function preview(){
      try{drawPicture(window.LUNY_renderCleanPreviewCanvas(),"目前預覽");}
      catch(e){help.textContent="目前無法讀取圖片，請改用調色盤或輸入色碼。";}
    }
    function show(sample){
      sampling=sample;
      release();
      var id=++token;
      ready=dragging=false;
      buttons[0].setAttribute("aria-pressed",String(sample));
      buttons[1].setAttribute("aria-pressed",String(!sample));
      hue.hidden=sample;point.hidden=true;
      if(!sample){
        help.textContent="滑動色相條，再點選上方色盤調整深淺。";
        fromHex();palette();return;
      }
      canvas.width=canvas.height=1;
      if(!file){help.textContent="請先上傳圖片，或切換至調色盤。";return;}
      if(!/^image\/(png|jpe?g|webp)$/i.test(file.type)){preview();return;}
      help.textContent="正在準備原圖…";
      var image=new Image();
      image.onload=function(){
        if(id!==token)return;
        try{drawPicture(image,"上傳原圖");}catch(e){preview();}
        release();
      };
      image.onerror=function(){if(id===token){release();preview();}};
      try{url=URL.createObjectURL(file);image.src=url;}catch(e){preview();}
    }
    function sampleAt(x,y){
      if(!ready)return;
      x=Math.min(1,Math.max(0,x));y=Math.min(1,Math.max(0,y));
      var p;
      try{p=ctx.getImageData(Math.min(canvas.width-1,Math.floor(x*canvas.width)),Math.min(canvas.height-1,Math.floor(y*canvas.height)),1,1).data;}
      catch(e){help.textContent="無法讀取這張圖片，請改用調色盤或輸入色碼。";return;}
      if(!p[3]){help.textContent="這裡是透明區，請選有顏色的位置。";return;}
      if(!sampling){sat=x;light=1-y;}
      marker(x,y);
      select(hex([p[0],p[1],p[2]]));
      help.textContent="已選 "+current+"，按「套用」更新"+name+"。";
    }
    function pick(e){
      var rect=canvas.getBoundingClientRect(),p=e.touches?e.touches[0]:e;
      if(!p||!rect.width||!rect.height)return;
      if(e.cancelable)e.preventDefault();
      sampleAt((p.clientX-rect.left)/rect.width,(p.clientY-rect.top)/rect.height);
    }
    if(window.PointerEvent){
      canvas.onpointerdown=function(e){
        if(!e.isPrimary||e.button!==0)return;
        dragging=true;
        try{canvas.setPointerCapture(e.pointerId);}catch(err){}
        pick(e);
      };
      canvas.onpointermove=function(e){if(dragging&&e.isPrimary)pick(e);};
      canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=function(){dragging=false;};
    }else{
      canvas.addEventListener("touchstart",pick,{passive:false});
      canvas.addEventListener("touchmove",pick,{passive:false});
      canvas.onclick=pick;
    }
    hue.oninput=function(){if(!sat||!light){sat=1;light=1;}palette();sampleAt(sat,1-light);};
    code.oninput=function(){
      var s=code.value.trim().replace(/^#/,"");
      var valid=/^[a-f0-9]{6}$/i.test(s);
      buttons[3].disabled=!valid;
      code.setAttribute("aria-invalid",String(!valid));
      if(!valid){help.textContent="請輸入 6 碼色碼，例如 #126854。";return;}
      current="#"+s.toUpperCase();chip.style.backgroundColor=current;
      help.textContent="按「套用」更新"+name+"。";
      if(!sampling){fromHex();palette();}else point.hidden=true;
    };
    buttons[0].onclick=function(){show(true);};
    buttons[1].onclick=function(){show(false);};
    buttons[2].onclick=close;
    buttons[3].onclick=function(){
      if(buttons[3].disabled||closed)return;
      close();
      if(!field.isConnected||(src&&src.files&&src.files[0]!==file))return;
      field.value=current;
      field.dispatchEvent(new Event("input",{bubbles:true}));
      field.dispatchEvent(new Event("change",{bubbles:true}));
    };
    box.oncancel=function(e){e.preventDefault();close();};
    document.addEventListener("keydown",escape,true);
    document.body.style.overflow="hidden";
    if(nativeDialog)box.showModal();
    else{box.setAttribute("open","");box.style.display="block";buttons[0].focus();}
    select(/^#[\da-f]{6}$/i.test(current)?current:"#ffffff");
    show(sampling);
  }
  function bind(){
    var body=byId("lunyColorToolBody");
    if(!body)return false;
    return ["Edge","Bg"].every(function(key){
      var id="luny"+key+"Color",input=byId(id+"Palette"),reset=byId(id+"Reset"),swatch=byId(id+"Swatch");
      if(!input||!reset||!swatch)return false;
      if(byId(id+"Pick"))return true;
      var name=key==="Edge"?"邊緣色":"背景色",label=input.closest("label");
      if(!label||label.parentNode!==body)return false;
      var row=document.createElement("div"),pick=document.createElement("button");
      row.className="lp-row";pick.type="button";pick.id=id+"Pick";pick.className="lp-sample";
      pick.setAttribute("aria-label",name+"從圖取色");
      pick.innerHTML='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M15 5l2.5-2.5a2.8 2.8 0 0 1 4 4L19 9l1 1-2 2-6-6 2-2zM13 7 4 16l-1 5 5-1 9-9"/></svg>從圖取色';
      body.insertBefore(row,label);
      [label,reset,swatch,pick].forEach(function(el){row.appendChild(el);});
      pick.onclick=function(e){e.preventDefault();openPicker(input,name,true,pick);};
      label.addEventListener("click",function(e){e.preventDefault();openPicker(input,name,false,input);},true);
      input.setAttribute("aria-haspopup","dialog");
      return true;
    });
  }
  // Rebuild the visible simulation after an edit, including the editor's reset controls.
  var refreshId=0;
  function afterEdit(event){
    if(!/^luny(Edge|Bg)Color(Palette|Reset)$/.test(event.target.id||""))return;
    window.clearTimeout(refreshId);
    refreshId=window.setTimeout(function(){
      var mode=document.documentElement.getAttribute("data-luny-preview-tab");
      if(mode!=="application"&&mode!=="material")return;
      var tab=document.querySelector('#lunyFinishedPreviewSwitch [data-preview-mode="'+mode+'"]');
      if(tab&&!tab.disabled)tab.click();
    },140);
  }
  document.addEventListener("change",afterEdit);
  document.addEventListener("click",function(e){if(/ColorReset$/.test(e.target.id||""))afterEdit(e);},true);
  if(!bind()){
    var observer=new MutationObserver(function(){if(bind())observer.disconnect();});
    observer.observe(document.documentElement,{childList:true,subtree:true});
    window.setTimeout(function(){observer.disconnect();},30000);
  }
})();
