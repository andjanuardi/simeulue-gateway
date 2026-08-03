var interests = [
  {
    id: "tourism",
    icon: "fa-umbrella-beach",
    label: { en: "Tourism", id: "Wisata" },
  },
  {
    id: "culinary",
    icon: "fa-utensils",
    label: { en: "Culinary", id: "Kuliner" },
  },
  { id: "nature", icon: "fa-leaf", label: { en: "Nature", id: "Alam" } },
];
var budgets = [
  {
    id: "budget",
    icon: "fa-coins",
    label: { en: "Budget", id: "Hemat" },
    maxMeal: 40000,
    maxStay: 150000,
  },
  {
    id: "mid",
    icon: "fa-wallet",
    label: { en: "Mid-Range", id: "Menengah" },
    maxMeal: 80000,
    maxStay: 350000,
  },
  {
    id: "luxury",
    icon: "fa-gem",
    label: { en: "Comfort", id: "Nyaman" },
    maxMeal: 150000,
    maxStay: 600000,
  },
];
var selectedInterests = [],
  selectedTripDays = 3,
  selectedBudget = "mid",
  generatedTrip = null;

function buildTripModal() {
  qs("#trip-prefs").innerHTML = interests
    .map(function (i) {
      return (
        '<button class="trip-pref ' +
        (selectedInterests.indexOf(i.id) !== -1 ? "selected" : "") +
        '" data-interest="' +
        i.id +
        '"><i class="fa-solid ' +
        i.icon +
        '" style="margin-right:4px"></i>' +
        (i.label[lang] || i.label.en) +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-prefs .trip-pref").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.dataset.interest,
        idx = selectedInterests.indexOf(id);
      if (idx > -1) {
        selectedInterests.splice(idx, 1);
        b.classList.remove("selected");
      } else {
        selectedInterests.push(id);
        b.classList.add("selected");
      }
    });
  });
  qs("#trip-days").innerHTML = [1, 2, 3, 4, 5]
    .map(function (d) {
      return (
        '<button class="trip-day-opt ' +
        (selectedTripDays === d ? "selected" : "") +
        '" data-days="' +
        d +
        '">' +
        d +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-days .trip-day-opt").forEach(function (b) {
    b.addEventListener("click", function () {
      qsa("#trip-days .trip-day-opt").forEach(function (x) {
        x.classList.remove("selected");
      });
      b.classList.add("selected");
      selectedTripDays = parseInt(b.dataset.days);
    });
  });
  qs("#trip-budgets").innerHTML = budgets
    .map(function (b) {
      return (
        '<button class="trip-pref ' +
        (selectedBudget === b.id ? "selected" : "") +
        '" data-budget="' +
        b.id +
        '"><i class="fa-solid ' +
        b.icon +
        '" style="margin-right:4px"></i>' +
        (b.label[lang] || b.label.en) +
        "</button>"
      );
    })
    .join("");
  qsa("#trip-budgets .trip-pref").forEach(function (b) {
    b.addEventListener("click", function () {
      qsa("#trip-budgets .trip-pref").forEach(function (x) {
        x.classList.remove("selected");
      });
      b.classList.add("selected");
      selectedBudget = b.dataset.budget;
    });
  });
}

