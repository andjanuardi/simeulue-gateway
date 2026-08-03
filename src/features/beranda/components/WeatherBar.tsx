import { useSettings, useT } from "../../../core/i18n";
import { useAppStore } from "../../../core/stores/useAppStore";

export default function WeatherBar() {
  const t = useT();
  const lang = useSettings((s) => s.lang);
  const openModal = useAppStore((s) => s.openModal);
  return (
    <div className="glass2" id="weather-bar" onClick={() => openModal({ kind: "weather" })}>
      <div className="wb-icon">☀️</div>
      <div className="wb-text">
        <h5>{t("infoWeatherTitle")}</h5>
        <p>
          28°C — {lang === "id" ? "Berawan sebagian" : "Partly cloudy"}
        </p>
      </div>
      <div className="wb-temp">28°</div>
      <i className="fa-solid fa-chevron-right" style={{ color: "var(--text-dim)", fontSize: 12 }}></i>
    </div>
  );
}
