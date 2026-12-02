(function () {
  // Header brand stays hidden while the hero (which already shows the name and logo) is on screen.
  var header = document.querySelector(".site-header");
  var wordmark = document.querySelector(".wordmark");
  if (header && wordmark && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      header.classList.toggle("at-top", entries[0].isIntersecting);
    }, { rootMargin: "-84px 0px 0px 0px" }).observe(wordmark);
  } else if (header) {
    header.classList.remove("at-top");
  }

  // Bar charts: the longest bar fills the track, leaving just enough room for its value label.
  // Widths are recomputed on resize so the bars always use the available space.
  var charts = document.querySelectorAll(".chart");
  function fill(chart) {
    var bars = chart.querySelectorAll(".bar");
    var max = 0, longest = null;
    bars.forEach(function (b) { if (+b.dataset.w > max) { max = +b.dataset.w; longest = b; } });
    if (!longest) return;
    var track = longest.parentNode;
    var val = track.querySelector(".bar-val");
    var room = track.clientWidth - (val ? val.offsetWidth + 8 : 0);
    var maxPct = Math.max(0, room / track.clientWidth) * 100;
    bars.forEach(function (b) { b.style.width = (+b.dataset.w / max) * maxPct + "%"; });
    chart.dataset.filled = "1";
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { fill(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.3 });
    charts.forEach(function (c) { io.observe(c); });
  } else {
    charts.forEach(fill);
  }
  window.addEventListener("resize", function () {
    charts.forEach(function (c) { if (c.dataset.filled) fill(c); });
  });

  // Architecture figure: one component is selected at a time. Hovering, focusing or tapping a
  // component selects it and shows its description beside the diagram. The first starts selected.
  var detail = document.querySelector(".arch-detail");
  var spots = Array.prototype.slice.call(document.querySelectorAll(".hotspot"));
  if (detail && spots.length) {
    var wrap = spots[0].parentNode;
    var copy = detail.querySelector(".arch-copy");
    var select = function (i) {
      spots.forEach(function (b, j) {
        b.classList.toggle("is-active", j === i);
        b.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
      wrap.querySelectorAll(".arc").forEach(function (el) {
        el.classList.toggle("is-on", el.classList.contains("arc-c" + i));
      });
      wrap.classList.add("has-active");
      copy.querySelector("h4").textContent = spots[i].dataset.title;
      copy.querySelector("p").textContent = spots[i].dataset.text;
    };
    spots.forEach(function (btn, i) {
      btn.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") select(i); });
      btn.addEventListener("focus", function () { select(i); });
      btn.addEventListener("click", function () { select(i); });
    });
    select(0);
  }

  // BibTeX copy buttons.
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var el = document.getElementById(btn.dataset.copy);
      if (!el) return;
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = old; }, 1400);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(el.textContent).then(done, function () {});
      } else {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        try { document.execCommand("copy"); done(); } catch (e) {}
        s.removeAllRanges();
      }
    });
  });
})();
