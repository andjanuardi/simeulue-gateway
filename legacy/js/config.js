var USER_LAT = 2.483,
  USER_LNG = 96.382;

var currentScreen = "home",
  currentFilter = "all",
  currentDay = 1,
  currentCurrency = "IDR",
  currentSvcTab = "transport",
  selectedPin = null;
var map = null,
  navMap = null,
  markers = [],
  satelliteLayer = null,
  topoLayer = null,
  referenceLayer = null,
  currentLayer = "satellite";
var quickCardBound = false,
  heroInterval = null,
  heroIdx = 0,
  statsAnimated = false;

function qs(s) {
  return document.querySelector(s);
}

function qsa(s) {
  return document.querySelectorAll(s);
}

function showToast(m) {
  var tt = qs("#toast");
  tt.textContent = m;
  tt.classList.add("show");
  setTimeout(function () {
    tt.classList.remove("show");
  }, 2500);
}

function fmtCurr(a, c) {
  if (c === "USD") return "$" + (a / 15500).toFixed(2);
  return "IDR " + a.toLocaleString("id-ID");
}

function haversine(a, b, c, d) {
  var R = 6371,
    dL = ((c - a) * Math.PI) / 180,
    dN = ((d - b) * Math.PI) / 180,
    x =
      Math.sin(dL / 2) * Math.sin(dL / 2) +
      Math.cos((a * Math.PI) / 180) *
        Math.cos((c * Math.PI) / 180) *
        Math.sin(dN / 2) *
        Math.sin(dN / 2);
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function locN(l) {
  return l.name[lang] || l.name.en;
}

function locD(l) {
  return l.desc[lang] || l.desc.en;
}

function closeAllModals() {
  qs("#detail-modal").classList.remove("open");
  qs("#weather-modal").classList.remove("open");
  qs("#booking-modal").classList.remove("open");
  qs("#emg-action-modal").classList.remove("open");
  qs("#map-legend").classList.remove("show");
}
