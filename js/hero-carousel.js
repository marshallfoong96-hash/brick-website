(function () {
  function initHeroCarousel() {
    var slides = document.querySelectorAll(".hero__slide");
    if (!slides.length) return;

    var index = 0;
    var intervalMs = 5500;

    function show(i) {
      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === i);
      });
    }

    show(0);
    setInterval(function () {
      index = (index + 1) % slides.length;
      show(index);
    }, intervalMs);
  }

  document.addEventListener("DOMContentLoaded", initHeroCarousel);
})();
