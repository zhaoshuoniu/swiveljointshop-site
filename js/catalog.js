/* ============================================================
   CATALOG DATA + QUOTE BUILDER (single source of truth)
   All SKUs below are real items this business has shipped.
   Prices are intentionally NOT published — RFQ model.
   ============================================================ */
/* Asset cache-bust version — bump whenever images/css/js change (static cache max-age=1y) */
const ASSET_V = "20261114i";

const PRODUCTS = [
  {"id": "opw-11a", "sku": "11A / 11AP", "name": "OPW 11A / 11AP Automatic Nozzle", "cat": "nozzles", "media": "Gasoline / Diesel", "size": "3/4\"", "thread": "3/4\" NPT/BSPP inlet", "spout": "21 mm (11AP) or 24 mm (11A)", "colors": "Green · Yellow · Red", "img": "11a-ap.jpg", "page": "p/opw-11a-ap-nozzle.html", "tags": "11a 11ap gasoline petrol diesel nozzle automatic shut off 21mm 24mm ul atex", "blurb": "Standard automatic nozzle, UL & ATEX listed. 11AP = 21 mm spout, 11A = 24 mm. Million-cycle tested.", "taobao": "https://item.taobao.com/item.htm?id=669455924994", "featured": true, "nav": "OPW 11A / 11AP nozzles", "chip": "11A / 11AP"},
  {"id": "opw-11bp", "sku": "11B / 11BP", "name": "OPW 11B / 11BP Automatic Diesel Nozzle", "cat": "nozzles", "media": "Diesel", "size": "3/4\"", "thread": "3/4\" NPT inlet", "spout": "21 mm (11BP) or 24 mm (11B)", "colors": "Yellow · Black · Blue · Red", "img": "11b-bp.jpg", "page": "p/opw-11b-11bp-nozzle.html", "tags": "11b 11bp diesel nozzle automatic shut off 21mm 5/8 3/4 24mm pressure sensing", "blurb": "The workhorse diesel nozzle for Tokheim-Hengshan, Zhengxing and Sanki dispensers. 11BP = 21 mm spout, the export-market favorite.", "taobao": "https://item.taobao.com/item.htm?id=669455924994", "featured": true, "nav": "OPW 11B / 11BP nozzles", "chip": "11B / 11BP"},
  {"id": "opw-7hb", "sku": "7HB", "name": "OPW 7HB 1\" High-Flow Diesel Nozzle", "cat": "nozzles", "media": "Diesel", "size": "1\"", "thread": "1\" NPT inlet", "spout": "1\" high-flow spout", "colors": "Green · Grey · Black", "img": "7h-7hb.jpg", "page": "p/opw-7hb-nozzle.html", "tags": "7hb 1 inch high flow diesel nozzle truck fleet bus mining", "blurb": "1\" high-flow nozzle for truck, bus and fleet lanes. Fast fill, automatic shut-off, built for high-throughput stations.", "taobao": "https://item.taobao.com/item.htm?id=1063220705386", "featured": true, "nav": "OPW 7HB nozzles", "chip": "7HB"},
  {"id": "opw-7h", "sku": "7H", "name": "OPW 7H 1\" Diesel Nozzle", "cat": "nozzles", "media": "Diesel", "size": "1\"", "thread": "1\" NPT inlet", "spout": "1\" standard spout", "colors": "Green · Grey · Black", "img": "7h-7hb.jpg", "page": "p/opw-7h-nozzle.html", "tags": "7h 1 inch diesel nozzle standard flow", "blurb": "Standard-flow 1\" diesel nozzle for everyday diesel lanes. Same durable family as the 7HB, with a regular spout for steady fills.", "taobao": "https://item.taobao.com/item.htm?id=1063220705386", "featured": true, "nav": "OPW 7H nozzles", "chip": "7H"},
  {"id": "opw-241-7575", "sku": "241TPS-7575", "name": "OPW 241TPS-7575 Swivel Joint 3/4\"", "cat": "swivels", "media": "Diesel / Gasoline", "size": "3/4\"", "thread": "3/4\" NPT · BSPP on request", "spout": "—", "colors": "Steel", "img": "241tps.jpg", "page": "p/opw-241-swivel.html", "tags": "241 241-7575 241tps 241tps-7575 odbs swivel joint 3/4 rotating coupling us certified", "blurb": "3/4\" dual-plane swivel — less kinking, longer hose life. US-certified 241TPS-ODBS version available.", "taobao": "https://item.taobao.com/item.htm?id=669453560907", "featured": true, "nav": "241TPS-7575 swivel", "chip": "241TPS-7575"},
  {"id": "opw-45-5075", "sku": "45-5075-N", "name": "OPW 45-5075-N Swivel Joint 1\"", "cat": "swivels", "media": "Diesel / Gasoline", "size": "1\"", "thread": "1\" NPT", "spout": "—", "colors": "Steel", "img": "45.jpg", "page": "p/opw-45-swivel.html", "tags": "45 45-5075 45-5075-n swivel joint 1 inch rotating coupling self service high flow", "blurb": "1\" compact self-service swivel, factory-tested. Pairs with 7H / 7HB nozzles and 66V-1350 breakaways.", "taobao": "https://item.taobao.com/item.htm?id=669453560907", "featured": true, "nav": "45-5075-N swivel", "chip": "45-5075-N"},
  {"id": "opw-66v-0300", "sku": "66V-0300", "name": "OPW 66V-0300 Breakaway 3/4\"", "cat": "breakaways", "media": "Diesel / Gasoline", "size": "3/4\"", "thread": "3/4\" NPT", "spout": "—", "colors": "Steel", "img": "66v.jpg", "page": "p/opw-66v-breakaway.html", "tags": "66v 66v-0300 breakaway valve break away coupling 3/4 safety 300 lb", "blurb": "3/4\" breakaway: separates ≤300 lb, seals both ends, protects hose and dispenser.", "taobao": "https://item.taobao.com/item.htm?id=697674708171", "featured": true, "nav": "66V breakaways", "chip": "66V"},
  {"id": "opw-66v-1350", "sku": "66V-1350", "name": "OPW 66V-1350 Breakaway 1\"", "cat": "breakaways", "media": "Diesel", "size": "1\"", "thread": "1\" NPT", "spout": "—", "colors": "Steel", "img": "66v.jpg", "page": "p/opw-66v-breakaway.html", "tags": "66v 66v-1350 breakaway valve 1 inch high flow safety 350 lb", "blurb": "1\" breakaway for high-flow diesel lanes. The safety part every truck lane should already have.", "taobao": "https://item.taobao.com/item.htm?id=697674708171", "featured": false, "tile": false}
];

