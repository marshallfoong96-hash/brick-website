(function () {
  var RECIPIENT = "marshallfoong@bricktpu.com.vn";
  var FORM_ACTION = "https://formsubmit.co/" + encodeURIComponent(RECIPIENT);

  function t(key) {
    if (window.MoldVN && window.MoldVN.i18n) {
      return window.MoldVN.i18n.t(window.MoldVN.i18n.getLang(), key);
    }
    return key;
  }

  function setStatus(type, key) {
    var el = document.getElementById("contact-form-status");
    if (!el) return;
    el.hidden = false;
    el.className = "form-status form-status--" + type;
    el.textContent = t(key);
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function buildSubject(name, topic) {
    return "BRICK Contact — " + topic + " — " + name;
  }

  function prepareForm(form) {
    var next = document.getElementById("contact-next");
    if (next) {
      var base = window.location.href.split("?")[0].split("#")[0];
      next.value = base + "?sent=1";
    }

    var fd = new FormData(form);
    var subject = document.getElementById("contact-subject");
    if (subject) {
      subject.value = buildSubject(
        String(fd.get("name") || "").trim() || "Visitor",
        String(fd.get("topic") || "other")
      );
    }
    var reply = document.getElementById("contact-replyto");
    if (reply) reply.value = String(fd.get("email") || "").trim();
  }

  function showSentFromQuery() {
    try {
      if (new URLSearchParams(window.location.search).get("sent") === "1") {
        setStatus("success", "formSuccess");
      }
    } catch (e) {
      /* ignore */
    }
  }

  function wireForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.setAttribute("action", FORM_ACTION);
    form.setAttribute("method", "POST");

    form.addEventListener("submit", function () {
      prepareForm(form);
      var btn = document.getElementById("contact-submit");
      if (btn) {
        btn.disabled = true;
        btn.textContent = t("formSending");
      }
    });

    showSentFromQuery();
  }

  document.addEventListener("DOMContentLoaded", wireForm);

  document.addEventListener("moldvn:lang", function () {
    var el = document.getElementById("contact-form-status");
    if (el && !el.hidden && el.classList.contains("form-status--success")) {
      el.textContent = t("formSuccess");
    }
    var btn = document.getElementById("contact-submit");
    if (btn && !btn.disabled) btn.textContent = t("formSubmit");
  });
})();
