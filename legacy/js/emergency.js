function renderEmergency() {
  qs("#info-phrases").innerHTML =
    '<h4><i class="fa-solid fa-language" style="color:#40E0D0;margin-right:5px"></i>' +
    t("infoPhrasesTitle") +
    "</h4><p>" +
    t("infoPhrases").replace(/\n/g, "<br>") +
    "</p>";
  qs("#info-weather").innerHTML =
    '<h4><i class="fa-solid fa-cloud-sun" style="color:#FFC107;margin-right:5px"></i>' +
    t("infoWeatherTitle") +
    "</h4><p>" +
    t("infoWeather") +
    "</p>";
  qs("#info-travel").innerHTML =
    '<h4><i class="fa-solid fa-passport" style="color:#6495ED;margin-right:5px"></i>' +
    t("infoTravelTitle") +
    "</h4><p>" +
    t("infoTravel") +
    "</p>";
  qs("#info-essential").innerHTML =
    '<h4><i class="fa-solid fa-plug" style="color:#40E0D0;margin-right:5px"></i>' +
    t("infoEssentialTitle") +
    "</h4><p>" +
    t("infoEssential").replace(/\n/g, "<br>") +
    "</p>";
}
qs("#emg-call").addEventListener("click", function () {
  showToast(t("callingToast"));
});