const CATS = [
  {"id": "all", "label": "All parts"},
  {"id": "nozzles", "label": "Nozzles"},
  {"id": "breakaways", "label": "Breakaways"},
  {"id": "swivels", "label": "Swivels"}
];

function productById(id){ return PRODUCTS.find(p => p.id === id); }
/* variants quoted from their family page, not shown as separate catalog tiles */
function tileable(){ return PRODUCTS.filter(p => p.tile !== false); }
function assetBase(){ return document.body.getAttribute("data-base") || ""; }
function pageHref(p){ return assetBase() + p.page; }
function imgSrc(p){ return assetBase() + "assets/img/" + p.img + "?v=" + ASSET_V; }

/* ---------------- quote state (localStorage) ---------------- */
const QKEY = "fps_quote_v1";
function loadQuote(){
  try { const q = JSON.parse(localStorage.getItem(QKEY) || "[]"); return Array.isArray(q) ? q : []; }
  catch(e){ return []; }
}
function saveQuote(q){ try { localStorage.setItem(QKEY, JSON.stringify(q)); } catch(e){} renderQuoteUI(); }
function quoteCount(){ return loadQuote().reduce((n,i) => n + i.qty, 0); }
function addToQuote(id, qty){
  const p = productById(id); if(!p) return;
  qty = Math.max(1, parseInt(qty, 10) || 1);
  const q = loadQuote();
  const it = q.find(i => i.id === id);
  if(it) it.qty = Math.min(9999, it.qty + qty); else q.push({ id, qty });
  saveQuote(q);
  toast(`Added ${qty} × ${p.sku} to your quote list`);
}
function setQty(id, qty){
  const q = loadQuote(); const it = q.find(i => i.id === id); if(!it) return;
  it.qty = Math.max(1, Math.min(9999, parseInt(qty,10) || 1));
  saveQuote(q);
}
let lastRemoved = null;
function removeFromQuote(id){
  const q = loadQuote(); const idx = q.findIndex(i => i.id === id); if(idx < 0) return;
  lastRemoved = q[idx];
  saveQuote(q.filter(i => i.id !== id));
  const p = productById(id);
  toast(`Removed ${p ? p.sku : "item"} — <button class="toast-undo" onclick="undoRemove()">Undo</button>`, true);
}
function undoRemove(){ if(lastRemoved){ addToQuote(lastRemoved.id, lastRemoved.qty); lastRemoved = null; } }