function generateSmartTrip() {
  var budget = budgets.filter(function (b) {
      return b.id === selectedBudget;
    })[0],
    days = selectedTripDays,
    trip = {},
    pool = [];
  if (
    selectedInterests.indexOf("tourism") !== -1 ||
    selectedInterests.indexOf("nature") !== -1
  )
    pool = pool.concat(
      locations.filter(function (l) {
        return l.type === "tourism";
      }),
    );
  if (selectedInterests.indexOf("culinary") !== -1)
    pool = pool.concat(
      locations.filter(function (l) {
        return l.type === "culinary";
      }),
    );
  var usedPool =
    pool.length > 0
      ? pool
      : locations.filter(function (l) {
          return l.type === "tourism" || l.type === "culinary";
        });
  var mealCost = budget.maxMeal;
  var stayLoc =
    locations.filter(function (l) {
      return l.type === "accommodation";
    })[0] || locations[0];
  var culLocs = locations.filter(function (l) {
    return l.type === "culinary";
  });
  for (var d = 1; d <= days; d++) {
    var items = [];
    items.push({
      time: d === 1 ? "09:00" : 6 + d + "0:00",
      title:
        d === 1
          ? {
              en: "Arrive at Bandara Lasikin",
              id: "Tiba di Bandara Lasikin",
            }
          : { en: "Breakfast", id: "Sarapan" },
      desc:
        d === 1
          ? {
              en: "Welcome to Simeulue!",
              id: "Selamat datang di Simeulue!",
            }
          : { en: "Start your day right", id: "Mulai hari dengan baik" },
      icon: d === 1 ? "fa-plane-arrival" : "fa-mug-hot",
      cost: d === 1 ? 0 : Math.round(mealCost * 0.4),
      color: d === 1 ? "#6495ED" : "#FF8C42",
      locId: d === 1 ? 35 : null,
    });
    items.push({
      time: d === 1 ? "10:30" : "08:30",
      title: {
        en: "Check in at Accommodation",
        id: "Check in Penginapan",
      },
      desc: {
        en: "Settle in and get ready.",
        id: "Bersiap dan istirahat.",
      },
      icon: "fa-car",
      cost: budget.maxStay,
      color: "#6495ED",
      locId: stayLoc.id,
    });
    var mornAct = usedPool[(d - 1) % usedPool.length];
    if (mornAct) {
      items.push({
        time: "12:00",
        title: {
          en: "Visit " + mornAct.name.en,
          id: "Kunjungi " + (mornAct.name.id || mornAct.name.en),
        },
        desc: {
          en: mornAct.desc.en,
          id: mornAct.desc.id || mornAct.desc.en,
        },
        icon: mornAct.type === "culinary" ? "fa-utensils" : "fa-umbrella-beach",
        cost: mornAct.type === "culinary" ? Math.round(mealCost * 0.7) : 0,
        color: "#40E0D0",
        locId: mornAct.id,
      });
    }
    items.push({
      time: "13:00",
      title: {
        en: "Lunch at Local Warung",
        id: "Makan Siang Warung Lokal",
      },
      desc: {
        en: "Authentic Simeulue cuisine.",
        id: "Masakan Simeulue otentik.",
      },
      icon: "fa-utensils",
      cost: Math.round(mealCost * 0.8),
      color: "#FF8C42",
      locId: culLocs[d % culLocs.length]
        ? culLocs[d % culLocs.length].id
        : null,
    });
    var aftAct = usedPool[(d + 1) % usedPool.length];
    if (aftAct && aftAct.id !== (mornAct ? mornAct.id : 0)) {
      items.push({
        time: "15:00",
        title: {
          en: "Explore " + aftAct.name.en,
          id: "Jelajahi " + (aftAct.name.id || aftAct.name.en),
        },
        desc: {
          en: aftAct.desc.en,
          id: aftAct.desc.id || aftAct.desc.en,
        },
        icon: "fa-camera",
        cost: 0,
        color: "#2ECC71",
        locId: aftAct.id,
      });
    }
    items.push({
      time: "19:00",
      title: { en: "Dinner", id: "Makan Malam" },
      desc: {
        en: "Fresh seafood and local dishes.",
        id: "Makanan laut segar dan masakan lokal.",
      },
      icon: "fa-bowl-food",
      cost: Math.round(mealCost),
      color: "#FF8C42",
      locId: culLocs[(d + 2) % culLocs.length]
        ? culLocs[(d + 2) % culLocs.length].id
        : null,
    });
    if (d === days) {
      items.push({
        time: "14:30",
        title: { en: "Airport Transfer", id: "Transfer Bandara" },
        desc: {
          en: "Drive to Bandara Lasikin.",
          id: "Berkendara ke Bandara Lasikin.",
        },
        icon: "fa-car",
        cost: 150000,
        color: "#6495ED",
        locId: 35,
      });
      items.push({
        time: "16:00",
        title: { en: "Depart Simeulue", id: "Berangkat dari Simeulue" },
        desc: {
          en: "Safe travels! Terima kasih!",
          id: "Selamat jalan! Terima kasih!",
        },
        icon: "fa-plane-departure",
        cost: 0,
        color: "#6495ED",
        locId: 35,
      });
    }
    trip[d] = items;
  }
  return trip;
}

