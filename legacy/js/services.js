function renderServices() {
  qs("#svc-transport").innerHTML = transportOptions
    .map(function (tp, i) {
      return (
        '<div class="transport-card glass2" data-tidx="' +
        i +
        '"><div class="tc-icon" style="background:' +
        tp.color +
        "18;color:" +
        tp.color +
        '"><i class="fa-solid ' +
        tp.icon +
        '"></i></div><div class="tc-info"><h4>' +
        (tp.name[lang] || tp.name.en) +
        '</h4><div class="tc-schedule"><i class="fa-regular fa-clock" style="margin-right:3px"></i>' +
        (tp.schedule[lang] || tp.schedule.en) +
        " · " +
        (tp.duration[lang] || tp.duration.en) +
        '</div></div><div class="tc-price">' +
        fmtCurr(tp.price, currentCurrency) +
        "</div></div>"
      );
    })
    .join("");
  qsa(".transport-card").forEach(function (tc) {
    tc.addEventListener("click", function () {
      var idx = parseInt(tc.dataset.tidx);
      var tp = transportOptions[idx];
      var html =
        '<div style="text-align:center;padding:20px 0"><div style="width:64px;height:64px;border-radius:20px;display:inline-flex;align-items:center;justify-content:center;font-size:28px;background:' +
        tp.color +
        "18;color:" +
        tp.color +
        '"><i class="fa-solid ' +
        tp.icon +
        '"></i></div></div>';
      html +=
        '<div class="dm-title" style="text-align:center">' +
        (tp.name[lang] || tp.name.en) +
        "</div>";
      html +=
        '<div class="dm-desc" style="text-align:center">' +
        (tp.schedule[lang] || tp.schedule.en) +
        " · " +
        (tp.duration[lang] || tp.duration.en) +
        "</div>";
      html +=
        '<div style="text-align:center;margin:12px 0;font-size:24px;font-weight:900;color:#40E0D0">' +
        fmtCurr(tp.price, currentCurrency) +
        "</div>";
      html +=
        '<div class="dm-section"><h3><i class="fa-solid fa-circle-info"></i> ' +
        (lang === "id" ? "Detail Layanan" : "Service Details") +
        "</h3>";
      html +=
        '<div class="glass2" style="padding:12px;border-radius:12px;margin-bottom:8px"><div style="font-size:12px;color:var(--text-dim)"><i class="fa-solid fa-clock" style="margin-right:5px;color:#40E0D0"></i>' +
        (lang === "id" ? "Jadwal" : "Schedule") +
        ": " +
        (tp.duration[lang] || tp.duration.en) +
        "</div>";
      html +=
        '<div style="font-size:12px;color:var(--text-dim);margin-top:6px"><i class="fa-solid fa-phone" style="margin-right:5px;color:#40E0D0"></i>' +
        (lang === "id" ? "Kontak" : "Contact") +
        ": " +
        (tp.schedule[lang] || tp.schedule.en) +
        "</div></div></div>";
      var fakeLoc = {
        id: 0,
        type: "service",
        name: tp.name,
        desc: { en: tp.schedule.en, id: tp.schedule.id },
        img: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop",
        phone: tp.schedule.en,
        price: tp.price,
      };
      html +=
        "<button onclick=\"openBookingModal({id:0,type:'transport',name:{en:'" +
        tp.name.en +
        "',id:'" +
        tp.name.id +
        "'},desc:{en:'" +
        tp.schedule.en +
        "',id:'" +
        tp.schedule.id +
        "'},img:'https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?w=400&h=280&fit=crop',phone:'" +
        tp.schedule.en +
        '\'},\'transport\')" style="width:100%;padding:14px;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit;border:none;background:linear-gradient(135deg,#40E0D0,#20B2AA);color:#001a33;margin-top:8px"><i class="fa-solid fa-calendar-check" style="margin-right:6px"></i>' +
        t("bookNow") +
        "</button>";
      openDetailModal(tp.name[lang] || tp.name.en, html);
    });
  });

  var acc = locations.filter(function (l) {
    return l.type === "accommodation";
  });
  qs("#svc-stay").innerHTML =
    '<div class="svc-grid">' +
    acc
      .map(function (a) {
        return (
          '<div class="svc-card glass2" data-slid="' +
          a.id +
          '"><img class="svc-card-img" src="' +
          a.img +
          '" alt="' +
          locN(a) +
          '" loading="lazy"><span class="dist-badge"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
          haversine(USER_LAT, USER_LNG, a.lat, a.lng).toFixed(1) +
          ' km</span><div class="svc-card-body"><span class="badge badge-accommodation" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          (lang === "id" ? "Penginapan" : "Stay") +
          "</span><h4>" +
          locN(a) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(a) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".svc-card[data-slid]").forEach(function (sc) {
    sc.addEventListener("click", function () {
      var lid = parseInt(sc.dataset.slid);
      var a = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (!a) return;
      openBookingModal(a, "accommodation");
    });
  });

  var cul = locations.filter(function (l) {
    return l.type === "culinary";
  });
  qs("#svc-food").innerHTML =
    '<div class="svc-grid">' +
    cul
      .map(function (c) {
        return (
          '<div class="svc-card glass2" data-clid="' +
          c.id +
          '"><img class="svc-card-img" src="' +
          c.img +
          '" alt="' +
          locN(c) +
          '" loading="lazy"><span class="dist-badge"><i class="fa-solid fa-location-dot" style="margin-right:2px"></i>' +
          haversine(USER_LAT, USER_LNG, c.lat, c.lng).toFixed(1) +
          ' km</span><div class="svc-card-body"><span class="badge badge-culinary" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          (lang === "id" ? "Kuliner" : "Culinary") +
          "</span><h4>" +
          locN(c) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(c) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".svc-card[data-clid]").forEach(function (sc) {
    sc.addEventListener("click", function () {
      var lid = parseInt(sc.dataset.clid);
      var c = locations.filter(function (x) {
        return x.id === lid;
      })[0];
      if (!c) return;
      openBookingModal(c, "culinary");
    });
  });

  qs("#svc-public").innerHTML =
    '<div class="public-grid">' +
    publicServices
      .map(function (ps) {
        return (
          '<div class="public-card glass2" data-psid="' +
          ps.id +
          '"><img src="' +
          ps.img +
          '" alt="' +
          locN(ps) +
          '" loading="lazy" style="width:100%;height:100px;object-fit:cover"><span style="position:absolute;top:6px;left:6px;padding:2px 7px;border-radius:7px;font-size:9px;font-weight:700;background:rgba(0,26,51,.75);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:' +
          ps.color +
          ";border:1px solid " +
          ps.color +
          '33"><i class="fa-solid ' +
          ps.icon +
          '" style="margin-right:3px"></i>' +
          (lang === "id" ? "Layanan Publik" : "Public Service") +
          '</span><div class="svc-card-body"><span class="badge badge-public" style="font-size:9px;padding:2px 6px;margin-bottom:4px">' +
          locN(ps) +
          "</span><h4>" +
          locN(ps) +
          '</h4><div style="font-size:11px;color:var(--text-dim);margin-top:3px;line-height:1.3">' +
          locD(ps) +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div>";
  qsa(".public-card[data-psid]").forEach(function (pc) {
    pc.addEventListener("click", function () {
      var psid = pc.dataset.psid;
      var ps = publicServices.filter(function (x) {
        return x.id === psid;
      })[0];
      if (!ps) return;
      var html =
        '<img class="dm-img" src="' + ps.img + '" alt="' + locN(ps) + '">';
      html +=
        '<div class="dm-badge-row"><span class="badge badge-public"><i class="fa-solid ' +
        ps.icon +
        '" style="margin-right:3px"></i>' +
        (lang === "id" ? "Layanan Publik" : "Public Service") +
        "</span></div>";
      html += '<div class="dm-title">' + locN(ps) + "</div>";
      html += '<div class="dm-desc">' + locD(ps) + "</div>";
      if (ps.phone && ps.phone !== "-") {
        html +=
          '<div style="margin-bottom:12px;padding:10px;border-radius:12px;background:rgba(255,71,87,.08);border:1px solid rgba(255,71,87,.15)"><i class="fa-solid fa-phone" style="color:#FF4757;margin-right:6px"></i><span style="font-size:14px;font-weight:700;color:#40E0D0">' +
          ps.phone +
          "</span></div>";
      }
      html +=
        '<div class="pin-actions"><button class="btn-nav" onclick="switchToMap();setTimeout(function(){var ll={lat:' +
        ps.lat +
        ",lng:" +
        ps.lng +
        ",type:'service',name:{en:'" +
        ps.name.en +
        "',id:'" +
        ps.name.id +
        "'},desc:{en:'" +
        ps.desc.en +
        "',id:'" +
        ps.desc.id +
        "'},img:'" +
        ps.img +
        "',phone:'" +
        ps.phone +
        "'};showPinSheet(ll)},300);document.getElementById('detail-modal').classList.remove('open')\"><i class=\"fa-solid fa-diamond-turn-right\" style=\"margin-right:4px\"></i>" +
        t("viewMapAction") +
        "</button></div>";
      openDetailModal(locN(ps), html);
    });
  });
}
qsa(".svc-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    qsa(".svc-tab").forEach(function (tp) {
      tp.classList.remove("active");
    });
    tab.classList.add("active");
    currentSvcTab = tab.dataset.stab;
    ["transport", "stay", "food", "public"].forEach(function (s) {
      qs("#svc-" + s).style.display = s === currentSvcTab ? "" : "none";
    });
  });
});
