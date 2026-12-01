/**
 * sentioLogic contact form: topic pre-select, per-field validation, reCAPTCHA v3 token,
 * AJAX POST to Formspree and the "message sent" panel.
 */
(function () {
  "use strict";

  const form = document.querySelector(".contact-form");
  if (!form) return;

  /* ---- reCAPTCHA v3: loaded on first interaction with the form, not on page load ---- */
  const SITE_KEY = form.dataset.sitekey;
  let recaptcha = null;
  function loadRecaptcha() {
    if (!recaptcha) {
      recaptcha = new Promise(function (resolve, reject) {
        const s = document.createElement("script");
        s.src = "https://www.google.com/recaptcha/api.js?render=" + encodeURIComponent(SITE_KEY);
        s.async = true;
        s.onload = function () {
          grecaptcha.ready(resolve);
        };
        s.onerror = function () {
          s.remove();
          recaptcha = null; // allow a retry on the next submit
          reject(new Error("reCAPTCHA failed to load"));
        };
        document.head.appendChild(s);
      });
    }
    return recaptcha;
  }
  form.addEventListener("focusin", loadRecaptcha, { once: true });
  form.addEventListener("pointerdown", loadRecaptcha, { once: true });

  const sent = document.querySelector(".sent");
  const status = form.querySelector(".form-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const submitLabel = submitBtn.textContent;
  const fields = {
    name: form.querySelector("#name"),
    email: form.querySelector("#email"),
    company: form.querySelector("#company"),
    message: form.querySelector("#message"),
  };

  /* ---- Topic: ?topic=pos-demo pre-selects the demo; each topic has its own prompts ---- */
  const COPY = {
    "Project enquiry": {
      message: "What are you building, who is it for, and where do things stand today?",
      company: "Company name",
      thanks: "We’ll read through your project and set up a first conversation.",
    },
    "Sentio POS demo": {
      message: "Your business type, number of outlets, dine-in / takeaway / delivery, and what you’d like to see.",
      company: "Restaurant or group name",
      thanks: "We’ll be in touch to arrange your Sentio POS demo.",
    },
    "General question": {
      message: "How can we help?",
      company: "Company name",
      thanks: "We’ve got your question.",
    },
  };
  const topicInputs = form.querySelectorAll('input[name="topic"]');
  const currentTopic = () => form.querySelector('input[name="topic"]:checked').value;

  function syncTopic() {
    const copy = COPY[currentTopic()];
    fields.message.placeholder = copy.message;
    fields.company.placeholder = copy.company;
  }

  if (new URLSearchParams(window.location.search).get("topic") === "pos-demo") {
    form.querySelector("#topic-demo").checked = true;
  }
  syncTopic();
  topicInputs.forEach((i) => i.addEventListener("change", syncTopic));

  /* ---- Validation: errors show after the first submit attempt, then update as you type ---- */
  let tried = false;
  const rules = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message: (v) => v.trim().length >= 10,
  };

  function validate() {
    let firstBad = null;
    Object.keys(rules).forEach((k) => {
      const ok = rules[k](fields[k].value);
      fields[k].setAttribute("aria-invalid", ok ? "false" : "true");
      form.querySelector("#" + k + "-err").hidden = ok;
      if (!ok && !firstBad) firstBad = fields[k];
    });
    return firstBad;
  }

  Object.keys(rules).forEach((k) => fields[k].addEventListener("input", () => tried && validate()));

  function showStatus(message) {
    status.textContent = message;
    status.classList.add("visible");
  }
  function hideStatus() {
    status.textContent = "";
    status.classList.remove("visible");
  }
  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.textContent = loading ? "Sending…" : submitLabel;
  }

  function showSent() {
    const first = fields.name.value.trim().split(/\s+/)[0] || "there";
    sent.querySelector("[data-first-name]").textContent = first;
    sent.querySelector("[data-thanks]").textContent = COPY[currentTopic()].thanks;
    sent.querySelector("[data-email]").textContent = fields.email.value.trim();
    form.hidden = true;
    sent.hidden = false;
    sent.focus();
  }

  sent.querySelector("[data-reset]").addEventListener("click", () => {
    const topic = currentTopic();
    form.reset();
    form.querySelector('input[name="topic"][value="' + topic + '"]').checked = true;
    syncTopic();
    tried = false;
    Object.keys(rules).forEach((k) => {
      fields[k].setAttribute("aria-invalid", "false");
      form.querySelector("#" + k + "-err").hidden = true;
    });
    sent.hidden = true;
    form.hidden = false;
    fields.name.focus();
  });

  /* ---- Submit ---- */
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hideStatus();
    tried = true;

    const bad = validate();
    if (bad) {
      bad.focus();
      return;
    }

    setLoading(true);

    loadRecaptcha()
      .then(function () {
        // grecaptcha returns its own thenable; wrap it so it behaves as a native Promise
        return Promise.resolve(grecaptcha.execute(SITE_KEY, { action: "contact" }));
      })
      .then(
        function (token) {
          form.querySelector("#recaptchaResponse").value = token;
          return fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" },
          })
            .then(function (response) {
              if (response.ok) {
                showSent();
                return;
              }
              return response.json().then(function (json) {
                showStatus(
                  json.errors
                    ? json.errors.map((err) => err.message).join(", ")
                    : "Something went wrong. Please try again."
                );
              });
            })
            .catch(function () {
              showStatus("Network error. Please check your connection and try again.");
            });
        },
        function () {
          showStatus("Spam protection check failed. Please check your connection and try again.");
        }
      )
      .finally(function () {
        setLoading(false);
      });
  });
})();
