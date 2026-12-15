/* Southside Media — small progressive enhancements, no frameworks. */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    var mq = window.matchMedia("(min-width: 1040px)");
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  // Quote form fallback: until the Formspree ID is filled in, open the visitor's
  // email app with the form details instead of posting to a placeholder URL.
  // TODO owner: once the Formspree form ID replaces FORM_ID_PLACEHOLDER in
  // index.html, the form posts to Formspree normally and this fallback is skipped.
  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      var action = form.getAttribute("action") || "";
      if (action.indexOf("FORM_ID_PLACEHOLDER") === -1) return; // real Formspree ID: submit normally
      e.preventDefault();
      var hp = form.querySelector('[name="_gotcha"]');
      if (hp && hp.value) return; // spam bot
      if (!form.reportValidity()) return;

      // TODO owner: replace hello@example.com with the real business email address.
      var to = "hello@example.com";
      var get = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ""; };
      var business = get("business");
      var subject = "Quote request" + (business ? " from " + business : "") + " (website)";
      var lines = [
        "Name: " + get("name"),
        "Business: " + business,
        "Phone: " + get("phone"),
        "Email: " + get("email"),
        "Town: " + get("town"),
        "Current website: " + get("website"),
        "",
        "Message:",
        get("message")
      ];
      var status = document.getElementById("form-status");
      if (status) status.textContent = "Opening your email app with your request. If nothing opens, please call or email us directly.";
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }
})();
