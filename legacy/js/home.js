function animateCount(el, target, duration, suffix) {
  var start = 0,
    startTime = null;
  suffix = suffix || "";
  function step(ts) {
    if (!startTime) startTime = ts;
    var p = Math.min((ts - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - p, 3);
    var val = Math.floor(eased * target);
    el.textContent = val.toLocaleString("id-ID") + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function renderHome() {
  heroSlides = [
    {
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
      title: t("homeTitle"),
      sub: t("homeSubtitle"),
    },
    {
      img: "https://images.unsplash.com/photo-1513569143478-b38b2c0ef97f?w=800&h=500&fit=crop",
      title: lang === "id" ? "Selancar" : "Surfing",
      sub:
        lang === "id"
          ? "The Peak - Surga peselancar"
          : "The Peak - Surfer's Paradise",
    },
    {
      img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop",
      title: lang === "id" ? "Snorkeling" : "Snorkeling",
      sub:
        lang === "id"
          ? "Keindahan bawah laut Simeulue"
          : "Underwater beauty of Simeulue",
    },
    {
      img: "https://images.unsplash.com/photo-1439405326854-014607f694d7?w=800&h=500&fit=crop",
      title: lang === "id" ? "Alam" : "Nature",
      sub:
        lang === "id"
          ? "Danau dan air terjun tropis"
          : "Tropical lakes & waterfalls",
    },
  ];
  var heroEl = qs("#home-hero");
  heroEl.innerHTML = heroSlides
    .map(function (s, i) {
      return (
        '<div class="hero-slide ' +
        (i === 0 ? "active" : "") +
        '" style="background-image:url(' +
        s.img +
        ');background-size:cover;background-position:center"><div class="home-hero-overlay"><h1>' +
        s.title +
        "</h1><p>" +
        s.sub +
        "</p></div></div>"
      );
    })
    .join("");
  heroEl.innerHTML +=
    '<div class="home-hero-overlay" style="z-index:3;pointer-events:none"></div>';
  heroEl.innerHTML =
    heroSlides
      .map(function (s, i) {
        return (
          '<div class="hero-slide ' +
          (i === 0 ? "active" : "") +
          '"><img src="' +
          s.img +
          '" alt="" style="width:100%;height:100%;object-fit:cover" onerror="this.src=\'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 280%22><rect fill=%22%23002a4d%22 width=%22400%22 height=%22280%22/><text fill=%22%2340E0D0%22 x=%22200%22 y=%22150%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22 font-family=%22sans-serif%22 font-size=%2214%22>Image</text></svg>\'"><div class="home-hero-overlay"><h1>' +
          s.title +
          "</h1><p>" +
          s.sub +
          "</p></div></div>"
        );
      })
      .join("") +
    '<div class="home-hero-overlay" style="z-index:3;pointer-events:none;background:transparent"></div>';

  var dotsEl = qs("#hero-dots");
  dotsEl.innerHTML = heroSlides
    .map(function (s, i) {
      return (
        '<div class="hero-dot ' +
        (i === 0 ? "active" : "") +
        '" data-slide="' +
        i +
        '"></div>'
      );
    })
    .join("");
  dotsEl.querySelectorAll(".hero-dot").forEach(function (d) {
    d.addEventListener("click", function () {
      goToSlide(parseInt(d.dataset.slide));
    });
  });

  clearInterval(heroInterval);
  heroIdx = 0;
  heroInterval = setInterval(function () {
    heroIdx = (heroIdx + 1) % heroSlides.length;
    goToSlide(heroIdx);
  }, 5000);

  qs("#weather-bar").innerHTML =
    '<div class="wb-icon">☀️</div><div class="wb-text"><h5>' +
    t("infoWeatherTitle") +
    "</h5><p>28°C — " +
    (lang === "id" ? "Berawan sebagian" : "Partly cloudy") +
    '</p></div><div class="wb-temp">28°</div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);font-size:12px"></i>';
  qs("#weather-bar").onclick = openWeatherModal;

  qs("#home-stats").innerHTML =
    '<div class="stat-card glass2"><div class="stat-val" id="stat-pop">0</div><div class="stat-label">' +
    t("statPopulation") +
    '</div></div><div class="stat-card glass2"><div class="stat-val" id="stat-area">0</div><div class="stat-label">' +
    t("statArea") +
    ' km\u00B2</div></div><div class="stat-card glass2"><div class="stat-val" id="stat-vill">0</div><div class="stat-label">' +
    t("statVillages") +
    "</div></div>";
  if (!statsAnimated) {
    statsAnimated = true;
    setTimeout(function () {
      animateCount(qs("#stat-pop"), 84000, 1500);
      animateCount(qs("#stat-area"), 2051, 2000);
      animateCount(qs("#stat-vill"), 138, 1800);
    }, 300);
  }

  qs("#home-quick").innerHTML =
    '<div class="quick-card glass2" data-qs="map"><div class="qc-icon" style="background:rgba(64,224,208,.12);color:#40E0D0"><i class="fa-solid fa-map-location-dot"></i></div><div class="qc-text"><h4>' +
    t("qExplore") +
    "</h4><p>" +
    t("qExploreD") +
    '</p></div></div><div class="quick-card glass2" data-qs="map-tourism"><div class="qc-icon" style="background:rgba(64,224,208,.12);color:#40E0D0"><i class="fa-solid fa-umbrella-beach"></i></div><div class="qc-text"><h4>' +
    t("qTourism") +
    "</h4><p>" +
    t("qTourismD") +
    '</p></div></div><div class="quick-card glass2" data-qs="itinerary"><div class="qc-icon" style="background:rgba(255,193,7,.12);color:#FFC107"><i class="fa-solid fa-route"></i></div><div class="qc-text"><h4>' +
    t("qPlan") +
    "</h4><p>" +
    t("qPlanD") +
    '</p></div></div><div class="quick-card glass2" data-qs="services-food"><div class="qc-icon" style="background:rgba(255,140,66,.12);color:#FF8C42"><i class="fa-solid fa-utensils"></i></div><div class="qc-text"><h4>' +
    t("qCulinary") +
    "</h4><p>" +
    t("qCulinaryD") +
    "</p></div></div>";
  qsa(".quick-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var q = c.dataset.qs;
      if (q.indexOf("map") === 0) {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[1].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-map").classList.add("active");
        currentScreen = "map";
        if (map)
          setTimeout(function () {
            map.invalidateSize();
            if (q === "map-tourism") {
              currentFilter = "tourism";
              updateMarkers();
              qs("#search-input").value = "";
              qsa(".chip").forEach(function (ch) {
                ch.classList.remove("active");
              });
              qsa(".chip")[1].classList.add("active");
            }
          }, 100);
      } else if (q === "itinerary") {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[2].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-itinerary").classList.add("active");
        currentScreen = "itinerary";
      } else if (q === "services-food") {
        qsa(".nav-item").forEach(function (n) {
          n.classList.remove("active");
        });
        qsa(".nav-item")[3].classList.add("active");
        qsa(".screen").forEach(function (x) {
          x.classList.remove("active");
        });
        qs("#screen-services").classList.add("active");
        currentScreen = "services";
        currentSvcTab = "food";
        qsa(".svc-tab").forEach(function (tb) {
          tb.classList.remove("active");
        });
        qsa(".svc-tab")[2].classList.add("active");
        ["transport", "stay", "food", "public"].forEach(function (s) {
          qs("#svc-" + s).style.display = s === "food" ? "" : "none";
        });
      }
    });
  });

  qs("#home-culture").innerHTML = cultureData
    .map(function (c, i) {
      var tagCls =
        c.type === "heritage" ? "card-type-heritage" : "card-type-culture";
      var tagTxt = c.type === "heritage" ? t("typeHeritage") : t("typeCulture");
      return (
        '<div class="culture-card glass2" data-cidx="' +
        i +
        '"><img src="' +
        c.img +
        '" alt="' +
        c.title +
        '" loading="lazy"><div class="culture-card-body"><span class="card-type-tag ' +
        tagCls +
        '">' +
        tagTxt +
        "</span><h4>" +
        c.title +
        "</h4><p>" +
        c.desc +
        "</p></div></div>"
      );
    })
    .join("");
  qsa(".culture-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.cidx);
      var cd = cultureData[idx];
      var html =
        '<img class="dm-img" src="' + cd.img + '" alt="' + cd.title + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge ' +
        (cd.type === "heritage" ? "badge-heritage" : "badge-culture") +
        '">' +
        (cd.type === "heritage" ? t("typeHeritage") : t("typeCulture")) +
        "</span></div>";
      html += '<div class="dm-title">' + cd.title + "</div>";
      html += '<div class="dm-desc">' + cd.full + "</div>";
      openDetailModal(cd.title, html);
    });
  });

  qs("#home-food").innerHTML = foodData
    .map(function (f, i) {
      return (
        '<div class="food-card glass2" data-fidx="' +
        i +
        '"><img src="' +
        f.img +
        '" alt="' +
        f.name +
        '" loading="lazy"><span class="food-tag">' +
        f.tag +
        '</span><div class="food-card-body"><h4>' +
        f.name +
        "</h4><p>" +
        f.desc +
        "</p></div></div>"
      );
    })
    .join("");
  qsa(".food-card").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.fidx);
      var fd = foodData[idx];
      var html =
        '<img class="dm-img" src="' + fd.img + '" alt="' + fd.name + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge badge-culinary">' +
        fd.tag +
        "</span></div>";
      html += '<div class="dm-title">' + fd.name + "</div>";
      html += '<div class="dm-desc">' + fd.desc + "</div>";
      html +=
        '<div class="dm-section"><h3><i class="fa-solid fa-store"></i> ' +
        t("whereToEat") +
        "</h3>";
      var restNames = fd.restaurants.split(", ");
      restNames.forEach(function (rn) {
        var rLoc = locations.filter(function (l) {
          return locN(l).toLowerCase().indexOf(rn.toLowerCase().trim()) > -1;
        })[0];
        if (rLoc) {
          html +=
            '<div class="dm-rec-card glass2" data-rlid="' +
            rLoc.id +
            '"><img src="' +
            rLoc.img +
            '" alt="' +
            locN(rLoc) +
            '"><div class="dmrc-info"><h5>' +
            locN(rLoc) +
            "</h5><p>" +
            locD(rLoc) +
            '</p></div><span class="dmrc-dist"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
            haversine(USER_LAT, USER_LNG, rLoc.lat, rLoc.lng).toFixed(1) +
            " km</span></div>";
        } else {
          html +=
            '<div class="dm-rec-card glass2"><div style="width:50px;height:50px;border-radius:10px;background:rgba(255,140,66,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="fa-solid fa-utensils" style="color:#FF8C42"></i></div><div class="dmrc-info"><h5>' +
            rn +
            "</h5><p>" +
            fd.desc +
            "</p></div></div>";
        }
      });
      html += "</div>";
      openDetailModal(fd.name, html);
      setTimeout(function () {
        qsa(".dm-rec-card[data-rlid]").forEach(function (rc) {
          rc.addEventListener("click", function () {
            var lid = parseInt(rc.dataset.rlid);
            var ll = locations.filter(function (x) {
              return x.id === lid;
            })[0];
            if (ll) {
              qs("#detail-modal").classList.remove("open");
              switchToMap();
              setTimeout(function () {
                showPinSheet(ll);
              }, 300);
            }
          });
        });
      }, 100);
    });
  });

  qs("#home-trivia").innerHTML = triviaData
    .map(function (tr, i) {
      return (
        '<div class="trivia-item glass2" data-tidx="' +
        i +
        '"><div class="trivia-icon" style="background:' +
        tr.color +
        "18;color:" +
        tr.color +
        '"><i class="fa-solid ' +
        tr.icon +
        '"></i></div><div class="trivia-text"><h4>' +
        tr.title +
        "</h4><p>" +
        tr.desc +
        '</p></div><i class="fa-solid fa-chevron-right" style="color:var(--text-dim);font-size:10px;align-self:center"></i></div>'
      );
    })
    .join("");
  qsa(".trivia-item").forEach(function (c) {
    c.addEventListener("click", function () {
      var idx = parseInt(c.dataset.tidx);
      var td = triviaData[idx];
      var html =
        '<div style="text-align:center;padding:20px 0"><div style="width:64px;height:64px;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;font-size:28px;background:' +
        td.color +
        "18;color:" +
        td.color +
        '"><i class="fa-solid ' +
        td.icon +
        '"></i></div></div>';
      html +=
        '<div class="dm-title" style="text-align:center">' +
        td.title +
        "</div>";
      html +=
        '<div class="dm-desc" style="text-align:center">' + td.full + "</div>";
      openDetailModal(td.title, html);
    });
  });
}

function goToSlide(idx) {
  heroIdx = idx;
  qsa(".hero-slide").forEach(function (s, i) {
    s.classList.toggle("active", i === idx);
  });
  qsa(".hero-dot").forEach(function (d, i) {
    d.classList.toggle("active", i === idx);
  });
}

function switchToMap() {
  qsa(".nav-item").forEach(function (n) {
    n.classList.remove("active");
  });
  qsa(".nav-item")[1].classList.add("active");
  qsa(".screen").forEach(function (x) {
    x.classList.remove("active");
  });
  qs("#screen-map").classList.add("active");
  currentScreen = "map";
  if (map) map.invalidateSize();
}
