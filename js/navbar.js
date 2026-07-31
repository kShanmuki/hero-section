(function () {
  "use strict";

  var navbar = document.getElementById("navbar");
  var hamburger = document.getElementById("navbarHamburger");
  var drawer = document.getElementById("navbarDrawer");
  var overlay = document.getElementById("navbarOverlay");
  var hasDropdown = document.querySelectorAll(".has-dropdown");

  /* ---- Reparent navbar under <body> to escape WPBakery/theme transforms ---- */
  if (navbar && navbar.parentNode !== document.body) {
    document.body.insertBefore(navbar, document.body.firstChild);
  }

  /* ---- Scroll shadow ---- */
  function onScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Dropdown toggle (desktop) ---- */
  function closeAllDropdowns(except) {
    hasDropdown.forEach(function (item) {
      if (item === except) return;
      item.classList.remove("open");
      var btn = item.querySelector(".nav-link");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function toggleDropdown(item) {
    var isOpen = item.classList.contains("open");
    closeAllDropdowns(item);
    if (!isOpen) {
      item.classList.add("open");
      var btn = item.querySelector(".nav-link");
      if (btn) btn.setAttribute("aria-expanded", "true");
    }
  }

  hasDropdown.forEach(function (item) {
    var trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (window.innerWidth <= 768) return;
      toggleDropdown(item);
    });

    trigger.addEventListener("mouseenter", function () {
      if (window.innerWidth <= 768) return;
      closeAllDropdowns(item);
      item.classList.add("open");
      var btn = item.querySelector(".nav-link");
      if (btn) btn.setAttribute("aria-expanded", "true");
    });

    item.addEventListener("mouseleave", function () {
      if (window.innerWidth <= 768) return;
      item.classList.remove("open");
      var btn = item.querySelector(".nav-link");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) {
      closeAllDropdowns(null);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns(null);
      if (drawer && drawer.classList.contains("open")) {
        closeDrawer();
      }
    }
  });

  /* ---- Mobile drawer ---- */
  function openDrawer() {
    drawer.classList.add("open");
    overlay.classList.add("open");
    hamburger.classList.add("open");
    hamburger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    closeAllDropdowns(null);
  }

  if (hamburger) {
    hamburger.addEventListener("click", function () {
      if (drawer.classList.contains("open")) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeDrawer);
  }

  if (window.innerWidth <= 768) {
    hasDropdown.forEach(function (item) {
      var trigger = item.querySelector(".nav-link");
      if (!trigger) return;
      trigger.addEventListener("click", function (e) {
        if (window.innerWidth > 768) return;
        e.preventDefault();
        item.classList.toggle("open");
        var expanded = item.classList.contains("open") ? "true" : "false";
        trigger.setAttribute("aria-expanded", expanded);
      });
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && drawer && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

})();