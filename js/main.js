/* ============================================================
   MAIN UI — nav, scroll reveals, steppers, RFQ form, related
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  /* mobile nav */
  const burger = document.getElementById("navburger");
  const links = document.getElementById("navlinks");
  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.textContent = open ? "✕" : "☰";
    });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      links.classList.remove("open"); burger.textContent = "☰";
    }));
  }

  /* active nav link */
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav .links a.nl").forEach(a => {
    const href = (a.getAttribute("href") || "").split("/").pop();
    if (href === path) a.classList.add("active");
  });

  /* scroll reveals */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  /* quantity steppers (detail pages) */
  document.addEventListener("click", e => {
    const st = e.target.closest("[data-step]");
    if (!st) return;
    const scope = st.closest("[data-qty-scope]");
    const inp = scope && scope.querySelector("input[type=number]");
    if (!inp) return;
    const d = parseInt(st.getAttribute("data-step"), 10) || 0;
    inp.value = Math.max(1, Math.min(9999, (parseInt(inp.value, 10) || 1) + d));
  });

  /* related products on detail pages */
  const rel = document.body.getAttribute("data-related");
  const relGrid = document.getElementById("relatedGrid");
  if (rel && relGrid) {
    relGrid.innerHTML = rel.split(",").map(id => productById(id.trim())).filter(Boolean).map(tileHTML).join("");
  }

  /* RFQ form → builds WhatsApp / email message (no backend needed) */
  const form = document.getElementById("rfqForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(form);
    const extra = [
      "Name: " + (fd.get("name") || "—"),
      "Company: " + (fd.get("company") || "—"),
      "Country: " + (fd.get("country") || "—"),
      "Reply to (email / WhatsApp): " + (fd.get("reply") || "—"),
      "",
      "Part list / message:",
      (fd.get("message") || "—"),
    ].join("\n");
    const msg = quoteMessage(extra);
    const wa = document.getElementById("rfqWa");
    const em = document.getElementById("rfqEmail");
    const ta = document.getElementById("rfqPreview");
    const box = document.getElementById("rfqReady");
    if (wa) wa.href = waLink(msg);
    if (em) em.href = mailLink("Quote request — " + (fd.get("company") || fd.get("name") || "new buyer"), msg);
    if (ta) ta.value = msg;
    if (box) { box.hidden = false; box.scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  const copy = document.getElementById("rfqCopy");
  if (copy) copy.addEventListener("click", async () => {
    const ta = document.getElementById("rfqPreview");
    if (!ta) return;
    try { await navigator.clipboard.writeText(ta.value); toast("Message copied — paste it anywhere"); }
    catch (err) { ta.select(); document.execCommand("copy"); toast("Message copied"); }
  });
});
