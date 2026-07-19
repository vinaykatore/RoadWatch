/* ============================================================
   flow.js — Clickable prototype engine for RoadWatch mockups
   - Adds a "Play prototype" mode that shows one screen at a time
   - Buttons with data-goto navigate; clicking a screen advances
   - data-goto values:
       "num:5"  -> jump to screen whose .screen-num text is "5"
       "next"   -> next screen in flow order
       "prev"   -> previous screen
       "first"  -> first screen
   ============================================================ */
(function () {
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen-wrap"));
  if (!screens.length) return;

  var byNum = {};
  screens.forEach(function (s, i) {
    var numEl = s.querySelector(".screen-num");
    var num = numEl ? numEl.textContent.trim() : String(i + 1);
    s.dataset.num = num;
    s.dataset.idx = i;
    byNum[num] = s;
  });

  var idx = 0;

  // ---- Build control bar ----
  var bar = document.createElement("div");
  bar.className = "proto-bar";
  bar.innerHTML =
    '<button class="pb-toggle">▶ Play prototype</button>' +
    '<div class="pb-controls" style="display:none;">' +
      '<button class="pb-btn pb-prev">‹ Prev</button>' +
      '<span class="pb-caption"></span>' +
      '<button class="pb-btn pb-next">Next ›</button>' +
      '<button class="pb-btn pb-restart">↺ Restart</button>' +
      '<button class="pb-btn pb-exit">✕ Exit to gallery</button>' +
    '</div>' +
    '<span class="pb-hint" style="display:none;">Tip: click buttons or anywhere on the screen to move through the flow</span>';
  document.body.appendChild(bar);

  var toggleBtn = bar.querySelector(".pb-toggle");
  var controls = bar.querySelector(".pb-controls");
  var caption = bar.querySelector(".pb-caption");
  var hint = bar.querySelector(".pb-hint");

  function labelFor(s) {
    var l = s.querySelector(".screen-label");
    return l ? l.textContent.trim().replace(/\s+/g, " ") : "Screen " + s.dataset.num;
  }

  function show(i) {
    if (i < 0) i = 0;
    if (i > screens.length - 1) i = screens.length - 1;
    idx = i;
    screens.forEach(function (s) { s.classList.remove("active-screen"); });
    var cur = screens[idx];
    cur.classList.add("active-screen");
    caption.textContent = (idx + 1) + " / " + screens.length + "  ·  " + labelFor(cur);
    cur.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function goToNum(num) {
    if (byNum[num]) show(parseInt(byNum[num].dataset.idx, 10));
  }

  function enterPlay() {
    document.body.classList.add("playing");
    toggleBtn.style.display = "none";
    controls.style.display = "flex";
    hint.style.display = "inline";
    show(0);
  }

  function exitPlay() {
    document.body.classList.remove("playing");
    toggleBtn.style.display = "inline-block";
    controls.style.display = "none";
    hint.style.display = "none";
    screens.forEach(function (s) { s.classList.remove("active-screen"); });
  }

  toggleBtn.addEventListener("click", enterPlay);
  bar.querySelector(".pb-exit").addEventListener("click", exitPlay);
  bar.querySelector(".pb-restart").addEventListener("click", function () { show(0); });
  bar.querySelector(".pb-next").addEventListener("click", function () { show(idx + 1); });
  bar.querySelector(".pb-prev").addEventListener("click", function () { show(idx - 1); });

  // ---- Click-to-navigate within the active screen ----
  document.addEventListener("click", function (e) {
    if (!document.body.classList.contains("playing")) return;
    var active = screens[idx];
    if (!active || !active.contains(e.target)) return; // ignore clicks outside the active screen

    var gotoEl = e.target.closest("[data-goto]");
    if (gotoEl && active.contains(gotoEl)) {
      e.preventDefault();
      var t = gotoEl.getAttribute("data-goto");
      if (t.indexOf("num:") === 0) goToNum(t.slice(4));
      else if (t === "next") show(idx + 1);
      else if (t === "prev") show(idx - 1);
      else if (t === "first") show(0);
      return;
    }

    // Any other click inside the screen advances to the next screen
    // (skip if the user clicked a plain form field so they can "type")
    var tag = e.target.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    e.preventDefault();
    show(idx + 1);
  });

  // ---- Keyboard convenience ----
  document.addEventListener("keydown", function (e) {
    if (!document.body.classList.contains("playing")) return;
    if (e.key === "ArrowRight") show(idx + 1);
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "Escape") exitPlay();
  });

  // ---- Auto-start if URL has ?play ----
  if (/[?&]play\b/.test(location.search)) enterPlay();
})();
