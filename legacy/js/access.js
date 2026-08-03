function renderAccess() {
  var domHtml = '<div class="access-list">';
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    ' Wings Air\')"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom1") +
    "</h4><p>" +
    t("accessDom1D") +
    '</p></div><div class="alc-price">' +
    t("accessDom1P") +
    "</div></div>";
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    ' Susi Air\')"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom2") +
    "</h4><p>" +
    t("accessDom2D") +
    '</p></div><div class="alc-price">' +
    t("accessDom2P") +
    "</div></div>";
  domHtml +=
    '<div class="access-list-card glass2" onclick="showToast(\'' +
    t("bookNow") +
    '\')"><div class="alc-icon" style="background:#9B59B618;color:#9B59B6"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessDom3") +
    "</h4><p>" +
    t("accessDom3D") +
    '</p></div><div class="alc-price">' +
    t("accessDom3P") +
    "</div></div>";
  domHtml += "</div>";
  qs("#access-domestic").innerHTML = domHtml;

  var intHtml = '<div class="access-list">';
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#FF8C4218;color:#FF8C42"><i class="fa-solid fa-plane"></i></div><div class="alc-info"><h4>' +
    t("accessInt3") +
    "</h4><p>" +
    t("accessInt3D") +
    '</p></div><div class="alc-price">' +
    t("accessInt3P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt1") +
    "</h4><p>" +
    t("accessInt1D") +
    '</p></div><div class="alc-price">' +
    t("accessInt1P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt2") +
    "</h4><p>" +
    t("accessInt2D") +
    '</p></div><div class="alc-price">' +
    t("accessInt2P") +
    "</div></div>";
  intHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#9B59B618;color:#9B59B6"><i class="fa-solid fa-plane-departure"></i></div><div class="alc-info"><h4>' +
    t("accessInt4") +
    "</h4><p>" +
    t("accessInt4D") +
    '</p></div><div class="alc-price">' +
    t("accessInt4P") +
    "</div></div>";
  intHtml +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin:0 16px"><i class="fa-solid fa-circle-info" style="color:#40E0D0;margin-right:6px"></i><span style="font-size:12px;color:var(--text-dim)">' +
    (lang === "id"
      ? "Setelah tiba di Medan, lanjutkan dengan penerbangan Wings Air ke Bandara Lasikin (LKI) Simeulue."
      : "After arriving in Medan, continue with Wings Air flight to Lasikin Airport (LKI) Simeulue.") +
    "</span></div>";
  intHtml += "</div>";
  qs("#access-international").innerHTML = intHtml;

  var seaHtml = '<div class="access-list">';
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#40E0D018;color:#40E0D0"><i class="fa-solid fa-ship"></i></div><div class="alc-info"><h4>' +
    t("accessSea1") +
    "</h4><p>" +
    t("accessSea1D") +
    '</p></div><div class="alc-price">' +
    t("accessSea1P") +
    "</div></div>";
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#6495ED18;color:#6495ED"><i class="fa-solid fa-bus"></i></div><div class="alc-info"><h4>' +
    t("accessSea2") +
    "</h4><p>" +
    t("accessSea2D") +
    '</p></div><div class="alc-price">' +
    t("accessSea2P") +
    "</div></div>";
  seaHtml +=
    '<div class="access-list-card glass2"><div class="alc-icon" style="background:#FF8C4218;color:#FF8C42"><i class="fa-solid fa-car-side"></i></div><div class="alc-info"><h4>' +
    t("accessSea3") +
    "</h4><p>" +
    t("accessSea3D") +
    '</p></div><div class="alc-price">' +
    t("accessSea3P") +
    "</div></div>";
  seaHtml +=
    '<div class="glass2" style="padding:14px;border-radius:var(--radius);margin:0 16px"><i class="fa-solid fa-triangle-exclamation" style="color:#FF8C42;margin-right:6px"></i><span style="font-size:12px;color:var(--text-dim)">' +
    (lang === "id"
      ? "Jadwal ferry dapat berubah sesuai cuaca. Hubungi Pelabuhan Sinabang untuk jadwal terbaru: +62 812-6318-9553"
      : "Ferry schedule may change depending on weather. Contact Sinabang Port for latest schedule: +62 812-6318-9553") +
    "</span></div>";
  seaHtml += "</div>";
  qs("#access-sea").innerHTML = seaHtml;

  qsa(".access-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      qsa(".access-tab").forEach(function (tp) {
        tp.classList.remove("active");
      });
      tab.classList.add("active");
      var atab = tab.dataset.atab;
      ["domestic", "international", "sea"].forEach(function (s) {
        qs("#access-" + s).style.display = s === atab ? "" : "none";
      });
    });
  });
}
