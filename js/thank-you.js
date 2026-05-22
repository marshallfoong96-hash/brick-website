(function () {
  var HOME = "index.html";
  var SECONDS = 5;

  function tick(remaining) {
    var countEl = document.getElementById("thank-countdown");
    if (countEl) countEl.textContent = String(remaining);
    if (remaining <= 0) {
      window.location.replace(HOME);
      return;
    }
    window.setTimeout(function () {
      tick(remaining - 1);
    }, 1000);
  }

  document.addEventListener("DOMContentLoaded", function () {
    tick(SECONDS);
  });
})();
