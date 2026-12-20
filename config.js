/* ============================================================
   SITE CONFIG — single place to change brand / domain / contact
   ============================================================ */
const SITE = {
  brand: "Swivel Joint Shop",
  tagline: "Genuine fuel-dispenser parts, direct from China",
  domain: "www.swiveljointshop.com",      // registered 2026-11-13 via SiteGround (free 1st year with StartUp)
  whatsapp: "8613867935600",              // business mobile, international format, no "+"
  email: "zhaoshuo@swiveljointshop.com",  // primary business email (domain mailbox, SiteGround)
  emailAlt: "zhaoshuoniu@163.com",        // alternate email (kept per owner 2026-11-14)
  wechat: "",
  company: "Swivel Joint Shop",
  location: "Jinhua, Zhejiang, China",
  hours: "Mon–Sat, 9:00–18:00 (GMT+8)",
};

function waLink(text) {
  const t = encodeURIComponent(text || "Hi, I'd like a quote for fuel-dispenser parts.");
  return "https://wa.me/" + SITE.whatsapp + "?text=" + t;
}
function mailLink(subject, body) {
  return "mailto:" + SITE.email +
    "?subject=" + encodeURIComponent(subject || "Quote request — fuel-dispenser parts") +
    "&body=" + encodeURIComponent(body || "");
}
function applySite() {
  document.querySelectorAll("[data-brand]").forEach(e => e.textContent = SITE.brand);
  document.querySelectorAll("[data-company]").forEach(e => e.textContent = SITE.company);
  document.querySelectorAll("[data-email]").forEach(e => {
    e.textContent = SITE.email;
    if (e.tagName === "A") e.href = "mailto:" + SITE.email;
  });
  document.querySelectorAll("[data-email-alt]").forEach(e => {
    e.textContent = SITE.emailAlt;
    if (e.tagName === "A") e.href = "mailto:" + SITE.emailAlt;
  });
  document.querySelectorAll("[data-wa]").forEach(e => {
    if (e.tagName === "A") e.href = waLink(e.getAttribute("data-wa-text") || "");
  });
  document.querySelectorAll("[data-wa-display]").forEach(e => {
    e.textContent = "+" + SITE.whatsapp.replace(/^(\d{2})(\d{3})(\d{4})(\d+)$/, "$1 $2 $3 $4");
  });
  document.querySelectorAll("[data-domain]").forEach(e => e.textContent = SITE.domain);
  document.querySelectorAll("[data-year]").forEach(e => e.textContent = new Date().getFullYear());
}
document.addEventListener("DOMContentLoaded", applySite);
