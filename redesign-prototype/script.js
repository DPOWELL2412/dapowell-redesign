(function () {
  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function storedTheme() {
    try {
      var value = localStorage.getItem("theme");
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function resolvedTheme() {
    return storedTheme() || (media.matches ? "dark" : "light");
  }

  function paintMetas(theme) {
    var color = theme === "dark" ? "#141413" : "#FCFCFB";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.setAttribute("content", color);
    });
  }

  function applyTheme(theme, animate) {
    if (animate) root.classList.add("theme-animate");
    root.setAttribute("data-theme", theme);
    paintMetas(theme);
    if (!button) return;
    button.textContent = theme === "dark" ? "Light" : "Dark";
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  applyTheme(resolvedTheme(), false);

  if (button) {
    button.addEventListener("click", function () {
      var next = resolvedTheme() === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch (error) {}
      applyTheme(next, true);
    });
  }

  media.addEventListener("change", function () {
    if (storedTheme()) return;
    applyTheme(media.matches ? "dark" : "light", true);
  });
})();