function quoteMessage(extra){
  const q = loadQuote();
  const lines = ["Quote request — " + SITE.brand, ""];
  if(q.length){
    lines.push("Items:");
    q.forEach((i, n) => {
      const p = productById(i.id);
      lines.push(`${n+1}. ${p ? p.name + " (" + p.sku + ")" : i.id}  × ${i.qty}`);
    });
  } else {
    lines.push("Items: (tell us part numbers + quantities)");
  }
  lines.push("");
  if(extra) lines.push(extra, "");
  lines.push("Please send: unit price (USD), lead time, and shipping cost to my country.");
  return lines.join("\n");
}

/* ---------------- rendering ---------------- */
function tileHTML(p){
  return `<article class="ptile reveal in">
    <a class="pth" href="${pageHref(p)}" aria-label="${p.name}">
      <span class="pn">${p.sku}</span>
      <img src="${imgSrc(p)}" alt="${p.name}" loading="lazy" class="${p.img.endsWith('.jpg')?'photo':''}">
    </a>
    <div class="ptb">
      <h3><a href="${pageHref(p)}">${p.name}</a></h3>
      <div class="spec">${p.blurb}</div>
      <div style="margin-top:10px">
        <span class="chip">${p.media}</span><span class="chip">${p.size}</span><span class="chip">${p.thread}</span>
      </div>
      <div class="row">
        <button class="btn btn-amber btn-sm" data-add="${p.id}">＋ Add to quote</button>
        <a class="btn btn-line btn-sm" href="${pageHref(p)}">Specs</a>
      </div>
      ${p.taobao ? `<a class="tb-mini" href="${p.taobao}" target="_blank" rel="noopener" aria-label="Buy a sample of OPW ${p.sku} on Taobao (opens in a new tab)"><span class="tbi" aria-hidden="true">淘</span>Sample on Taobao ↗</a>` : ""}
    </div>
  </article>`;
}

