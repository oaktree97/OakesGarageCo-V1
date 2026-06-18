(function () {
  "use strict";

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav a[data-nav]");
  var contactForm = document.getElementById("contact-form");
  var formSuccess = document.getElementById("form-success");
  var MAX_FILE_SIZE = 10 * 1024 * 1024;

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

  document.querySelectorAll(".site-nav a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  var page = document.body.getAttribute("data-page");
  if (page) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-nav") === page) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  var galleryFilters = document.querySelectorAll(".gallery-filter");
  var galleryItems = document.querySelectorAll(".gallery-item");

  if (galleryFilters.length && galleryItems.length) {
    galleryFilters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-filter");

        galleryFilters.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        galleryItems.forEach(function (item) {
          var itemCat = item.getAttribute("data-category");
          if (category === "all" || itemCat === category) {
            item.classList.remove("is-hidden");
          } else {
            item.classList.add("is-hidden");
          }
        });
      });
    });
  }

  if (contactForm && formSuccess) {
    contactForm.addEventListener("submit", function (e) {
      var hasAction = contactForm.getAttribute("action") &&
        contactForm.getAttribute("action").indexOf("YOUR_") === -1;

      if (!hasAction) {
        e.preventDefault();
      }

      var name = contactForm.querySelector("[name='name']");
      var email = contactForm.querySelector("[name='email']");
      var phone = contactForm.querySelector("[name='phone']");
      var service = contactForm.querySelector("[name='service']");
      var fileInput = contactForm.querySelector("[name='photos']");

      if (!name || !name.value.trim()) {
        e.preventDefault();
        if (name) name.focus();
        return;
      }

      if (!phone || !phone.value.trim()) {
        e.preventDefault();
        if (phone) phone.focus();
        return;
      }

      if (!email || !email.value.trim()) {
        e.preventDefault();
        if (email) email.focus();
        return;
      }

      if (service && !service.value) {
        e.preventDefault();
        service.focus();
        return;
      }

      if (fileInput && fileInput.files.length) {
        for (var i = 0; i < fileInput.files.length; i++) {
          if (fileInput.files[i].size > MAX_FILE_SIZE) {
            e.preventDefault();
            alert("Each photo must be under 10MB.");
            return;
          }
        }
      }

      if (!hasAction) {
        contactForm.reset();
        formSuccess.hidden = false;
        setTimeout(function () {
          formSuccess.hidden = true;
        }, 8000);
      }
    });
  }
})();
