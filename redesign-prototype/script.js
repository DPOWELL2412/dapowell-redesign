(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var toggle = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("site-menu");
  if (!toggle || !drawer || typeof drawer.showModal !== "function") {
    return;
  }

  var closeBtn = drawer.querySelector(".menu-close");
  var desktop = window.matchMedia("(min-width: 960px)");

  function setExpanded(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function openMenu() {
    if (desktop.matches) return;
    toggle.hidden = false;
    drawer.showModal();
    setExpanded(true);
    if (closeBtn) closeBtn.focus();
  }

  function closeMenu() {
    if (drawer.open) drawer.close();
  }

  toggle.hidden = false;

  toggle.addEventListener("click", function () {
    if (drawer.open) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  drawer.addEventListener("close", function () {
    setExpanded(false);
  });

  drawer.addEventListener("cancel", function () {
    setExpanded(false);
  });

  drawer.addEventListener("click", function (event) {
    if (event.target === drawer) closeMenu();
  });

  drawer.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  function syncForViewport() {
    if (desktop.matches) {
      closeMenu();
      toggle.hidden = true;
    } else {
      toggle.hidden = false;
    }
  }

  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", syncForViewport);
  } else if (typeof desktop.addListener === "function") {
    desktop.addListener(syncForViewport);
  }

  syncForViewport();
})();
