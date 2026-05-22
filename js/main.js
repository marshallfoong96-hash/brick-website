(function () {
  function closeNav() {
    var nav = document.getElementById("site-nav");
    var toggle = document.getElementById("nav-toggle");
    var backdrop = document.getElementById("nav-backdrop");
    var trigger = document.getElementById("svc-trigger");
    var panel = document.getElementById("svc-panel");
    if (nav) nav.classList.remove("nav--open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
    }
    if (backdrop) backdrop.hidden = true;
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    if (panel) panel.classList.remove("nav__sub--open");
    document.body.classList.remove("nav-locked");
  }

  function openNav() {
    var nav = document.getElementById("site-nav");
    var toggle = document.getElementById("nav-toggle");
    var backdrop = document.getElementById("nav-backdrop");
    if (nav) nav.classList.add("nav--open");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.hidden = false;
    document.body.classList.add("nav-locked");
  }

  function wireChrome() {
    var toggle = document.getElementById("nav-toggle");
    var backdrop = document.getElementById("nav-backdrop");
    var trigger = document.getElementById("svc-trigger");
    var panel = document.getElementById("svc-panel");

    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = document.getElementById("site-nav") && document.getElementById("site-nav").classList.contains("nav--open");
        if (open) closeNav();
        else openNav();
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeNav);
    }

    if (trigger && panel) {
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.classList.toggle("nav__sub--open", !expanded);
      });
    }

    document.querySelectorAll("#site-nav a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 960px)").matches) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang-set");
        if (window.MoldVN && window.MoldVN.i18n) {
          window.MoldVN.i18n.setLang(lang);
        }
      });
    });

    var langSelect = document.getElementById("lang-select");
    if (langSelect) {
      langSelect.addEventListener("change", function () {
        if (window.MoldVN && window.MoldVN.i18n) {
          window.MoldVN.i18n.setLang(langSelect.value);
        }
      });
    }
  }

  window.MoldVN = window.MoldVN || {};
  window.MoldVN.initChrome = wireChrome;
})();
