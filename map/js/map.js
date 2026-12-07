(function () {
  "use strict";

  var POINTS = VEWA.POINTS;
  var PARTS = VEWA.PARTS;
  var byId = {};
  POINTS.forEach(function (p) { byId[p.id] = p; });

  var map, trailLine, markers = {};
  var currentId = null;
  var trailOn = true;

  var el = {
    map: document.getElementById("map"),
    sidebar: document.getElementById("sidebar"),
    list: document.getElementById("chapter-list"),
    btnChapters: document.getElementById("btn-chapters"),
    toggleTrail: document.getElementById("toggle-trail"),
    panel: document.getElementById("panel"),
    panelInner: document.getElementById("panel-body"),
    panelTitle: document.getElementById("panel-title"),
    panelKicker: document.getElementById("panel-kicker"),
    btnClose: document.getElementById("btn-close"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    scrim: document.getElementById("scrim")
  };

  function iconFor(p, active) {
    var extra = p.marker.length > 2 ? " wide" : "";
    var kind = p.approximate ? "approx" : "exact";
    var act = active ? " active" : "";
    return L.divIcon({
      className: "pin-wrap",
      html: '<div class="pin ' + kind + extra + act + '">' + p.marker + "</div>",
      iconSize: [p.marker.length > 2 ? 36 : 32, 32],
      iconAnchor: [p.marker.length > 2 ? 18 : 16, 16],
      popupAnchor: [0, -16]
    });
  }

  function zoomFor(p) {
    // Clusters need a closer look; isolated towns can sit a bit further out.
    if (["1", "2", "19", "3", "8", "17", "24", "14", "14b"].indexOf(p.id) !== -1) return 15;
    return 14;
  }

  function padding() {
    var left = 0, right = 0, bottom = 0, top = 0;
    if (el.panel.classList.contains("open")) {
      var box = el.panel.getBoundingClientRect();
      if (window.matchMedia("(min-width: 900px)").matches) right = box.width;
      else bottom = box.height;
    }
    return { paddingTopLeft: [left, top], paddingBottomRight: [right, bottom] };
  }

  function flyTo(p) {
    map.invalidateSize();
    var z = zoomFor(p);
    var b = L.latLngBounds([[p.lat, p.lon], [p.lat, p.lon]]);
    map.flyToBounds(b, Object.assign({ maxZoom: z, duration: 0.85, animate: true }, padding()));
  }

  function fitTrail(animate) {
    map.invalidateSize();
    var bounds = L.latLngBounds(POINTS.map(function (p) { return [p.lat, p.lon]; }));
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 6.5, animate: !!animate });
  }

  function setActiveMarker(id) {
    POINTS.forEach(function (p) {
      if (markers[p.id]) markers[p.id].setIcon(iconFor(p, p.id === id));
    });
    Array.prototype.forEach.call(el.list.querySelectorAll("button[data-id]"), function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-id") === id);
    });
  }

  function closePanel() {
    currentId = null;
    el.panel.classList.remove("open");
    el.panel.setAttribute("hidden", "hidden");
    setActiveMarker(null);
    el.btnClose.blur();
  }

  function openPanel(id, fly) {
    var p = byId[id];
    if (!p) return;
    currentId = id;
    setActiveMarker(id);

    el.panelKicker.textContent = p.id === "14b" ? "Chapter 14, second stop" : "Chapter " + p.chapter;
    el.panelTitle.textContent = p.title;

    var html = "";
    if (p.image) {
      html += "<figure><img src=\"" + p.image.src + "\" alt=\"" + escapeAttr(p.image.caption) + "\">";
      html += "<figcaption>" + escapeHtml(p.image.caption);
      html += "<span class=\"credit\">" + escapeHtml(p.image.credit) + "</span></figcaption></figure>";
    }
    html += "<div class=\"facts\">";
    html += row("Artwork", p.art);
    html += row("Maker", p.maker);
    html += row("Place", p.place);
    html += row("Artwork made", p.made);
    html += row("History it remembers", p.years);
    html += "</div>";
    if (p.approximate) {
      html += "<p class=\"approx-flag\">Location approximate</p>";
      if (p.approxNote) html += "<p class=\"approx-note\">" + escapeHtml(p.approxNote) + "</p>";
    }
    if (p.sameChapter) {
      html += "<p class=\"same-note\">" + escapeHtml(p.sameChapter) + "</p>";
    }
    if (p.links && p.links.length) {
      html += "<div class=\"links\"><h3>For the companion app</h3>";
      p.links.forEach(function (link) {
        html += "<a class=\"link-btn\" href=\"" + escapeAttr(link.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + escapeHtml(link.label) + "</a>";
      });
      html += "</div>";
    }
    el.panelInner.innerHTML = html;

    var idx = indexOf(id);
    el.btnPrev.disabled = idx <= 0;
    el.btnNext.disabled = idx >= POINTS.length - 1;

    el.panel.removeAttribute("hidden");
    el.panel.classList.add("open");
    if (fly !== false) {
      requestAnimationFrame(function () { requestAnimationFrame(function () { flyTo(p); }); });
    }

    var btn = el.list.querySelector('button[data-id="' + id + '"]');
    if (btn) btn.scrollIntoView({ block: "nearest" });
  }

  function row(label, value) {
    return "<div><span class=\"label\">" + escapeHtml(label) + "</span><span>" + escapeHtml(value) + "</span></div>";
  }

  function indexOf(id) {
    for (var i = 0; i < POINTS.length; i++) if (POINTS[i].id === id) return i;
    return -1;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function buildList() {
    var html = "";
    PARTS.forEach(function (part) {
      html += "<p class=\"part-label\">" + escapeHtml(part.title) + "</p>";
      part.ids.forEach(function (id) {
        var p = byId[id];
        var kind = p.approximate ? "" : " exact";
        html += "<button type=\"button\" data-id=\"" + p.id + "\">";
        html += "<span class=\"num" + kind + "\">" + escapeHtml(p.marker) + "</span>";
        html += "<span class=\"ch-text\"><strong>" + escapeHtml(p.listTitle) + "</strong>";
        html += "<span>" + escapeHtml(p.place) + "</span></span></button>";
      });
    });
    el.list.innerHTML = html;
    el.list.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button[data-id]");
      if (!btn) return;
      openPanel(btn.getAttribute("data-id"), true);
      if (window.matchMedia("(max-width: 1099px)").matches) closeSidebar();
    });
  }

  function openSidebar() {
    el.sidebar.classList.add("open");
    el.sidebar.removeAttribute("hidden");
    el.btnChapters.setAttribute("aria-expanded", "true");
    document.body.classList.add("list-open");
    if (window.matchMedia("(max-width: 1099px)").matches) el.scrim.classList.add("on");
    requestAnimationFrame(function () { if (map) map.invalidateSize(); });
  }
  function closeSidebar() {
    el.sidebar.classList.remove("open");
    el.btnChapters.setAttribute("aria-expanded", "false");
    document.body.classList.remove("list-open");
    el.scrim.classList.remove("on");
    requestAnimationFrame(function () { if (map) map.invalidateSize(); });
  }
  function toggleSidebar() {
    if (el.sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  }

  function buildMap() {
    map = L.map("map", {
      zoomControl: true,
      attributionControl: true,
      minZoom: 4,
      maxZoom: 18,
      zoomSnap: 0.25,
      zoomDelta: 0.5
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var latlngs = [];
    POINTS.forEach(function (p) {
      latlngs.push([p.lat, p.lon]);
      var m = L.marker([p.lat, p.lon], {
        icon: iconFor(p, false),
        title: "Chapter " + p.chapter + ": " + p.title,
        keyboard: true,
        riseOnHover: true
      }).addTo(map);
      m.on("click", function () { openPanel(p.id, true); });
      markers[p.id] = m;
    });

    trailLine = L.polyline(latlngs, {
      color: "#1f3864",
      weight: 2,
      opacity: 0.85,
      dashArray: "6 8",
      lineJoin: "round"
    }).addTo(map);

    fitTrail(false);
  }

  function setTrail(on) {
    trailOn = on;
    if (on) {
      if (!map.hasLayer(trailLine)) trailLine.addTo(map);
    } else if (map.hasLayer(trailLine)) {
      map.removeLayer(trailLine);
    }
  }

  el.btnChapters.addEventListener("click", toggleSidebar);
  el.toggleTrail.addEventListener("change", function (ev) {
    setTrail(ev.target.checked);
  });
  el.btnClose.addEventListener("click", closePanel);
  el.btnPrev.addEventListener("click", function () {
    var i = indexOf(currentId);
    if (i > 0) openPanel(POINTS[i - 1].id, true);
  });
  el.btnNext.addEventListener("click", function () {
    var i = indexOf(currentId);
    if (i < POINTS.length - 1) openPanel(POINTS[i + 1].id, true);
  });
  el.scrim.addEventListener("click", function () {
    closeSidebar();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (el.panel.classList.contains("open")) closePanel();
      else closeSidebar();
    }
    if (!el.panel.classList.contains("open")) return;
    if (ev.key === "ArrowLeft") el.btnPrev.click();
    if (ev.key === "ArrowRight") el.btnNext.click();
  });

  // Open the chapter list on wide screens so the trail is easy to scan.
  buildList();
  buildMap();
  if (window.matchMedia("(min-width: 1100px)").matches) openSidebar();
  requestAnimationFrame(function () { fitTrail(false); });

  // Deep link: ?ch=1 or #14b
  var params = new URLSearchParams(window.location.search);
  var start = params.get("ch") || (location.hash ? location.hash.replace("#", "") : "");
  if (start && byId[start]) {
    setTimeout(function () { openPanel(start, true); }, 400);
  }

  // Expose for screenshots / tests
  VEWA.open = openPanel;
  VEWA.close = closePanel;
  VEWA.fit = fitTrail;
  VEWA.map = function () { return map; };
})();
