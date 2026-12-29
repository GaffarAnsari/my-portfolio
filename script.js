document.addEventListener("DOMContentLoaded", function () {
  var mobileMenuBtn = document.getElementById("mobile-menu-btn");
  var navLinks = document.getElementById("nav-links");
  var menuItems = document.querySelectorAll(".nav-links a");
  var yearSpan = document.getElementById("current-year");
  var contactForm = document.getElementById("contact-form");
  var formFeedback = document.getElementById("form-feedback");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", function () {
      if (navLinks.className.indexOf("active") === -1) {
        navLinks.className = navLinks.className + " active";
      } else {
        navLinks.className = navLinks.className.replace(" active", "");
      }
    });
  }

  for (var i = 0; i < menuItems.length; i++) {
    menuItems[i].addEventListener("click", function () {
      if (navLinks) {
        navLinks.className = navLinks.className.replace(" active", "");
      }
    });
  }

  if (yearSpan) {
    var now = new Date();
    yearSpan.textContent = now.getFullYear();
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
      if (event && event.preventDefault) {
        event.preventDefault();
      }
      var nameInput = document.getElementById("name");
      var userName = "";

      if (nameInput && nameInput.value) {
        userName = nameInput.value.replace(/^\s+|\s+$/g, "");
      }

      if (!userName) {
        userName = "there";
      }

      formFeedback.textContent =
        "Thank you, " +
        userName +
        ". This is a front-end demonstration only - no message was saved or sent.";

      contactForm.reset();
    });
  }
});