(function () {
  /**
   * @param {object} opts
   * @param {string} opts.active - home | about | customers | mold | injection | surface | heel | sustainability | contact | blog | privacy | compliance | sitenotice
   * @param {string} [opts.base=''] - '' from site root, '../' from /services/
   */
  function mountShell(opts) {
    var active = opts.active || "home";
    var base = opts.base || "";
    var headerEl = document.getElementById("site-header");
    var footerEl = document.getElementById("site-footer");
    if (!headerEl || !footerEl) return;

    function cur(id) {
      return active === id ? ' class="nav__link nav__link--current" aria-current="page"' : ' class="nav__link"';
    }

    headerEl.innerHTML =
      '<a href="#main" class="skip-link" data-i18n="skipMain"></a>' +
      '<div class="topbar">' +
      '<div class="container topbar__inner">' +
      '<span class="topbar__tag" data-i18n="tagline"></span>' +
      '<div class="lang">' +
      '<label class="lang__label" for="lang-select"><span data-i18n="langLabel"></span></label>' +
      '<select class="lang__select" id="lang-select" data-lang-select aria-label="Language">' +
      '<option value="en">English</option>' +
      '<option value="vi">Tiếng Việt</option>' +
      '<option value="zh-CN">简体中文</option>' +
      '<option value="zh-TW">繁體中文</option>' +
      '<option value="ja">日本語</option>' +
      '<option value="ko">한국어</option>' +
      '<option value="es">Español</option>' +
      '<option value="hi">हिन्दी</option>' +
      '<option value="ar">العربية</option>' +
      "</select></div>" +
      "</div>" +
      "</div>" +
      '<header class="header">' +
      '<div class="container header__inner">' +
      '<a class="logo" href="' +
      base +
      'index.html" aria-label="BRICK home">' +
      '<span class="logo__mark-wrap">' +
      '<img class="logo__mark" src="' +
      base +
      'images/brick-logo-mark.png" alt="" width="76" height="66" decoding="async" />' +
      "</span>" +
      '<span class="logo__word" data-i18n="brandShort"></span>' +
      "</a>" +
      '<button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="site-nav" data-i18n-aria="navMenu">' +
      '<span class="nav-toggle__bar"></span><span class="nav-toggle__bar"></span><span class="nav-toggle__bar"></span>' +
      "</button>" +
      "</div>" +
      "</header>" +
      '<div class="nav-backdrop" id="nav-backdrop" hidden></div>' +
      '<nav class="nav" id="site-nav" aria-label="Primary">' +
      "<ul class=\"nav__list\">" +
      "<li><a" +
      cur("home") +
      ' href="' +
      base +
      'index.html"><span data-i18n="navHome"></span></a></li>' +
      "<li><a" +
      cur("about") +
      ' href="' +
      base +
      'about.html"><span data-i18n="navAbout"></span></a></li>' +
      "<li><a" +
      cur("customers") +
      ' href="' +
      base +
      'customers.html"><span data-i18n="navCustomers"></span></a></li>' +
      '<li class="nav__item--has-sub">' +
      '<button type="button" class="nav__trigger" id="svc-trigger" aria-expanded="false" aria-controls="svc-panel">' +
      '<span data-i18n="navServices"></span></button>' +
      '<ul class="nav__sub nav__sub--rich" id="svc-panel">' +
      '<li class="nav__sub-preview">' +
      "<a" +
      cur("mold") +
      ' href="' +
      base +
      'services/mold.html" class="nav__svc-card">' +
      '<span class="nav__svc-card__media"><img src="' +
      base +
      'images/moldshop1.jpg" alt="" width="280" height="160" loading="lazy" decoding="async" /></span>' +
      '<span class="nav__svc-card__body"><span class="nav__svc-card__title" data-i18n="navMold"></span>' +
      '<span class="nav__svc-card__note" data-i18n="navMoldPreview"></span></span></a></li>' +
      '<li class="nav__sub-preview">' +
      "<a" +
      cur("injection") +
      ' href="' +
      base +
      'services/injection.html" class="nav__svc-card">' +
      '<span class="nav__svc-card__media"><img src="' +
      base +
      'images/injection-floor.jpg" alt="" width="280" height="160" loading="lazy" decoding="async" /></span>' +
      '<span class="nav__svc-card__body"><span class="nav__svc-card__title" data-i18n="navInjection"></span>' +
      '<span class="nav__svc-card__note nav__svc-card__note--stat" data-i18n="navInjectionPreview"></span></span></a></li>' +
      '<li class="nav__sub-preview">' +
      "<a" +
      cur("surface") +
      ' href="' +
      base +
      'services/surface-treatment.html" class="nav__svc-card">' +
      '<span class="nav__svc-card__media"><img src="' +
      base +
      'images/surface-finishing.jpg" alt="" width="280" height="160" loading="lazy" decoding="async" /></span>' +
      '<span class="nav__svc-card__body"><span class="nav__svc-card__title" data-i18n="navSurface"></span>' +
      '<span class="nav__svc-card__note" data-i18n="navSurfacePreview"></span></span></a></li>' +
      "</ul>" +
      "</li>" +
      "<li><a" +
      cur("sustainability") +
      ' href="' +
      base +
      'sustainability.html"><span data-i18n="navSustain"></span></a></li>' +
      "<li><a" +
      cur("contact") +
      ' href="' +
      base +
      'contact.html"><span data-i18n="navContact"></span></a></li>' +
      "<li><a" +
      cur("blog") +
      ' href="' +
      base +
      'blog.html"><span data-i18n="navBlog"></span></a></li>' +
      "</ul>" +
      "</nav>";

    footerEl.innerHTML =
      '<footer class="footer">' +
      '<div class="container footer__grid">' +
      '<div><p class="footer__brand" data-i18n="brand"></p><p class="footer__muted" data-i18n="footerMuted"></p></div>' +
      '<div><p class="footer__title" data-i18n="footerExplore"></p><ul class="footer__links">' +
      '<li><a href="' +
      base +
      'about.html" data-i18n="footerAbout"></a></li>' +
      '<li><a href="' +
      base +
      'customers.html" data-i18n="navCustomers"></a></li>' +
      '<li><a href="' +
      base +
      'contact.html" data-i18n="footerContact"></a></li>' +
      '<li><a href="' +
      base +
      'blog.html" data-i18n="navBlog"></a></li>' +
      "</ul></div>" +
      '<div><p class="footer__title" data-i18n="footerServices"></p><ul class="footer__links">' +
      '<li><a href="' +
      base +
      'services/mold.html" data-i18n="navMold"></a></li>' +
      '<li><a href="' +
      base +
      'services/injection.html" data-i18n="navInjection"></a></li>' +
      '<li><a href="' +
      base +
      'services/surface-treatment.html" data-i18n="navSurface"></a></li>' +
      '<li><a href="' +
      base +
      'services/lab.html" data-i18n="homeC4Title"></a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="container footer__bottom">' +
      '<p class="footer__copyline"><span data-i18n="brand"></span> · © ' +
      new Date().getFullYear() +
      ' <span data-i18n="footerRights"></span></p>' +
      '<nav class="footer__legal-nav" aria-label="Legal">' +
      '<a href="' +
      base +
      'privacy.html" data-i18n="footerPrivacy"></a>' +
      '<span class="footer__legal-sep" aria-hidden="true">|</span>' +
      '<a href="' +
      base +
      'compliance.html" data-i18n="footerCompliance"></a>' +
      '<span class="footer__legal-sep" aria-hidden="true">|</span>' +
      '<a href="' +
      base +
      'site-notice.html" data-i18n="footerSite"></a>' +
      "</nav>" +
      "</div>" +
      "</footer>";

    if (window.MoldVN && window.MoldVN.i18n) {
      window.MoldVN.i18n.setLang(window.MoldVN.i18n.getLang());
    }
    if (window.MoldVN && window.MoldVN.initChrome) {
      window.MoldVN.initChrome();
    }
  }

  function syncLangButtons() {
    var lang = (window.MoldVN && window.MoldVN.i18n && window.MoldVN.i18n.getLang()) || "en";
    var sel = document.getElementById("lang-select");
    if (sel && sel.value !== lang) sel.value = lang;
  }

  window.MoldVN = window.MoldVN || {};
  window.MoldVN.mountShell = mountShell;
  window.MoldVN.syncLangButtons = syncLangButtons;
})();
