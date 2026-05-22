(function () {
  /** Brand list from company deck + uploaded files in /images/ */
  var CUSTOMERS = [
    { name: "adidas", file: "adidas.png" },
    { name: "ASICS", file: "asics.png" },
    { name: "Caravan", file: "caravan.jpg" },
    { name: "CCM", file: "ccm.jpg" },
    { name: "Danner", file: "danner.jpg" },
    { name: "IDA", file: "ida.png", logoBoost: "xl" },
    { name: "Mizuno", file: "mizuno.jpg" },
    { name: "New Balance", file: "newbalance.png" },
    { name: "Reebok", file: "reebok.jpg" },
    { name: "Solid Gear", file: "solidgear.jpg", logoBoost: "md" },
    { name: "TravisMathew", file: "TM.png", logoBoost: "lg" },
    { name: "Under Armour", file: "UA.png" },
  ];

  function imgSrc(base, file) {
    return base + "images/" + file;
  }

  function renderCustomers(base, gridId) {
    var grid = document.getElementById(gridId || "customers-grid");
    if (!grid) return;

    grid.innerHTML = CUSTOMERS.map(function (c) {
      if (!c.file) {
        return (
          '<li class="customer-card customer-card--text">' +
          '<div class="customer-card__inner">' +
          '<span class="customer-card__name">' +
          c.name +
          "</span>" +
          "</div>" +
          "</li>"
        );
      }

      var boostClass = c.logoBoost ? " customer-card__logo--boost-" + c.logoBoost : "";

      return (
        '<li class="customer-card">' +
        '<div class="customer-card__inner">' +
        '<div class="customer-card__logo-wrap">' +
        '<img class="customer-card__logo' +
        boostClass +
        '" src="' +
        imgSrc(base, c.file) +
        '" alt="' +
        c.name +
        ' logo" width="160" height="64" loading="lazy" decoding="async" onerror="this.hidden=true;this.closest(\'.customer-card__inner\').classList.add(\'customer-card--text\');" />' +
        "</div>" +
        '<span class="customer-card__name" aria-hidden="true">' +
        c.name +
        "</span>" +
        "</div>" +
        "</li>"
      );
    }).join("");
  }

  window.MoldVN = window.MoldVN || {};
  window.MoldVN.renderCustomers = renderCustomers;
})();
