(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var line = document.querySelector(".living-line");
  var replay = document.querySelector(".replay");
  if (!line) return;

  var source = line.querySelector(".living-source");
  var full = (source ? source.textContent : line.textContent).replace(/\s+/g, " ").trim();
  var cursor = document.createElement("span");
  cursor.className = "living-cursor";
  cursor.setAttribute("aria-hidden", "true");

  var timer = 0;
  var glyphs = [];

  function clearTimer() {
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
  }

  function showStatic() {
    clearTimer();
    line.classList.remove("is-playing", "is-blinking", "is-done", "is-ready");
    line.textContent = "";
    var span = document.createElement("span");
    span.className = "living-source";
    span.textContent = full;
    line.appendChild(span);
    if (replay) replay.hidden = true;
  }

  function delayFor(ch, next) {
    if (ch === "." || ch === "," || ch === "?" || ch === ":") return 280;
    if (ch === " ") return 92;
    if (next === " ") return 78;
    return 54 + Math.round(Math.random() * 28);
  }

  function placeCursor(index) {
    var target = index >= 0 ? glyphs[index] : null;
    if (target && target.nextSibling !== cursor) {
      target.after(cursor);
    } else if (!target) {
      line.insertBefore(cursor, line.firstChild);
    }
  }

  function finish() {
    line.classList.remove("is-playing");
    line.classList.add("is-blinking", "is-ready");
    placeCursor(glyphs.length - 1);
    if (replay) replay.hidden = false;
    timer = window.setTimeout(function () {
      line.classList.remove("is-blinking");
      line.classList.add("is-done");
    }, 4200);
  }

  function step(i) {
    if (i >= glyphs.length) {
      finish();
      return;
    }
    glyphs[i].classList.add("is-in");
    placeCursor(i);
    timer = window.setTimeout(function () {
      step(i + 1);
    }, delayFor(glyphs[i].textContent, glyphs[i + 1] && glyphs[i + 1].textContent));
  }

  function play() {
    if (reduce.matches) {
      showStatic();
      return;
    }

    clearTimer();
    var reserved = Math.ceil(line.getBoundingClientRect().height);
    if (reserved) line.style.minHeight = reserved + "px";
    line.classList.remove("is-blinking", "is-done");
    line.classList.add("is-playing", "is-ready");
    line.textContent = "";
    glyphs = [];

    Array.from(full).forEach(function (ch) {
      var span = document.createElement("span");
      span.className = "glyph";
      span.textContent = ch;
      line.appendChild(span);
      glyphs.push(span);
    });

    line.appendChild(cursor);
    placeCursor(-1);
    if (replay) replay.hidden = true;
    timer = window.setTimeout(function () {
      step(0);
    }, 420);
  }

  line.addEventListener("click", function () {
    play();
  });

  if (replay) {
    replay.addEventListener("click", function () {
      play();
    });
  }

  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", function () {
      if (reduce.matches) showStatic();
    });
  }

  play();
})();