qs("#btn-recommend").addEventListener("click", function () {
  selectedInterests = ["tourism", "nature"];
  selectedTripDays = 3;
  selectedBudget = "mid";
  buildTripModal();
  var rec = generateSmartTrip();
  displayTripResult(rec, t("recTourism"), t("recTourismDesc"));
  qs("#trip-modal").classList.add("open");
});
qs("#btn-create-trip").addEventListener("click", function () {
  if (selectedInterests.length === 0)
    selectedInterests = ["tourism", "culinary"];
  buildTripModal();
  qs("#trip-result").classList.remove("show");
  qs("#trip-modal").classList.add("open");
});
qs("#trip-close").addEventListener("click", function () {
  qs("#trip-modal").classList.remove("open");
});
qs("#trip-generate").addEventListener("click", function () {
  if (selectedInterests.length === 0) {
    showToast(
      lang === "id"
        ? "Pilih minimal satu minat"
        : "Select at least one interest",
    );
    return;
  }
  generatedTrip = generateSmartTrip();
  displayTripResult(
    generatedTrip,
    t("recTourism"),
    selectedInterests
      .map(function (i) {
        var found = interests.filter(function (x) {
          return x.id === i;
        })[0];
        return found ? found.label[lang] || found.label.en : "";
      })
      .join(", "),
  );
});
function displayTripResult(trip, title, desc) {
  qs("#trip-result-title").textContent = title;
  qs("#trip-result-sub").textContent = desc;
  var html = "";
  Object.keys(trip).forEach(function (day) {
    var items = trip[day];
    html +=
      '<div style="margin-bottom:12px"><div style="font-size:12px;font-weight:700;color:#40E0D0;margin-bottom:6px">' +
      (lang === "id" ? "Hari" : "Day") +
      " " +
      day +
      "</div>";
    items.forEach(function (it) {
      html +=
        '<div style="display:flex;gap:8px;margin-bottom:6px;padding-left:8px"><div style="width:4px;background:' +
        it.color +
        ';border-radius:2px;flex-shrink:0"></div><div><div style="font-size:11px;font-weight:700;color:var(--text)">' +
        it.time +
        " — " +
        (it.title[lang] || it.title.en) +
        '</div><div style="font-size:10px;color:var(--text-dim)">' +
        (it.desc[lang] || it.desc.en) +
        "</div>" +
        (it.cost > 0
          ? '<div style="font-size:10px;font-weight:700;color:#40E0D0;margin-top:2px">' +
            fmtCurr(it.cost, currentCurrency) +
            "</div>"
          : "") +
        "</div></div>";
    });
    html += "</div>";
  });
  qs("#trip-result-timeline").innerHTML = html;
  qs("#trip-result").classList.add("show");
  generatedTrip = trip;
}
qs("#trip-apply").addEventListener("click", function () {
  if (!generatedTrip) return;
  itineraryData = {};
  Object.keys(generatedTrip).forEach(function (day) {
    itineraryData[parseInt(day)] = generatedTrip[day];
  });
  currentDay = 1;
  renderItinerary();
  qs("#trip-modal").classList.remove("open");
  showToast(
    lang === "id" ? "Trip berhasil diterapkan!" : "Trip applied successfully!",
  );
});
