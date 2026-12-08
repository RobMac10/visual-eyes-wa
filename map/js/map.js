(function () {
  "use strict";

  var CFG = window.VEWA_CONFIG || {};
  var REGIONS = VEWA.REGIONS;
  var STOPS = VEWA.STOPS.slice();
  var regionById = {};
  REGIONS.forEach(function (r) { regionById[r.id] = r; });

  // Book order: her region order, then the date of the event.
  var regionOrder = {};
  REGIONS.forEach(function (r, i) { regionOrder[r.id] = i; });
  STOPS.sort(function (a, b) {
    var ra = regionOrder[a.region] - regionOrder[b.region];
    if (ra !== 0) return ra;
    return (a.yearSort || 0) - (b.yearSort || 0);
  });

  var byId = {};
  STOPS.forEach(function (s) { byId[s.id] = s; });

  var map, markers = {};
  var currentId = null;

  var el = {
    map: document.getElementById("map"),
    sidebar: document.getElementById("sidebar"),
    list: document.getElementById("chapter-list"),
    btnChapters: document.getElementById("btn-chapters"),
    btnFit: document.getElementById("btn-fit"),
    btnCloseList: document.getElementById("btn-close-list"),
    panel: document.getElementById("panel"),
    panelBody: document.getElementById("panel-body"),
    panelTitle: document.getElementById("panel-title"),
    panelKicker: document.getElementById("panel-kicker"),
    btnClose: document.getElementById("btn-close"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    scrim: document.getElementById("scrim"),
    lightbox: document.getElementById("lightbox"),
    lightboxFigure: document.getElementById("lightbox-figure"),
    btnLightboxClose: document.getElementById("btn-lightbox-close"),
    brandKicker: document.getElementById("brand-kicker"),
    brandTitle: document.getElementById("brand-title")
  };

  function applyTitle() {
    var shortName = CFG.titleShort || "Visual Eyes WA";
    var sub = CFG.subtitle || "Travelling Down Memory Lanes";
    document.title = shortName;
    if (el.brandKicker) el.brandKicker.textContent = shortName;
    if (el.brandTitle) el.brandTitle.textContent = sub;
  }

  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function pinLabel(s) {
    var y = String(s.year || "");
    if (/^\d{4}$/.test(y)) return y;
    var range = y.match(/^(\d{4})\s*[–-]/);
    if (range) return range[1];
    var shorts = {
      "The union years": "Unions",
      "The mines": "Mines",
      "The sailing years": "Wrecks",
      "The wheat century": "Wheat",
      "The 1990s": "1990s",
      "After 1945": "1945+",
      "Deep Time": "Deep Time",
      "Before the clearing": "Before",
      "1850s–1860s": "1850s",
      "1860s": "1860s"
    };
    if (shorts[y]) return shorts[y];
    return "•";
  }

  function iconFor(s, active) {
    var label = pinLabel(s);
    var wide = label.length > 4;
    var kind = s.approximate ? "approx" : "exact";
    var act = active ? " active" : "";
    var w = wide ? Math.max(36, 8 + label.length * 7) : 34;
    return L.divIcon({
      className: "pin-wrap",
      html: '<div class="pin ' + s.region + " " + kind + act + '">' + escapeHtml(label) + "</div>",
      iconSize: [w, 28],
      iconAnchor: [w / 2, 14],
      popupAnchor: [0, -14]
    });
  }

  function padding() {
    var left = 24, right = 24, bottom = 24, top = 24;
    if (el.sidebar.classList.contains("open") && window.matchMedia("(min-width: 1100px)").matches) {
      left += el.sidebar.getBoundingClientRect().width;
    }
    if (el.panel.classList.contains("open")) {
      var box = el.panel.getBoundingClientRect();
      if (window.matchMedia("(min-width: 900px)").matches) right += box.width + 16;
      else bottom += box.height;
    }
    var bar = document.getElementById("chrono");
    if (bar) {
      var barBox = bar.querySelector(".chrono-bar");
      if (barBox) bottom += barBox.getBoundingClientRect().height;
    }
    return { paddingTopLeft: [left, top], paddingBottomRight: [right, bottom] };
  }

  function flyTo(s) {
    map.invalidateSize();
    var z = 14;
    var b = L.latLngBounds([[s.lat, s.lon], [s.lat, s.lon]]);
    map.flyToBounds(b, Object.assign({ maxZoom: z, duration: 0.85, animate: true }, padding()));
  }

  function fitAll(animate) {
    map.invalidateSize();
    var bounds = L.latLngBounds(STOPS.map(function (s) { return [s.lat, s.lon]; }));
    map.fitBounds(bounds, Object.assign({
      maxZoom: 6.25,
      animate: !!animate,
      duration: 0.7
    }, padding()));
  }

  function fitRegion(rid) {
    var group = STOPS.filter(function (s) { return s.region === rid; });
    if (!group.length) return;
    map.invalidateSize();
    var bounds = L.latLngBounds(group.map(function (s) { return [s.lat, s.lon]; }));
    map.flyToBounds(bounds, Object.assign({ maxZoom: 11, duration: 0.8, animate: true }, padding()));
  }

  function setActiveMarker(id) {
    STOPS.forEach(function (s) {
      if (markers[s.id]) markers[s.id].setIcon(iconFor(s, s.id === id));
    });
    Array.prototype.forEach.call(el.list.querySelectorAll("button.stop-btn"), function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-id") === id);
    });
  }

  function closePanel() {
    currentId = null;
    el.panel.classList.remove("open");
    el.panel.setAttribute("hidden", "hidden");
    setActiveMarker(null);
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  }

  function row(label, value) {
    if (!value) return "";
    return '<div class="row"><dt>' + escapeHtml(label) + "</dt><dd>" + escapeHtml(value) + "</dd></div>";
  }

  function openLightbox(img) {
    el.lightboxFigure.innerHTML =
      '<img src="' + escapeAttr(img.src) + '" alt="' + escapeAttr(img.caption) + '">' +
      "<figcaption>" + escapeHtml(img.caption) +
      '<span class="credit">' + escapeHtml(img.credit) + "</span></figcaption>";
    el.lightbox.removeAttribute("hidden");
    el.btnLightboxClose.focus();
  }

  function closeLightbox() {
    el.lightbox.setAttribute("hidden", "hidden");
    el.lightboxFigure.innerHTML = "";
  }

  function openPanel(id, doFly) {
    var s = byId[id];
    if (!s) return;
    currentId = id;
    setActiveMarker(id);

    var region = regionById[s.region];
    el.panelKicker.textContent = "Step into " + s.year;
    el.panelTitle.textContent = s.title;

    var html = "";
    if (region) {
      html += '<p class="kicker-ch" style="margin:0 0 0.35rem">' +
        escapeHtml(region.n + " · " + region.title) + "</p>";
    }
    if (s.image) {
      html += '<figure><img src="' + escapeAttr(s.image.src) + "?v=" + escapeAttr(CFG.version || "") +
        '" alt="' + escapeAttr(s.image.caption) + '" data-full="1">';
      html += "<figcaption>" + escapeHtml(s.image.caption);
      html += '<span class="credit">' + escapeHtml(s.image.credit) + "</span></figcaption></figure>";
    } else if (s.art && /mural|silo|silos/i.test(s.art + " " + s.title)) {
      html += '<p class="no-art-photo">The artwork is named here and is not shown. Follow the official link if you want to see it.</p>';
    }
    html += '<p>' + escapeHtml(s.text) + "</p>";
    if (s.warning) {
      html += '<p class="warning">' + escapeHtml(s.warning) + "</p>";
    }
    html += '<div class="facts">';
    html += row("Artwork", s.art);
    html += row("Maker", s.maker);
    html += row("Place", s.place);
    html += row("Made", s.made);
    html += row("The year it remembers", s.remembers);
    html += "</div>";
    if (s.approximate) {
      html += '<p class="approx-flag">Location approximate</p>';
      if (s.approxNote) html += '<p class="approx-note">' + escapeHtml(s.approxNote) + "</p>";
    }
    if (s.links && s.links.length) {
      html += '<div class="links"><h3>Look closer</h3>';
      s.links.forEach(function (link) {
        html += '<a class="link-btn" href="' + escapeAttr(link.url) +
          '" target="_blank" rel="noopener noreferrer">' + escapeHtml(link.label) + "</a>";
      });
      html += "</div>";
    }

    el.panelBody.innerHTML = html;
    el.panel.removeAttribute("hidden");
    el.panel.classList.add("open");

    var img = el.panelBody.querySelector("img[data-full]");
    if (img) {
      img.addEventListener("click", function () { openLightbox(s.image); });
    }

    var idx = STOPS.indexOf(s);
    el.btnPrev.disabled = idx <= 0;
    el.btnNext.disabled = idx >= STOPS.length - 1;

    if (history.replaceState) history.replaceState(null, "", "#" + encodeURIComponent(s.id));
    if (doFly !== false) flyTo(s);
  }

  function buildList() {
    el.list.innerHTML = "";
    REGIONS.forEach(function (r) {
      var block = document.createElement("div");
      block.className = "region-block";
      block.id = "region-" + r.id;

      var head = document.createElement("button");
      head.type = "button";
      head.className = "region-head";
      head.setAttribute("data-region", r.id);
      head.innerHTML = '<span class="num">' + r.n + "</span><span><h3>" +
        escapeHtml(r.title) + '</h3><span class="place">' + escapeHtml(r.place) +
        "</span></span>";
      head.addEventListener("click", function () { fitRegion(r.id); });
      block.appendChild(head);

      var intro = document.createElement("p");
      intro.className = "region-intro";
      intro.textContent = r.intro;
      block.appendChild(intro);
      if (r.links && r.links.length) {
        var wrap = document.createElement("div");
        wrap.className = "region-links";
        r.links.forEach(function (link) {
          var a = document.createElement("a");
          a.className = "region-link";
          a.href = link.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = link.label;
          wrap.appendChild(a);
        });
        block.appendChild(wrap);
      }

      STOPS.filter(function (s) { return s.region === r.id; }).forEach(function (s) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "stop-btn";
        btn.setAttribute("data-id", s.id);
        btn.innerHTML = '<span class="yr">' + escapeHtml(s.year) + '</span><span class="nm">' +
          escapeHtml(s.title) + "</span>";
        btn.addEventListener("click", function () {
          openPanel(s.id, true);
          closeSidebar();
        });
        block.appendChild(btn);
      });

      el.list.appendChild(block);
    });
  }

  function openSidebar() {
    el.sidebar.classList.add("open");
    el.sidebar.removeAttribute("hidden");
    el.btnChapters.setAttribute("aria-expanded", "true");
    if (!window.matchMedia("(min-width: 1100px)").matches) {
      el.scrim.classList.add("on");
      el.scrim.removeAttribute("hidden");
    }
  }
  function closeSidebar() {
    el.sidebar.classList.remove("open");
    el.btnChapters.setAttribute("aria-expanded", "false");
    el.scrim.classList.remove("on");
  }

  function initMap() {
    map = L.map("map", {
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 4.5,
      maxZoom: 18,
      attributionControl: true
    });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);

    STOPS.forEach(function (s) {
      var m = L.marker([s.lat, s.lon], {
        icon: iconFor(s, false),
        title: s.year + " · " + s.title,
        riseOnHover: true,
        keyboard: true
      });
      m.on("click", function () { openPanel(s.id, true); });
      m.addTo(map);
      markers[s.id] = m;
    });

    fitAll(false);
  }

  function onHash() {
    var hash = location.hash.replace(/^#/, "");
    if (hash && byId[decodeURIComponent(hash)]) {
      openPanel(decodeURIComponent(hash), true);
    }
  }

  applyTitle();
  buildList();
  initMap();

  el.btnChapters.addEventListener("click", function () {
    if (el.sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  el.btnCloseList.addEventListener("click", closeSidebar);
  el.scrim.addEventListener("click", closeSidebar);
  el.btnFit.addEventListener("click", function () { fitAll(true); });
  el.btnClose.addEventListener("click", closePanel);
  el.btnPrev.addEventListener("click", function () {
    var i = STOPS.findIndex(function (s) { return s.id === currentId; });
    if (i > 0) openPanel(STOPS[i - 1].id, true);
  });
  el.btnNext.addEventListener("click", function () {
    var i = STOPS.findIndex(function (s) { return s.id === currentId; });
    if (i >= 0 && i < STOPS.length - 1) openPanel(STOPS[i + 1].id, true);
  });
  el.btnLightboxClose.addEventListener("click", closeLightbox);
  el.lightbox.addEventListener("click", function (e) {
    if (e.target === el.lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!el.lightbox.hasAttribute("hidden")) closeLightbox();
      else if (currentId) closePanel();
      else closeSidebar();
    }
  });
  window.addEventListener("resize", function () {
    map.invalidateSize();
  });

  // Open the region list on a wide screen so the nine chapters are visible at once.
  if (window.matchMedia("(min-width: 1100px)").matches) openSidebar();

  window.addEventListener("hashchange", onHash);
  if (location.hash) onHash();
  else {
    // After layout, fit again so the open sidebar does not hide the Kimberley pins.
    setTimeout(function () { fitAll(false); }, 80);
  }

  // Chronological play. Oldest first, one pin at a time. Local preview only.
  var CHRONO = STOPS.slice().sort(function (a, b) {
    var dy = (a.yearSort || 0) - (b.yearSort || 0);
    if (dy !== 0) return dy;
    return STOPS.indexOf(a) - STOPS.indexOf(b);
  });
  var shownCount = CHRONO.length;
  var playing = false;
  var playTimer = null;
  var flashTimer = null;
  var STEP_MS = 1100;

  var chrono = {
    play: document.getElementById("btn-play"),
    pause: document.getElementById("btn-pause"),
    replay: document.getElementById("btn-replay"),
    range: document.getElementById("chrono-range"),
    label: document.getElementById("chrono-label"),
    flash: document.getElementById("year-flash")
  };
  if (chrono.range) chrono.range.max = String(CHRONO.length);

  function yearText(s) {
    return s && s.year ? String(s.year) : "";
  }

  function showFlash(text) {
    if (!chrono.flash) return;
    chrono.flash.textContent = text || "";
    chrono.flash.classList.add("on");
    if (flashTimer) clearTimeout(flashTimer);
    flashTimer = setTimeout(function () {
      if (!playing) chrono.flash.classList.remove("on");
    }, 900);
  }

  function setMarkerVisible(s, visible, animateDrop) {
    var m = markers[s.id];
    if (!m) return;
    if (visible) {
      if (!map.hasLayer(m)) m.addTo(map);
      if (animateDrop) {
        var node = m.getElement();
        var pin = node && node.querySelector(".pin");
        if (pin) {
          pin.classList.remove("drop");
          void pin.offsetWidth;
          pin.classList.add("drop");
        }
      }
    } else if (map.hasLayer(m)) {
      map.removeLayer(m);
    }
  }

  function applyShown(animateId) {
    var visible = {};
    for (var i = 0; i < shownCount; i++) visible[CHRONO[i].id] = true;
    CHRONO.forEach(function (s) {
      setMarkerVisible(s, !!visible[s.id], animateId && s.id === animateId);
    });
    if (chrono.range) chrono.range.value = String(shownCount);
    if (chrono.label) {
      if (shownCount <= 0) chrono.label.textContent = "No pins yet";
      else if (shownCount >= CHRONO.length) chrono.label.textContent = "All years";
      else chrono.label.textContent = "Up to " + yearText(CHRONO[shownCount - 1]);
    }
    var started = shownCount > 0 || playing;
    if (chrono.pause) chrono.pause.disabled = !playing;
    if (chrono.replay) chrono.replay.disabled = !started && shownCount === CHRONO.length;
    if (chrono.play) {
      chrono.play.disabled = playing;
      chrono.play.textContent = (shownCount > 0 && shownCount < CHRONO.length && !playing) ? "Continue" : "Play through time";
    }
  }

  function stopPlay() {
    playing = false;
    if (playTimer) {
      clearTimeout(playTimer);
      playTimer = null;
    }
  }

  function dropNext() {
    if (!playing) return;
    if (shownCount >= CHRONO.length) {
      stopPlay();
      applyShown(null);
      if (chrono.flash) chrono.flash.classList.remove("on");
      return;
    }
    shownCount += 1;
    var landed = CHRONO[shownCount - 1];
    applyShown(landed.id);
    showFlash(yearText(landed));
    if (shownCount >= CHRONO.length) {
      stopPlay();
      applyShown(null);
      return;
    }
    playTimer = setTimeout(dropNext, STEP_MS);
  }

  function startPlay(fromStart) {
    stopPlay();
    if (fromStart || shownCount >= CHRONO.length) shownCount = 0;
    playing = true;
    applyShown(null);
    fitAll(true);
    playTimer = setTimeout(dropNext, 350);
  }

  if (chrono.play) {
    chrono.play.addEventListener("click", function () {
      startPlay(shownCount >= CHRONO.length || shownCount === 0);
    });
  }
  if (chrono.pause) {
    chrono.pause.addEventListener("click", function () {
      stopPlay();
      applyShown(null);
    });
  }
  if (chrono.replay) {
    chrono.replay.addEventListener("click", function () {
      startPlay(true);
    });
  }
  if (chrono.range) {
    chrono.range.addEventListener("input", function () {
      stopPlay();
      shownCount = parseInt(chrono.range.value, 10) || 0;
      if (shownCount < 0) shownCount = 0;
      if (shownCount > CHRONO.length) shownCount = CHRONO.length;
      applyShown(null);
      if (shownCount > 0) showFlash(yearText(CHRONO[shownCount - 1]));
      else if (chrono.flash) chrono.flash.classList.remove("on");
    });
  }

  applyShown(null);

})();
