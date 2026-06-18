(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a");
  var contactForm = document.getElementById("contact-form");
  var formSuccess = document.getElementById("form-success");

  function closeNav() {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    siteNav.classList.remove("is-open");
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = contactForm.querySelector("#name");
      var email = contactForm.querySelector("#email");
      var service = contactForm.querySelector("#service");

      if (!name.value.trim() || !email.value.trim() || !service.value) {
        if (!name.value.trim()) name.focus();
        else if (!email.value.trim()) email.focus();
        else service.focus();
        return;
      }

      contactForm.reset();
      formSuccess.hidden = false;

      setTimeout(function () {
        formSuccess.hidden = true;
      }, 8000);
    });
  }
})();
