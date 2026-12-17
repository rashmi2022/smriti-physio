/*
 * Script for the treatment pages (e.g. /back-pain-physiotherapy/).
 * The homepage uses app.js; this is the small subset those pages need:
 * contact links from config.js, the mobile menu and the scroll reveal.
 */
(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const digits = (s) => String(s || "").replace(/\D/g, "");
  const fmtPhone = (n) => {
    n = digits(n);
    return n.length === 12 && n.startsWith("91") ? `+91 ${n.slice(2, 7)} ${n.slice(7)}` : `+${n}`;
  };
  const waLink = (text) => `https://wa.me/${digits(cfg.whatsapp)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

  // Config values and contact links
  const derived = { ...cfg, phoneDisplay: fmtPhone(cfg.phone), whatsappDisplay: fmtPhone(cfg.whatsapp) };
  $$("[data-cfg]").forEach((el) => {
    const v = derived[el.dataset.cfg];
    if (v !== undefined && v !== "") el.textContent = v;
  });
  const defaultWa = `Hi ${cfg.shortName || ""}, I'd like to book a physiotherapy appointment.`;
  $$('[data-link="wa"]').forEach((a) => (a.href = waLink(a.dataset.waText || defaultWa)));
  $$('[data-link="call"]').forEach((a) => (a.href = `tel:+${digits(cfg.phone)}`));
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Header shadow on scroll
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const nav = $("#nav"), toggle = $("#navToggle");
  const setNav = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setNav(false));

  // Fade sections in as they scroll into view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      io.observe(el);
    });
  } else {
    $$(".reveal").forEach((el) => el.classList.add("is-in"));
  }
})();
