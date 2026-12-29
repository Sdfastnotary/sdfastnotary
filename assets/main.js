/* SD Fast Notary — site script (no third-party dependencies) */
(function () {
  "use strict";

  // Booking requests POST to FORM_ENDPOINT if set, otherwise to the form's `action` attribute.
  // While empty or still using a placeholder (e.g. YOUR_FORM_ID), the form opens a pre-filled text message instead.
  var FORM_ENDPOINT = "";
  var PHONE = "+18588591779";

  document.documentElement.classList.remove("no-js");

  // External <use href="assets/icons.svg#..."> is blocked by browser CORS over file://.
  // Inject the sprite inline on file:// so local previews render all button/UI icons.
  if (location.protocol === "file:" && document.body && !document.getElementById("sd-inline-icons")) {
    var wrap = document.createElement("div");
    wrap.id = "sd-inline-icons";
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    wrap.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg">' +
      '<symbol id="phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></symbol>' +
      '<symbol id="sms" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></symbol>' +
      '<symbol id="calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/></symbol>' +
      '<symbol id="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12.5l2.7 2.7L16 10"/></symbol>' +
      '<symbol id="car" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M3 17v-5l2-5h14l2 5v5M3 12h18"/></symbol>' +
      '<symbol id="home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></symbol>' +
      '<symbol id="globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></symbol>' +
      '<symbol id="file" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></symbol>' +
      '<symbol id="shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></symbol>' +
      '<symbol id="clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
      '<symbol id="pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></symbol>' +
      '<symbol id="bolt" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9z"/></symbol>' +
      '<symbol id="hospital" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M12 7v6M9 10h6M10 21v-4h4v4"/></symbol>' +
      '<symbol id="building" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/></symbol>' +
      '<symbol id="users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></symbol>' +
      '<symbol id="pen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></symbol>' +
      '<symbol id="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>' +
      '<symbol id="menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>' +
      '<symbol id="logo" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0b1f3a"/><circle cx="32" cy="32" r="24" fill="none" stroke="#f5a524" stroke-width="2.5" stroke-dasharray="3 3"/><path d="M35 12L21 35h10l-3 17 15-24H33z" fill="#f5a524"/></symbol>' +
      '</svg>';
    document.body.insertBefore(wrap, document.body.firstChild);
    document.querySelectorAll("use").forEach(function (u) {
      var h = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
      var idx = h.indexOf("assets/icons.svg#");
      if (idx !== -1) u.setAttribute("href", h.slice(idx + "assets/icons.svg".length));
    });
  }

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -60px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Price estimators ($15 per notarized signature, California maximum)
  var FEE = 15;
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  document.querySelectorAll("[data-estimator]").forEach(function (box) {
    var svc = box.querySelector("[data-est='service']");
    var signers = box.querySelector("[data-est='signers']");
    var sigs = box.querySelector("[data-est='sigs']");
    if (!svc || !signers || !sigs) return;
    var out = {};
    box.querySelectorAll("[data-est-out]").forEach(function (el) { out[el.getAttribute("data-est-out")] = el; });

    function val(el) {
      var v = parseInt(el.value, 10);
      if (isNaN(v) || v < 1) v = 1;
      if (v > 50) v = 50;
      return v;
    }
    function update() {
      var s = val(signers), g = val(sigs), count = s * g, total = count * FEE, type = svc.value;
      var detail = s + (s === 1 ? " signer" : " signers") + " × " + g + (g === 1 ? " signature" : " signatures") +
        " × $" + FEE + " = " + count + (count === 1 ? " notarized signature" : " notarized signatures");
      var notes = {
        mobile: "+ travel fee, quoted upfront before you book",
        nontravel: "No travel fee when no travel is needed. Call to arrange.",
        apostille: "+ California Secretary of State fee and our apostille service fee, quoted upfront",
        hospital: "+ travel fee for the facility visit, quoted upfront",
        loan: "Loan signings are one flat rate per package, usually paid by title or escrow. Call for a quote."
      };
      if (type === "loan") {
        if (out.label) out.label.textContent = "Loan signing package";
        if (out.total) out.total.textContent = "Flat rate";
        if (out.detail) out.detail.textContent = "One price for the whole package, including printing on request";
      } else {
        if (out.label) out.label.textContent = "Estimated notary fees";
        if (out.total) out.total.textContent = money(total);
        if (out.detail) out.detail.textContent = detail;
      }
      if (out.note) out.note.textContent = notes[type] || notes.mobile;
    }
    box.querySelectorAll("[data-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var input = box.querySelector("[data-est='" + btn.getAttribute("data-for") + "']");
        if (!input) return;
        input.value = Math.min(50, Math.max(1, val(input) + parseInt(btn.getAttribute("data-step"), 10)));
        update();
      });
    });
    [svc, signers, sigs].forEach(function (el) {
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });
    signers.addEventListener("blur", function () { signers.value = val(signers); });
    sigs.addEventListener("blur", function () { sigs.value = val(sigs); });
    update();
  });

  // Booking forms
  function clean(v) { return String(v || "").replace(/[<>]/g, "").trim().slice(0, 500); }

  document.querySelectorAll("form.booking-form").forEach(function (form) {
    var status = form.querySelector(".form-status");
    var isSubmitting = false;
    var nameEl = form.elements["name"];
    var phoneEl = form.elements["phone"];

    if (nameEl) {
      nameEl.addEventListener("input", function () { nameEl.setCustomValidity(""); });
    }
    if (phoneEl) {
      phoneEl.addEventListener("input", function () { phoneEl.setCustomValidity(""); });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;
      if (status) { status.textContent = ""; status.className = "form-status"; }

      // Honeypot: bots fill hidden fields, people don't
      var hp = form.querySelector("input[name='company_website']");
      if (hp && hp.value) return;

      if (nameEl) {
        nameEl.setCustomValidity(clean(nameEl.value) ? "" : "Please enter your name.");
      }
      if (phoneEl) {
        var digits = clean(phoneEl.value).replace(/\D/g, "");
        phoneEl.setCustomValidity(digits.length >= 10 && digits.length <= 15 ? "" : "Please enter a valid 10-digit phone number.");
      }

      if (!form.checkValidity()) { form.reportValidity(); return; }

      var data = {
        name: clean(nameEl && nameEl.value),
        phone: clean(phoneEl && phoneEl.value),
        service: clean(form.elements["service"] && form.elements["service"].value),
        location: clean(form.elements["location"] && form.elements["location"].value),
        when: clean(form.elements["when"] && form.elements["when"].value),
        notes: clean(form.elements["notes"] && form.elements["notes"].value)
      };

      var endpoint = FORM_ENDPOINT || (form.getAttribute("action") || "").trim();
      var isPlaceholder = /YOUR_FORM_ID|REPLACE_WITH_/i.test(endpoint);
      if (endpoint && !isPlaceholder && (/^https:\/\//i.test(endpoint) || endpoint.charAt(0) === "/")) {
        isSubmitting = true;
        var btn = form.querySelector("button[type='submit']");
        if (btn) btn.disabled = true;
        form.setAttribute("aria-busy", "true");
        if (status) { status.textContent = "Sending your request\u2026"; }

        var controller = typeof AbortController === "function" ? new AbortController() : null;
        var timer = controller ? setTimeout(function () { controller.abort(); }, 15000) : null;

        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data),
          signal: controller ? controller.signal : undefined
        }).then(function (r) {
          if (!r.ok) throw new Error("request failed");
          form.reset();
          if (status) { status.textContent = "Thanks! We'll call or text you shortly to confirm."; status.classList.add("ok"); }
        }).catch(function () {
          if (status) { status.textContent = "Sorry, that didn't go through. Please call or text (858) 859-1779."; status.classList.add("err"); }
        }).finally(function () {
          if (timer) clearTimeout(timer);
          isSubmitting = false;
          form.removeAttribute("aria-busy");
          if (btn) btn.disabled = false;
        });
        return;
      }

      var body = "Hi SD Fast Notary! I'd like to book: " + data.service +
        ". Name: " + data.name + ". Phone: " + data.phone +
        (data.location ? ". Location: " + data.location : "") +
        (data.when ? ". When: " + data.when : "") +
        (data.notes ? ". Notes: " + data.notes : "");
      if (status) {
        status.textContent = "Opening your messages app. If nothing happens, call or text (858) 859-1779.";
        status.classList.add("ok");
      }
      var sep = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) ? "&" : "?";
      window.location.href = "sms:" + PHONE + sep + "body=" + encodeURIComponent(body);
    });
  });
})();
