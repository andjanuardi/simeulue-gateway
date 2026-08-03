function renderItinerary() {
  var dayCount = Object.keys(itineraryData).length;
  qs("#itin-subtitle-text").textContent = t("itineraryDynamic").replace(
    "{n}",
    dayCount,
  );
  var datesCont = qs("#itin-dates-container");
  datesCont.innerHTML = "";
  for (var d = 1; d <= dayCount; d++) {
    var btn = document.createElement("button");
    btn.className = "itin-date" + (d === currentDay ? " active" : "");
    btn.dataset.day = d;
    btn.textContent = (lang === "id" ? "Hari" : "Day") + " " + d;
    btn.addEventListener("click", function () {
      qsa(".itin-date").forEach(function (x) {
        x.classList.remove("active");
      });
      this.classList.add("active");
      currentDay = parseInt(this.dataset.day);
      renderItinerary();
    });
    datesCont.appendChild(btn);
  }

  var c = qs("#timeline"),
    d = itineraryData[currentDay] || [];
  c.innerHTML = d
    .map(function (it, i) {
      return (
        '<div class="tl-item" style="animation:fadeUp .35s ' +
        i * 0.06 +
        's both" data-locid="' +
        (it.locId || "") +
        '"><div class="tl-node" style="background:' +
        it.color +
        "18;color:" +
        it.color +
        ";border:2px solid " +
        it.color +
        '40"><i class="fa-solid ' +
        it.icon +
        '" style="font-size:9px"></i></div><div class="tl-content glass2"><div class="tl-time">' +
        it.time +
        '</div><div class="tl-title">' +
        (it.title[lang] || it.title.en) +
        '</div><div class="tl-desc">' +
        (it.desc[lang] || it.desc.en) +
        "</div>" +
        (it.cost > 0
          ? '<div class="tl-cost">' +
            fmtCurr(it.cost, currentCurrency) +
            "</div>"
          : '<div class="tl-cost" style="color:#2ECC71">' +
            t("free") +
            "</div>") +
        '<div style="font-size:10px;color:#40E0D0;margin-top:6px;cursor:pointer"><i class="fa-solid fa-map-location-dot" style="margin-right:3px"></i>' +
        t("viewMapAction") +
        "</div></div></div>"
      );
    })
    .join("");
  updateBudget();

  qsa(".tl-item").forEach(function (tl) {
    tl.addEventListener("click", function () {
      var lid = tl.dataset.locid;
      if (!lid) return;
      var loc = locations.filter(function (x) {
        return x.id === parseInt(lid);
      })[0];
      if (!loc) return;
      switchToMap();
      setTimeout(function () {
        showPinSheet(loc);
      }, 300);
    });
  });
}

function updateBudget() {
  var total = 0,
    count = 0;
  Object.values(itineraryData).forEach(function (d) {
    d.forEach(function (i) {
      if (i.cost > 0) {
        total += i.cost;
        count++;
      }
    });
  });
  qs("#bw-act").textContent = count;
  qs("#bw-sub").textContent = fmtCurr(total, currentCurrency);
  qs("#bw-total").textContent = fmtCurr(total, currentCurrency);
}
qsa(".curr-btn").forEach(function (b) {
  b.addEventListener("click", function () {
    qsa(".curr-btn").forEach(function (x) {
      x.classList.remove("active");
    });
    b.classList.add("active");
    currentCurrency = b.dataset.curr;
    renderItinerary();
    renderServices();
  });
});
