document.addEventListener(
  "error",
  function (e) {
    if (e.target.tagName === "IMG" && !e.target.src.includes("data:image")) {
      e.target.src =
        'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280"><rect fill="%23002a4d" width="400" height="280"/><text fill="%2340E0D0" x="200" y="140" text-anchor="middle" font-family="sans-serif" font-size="14">Image not available</text></svg>';
    }
  },
  true,
);

qsa(".lang-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    qsa(".lang-btn").forEach(function (x) {
      x.classList.remove("active");
    });
    b.classList.add("active");
    lang = b.dataset.lang;
    applyLang();
    renderHome();
    renderItinerary();
    renderServices();
    renderEmergency();
    renderAccess();
    buildTripModal();
    if (selectedPin) showPinSheet(selectedPin);
  });
});

qsa(".nav-item").forEach(function (i) {
  i.addEventListener("click", function () {
    var s = i.dataset.screen;
    if (s === currentScreen) return;
    qsa(".nav-item").forEach(function (n) {
      n.classList.remove("active");
    });
    i.classList.add("active");
    qsa(".screen").forEach(function (x) {
      x.classList.remove("active");
    });
    qs("#screen-" + s).classList.add("active");
    currentScreen = s;
    closePinSheet();
    closeAllModals();
    if (s === "map" && map)
      setTimeout(function () {
        map.invalidateSize();
      }, 100);
  });
});

function init() {
  try {
    renderHome();
  } catch (e) {
    console.error("Home render error:", e);
  }
  try {
    initMap();
  } catch (e) {
    console.error("Map init error:", e);
  }
  try {
    renderItinerary();
  } catch (e) {
    console.error("Itinerary error:", e);
  }
  try {
    renderServices();
  } catch (e) {
    console.error("Services error:", e);
  }
  try {
    renderEmergency();
  } catch (e) {
    console.error("Emergency error:", e);
  }
  try {
    renderAccess();
  } catch (e) {
    console.error("Access error:", e);
  }
  try {
    buildTripModal();
  } catch (e) {
    console.error("Trip modal error:", e);
  }
  try {
    applyLang();
  } catch (e) {
    console.error("Lang error:", e);
  }
  try {
    var uc = function () {
      var n = new Date();
      qs("#clock").textContent =
        n.getHours().toString().padStart(2, "0") +
        ":" +
        n.getMinutes().toString().padStart(2, "0");
    };
    uc();
    setInterval(uc, 30000);
  } catch (e) {}
}
init();
