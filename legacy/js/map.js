function closePinSheet() {
  qs("#pin-sheet").classList.remove("open");
  qs("#pin-overlay").classList.remove("show");
}
qs("#pin-overlay").addEventListener("click", closePinSheet);
qs("#pin-sheet-handle").addEventListener("click", closePinSheet);
(function () {
  var s = qs("#pin-sheet"),
    sy = 0,
    d = false;
  s.addEventListener(
    "touchstart",
    function (e) {
      sy = e.touches[0].clientY;
      d = true;
    },
    { passive: true },
  );
  s.addEventListener(
    "touchmove",
    function (e) {
      if (!d) return;
      if (e.touches[0].clientY - sy > 60) {
        closePinSheet();
        d = false;
      }
    },
    { passive: true },
  );
  s.addEventListener(
    "touchend",
    function () {
      d = false;
    },
    { passive: true },
  );
})();

function initMap() {
  try {
    map = L.map("map-container", {
      center: [2.48, 96.38],
      zoom: 11,
      zoomControl: false,
      attributionControl: true,
    });
    satelliteLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri", maxZoom: 18 },
    );
    topoLayer = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      { attribution: "Esri", maxZoom: 19 },
    );
    satelliteLayer.addTo(map);
    currentLayer = "satellite";
    referenceLayer = L.tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 18, opacity: 0.9 },
    ).addTo(map);
    var uI = L.divIcon({
      className: "",
      html: '<div style="width:16px;height:16px;background:#40E0D0;border:3px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 12px rgba(64,224,208,.4)"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    L.marker([USER_LAT, USER_LNG], {
      icon: uI,
      interactive: false,
    }).addTo(map);
    var tI = {
      tourism: "fa-umbrella-beach",
      accommodation: "fa-bed",
      culinary: "fa-utensils",
      service: "fa-building-columns",
    };
    locations.forEach(function (l) {
      var ic = L.divIcon({
        className: "",
        html:
          '<div class="custom-pin pin-' +
          l.type +
          '"><i class="fa-solid ' +
          tI[l.type] +
          '"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });
      var m = L.marker([l.lat, l.lng], { icon: ic }).addTo(map);
      m.on("click", function () {
        showPinSheet(l);
      });
      markers.push({ marker: m, data: l });
    });
    map.on("click", function () {
      closePinSheet();
      qs("#search-dropdown").style.display = "none";
    });

    var legendHtml =
      '<div style="font-size:11px;font-weight:700;color:var(--text);margin-bottom:8px">' +
      t("legend") +
      "</div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#40E0D0,#20B2AA)"></div><span class="legend-label">' +
      t("legendTourism") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#6495ED,#4169E1)"></div><span class="legend-label">' +
      t("legendAccommodation") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#FF8C42,#e67e22)"></div><span class="legend-label">' +
      t("legendCulinary") +
      "</span></div>";
    legendHtml +=
      '<div class="legend-row"><div class="legend-dot" style="background:linear-gradient(135deg,#9B59B6,#8E44AD)"></div><span class="legend-label">' +
      t("legendService") +
      "</span></div>";
    qs("#map-legend").innerHTML = legendHtml;
  } catch (e) {
    console.error("Map init error:", e);
  }
}

function updateMarkers() {
  if (!map) return;
  markers.forEach(function (m) {
    var s = currentFilter === "all" || m.data.type === currentFilter;
    if (s && !map.hasLayer(m.marker)) m.marker.addTo(map);
    if (!s && map.hasLayer(m.marker)) map.removeLayer(m.marker);
  });
}

