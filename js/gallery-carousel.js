(function () {
  function loadSlideImage(slide) {
    var img = slide.querySelector("img");
    if (!img) return;
    var src = img.getAttribute("data-src") || img.getAttribute("src");
    if (!src || img.getAttribute("data-loaded") === "1") return;
    img.src = src;
    img.setAttribute("data-loaded", "1");
    img.removeAttribute("data-src");
  }

  function initGalleryCarousel(root) {
    var slides = root.querySelectorAll(".gallery-carousel__slide");
    if (slides.length < 2) {
      if (slides[0]) loadSlideImage(slides[0]);
      return;
    }

    var dots = root.querySelectorAll(".gallery-carousel__dot");
    var prevBtn = root.querySelector(".gallery-carousel__btn--prev");
    var nextBtn = root.querySelector(".gallery-carousel__btn--next");
    var index = 0;
    var intervalMs = parseInt(root.getAttribute("data-interval") || "5000", 10);
    var timer;

    slides.forEach(function (slide, n) {
      var img = slide.querySelector("img");
      if (!img) return;
      var src = img.getAttribute("src");
      if (!src) return;
      if (n === 0) {
        img.loading = "eager";
        img.setAttribute("data-loaded", "1");
      } else {
        img.removeAttribute("src");
        img.setAttribute("data-src", src);
        img.loading = "lazy";
      }
    });

    function preloadAround(i) {
      loadSlideImage(slides[i]);
      loadSlideImage(slides[(i + 1) % slides.length]);
    }

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (slide, n) {
        slide.classList.toggle("is-active", n === index);
      });
      dots.forEach(function (dot, n) {
        dot.classList.toggle("is-active", n === index);
        dot.setAttribute("aria-selected", n === index ? "true" : "false");
      });
      preloadAround(index);
    }

    function next() {
      show(index + 1);
    }

    function prev() {
      show(index - 1);
    }

    function start() {
      stop();
      timer = setInterval(next, intervalMs);
    }

    function stop() {
      if (timer) clearInterval(timer);
    }

    dots.forEach(function (dot, n) {
      dot.addEventListener("click", function () {
        show(n);
        start();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        prev();
        start();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        next();
        start();
      });
    }

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);

    root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
        start();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
        start();
      }
    });

    show(0);
    start();
  }

  function initAll() {
    document.querySelectorAll("[data-gallery-carousel]").forEach(initGalleryCarousel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  window.MoldVN = window.MoldVN || {};
  window.MoldVN.initGalleryCarousels = initAll;
})();
