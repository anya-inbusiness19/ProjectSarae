/* =========================================================
   PROJECT SARAE — "Edit this page" (loads only for a signed-in admin)
   Click any text to change it, click a photo to replace it, then Save.
   Text with a data-edit key is saved to that key (same as Admin → Site content);
   everything else is saved per page in site_settings as "page_edits:<page>".
   ========================================================= */
(function () {
  "use strict";
  var P = window.PSPageEdit;
  if (!P || !P.sb || document.getElementById("pe-bar")) return;
  var sb = P.sb;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ROOTS = "main, .announce, header.nav, footer";
  var TEXT_TAGS = /^(H1|H2|H3|H4|H5|H6|P|LI|A|SPAN|BUTTON|LABEL|BLOCKQUOTE|DT|DD|SUMMARY|STRONG|EM|B|I|SMALL|TD|TH|FIGCAPTION|DIV|CITE)$/;
  var editing = false, dirty = new Map(), originals = new Map();

  var css = document.createElement("style");
  css.textContent =
    "#pe-bar{position:fixed;left:16px;bottom:16px;z-index:9999;display:flex;flex-wrap:wrap;align-items:center;gap:8px;max-width:calc(100vw - 32px);" +
    "background:#111;color:#fff;border-radius:16px;padding:10px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:500 14px/1.3 system-ui,-apple-system,sans-serif}" +
    "#pe-bar button{border:0;border-radius:10px;padding:10px 14px;font:600 14px system-ui,sans-serif;cursor:pointer;background:#2a2a2a;color:#fff;min-height:40px}" +
    "#pe-bar button.pe-main{background:#fff;color:#151581}#pe-bar button:disabled{opacity:.5;cursor:default}" +
    "#pe-bar .pe-msg{padding:0 6px;color:#d7d7ff}#pe-bar .pe-hint{flex-basis:100%;padding:2px 6px 0;color:#bbb;font-size:12px}" +
    "body.pe-on .pe-t{outline:1px dashed rgba(21,21,129,.45);outline-offset:3px;border-radius:3px;cursor:text}" +
    "body.pe-on .pe-t:hover,body.pe-on .pe-t:focus{outline:2px solid #151581;background:rgba(21,21,129,.06)}" +
    "body.pe-on .pe-dirty{outline:2px solid #2e7d4f !important}" +
    "body.pe-on .pe-img{outline:2px dashed rgba(194,97,79,.8);outline-offset:-2px;cursor:pointer}" +
    "body.pe-on .pe-img:hover{outline:3px solid #c2614f}" +
    "body.pe-on .reveal{opacity:1 !important;transform:none !important}";
  document.head.appendChild(css);

  var bar = document.createElement("div");
  bar.id = "pe-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Page editor");
  document.body.appendChild(bar);

  function inlineOnly(el) {
    var ok = true;
    $$("*", el).forEach(function (c) { if (!P.inlineOk[c.tagName]) ok = false; });
    return ok;
  }
  function hasOwnText(el) {
    return Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }) ||
      $$("*", el).some(function (c) { return Array.prototype.some.call(c.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); }); });
  }
  function editableText(el) {
    if (!TEXT_TAGS.test(el.tagName) || !P.isStatic(el) || el.closest("svg, #pe-bar, [data-pe-skip]")) return false;
    if (!el.hasAttribute("data-edit") && el.querySelector("[data-edit]")) return false;
    if (el.tagName === "DIV" && !Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })) return false;
    return hasOwnText(el) && inlineOnly(el);
  }
  function targets() {
    var list = [];
    $$(ROOTS).forEach(function (root) {
      $$("*", root).forEach(function (el) {
        if (!editableText(el)) return;
        for (var a = el.parentElement; a && a !== root; a = a.parentElement) if (editableText(a)) return; // edit the outer block
        list.push(el);
      });
    });
    return list;
  }
  function imageTargets() {
    var list = [];
    $$(ROOTS).forEach(function (root) {
      $$("img, [data-edit-img]", root).forEach(function (el) {
        if (el.closest("#pe-bar") || !(el.hasAttribute("data-edit-img") || P.isStatic(el))) return;
        if (list.indexOf(el) < 0) list.push(el);
      });
    });
    return list;
  }

  function stop(e) {
    if (!editing || e.target.closest("#pe-bar")) return;
    var a = e.target.closest("a, button, summary, label");
    if (a && a.closest(ROOTS)) { e.preventDefault(); e.stopPropagation(); }
    var img = e.target.closest(".pe-img");
    if (img && e.type === "click") pickImage(img);
  }
  document.addEventListener("click", stop, true);
  document.addEventListener("submit", function (e) { if (editing) { e.preventDefault(); e.stopPropagation(); } }, true);

  function onKey(e) {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (/^(P|LI|BLOCKQUOTE|DD|DIV)$/.test(e.currentTarget.tagName)) document.execCommand("insertLineBreak");
  }
  function onPaste(e) {
    e.preventDefault();
    var text = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, text);
  }
  function onInput(e) { dirty.set(e.currentTarget, "text"); e.currentTarget.classList.add("pe-dirty"); update(); }

  function start() {
    editing = true; document.body.classList.add("pe-on");
    if (P.beforeStart) P.beforeStart();
    targets().forEach(function (el) {
      originals.set(el, el.innerHTML);
      el.classList.add("pe-t"); el.contentEditable = "true"; el.spellcheck = true;
      el.addEventListener("keydown", onKey); el.addEventListener("paste", onPaste); el.addEventListener("input", onInput);
    });
    imageTargets().forEach(function (el) { el.classList.add("pe-img"); el.title = "Click to replace this photo"; });
    var n = $$(".nav-links")[0]; if (n) n.classList.remove("open");
    update();
  }

  function pickImage(el) {
    var inp = document.createElement("input");
    inp.type = "file"; inp.accept = "image/*";
    inp.onchange = async function () {
      var file = inp.files && inp.files[0]; if (!file) return;
      if (file.size > 5 * 1024 * 1024) { msg("Please use a photo under 5 MB."); return; }
      msg("Uploading photo…");
      try {
        var ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
        var path = "page-" + P.page + "-" + Date.now() + "." + ext;
        var up = await sb.storage.from("site-images").upload(path, file, { upsert: true, contentType: file.type });
        if (up.error) throw up.error;
        var url = sb.storage.from("site-images").getPublicUrl(path).data.publicUrl;
        if (el.tagName === "IMG") el.src = url; else el.style.backgroundImage = "url('" + url.replace(/'/g, "%27") + "')";
        el.dataset.peSrc = url; dirty.set(el, "img"); msg("Photo ready. Click Save to keep it.");
        update();
      } catch (err) { msg("Upload failed: " + (err.message || err)); }
    };
    inp.click();
  }

  async function save() {
    if (!dirty.size) return;
    var btn = document.getElementById("pe-save"); btn.disabled = true; msg("Saving…");
    var edits = P.pageEdits(), shared = P.pageEdits("_shared"), rows = [], now = new Date().toISOString();
    var usedPage = false, usedShared = false;
    function put(path, val) { if (/^[hf]:/.test(path)) { shared[path] = val; usedShared = true; } else { edits[path] = val; usedPage = true; } }
    dirty.forEach(function (kind, el) {
      var key = kind === "img" ? el.getAttribute("data-edit-img") : el.getAttribute("data-edit");
      if (kind === "img") {
        if (key) rows.push({ key: key, value: el.dataset.peSrc, updated_at: now });
        else { var pi = P.pathOf(el); if (pi) put(pi, { src: el.dataset.peSrc }); }
        return;
      }
      if (key) { rows.push({ key: key, value: el.textContent.trim(), updated_at: now }); return; }
      var path = P.pathOf(el); if (!path) return;
      put(path, el.children.length ? { h: P.cleanHTML(el.innerHTML) } : { t: el.textContent });
    });
    var pageKey = "page_edits:" + P.page;
    if (usedPage) rows.push({ key: pageKey, value: JSON.stringify(edits), updated_at: now });
    if (usedShared) rows.push({ key: "page_edits:_shared", value: JSON.stringify(shared), updated_at: now });
    var r = await sb.from("site_settings").upsert(rows);
    btn.disabled = false;
    if (r.error) { msg("Couldn't save: " + r.error.message); return; }
    rows.forEach(function (x) { P.remember(x.key, x.value); });
    dirty.forEach(function (k, el) { el.classList.remove("pe-dirty"); originals.set(el, el.innerHTML); });
    dirty.clear(); msg("Saved ✓ Your site is updated."); update();
  }

  async function resetPage() {
    if (!confirm("Undo all your edits on this page and go back to the original text and photos?\n\n(The menu and footer are shared by every page and stay as saved. Text that's also in Admin → Site content stays as saved there.)")) return;
    var r = await sb.from("site_settings").delete().eq("key", "page_edits:" + P.page);
    if (r.error) { msg("Couldn't reset: " + r.error.message); return; }
    P.forget("page_edits:" + P.page); location.reload();
  }

  function cancel() {
    if (dirty.size && !confirm("Throw away the changes you haven't saved?")) return;
    location.href = location.pathname + location.hash;
  }

  var lastMsg = "";
  function msg(t) { lastMsg = t; var m = document.getElementById("pe-msg"); if (m) m.textContent = t; }
  function update() {
    if (!editing) {
      bar.innerHTML = '<button type="button" class="pe-main" id="pe-start">✎ Edit this page</button>';
      document.getElementById("pe-start").onclick = start;
      return;
    }
    bar.innerHTML =
      '<button type="button" class="pe-main" id="pe-save"' + (dirty.size ? "" : " disabled") + ">Save changes" + (dirty.size ? " (" + dirty.size + ")" : "") + "</button>" +
      '<button type="button" id="pe-cancel">' + (dirty.size ? "Cancel" : "Done") + "</button>" +
      (P.noReset ? "" : '<button type="button" id="pe-reset">Reset page</button>') +
      '<span class="pe-msg" id="pe-msg" role="status">' + lastMsg + "</span>" +
      '<span class="pe-hint">Click any text to type over it. Click a photo (orange outline) to replace it. Prices, plans, the sliding bar, slideshow and reviews are changed in Admin.</span>';
    document.getElementById("pe-save").onclick = save;
    document.getElementById("pe-cancel").onclick = cancel;
    var rb = document.getElementById("pe-reset"); if (rb) rb.onclick = resetPage;
  }
  window.addEventListener("beforeunload", function (e) { if (dirty.size) { e.preventDefault(); e.returnValue = ""; } });

  update();
  if (/[?&]edit=1\b/.test(location.search)) start();
})();