function renderFeatured(){
  const el = document.getElementById("featuredGrid"); if(!el) return;
  el.innerHTML = tileable().filter(p => p.featured).map(tileHTML).join("");
}
function renderAllProducts(){
  const el = document.getElementById("catalogGrid"); if(!el) return;
  const search = (document.getElementById("q")?.value || "").toLowerCase().trim();
  const cat = document.getElementById("fCat")?.value || "all";
  const size = document.getElementById("fSize")?.value || "all";
  const sort = document.getElementById("fSort")?.value || "featured";
  let list = tileable().filter(p => {
    if(cat !== "all" && p.cat !== cat) return false;
    if(size !== "all" && !p.size.includes(size)) return false;
    if(search){
      const hay = (p.name + " " + p.sku + " " + p.tags + " " + p.media).toLowerCase();
      if(!search.split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  });
  if(sort === "name") list = [...list].sort((a,b) => a.name.localeCompare(b.name));
  if(sort === "sku") list = [...list].sort((a,b) => a.sku.localeCompare(b.sku));
  if(sort === "featured") list = [...list].sort((a,b) => (b.featured?1:0) - (a.featured?1:0));
  el.innerHTML = list.length
    ? list.map(tileHTML).join("")
    : `<div class="card center" style="grid-column:1/-1;padding:48px">
         <h3>No parts match that search</h3>
         <p class="mut">Try a part number like <b>66V-0300</b>, <b>11BP</b> or <b>241</b> — or reset the filters.</p>
         <button class="btn btn-blue" onclick="resetFilters()">Reset filters</button>
       </div>`;
  const c = document.getElementById("catCount");
  if(c) c.textContent = `Showing ${list.length} of ${tileable().length} parts`;
  document.querySelectorAll(".pill[data-cat]").forEach(b => b.classList.toggle("on", b.getAttribute("data-cat") === cat));
}
function resetFilters(){
  const q = document.getElementById("q"); if(q) q.value = "";
  const fc = document.getElementById("fCat"); if(fc) fc.value = "all";
  const fs = document.getElementById("fSize"); if(fs) fs.value = "all";
  const fo = document.getElementById("fSort"); if(fo) fo.value = "featured";
  renderAllProducts();
}
function setCat(cat){
  const fc = document.getElementById("fCat"); if(fc) fc.value = cat;
  renderAllProducts();
}

/* ---------------- product-dependent copy: single source of truth ----------------
   Counts, marquee and footer links are derived from PRODUCTS so that even a stale
   cached HTML shell (SiteGround SuperCacher) always shows the current catalog. */
function footerHref(p){
  return assetBase() === "../" ? p.page.split("/").pop() : p.page;
}
function renderFooterCatalog(){
  document.querySelectorAll("footer h4").forEach(h => {
    if(h.textContent.trim() !== "Catalog") return;
    const box = h.parentElement;
    box.querySelectorAll("a").forEach(a => a.remove());
    tileable().forEach(p => {
      const a = document.createElement("a");
      a.href = footerHref(p);
      a.textContent = p.nav || p.name;
      box.appendChild(a);
    });
  });
}
function syncCatalogCopy(){
  const n = tileable().length;
  document.querySelectorAll(".trust .t").forEach(t => {
    const lab = t.querySelector("span");
    if(lab && /core/i.test(lab.textContent)){
      const b = t.querySelector("b");
      if(b) b.textContent = n;
    }
  });
  document.querySelectorAll('a[href$="products.html"]').forEach(a => {
    if(/^See all\s+\d+/i.test(a.textContent.trim())) a.textContent = `See all ${n} products \u2192`;
  });
  const track = document.querySelector(".marquee .track");
  if(track){
    const chips = tileable().map(p => `<span>OPW <b>${p.chip || p.sku}</b></span>`).join("")
      + '<span>21mm SPOUT</span><span>NPT / BSPP</span>';
    track.innerHTML = chips + chips;
  }
}

/* ---------------- quote tray UI ---------------- */
function renderQuoteUI(){
  const q = loadQuote();
  const badge = document.getElementById("qCount");
  if(badge){ const n = quoteCount(); badge.textContent = n; badge.hidden = n === 0; }
  const body = document.getElementById("qBody");
  if(body){
    body.innerHTML = q.length ? q.map(i => {
      const p = productById(i.id); if(!p) return "";
      return `<div class="qitem">
        <div class="qi"><b>${p.sku}</b><span>${p.name}</span></div>
        <div class="qty">
          <button onclick="setQty('${p.id}', ${i.qty - 1})" aria-label="less">−</button>
          <input type="number" min="1" max="9999" value="${i.qty}" onchange="setQty('${p.id}', this.value)" aria-label="quantity">
          <button onclick="setQty('${p.id}', ${i.qty + 1})" aria-label="more">＋</button>
        </div>
        <button class="rm" onclick="removeFromQuote('${p.id}')" aria-label="remove">✕</button>
      </div>`;
    }).join("") : `<div class="qempty">Your quote list is empty.<br>Add parts from the catalog, then send everything in one message.</div>`;
  }
  const wa = document.getElementById("qSendWa");
  const em = document.getElementById("qSendEm");
  if(wa) wa.href = waLink(quoteMessage());
  if(em) em.href = mailLink("Quote request — " + q.length + " item(s)", quoteMessage());
  const summary = document.getElementById("contactQuoteSummary");
  if(summary){
    summary.innerHTML = q.length
      ? "<b>Your quote list (" + quoteCount() + " pcs):</b><br>" + q.map(i => { const p = productById(i.id); return p ? `• ${p.sku} × ${i.qty}` : ""; }).join("<br>")
      : "Your quote list is empty — add parts from the <a href='" + assetBase() + "products.html' style='color:var(--amberdeep);font-weight:700'>catalog</a>, or just type your part list below.";
  }
}
function toggleQuotePanel(force){
  const panel = document.getElementById("qpanel"); if(!panel) return;
  const open = force !== undefined ? force : !panel.classList.contains("open");
  panel.classList.toggle("open", open);
  if(open) renderQuoteUI();
}

/* ---------------- toast ---------------- */
let toastTimer = null;
function toast(html, withUndo){
  const t = document.getElementById("toast"); if(!t) return;
  t.innerHTML = html;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), withUndo ? 5000 : 2600);
}

/* ---------------- global bindings ---------------- */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if(add){
    e.preventDefault();
    const id = add.getAttribute("data-add");
    let qty = 1;
    const scope = add.closest("[data-qty-scope]");
    if(scope){ const inp = scope.querySelector("input[type=number]"); if(inp) qty = inp.value; }
    addToQuote(id, qty);
  }
});
document.addEventListener("DOMContentLoaded", () => {
  renderFeatured();
  renderAllProducts();
  renderQuoteUI();
  renderFooterCatalog();
  syncCatalogCopy();
  const fab = document.getElementById("qfabBtn");
  if(fab) fab.addEventListener("click", () => toggleQuotePanel());
  const close = document.getElementById("qClose");
  if(close) close.addEventListener("click", () => toggleQuotePanel(false));
  ["q","fCat","fSize","fSort"].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", renderAllProducts);
  });
});
