/* =============================================================================
   app.js — bootstrap: i18n, data-driven section rendering, nav scroll-spy,
   mobile menu, reveal-on-scroll. Runs after i18n.js + demos.js.
   ========================================================================== */
(function () {
  "use strict";

  const C = window.CONTENT;
  const T = C.T;
  const REPO_URL = "https://github.com/jirawatp/multi-agent-demo-for-learning";

  const store = {
    get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  /* --------------------- render data-driven sections -------------------- */
  function renderSections(lang) {
    const L = (o) => o[lang];

    document.getElementById("termGrid").innerHTML = C.TERM_CARDS.map((c) => `
      <article class="term-card tone-${c.tone}">
        <span class="term-icon">${c.icon}</span>
        <h3 class="term-name">${L(c.name)}</h3>
        <span class="term-tag">${L(c.tagline)}</span>
        <p class="term-body">${L(c.body)}</p>
      </article>`).join("");

    document.getElementById("whenGrid").innerHTML = C.WHEN_TO_USE.map((c) => `
      <div class="when-card"><h4>${L(c.title)}</h4><p>${L(c.body)}</p></div>`).join("");

    document.getElementById("prosList").innerHTML = C.PROS.map((p) => `<li>${L(p)}</li>`).join("");
    document.getElementById("consList").innerHTML = C.CONS.map((p) => `<li>${L(p)}</li>`).join("");

    document.getElementById("phaseFlow").innerHTML = C.BMAD_PHASES.map((p) => `
      <div class="phase ${p.final ? "is-final" : ""}">
        <span class="phase-n">${p.n}</span>
        <span class="phase-name">${L(p.name)}</span>
        <span class="phase-by mono">${L(p.by)}</span>
        <span class="phase-out">${L(p.output)}</span>
      </div>`).join("");

    document.getElementById("personaGrid").innerHTML = C.PERSONAS.map((p) => `<div class="persona">${L(p)}</div>`).join("");

    document.getElementById("useCaseGrid").innerHTML = C.USE_CASES.map((u) => `
      <div class="usecase">
        <span class="usecase-icon">${u.icon}</span>
        <div><h4>${L(u.title)}</h4><p>${L(u.body)}</p></div>
      </div>`).join("");
  }

  /* ------------------------------ i18n apply ---------------------------- */
  function applyLang(lang, syncDemos) {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    store.set("ma_lang", lang);

    document.querySelectorAll("[data-set-lang]").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.setLang === lang)
    );
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (T[k]) el.textContent = T[k][lang];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (T[k]) el.innerHTML = T[k][lang];
    });

    renderSections(lang);
    if (syncDemos && window.Demos) window.Demos.setLang(lang);
  }

  /* ----------------------------- scroll-spy ----------------------------- */
  function setupScrollSpy() {
    const links = Array.from(document.querySelectorAll(".site-nav a"));
    const map = {};
    links.forEach((a) => { map[a.getAttribute("href").slice(1)] = a; });
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && map[e.target.id]) {
            links.forEach((l) => l.classList.remove("is-active"));
            map[e.target.id].classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ["terms", "pattern", "tradeoffs", "bmad", "usecases", "demos"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  /* ----------------------------- reveal-in ------------------------------ */
  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
  }

  /* ----------------------------- mobile menu ---------------------------- */
  function setupMenu() {
    const burger = document.querySelector(".nav-burger");
    const nav = document.querySelector(".site-nav");
    const langToggle = document.querySelector(".lang-toggle");
    if (!burger) return;
    const close = () => {
      nav.classList.remove("open");
      langToggle.classList.remove("show");
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      langToggle.classList.toggle("show", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => { if (e.target.tagName === "A") close(); });
  }

  /* ------------------------------- init --------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const lang = store.get("ma_lang", "th") === "en" ? "en" : "th";

    document.querySelectorAll("[data-set-lang]").forEach((btn) =>
      btn.addEventListener("click", () => applyLang(btn.dataset.setLang, true))
    );

    const repoLink = document.getElementById("repoLink");
    if (repoLink) repoLink.href = REPO_URL;

    applyLang(lang, false);   // static text + sections (demos not yet ready)
    if (window.Demos) window.Demos.init(lang);

    setupScrollSpy();
    setupReveal();
    setupMenu();
  });
})();