var searchInput = qs("#search-input");
var searchDropdown = qs("#search-dropdown");
searchInput.addEventListener("input", function (e) {
  var q = e.target.value.toLowerCase().trim();
  if (!q) {
    searchDropdown.style.display = "none";
    currentFilter = "all";
    qsa(".chip").forEach(function (c) {
      c.classList.remove("active");
    });
    qsa(".chip")[0].classList.add("active");
    updateMarkers();
    return;
  }
  var results = locations.filter(function (l) {
    var n = locN(l).toLowerCase(),
      d = locD(l).toLowerCase();
    return n.indexOf(q) !== -1 || d.indexOf(q) !== -1;
  });
  if (results.length === 0) {
    searchDropdown.style.display = "none";
    return;
  }
  searchDropdown.innerHTML = results
    .slice(0, 8)
    .map(function (r) {
      var dist = haversine(USER_LAT, USER_LNG, r.lat, r.lng).toFixed(1);
      var tI2 = {
        tourism: "fa-umbrella-beach",
        accommodation: "fa-bed",
        culinary: "fa-utensils",
        service: "fa-building-columns",
      };
      var tc2 = {
        tourism: "#40E0D0",
        accommodation: "#6495ED",
        culinary: "#FF8C42",
        service: "#9B59B6",
      };
      return (
        '<div class="search-item" data-sid="' +
        r.id +
        '"><div class="si-icon" style="background:' +
        tc2[r.type] +
        "18;color:" +
        tc2[r.type] +
        '"><i class="fa-solid ' +
        tI2[r.type] +
        '"></i></div><div class="si-text"><h5>' +
        locN(r) +
        "</h5><p>" +
        locD(r) +
        '</p></div><span class="si-dist">' +
        dist +
        " km</span></div>"
      );
    })
    .join("");
  searchDropdown.style.display = "block";
  searchDropdown.querySelectorAll(".search-item").forEach(function (si) {
    si.addEventListener("click", function () {
      var lid = parseInt(si.dataset.sid);
      var ll = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (ll) {
        searchInput.value = locN(ll);
        searchDropdown.style.display = "none";
        showPinSheet(ll);
      }
    });
  });
  markers.forEach(function (m) {
    var n = locN(m.data).toLowerCase(),
      d = locD(m.data).toLowerCase(),
      ok = n.indexOf(q) !== -1 || d.indexOf(q) !== -1;
    if (ok && !map.hasLayer(m.marker)) m.marker.addTo(map);
    if (!ok && map.hasLayer(m.marker)) map.removeLayer(m.marker);
  });
});
searchInput.addEventListener("focus", function () {
  if (searchInput.value.trim()) searchInput.dispatchEvent(new Event("input"));
});
document.addEventListener("click", function (e) {
  if (!e.target.closest("#search-bar") && !e.target.closest("#search-dropdown"))
    searchDropdown.style.display = "none";
});

qs("#btn-layer").addEventListener("click", function () {
  if (!map) return;
  if (referenceLayer && map.hasLayer(referenceLayer))
    map.removeLayer(referenceLayer);
  if (currentLayer === "satellite") {
    map.removeLayer(satelliteLayer);
    topoLayer.addTo(map);
    currentLayer = "topo";
    qs("#btn-layer").querySelector("i").className = "fa-solid fa-satellite";
    showToast(t("topoView"));
  } else {
    map.removeLayer(topoLayer);
    satelliteLayer.addTo(map);
    currentLayer = "satellite";
    qs("#btn-layer").querySelector("i").className = "fa-solid fa-map";
    showToast(t("satelliteView"));
  }
  referenceLayer.addTo(map);
});
qsa(".chip").forEach(function (c) {
  c.addEventListener("click", function () {
    qsa(".chip").forEach(function (x) {
      x.classList.remove("active");
    });
    c.classList.add("active");
    currentFilter = c.dataset.filter;
    searchInput.value = "";
    searchDropdown.style.display = "none";
    updateMarkers();
  });
});
qs("#btn-locate").addEventListener("click", function () {
  if (map) map.flyTo([USER_LAT, USER_LNG], 14, { duration: 1 });
  showToast(t("locatingToast"));
});
qs("#btn-reset").addEventListener("click", function () {
  if (map) map.flyTo([2.48, 96.38], 11, { duration: 1 });
  closePinSheet();
  searchInput.value = "";
  searchDropdown.style.display = "none";
  currentFilter = "all";
  qsa(".chip").forEach(function (c) {
    c.classList.remove("active");
  });
  qsa(".chip")[0].classList.add("active");
  updateMarkers();
});
qs("#btn-legend").addEventListener("click", function () {
  qs("#map-legend").classList.toggle("show");
});

