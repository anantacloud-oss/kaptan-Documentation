(function () {
  "use strict";

  function initializeDeveloperHeader() {
    const dropdown = document.querySelector(
      "#ac-developer-nav .ac-dropdown"
    );

    if (!dropdown) return;

    // Close dropdown when clicking outside
    document.addEventListener("click", function (event) {
      if (!dropdown.contains(event.target)) {
        dropdown.removeAttribute("open");
      }
    });

    // Close dropdown with Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        dropdown.removeAttribute("open");
      }
    });

    // Close after selecting a working product link
    dropdown.querySelectorAll("a.ac-dropdown-item").forEach(function (link) {
      link.addEventListener("click", function () {
        dropdown.removeAttribute("open");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initializeDeveloperHeader
    );
  } else {
    initializeDeveloperHeader();
  }
})();
