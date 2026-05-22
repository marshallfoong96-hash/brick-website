(function () {
  var RECIPIENT = "marshallfoong@bricktpu.com.vn";
  var CC = "brick@bricktpu.com.vn";
  var SITE_ORIGIN = "https://bricktpu.com.vn";
  var AJAX_ENDPOINT = "https://formsubmit.co/ajax/" + encodeURIComponent(RECIPIENT);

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

  function clearStatus() {
    var el = document.getElementById("contact-form-status");
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
    el.className = "form-status";
  }

  function thankYouUrl() {
    var origin = window.location.origin;
    if (!origin || origin === "null" || origin.indexOf("file:") === 0) {
      origin = SITE_ORIGIN;
    }
    var path = window.location.pathname.replace(/[^/]*$/, "");
    return origin + path + "thank-you.html";
  }

  function canUseAjax() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function buildSubject(name, topic) {
    return "BRICK Contact — " + topic + " — " + name;
  }

  function prepareForm(form) {
    var next = document.getElementById("contact-next");
    if (next) next.value = thankYouUrl();

    var cc = form.querySelector('input[name="_cc"]');
    if (cc) cc.value = CC;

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

  function submitNative(form) {
    prepareForm(form);
    form.submit();
  }

  function submitAjax(form, btn, originalText) {
    prepareForm(form);
    var body = new FormData(form);

    fetch(AJAX_ENDPOINT, {
      method: "POST",
      body: body,
      headers: { Accept: "application/json" },
    })
      .then(function (res) {
        return res.json().then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (result) {
        var data = result.data || {};
        var ok =
          result.ok &&
          (data.success === true || data.success === "true" || data.success === "ok");
        if (!ok) throw new Error(data.message || "submit failed");
        window.location.href = thankYouUrl();
      })
      .catch(function () {
        if (form.getAttribute("data-tried-native") === "1") {
          if (btn) {
            btn.disabled = false;
            btn.textContent = originalText || t("formSubmit");
          }
          setStatus("error", "formError");
          return;
        }
        form.setAttribute("data-tried-native", "1");
        submitNative(form);
      });
  }

  function wireForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    prepareForm(form);

    form.addEventListener("submit", function (e) {
      clearStatus();

      var honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) {
        e.preventDefault();
        return;
      }

      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
        return;
      }

      var btn = document.getElementById("contact-submit");
      var originalText = btn ? btn.textContent : "";

      if (btn) {
        btn.disabled = true;
        btn.textContent = t("formSending");
      }

      if (!canUseAjax()) {
        return;
      }

      e.preventDefault();
      submitAjax(form, btn, originalText);
    });
  }

  document.addEventListener("DOMContentLoaded", wireForm);

  document.addEventListener("moldvn:lang", function () {
    var btn = document.getElementById("contact-submit");
    if (btn && !btn.disabled) btn.textContent = t("formSubmit");
  });
})();
