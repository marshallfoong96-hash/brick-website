(function () {
  function syncContactForm() {
    if (!window.MoldVN || !window.MoldVN.i18n) return;
    var lang = window.MoldVN.i18n.getLang();
    var t = window.MoldVN.i18n.t.bind(null, lang);

    var topic = document.getElementById("contact-topic");
    if (topic) {
      var val = topic.value;
      topic.innerHTML =
        '<option value="mold">' + t("topicMold") + "</option>" +
        '<option value="injection">' + t("topicInjection") + "</option>" +
        '<option value="surface">' + t("topicSurface") + "</option>" +
        '<option value="other">' + t("topicOther") + "</option>";
      topic.value = val || "mold";
    }

    var submit = document.getElementById("contact-submit");
    if (submit) submit.textContent = t("formSubmit");
  }

  document.addEventListener("DOMContentLoaded", syncContactForm);
  document.addEventListener("moldvn:lang", syncContactForm);
  window.MoldVN = window.MoldVN || {};
  window.MoldVN.syncContactForm = syncContactForm;
})();