function showPinSheet(loc) {
  selectedPin = loc;
  if (map) map.flyTo([loc.lat, loc.lng], 14, { duration: 1 });
  qs("#pin-img").src = loc.img;
  qs("#pin-img").alt = locN(loc);
  qs("#pin-name").textContent = locN(loc);
  qs("#pin-desc").textContent = locD(loc);
  var dist = haversine(USER_LAT, USER_LNG, loc.lat, loc.lng);
  qs("#pin-distance").innerHTML =
    '<i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
    dist.toFixed(1) +
    " km";
  var b = qs("#pin-badge");
  b.className = "badge badge-" + loc.type;
  b.textContent = loc.type.charAt(0).toUpperCase() + loc.type.slice(1);
  var hasPhone = loc.phone && loc.phone !== "-";
  qs("#pin-call-row").hidden = !hasPhone;
  qs("#pin-save").innerHTML =
    '<i class="fa-regular fa-bookmark" style="margin-right:4px"></i>' +
    t("btnSave");
  qs("#pin-sheet").classList.add("open");
  qs("#pin-overlay").classList.add("show");
}
qs("#pin-navigate").addEventListener("click", function () {
  if (selectedPin) startNavigation(selectedPin);
});
qs("#pin-save").addEventListener("click", function () {
  var i = this.querySelector("i");
  if (i.classList.contains("fa-regular")) {
    i.classList.remove("fa-regular");
    i.classList.add("fa-solid");
    this.innerHTML =
      '<i class="fa-solid fa-bookmark" style="margin-right:4px"></i>' +
      t("btnSave");
    showToast(locN(selectedPin) + " " + t("savedToast"));
  } else {
    i.classList.remove("fa-solid");
    i.classList.add("fa-regular");
    this.innerHTML =
      '<i class="fa-regular fa-bookmark" style="margin-right:4px"></i>' +
      t("btnSave");
    showToast(t("removedToast"));
  }
});
qs("#pin-call").addEventListener("click", function () {
  if (selectedPin) showToast(t("callToast") + " " + selectedPin.phone + "...");
});

