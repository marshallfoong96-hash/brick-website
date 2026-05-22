(function () {
  var RECIPIENT = "marshallfoong@bricktpu.com.vn";
  var FORM_ACTION = "https://formsubmit.co/" + encodeURIComponent(RECIPIENT);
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
    if (type === "error") el.setAttribute("data-error-key", key);
    else el.removeAttribute("data-error-key");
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

  function canUseAjax() {
    return window.location.protocol === "http:" || window.location.protocol === "https:";
  }

  function buildSubject(name, topic) {
    return "BRICK Contact — " + topic + " — " + name;
  }

  function setHiddenFields(form) {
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

  function submitAjax(form, btn, originalText) {
    setHiddenFields(form);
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
        if (!ok) {
          throw new Error(data.message || "submit failed");
        }
        form.reset();
        var topicSelect = document.getElementById("contact-topic");
        if (topicSelect) topicSelect.value = "mold";
        if (window.MoldVN.syncContactForm) window.MoldVN.syncContactForm();
        setStatus("success", "formSuccess");
        if (window.history && window.history.replaceState) {
          var url = new URL(window.location.href);
          url.searchParams.set("sent", "1");
          window.history.replaceState({}, "", url);
        }
      })
      .catch(function () {
        setStatus("error", "formError");
      })
      .finally(function () {
        if (btn) {
          btn.disabled = false;
          btn.textContent = originalText || t("formSubmit");
        }
      });
  }

  function showSentFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("sent") === "1") setStatus("success", "formSuccess");
    } catch (e) {
      /* ignore */
    }
  }

  function wireForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.setAttribute("action", FORM_ACTION);
    form.setAttribute("method", "POST");

    form.addEventListener("submit", function (e) {
      clearStatus();

      var honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) {
        e.preventDefault();
        return;
      }

      if (!form.checkValidity()) return;

      setHiddenFields(form);

      if (!canUseAjax()) {
        e.preventDefault();
        setStatus("error", "formNeedServer");
        return;
      }

      e.preventDefault();

      var btn = document.getElementById("contact-submit");
      var originalText = btn ? btn.textContent : "";
      if (btn) {
        btn.disabled = true;
        btn.textContent = t("formSending");
      }

      submitAjax(form, btn, originalText);
    });

    showSentFromQuery();
  }

  document.addEventListener("DOMContentLoaded", wireForm);

  document.addEventListener("moldvn:lang", function () {
    var el = document.getElementById("contact-form-status");
    if (el && !el.hidden) {
      if (el.classList.contains("form-status--success")) el.textContent = t("formSuccess");
      if (el.classList.contains("form-status--error")) {
        var key = el.getAttribute("data-error-key") || "formError";
        el.textContent = t(key);
      }
    }
    var btn = document.getElementById("contact-submit");
    if (btn && !btn.disabled) btn.textContent = t("formSubmit");
  });
})();
