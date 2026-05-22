(function () {
  function initHeroCarousel() {
    var slides = document.querySelectorAll(".hero__slide");
    if (!slides.length) return;

    var index = 0;
    var intervalMs = 5500;

    function loadSlideBg(slide) {
      var url = slide.getAttribute("data-bg");
      if (!url || slide.getAttribute("data-bg-loaded") === "1") return;
      slide.style.backgroundImage = "url('" + url + "')";
      slide.setAttribute("data-bg-loaded", "1");
    }

    function show(i) {
      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === i);
      });
      loadSlideBg(slides[i]);
      loadSlideBg(slides[(i + 1) % slides.length]);
    }

    loadSlideBg(slides[0]);
    show(0);

    setInterval(function () {
      index = (index + 1) % slides.length;
      show(index);
    }, intervalMs);
  }

  document.addEventListener("DOMContentLoaded", initHeroCarousel);
})();