function startNavigation(loc) {
  closePinSheet();
  var dist = haversine(USER_LAT, USER_LNG, loc.lat, loc.lng),
    etaMin = Math.round((dist / 35) * 60),
    etaStr =
      etaMin < 60
        ? etaMin + " min"
        : Math.floor(etaMin / 60) + "h " + (etaMin % 60) + "m";
  qs("#nav-dest-name").textContent = locN(loc);
  qs("#nav-dest-dist").textContent = dist.toFixed(1) + " km";
  qs("#nav-eta").textContent = etaStr;
  var steps = genNavSteps(loc, dist);
  qs("#nav-steps").innerHTML = steps
    .map(function (s) {
      return (
        '<div class="nav-step"><div class="step-icon" style="background:' +
        s.color +
        "22;color:" +
        s.color +
        '"><i class="fa-solid ' +
        s.icon +
        '"></i></div><div><div class="step-text">' +
        (s.text[lang] || s.text.en) +
        '</div><div style="font-size:10px;color:var(--text-dim);margin-top:2px">' +
        s.dist +
        "</div></div></div>"
      );
    })
    .join("");
  qs("#nav-panel").classList.add("open");
  setTimeout(function () {
    try {
      if (navMap) {
        navMap.remove();
        navMap = null;
      }
      navMap = L.map("nav-map", {
        center: [USER_LAT, USER_LNG],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
      });
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18 },
      ).addTo(navMap);
      L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 18, opacity: 0.9 },
      ).addTo(navMap);
      var uI = L.divIcon({
        className: "",
        html: '<div style="width:14px;height:14px;background:#40E0D0;border:2px solid rgba(64,224,208,.3);border-radius:50%;box-shadow:0 0 8px rgba(64,224,208,.4)"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });
      L.marker([USER_LAT, USER_LNG], {
        icon: uI,
        interactive: false,
      }).addTo(navMap);
      var tI2 = {
        tourism: "fa-umbrella-beach",
        accommodation: "fa-bed",
        culinary: "fa-utensils",
        service: "fa-building-columns",
      };
      var dI = L.divIcon({
        className: "",
        html:
          '<div class="custom-pin pin-' +
          loc.type +
          '"><i class="fa-solid ' +
          tI2[loc.type] +
          '"></i></div>',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });
      L.marker([loc.lat, loc.lng], { icon: dI }).addTo(navMap);
      var pts = genRoutePts(USER_LAT, USER_LNG, loc.lat, loc.lng);
      L.polyline(pts, {
        color: "#40E0D0",
        weight: 4,
        opacity: 0.8,
        dashArray: "8,6",
      }).addTo(navMap);
      navMap.fitBounds(
        [
          [USER_LAT, USER_LNG],
          [loc.lat, loc.lng],
        ],
        { padding: [40, 40] },
      );
    } catch (e) {
      console.error("Nav map error:", e);
    }
  }, 100);
}
function genRoutePts(a, b, c, d) {
  var p = [],
    n = 8;
  for (var i = 0; i <= n; i++) {
    var f = i / n,
      la = a + (c - a) * f,
      lo = b + (d - b) * f,
      o = Math.sin(f * Math.PI) * 0.012 * (1 + Math.random() * 0.4);
    p.push([la + o * Math.cos(f * 5), lo + o * Math.sin(f * 5)]);
  }
  return p;
}
function genNavSteps(l, d) {
  var sW = l.lng < USER_LNG,
    sS = l.lat < USER_LAT,
    dL = sS
      ? lang === "id"
        ? "Selatan"
        : "South"
      : lang === "id"
        ? "Utara"
        : "North",
    dO = sW
      ? lang === "id"
        ? "Barat"
        : "West"
      : lang === "id"
        ? "Timur"
        : "East";
  return [
    {
      icon: "fa-location-dot",
      color: "#40E0D0",
      text: {
        en: "Head " + dL + "-" + dO + " on Jalan Utama",
        id: "Menuju " + dL + "-" + dO + " di Jalan Utama",
      },
      dist: (d * 0.15).toFixed(1) + " km",
    },
    {
      icon: "fa-diamond-turn-right",
      color: "#6495ED",
      text: {
        en: "Turn toward coastal road",
        id: "Belok ke arah jalan pesisir",
      },
      dist: (d * 0.6).toFixed(1) + " km",
    },
    {
      icon: "fa-flag-checkered",
      color: "#FFC107",
      text: {
        en: "Arrive at " + l.name.en,
        id: "Tiba di " + (l.name.id || l.name.en),
      },
      dist: (d * 0.25).toFixed(1) + " km",
    },
  ];
}
qs("#nav-close").addEventListener("click", stopNavigation);
qs("#nav-cancel-btn").addEventListener("click", stopNavigation);
qs("#nav-start-btn").addEventListener("click", function () {
  showToast(
    t("navigatingToast") + " " + (selectedPin ? locN(selectedPin) : "") + "...",
  );
});
function stopNavigation() {
  qs("#nav-panel").classList.remove("open");
  if (navMap) {
    try {
      navMap.remove();
    } catch (e) {}
    navMap = null;
  }
  setTimeout(function () {
    if (map) map.invalidateSize();
  }, 200);
}
