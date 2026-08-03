function openDetailModal(title, html) {
  qs("#dm-title-bar").textContent = title;
  qs("#dm-body").innerHTML = html;
  qs("#detail-modal").classList.add("open");
}
qs("#dm-close").addEventListener("click", function () {
  qs("#detail-modal").classList.remove("open");
});

qs("#weather-close").addEventListener("click", function () {
  qs("#weather-modal").classList.remove("open");
});
function openWeatherModal() {
  var html = '<div class="dm-weather-grid">';
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-temperature-half" style="color:#FF8C42"></i><div class="dww-val">28°C</div><div class="dww-label">' +
    t("weatherToday") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-cloud-sun" style="color:#FFC107"></i><div class="dww-val">29°C</div><div class="dww-label">' +
    t("weatherTomorrow") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-droplet" style="color:#6495ED"></i><div class="dww-val">78%</div><div class="dww-label">' +
    t("weatherHumidity") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-wind" style="color:#40E0D0"></i><div class="dww-val">12 km/h</div><div class="dww-label">' +
    t("weatherWind") +
    " (SW)</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-sun" style="color:#FFC107"></i><div class="dww-val">6</div><div class="dww-label">' +
    t("weatherUV") +
    "</div></div>";
  html +=
    '<div class="dm-weather-item glass2"><i class="fa-solid fa-water" style="color:#6495ED"></i><div class="dww-val">28°C</div><div class="dww-label">' +
      lang ===
    "id"
      ? "Suhu Laut"
      : "Sea Temp" + "</div></div></div>";
  html +=
    '<div style="display:flex;gap:8px;margin-top:8px"><div class="glass2" style="flex:1;padding:12px;text-align:center;border-radius:var(--radius)"><i class="fa-solid fa-arrow-up" style="color:#FFC107;font-size:16px"></i><div style="font-size:11px;color:var(--text);font-weight:700;margin-top:4px">' +
    t("weatherSunrise") +
    '</div><div style="font-size:14px;color:#40E0D0;font-weight:800">06:15</div></div>';
  html +=
    '<div class="glass2" style="flex:1;padding:12px;text-align:center;border-radius:var(--radius)"><i class="fa-solid fa-arrow-down" style="color:#FF8C42;font-size:16px"></i><div style="font-size:11px;color:var(--text);font-weight:700;margin-top:4px">' +
    t("weatherSunset") +
    '</div><div style="font-size:14px;color:#40E0D0;font-weight:800">18:30</div></div></div>';
  html +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin-top:12px"><div style="font-size:12px;font-weight:700;color:var(--text);margin-bottom:8px">' +
    (lang === "id" ? "Perkiraan 5 Hari" : "5-Day Forecast") +
    "</div>";
  var days =
    lang === "id"
      ? ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri"];
  var icons = [
    "fa-cloud-sun",
    "fa-sun",
    "fa-cloud-rain",
    "fa-cloud-sun",
    "fa-sun",
  ];
  var highs = [29, 30, 27, 28, 31];
  var lows = [23, 24, 22, 23, 24];
  days.forEach(function (d, i) {
    html +=
      '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(64,224,208,.06)"><span style="font-size:12px;font-weight:600;color:var(--text);width:60px">' +
      d +
      '</span><i class="fa-solid ' +
      icons[i] +
      '" style="color:#FFC107;font-size:16px"></i><span style="font-size:12px;color:var(--text-dim)">' +
      lows[i] +
      '° / <b style="color:#40E0D0">' +
      highs[i] +
      "°</b></span></div>";
  });
  html += "</div>";
  openDetailModal(t("weatherForecast"), html);
  qs("#detail-modal").classList.remove("open");
  qs("#weather-body").innerHTML = html;
  qs("#weather-modal").classList.add("open");
}

qs("#booking-close").addEventListener("click", function () {
  qs("#booking-modal").classList.remove("open");
});
function openBookingModal(item, svcType) {
  var html =
    '<img class="dm-img" src="' + item.img + '" alt="' + locN(item) + '">';
  html +=
    '<div class="dm-badge-row"><span class="badge badge-' +
    (item.type || svcType) +
    '">' +
    item.type +
    "</span></div>";
  html += '<div class="dm-title">' + locN(item) + "</div>";
  html += '<div class="dm-desc">' + locD(item) + "</div>";
  html +=
    '<div class="dm-section"><h3><i class="fa-solid fa-calendar-check"></i> ' +
    t("bookingTitle") +
    "</h3>";
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingName") +
    '</label><input type="text" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none" placeholder="' +
    t("bookingName") +
    '"></div>';
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingDate") +
    '</label><input type="date" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none;color-scheme:dark"></div>';
  if (svcType === "accommodation") {
    html +=
      '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
      t("bookingGuests") +
      '</label><select style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none"><option>1</option><option>2</option><option>3</option><option>4+</option></select></div>';
  }
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingPhone") +
    '</label><input type="tel" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none" placeholder="+62..."></div>';
  html +=
    '<div style="margin-bottom:10px"><label style="font-size:11px;color:var(--text-dim);display:block;margin-bottom:4px">' +
    t("bookingNotes") +
    '</label><textarea style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid rgba(64,224,208,.15);background:rgba(253,245,230,.05);color:var(--text);font-family:inherit;font-size:13px;outline:none;resize:vertical;min-height:60px" placeholder="' +
    t("bookingNotes") +
    '"></textarea></div>';
  html +=
    "<button onclick=\"showToast(t('bookingToast'));document.getElementById('booking-modal').classList.remove('open')\" style=\"width:100%;padding:14px;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit;border:none;background:linear-gradient(135deg,#40E0D0,#20B2AA);color:#001a33;margin-top:8px\">" +
    t("bookingSubmit") +
    "</button>";
  html += "</div>";
  qs("#booking-body").innerHTML = html;
  qs("#booking-modal").classList.add("open");
}

qs("#emg-action-close").addEventListener("click", function () {
  qs("#emg-action-modal").classList.remove("open");
});
function openEmgAction(type) {
  var svc = emgServices[type];
  if (!svc) return;
  qs("#emg-action-icon").className = "fa-solid " + svc.icon;
  qs("#emg-action-icon").style.color = svc.color;
  qs("#emg-action-title").textContent = locN(svc);
  qs("#emg-action-name").textContent = locN(svc);
  qs("#emg-action-address").textContent = svc.address[lang] || svc.address.en;
  qs("#emg-action-phone").textContent = svc.phone;
  qs("#emg-action-info").innerHTML =
    '<h4 style="font-size:13px;font-weight:700;color:var(--text);margin-bottom:4px">' +
    (lang === "id" ? "Informasi Layanan" : "Service Info") +
    '</h4><p style="font-size:12px;color:var(--text-dim);line-height:1.5">' +
    (svc.info[lang] || svc.info.en) +
    "</p>";

  qs("#emg-action-nav").onclick = function () {
    qs("#emg-action-modal").classList.remove("open");
    var loc = {
      lat: svc.lat,
      lng: svc.lng,
      type: "service",
      name: svc.name,
      desc: { en: svc.info.en, id: svc.info.id },
      img: "",
      phone: svc.phone,
    };
    selectedPin = loc;
    startNavigation(loc);
  };
  qs("#emg-action-call").onclick = function () {
    showToast(t("callToast") + " " + svc.phone);
  };
  qs("#emg-action-modal").classList.add("open");
}
qsa(".emg-card").forEach(function (c) {
  c.addEventListener("click", function () {
    openEmgAction(c.dataset.emg);
  });
});
